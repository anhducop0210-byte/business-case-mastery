/* Nút "Góp ý": gửi ẩn danh, hoặc kèm tên khi đã đăng nhập Google. */
(function (global) {
  "use strict";
  const B = global.BCMBackend;
  if (!B || !B.isConfigured()) return;

  function open() {
    const user = B.getUser();
    const el = document.createElement("div");
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.className = "fb-overlay";
    el.addEventListener("click", (e) => { if (e.target === el) el.remove(); });
    el.innerHTML = '<div class="fb-card"><div class="auth-dialog-head"><h3>Góp ý cho trang</h3><button type="button" class="auth-close" aria-label="Đóng">✕</button></div>' +
      '<form style="display:flex;flex-direction:column;gap:10px">' +
      (user
        ? '<label style="display:flex;gap:8px;font-size:13.5px"><input type="checkbox" name="anon"> <span>Gửi ẩn danh</span></label>' +
          '<input class="auth-field" name="who" aria-label="Tên của bạn" placeholder="Tên của bạn" maxlength="80">'
        : '<p style="font-size:13px;color:var(--ink-faint)">Bạn đang gửi ẩn danh. Muốn ký tên thì đăng nhập Google trước.</p>') +
      '<textarea class="auth-field" name="msg" rows="5" required minlength="3" maxlength="2000" aria-label="Nội dung góp ý" placeholder="Bạn thấy chỗ nào cần sửa, muốn thêm gì?"></textarea>' +
      (user ? '<p style="font-size:12px;color:var(--ink-faint)">Nếu không ẩn danh, góp ý kèm email và số điện thoại trong hồ sơ của bạn.</p>' : "") +
      '<div class="demo-err" role="alert"></div><button class="btn" type="submit">Gửi góp ý</button></form></div>';
    document.body.appendChild(el);
    const form = el.querySelector("form");
    const close = () => el.remove();
    el.querySelector(".auth-close").onclick = close;
    el.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    if (user) {
      form.who.value = user.displayName;
      form.anon.onchange = () => { form.who.style.display = form.anon.checked ? "none" : ""; };
    }
    form.msg.focus();
    form.onsubmit = async (e) => {
      e.preventDefault();
      const anon = !user || form.anon.checked;
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      try {
        const c = global.BCM_SUPABASE_CONFIG;
        const token = !anon && B.getSession() ? B.getSession().access_token : c.anonKey;
        const res = await fetch(c.url + "/rest/v1/rpc/submit_feedback", {
          method: "POST",
          headers: { apikey: c.anonKey, Authorization: "Bearer " + token, "Content-Type": "application/json" },
          body: JSON.stringify({ p_message: form.msg.value, p_anonymous: anon, p_name: anon ? null : form.who.value, p_route: global.location.hash.slice(0, 120) })
        });
        if (!res.ok) throw new Error(res.status);
        const now = new Date();
        form.innerHTML = "<p>Đã góp ý lúc " + now.toLocaleTimeString("vi-VN", { hour12: false }) + ", ngày " + now.toLocaleDateString("vi-VN") + ". Cảm ơn bạn.</p>";
      } catch (err) {
        btn.disabled = false;
        form.querySelector(".demo-err").textContent = "Chưa gửi được. Thử lại sau ít phút.";
      }
    };
  }

  const b = document.createElement("button");
  b.type = "button";
  b.id = "feedback-btn";
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z"/></svg><span>Góp ý</span>';
  b.onclick = open;
  document.body.appendChild(b);
})(window);
