/* Chế độ tập trung (ẩn menu khi làm case / aptitude) và tờ nháp gõ chữ hoặc viết bằng bút.
 * Nháp chỉ lưu trên máy này (localStorage), tách theo từng trang. */
(function () {
  "use strict";
  const $ = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const button = (text, cls, on) => { const b = $("button", cls, text); b.type = "button"; b.onclick = on; return b; };

  /* ---- Chế độ tập trung ---- */
  const focusBtn = button("Mở rộng màn hình", "ws-fab ws-focus", () => setFocus(!document.body.classList.contains("focus-mode")));
  document.body.appendChild(focusBtn);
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
  new MutationObserver(sync).observe(document.querySelector("main"), { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  /* ---- Tờ nháp ---- */
  const panel = $("section", "ws-pad");
  panel.hidden = true;
  panel.setAttribute("aria-label", "Tờ nháp");
  const head = $("div", "ws-head");
  const text = $("textarea", "ws-text");
  text.placeholder = "Gõ nháp ở đây: cây vấn đề, phép tính, ý chính...";
  const canvas = $("canvas", "ws-canvas");
  const ctx = canvas.getContext("2d");
  let key = "", data = { text: "", strokes: [] }, mode = "type", erasing = false, current = null, penSeen = false;

  const tabType = button("Gõ", "ws-btn", () => setMode("type"));
  const tabDraw = button("Viết tay", "ws-btn", () => setMode("draw"));
  const eraser = button("Tẩy", "ws-btn", () => { erasing = !erasing; eraser.classList.toggle("on", erasing); });
  const undo = button("Hoàn tác", "ws-btn", () => { data.strokes.pop(); save(); redraw(); });
  const clear = button("Xoá hết", "ws-btn", () => {
    if (!confirm("Xoá toàn bộ nháp của trang này?")) return;
    data = { text: "", strokes: [] }; text.value = ""; save(); redraw();
  });
  const big = button("Phóng to", "ws-btn", () => { const on = panel.classList.toggle("big"); big.textContent = on ? "Thu nhỏ" : "Phóng to"; redraw(); });
  const close = button("Đóng", "ws-btn", () => { panel.hidden = true; });
  head.append(tabType, tabDraw, eraser, undo, clear, big, close);
  const note = $("p", "ws-note", "Nháp tự lưu trên máy này, không đồng bộ sang máy khác.");
  panel.append(head, text, canvas, note);
  const padBtn = button("Nháp", "ws-fab ws-open", () => { panel.hidden = !panel.hidden; if (!panel.hidden) { load(); setMode(mode); } });
  document.body.append(padBtn, panel);

  const pageKey = () => "bcm_note:" + (location.hash || "#overview");
  function load() {
    key = pageKey();
    try { data = JSON.parse(localStorage.getItem(key)) || { text: "", strokes: [] }; } catch (e) { data = { text: "", strokes: [] }; }
    text.value = data.text;
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(data)); note.textContent = "Nháp tự lưu trên máy này, không đồng bộ sang máy khác."; }
    catch (e) { note.textContent = "Bộ nhớ máy đã đầy, nét mới chưa được lưu. Hãy xoá bớt nháp."; }
  }
  function setMode(m) {
    mode = m;
    text.hidden = m !== "type";
    canvas.hidden = eraser.hidden = undo.hidden = m !== "draw";
    tabType.classList.toggle("on", m === "type");
    tabDraw.classList.toggle("on", m === "draw");
    redraw();
  }
  // Toạ độ lưu theo điểm ảnh CSS để nét không bị méo khi đổi cỡ khung
  function redraw() {
    if (canvas.hidden || panel.hidden) return;
    const r = canvas.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    canvas.width = r.width * d; canvas.height = r.height * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    data.strokes.forEach(draw);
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
  window.addEventListener("resize", redraw);
  window.addEventListener("hashchange", () => { sync(); if (!panel.hidden) { load(); redraw(); } });
  sync();
})();
