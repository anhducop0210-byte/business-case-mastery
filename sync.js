/**
 * Client-side Progress Sync Engine (localStorage + Firebase Auth/Firestore Spark Free SDK)
 * - Chưa đăng nhập: lưu và đọc toàn bộ từ localStorage như cũ.
 * - Đăng nhập lần đầu: merge không mất dữ liệu từ localStorage lên Firestore.
 * - Đã đăng nhập: Firestore là nguồn chính, localStorage làm cache + fallback khi mất mạng.
 * - Khi chưa cấu hình Firebase: hỗ trợ Demo Sync cục bộ theo cùng cơ chế để kiểm thử.
 */
(function (global) {
  "use strict";

  const KEYS = {
    done: "bcm_done",
    quizScores: "bcm_quiz_scores",
    quizHistory: "bcm_quiz_history",
    lastSection: "bcm_last_section",
    updatedAt: "bcm_updated_at",
    ownerUid: "bcm_owner_uid",
    pendingSync: "bcm_pending_sync",
    demoUsers: "bcm_demo_cloud_users",
    demoSession: "bcm_demo_session"
  };

  const VALID_SECTIONS = new Set([
    "whatiscase",
    "toolkit",
    "marketing",
    "casetypes",
    "practice",
    "aptitude"
  ]);

  const MAX_HISTORY = 100;
  const FIREBASE_SDK_VER = "10.14.1";

  let state = {
    user: null,          // { uid, displayName, email, photoURL, isDemo }
    status: "guest",     // "guest" | "syncing" | "synced" | "offline" | "demo"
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

  function normalizeData(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    return {
      done: normalizeDone(src.done),
      quizScores: normalizeScores(src.quizScores),
      quizHistory: normalizeHistory(src.quizHistory),
      lastSection: sanitizeSection(src.lastSection),
      updatedAt: Number(src.updatedAt) || 0
    };
  }

  function readLocalData() {
    return normalizeData({
      done: lsGetJSON(KEYS.done, {}),
      quizScores: lsGetJSON(KEYS.quizScores, {}),
      quizHistory: lsGetJSON(KEYS.quizHistory, []),
      lastSection: lsGet(KEYS.lastSection),
      updatedAt: Number(lsGet(KEYS.updatedAt) || 0)
    });
  }

  function writeLocalCache(data) {
    const clean = normalizeData(data);
    lsSetJSON(KEYS.done, clean.done);
    lsSetJSON(KEYS.quizScores, clean.quizScores);
    lsSetJSON(KEYS.quizHistory, clean.quizHistory);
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
      Boolean(d.lastSection)
    );
  }

  /**
   * Merge tiến độ giữa máy hiện tại (localData) và dữ liệu trên Cloud (remoteData).
   * - done: hợp (union) tất cả module đã hoàn thành.
   * - quizScores: lấy điểm cao nhất giữa 2 nguồn cho mỗi đề.
   * - quizHistory: gộp & loại trùng theo attemptId, giữ tối đa 100 lượt mới nhất.
   * - lastSection: ưu tiên bản có updatedAt mới hơn (nếu hợp lệ).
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

    let lastSection = null;
    if (remote.lastSection && remote.updatedAt >= local.updatedAt) {
      lastSection = remote.lastSection;
    } else if (local.lastSection) {
      lastSection = local.lastSection;
    } else if (remote.lastSection) {
      lastSection = remote.lastSection;
    }

    return {
      done: done,
      quizScores: quizScores,
      quizHistory: quizHistory,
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

  /* ---------- Firebase Client SDK Loader & Handler ---------- */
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

      // Xử lý kết quả redirect (nếu trước đó Safari fallback sang redirect)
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
    if (unsubSnapshot) {
      try { unsubSnapshot(); } catch (e) {}
      unsubSnapshot = null;
    }

    if (!user) {
      // Nếu không có demo session thì quay về guest
      if (!lsGetJSON(KEYS.demoSession, null)) {
        state.user = null;
        state.status = "guest";
        state.lastError = "";
        emitAuth();
      }
      return;
    }

    // Dọn demo session nếu đang có
    lsRemove(KEYS.demoSession);

    state.user = {
      uid: user.uid,
      displayName: user.displayName || user.email || "Tài khoản Google",
      email: user.email || "",
      photoURL: user.photoURL || "",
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
      // Merge chỉ khi: (1) lần đầu từ guest có dữ liệu, hoặc (2) chính uid này còn pending offline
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
        // Các lần sau hoặc thiết bị thứ 2 (hoặc đổi sang account khác): Firestore là nguồn chính
        finalData = remoteData;
      } else {
        // Tài khoản mới hoàn toàn trên Firestore (và trước đó máy đang giữ dữ liệu của uid khác -> reset sạch)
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

      // Realtime listener giữa các thiết bị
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
      // Lỗi mạng khi load Firestore -> fallback dùng cache trên máy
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
    if (state.user.isDemo) {
      pushToRemoteNow();
      return;
    }
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      pushToRemoteNow();
    }, 250);
  }

  /* ---------- Demo Cloud Sync Adapter (when Firebase keys aren't filled yet) ---------- */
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
    state.user = Object.assign({}, sess, { isDemo: true });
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

    if (state.configured) {
      // Preload SDK sớm để bấm Đăng nhập gọi signInWithPopup đồng bộ ngay (tránh Safari popup blocker)
      initFirebaseSDK();
    } else {
      restoreDemoSession();
    }

    global.addEventListener("online", function () {
      if (state.user && !state.user.isDemo && lsGet(KEYS.pendingSync) === "1") {
        pushToRemoteNow();
      }
    });
    global.addEventListener("offline", function () {
      if (state.user && !state.user.isDemo) {
        state.status = "offline";
        emitAuth();
      }
    });

    emitAuth();
  }

  function signIn() {
    if (!state.configured) {
      callbacks.onOpenConfigModal();
      return;
    }
    if (fb && fb.auth && fb.provider) {
      // Gọi TRỰC TIẾP trong sự kiện click để giữ user-gesture trên Safari iPad
      const isStandalonePWA = Boolean(
        global.navigator && global.navigator.standalone === true
      );
      if (isStandalonePWA) {
        fb.signInWithRedirect(fb.auth, fb.provider).catch(function (err) {
          emitStatusMsg("Không mở được đăng nhập Google: " + (err && err.message ? err.message : ""), true);
        });
        return;
      }
      fb.signInWithPopup(fb.auth, fb.provider).catch(function (err) {
        if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
          fb.signInWithRedirect(fb.auth, fb.provider).catch(function (e2) {
            emitStatusMsg("Trình duyệt chặn popup đăng nhập. Hãy cho phép popup hoặc dùng Safari thường.", true);
          });
        } else if (err && err.code !== "auth/popup-closed-by-user") {
          emitStatusMsg("Lỗi đăng nhập Google: " + (err.message || err.code || "không xác định"), true);
        }
      });
      return;
    }

    // Trường hợp hiếm SDK vẫn đang tải trong tích tắc đầu trang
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

    const wasFirebase = state.user && !state.user.isDemo && fb && fb.auth;
    lsRemove(KEYS.demoSession);
    clearAccountLocalCache();

    state.user = null;
    state.status = "guest";
    state.lastError = "";

    if (wasFirebase) {
      try { await fb.signOut(fb.auth); } catch (e) {}
    }

    emitAuth();
    emitData();
    emitStatusMsg("Đã đăng xuất.", false);
  }

  function getDone() {
    return normalizeDone(lsGetJSON(KEYS.done, {}));
  }
  function setDone(obj) {
    lsSetJSON(KEYS.done, normalizeDone(obj));
    lsSet(KEYS.updatedAt, String(Date.now()));
    schedulePush();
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
  }

  global.BCMSync = {
    init: init,
    signIn: signIn,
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
    getLastSection: getLastSection,
    setLastSection: setLastSection,
    mergeProgressData: mergeProgressData,
    isFirebaseConfigured: isFirebaseConfigured
  };
})(window);
