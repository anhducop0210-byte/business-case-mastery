/* Bản tiếng Anh của giao diện: menu, trang chủ, tab Cuộc thi và các nút chung.
 * Dịch theo đúng chuỗi tiếng Việt; thêm chuỗi mới vào bảng bên dưới. Nội dung bài học giữ tiếng Việt. */
(function () {
  "use strict";
  let lang = "vi";
  try { lang = localStorage.getItem("bcm_lang") || "vi"; } catch (e) {}

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "lang-toggle";
  btn.textContent = lang === "en" ? "Tiếng Việt" : "English";
  btn.lang = lang === "en" ? "vi" : "en";
  btn.onclick = () => {
    try { localStorage.setItem("bcm_lang", lang === "en" ? "vi" : "en"); } catch (e) {}
    location.reload();
  };
  const foot = document.getElementById("sidebar-foot");
  if (foot) foot.appendChild(btn);
  if (lang !== "en") return;
  document.documentElement.lang = "en";

  const T = {
    "Casebook cho vòng tuyển MT & tư vấn": "Casebook for MT & consulting recruiting",
    "Đã học": "Progress", "Mục lục": "Contents", "Lý thuyết": "Theory", "Business case là gì": "What is a business case",
    "Khung tư duy": "Frameworks", "Dạng case và ngành": "Case types & industries", "Tự giải": "Self-study", "Đề thi thật": "Real cases",
    "Luyện có chấm điểm": "Graded practice", "Tra cứu": "Reference", "Cuộc thi": "Competitions", "Tài liệu": "Documents",
    "Đăng nhập bằng Google": "Sign in with Google", "Đăng nhập bằng Google →": "Sign in with Google →", "Đăng nhập": "Sign in",
    "Để giữ tiến độ trên mọi thiết bị": "Keep your progress on every device", "Đăng xuất": "Sign out", "Đã đồng bộ": "Synced",
    "Đang đồng bộ...": "Syncing...", "Giao diện:": "Theme:", "Sáng": "Light", "Tối": "Dark", "Theo hệ thống": "System",
    "Quyền riêng tư": "Privacy", "Luyện": "Practice", "Đề thật": "Cases",
    "Luyện business case,": "Practice business cases,", "từ khái niệm đến": "from the basics to", "phòng phỏng vấn": "the interview room",
    "Bảy phần học theo thứ tự, kèm 24 case phỏng vấn, 24 đề aptitude và 54 tài liệu đọc ngay trên trang. Đăng nhập nếu muốn giữ tiến độ giữa các thiết bị.":
      "Seven modules in order, plus 24 interview cases, 24 aptitude tests and 54 documents you can read online. Sign in to keep your progress across devices. Lesson content is in Vietnamese.",
    "Bộ guideline tổng (185MB) và video bài giảng quá lớn để đưa lên web. Nội dung chính đã được viết lại trong các phần trên; video vẫn cần mở trên máy.":
      "The full guideline (185MB) and lecture videos are too large for the web. The core content is rewritten in the modules above.",
    "Case hôm nay": "Case of the day", "Giải case này": "Solve this case", "Tiếp tục học:": "Continue:", "Vào tiếp →": "Resume →",
    "Hiểu Business Case là gì": "Understand what a business case is", "Khái niệm, lộ trình tuyển dụng MT, chân dung ứng viên.": "The concept, the MT hiring path and the ideal candidate.",
    "Nắm khung tư duy giải case": "Master the case-solving frameworks", "Quy trình 6 bước + các framework kinh điển: MECE, 3C, Profit tree, Market sizing...": "A six-step process and classic frameworks: MECE, 3C, profit tree, market sizing...",
    "Case Marketing chuyên sâu": "Marketing cases in depth", "STP, 4P, Brand Funnel, Brand P&L, đòn bẩy tăng trưởng.": "STP, 4P, brand funnel, brand P&L, growth levers.",
    "Phân loại dạng case & ngành": "Case types & industries", "Profitability, Launching, M&A, Brand Comm... + playbook theo ngành.": "Profitability, launching, M&A, brand comms and industry playbooks.",
    "Luyện case thật có đáp án": "Real cases with answers", "Harvard, HSBC, UVTN, CBS — làm trước, đối chiếu sau.": "Harvard, HSBC, UVTN, CBS: solve first, compare after.",
    "Luyện Aptitude Test": "Aptitude test practice", "Numerical, Verbal, Logic — luyện tốc độ cho vòng 2.": "Numerical, verbal and logical speed practice for round two.",
    "Case Interview Thực Chiến": "Live case interview", "Mô phỏng McKinsey / Bain / BCG & Finance Case 6 bước kèm giải mã ý đồ ra đề.": "Six-step McKinsey/Bain/BCG and finance case simulations with the intent behind each.",
    "Lọc theo mảng và loại, đọc PDF và slide ngay trên trang.": "Filter by area and type; read PDFs and slides online.",
    "24 đề": "24 tests", "24 case": "24 cases", "54 file": "54 files",
    "Cuộc thi business case cho sinh viên": "Business case competitions for students",
    "Nhìn trước một năm để chuẩn bị. Lịch dự đoán dựa trên các mùa trước, hãy kiểm tra với ban tổ chức. Bấm vào một dòng để xem chi tiết. Cập nhật lần cuối":
      "Plan a year ahead. Dates are estimated from past seasons, so check with the organisers. Click a row for details (details are in Vietnamese). Last updated",
    "Tất cả": "All", "Việt Nam": "Vietnam", "Quốc tế": "International", "Mở đơn": "Applications", "Thi, Việt Nam": "Competition, Vietnam",
    "Thi, quốc tế": "Competition, international", "✓ đã công bố lịch 2027, còn lại là dự đoán": "✓ 2027 dates published, others are estimates",
    "Cuộc thi / chương trình": "Competition / programme", "Chưa đủ dữ liệu để đoán lịch": "Not enough data to estimate",
    "Tìm theo tên, đơn vị, lĩnh vực": "Search by name, organiser, field", "Không có cuộc thi nào khớp.": "No matching competitions.",
    "Xem nguồn": "View source", "Đơn vị:": "Organiser:", "Đối tượng:": "Eligibility:", "Lệ phí:": "Fee:", "Giải thưởng:": "Prize:", "Ngôn ngữ:": "Language:",
    "Độ khó:": "Difficulty:", "Ghi chú:": "Notes:", "Miễn phí": "Free", "Tiếng Anh": "English", "Tiếng Việt": "Vietnamese", "khó": "hard", "Khó": "Hard", "trung bình": "medium", "dễ": "easy",
    "Độ tin cậy cao.": "High confidence.", "Độ tin cậy trung bình.": "Medium confidence.", "Độ tin cậy thấp.": "Low confidence.",
    "Thời gian thi": "Competition window", "Tìm cuộc thi": "Search competitions", "Nhóm cuộc thi": "Competition category", "Điều hướng học tập": "Study navigation", "Nguồn:": "Source:", "Xem": "View", "Đóng": "Close",
    "Góp ý": "Feedback", "Góp ý cho trang": "Send feedback", "Gửi ẩn danh": "Send anonymously", "Gửi góp ý": "Send",
    "Tên của bạn": "Your name", "Bạn thấy chỗ nào cần sửa, muốn thêm gì?": "What should we fix or add?",
    "Bạn đang gửi ẩn danh. Muốn ký tên thì đăng nhập Google trước.": "You are sending anonymously. Sign in with Google to add your name.",
    "Đã nhận góp ý. Cảm ơn bạn.": "Got it, thank you.", "Tải tài liệu": "Download documents",
    "Tài liệu dành cho người đã đăng ký. Đăng nhập, rồi điền họ tên và số điện thoại.": "Documents are for registered users. Sign in, then add your name and phone number.",
    "Họ và tên": "Full name", "Lưu và tiếp tục": "Save and continue", "Đồng bộ tiến độ đa thiết bị": "Sync progress across devices",
    "Mở rộng màn hình": "Full width", "Đã lưu": "Saved", "Mở bài": "Open exercise", "Chưa có nháp nào.": "No saved notes yet.",
    "Tự lưu và đồng bộ theo tài khoản của bạn.": "Saved and synced to your account.", "Tự lưu trên máy này. Đăng nhập để xem lại trên máy khác.": "Saved on this device. Sign in to see it elsewhere.", "Hiện lại menu": "Show menu", "Nháp": "Scratchpad", "Tờ nháp": "Scratchpad", "Gõ": "Type", "Vẽ": "Draw", "Tẩy": "Eraser", "Hoàn tác": "Undo", "Xoá hết": "Clear",
    "Phóng to": "Expand", "Thu nhỏ": "Shrink", "Gõ nháp ở đây: cây vấn đề, phép tính, ý chính...": "Issue tree, maths, key points...",
    "Nhóm:": "Group:", "Trạng thái:": "Status:", "Đang đọc dở": "In progress", "Đã xong": "Completed", "Chưa đọc": "Unread",
    "Thống kê đọc tài liệu": "Reading statistics", "Các file đang đọc dở": "Currently reading", "Đọc tiếp": "Resume", "Xem lại": "Review",
    "Thu gọn": "Collapse", "Mở rộng": "Expand",
    "Nền tảng & Khung giải Case": "Foundations & Case Frameworks",
    "Playbook ngành": "Industry Playbooks",
    "Casebook MBA & Sách quốc tế": "MBA Casebooks & Books",
    "Đề thi thật & Case Study": "Real Competition Cases & Case Studies",
    "Aptitude Test & Đề tuyển dụng Big 4": "Aptitude Tests & Big 4 Samples",
    "Template Slide trình bày": "Slide Templates"
  };
  // Chuỗi có phần thay đổi
  const when = (s) => s
    .replace(/Mở đơn tháng (\d+)(?: đến (\d+))? \(theo mùa (\d+)\)/, (m, a, b, y) => "Applications: " + months(a, b) + " (" + y + " season)")
    .replace(/Thi tháng (\d+)(?: đến (\d+))? \((lịch 2027 đã công bố|dự đoán)\)/, (m, a, b, k) => "Competition: " + months(a, b) + (k === "dự đoán" ? " (estimated)" : " (2027 dates published)"));
  const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const months = (a, b) => MONTHS[a - 1] + (b ? " to " + MONTHS[b - 1] : "");
  const RULES = [
    [/^Đã góp ý lúc (\S+), ngày (\S+)\. Cảm ơn bạn\.$/, (m, t, d) => "Sent at " + t + " on " + d + ". Thank you."],
    [/^(Mở đơn|Thi) tháng .+$/, (m) => when(m)],
    [/^(Business case, chiến lược|Marketing, sáng tạo|Tài chính, kế toán|Logistics|Công nghệ, dữ liệu, TMĐT|Khởi nghiệp, bền vững|Nhân sự, kinh doanh, mô phỏng|Chương trình tuyển dụng \(MT\)|Mọi nhóm)( \(\d+\))?$/,
      (m, a, n) => CATS[a] + (n || "")],
    [/^(Việt Nam|Quốc tế) · (.+)$/, (m, a, b) => T[a] + " · " + (CATS[b] || b)],
    [/^Chưa đủ dữ liệu để đoán lịch \((\d+)\)$/, (m, n) => "Not enough data to estimate (" + n + ")"]
  ];
  const CATS = { "Mọi nhóm": "All categories", "Business case, chiến lược": "Business case, strategy", "Marketing, sáng tạo": "Marketing, creative",
    "Tài chính, kế toán": "Finance, accounting", "Logistics": "Logistics", "Công nghệ, dữ liệu, TMĐT": "Tech, data, e-commerce",
    "Khởi nghiệp, bền vững": "Startup, sustainability", "Nhân sự, kinh doanh, mô phỏng": "HR, sales, simulation", "Chương trình tuyển dụng (MT)": "Graduate (MT) programmes" };

  function tr(s) {
    const k = s.replace(/\s+/g, " ").trim();
    if (!k) return null;
    let v = T[k];
    if (v === undefined) for (const [re, fn] of RULES) if (re.test(k)) { v = k.replace(re, fn); break; }
    return v === undefined || v === k ? null : s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
  }
  const ATTRS = ["placeholder", "aria-label"];
  function walk(node) {
    if (node.nodeType === 3) { const v = tr(node.nodeValue); if (v !== null) node.nodeValue = v; return; }
    if (node.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.tagName)) {
      if (node.nodeType === 1 && node.tagName === "TEXTAREA") attrs(node);
      return;
    }
    attrs(node);
    node.childNodes.forEach(walk);
  }
  function attrs(el) {
    ATTRS.forEach((a) => { const v = el.getAttribute(a) && tr(el.getAttribute(a)); if (v) el.setAttribute(a, v); });
  }
  walk(document.body);
  btn.textContent = "Tiếng Việt";
  new MutationObserver((list) => list.forEach((m) => {
    if (m.type === "characterData") walk(m.target);
    else m.addedNodes.forEach(walk);
  })).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
