(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (v) => Number(v || 0).toLocaleString("vi-VN");
  const when = (v) => (v ? new Date(v).toLocaleDateString("vi-VN") : "—");

  const at = (v) => (v ? new Date(v).toLocaleTimeString("vi-VN", { hour12: false }) + " · " + when(v) : "—");

  function say(html) { $("state").innerHTML = html; }

  function table(head, rows, empty) {
    if (!rows.length) return '<p class="muted">' + empty + "</p>";
    return '<div class="scroll"><table><thead><tr>' + head.map((h) => "<th>" + h + "</th>").join("") +
      "</tr></thead><tbody>" + rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") +
      "</tbody></table></div>";
  }

  // 14 ngày gần nhất, ngày không có dữ liệu vẫn hiện cột 0 (ngày tính theo UTC như trong database)
  function last14(traffic) {
    const by = {};
    traffic.forEach((t) => { by[t.day] = t; });
    return Array.from({ length: 14 }, (_, i) => {
      const day = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10);
      return Object.assign({ day: day, unique_sessions: 0, pageviews: 0 }, by[day]);
    });
  }
  const shortDay = (d) => d.slice(8, 10) + "/" + d.slice(5, 7);

  function render(users, traffic, cases, feedback) {
    const week = Date.now() - 7 * 86400000;
    const days = last14(traffic);
    const max = Math.max(1, ...days.map((d) => Number(d.unique_sessions)));
    const kpis = [
      ["Người đăng ký", users.length],
      ["Mới trong 7 ngày", users.filter((u) => new Date(u.created_at).getTime() > week).length],
      ["Lượt truy cập hôm nay", days[13].unique_sessions],
      ["Lượt giải case", users.reduce((s, u) => s + Number(u.case_attempts), 0)],
      ["Lượt làm quiz", users.reduce((s, u) => s + Number(u.quiz_attempts), 0)]
    ];
    const played = cases.filter((c) => Number(c.total_attempts) > 0).slice(0, 10);

    $("board").innerHTML =
      '<div class="kpis">' + kpis.map((k) => '<div class="kpi"><b>' + num(k[1]) + "</b>" + k[0] + "</div>").join("") + "</div>" +
      '<h2>Phiên truy cập, 14 ngày gần nhất</h2><div class="readout" id="readout">Rê chuột vào cột để xem chi tiết. Cao nhất: ' + num(max) + " phiên/ngày.</div>" +
      '<div class="chart">' + days.map((d) => {
        const label = shortDay(d.day) + ": " + num(d.unique_sessions) + " phiên, " + num(d.pageviews) + " lượt xem";
        const h = Number(d.unique_sessions) ? Math.max(3, Number(d.unique_sessions) / max * 100) : 0;
        return '<div class="col" tabindex="0" data-label="' + label + '" aria-label="' + label + '"><i style="height:' + h + '%"></i></div>';
      }).join("") + "</div>" +
      '<div class="axis"><span>' + shortDay(days[0].day) + "</span><span>" + shortDay(days[13].day) + "</span></div>" +
      '<h2>Học viên</h2><input id="find" type="search" placeholder="Tìm theo tên hoặc email" aria-label="Tìm học viên"><div id="users"></div>' +
      "<h2>Case được làm nhiều</h2>" + table(["Case", "Số lượt", "Điểm trung bình"],
        played.map((c) => [esc(c.code) + " · " + esc(c.title_vi), num(c.total_attempts), esc(c.avg_score)]), "Chưa có lượt giải case nào.") +
      "<h2>Góp ý mới nhất</h2>" + table(["Người gửi", "Nội dung", "Ngày"],
        feedback.map((f) => [
          f.name ? esc(f.name) + '<div class="muted">' + esc(f.phone || f.email || "") + "</div>" : "Ẩn danh",
          '<div style="white-space:pre-wrap;text-align:left;min-width:240px;max-width:480px">' + esc(f.message) + "</div>",
          at(f.created_at)
        ]), "Chưa có góp ý nào.") +
      '<p class="muted">Số liệu lấy lúc ' + new Date().toLocaleString("vi-VN") + ". Tải lại trang để cập nhật.</p>";

    function drawUsers(q) {
      const list = users.filter((u) => (u.display_name + " " + u.email + " " + (u.full_name || "") + " " + (u.phone || "")).toLowerCase().includes(q));
      $("users").innerHTML = table(["Học viên", "SĐT", "Đăng ký", "Hoạt động", "Phần đã học", "Case", "Quiz", "Điểm quiz TB", "Tài liệu"],
        list.map((u) => [
          esc(u.full_name || u.display_name) + '<div class="muted">' + esc(u.email) + "</div>", esc(u.phone || "—"),
          when(u.created_at), when(u.updated_at), num(u.modules_done) + "/7", num(u.case_attempts),
          num(u.quiz_attempts), Number(u.quiz_attempts) ? num(u.avg_quiz_pct) + "%" : "—", num(u.docs_read)
        ]), "Không có học viên nào khớp.");
    }
    drawUsers("");
    $("find").addEventListener("input", (e) => drawUsers(e.target.value.trim().toLowerCase()));
    document.querySelectorAll(".col").forEach((c) => {
      const show = () => { $("readout").textContent = c.dataset.label; };
      c.addEventListener("mouseenter", show);
      c.addEventListener("focus", show);
    });
    $("board").hidden = false;
    say("");
  }

  async function start() {
    const user = await BCMBackend.init();
    if (!user) {
      say('<p>Đăng nhập bằng tài khoản quản trị để xem.</p><button id="login" type="button">Đăng nhập bằng Google</button>');
      $("login").addEventListener("click", () => BCMBackend.signInGoogle());
      return;
    }
    try {
      const me = await BCMBackend.selectRows("profiles?select=role&id=eq." + encodeURIComponent(user.uid));
      if (!me || !me[0] || me[0].role !== "admin") {
        say("<p>Tài khoản " + esc(user.email) + " không có quyền quản trị.</p>");
        return;
      }
      const data = await Promise.all([
        BCMBackend.selectRows("v_admin_user_overview?select=*&order=updated_at.desc"),
        BCMBackend.selectRows("v_admin_daily_traffic?select=*&order=day.desc&limit=30"),
        BCMBackend.selectRows("v_admin_case_performance?select=*&order=total_attempts.desc"),
        BCMBackend.selectRows("feedback?select=*&order=created_at.desc&limit=100")
      ]);
      render(data[0], data[1], data[2], data[3]);
    } catch (e) {
      say("<p>Không tải được số liệu (" + esc(e.message) + "). Thử tải lại trang.</p>");
    }
  }
  start();
})();
