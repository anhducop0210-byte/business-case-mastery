(function () {
  "use strict";
  const root = document.getElementById("contest-list");
  const list = window.BCM_COMPETITIONS || [];
  if (!root) return;
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const day = (d) => d.split("-").reverse().join("/");
  const today = new Date().toLocaleDateString("sv");

  // Trạng thái chỉ suy ra từ ngày đã có nguồn; không đoán
  function status(c) {
    if (c.deadline && c.deadline >= today) return { rank: 0, text: "Nhận đơn đến " + day(c.deadline), open: true };
    if (c.deadline) return { rank: 3, text: "Đã đóng đơn " + day(c.deadline) };
    if (c.end && c.end >= today) return { rank: 1, text: "Mùa 2026–27, xem hạn nộp" };
    if (c.end) return { rank: 3, text: "Đã kết thúc" };
    return { rank: 2, text: "Chưa công bố lịch" };
  }

  let scope = "all";
  function draw() {
    const rows = list.filter((c) => scope === "all" || c.scope === scope)
      .map((c) => Object.assign({ s: status(c) }, c))
      .sort((a, b) => a.s.rank - b.s.rank || (a.end || "9").localeCompare(b.end || "9"));
    root.innerHTML = rows.map((c) =>
      '<article class="contest"><div><h3>' + esc(c.name) + "</h3>" +
      '<p class="contest-meta">' + (c.scope === "vn" ? "Việt Nam" : "Quốc tế") + " · " + esc(c.field) + " · " + esc(c.org) + "</p>" +
      "<p>" + esc(c.who) + ". " + esc(c.when) + ".</p></div>" +
      '<div class="contest-side"><span' + (c.s.open ? ' class="hl"' : "") + ">" + esc(c.s.text) + "</span>" +
      '<a class="pill-btn" href="' + esc(c.url) + '" target="_blank" rel="noopener">Xem nguồn</a></div></article>').join("");
  }
  document.querySelectorAll("[data-scope]").forEach((b) => b.addEventListener("click", () => {
    scope = b.dataset.scope;
    document.querySelectorAll("[data-scope]").forEach((x) => x.classList.toggle("on", x === b));
    draw();
  }));
  document.getElementById("contest-checked").textContent = day(window.BCM_COMPETITIONS_CHECKED);
  draw();
})();
