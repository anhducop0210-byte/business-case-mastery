/**
 * Client-side Progress Sync Engine (localStorage + Firebase Auth/Firestore Spark Free SDK)
 * Hỗ trợ 3 chế độ minh bạch:
 * 1. Khách (chưa đăng nhập): lưu 100% ở localStorage.
 * 2. Đăng nhập Google (Firebase Auth + collection users/{uid}).
 * 3. Đồng bộ nhẹ bằng Tên + Số điện thoại (collection riêng phone_profiles/{sha256Key} hoặc local store khi chưa cấu hình Firebase).
 */
(function (global) {
  "use strict";

  const SCHEMA_VERSION = 2;

  const KEYS = {
    done: "bcm_done",
    quizScores: "bcm_quiz_scores",
    quizHistory: "bcm_quiz_history",
    caseProgress: "bcm_case_progress",
    assetsRead: "bcm_assets_read",
    lastSection: "bcm_last_section",
    updatedAt: "bcm_updated_at",
    ownerUid: "bcm_owner_uid",
    pendingSync: "bcm_pending_sync",
    demoUsers: "bcm_demo_cloud_users",
    demoSession: "bcm_demo_session",
    phoneUsers: "bcm_phone_cloud_store",
    phoneSession: "bcm_phone_session"
  };

  const VALID_SECTIONS = new Set([
    "whatiscase",
    "toolkit",
    "marketing",
    "casetypes",
    "practice",
    "aptitude",
    "caseinterview"
  ]);

  const MAX_HISTORY = 100;
  const FIREBASE_SDK_VER = "10.14.1";

  let state = {
    user: null,          // { uid, displayName, email?, phoneMasked?, authType: "google"|"phone"|"demo", isDemo }
    status: "guest",     // "guest" | "syncing" | "synced" | "offline" | "demo" | "phone"
    lastError: "",
    configured: false,
    sdkReady: false
  };

  let callbacks = {
    onDataChange: function () {},
    onAuthChange: function () {},
    onStatusMessage: function () {},
    onOpenConfigModal: function () {}
  };

  let fb = null;
  let fbInitPromise = null;
  let unsubSnapshot = null;
  let pushTimer = null;

  /* ---------- Safe localStorage helpers ---------- */
  function lsGet(key) {
    try { return global.localStorage.getItem(key); } catch (e) { return null; }
  }
  function lsSet(key, val) {
    try { global.localStorage.setItem(key, val); } catch (e) {}
  }
  function lsRemove(key) {
    try { global.localStorage.removeItem(key); } catch (e) {}
  }
  function lsGetJSON(key, fallback) {
    const raw = lsGet(key);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }
  function lsSetJSON(key, obj) {
    lsSet(key, JSON.stringify(obj));
  }

  /* ---------- OWASP Input Validation & SHA-256 Key Hashing ---------- */
  function normalizeName(name) {
    let s = String(name || "");
    if (typeof s.normalize === "function") s = s.normalize("NFC");
    s = s.replace(/\s+/g, " ").trim();
    if (s.length < 2 || s.length > 60) return null;
    try {
      if (!/^[\p{L}\p{N}\s'._-]+$/u.test(s)) return null;
    } catch (e) {
      if (/[<>{}$\\/;`"]/.test(s)) return null;
    }
    return s;
  }

  function normalizePhone(phone) {
    let digits = String(phone || "").trim().replace(/[\s.\-()]/g, "");
    if (digits.indexOf("+84") === 0) {
      digits = "0" + digits.slice(3);
    } else if (digits.indexOf("84") === 0 && digits.length >= 11) {
      digits = "0" + digits.slice(2);
    }
    if (!/^0\d{8,10}$/.test(digits)) return null;
    return digits;
  }

  function maskPhone(normPhone) {
    if (!normPhone || normPhone.length < 4) return "***";
    return "***" + normPhone.slice(-3);
  }

  function sha256Fallback(asciiStr) {
    // Chuẩn SHA-256 thuần JS (UTF-8 encoded) cho môi trường không có crypto.subtle
    const bytes = typeof TextEncoder !== "undefined"
      ? Array.from(new TextEncoder().encode(asciiStr))
      : Array.from(unescape(encodeURIComponent(asciiStr))).map(function (c) { return c.charCodeAt(0); });

    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
    bytes.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

    function rrot(x, n) { return (x >>> n) | (x << (32 - n)); }
    const w = new Array(64);
    for (let i = 0; i < bytes.length; i += 64) {
      for (let t = 0; t < 16; t++) {
        w[t] = ((bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3]) >>> 0;
      }
      for (let t = 16; t < 64; t++) {
        const s0 = rrot(w[t - 15], 7) ^ rrot(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rrot(w[t - 2], 17) ^ rrot(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (let t = 0; t < 64; t++) {
        const S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        const S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0
      ];
    }
    return H.map(function (v) { return ("00000000" + v.toString(16)).slice(-8); }).join("");
  }

  async function sha256Hex(str) {
    try {
      if (global.crypto && global.crypto.subtle && typeof TextEncoder !== "undefined") {
        const buf = await global.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(function (b) {
          return ("00" + b.toString(16)).slice(-2);
        }).join("");
      }
    } catch (e) {}
    return sha256Fallback(str);
  }

  async function computeProfileKey(normName, normPhone) {
    return sha256Hex("bcm_phone_v1|" + normName.toLowerCase() + "|" + normPhone);
  }

  /* ---------- Config & Normalization ---------- */
  function isFirebaseConfigured(cfg) {
    if (!cfg || typeof cfg !== "object") return false;
    const apiKey = String(cfg.apiKey || "").trim();
    const projectId = String(cfg.projectId || "").trim();
    const authDomain = String(cfg.authDomain || "").trim();
    if (!apiKey || !projectId || !authDomain) return false;
    if (apiKey.indexOf("YOUR_") === 0 || projectId.indexOf("YOUR_") === 0) return false;
    return apiKey.length >= 10;
  }

  function sanitizeSection(sec) {
    if (typeof sec !== "string") return null;
    const s = sec.trim();
    return VALID_SECTIONS.has(s) ? s : null;
  }

  function normalizeDone(done) {
    const out = {};
    if (done && typeof done === "object" && !Array.isArray(done)) {
      Object.keys(done).forEach(function (k) {
        if (done[k]) out[k] = true;
      });
    }
    return out;
  }

  function normalizeScores(scores) {
    const out = {};
    if (scores && typeof scores === "object" && !Array.isArray(scores)) {
      Object.keys(scores).forEach(function (k) {
        const n = Number(scores[k]);
        if (Number.isFinite(n) && n >= 0) {
          out[k] = Math.min(100, Math.round(n));
        }
      });
    }
    return out;
  }

  function normalizeHistory(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Map();
    arr.forEach(function (item) {
      if (!item || typeof item !== "object") return;
      const ts = Number(item.ts) || Date.now();
      const id = String(item.id || "unknown");
      const key = item.attemptId ? String(item.attemptId) : (id + "_" + ts);
      const clean = {
        attemptId: key,
        id: id,
        type: String(item.type || "numerical"),
        title: String(item.title || id),
        mode: String(item.mode || "practice"),
        correct: Math.max(0, Number(item.correct) || 0),
        total: Math.max(1, Number(item.total) || 1),
        pct: Math.min(100, Math.max(0, Math.round(Number(item.pct) || 0))),
        durationSec: Math.max(0, Number(item.durationSec) || 0),
        ts: ts
      };
      if (item.breakdown && typeof item.breakdown === "object") {
        clean.breakdown = item.breakdown;
      }
      seen.set(key, clean);
    });
    const sorted = Array.from(seen.values()).sort(function (a, b) {
      return a.ts - b.ts;
    });
    return sorted.length > MAX_HISTORY ? sorted.slice(-MAX_HISTORY) : sorted;
  }

  function normalizeCaseProgress(raw) {
    const out = {};
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      Object.keys(raw).forEach(function (cid) {
        const v = raw[cid];
        if (!v || typeof v !== "object") return;
        const totalSteps = Math.max(1, Number(v.totalSteps) || 6);
        const bestScore = Math.min(totalSteps, Math.max(0, Number(v.bestScore) || 0));
        out[String(cid)] = {
          bestScore: bestScore,
          totalSteps: totalSteps,
          attempts: Math.max(1, Number(v.attempts) || 1),
          lastCompletedAt: Number(v.lastCompletedAt) || 0
        };
      });
    }
    return out;
  }

  function normalizeAssetsRead(raw) {
    const out = {};
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      Object.keys(raw).forEach(function (aid) {
        const v = raw[aid];
        if (!v || typeof v !== "object") return;
        const firstAt = Number(v.firstReadAt) || Number(v.lastReadAt) || 0;
        const lastAt = Number(v.lastReadAt) || firstAt;
        out[String(aid)] = {
          count: Math.max(1, Number(v.count) || 1),
          firstReadAt: firstAt,
          lastReadAt: Math.max(firstAt, lastAt)
        };
      });
    }
    return out;
  }

  function normalizeData(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    return {
      schemaVersion: SCHEMA_VERSION,
      done: normalizeDone(src.done),
      quizScores: normalizeScores(src.quizScores),
      quizHistory: normalizeHistory(src.quizHistory),
      caseProgress: normalizeCaseProgress(src.caseProgress),
      assetsRead: normalizeAssetsRead(src.assetsRead),
      lastSection: sanitizeSection(src.lastSection),
      updatedAt: Number(src.updatedAt) || 0
    };
  }

  function readLocalData() {
    return normalizeData({
      done: lsGetJSON(KEYS.done, {}),
      quizScores: lsGetJSON(KEYS.quizScores, {}),
      quizHistory: lsGetJSON(KEYS.quizHistory, []),
      caseProgress: lsGetJSON(KEYS.caseProgress, {}),
      assetsRead: lsGetJSON(KEYS.assetsRead, {}),
      lastSection: lsGet(KEYS.lastSection),
      updatedAt: Number(lsGet(KEYS.updatedAt) || 0)
    });
  }

  function writeLocalCache(data) {
    const clean = normalizeData(data);
    lsSetJSON(KEYS.done, clean.done);
    lsSetJSON(KEYS.quizScores, clean.quizScores);
    lsSetJSON(KEYS.quizHistory, clean.quizHistory);
    lsSetJSON(KEYS.caseProgress, clean.caseProgress);
    lsSetJSON(KEYS.assetsRead, clean.assetsRead);
    if (clean.lastSection) {
      lsSet(KEYS.lastSection, clean.lastSection);
    } else {
      lsRemove(KEYS.lastSection);
    }
    lsSet(KEYS.updatedAt, String(clean.updatedAt || Date.now()));
    return clean;
  }

  function clearAccountLocalCache() {
    lsRemove(KEYS.done);
    lsRemove(KEYS.quizScores);
    lsRemove(KEYS.quizHistory);
    lsRemove(KEYS.caseProgress);
    lsRemove(KEYS.assetsRead);
    lsRemove(KEYS.lastSection);
    lsRemove(KEYS.updatedAt);
    lsRemove(KEYS.ownerUid);
    lsRemove(KEYS.pendingSync);
  }

  function hasMeaningfulData(data) {
    const d = normalizeData(data);
    return (
      Object.keys(d.done).length > 0 ||
      Object.keys(d.quizScores).length > 0 ||
      d.quizHistory.length > 0 ||
      Object.keys(d.caseProgress).length > 0 ||
      Object.keys(d.assetsRead).length > 0 ||
      Boolean(d.lastSection)
    );
  }

  /**
   * Merge tiến độ giữa máy hiện tại (localData) và dữ liệu trên Cloud (remoteData).
   */
  function mergeProgressData(localRaw, remoteRaw) {
    const local = normalizeData(localRaw);
    const remote = normalizeData(remoteRaw);

    const done = Object.assign({}, remote.done);
    Object.keys(local.done).forEach(function (k) {
      if (local.done[k]) done[k] = true;
    });

    const quizScores = Object.assign({}, remote.quizScores);
    Object.keys(local.quizScores).forEach(function (id) {
      const lVal = Number(local.quizScores[id] || 0);
      const rVal = Number(quizScores[id] || 0);
      quizScores[id] = Math.max(lVal, rVal);
    });

    const quizHistory = normalizeHistory(
      remote.quizHistory.concat(local.quizHistory)
    );

    const caseProgress = Object.assign({}, remote.caseProgress);
    Object.keys(local.caseProgress).forEach(function (cid) {
      const lc = local.caseProgress[cid];
      const rc = caseProgress[cid];
      if (!rc) {
        caseProgress[cid] = Object.assign({}, lc);
      } else {
        caseProgress[cid] = {
          bestScore: Math.max(lc.bestScore, rc.bestScore),
          totalSteps: Math.max(lc.totalSteps, rc.totalSteps),
          attempts: Math.max(lc.attempts, rc.attempts),
          lastCompletedAt: Math.max(lc.lastCompletedAt, rc.lastCompletedAt)
        };
      }
    });

    const assetsRead = Object.assign({}, remote.assetsRead);
    Object.keys(local.assetsRead).forEach(function (aid) {
      const la = local.assetsRead[aid];
      const ra = assetsRead[aid];
      if (!ra) {
        assetsRead[aid] = Object.assign({}, la);
      } else {
        assetsRead[aid] = {
          count: Math.max(la.count, ra.count),
          firstReadAt: Math.min(la.firstReadAt || la.lastReadAt, ra.firstReadAt || ra.lastReadAt),
          lastReadAt: Math.max(la.lastReadAt, ra.lastReadAt)
        };
      }
    });

    let lastSection = null;
    if (remote.lastSection && remote.updatedAt >= local.updatedAt) {
      lastSection = remote.lastSection;
    } else if (local.lastSection) {
      lastSection = local.lastSection;
    } else if (remote.lastSection) {
      lastSection = remote.lastSection;
    }

    return {
      schemaVersion: SCHEMA_VERSION,
      done: done,
      quizScores: quizScores,
      quizHistory: quizHistory,
      caseProgress: caseProgress,
      assetsRead: assetsRead,
      lastSection: lastSection,
      updatedAt: Math.max(Date.now(), local.updatedAt, remote.updatedAt)
    };
  }

  function emitAuth() {
    try { callbacks.onAuthChange(getStateSnapshot()); } catch (e) {}
  }
  function emitData() {
    try { callbacks.onDataChange(readLocalData()); } catch (e) {}
  }
  function emitStatusMsg(msg, isError) {
    try { callbacks.onStatusMessage(msg, Boolean(isError)); } catch (e) {}
  }

  function getStateSnapshot() {
    return {
      user: state.user ? Object.assign({}, state.user) : null,
      status: state.status,
      lastError: state.lastError,
      configured: state.configured,
      sdkReady: state.sdkReady
    };
  }

  /* ---------- Firebase Client SDK Loader & Handlers ---------- */
  async function initFirebaseSDK() {
    if (fb) return fb;
    if (fbInitPromise) return fbInitPromise;

    fbInitPromise = (async function () {
      const cfg = global.BCM_FIREBASE_CONFIG;
      const base = "https://www.gstatic.com/firebasejs/" + FIREBASE_SDK_VER + "/";
      const [appMod, authMod, fsMod] = await Promise.all([
        import(base + "firebase-app.js"),
        import(base + "firebase-auth.js"),
        import(base + "firebase-firestore.js")
      ]);

      const app = appMod.getApps && appMod.getApps().length
        ? appMod.getApp()
        : appMod.initializeApp(cfg);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);
      const provider = new authMod.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });

      fb = {
        app: app,
        auth: auth,
        db: db,
        provider: provider,
        signInWithPopup: authMod.signInWithPopup,
        signInWithRedirect: authMod.signInWithRedirect,
        getRedirectResult: authMod.getRedirectResult,
        onAuthStateChanged: authMod.onAuthStateChanged,
        signOut: authMod.signOut,
        doc: fsMod.doc,
        getDoc: fsMod.getDoc,
        setDoc: fsMod.setDoc,
        onSnapshot: fsMod.onSnapshot
      };
      state.sdkReady = true;

      try {
        await fb.getRedirectResult(auth);
      } catch (redirErr) {
        if (redirErr && redirErr.code !== "auth/popup-closed-by-user") {
          state.lastError = redirErr.message || "Không thể hoàn tất đăng nhập.";
        }
      }

      fb.onAuthStateChanged(auth, function (user) {
        handleFirebaseAuthUser(user);
      });

      emitAuth();
      return fb;
    })().catch(function (err) {
      state.sdkReady = false;
      state.lastError = "Không tải được Firebase SDK: " + (err && err.message ? err.message : "lỗi mạng");
      fbInitPromise = null;
      emitAuth();
      return null;
    });

    return fbInitPromise;
  }

  async function handleFirebaseAuthUser(user) {
    if (!user) {
      if (!lsGetJSON(KEYS.demoSession, null) && !lsGetJSON(KEYS.phoneSession, null)) {
        if (unsubSnapshot) {
          try { unsubSnapshot(); } catch (e) {}
          unsubSnapshot = null;
        }
        state.user = null;
        state.status = "guest";
        state.lastError = "";
        emitAuth();
      }
      return;
    }

    if (unsubSnapshot) {
      try { unsubSnapshot(); } catch (e) {}
      unsubSnapshot = null;
    }
    lsRemove(KEYS.demoSession);
    lsRemove(KEYS.phoneSession);

    state.user = {
      uid: user.uid,
      displayName: user.displayName || user.email || "Tài khoản Google",
      email: user.email || "",
      photoURL: user.photoURL || "",
      authType: "google",
      isDemo: false
    };
    state.status = "syncing";
    state.lastError = "";
    emitAuth();

    const ref = fb.doc(fb.db, "users", user.uid);
    const prevOwner = lsGet(KEYS.ownerUid);
    const pending = lsGet(KEYS.pendingSync) === "1";
    const localBefore = readLocalData();

    try {
      const snap = await fb.getDoc(ref);
      const remoteData = snap.exists() ? normalizeData(snap.data()) : null;

      let finalData;
      const shouldMergeGuest = !prevOwner && hasMeaningfulData(localBefore);
      const shouldMergePending = prevOwner === user.uid && pending;

      if (shouldMergeGuest || shouldMergePending) {
        finalData = remoteData
          ? mergeProgressData(localBefore, remoteData)
          : Object.assign({}, localBefore, { updatedAt: Date.now() });
        await fb.setDoc(ref, Object.assign({}, finalData, {
          uid: user.uid,
          email: state.user.email,
          displayName: state.user.displayName
        }), { merge: true });
      } else if (remoteData) {
        finalData = remoteData;
      } else {
        finalData = prevOwner && prevOwner !== user.uid
          ? normalizeData({})
          : Object.assign({}, localBefore, { updatedAt: Date.now() });
        await fb.setDoc(ref, Object.assign({}, finalData, {
          uid: user.uid,
          email: state.user.email,
          displayName: state.user.displayName
        }), { merge: true });
      }

      writeLocalCache(finalData);
      lsSet(KEYS.ownerUid, user.uid);
      lsRemove(KEYS.pendingSync);
      state.status = navigator.onLine === false ? "offline" : "synced";
      emitAuth();
      emitData();

      unsubSnapshot = fb.onSnapshot(ref, function (docSnap) {
        if (!docSnap.exists()) return;
        if (docSnap.metadata && docSnap.metadata.hasPendingWrites) return;
        const incoming = normalizeData(docSnap.data());
        const current = readLocalData();
        if (incoming.updatedAt >= current.updatedAt) {
          writeLocalCache(incoming);
          emitData();
        }
        state.status = "synced";
        emitAuth();
      }, function () {
        state.status = "offline";
        emitAuth();
      });
    } catch (err) {
      state.status = "offline";
      state.lastError = "Đang dùng dữ liệu lưu tạm trên máy.";
      if (!prevOwner) {
        lsSet(KEYS.ownerUid, user.uid);
        lsSet(KEYS.pendingSync, "1");
      }
      emitAuth();
      emitData();
    }
  }

  async function pushToRemoteNow() {
    if (!state.user) return;
    const payload = readLocalData();

    if (state.user.authType === "phone") {
      if (!state.configured) {
        const store = lsGetJSON(KEYS.phoneUsers, {});
        store[state.user.uid] = {
          displayName: state.user.displayName,
          data: payload
        };
        lsSetJSON(KEYS.phoneUsers, store);
        lsSet(KEYS.ownerUid, state.user.uid);
        lsRemove(KEYS.pendingSync);
        state.status = "phone";
        emitAuth();
        return;
      }
      if (!fb || !fb.db) return;
      if (navigator.onLine === false) {
        lsSet(KEYS.pendingSync, "1");
        state.status = "offline";
        emitAuth();
        return;
      }
      try {
        state.status = "syncing";
        emitAuth();
        const pref = fb.doc(fb.db, "phone_profiles", state.user.uid);
        await fb.setDoc(pref, Object.assign({}, payload, {
          displayName: state.user.displayName
        }), { merge: true });
        lsSet(KEYS.ownerUid, state.user.uid);
        lsRemove(KEYS.pendingSync);
        state.status = "phone";
        state.lastError = "";
        emitAuth();
      } catch (err) {
        lsSet(KEYS.pendingSync, "1");
        state.status = "offline";
        state.lastError = "Mất kết nối — đã lưu tạm trên máy, sẽ tự đồng bộ khi có mạng.";
        emitAuth();
      }
      return;
    }

    if (state.user.isDemo) {
      const users = lsGetJSON(KEYS.demoUsers, {});
      users[state.user.uid] = {
        profile: Object.assign({}, state.user),
        data: payload
      };
      lsSetJSON(KEYS.demoUsers, users);
      lsSet(KEYS.ownerUid, state.user.uid);
      lsRemove(KEYS.pendingSync);
      state.status = "demo";
      emitAuth();
      return;
    }

    if (!fb || !fb.auth || !fb.auth.currentUser) return;
    if (navigator.onLine === false) {
      lsSet(KEYS.pendingSync, "1");
      state.status = "offline";
      emitAuth();
      return;
    }

    try {
      state.status = "syncing";
      emitAuth();
      const ref = fb.doc(fb.db, "users", state.user.uid);
      await fb.setDoc(ref, Object.assign({}, payload, {
        uid: state.user.uid,
        email: state.user.email,
        displayName: state.user.displayName
      }), { merge: true });
      lsSet(KEYS.ownerUid, state.user.uid);
      lsRemove(KEYS.pendingSync);
      state.status = "synced";
      state.lastError = "";
      emitAuth();
    } catch (err) {
      lsSet(KEYS.pendingSync, "1");
      state.status = "offline";
      state.lastError = "Mất kết nối — đã lưu tạm trên máy, sẽ tự đồng bộ khi có mạng.";
      emitAuth();
    }
  }

  function schedulePush() {
    if (!state.user) return;
    if (state.user.isDemo || (state.user.authType === "phone" && !state.configured)) {
      pushToRemoteNow();
      return;
    }
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      pushToRemoteNow();
    }, 250);
  }

  /* ---------- Phone-Profile Sync (Name + Phone -> SHA-256 key, separate collection) ---------- */
  async function connectPhoneProfile(profile, skipGuestMerge) {
    if (unsubSnapshot) {
      try { unsubSnapshot(); } catch (e) {}
      unsubSnapshot = null;
    }
    lsRemove(KEYS.demoSession);
    lsSetJSON(KEYS.phoneSession, profile);

    state.user = profile;
    state.lastError = "";

    const prevOwner = lsGet(KEYS.ownerUid);
    const pending = lsGet(KEYS.pendingSync) === "1";
    const localBefore = readLocalData();
    const shouldMergeGuest = !skipGuestMerge && !prevOwner && hasMeaningfulData(localBefore);
    const shouldMergePending = prevOwner === profile.uid && pending;

    if (!state.configured) {
      const store = lsGetJSON(KEYS.phoneUsers, {});
      const existing = store[profile.uid] || null;
      let finalData;
      if (existing && existing.data) {
        finalData = (shouldMergeGuest || shouldMergePending)
          ? mergeProgressData(localBefore, existing.data)
          : normalizeData(existing.data);
      } else {
        finalData = (prevOwner && prevOwner !== profile.uid)
          ? normalizeData({})
          : Object.assign({}, localBefore, { updatedAt: Date.now() });
      }
      store[profile.uid] = { displayName: profile.displayName, data: finalData };
      lsSetJSON(KEYS.phoneUsers, store);
      writeLocalCache(finalData);
      lsSet(KEYS.ownerUid, profile.uid);
      lsRemove(KEYS.pendingSync);
      state.status = "phone";
      emitAuth();
      emitData();
      return true;
    }

    // Firebase configured -> sync against phone_profiles/{sha256Key}
    state.status = "syncing";
    emitAuth();
    const sdk = await initFirebaseSDK();
    if (!sdk || !sdk.db) {
      state.status = "offline";
      state.lastError = "Không kết nối được Firestore — đang dùng dữ liệu tạm trên máy.";
      emitAuth();
      return true;
    }

    const ref = sdk.doc(sdk.db, "phone_profiles", profile.uid);
    try {
      const snap = await sdk.getDoc(ref);
      const remoteData = snap.exists() ? normalizeData(snap.data()) : null;
      let finalData;
      if (shouldMergeGuest || shouldMergePending) {
        finalData = remoteData
          ? mergeProgressData(localBefore, remoteData)
          : Object.assign({}, localBefore, { updatedAt: Date.now() });
        await sdk.setDoc(ref, Object.assign({}, finalData, {
          displayName: profile.displayName
        }), { merge: true });
      } else if (remoteData) {
        finalData = remoteData;
      } else {
        finalData = (prevOwner && prevOwner !== profile.uid)
          ? normalizeData({})
          : Object.assign({}, localBefore, { updatedAt: Date.now() });
        await sdk.setDoc(ref, Object.assign({}, finalData, {
          displayName: profile.displayName
        }), { merge: true });
      }

      writeLocalCache(finalData);
      lsSet(KEYS.ownerUid, profile.uid);
      lsRemove(KEYS.pendingSync);
      state.status = "phone";
      emitAuth();
      emitData();

      unsubSnapshot = sdk.onSnapshot(ref, function (docSnap) {
        if (!docSnap.exists()) return;
        if (docSnap.metadata && docSnap.metadata.hasPendingWrites) return;
        const incoming = normalizeData(docSnap.data());
        const current = readLocalData();
        if (incoming.updatedAt >= current.updatedAt) {
          writeLocalCache(incoming);
          emitData();
        }
        state.status = "phone";
        emitAuth();
      }, function () {
        state.status = "offline";
        emitAuth();
      });
    } catch (err) {
      state.status = "offline";
      state.lastError = "Không đồng bộ được cloud — đang dùng cache trên máy.";
      if (!prevOwner) {
        lsSet(KEYS.ownerUid, profile.uid);
        lsSet(KEYS.pendingSync, "1");
      }
      emitAuth();
      emitData();
    }
    return true;
  }

  async function signInPhone(name, phone) {
    const normName = normalizeName(name);
    const normPhone = normalizePhone(phone);
    if (!normName || !normPhone) {
      const msg = "Vui lòng nhập tên hợp lệ (2–60 ký tự) và số điện thoại Việt Nam (9–11 chữ số, bắt đầu bằng 0 hoặc +84).";
      emitStatusMsg(msg, true);
      return { ok: false, error: msg };
    }
    const profileKey = await computeProfileKey(normName, normPhone);
    const profile = {
      uid: profileKey,
      displayName: normName,
      phoneMasked: maskPhone(normPhone),
      authType: "phone",
      isDemo: !state.configured
    };
    await connectPhoneProfile(profile, false);
    emitStatusMsg("Đã bật đồng bộ cho " + normName + " (" + profile.phoneMasked + ").", false);
    return { ok: true, profile: profile };
  }

  function restorePhoneSession() {
    const sess = lsGetJSON(KEYS.phoneSession, null);
    if (!sess || !sess.uid || sess.authType !== "phone") return false;
    connectPhoneProfile(sess, true);
    return true;
  }

  /* ---------- Demo Cloud Sync Adapter (fallback kiểm thử) ---------- */
  function hashEmailToUid(email) {
    const s = String(email || "").trim().toLowerCase();
    let h = 5381;
    for (let i = 0; i < s.length; i++) {
      h = ((h << 5) + h) + s.charCodeAt(i);
      h = h & 0x7fffffff;
    }
    return "demo_" + s.replace(/[^a-z0-9]/g, "_").slice(0, 18) + "_" + h.toString(36);
  }

  function restoreDemoSession() {
    const sess = lsGetJSON(KEYS.demoSession, null);
    if (!sess || !sess.uid) return false;
    const users = lsGetJSON(KEYS.demoUsers, {});
    const record = users[sess.uid];
    state.user = Object.assign({}, sess, { authType: "demo", isDemo: true });
    state.status = "demo";
    state.lastError = "";
    if (record && record.data) {
      const prevOwner = lsGet(KEYS.ownerUid);
      if (prevOwner === sess.uid && lsGet(KEYS.pendingSync) === "1") {
        const merged = mergeProgressData(readLocalData(), record.data);
        record.data = merged;
        users[sess.uid] = record;
        lsSetJSON(KEYS.demoUsers, users);
        writeLocalCache(merged);
      } else {
        writeLocalCache(record.data);
      }
      lsSet(KEYS.ownerUid, sess.uid);
      lsRemove(KEYS.pendingSync);
    }
    emitAuth();
    emitData();
    return true;
  }

  function signInDemo(displayName, email) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(displayName || "").trim() || (cleanEmail ? cleanEmail.split("@")[0] : "Học viên Demo");
    if (!cleanEmail || cleanEmail.indexOf("@") === -1) {
      emitStatusMsg("Vui lòng nhập email hợp lệ để tạo/đăng nhập tài khoản đồng bộ demo.", true);
      return false;
    }

    if (unsubSnapshot) {
      try { unsubSnapshot(); } catch (e) {}
      unsubSnapshot = null;
    }
    lsRemove(KEYS.phoneSession);

    const uid = hashEmailToUid(cleanEmail);
    const users = lsGetJSON(KEYS.demoUsers, {});
    const existing = users[uid] || null;
    const prevOwner = lsGet(KEYS.ownerUid);
    const localBefore = readLocalData();

    const profile = {
      uid: uid,
      displayName: cleanName,
      email: cleanEmail,
      photoURL: "",
      authType: "demo",
      isDemo: true
    };

    let finalData;
    const shouldMergeGuest = !prevOwner && hasMeaningfulData(localBefore);
    const shouldMergePending = prevOwner === uid && lsGet(KEYS.pendingSync) === "1";

    if (existing && existing.data) {
      finalData = (shouldMergeGuest || shouldMergePending)
        ? mergeProgressData(localBefore, existing.data)
        : normalizeData(existing.data);
    } else {
      finalData = (prevOwner && prevOwner !== uid)
        ? normalizeData({})
        : Object.assign({}, localBefore, { updatedAt: Date.now() });
    }

    users[uid] = { profile: profile, data: finalData };
    lsSetJSON(KEYS.demoUsers, users);
    lsSetJSON(KEYS.demoSession, profile);
    writeLocalCache(finalData);
    lsSet(KEYS.ownerUid, uid);
    lsRemove(KEYS.pendingSync);

    state.user = profile;
    state.status = "demo";
    state.lastError = "";
    emitAuth();
    emitData();
    emitStatusMsg("Đã đăng nhập tài khoản demo và đồng bộ tiến độ.", false);
    return true;
  }

  /* ---------- Public API ---------- */
  function init(opts) {
    if (opts && typeof opts === "object") {
      if (typeof opts.onDataChange === "function") callbacks.onDataChange = opts.onDataChange;
      if (typeof opts.onAuthChange === "function") callbacks.onAuthChange = opts.onAuthChange;
      if (typeof opts.onStatusMessage === "function") callbacks.onStatusMessage = opts.onStatusMessage;
      if (typeof opts.onOpenConfigModal === "function") callbacks.onOpenConfigModal = opts.onOpenConfigModal;
    }

    state.configured = isFirebaseConfigured(global.BCM_FIREBASE_CONFIG);
    const sbConfigured = Boolean(global.BCMBackend && global.BCMBackend.isConfigured());

    function handleSupabaseUser(sbUser) {
      if (sbUser) {
        if (state.user && state.user.authType === "supabase" && state.user.uid === sbUser.uid && (state.status === "synced" || state.status === "syncing")) {
          return;
        }
        const hadGuest = !state.user || state.user.isDemo || state.user.authType === "phone";
        const guestSnapshot = hadGuest ? readLocalData() : null;
        lsRemove(KEYS.demoSession);
        lsRemove(KEYS.phoneSession);
        state.user = sbUser;
        state.status = "syncing";
        state.lastError = "";
        emitAuth();
        global.BCMBackend.loadUserProgress().then(async function (remoteData) {
          const owner = lsGet(KEYS.ownerUid);
          const otherAccount = owner && owner !== sbUser.uid && /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(owner);
          if (guestSnapshot && remoteData && !otherAccount) {
            await global.BCMBackend.pushLocalProgress(guestSnapshot, remoteData);
          }
          let finalData = remoteData || guestSnapshot || readLocalData();
          if (guestSnapshot && remoteData) {
            finalData = mergeProgressData(guestSnapshot, remoteData);
          }
          writeLocalCache(finalData);
          lsSet(KEYS.ownerUid, sbUser.uid);
          lsRemove(KEYS.pendingSync);
          if (guestSnapshot && guestSnapshot.done) {
            const rDone = (remoteData && remoteData.done) || {};
            Object.keys(guestSnapshot.done).forEach(function (k) {
              if (guestSnapshot.done[k] && !rDone[k]) {
                global.BCMBackend.saveModuleDone(k, true);
              }
            });
          }
          state.status = "synced";
          emitAuth();
          emitData();
        }).catch(function () {
          state.status = global.navigator && global.navigator.onLine === false ? "offline" : "synced";
          emitAuth();
        });
      } else if (state.user && state.user.authType === "supabase") {
        clearAccountLocalCache();
        state.user = null;
        state.status = "guest";
        state.lastError = "";
        emitAuth();
        emitData();
      }
    }

    if (sbConfigured) {
      // Phiên SĐT/demo cũ đã ngừng dùng; tiến độ vẫn nằm trên máy và được gộp khi đăng nhập Google
      lsRemove(KEYS.phoneSession);
      lsRemove(KEYS.demoSession);
    }
    const restoredPhone = sbConfigured ? false : restorePhoneSession();
    if (sbConfigured) {
      if (global.BCMBackend.onAuthChange) {
        global.BCMBackend.onAuthChange(handleSupabaseUser);
      }
      global.BCMBackend.init().then(function (sbUser) {
        if (sbUser) {
          handleSupabaseUser(sbUser);
        } else if (state.configured) {
          initFirebaseSDK();
        } else {
          emitAuth();
          emitData();
        }
      });
    } else if (state.configured) {
      initFirebaseSDK();
    } else if (!restoredPhone) {
      restoreDemoSession();
    }

    global.addEventListener("online", function () {
      if (state.user && (!state.user.isDemo || state.configured) && lsGet(KEYS.pendingSync) === "1") {
        pushToRemoteNow();
      }
    });
    global.addEventListener("offline", function () {
      if (state.user && (!state.user.isDemo || state.configured)) {
        state.status = "offline";
        emitAuth();
      }
    });

    emitAuth();
  }

  function signIn() {
    // Mở modal cho phép chọn Tên + Số điện thoại hoặc Google Sync
    callbacks.onOpenConfigModal();
  }

  function signInGoogle() {
    if (!state.configured) {
      emitStatusMsg("Chưa cấu hình Firebase — xem hướng dẫn hoặc dùng đồng bộ bằng Tên + SĐT bên trên.", true);
      return;
    }
    if (fb && fb.auth && fb.provider) {
      const isStandalonePWA = Boolean(global.navigator && global.navigator.standalone === true);
      if (isStandalonePWA) {
        fb.signInWithRedirect(fb.auth, fb.provider).catch(function (err) {
          emitStatusMsg("Không mở được đăng nhập Google: " + (err && err.message ? err.message : ""), true);
        });
        return;
      }
      fb.signInWithPopup(fb.auth, fb.provider).catch(function (err) {
        if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
          fb.signInWithRedirect(fb.auth, fb.provider).catch(function () {
            emitStatusMsg("Trình duyệt chặn popup đăng nhập. Hãy cho phép popup hoặc dùng Safari thường.", true);
          });
        } else if (err && err.code !== "auth/popup-closed-by-user") {
          emitStatusMsg("Lỗi đăng nhập Google: " + (err.message || err.code || "không xác định"), true);
        }
      });
      return;
    }
    emitStatusMsg("Đang kết nối Firebase, vui lòng bấm lại sau 1 giây...", false);
    initFirebaseSDK();
  }

  async function signOut() {
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (unsubSnapshot) {
      try { unsubSnapshot(); } catch (e) {}
      unsubSnapshot = null;
    }

    const wasFirebaseGoogle = state.user && state.user.authType === "google" && fb && fb.auth;
    const wasSupabase = state.user && state.user.authType === "supabase" && global.BCMBackend;
    lsRemove(KEYS.demoSession);
    lsRemove(KEYS.phoneSession);
    clearAccountLocalCache();

    state.user = null;
    state.status = "guest";
    state.lastError = "";

    if (wasFirebaseGoogle) {
      try { await fb.signOut(fb.auth); } catch (e) {}
    }
    if (wasSupabase) {
      try { await global.BCMBackend.signOut(); } catch (e) {}
    }

    emitAuth();
    emitData();
    emitStatusMsg("Đã đăng xuất.", false);
  }

  function getDone() {
    return normalizeDone(lsGetJSON(KEYS.done, {}));
  }
  function setDone(obj) {
    const prevDone = getDone();
    const nextDone = normalizeDone(obj);
    lsSetJSON(KEYS.done, nextDone);
    lsSet(KEYS.updatedAt, String(Date.now()));
    schedulePush();
    if (global.BCMBackend && global.BCMBackend.isConfigured() && global.BCMBackend.getUser()) {
      const keys = Object.keys(Object.assign({}, prevDone, nextDone));
      keys.forEach(function (k) {
        if (Boolean(prevDone[k]) !== Boolean(nextDone[k])) {
          global.BCMBackend.saveModuleDone(k, Boolean(nextDone[k]));
        }
      });
    }
  }

  function getQuizScores() {
    return normalizeScores(lsGetJSON(KEYS.quizScores, {}));
  }
  function setQuizScore(id, pct) {
    const scores = getQuizScores();
    scores[id] = Math.min(100, Math.max(0, Math.round(Number(pct) || 0)));
    lsSetJSON(KEYS.quizScores, scores);
    lsSet(KEYS.updatedAt, String(Date.now()));
    schedulePush();
  }

  function getQuizHistory() {
    return normalizeHistory(lsGetJSON(KEYS.quizHistory, []));
  }
  function addQuizAttempt(attempt) {
    const arr = getQuizHistory();
    arr.push(attempt);
    const clean = normalizeHistory(arr);
    lsSetJSON(KEYS.quizHistory, clean);
    lsSet(KEYS.updatedAt, String(Date.now()));
    schedulePush();
    return clean;
  }

  function getCaseProgress() {
    return normalizeCaseProgress(lsGetJSON(KEYS.caseProgress, {}));
  }
  function recordCaseResult(caseId, score, totalSteps) {
    const map = getCaseProgress();
    const key = String(caseId);
    const prev = map[key];
    const total = Math.max(1, Number(totalSteps) || 6);
    const sc = Math.min(total, Math.max(0, Number(score) || 0));
    map[key] = {
      bestScore: prev ? Math.max(prev.bestScore, sc) : sc,
      totalSteps: total,
      attempts: prev ? (prev.attempts + 1) : 1,
      lastCompletedAt: Date.now()
    };
    lsSetJSON(KEYS.caseProgress, map);
    lsSet(KEYS.updatedAt, String(Date.now()));
    schedulePush();
    return map[key];
  }

  function getAssetsRead() {
    return normalizeAssetsRead(lsGetJSON(KEYS.assetsRead, {}));
  }
  function recordAssetRead(assetId, opts) {
    if (!assetId) return null;
    const key = String(assetId);
    const map = getAssetsRead();
    const prev = map[key];
    const now = Date.now();
    map[key] = {
      count: prev ? (prev.count + 1) : 1,
      firstReadAt: prev ? (prev.firstReadAt || now) : now,
      lastReadAt: now
    };
    lsSetJSON(KEYS.assetsRead, map);
    lsSet(KEYS.updatedAt, String(now));
    schedulePush();
    if (!(opts && opts.skipRemote) && global.BCMBackend && global.BCMBackend.isConfigured() && global.BCMBackend.getUser()) {
      global.BCMBackend.recordAssetRead(key);
    }
    return map[key];
  }

  function getLastSection() {
    return sanitizeSection(lsGet(KEYS.lastSection));
  }
  function setLastSection(sec) {
    const clean = sanitizeSection(sec);
    if (!clean) return;
    if (lsGet(KEYS.lastSection) === clean) return;
    lsSet(KEYS.lastSection, clean);
    lsSet(KEYS.updatedAt, String(Date.now()));
    schedulePush();
    if (global.BCMBackend && global.BCMBackend.isConfigured() && global.BCMBackend.getUser()) {
      global.BCMBackend.saveLastSection(clean);
    }
  }

  global.BCMSync = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    init: init,
    signIn: signIn,
    signInGoogle: signInGoogle,
    signInPhone: signInPhone,
    signOut: signOut,
    signInDemo: signInDemo,
    getState: getStateSnapshot,
    getUser: function () { return state.user ? Object.assign({}, state.user) : null; },
    getStatus: function () { return state.status; },
    getDone: getDone,
    setDone: setDone,
    getQuizScores: getQuizScores,
    setQuizScore: setQuizScore,
    getQuizHistory: getQuizHistory,
    addQuizAttempt: addQuizAttempt,
    getCaseProgress: getCaseProgress,
    recordCaseResult: recordCaseResult,
    getAssetsRead: getAssetsRead,
    recordAssetRead: recordAssetRead,
    exportProgressSnapshot: readLocalData,
    getLastSection: getLastSection,
    setLastSection: setLastSection,
    mergeProgressData: mergeProgressData,
    isFirebaseConfigured: isFirebaseConfigured,
    normalizeName: normalizeName,
    normalizePhone: normalizePhone,
    computeProfileKey: computeProfileKey
  };
})(window);
