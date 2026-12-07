/* Chế độ tập trung (ẩn menu khi làm case / aptitude) và tờ nháp gõ chữ hoặc viết bằng bút.
 * Nháp gắn theo từng case / đề / phần học. Lưu trên máy; đăng nhập thì đồng bộ vào bảng user_notes. */
(function () {
  "use strict";
  const $ = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const button = (text, cls, on) => { const b = $("button", cls, text); b.type = "button"; b.onclick = on; return b; };

  /* ---- Chế độ tập trung ---- */
  const focusBtn = button("Mở rộng màn hình", "ws-fab ws-focus", () => setFocus(!document.body.classList.contains("focus-mode")));
  // Một thanh chung cho các nút nổi, để không lệch hay đè nhau trên bất kỳ cỡ màn hình nào
  const dock = $("div", "ws-dock");
  document.body.appendChild(dock);
  dock.appendChild(focusBtn);
  function setFocus(on) {
    document.body.classList.toggle("focus-mode", on);
    focusBtn.textContent = on ? "Hiện lại menu" : "Mở rộng màn hình";
    focusBtn.setAttribute("aria-pressed", String(on));
  }
  function inRunner() {
    return Boolean(document.querySelector(".section.active .qr-bar"));
  }
  function sync() {
    const show = inRunner();
    focusBtn.hidden = !show;
    if (!show && document.body.classList.contains("focus-mode")) setFocus(false);
  }
  new MutationObserver(() => { sync(); follow(); }).observe(document.querySelector("main"), { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  /* ---- Tờ nháp ---- */
  const panel = $("section", "ws-pad");
  panel.hidden = true;
  panel.setAttribute("aria-label", "Tờ nháp");
  const head = $("div", "ws-head");
  const text = $("textarea", "ws-text");
  text.placeholder = "Gõ nháp ở đây: cây vấn đề, phép tính, ý chính...";
  const canvas = $("canvas", "ws-canvas");
  // Chữ gõ và nét vẽ nằm chồng trên cùng một tờ
  const sheet = $("div", "ws-sheet");
  sheet.append(text, canvas);
  const ctx = canvas.getContext("2d");
  let ctxNow = null, key = "", data = { text: "", strokes: [] }, mode = "type", erasing = false, current = null, penSeen = false;

  const tabType = button("Gõ", "ws-btn", () => setMode("type"));
  const tabDraw = button("Vẽ", "ws-btn", () => setMode("draw"));
  const eraser = button("Tẩy", "ws-btn", () => { erasing = !erasing; eraser.classList.toggle("on", erasing); });
  const undo = button("Hoàn tác", "ws-btn", () => { data.strokes.pop(); save(); redraw(); });
  const clear = button("Xoá hết", "ws-btn", () => {
    if (!confirm("Xoá toàn bộ nháp của trang này?")) return;
    data.text = ""; data.strokes = []; text.value = ""; save(); redraw();
  });
  const big = button("Phóng to", "ws-btn", () => { const on = panel.classList.toggle("big"); if (on) panel.removeAttribute("style"); else restore(); big.textContent = on ? "Thu nhỏ" : "Phóng to"; redraw(); });
  const close = button("Đóng", "ws-btn", () => { panel.hidden = true; });
  const saved = button("Đã lưu", "ws-btn", () => showList(list.hidden));
  head.append(tabType, tabDraw, eraser, undo, clear, saved, big, close);
  const caption = $("div", "ws-caption");
  const captionText = $("strong");
  const goto = button("Mở bài", "ws-btn", () => { if (ctxNow && /^#/.test(ctxNow.link)) { location.hash = ctxNow.link; showList(false); } });
  caption.append(captionText, goto);
  const list = $("div", "ws-list");
  list.hidden = true;
  const note = $("p", "ws-note");
  panel.append(head, caption, sheet, list, note);
  ["nw", "ne", "sw", "se"].forEach((corner) => {
    const grip = $("span", "ws-grip " + corner);
    grip.setAttribute("aria-hidden", "true");
    panel.appendChild(grip);
    drag(grip, corner);
  });
  drag(head, "move");
  const padBtn = button("Nháp", "ws-fab ws-open", () => { panel.hidden = !panel.hidden; if (!panel.hidden) { if (!panel.classList.contains("big")) restore(); showList(false); open(context()); setMode(mode); } });
  dock.appendChild(padBtn);
  const feedback = document.getElementById("feedback-btn");
  if (feedback) dock.appendChild(feedback);
  document.body.appendChild(panel);

  /* ---- Nháp thuộc về bài nào ---- */
  const PREFIX = "bcm_note:", OWNER = "bcm_note_owner";
  function context() {
    const sec = document.querySelector(".section.active");
    const code = sec && sec.querySelector(".ci-code"), kase = sec && sec.querySelector(".ci-case-title");
    if (code && kase) return { key: "case:" + code.textContent, title: code.textContent + " · " + kase.textContent, link: "#case/" + code.textContent };
    const quiz = sec && sec.querySelector("[data-quiz-id]");
    if (quiz) {
      const id = quiz.getAttribute("data-quiz-id");
      return { key: "quiz:" + id, title: "Đề · " + quiz.textContent, link: id === "mock" ? "#aptitude" : "#aptitude/" + id };
    }
    const name = sec ? sec.id.replace("sec-", "") : "overview";
    const h2 = sec && sec.querySelector("h2");
    return { key: "page:" + name, title: h2 ? h2.textContent.trim() : "Mục lục", link: "#" + name };
  }
  const empty = () => ({ text: "", strokes: [] });
  function read(k) {
    try {
      const d = JSON.parse(localStorage.getItem(PREFIX + k));
      return d && Array.isArray(d.strokes) ? d : null;
    } catch (e) { return null; }
  }
  function write(k, d) {
    try { localStorage.setItem(PREFIX + k, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  function keys() {
    return Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).map((k) => k.slice(PREFIX.length)).filter((k) => k.indexOf("__") !== 0);
  }
  function open(c) {
    ctxNow = c; key = c.key;
    data = read(key) || empty();
    text.value = data.text;
    captionText.textContent = c.title;
    goto.hidden = context().key === c.key;
    status();
  }
  function showList(on) {
    list.hidden = !on;
    sheet.hidden = caption.hidden = on;
    saved.classList.toggle("on", on);
    [tabType, tabDraw, clear].forEach((b) => { b.hidden = on; });
    eraser.hidden = undo.hidden = on || mode !== "draw";
    if (!on) { redraw(); return; }
    list.textContent = "";
    const items = keys().map((k) => [k, read(k)]).filter((x) => x[1] && (x[1].text.trim() || x[1].strokes.length))
      .sort((x, y) => (y[1].updated || 0) - (x[1].updated || 0));
    if (!items.length) list.appendChild($("p", "ws-note", "Chưa có nháp nào."));
    items.forEach(([k, d]) => {
      const title = d.title || k;
      const row = button("", "ws-item", () => { showList(false); open({ key: k, title: title, link: d.link || "" }); redraw(); });
      row.append($("b", "", title), $("small", "", d.updated ? new Date(d.updated).toLocaleString("vi-VN") : ""));
      list.appendChild(row);
    });
  }

  /* ---- Lưu và đồng bộ ---- */
  const B = window.BCMBackend;
  const user = () => (B && B.isConfigured() && B.getUser()) || null;
  let tooBig = false;
  function status() {
    note.textContent = tooBig ? "Nháp này quá lớn để đồng bộ, chỉ lưu trên máy này."
      : user() ? "Tự lưu và đồng bộ theo tài khoản của bạn." : "Tự lưu trên máy này. Đăng nhập để xem lại trên máy khác.";
  }
  const timers = {};
  function save() {
    data.title = ctxNow.title; data.link = ctxNow.link; data.updated = Date.now(); data.dirty = true;
    if (!write(key, data)) { note.textContent = "Bộ nhớ máy đã đầy, nét mới chưa được lưu. Hãy xoá bớt nháp."; return; }
    const k = key;
    clearTimeout(timers[k]);
    timers[k] = setTimeout(() => push(k), 1500);
  }
  async function push(k) {
    const u = user(), d = read(k);
    if (!u || !d) return;
    const body = { text: d.text, strokes: d.strokes };
    tooBig = new Blob([JSON.stringify(body)]).size > 280000;
    status();
    if (tooBig) return;
    try {
      const res = await B.rest("user_notes?on_conflict=user_id,note_key", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({ user_id: u.uid, note_key: k, title: (d.title || "").slice(0, 200), link: (d.link || "").slice(0, 120), body: body, updated_at: new Date(d.updated).toISOString() })
      });
      const now = read(k);
      if (res.ok && now && now.updated === d.updated) { delete now.dirty; write(k, now); }
    } catch (e) { /* mất mạng: giữ cờ dirty, lần sau đẩy lại */ }
  }
  let pulling = false;
  async function sync_() {
    const u = user();
    let owner = null;
    try { owner = localStorage.getItem(OWNER); } catch (e) { return; }
    if (!u) {
      // Đã đăng xuất: bỏ bản sao đã đồng bộ để người dùng chung máy không đọc được
      if (owner && !localStorage.getItem("bcm_sb_session")) keys().forEach((k) => { const d = read(k); if (d && !d.dirty) localStorage.removeItem(PREFIX + k); });
      return;
    }
    if (pulling) return;
    pulling = true;
    try {
      if (owner && owner !== u.uid) keys().forEach((k) => localStorage.removeItem(PREFIX + k));
      localStorage.setItem(OWNER, u.uid);
      const res = await B.rest("user_notes?select=note_key,title,link,body,updated_at&order=updated_at.desc&limit=100");
      if (!res.ok) return;
      (await res.json()).forEach((r) => {
        if (r.note_key && r.note_key.indexOf("__") === 0) return;
        const local = read(r.note_key), at = Date.parse(r.updated_at);
        if (local && (local.updated || 0) >= at) return;
        if (!r.body || !Array.isArray(r.body.strokes)) return;
        write(r.note_key, { text: String(r.body.text || ""), strokes: r.body.strokes, title: r.title, link: r.link, updated: at });
      });
      for (const k of keys()) { const d = read(k); if (d && d.dirty) await push(k); }
      if (!panel.hidden && ctxNow && list.hidden && !current && document.activeElement !== text) { open(ctxNow); redraw(); }
    } catch (e) { /* offline: dùng bản trên máy */ } finally { pulling = false; status(); }
  }
  if (B && B.onAuthChange) B.onAuthChange(sync_);
  sync_(); // init() có thể đã báo trạng thái trước khi file này chạy

  // Chuyển sang case / đề khác khi tờ nháp đang mở thì đổi theo
  function follow() {
    if (panel.hidden || !list.hidden || current) return;
    const c = context();
    if (c.key !== key) { open(c); redraw(); }
  }
  function setMode(m) {
    mode = m;
    canvas.classList.toggle("drawing", m === "draw");
    eraser.hidden = undo.hidden = m !== "draw";
    if (m === "draw") text.blur();
    tabType.classList.toggle("on", m === "type");
    tabDraw.classList.toggle("on", m === "draw");
    redraw();
  }
  // Toạ độ lưu theo điểm ảnh CSS để nét không bị méo khi đổi cỡ khung
  function redraw() {
    if (panel.hidden) return;
    const r = canvas.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    canvas.width = r.width * d; canvas.height = r.height * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    data.strokes.forEach(draw);
  }
  /* ---- Kéo di chuyển và đổi cỡ từ bốn góc ---- */
  const BOX = "bcm_pad_box";
  function place(b) {
    const W = window.innerWidth, H = window.innerHeight;
    const w = Math.min(Math.max(b.w, 280), W - 8), h = Math.min(Math.max(b.h, 240), H - 8);
    const x = Math.min(Math.max(b.x, 4), W - w - 4), y = Math.min(Math.max(b.y, 4), H - h - 4);
    Object.assign(panel.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px", right: "auto", bottom: "auto" });
  }
  function restore() {
    try { const b = JSON.parse(localStorage.getItem(BOX)); if (b) place(b); } catch (e) {}
  }
  function drag(handle, kind) {
    handle.addEventListener("pointerdown", (e) => {
      if (panel.classList.contains("big") || e.target.closest("button")) return;
      e.preventDefault();
      const r = panel.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
      handle.setPointerCapture(e.pointerId);
      const move = (m) => {
        const dx = m.clientX - sx, dy = m.clientY - sy;
        const b = { x: r.left, y: r.top, w: r.width, h: r.height };
        if (kind === "move") { b.x += dx; b.y += dy; }
        else {
          if (kind.includes("e")) b.w += dx; else { b.w = Math.max(280, r.width - dx); b.x = r.right - b.w; }
          if (kind.includes("s")) b.h += dy; else { b.h = Math.max(240, r.height - dy); b.y = r.bottom - b.h; }
        }
        place(b); redraw();
      };
      const up = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
        const n = panel.getBoundingClientRect();
        try { localStorage.setItem(BOX, JSON.stringify({ x: n.left, y: n.top, w: n.width, h: n.height })); } catch (err) {}
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    });
  }
  function draw(s) {
    ctx.globalCompositeOperation = s.e ? "destination-out" : "source-over";
    ctx.strokeStyle = getComputedStyle(panel).color;
    ctx.lineWidth = s.e ? 22 : 2.2;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(s.p[0], s.p[1]);
    for (let i = 0; i < s.p.length; i += 2) ctx.lineTo(s.p[i], s.p[i + 1]);
    ctx.stroke();
  }
  const point = (e) => { const r = canvas.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "pen") penSeen = true;
    if (penSeen && e.pointerType === "touch") return; // đã dùng bút thì bỏ qua bàn tay tì lên màn hình
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    current = { id: e.pointerId, e: erasing ? 1 : 0, p: point(e) };
    data.strokes.push(current);
  });
  // Đang gõ mà chạm bút lên tờ thì tự chuyển sang vẽ
  text.addEventListener("pointerdown", (e) => { if (e.pointerType === "pen") { e.preventDefault(); setMode("draw"); } });
  canvas.addEventListener("pointermove", (e) => {
    if (!current || e.pointerId !== current.id) return;
    const last = current.p.slice(-2);
    current.p.push(...point(e));
    draw({ e: current.e, p: last.concat(current.p.slice(-2)) });
  });
  const end = (e) => { if (current && e.pointerId === current.id) { delete current.id; current = null; save(); } };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  text.addEventListener("input", () => { data.text = text.value; save(); });
  window.addEventListener("resize", () => { if (!panel.hidden && !panel.classList.contains("big") && panel.style.left) restore(); redraw(); });
  window.addEventListener("hashchange", () => { sync(); follow(); });
  sync();
})();
