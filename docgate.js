/* Tài liệu trong docs/ nằm ở kho riêng tư (Supabase Storage). File này xin link có hạn
 * trước khi mở. Quyền thật do policy ở database quyết định, không phải đoạn code này. */
(function (global) {
  "use strict";
  const B = global.BCMBackend;
  const isDoc = (u) => /^docs\//.test(String(u || ""));
  const isBook = (u) => /^docs\/book-/.test(String(u || ""));

  const SIGN_TTL_MS = 45 * 60 * 1000;
  let allowCache = { uid: null, ok: false };
  const signCache = new Map();    // path -> { url, exp }
  const signInFlight = new Map(); // path -> Promise<string>

  if (B && B.onAuthChange) {
    B.onAuthChange(function () {
      allowCache = { uid: null, ok: false };
      signCache.clear();
      signInFlight.clear();
    });
  }

  async function api(path, body) {
    if (B.ensureFreshToken) {
      await B.ensureFreshToken();
    } else {
      await B.selectRows("tracks?select=id&limit=1");
    }
    const c = global.BCM_SUPABASE_CONFIG;
    const s = B.getSession();
    return fetch(c.url + path, {
      method: "POST",
      headers: { apikey: c.anonKey, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
  }

  function dialog(html) {
    let el = document.getElementById("gate");
    if (!el) {
      el = document.createElement("div");
      el.id = "gate";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.style.cssText = "position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(12,18,28,.55)";
      document.body.appendChild(el);
    }
    el.innerHTML = '<div class="auth-dialog"><div class="auth-dialog-head"><h3>Tải tài liệu</h3>' +
      '<button type="button" class="auth-close" aria-label="Đóng">✕</button></div>' + html + "</div>";
    el.querySelector(".auth-close").onclick = () => el.remove();
    return el;
  }

  // true nếu được đọc tài liệu; nếu chưa thì mở hộp thoại hướng dẫn và trả false
  async function allow() {
    const user = B.getUser();
    if (!user) {
      const el = dialog('<p>Tài liệu dành cho người đã đăng ký. Đăng nhập, rồi điền họ tên và số điện thoại.</p><button type="button" class="btn" id="gate-login">Đăng nhập bằng Google</button>');
      el.querySelector("#gate-login").onclick = () => B.signInGoogle();
      return false;
    }
    if (allowCache.ok && allowCache.uid === user.uid) return true;
    const rows = await B.selectRows("profiles?select=phone,consent_at,role&id=eq." + encodeURIComponent(user.uid));
    const p = rows && rows[0];
    if (p && (p.role === "admin" || (p.phone && p.consent_at))) {
      allowCache = { uid: user.uid, ok: true };
      return true;
    }
    const el = dialog('<form id="gate-form" style="display:flex;flex-direction:column;gap:10px">' +
      '<input class="auth-field" name="n" placeholder="Họ và tên" required minlength="2" maxlength="80" autocomplete="name">' +
      '<input class="auth-field" name="p" type="tel" placeholder="Số điện thoại (0912345678)" required maxlength="15" autocomplete="tel">' +
      '<label style="font-size:13px;display:flex;gap:8px"><input type="checkbox" required> <span>Tôi đồng ý cho trang lưu họ tên và số điện thoại theo <a href="privacy.html" target="_blank" rel="noopener">chính sách quyền riêng tư</a>.</span></label>' +
      '<div class="demo-err" id="gate-err" role="alert"></div><button class="btn" type="submit">Lưu và tiếp tục</button></form>');
    el.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const res = await api("/rest/v1/rpc/submit_profile", { p_name: f.n.value, p_phone: f.p.value });
      if (res.ok) {
        allowCache = { uid: user.uid, ok: true };
        el.innerHTML = "";
        dialog("<p>Đã lưu. Bấm lại vào tài liệu để mở.</p>");
      } else {
        el.querySelector("#gate-err").textContent = "Kiểm tra lại họ tên và số điện thoại (10 số, bắt đầu bằng 0).";
      }
    };
    return false;
  }

  function sign(url) {
    const now = Date.now();
    const cached = signCache.get(url);
    if (cached && cached.exp > now) return Promise.resolve(cached.url);
    if (signInFlight.has(url)) return signInFlight.get(url);

    const p = (async function () {
      try {
        const res = await api("/storage/v1/object/sign/docs/" + encodeURIComponent(url.slice(5)), { expiresIn: 3600 });
        if (!res.ok) throw new Error("sign " + res.status);
        const j = await res.json();
        const signed = global.BCM_SUPABASE_CONFIG.url + "/storage/v1" + j.signedURL;
        signCache.set(url, { url: signed, exp: Date.now() + SIGN_TTL_MS });
        return signed;
      } finally {
        signInFlight.delete(url);
      }
    })();
    signInFlight.set(url, p);
    return p;
  }

  function prefetchSign(docOrId) {
    const u = B && B.getUser && B.getUser();
    if (!u || !allowCache.ok || allowCache.uid !== u.uid) return;
    const d = typeof docOrId === "string" && global.BCMContentIndex ? global.BCMContentIndex.getById(docOrId) : docOrId;
    if (!d || !isDoc(d.url) || isBook(d.url)) return;
    const target = d.previewUrl || d.url;
    if (isDoc(target)) sign(target).catch(function () {});
  }

  const fail = () => dialog("<p>Không mở được tài liệu. Kiểm tra mạng rồi thử lại.</p>");
  const noBook = () => dialog("<p>Đây là sách có bản quyền nên trang không phát hành file. Bạn tìm mua từ nhà xuất bản nhé.</p>");

  document.addEventListener("click", async (e) => {
    const a = e.target.closest && e.target.closest('a[href^="docs/"]');
    if (!a) return;
    e.preventDefault();
    const url = a.getAttribute("href");
    if (isBook(url)) return noBook();
    const download = a.hasAttribute("download");
    const tab = download ? null : global.open("", "_blank");
    try {
      if (!(await allow())) { if (tab) tab.close(); return; }
      const link = await sign(url);
      if (download) global.location.href = link + "&download=" + encodeURIComponent(url.slice(5));
      else if (tab) { tab.opener = null; tab.location.href = link; }
      else global.location.href = link;
    } catch (err) { if (tab) tab.close(); fail(); }
  }, true);

  global.BCMDocGate = { prefetchSign: prefetchSign };

  const V = global.BCMDocViewer;
  if (!V) return;
  async function secured(docOrId, run) {
    const d = typeof docOrId === "string" ? global.BCMContentIndex.getById(docOrId) : docOrId;
    if (!d || !isDoc(d.url)) return run(docOrId);
    if (isBook(d.url)) { noBook(); return null; }
    try {
      if (!(await allow())) return null;
      let orig, preview;
      if (d.previewUrl && d.previewUrl !== d.url && isDoc(d.previewUrl)) {
        const pair = await Promise.all([sign(d.url), sign(d.previewUrl)]);
        orig = pair[0];
        preview = pair[1];
      } else {
        orig = await sign(d.url);
        preview = orig;
      }
      // Giữ sizeMb thật để tối ưu streaming; đánh dấu isPrivate để không lưu file riêng tư vào Cache API đĩa
      return run(Object.assign({}, d, {
        url: orig + "&download=" + encodeURIComponent(d.url.slice(5)),
        previewUrl: preview,
        isPrivate: true,
        cacheKey: d.id
      }));
    } catch (err) { fail(); return null; }
  }
  const openModal = V.openModal, mountInline = V.mountInline;
  V.openModal = (d, o) => secured(d, (x) => openModal(x, o));
  V.mountInline = (c, d, o) => secured(d, (x) => mountInline(c, x, o));
})(window);
