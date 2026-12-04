# Bằng chứng kiểm tra MECE — Cấu trúc điều hướng & nội dung (Phase E2-Bổ sung)

Tài liệu này được lập **trước khi chỉnh sửa giao diện điều hướng**, nhằm chứng minh cấu trúc phân nhóm của **Business Case Mastery** đạt chuẩn **MECE** (*Mutually Exclusive* — không chồng lấn · *Collectively Exhaustive* — không bỏ sót) thay vì gộp cảm tính.

---

## 1. Tiêu chí phân nhóm duy nhất (Single Classification Axis)

Thay vì chia cảm tính theo "tên gọi", toàn bộ nội dung trên website được phân loại theo **đúng 1 trục duy nhất**:

> **Trục phân loại: Chế độ tương tác & Cơ chế phản hồi với người học (Learning Interaction & Feedback Mode)**

| Mã nhóm | Tên nhóm trên UI | Màu nhận diện & Icon | Định nghĩa rạch ròi (Điều kiện cần & đủ) |
|---|---|---|---|
| `hub` | **Trang chủ (`#overview`)** | Xanh rêu/trung tính · `⌂` | Trang điều phối trung tâm: hiển thị banner tiếp tục bài học dở, chỉ số tổng quan toàn hệ thống và lộ trình dẫn link sang các nhóm còn lại. **Không** chứa kiến thức học riêng và **không** chứa bài tập riêng. |
| `learn` | **Học lý thuyết (Module 1–4)** | Xanh ngọc (*Teal* `--cat-learn`) · `📘` | Đọc hiểu có cấu trúc về khái niệm, quy trình 6 bước, framework, mô hình Marketing, 7 dạng case & 6 playbook ngành. **Không** có đề thi bấm giờ, **không** chấm điểm đúng/sai. |
| `selfstudy` | **Thực hành tự giải — Đề PDF thật (Module 5)** | Hổ phách (*Amber* `--cat-pdf`) · `📄` · Badge **`PDF tự giải`** | Tập hợp các đề thi thật nguyên bản dạng PDF (Harvard, HSBC, UVTN, CBS) ghép cặp *Đề bài ↔ Đáp án vô địch/Lời giải*. Người học tự bấm giờ làm trên giấy rồi tự đối chiếu; hệ thống **không** có câu hỏi trắc nghiệm và **không** chấm điểm máy. |
| `interactive` | **Mô phỏng tương tác — Chấm điểm ngay (Module 6–7)** | Chàm (*Indigo* `--cat-sim`) · `⚡` · Badge **`Trắc nghiệm · 24 đề`** / **`Mô phỏng 6 bước`** | Người học thao tác chọn đáp án trực tiếp từng bước/từng câu trên web (có timer, máy tính nhanh, mở khóa Exhibit/dữ liệu), được hệ thống **tự động chấm điểm**, giải thích lỗi sai và giải mã ý đồ ra đề ngay lập tức. |
| `resource` | **Kho tài liệu gốc — Tra cứu (Tủ tài liệu `#library`)** | Xám đá (*Slate* `--cat-res`) · `🗂` · Badge **`Tra cứu 48 file`** | Chỉ mục tập trung toàn bộ **48 tài liệu gốc** trong thư mục `docs/` (cả PDF lẫn PPTX chuyển PDF xem ngay). Thiết kế tối ưu cho **tìm kiếm từ khóa + lọc 2 chiều** theo *Mảng (`category`)* và *Loại (`type`)*, xem trực tiếp trong web hoặc tải file gốc — **không** sắp xếp theo trình tự bài giảng hay ghép cặp thi thử. |

---

## 2. Bảng chứng minh MECE cho 100% đơn vị nội dung & nhánh con

| # | Đơn vị nội dung (và nhánh con) | Nhóm MECE | Vì sao CHỈ thuộc nhóm này (và KHÔNG thuộc nhóm khác) |
|---|---|---|---|
| 0 | **Trang chủ (`#overview`)** gồm: Banner Tiếp tục học, 4 thẻ KPI tổng quan, Lộ trình gợi ý 4 chặng, Lý do thiết kế | `hub` | Chỉ làm nhiệm vụ tổng hợp trạng thái và điều hướng sang các module khác; không chứa bài giảng (`learn`), không có đề PDF (`selfstudy`), không chấm điểm (`interactive`) và không lập chỉ mục file (`resource`). |
| 1 | **Module 1 (`#whatiscase`) — Business Case là gì**: Định nghĩa ngắn, So sánh Case study vs Case interview, Lộ trình MT 5 vòng, 5 nhóm năng lực MT, 4 FAQ | `learn` | Nội dung giải thích nền tảng để đọc hiểu; không có đề thi thật để tự giải (`selfstudy`), không có tương tác chấm điểm (`interactive`), và không phải kho tra cứu file thô (`resource`). |
| 2 | **Module 2 (`#toolkit`) — Khung tư duy giải case**: Quy trình 6 bước minh họa case LOCA, 6 Framework kinh điển (MECE, 3C, Profit Tree, Market Sizing, Porter 5 Forces, SWOT), Tài liệu nền & Template | `learn` | Cung cấp phương pháp luận & bộ công cụ tư duy chuẩn trước khi giải đề; các file gắn kèm ở cuối trang chỉ là liên kết bổ trợ minh họa bài giảng, không biến Module 2 thành đề thi (`selfstudy`), quiz chấm điểm (`interactive`) hay công cụ lọc 48 file (`resource`). |
| 3 | **Module 3 (`#marketing`) — Marketing chuyên sâu**: STP, Marketing Mix 4P/7P, Brand Funnel, Brand P&L, 3 đòn bẩy Ansoff, Mini case minh họa FMCG 20 tỷ | `learn` | Toàn bộ là kiến thức chuyên môn Marketing kèm ví dụ minh họa có sẵn lời giải mẫu ngay trong văn bản; không cho người học chọn đáp án chấm điểm (`interactive`) và không phải cặp đề–đáp án cuộc thi thật (`selfstudy`). |
| 4a | **Module 4 (`#casetypes`) — 7 dạng case thường gặp**: Profitability, Launching/NPD, M&A/Market Entry, Brand Comm, Finance, Personal Interview, Group Case | `learn` | Hệ thống hóa dấu hiệu nhận diện & khung vào bài lý thuyết theo từng dạng; không phải bài thi thật (`selfstudy`) hay bài tập chấm máy (`interactive`). |
| 4b | **Module 4 (nhánh `#industries`) — Playbook 6 ngành**: FMCG, Banking, E-commerce, E-wallet, F&B, Cosmetics | `learn` | Chỉ dẫn tri thức đặc thù ngành (chi phí, hành vi khách hàng, KPI) để học trước khi làm bài; alias `#industries` cuộn thẳng tới khối `#industry-playbook-block` trong Module 4 nên không tạo mục trùng lặp ngoài `learn`. |
| 5a | **Module 5 (`#practice`) — Harvard Business Case Competition (2023, 2024, 2025)** | `selfstudy` | Ghép cặp nguyên bản PDF Đề bài ↔ PDF Đáp án vô địch để người học tự làm trên giấy rồi đối chiếu; khác hoàn toàn `learn` (lý thuyết tổng quát) và `interactive` (không có engine chấm từng bước trên web). |
| 5b | **Module 5 — HSBC DEAR TOP16 (Teamwork Case 01–03 & Individual Test)** | `selfstudy` | Đề bài tình huống gốc dạng PDF tự đọc & tự giải; không có câu hỏi tương tác chấm tự động của web (`interactive`). |
| 5c | **Module 5 — UVTN 2025 Big Case (Đề bài + Lời giải Team 1 & Team 2)** | `selfstudy` | Đề và 2 bài giải gốc dạng PDF để tự đối chiếu cách lập luận; không phải hệ thống bài giảng lý thuyết (`learn`) hay trắc nghiệm chấm điểm (`interactive`). |
| 5d | **Module 5 — CBS Assessment Camp Marathon Case** | `selfstudy` | Đề case dài nguyên bản dạng PDF phục vụ tự rèn luyện độc lập; không chấm máy (`interactive`) và không thuộc nhóm tài liệu lý thuyết (`learn`). |
| 6a | **Module 6 (`#aptitude`) — Numerical + Data Sufficiency (8 đề · 64 câu)** | `interactive` | Câu hỏi tương tác kèm Bảng + Biểu đồ SVG + Máy tính bỏ túi, bấm chọn và chấm điểm tức thì theo đáp án chính xác — khác hẳn đọc lý thuyết (`learn`) và PDF tự chấm (`selfstudy`). |
| 6b | **Module 6 — Verbal Reasoning True / False / Cannot Say (8 đề · 64 câu)** | `interactive` | Đoạn văn phân tích 170–230 từ kèm câu hỏi nhận định chọn Đúng / Sai / Không đủ dữ kiện, hệ thống chấm điểm & giải thích từng câu. |
| 6c | **Module 6 — Logical Reasoning & Ma trận 3×3 SVG (8 đề · 64 câu)** | `interactive` | Bao gồm 32 ma trận hình học 3×3 SVG, ma trận số 2D và chuỗi quy luật kép được chấm điểm & lưu điểm cao nhất tự động trên web. |
| 6d | **Module 6 — Mock Exam Tổng hợp (15 câu / 15 phút đếm ngược)** | `interactive` | Bài thi thử tổng hợp 3 mảng có thanh đếm ngược thời gian, tự động nộp khi hết giờ và lưu lịch sử điểm theo mảng. |
| 7a | **Module 7 (`#caseinterview`) — Track General (GEN-01 đến GEN-12, hỗ trợ Song ngữ VN/EN)** | `interactive` | Mô phỏng phỏng vấn 6 bước (Clarify → Structure → Xin dữ liệu mở Exhibit → Phân tích tính toán → Tổng hợp → Đề xuất & Giải mã Ý đồ ra đề), chốt đáp án từng bước có chấm điểm tự động — khác hoàn toàn PDF tĩnh ở Module 5 (`selfstudy`). |
| 7b | **Module 7 — Track Functional → Finance (FIN-01 đến FIN-12, kèm `FIN-01..02` Song ngữ)** | `interactive` | Cùng cơ chế mô phỏng tương tác 6 bước chấm điểm tự động & máy tính nổi như `GEN`, chỉ chuyên sâu kịch bản Tài chính doanh nghiệp (M&A, CapEx, Cash Flow, WACC, IPO, EVA/SOTP). |
| 8 | **Tủ tài liệu gốc (`#library`) — Kho chỉ mục 48 file PDF/PPTX (`docs/`) phân theo 6 mảng × 7 loại** | `resource` | Mục đích duy nhất là tra cứu, lọc đa chiều (`category` + `type` + từ khóa) và xem trực tiếp tài liệu gốc trong trang (PDF.js / bản PDF chuyển từ PPTX) — không ép thứ tự bài giảng (`learn`), không ghép đề luyện theo bộ thi (`selfstudy`) và không chấm điểm (`interactive`). |

---

## 3. Tự phản biện Gap & Overlap (Kiểm tra trùng lặp & bỏ sót)

### A. Kiểm tra Overlap (Trùng lặp) — Đã phát hiện & xử lý 4 điểm
1. **Sách kinh điển bị lặp giữa Module 2 và Module 5 (Overlap thực sự)**:
   - *Hiện trạng cũ*: 3 cuốn sách (`book-cip` Case in Point, `book-mci` Mastering Case Interviews, `book-ci` Cracked It!) xuất hiện cả ở cuối Module 2 lẫn khối cuối Module 5.
   - *Khắc phục*: Giữ bộ sách tham khảo tại **Module 2** (nhóm `learn` — đọc nền tảng) và trong **Kho `#library`** (tra cứu), **gỡ bỏ danh sách trùng tại Module 5** và thay bằng 1 callout dẫn chéo sang `#library?type=t%C3%A0i%20li%E1%BB%87u%20tham%20kh%E1%BA%A3o` để Module 5 thuần túy là *Đề thi thật (PDF + đáp án)*.
2. **Dễ nhầm giữa Module 5 ("Đề case thật PDF") và Module 7 ("Case Interview tương tác")**:
   - *Hiện trạng cũ*: Cả hai đứng chung một nhóm lớn với icon số giống nhau, phải đọc tên mới phân biệt được đâu là PDF tĩnh, đâu là mô phỏng tương tác 6 bước.
   - *Khắc phục*: Tách thành **2 nhóm MECE tách biệt hẳn** (`📄 Thực hành tự giải — PDF` màu Hổ phách vs `⚡ Mô phỏng tương tác` màu Chàm), kèm badge chế độ hiển thị ngay trên mục điều hướng & eyebrow đầu trang: **`PDF tự giải`** vs **`Mô phỏng 6 bước`** (và **`Trắc nghiệm · 24 đề`** cho Module 6). Trên thanh Quick-Nav Mobile (5 tab), cũng tách nút riêng: `📄 Case PDF` và `⚡ Mô phỏng`.
3. **Tab "Tài liệu gốc (9 file)" trong Module 6 (`#aptitude`)**:
   - *Rà soát*: Tab phụ này hiển thị 9 file PDF gốc từ `docs/` để người dùng đối chiếu nhanh khi vừa làm quiz xong, nhưng cần rõ ranh giới rằng các file này thuộc **Kho tài liệu gốc**.
   - *Khắc phục*: Đổi tên tab thành `📎 Tài liệu tham khảo từ Kho gốc (9 file)` và đặt nút **`Mở lọc sẵn trong Tủ tài liệu →`** (`#library?cat=Aptitude`) để giữ rạch ròi vai trò nguồn dữ liệu.
4. **Route `#industries` và `#whatis` / `#framework`**:
   - *Khắc phục*: `#industries` được xử lý là neo phụ dẫn thẳng vào khối `#industry-playbook-block` bên trong Module 4 (`learn`), không tạo mục menu thừa gây chồng lấn với Module 4.

### B. Kiểm tra Gap (Bỏ sót)
- Tất cả 7 module, 1 trang chủ, 1 tủ tài liệu, 24 case interview (`GEN-01..12`, `FIN-01..12`), 24 đề Aptitude (3 mảng + Mock Exam), 7 dạng case, 6 playbook ngành và 48 file trong `docs/` đều ánh xạ **duy nhất vào 1 nhóm MECE chính**.
- **Số đơn vị mồ côi (gap): 0** · **Số đơn vị lặp hai nhóm điều hướng (overlap): 0**.
