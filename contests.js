(function () {
  "use strict";
  const root = document.getElementById("contest-list");
  const list = window.BCM_COMPETITIONS || [];
  if (!root) return;
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Trục cố định T1 đến T12 (lịch lặp lại hằng năm), có vạch đánh dấu hôm nay
  const now = new Date();
  const todayPos = ((now.getMonth() + (now.getDate() - 1) / 31) / 12 * 100).toFixed(2);

  // Một khoảng vắt qua năm mới được vẽ thành hai đoạn, đoạn nối tiếp có dấu ›
  function bars(range, cls, label) {
    if (!range) return "";
    const a = range[0], b = range[1];
    const parts = a <= b ? [[a, b, ""]] : [[a, 12, " to"], [1, b, " from"]];
    return parts.map((p) => '<i class="tl-bar ' + cls + p[2] + '" style="grid-column:' + p[0] + " / " + (p[1] + 1) + '" title="' + label + '"></i>').join("");
  }
  const shortName = (n) => n.replace(/\s*\([^)]*\)/g, "").split(" – ")[0].replace(/ (Business )?(Case )?Competition$/, " Case").trim();
  const span = (r) => (r[0] === r[1] ? "tháng " + r[0] : "tháng " + r[0] + " đến " + r[1]);
  const next = (c) => { const r = c.apply || c.event; return r ? r[0] : 99; };

  const CATS = { all: "Mọi nhóm", case: "Business case, chiến lược", mkt: "Marketing, sáng tạo", fin: "Tài chính, kế toán", log: "Logistics",
    tech: "Công nghệ, dữ liệu, TMĐT", startup: "Khởi nghiệp, bền vững", biz: "Nhân sự, kinh doanh, mô phỏng", job: "Chương trình tuyển dụng (MT)" };
  const CONF = { "cao": "Độ tin cậy cao", "trung bình": "Độ tin cậy trung bình", "thấp": "Độ tin cậy thấp" };
  const catSel = document.getElementById("contest-cat");
  const find = document.getElementById("contest-find");
  Object.keys(CATS).forEach((k) => {
    const n = k === "all" ? list.length : list.filter((c) => c.cat === k).length;
    catSel.add(new Option(CATS[k] + " (" + n + ")", k));
  });

  function detail(c) {
    const info = [c.apply ? "Mở đơn " + span(c.apply) + " (theo mùa " + c.year + ")" : "",
      c.event ? "Thi " + span(c.event) + (c.confirmed ? " (lịch 2027 đã công bố)" : " (dự đoán)") : ""].filter(Boolean).join(". ");
    const rows = [["Đơn vị", c.org], ["Đối tượng", c.who], ["Lệ phí", c.fee], ["Giải thưởng", c.prize], ["Ngôn ngữ", c.language], ["Độ khó", c.level], ["Ghi chú", c.note]]
      .filter((r) => r[1]).map((r) => "<p><b>" + r[0] + ":</b> " + esc(r[1]) + "</p>").join("");
    return '<div class="tl-detail"><p><b>' + esc(c.name) + "</b></p>" + (info ? "<p>" + esc(info) + ".</p>" : "") + rows +
      (c.confidence ? "<p>" + CONF[c.confidence] + ".</p>" : "") +
      '<a class="pill-btn" href="' + esc(c.url) + '" target="_blank" rel="noopener">Xem nguồn</a></div>';
  }
  const sub = (c) => (c.scope === "vn" ? "Việt Nam" : "Quốc tế") + " · " + esc(CATS[c.cat]);

  let scope = "all";
  function draw() {
    const q = find.value.trim().toLowerCase();
    const rows = list.filter((c) => (scope === "all" || c.scope === scope) && (catSel.value === "all" || c.cat === catSel.value) &&
      (!q || (c.name + " " + (c.org || "") + " " + (c.field || "")).toLowerCase().includes(q))).sort((a, b) => next(a) - next(b));
    const dated = rows.filter((c) => c.apply || c.event);
    const undated = rows.filter((c) => !c.apply && !c.event);
    const head = Array.from({ length: 12 }, (_, i) => "<span" + (i === now.getMonth() ? ' class="now"' : "") + ">T" + (i + 1) + "</span>").join("");
    const badge = (c) => '<em class="tl-badge ' + c.scope + '">' + (c.scope === "vn" ? "VN" : "INTL") + "</em>";
    root.innerHTML =
      '<div class="tl-legend"><span><i class="tl-key apply"></i>Mở đơn</span><span><i class="tl-key vn"></i>Thi, Việt Nam</span><span><i class="tl-key intl"></i>Thi, quốc tế</span><span>✓ đã công bố lịch 2027, còn lại là dự đoán</span></div>' +
      '<div class="tl-scroll"><div class="tl" style="--today:' + todayPos + '%"><div class="tl-row tl-head"><div class="tl-name">Cuộc thi / chương trình</div><div class="tl-track">' + head + "</div></div>" +
      dated.map((c) => '<details class="tl-item"><summary class="tl-row"><div class="tl-name" title="' + esc(c.name) + '">' + badge(c) + "<b>" +
        esc(shortName(c.name)) + (c.confirmed ? " ✓" : "") + '</b></div><div class="tl-track">' + bars(c.apply, "apply", "Mở đơn") +
        bars(c.event, c.scope, "Thời gian thi") + "</div></summary>" + detail(c) + "</details>").join("") + "</div></div>" +
      (undated.length ? '<h3 class="tl-sub">Chưa đủ dữ liệu để đoán lịch (' + undated.length + ")</h3>" + undated.map((c) =>
        '<details class="tl-item tl-plain"><summary><b>' + esc(c.name) + "</b><small>" + sub(c) + "</small></summary>" + detail(c) + "</details>").join("") : "") +
      (rows.length ? "" : '<p class="tl-undated">Không có cuộc thi nào khớp.</p>');
    if (!dated.length) root.querySelector(".tl-legend").hidden = root.querySelector(".tl-scroll").hidden = true;
  }
  document.querySelectorAll("[data-scope]").forEach((b) => b.addEventListener("click", () => {
    scope = b.dataset.scope;
    document.querySelectorAll("[data-scope]").forEach((x) => x.classList.toggle("on", x === b));
    draw();
  }));
  catSel.addEventListener("change", draw);
  find.addEventListener("input", draw);
  document.getElementById("contest-checked").textContent = window.BCM_COMPETITIONS_CHECKED.split("-").reverse().join("/");
  draw();
})();
