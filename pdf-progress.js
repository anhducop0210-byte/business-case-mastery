/**
 * Admin-Only PDF Reading Progress Tracker & Cloud Sync (anhducop0210@gmail.com)
 * Tracks current page, max page reached, reading time, and completion status per PDF.
 * Syncs across devices via existing Supabase `user_notes` table (note_key: "__pdf_progress_v1")
 * with zero schema changes required. Completely hidden & inactive for non-admin users.
 */
(function (global) {
  "use strict";

  const ADMIN_EMAIL = "anhducop0210@gmail.com";
  const LS_KEY = "bcm_pdf_progress_v1";
  const OWNER_KEY = "bcm_pdf_progress_owner";
  const NOTE_KEY = "__pdf_progress_v1";
  const PUSH_DEBOUNCE_MS = 1200;

  let listeners = [];
  let pushTimer = null;
  let pulling = false;
  let dirty = false;

  function lsGet(k) {
    try { return global.localStorage.getItem(k); } catch (e) { return null; }
  }
  function lsSet(k, v) {
    try { global.localStorage.setItem(k, v); return true; } catch (e) { return false; }
  }
  function lsRemove(k) {
    try { global.localStorage.removeItem(k); } catch (e) {}
  }

  function getActiveUser() {
    if (global.BCMBackend && global.BCMBackend.getUser) {
      const bu = global.BCMBackend.getUser();
      if (bu) return bu;
    }
    if (global.BCMSync && global.BCMSync.getUser) {
      return global.BCMSync.getUser();
    }
    return null;
  }

  function isEnabled() {
    const u = getActiveUser();
    if (!u || !u.email) return false;
    return String(u.email).trim().toLowerCase() === ADMIN_EMAIL;
  }

  function emptyStore() {
    return { schemaVersion: 1, updatedAt: 0, docs: {} };
  }

  function clampInt(val, min, max) {
    const n = Math.floor(Number(val) || 0);
    if (n < min) return min;
    if (max != null && n > max) return max;
    return n;
  }

  function normalizeEntry(raw) {
    if (!raw || typeof raw !== "object") return null;
    const totalPages = clampInt(raw.totalPages, 0, 10000);
    const page = totalPages > 0 ? clampInt(raw.page, 1, totalPages) : Math.max(1, clampInt(raw.page, 1));
    const maxPageRaw = Math.max(page, clampInt(raw.maxPage, 1));
    const maxPage = totalPages > 0 ? Math.min(totalPages, maxPageRaw) : maxPageRaw;
    const status = raw.status === "completed" ? "completed" : "reading";
    const startedAt = Number(raw.startedAt) || Number(raw.updatedAt) || 0;
    const updatedAt = Math.max(startedAt, Number(raw.updatedAt) || 0);
    const finishedAt = status === "completed" ? (Number(raw.finishedAt) || updatedAt) : 0;
    const readSeconds = Math.max(0, Math.round(Number(raw.readSeconds) || 0));
    const pct = status === "completed"
      ? 100
      : (totalPages > 0 ? Math.min(100, Math.max(1, Math.round((page / totalPages) * 100))) : 0);
    return {
      page: page,
      maxPage: maxPage,
      totalPages: totalPages,
      pct: pct,
      status: status,
      startedAt: startedAt,
      updatedAt: updatedAt,
      finishedAt: finishedAt,
      readSeconds: readSeconds
    };
  }

  function normalizeStore(raw) {
    if (!raw || typeof raw !== "object") return emptyStore();
    const out = {
      schemaVersion: 1,
      updatedAt: Number(raw.updatedAt) || 0,
      docs: {}
    };
    const docs = raw.docs && typeof raw.docs === "object" ? raw.docs : {};
    Object.keys(docs).forEach(function (docId) {
      const clean = normalizeEntry(docs[docId]);
      if (clean) out.docs[String(docId)] = clean;
    });
    return out;
  }

  function readLocalStore() {
    const raw = lsGet(LS_KEY);
    if (!raw) return emptyStore();
    try {
      return normalizeStore(JSON.parse(raw));
    } catch (e) {
      return emptyStore();
    }
  }

  function writeLocalStore(store) {
    const clean = normalizeStore(store);
    lsSet(LS_KEY, JSON.stringify(clean));
    return clean;
  }

  function emitChange() {
    listeners.forEach(function (fn) {
      try { fn(); } catch (e) {}
    });
  }

  function onChange(cb) {
    if (typeof cb === "function") listeners.push(cb);
  }

  function minNonZero(a, b) {
    if (a > 0 && b > 0) return Math.min(a, b);
    return a > 0 ? a : b;
  }

  function mergeEntries(a, b) {
    if (!a) return normalizeEntry(b);
    if (!b) return normalizeEntry(a);
    const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a;
    const totalPages = Math.max(a.totalPages || 0, b.totalPages || 0);
    const maxPage = Math.max(a.maxPage || 0, b.maxPage || 0, newer.page || 1);
    const status = (a.status === "completed" || b.status === "completed")
      ? ((newer.status === "reading" && newer.updatedAt > Math.max(a.finishedAt || 0, b.finishedAt || 0)) ? "reading" : "completed")
      : "reading";
    return normalizeEntry({
      page: newer.page,
      maxPage: maxPage,
      totalPages: totalPages,
      status: status,
      startedAt: minNonZero(a.startedAt || 0, b.startedAt || 0),
      updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0),
      finishedAt: status === "completed" ? Math.max(a.finishedAt || 0, b.finishedAt || 0) : 0,
      readSeconds: Math.max(a.readSeconds || 0, b.readSeconds || 0)
    });
  }

  function mergeStores(localStore, remoteStore) {
    const l = normalizeStore(localStore);
    const r = normalizeStore(remoteStore);
    const ids = new Set([].concat(Object.keys(l.docs), Object.keys(r.docs)));
    const docs = {};
    let localHadNewer = false;

    ids.forEach(function (id) {
      const le = l.docs[id];
      const re = r.docs[id];
      docs[id] = mergeEntries(le, re);
      if (le && (!re || (le.updatedAt || 0) > (re.updatedAt || 0) || (le.readSeconds || 0) > (re.readSeconds || 0))) {
        localHadNewer = true;
      }
    });

    return {
      merged: {
        schemaVersion: 1,
        updatedAt: Math.max(l.updatedAt || 0, r.updatedAt || 0),
        docs: docs
      },
      localHadNewer: localHadNewer
    };
  }

  function canCloudSync() {
    const B = global.BCMBackend;
    if (!isEnabled() || !B || !B.isConfigured || !B.isConfigured()) return false;
    const sess = B.getSession && B.getSession();
    return Boolean(sess && sess.access_token && B.getUser && B.getUser());
  }

  async function pushToCloud(useKeepalive) {
    if (!canCloudSync()) return false;
    const B = global.BCMBackend;
    const u = B.getUser();
    const store = readLocalStore();
    const payload = {
      user_id: u.uid,
      note_key: NOTE_KEY,
      title: "PDF Reading Progress",
      link: "#library",
      body: store,
      updated_at: new Date(store.updatedAt || Date.now()).toISOString()
    };

    try {
      let res;
      if (useKeepalive && global.BCM_SUPABASE_CONFIG) {
        const c = global.BCM_SUPABASE_CONFIG;
        const sess = B.getSession();
        res = await fetch(String(c.url).replace(/\/+$/, "") + "/rest/v1/user_notes?on_conflict=user_id,note_key", {
          method: "POST",
          keepalive: true,
          headers: {
            apikey: c.anonKey,
            Authorization: "Bearer " + sess.access_token,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=minimal"
          },
          body: JSON.stringify(payload)
        });
      } else {
        res = await B.rest("user_notes?on_conflict=user_id,note_key", {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
          body: JSON.stringify(payload)
        });
      }
      if (res && res.ok) {
        dirty = false;
        return true;
      }
    } catch (e) {}
    return false;
  }

  function schedulePush() {
    dirty = true;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      pushToCloud(false);
    }, PUSH_DEBOUNCE_MS);
  }

  function flushNow(useKeepalive) {
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (dirty && canCloudSync()) {
      return pushToCloud(Boolean(useKeepalive));
    }
    return Promise.resolve(false);
  }

  async function syncFromCloud() {
    const u = getActiveUser();
    const prevOwner = lsGet(OWNER_KEY);

    if (!isEnabled()) {
      if (pushTimer) { clearTimeout(pushTimer); pushTimer = null; }
      if ((prevOwner && !lsGet("bcm_sb_session")) || (u && prevOwner && prevOwner !== u.uid) || (u && !isEnabled())) {
        lsRemove(LS_KEY);
        lsRemove(OWNER_KEY);
      }
      dirty = false;
      emitChange();
      return;
    }

    if (prevOwner && u && prevOwner !== u.uid) {
      lsRemove(LS_KEY);
    }
    if (u && u.uid) lsSet(OWNER_KEY, u.uid);

    if (!canCloudSync() || pulling) {
      emitChange();
      return;
    }

    pulling = true;
    try {
      const res = await global.BCMBackend.rest("user_notes?select=body,updated_at&note_key=eq." + encodeURIComponent(NOTE_KEY) + "&limit=1");
      if (!res || !res.ok) return;
      const rows = await res.json();
      const localStore = readLocalStore();
      const remoteBody = rows && rows[0] && rows[0].body ? rows[0].body : emptyStore();
      const { merged, localHadNewer } = mergeStores(localStore, remoteBody);
      writeLocalStore(merged);
      emitChange();
      if (localHadNewer || dirty) {
        await pushToCloud(false);
      }
    } catch (e) {
    } finally {
      pulling = false;
    }
  }

  function get(docId) {
    if (!isEnabled() || !docId) return null;
    const store = readLocalStore();
    return store.docs[String(docId)] || null;
  }

  function getAll() {
    if (!isEnabled()) return {};
    return readLocalStore().docs;
  }

  function saveDocEntry(docId, entry) {
    const store = readLocalStore();
    const now = Date.now();
    store.docs[String(docId)] = normalizeEntry(entry);
    store.updatedAt = now;
    writeLocalStore(store);
    schedulePush();
    emitChange();
    return store.docs[String(docId)];
  }

  function recordProgress(docId, opts) {
    if (!isEnabled() || !docId) return null;
    const id = String(docId);
    const o = opts && typeof opts === "object" ? opts : {};
    const store = readLocalStore();
    const prev = store.docs[id];
    const now = Date.now();
    const totalPages = Math.max(prev ? prev.totalPages : 0, clampInt(o.totalPages, 0, 10000));
    const page = totalPages > 0 ? clampInt(o.page, 1, totalPages) : Math.max(1, clampInt(o.page, 1));
    const addSec = Math.max(0, Math.min(300, Math.round(Number(o.addSeconds) || 0)));
    const nextSeconds = (prev ? prev.readSeconds : 0) + addSec;

    let status = prev ? prev.status : "reading";
    let finishedAt = prev ? prev.finishedAt : 0;
    if (status !== "completed") {
      if ((totalPages > 1 && page >= totalPages) || (totalPages === 1 && nextSeconds >= 5)) {
        status = "completed";
        finishedAt = now;
      }
    }

    return saveDocEntry(id, {
      page: page,
      maxPage: Math.max(prev ? prev.maxPage : 0, page),
      totalPages: totalPages,
      status: status,
      startedAt: prev && prev.startedAt ? prev.startedAt : now,
      updatedAt: now,
      finishedAt: finishedAt,
      readSeconds: nextSeconds
    });
  }

  function markCompleted(docId, totalPages) {
    if (!isEnabled() || !docId) return null;
    const id = String(docId);
    const prev = get(id);
    const now = Date.now();
    const tot = Math.max(prev ? prev.totalPages : 0, clampInt(totalPages, 0, 10000));
    const endPage = tot > 0 ? tot : (prev ? prev.maxPage : 1);
    return saveDocEntry(id, {
      page: endPage,
      maxPage: Math.max(prev ? prev.maxPage : 0, endPage),
      totalPages: tot,
      status: "completed",
      startedAt: prev && prev.startedAt ? prev.startedAt : now,
      updatedAt: now,
      finishedAt: now,
      readSeconds: prev ? prev.readSeconds : 0
    });
  }

  function markReading(docId, page) {
    if (!isEnabled() || !docId) return null;
    const id = String(docId);
    const prev = get(id);
    const now = Date.now();
    const tot = prev ? prev.totalPages : 0;
    const nextPage = page != null ? Math.max(1, clampInt(page, 1, tot || 10000)) : 1;
    return saveDocEntry(id, {
      page: nextPage,
      maxPage: Math.max(prev ? prev.maxPage : 0, nextPage),
      totalPages: tot,
      status: "reading",
      startedAt: prev && prev.startedAt ? prev.startedAt : now,
      updatedAt: now,
      finishedAt: 0,
      readSeconds: prev ? prev.readSeconds : 0
    });
  }

  function resetDoc(docId) {
    if (!isEnabled() || !docId) return;
    const store = readLocalStore();
    if (!store.docs[String(docId)]) return;
    delete store.docs[String(docId)];
    store.updatedAt = Date.now();
    writeLocalStore(store);
    schedulePush();
    emitChange();
  }

  function getInProgressList(docsList) {
    if (!isEnabled()) return [];
    const docsMap = getAll();
    const catalog = Array.isArray(docsList) ? docsList : (global.BCM_ASSETS || []);
    const byId = Object.create(null);
    catalog.forEach(function (d) { if (d && d.id) byId[d.id] = d; });

    return Object.keys(docsMap)
      .map(function (id) {
        const prog = docsMap[id];
        const doc = byId[id];
        if (!doc || !prog || prog.status !== "reading") return null;
        return { doc: doc, progress: prog };
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return (b.progress.updatedAt || 0) - (a.progress.updatedAt || 0);
      });
  }

  function getStats(docsList) {
    const catalog = Array.isArray(docsList) ? docsList : (global.BCM_ASSETS || []);
    const totalDocs = catalog.length;
    if (!isEnabled()) {
      return {
        totalDocs: totalDocs,
        inProgressCount: 0,
        completedCount: 0,
        startedCount: 0,
        unreadCount: totalDocs,
        totalPagesRead: 0,
        totalPagesTracked: 0,
        avgProgressPct: 0,
        totalReadSeconds: 0,
        lastReadDocId: null,
        lastReadAt: 0
      };
    }

    const docsMap = getAll();
    let inProgressCount = 0;
    let completedCount = 0;
    let totalPagesRead = 0;
    let totalPagesTracked = 0;
    let pctSum = 0;
    let totalReadSeconds = 0;
    let lastReadDocId = null;
    let lastReadAt = 0;

    catalog.forEach(function (d) {
      const p = d && docsMap[d.id];
      if (!p) return;
      if (p.status === "completed") completedCount++;
      else inProgressCount++;

      const pagesRead = p.status === "completed" && p.totalPages > 0 ? p.totalPages : (p.maxPage || p.page || 0);
      totalPagesRead += pagesRead;
      if (p.totalPages > 0) totalPagesTracked += p.totalPages;
      pctSum += (p.pct || 0);
      totalReadSeconds += (p.readSeconds || 0);

      if ((p.updatedAt || 0) > lastReadAt) {
        lastReadAt = p.updatedAt || 0;
        lastReadDocId = d.id;
      }
    });

    const startedCount = inProgressCount + completedCount;
    return {
      totalDocs: totalDocs,
      inProgressCount: inProgressCount,
      completedCount: completedCount,
      startedCount: startedCount,
      unreadCount: Math.max(0, totalDocs - startedCount),
      totalPagesRead: totalPagesRead,
      totalPagesTracked: totalPagesTracked,
      avgProgressPct: startedCount > 0 ? Math.round(pctSum / startedCount) : 0,
      totalReadSeconds: totalReadSeconds,
      lastReadDocId: lastReadDocId,
      lastReadAt: lastReadAt
    };
  }

  if (global.BCMBackend && global.BCMBackend.onAuthChange) {
    global.BCMBackend.onAuthChange(function () {
      syncFromCloud();
    });
  }
  if (global.document) {
    global.document.addEventListener("visibilitychange", function () {
      if (global.document.visibilityState === "hidden") flushNow(true);
    });
  }
  global.addEventListener("pagehide", function () { flushNow(true); });

  syncFromCloud();

  global.BCMPdfProgress = {
    ADMIN_EMAIL: ADMIN_EMAIL,
    isEnabled: isEnabled,
    get: get,
    getAll: getAll,
    recordProgress: recordProgress,
    markCompleted: markCompleted,
    markReading: markReading,
    resetDoc: resetDoc,
    getInProgressList: getInProgressList,
    getStats: getStats,
    flushNow: flushNow,
    syncFromCloud: syncFromCloud,
    onChange: onChange
  };
})(window);
