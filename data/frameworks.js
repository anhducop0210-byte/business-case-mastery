/* ============================================================
   DATA MODULE: Learning Modules, Frameworks & Case Types
   ============================================================ */
(function (global) {
  'use strict';

  const MODULES = ["whatiscase","toolkit","marketing","casetypes","practice","aptitude","caseinterview"];

  const ROADMAP = [
   {k:"whatiscase",n:"1",t:"Hiểu Business Case là gì",d:"Khái niệm, lộ trình tuyển dụng MT, chân dung ứng viên."},
   {k:"toolkit",n:"2",t:"Nắm khung tư duy giải case",d:"Quy trình 6 bước + các framework kinh điển: MECE, 3C, Profit tree, Market sizing..."},
   {k:"marketing",n:"3",t:"Case Marketing chuyên sâu",d:"STP, 4P, Brand Funnel, Brand P&L, đòn bẩy tăng trưởng."},
   {k:"casetypes",n:"4",t:"Phân loại dạng case & ngành",d:"Profitability, Launching, M&A, Brand Comm... + playbook theo ngành."},
   {k:"practice",n:"5",t:"Luyện case thật có đáp án",d:"Harvard, HSBC, UVTN, CBS — làm trước, đối chiếu sau."},
   {k:"aptitude",n:"6",t:"Luyện Aptitude Test",d:"Numerical, Verbal, Logic — luyện tốc độ cho vòng 2."},
   {k:"caseinterview",n:"7",t:"Case Interview Thực Chiến",d:"Mô phỏng McKinsey / Bain / BCG & Finance Case 6 bước kèm giải mã ý đồ ra đề."},
  ];

  const MT_FUNNEL = [
   {t:"1. CV Application",d:"Sàng lọc hồ sơ, thư xin việc — thể hiện định hướng & thành tích rõ ràng."},
   {t:"2. Aptitude Test",d:"Numerical, Verbal, Logical reasoning — giới hạn thời gian rất chặt."},
   {t:"3. Initial Interview",d:"Phỏng vấn sơ bộ về động lực, hiểu biết ngành, hiểu biết công ty."},
   {t:"4. Assessment Center",d:"Nơi business case xuất hiện nhiều nhất: case cá nhân, case nhóm, bài thuyết trình."},
   {t:"5. Final Interview",d:"Phỏng vấn với quản lý cấp cao — đánh giá tư duy chiến lược & văn hoá phù hợp."},
  ];

  const MT_SKILLS = [
   {e:"👑",t:"Leadership",d:"Dẫn dắt nhóm, ra quyết định, chịu trách nhiệm kết quả."},
   {e:"🧩",t:"Problem-solving",d:"Cấu trúc hoá vấn đề mơ hồ, suy luận có logic."},
   {e:"💻",t:"Digital",d:"Thành thạo công cụ số, đọc hiểu dữ liệu."},
   {e:"🛠",t:"Functional",d:"Kiến thức chuyên môn theo phòng ban ứng tuyển."},
   {e:"🤝",t:"People skills",d:"Giao tiếp, thuyết trình, làm việc nhóm hiệu quả."},
  ];

  const FAQ = [
   {q:"Case study trong MT khác gì case interview tư vấn (McKinsey/BCG)?",a:"Case MT thường làm một mình hoặc theo nhóm trong thời gian cố định rồi trình bày, ít đối thoại qua lại với người phỏng vấn như case tư vấn. Nhưng khung tư duy nền (structuring, MECE, hypothesis-driven) giống nhau — học một lần dùng được cho cả hai."},
   {q:"Không mạnh tiếng Anh thì có bất lợi không?",a:"Đa số case MT tại Việt Nam ra đề và yêu cầu trình bày bằng tiếng Việt. Tiếng Anh cần khi case lấy ngữ cảnh tập đoàn toàn cầu (HSBC, Unilever...) hoặc đọc tài liệu tham khảo nước ngoài — không phải yếu tố quyết định nếu tư duy cấu trúc tốt."},
   {q:"Cần chuẩn bị trong bao lâu?",a:"Nắm khung tư duy (Module 2–3) mất khoảng 1–2 tuần học nghiêm túc. Sau đó cần ít nhất 5–8 case thật để luyện phản xạ — nên trải đều, không nhồi trong vài ngày cuối."},
   {q:"Làm sao biết mình giải 'đúng hướng' khi không có người chấm?",a:"Dùng chính đáp án vô địch trong Module 5 để đối chiếu cách tiếp cận (không phải để chép số liệu) — viết structure của bạn ra giấy trước, rồi so sánh khác biệt ở đâu."},
  ];

  const PROCESS = [
   {n:"1",t:"Làm rõ đề bài (Clarify)",d:"Xác định ai là người ra quyết định, mục tiêu thật sự là gì, phạm vi (ngành/thị trường/khung thời gian).",ex:"LOCA: người ra quyết định là CEO. Mục tiêu: hiểu NGUYÊN NHÂN lợi nhuận giảm trước khi bàn giải pháp. Phạm vi: toàn bộ chuỗi, 24 tháng gần nhất."},
   {n:"2",t:"Xây cấu trúc (Structure / Issue tree)",d:"Bẻ vấn đề lớn thành các nhánh MECE (không chồng lấn, không bỏ sót) — ví dụ Lợi nhuận = Doanh thu − Chi phí, rồi bẻ tiếp từng nhánh.",ex:"Lợi nhuận ↓ → Doanh thu ↓ (giá hay lượng?) hoặc Chi phí ↑ (nguyên liệu, thuê mặt bằng, nhân sự?) — vẽ issue tree 2 tầng trước khi đụng số liệu."},
   {n:"3",t:"Đặt giả thuyết (Hypothesize)",d:"Trước khi có đủ dữ liệu, đặt giả thuyết nhánh nào khả năng cao là nguyên nhân chính — để ưu tiên phân tích đúng chỗ, tránh phân tích lan man.",ex:"Giả thuyết: khách/cửa hàng/ngày không đổi nhiều, nhưng giá nguyên liệu (cà phê, sữa) tăng 25% → biên lợi nhuận bị bào — cần kiểm tra số liệu chi phí trước."},
   {n:"4",t:"Phân tích dữ liệu (Analyze)",d:"Lấy đúng số cần để kiểm chứng/loại giả thuyết — ưu tiên tính nhanh bằng số tròn, không sa vào chi tiết thừa.",ex:"Biên gộp giảm từ 62% → 51% trong 2 năm, đúng lúc giá cà phê robusta thế giới tăng mạnh — giả thuyết được xác nhận một phần."},
   {n:"5",t:"Tổng hợp (Synthesize)",d:"Gộp các phát hiện thành 2–3 insight chính, theo nguyên tắc 'trả lời trước, giải thích sau' (Pyramid Principle).",ex:"Insight: 70% sụt giảm lợi nhuận đến từ chi phí nguyên liệu tăng, không phải mất khách — nghĩa là bài toán là PRICING/SOURCING, không phải MARKETING."},
   {n:"6",t:"Đề xuất & trình bày (Recommend)",d:"Đề xuất cụ thể, khả thi, có thứ tự ưu tiên và rủi ro đi kèm — không dừng ở 'cần cải thiện marketing'.",ex:"Đề xuất: (1) đàm phán lại hợp đồng nguyên liệu dài hạn, (2) tăng giá bán có chọn lọc 5–8% ở dòng cao cấp, (3) thử công thức giảm 10% định lượng cà phê mà không đổi vị — review lại sau 1 quý."},
  ];

  const FRAMEWORKS = [
   {e:"🌳",t:"MECE",s:"Mutually Exclusive, Collectively Exhaustive",l:"Mọi cách chia nhỏ vấn đề phải: không trùng lặp giữa các nhánh (Mutually Exclusive) và không bỏ sót phần nào (Collectively Exhaustive). Đây là nguyên tắc nền cho issue tree.",source:{label:"Case Mastery 1 (docs)",url:"docs/case-mastery-1-overview.pdf"}},
   {e:"🧭",t:"3C",s:"Company · Customer · Competitor",l:"Khung phân tích tổng quan môi trường kinh doanh: năng lực công ty, nhu cầu & hành vi khách hàng, động thái đối thủ — dùng khi case hỏi 'nên làm gì' ở tầm chiến lược.",source:{label:"igotanoffer.com",url:"https://igotanoffer.com/blogs/mckinsey-case-interview-blog/case-interview"}},
   {e:"💰",t:"Profit Tree",s:"Lợi nhuận = Doanh thu − Chi phí",l:"Doanh thu = Giá × Lượng; Lượng = Số khách × Tần suất × Giá trị đơn hàng. Chi phí = Cố định + Biến đổi. Đây là khung mặc định cho mọi case 'lợi nhuận giảm/tăng'.",source:{label:"Case Mastery 3 (docs)",url:"docs/case-mastery-3-profitability.pdf"}},
   {e:"📐",t:"Market Sizing",s:"Top-down / Bottom-up",l:"Top-down: lấy tổng thị trường rồi lọc dần theo % phù hợp. Bottom-up: xây từ đơn vị nhỏ nhất (khách hàng, cửa hàng) nhân lên. Case hay yêu cầu ước lượng nhanh bằng số tròn, nêu rõ giả định.",source:{label:"tomorrowmarketers.org",url:"https://blog.tomorrowmarketers.org/market-sizing-lam-sao-de-tinh-quy-mo-thi-truong/"}},
   {e:"⚔️",t:"Porter 5 Forces",s:"5 áp lực cạnh tranh",l:"Đối thủ hiện tại, đối thủ mới gia nhập, sản phẩm thay thế, quyền lực nhà cung cấp, quyền lực khách hàng — dùng khi case hỏi về mức độ hấp dẫn của một ngành/thị trường.",source:{label:"hbr.org",url:"https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy"}},
   {e:"🎯",t:"SWOT",s:"Strengths · Weaknesses · Opportunities · Threats",l:"Đơn giản nhưng dễ bị dùng hời hợt — chỉ hiệu quả khi mỗi mục được viết cụ thể, có số liệu, và dẫn tới hành động, không phải liệt kê chung.",source:{label:"preplounge.com",url:"https://www.preplounge.com/en/articles/case-interview"}},
  ];

  const CASETYPES = [
   {t:"Case Lợi nhuận suy giảm",pill:"Profitability",when:"Doanh thu/lợi nhuận giảm theo thời gian, cần tìm nguyên nhân.",frame:"Profit Tree: Doanh thu ↓ hay Chi phí ↑? Giá hay Lượng? Nội bộ hay thị trường?",pit:"Vội kết luận nguyên nhân trước khi tách rạch doanh thu và chi phí.",doc:"cm3"},
   {t:"Case Ra mắt sản phẩm mới",pill:"Launching / NPD",when:"Công ty cân nhắc tung sản phẩm/dịch vụ mới.",frame:"STP → 4P → quy mô thị trường (market sizing) → P&L dự kiến → rủi ro go/no-go.",pit:"Quên đánh giá quy mô thị trường thực tế, chỉ nói 'sản phẩm hay'.",doc:"cm4"},
   {t:"Case M&A / Thâm nhập thị trường",pill:"M&A / Market Entry",when:"Mua lại, sáp nhập, hoặc gia nhập một thị trường/ngành mới.",frame:"Độ hấp dẫn thị trường (Porter 5 Forces) + năng lực công ty (3C) + định giá & synergy cơ bản.",pit:"Bỏ qua rủi ro tích hợp (integration risk) sau M&A.",doc:"cm2"},
   {t:"Case Truyền thông thương hiệu",pill:"Brand Communication",when:"Brand health giảm, cần chiến dịch truyền thông/tái định vị.",frame:"Brand Funnel (chỗ nào đang rớt: awareness, consideration, hay loyalty?) → chọn kênh & message phù hợp.",pit:"Đề xuất campaign trước khi xác định đang rớt ở tầng nào của funnel.",doc:"cm5"},
   {t:"Case Tài chính (Finance)",pill:"Finance",when:"Case hỏi về đầu tư, ngân sách, cấu trúc vốn, định giá cơ bản.",frame:"Đọc đúng chỉ số (ROI, payback period, NPV cơ bản) trước khi kết luận nên/không nên đầu tư.",pit:"Nhầm lẫn giữa lợi nhuận kế toán và dòng tiền thực tế.",doc:"cm8"},
   {t:"Case phỏng vấn cá nhân",pill:"Personal Interview",when:"Case nhỏ, giải một mình, thường trong vòng phỏng vấn ban đầu.",frame:"Cấu trúc gọn trong 2–3 phút nói, ưu tiên 1 kết luận rõ + 2 lý do, không lan man.",pit:"Nói quá nhiều chi tiết nhỏ trước khi nêu kết luận chính.",doc:"cm6"},
   {t:"Case Assessment Center (nhóm)",pill:"Group Case",when:"Làm việc nhóm, có người quan sát đánh giá kỹ năng teamwork.",frame:"Phân vai rõ (ai dẫn dắt, ai tổng hợp, ai trình bày), quản lý thời gian nhóm chặt.",pit:"Tranh nói, không ai chịu tổng hợp ý kiến chung trước khi hết giờ.",doc:"cm7"},
  ];

  const MKT_4P = [
   {t:"Product",d:"Sản phẩm/dịch vụ giải quyết nhu cầu gì, khác biệt ở đâu so với đối thủ."},
   {t:"Price",d:"Chiến lược giá: thâm nhập (giá thấp chiếm thị phần) hay hớt váng (giá cao, định vị cao cấp)."},
   {t:"Place",d:"Kênh phân phối: truyền thống, hiện đại (siêu thị), hay online/D2C."},
   {t:"Promotion",d:"Cách tiếp cận & thuyết phục khách hàng: quảng cáo, khuyến mãi, PR, influencer."},
  ];

  const BRAND_FUNNEL = [
   {n:"①",t:"Awareness",d:"Khách hàng có biết đến thương hiệu không?",ex:"LOCA: 80% dân văn phòng khu vực biết tên, nhưng chỉ 30% nhớ được đúng định vị 'cà phê specialty giá vừa phải'."},
   {n:"②",t:"Consideration",d:"Khi có nhu cầu, thương hiệu có nằm trong danh sách lựa chọn không?",ex:"Chỉ 35% người biết LOCA đưa vào top-3 lựa chọn khi muốn mua cà phê mang đi."},
   {n:"③",t:"Preference",d:"So với các lựa chọn khác, thương hiệu có được ưu tiên hơn không?",ex:"Trong top-3, LOCA thường xếp sau 2 chuỗi lớn hơn về độ 'quen thuộc'."},
   {n:"④",t:"Usage",d:"Khách hàng có thực sự mua/dùng không, tần suất ra sao?",ex:"Khách cũ mua trung bình 2 lần/tháng — thấp hơn mức 4 lần/tháng của ngành."},
   {n:"⑤",t:"Loyalty",d:"Khách có quay lại, giới thiệu cho người khác không?",ex:"Chỉ 20% khách cũ được xem là 'trung thành' — đây là tầng đáng đầu tư nhất vì chi phí giữ khách rẻ hơn tìm khách mới."},
  ];

  global.BCM_CONTENT = {
    MODULES: MODULES,
    ROADMAP: ROADMAP,
    MT_FUNNEL: MT_FUNNEL,
    MT_SKILLS: MT_SKILLS,
    FAQ: FAQ,
    PROCESS: PROCESS,
    FRAMEWORKS: FRAMEWORKS,
    CASETYPES: CASETYPES,
    MKT_4P: MKT_4P,
    BRAND_FUNNEL: BRAND_FUNNEL
  };
})(window);
