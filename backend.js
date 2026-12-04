/**
 * Zero-Dependency Supabase PostgreSQL Client + Server-Side Grading Adapter (Phase E7)
 * Giao tiếp trực tiếp qua REST (/rest/v1/*), RPC (/rest/v1/rpc/*), Auth (/auth/v1/*)
 * bằng fetch() chuẩn trình duyệt — không phình bundle với SDK nặng.
 */
(function (global) {
  "use strict";

  const SESSION_KEY = "bcm_sb_session";
  let currentSession = null;
  let listeners = [];
  let refreshInFlight = null;

  function cfg() {
    const c = global.BCM_SUPABASE_CONFIG;
    if (!c || typeof c !== "object") return { url: "", anonKey: "" };
    return {
      url: String(c.url || "").trim().replace(/\/+$/, ""),
      anonKey: String(c.anonKey || "").trim()
    };
  }

  function isConfigured() {
    const c = cfg();
    return Boolean(c.url && /^https?:\/\//i.test(c.url) && c.anonKey && c.anonKey.length >= 16);
  }

  function saveSession(sess) {
    currentSession = sess || null;
    try {
      if (sess) global.localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      else global.localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function loadStoredSession() {
    try {
      const raw = global.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.access_token ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function emitAuth() {
    const user = getUser();
    listeners.forEach(function (fn) {
      try { fn(user, currentSession); } catch (e) {}
    });
  }

  function captureOAuthHashIfAny() {
    const h = String((global.location && global.location.hash) || "");
    if (h.indexOf("access_token=") === -1) return false;
    const sp = new URLSearchParams(h.replace(/^#/, ""));
    const token = sp.get("access_token");
    if (!token) return false;
    const expiresIn = Number(sp.get("expires_in") || 3600);
    const sess = {
      access_token: token,
      refresh_token: sp.get("refresh_token") || "",
      expires_at: Math.floor(Date.now() / 1000) + expiresIn,
      user: null
    };
    saveSession(sess);
    try {
      if (global.history && global.history.replaceState) {
        global.history.replaceState(null, "", global.location.pathname + "#overview");
      }
    } catch (e) {}
    return true;
  }

  async function init() {
    if (!isConfigured()) return null;
    const hadOAuthHash = captureOAuthHashIfAny();
    currentSession = currentSession || loadStoredSession();
    if (hadOAuthHash || (currentSession && !currentSession.user)) {
      await fetchCurrentUser();
    } else if (currentSession) {
      await ensureFreshToken();
    }
    emitAuth();
    return getUser();
  }

  async function fetchCurrentUser() {
    if (!currentSession || !currentSession.access_token || !isConfigured()) return null;
    const c = cfg();
    try {
      const res = await fetch(c.url + "/auth/v1/user", {
        headers: {
          apikey: c.anonKey,
          Authorization: "Bearer " + currentSession.access_token
        }
      });
      if (!res.ok) return null;
      const userObj = await res.json();
      currentSession.user = userObj;
      saveSession(currentSession);
      return getUser();
    } catch (e) {
      return null;
    }
  }

  async function refreshSession() {
    if (!currentSession || !currentSession.refresh_token || !isConfigured()) return false;
    if (refreshInFlight) return refreshInFlight;
    const c = cfg();
    refreshInFlight = fetch(c.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: {
        apikey: c.anonKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ refresh_token: currentSession.refresh_token })
    }).then(async function (res) {
      if (!res.ok) {
        saveSession(null);
        emitAuth();
        return false;
      }
      const data = await res.json();
      if (data && data.access_token) {
        saveSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token || currentSession.refresh_token,
          expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
          user: data.user || currentSession.user
        });
        return true;
      }
      return false;
    }).catch(function () {
      return false;
    }).finally(function () {
      refreshInFlight = null;
    });
    return refreshInFlight;
  }

  async function ensureFreshToken() {
    if (!currentSession) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (currentSession.expires_at && currentSession.expires_at - nowSec < 60) {
      await refreshSession();
    }
    return currentSession ? currentSession.access_token : null;
  }

  function getUser() {
    const u = currentSession && currentSession.user;
    if (!u || !u.id) return null;
    const meta = u.user_metadata || {};
    return {
      uid: u.id,
      id: u.id,
      email: u.email || "",
      displayName: meta.full_name || meta.name || (u.email ? u.email.split("@")[0] : "Học viên"),
      photoURL: meta.avatar_url || "",
      authType: "supabase",
      isDemo: false
    };
  }

  async function apiHeaders(extra) {
    const c = cfg();
    const token = await ensureFreshToken();
    const h = Object.assign({
      apikey: c.anonKey,
      Authorization: "Bearer " + (token || c.anonKey),
      "Content-Type": "application/json"
    }, extra || {});
    return h;
  }

  async function signUpEmail(displayName, email, password) {
    if (!isConfigured()) return { ok: false, error: "Chưa cấu hình Supabase." };
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(displayName || "").trim();
    const pwd = String(password || "");
    if (!cleanName || cleanName.length < 2) return { ok: false, error: "Nhập họ tên tối thiểu 2 ký tự." };
    if (!cleanEmail || cleanEmail.indexOf("@") === -1) return { ok: false, error: "Email không hợp lệ." };
    if (pwd.length < 6) return { ok: false, error: "Mật khẩu tối thiểu 6 ký tự." };

    const c = cfg();
    try {
      const res = await fetch(c.url + "/auth/v1/signup", {
        method: "POST",
        headers: { apikey: c.anonKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          password: pwd,
          data: { full_name: cleanName }
        })
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: (data && (data.msg || data.error_description || data.message)) || "Đăng ký thất bại." };
      }
      if (data && data.access_token) {
        saveSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token || "",
          expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
          user: data.user || { id: data.user && data.user.id, email: cleanEmail, user_metadata: { full_name: cleanName } }
        });
        emitAuth();
        return { ok: true, needsConfirm: false, user: getUser() };
      }
      return { ok: true, needsConfirm: true, message: "Đã gửi email xác nhận. Hãy mở hộp thư bấm xác nhận rồi đăng nhập." };
    } catch (err) {
      return { ok: false, error: "Lỗi kết nối máy chủ Supabase." };
    }
  }

  async function signInEmail(email, password) {
    if (!isConfigured()) return { ok: false, error: "Chưa cấu hình Supabase." };
    const cleanEmail = String(email || "").trim().toLowerCase();
    const pwd = String(password || "");
    if (!cleanEmail || !pwd) return { ok: false, error: "Vui lòng nhập đầy đủ Email và Mật khẩu." };

    const c = cfg();
    try {
      const res = await fetch(c.url + "/auth/v1/token?grant_type=password", {
        method: "POST",
        headers: { apikey: c.anonKey, "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, password: pwd })
      });
      const data = await res.json();
      if (!res.ok || !data.access_token) {
        return { ok: false, error: (data && (data.error_description || data.msg || data.message)) || "Sai email hoặc mật khẩu." };
      }
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token || "",
        expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
        user: data.user || { email: cleanEmail }
      });
      emitAuth();
      return { ok: true, user: getUser() };
    } catch (err) {
      return { ok: false, error: "Lỗi kết nối máy chủ Supabase." };
    }
  }

  function signInGoogle() {
    if (!isConfigured()) return;
    const c = cfg();
    const redir = encodeURIComponent(global.location.origin + global.location.pathname);
    global.location.href = c.url + "/auth/v1/authorize?provider=google&redirect_to=" + redir;
  }

  async function signOut() {
    const c = cfg();
    const token = currentSession && currentSession.access_token;
    saveSession(null);
    emitAuth();
    if (token && isConfigured()) {
      try {
        await fetch(c.url + "/auth/v1/logout", {
          method: "POST",
          headers: { apikey: c.anonKey, Authorization: "Bearer " + token }
        });
      } catch (e) {}
    }
  }

  async function rpc(fnName, body) {
    if (!isConfigured()) return null;
    const c = cfg();
    const headers = await apiHeaders();
    const res = await fetch(c.url + "/rest/v1/rpc/" + fnName, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body || {})
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(function () { return ""; });
      throw new Error("RPC " + fnName + " HTTP " + res.status + ": " + errTxt);
    }
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  async function fetchCaseForPlay(caseId) {
    if (!isConfigured()) return null;
    const c = cfg();
    const headers = await apiHeaders();
    const [caseRes, stepRes] = await Promise.all([
      fetch(c.url + "/rest/v1/cases?id=eq." + encodeURIComponent(caseId) + "&select=*", { headers: headers }),
      fetch(c.url + "/rest/v1/case_steps?case_id=eq." + encodeURIComponent(caseId) + "&order=step_index.asc", { headers: headers })
    ]);
    if (!caseRes.ok || !stepRes.ok) return null;
    const cases = await caseRes.json();
    const steps = await stepRes.json();
    if (!Array.isArray(cases) || !cases.length) return null;
    return { row: cases[0], steps: steps };
  }

  async function gradeCaseStep(caseId, stepIndex, choiceIndex, lang) {
    return rpc("grade_case_step", {
      p_case_id: String(caseId),
      p_step_index: Number(stepIndex),
      p_choice_index: Number(choiceIndex),
      p_lang: lang === "en" ? "en" : "vi"
    });
  }

  async function completeCaseAttempt(caseId, selections, lang) {
    return rpc("complete_case_attempt", {
      p_case_id: String(caseId),
      p_selections: Array.isArray(selections) ? selections : [],
      p_lang: lang === "en" ? "en" : "vi"
    });
  }

  async function gradeQuizAttempt(quizId, mode, answers, durationSec) {
    return rpc("grade_quiz_attempt", {
      p_quiz_id: String(quizId),
      p_mode: String(mode || "practice"),
      p_answers: answers || [],
      p_duration_sec: Math.max(0, Number(durationSec) || 0)
    });
  }

  async function loadUserProgress() {
    if (!isConfigured() || !getUser()) return null;
    return rpc("get_my_progress_snapshot", {});
  }

  async function saveModuleDone(moduleId, completed) {
    if (!isConfigured() || !getUser()) return;
    try { await rpc("upsert_module_done", { p_module_id: String(moduleId), p_completed: Boolean(completed) }); } catch (e) {}
  }

  async function recordAssetRead(docId) {
    if (!isConfigured() || !getUser() || !docId) return;
    try { await rpc("record_asset_read", { p_document_id: String(docId) }); } catch (e) {}
  }

  async function saveLastSection(sec) {
    const u = getUser();
    if (!isConfigured() || !u || !sec) return;
    const c = cfg();
    try {
      const headers = await apiHeaders({ Prefer: "return=minimal" });
      await fetch(c.url + "/rest/v1/profiles?id=eq." + encodeURIComponent(u.uid), {
        method: "PATCH",
        headers: headers,
        body: JSON.stringify({ last_section: String(sec) })
      });
    } catch (e) {}
  }

  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  async function insertOwnRows(path, rows) {
    const c = cfg();
    const headers = await apiHeaders({ Prefer: "resolution=ignore-duplicates,return=minimal" });
    try {
      await fetch(c.url + "/rest/v1/" + path, { method: "POST", headers: headers, body: JSON.stringify(rows) });
    } catch (e) {}
  }

  // Đẩy phần tiến độ chỉ có trên máy (làm lúc chưa đăng nhập / mất mạng) lên tài khoản.
  // Gán UUID vào local.quizHistory trước khi gửi để lần merge sau không bị trùng.
  async function pushLocalProgress(local, remote) {
    const u = getUser();
    if (!isConfigured() || !u || !local || !remote) return;

    const known = new Set((remote.quizHistory || []).map(function (h) { return String(h.attemptId); }));
    const quizRows = [];
    (local.quizHistory || []).forEach(function (h) {
      if (known.has(String(h.attemptId))) return;
      if (!UUID_RE.test(String(h.attemptId))) {
        if (!global.crypto || !global.crypto.randomUUID) return;
        h.attemptId = global.crypto.randomUUID();
      }
      quizRows.push({
        id: h.attemptId,
        user_id: u.uid,
        quiz_id: String(h.id),
        quiz_category: String(h.type),
        mode: String(h.mode || "practice"),
        correct: h.correct,
        total: h.total,
        pct: h.pct,
        duration_sec: h.durationSec || 0,
        breakdown_json: h.breakdown || null,
        created_at: new Date(h.ts).toISOString()
      });
    });
    if (quizRows.length) await insertOwnRows("user_quiz_attempts?on_conflict=id", quizRows);

    const remoteCases = remote.caseProgress || {};
    for (const cid of Object.keys(local.caseProgress || {})) {
      if (remoteCases[cid]) continue;
      const p = local.caseProgress[cid];
      // Gửi từng dòng: 1 case lạ (không có trong DB) không làm hỏng các case khác
      await insertOwnRows("user_case_attempts", [{
        user_id: u.uid,
        case_id: cid,
        score: p.bestScore,
        total_steps: p.totalSteps,
        completed_at: new Date(p.lastCompletedAt || Date.now()).toISOString()
      }]);
    }

    const remoteAssets = remote.assetsRead || {};
    for (const aid of Object.keys(local.assetsRead || {})) {
      if (!remoteAssets[aid]) await recordAssetRead(aid);
    }
  }

  function trackEvent(ev) {
    if (!isConfigured() || !ev) return;
    const c = cfg();
    const u = getUser();
    const payload = {
      session_id: String(ev.session_id || "anon"),
      user_id: u ? u.uid : null,
      event_type: String(ev.event_type || "pageview"),
      route: ev.route ? String(ev.route) : null,
      target_id: ev.target_id ? String(ev.target_id) : null,
      viewport_w: Number(ev.viewport_w) || 0
    };
    const token = currentSession && currentSession.access_token ? currentSession.access_token : c.anonKey;
    try {
      fetch(c.url + "/rest/v1/analytics_events", {
        method: "POST",
        keepalive: true,
        headers: {
          apikey: c.anonKey,
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(payload)
      }).catch(function () {});
    } catch (e) {}
  }

  function onAuthChange(cb) {
    if (typeof cb === "function") listeners.push(cb);
  }

  global.BCMBackend = {
    init: init,
    isConfigured: isConfigured,
    getUser: getUser,
    getSession: function () { return currentSession; },
    onAuthChange: onAuthChange,
    signUpEmail: signUpEmail,
    signInEmail: signInEmail,
    signInGoogle: signInGoogle,
    signOut: signOut,
    fetchCaseForPlay: fetchCaseForPlay,
    gradeCaseStep: gradeCaseStep,
    completeCaseAttempt: completeCaseAttempt,
    gradeQuizAttempt: gradeQuizAttempt,
    loadUserProgress: loadUserProgress,
    saveModuleDone: saveModuleDone,
    saveLastSection: saveLastSection,
    recordAssetRead: recordAssetRead,
    pushLocalProgress: pushLocalProgress,
    trackEvent: trackEvent
  };
})(window);
