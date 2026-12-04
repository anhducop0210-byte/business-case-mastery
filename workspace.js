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
  // Chữ gõ và nét vẽ nằm chồng trên cùng một tờ
  const sheet = $("div", "ws-sheet");
  sheet.append(text, canvas);
  const ctx = canvas.getContext("2d");
  let key = "", data = { text: "", strokes: [] }, mode = "type", erasing = false, current = null, penSeen = false;

  const tabType = button("Gõ", "ws-btn", () => setMode("type"));
  const tabDraw = button("Vẽ", "ws-btn", () => setMode("draw"));
  const eraser = button("Tẩy", "ws-btn", () => { erasing = !erasing; eraser.classList.toggle("on", erasing); });
  const undo = button("Hoàn tác", "ws-btn", () => { data.strokes.pop(); save(); redraw(); });
  const clear = button("Xoá hết", "ws-btn", () => {
    if (!confirm("Xoá toàn bộ nháp của trang này?")) return;
    data = { text: "", strokes: [] }; text.value = ""; save(); redraw();
  });
  const big = button("Phóng to", "ws-btn", () => { const on = panel.classList.toggle("big"); if (on) panel.removeAttribute("style"); else restore(); big.textContent = on ? "Thu nhỏ" : "Phóng to"; redraw(); });
  const close = button("Đóng", "ws-btn", () => { panel.hidden = true; });
  head.append(tabType, tabDraw, eraser, undo, clear, big, close);
  const note = $("p", "ws-note", "Nháp tự lưu trên máy này, không đồng bộ sang máy khác.");
  panel.append(head, sheet, note);
  ["nw", "ne", "sw", "se"].forEach((corner) => {
    const grip = $("span", "ws-grip " + corner);
    grip.setAttribute("aria-hidden", "true");
    panel.appendChild(grip);
    drag(grip, corner);
  });
  drag(head, "move");
  const padBtn = button("Nháp", "ws-fab ws-open", () => { panel.hidden = !panel.hidden; if (!panel.hidden) { if (!panel.classList.contains("big")) restore(); load(); setMode(mode); } });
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
  window.addEventListener("hashchange", () => { sync(); if (!panel.hidden) { load(); redraw(); } });
  sync();
})();
