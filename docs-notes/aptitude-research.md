# Nghiên cứu cấu trúc & độ khó Aptitude Test chuẩn MT / Consulting (Phase E3)

Tài liệu này tổng hợp phân tích từ đề thi thực tế trong thư viện ôn tập của dự án và các hệ thống đánh giá năng lực chuẩn quốc tế dùng trong tuyển dụng Management Trainee (MT) và Management Consulting, làm cơ sở thiết kế lại toàn bộ ngân hàng 24 đề (192 câu) của **Module 6 — Aptitude Test**.

---

## 1. Ứng Viên Tài Năng (UVTN — HRC FTU)

Nguồn đối chiếu trực tiếp trong repo:
- [`docs/aptitude-test-real-uvtn2025.pdf`](../docs/aptitude-test-real-uvtn2025.pdf) (24 trang — đề thi thật Vòng 1 năm 2025)
- [`docs/aptitude-test-guideline.pdf`](../docs/aptitude-test-guideline.pdf) (43 trang — cẩm nang ôn luyện chính thức của HRC)

### Cấu trúc & Áp lực thời gian
- **40 câu hỏi / 45 phút** (~67,5 giây/câu), thi liên tục không nghỉ giữa 3 phần: **Verbal Reasoning → Numerical Reasoning → Logical Reasoning**.

### Đặc điểm câu hỏi & bẫy đặc trưng quan sát được từ đề thật 2025
1. **Verbal Reasoning**:
   - Đoạn văn ~160–220 từ trích từ báo cáo/tạp chí kinh tế-xã hội, chứa nhiều từ rào đón & phạm vi (*although*, *believed to be*, *may have been*, *technically*, *unsubstantiated*).
   - Kết hợp câu hỏi **True / False / Cannot Say** nghiêm ngặt với câu hỏi suy luận tổng hợp ngữ cảnh — cấm tuyệt đối suy diễn từ kiến thức bên ngoài văn bản.
2. **Numerical Reasoning**:
   - **Đa tầng dữ liệu (Combined Exhibits)**: Biểu đồ tròn/cột kết hợp bảng số liệu bên dưới (ví dụ Donut chart tỷ lệ sở hữu cổ phần + Bảng số lượng cổ phần theo 3 mốc thời gian), buộc thí sinh phải bắc cầu dữ liệu từ hình sang bảng mới tính được.
   - **Hai bảng song song & ghi chú chân trang**: Ví dụ bảng giá bán tại cửa hàng ngoài châu Âu ($) và trong châu Âu (€), kèm quy tắc khuyến mãi ẩn ở chân trang (`* 3 for the price of 2`, `** 4 for the price of 3`) — ai đọc lướt sẽ bỏ qua điều kiện khuyến mãi.
   - **Quy đổi tỷ giá chéo (Cross-FX)**: Cho tỷ giá nhiều ngoại tệ neo theo đồng bảng Anh (£) qua từng tuần rồi hỏi giá trị quy đổi chéo giữa JPY và EUR tại Tuần 3.
   - **Tính ngược phần trăm kết hợp tỷ giá**: Từ giá hôm nay bằng GBP, đổi sang EUR rồi truy ngược giá 1 năm trước biết mức tăng/giảm `%` theo EUR.
   - **Bẫy lợi nhuận vs tổng tiền thu hồi**: Câu hỏi vốn góp cổ phần tăng gấp 3 lần (`tripled`) hỏi *lợi nhuận ròng bình quân/nhà đầu tư* (lãi = $2\times$ vốn gốc, không phải $3\times$).
   - Cho phép lựa chọn **"Cannot say"** khi dữ liệu thiếu điều kiện để quy đổi/tính ra đáp án duy nhất.
3. **Logical Reasoning**:
   - Ngoài dãy số 1 chiều, đề dùng **bảng ma trận số 2 chiều (4×4, 5×5)** thiếu 1 ô hoặc cả cụm 3×3 khuyết ô, kết hợp phép biến đổi theo hàng và theo cột.

---

## 2. SHL (Verify Verbal & Verify Interactive G+)

Nguồn tham khảo tổng hợp chuẩn đánh giá SHL:
- [`docs/iq-advanced-numeracy-tests.pdf`](../docs/iq-advanced-numeracy-tests.pdf) & [`docs/iq-verbal-reasoning-workbook.pdf`](../docs/iq-verbal-reasoning-workbook.pdf) (Mike Bryon — ngân hàng luyện phong cách SHL trong repo)
- Hệ thống đánh giá chuẩn hóa SHL Verify Interactive (Numerical, Deductive, Inductive & Verify G+)

### Đặc điểm & Định dạng
- **Thời gian chuẩn**:
  - Verify Interactive Numerical: **18 phút / 10 câu** (~108 giây/câu — dữ liệu nặng, tính nhiều bước).
  - Verify Interactive Inductive: **18 phút / 15 câu** (~72 giây/câu).
  - Verify G+ (General Ability): **36 phút / 24 câu** tổng hợp Numerical, Deductive, Inductive.
- **Thi thích ứng (CAT)**: Độ khó điều chỉnh theo câu trước, **không cho quay lại sửa đáp án** — đòi hỏi độ chính xác ngay lần đọc đầu tiên.
- **Verbal (True / False / Cannot Say)**:
  - **Đúng (True)**: Suy ra logic *chắc chắn 100%* từ văn bản.
  - **Sai (False)**: Mâu thuẫn trực tiếp về logic hoặc con số với văn bản.
  - **Không đủ dữ kiện (Cannot Say)**: Không thể chứng minh đúng cũng không thể bác bỏ hoàn toàn chỉ từ đoạn văn — bẫy kinh điển là câu nghe "rất hợp lý ngoài đời" nhưng văn bản không đề cập (ví dụ: không đủ số tuyệt đối để so sánh khi đoạn văn chỉ cho `%`, hoặc đánh tráo *tương quan* thành *nhân quả*).

---

## 3. Korn Ferry Assessment of Potential (Talent Q Elements)

- **Đặc thù nhịp thi**: Đồng hồ đếm ngược **từng câu riêng biệt** (không tích lũy thời gian dư sang câu sau, không thể quay lại):
  - **Numerical**: ~12–15 câu / tối đa 16 phút (90 giây cho câu đầu tiên đọc bảng/biểu đồ mới, 75 giây cho các câu tiếp theo trên cùng dữ liệu).
  - **Verbal**: ~12–15 câu / tối đa 16 phút (75 giây câu đầu, 60 giây các câu sau).
  - **Logical**: ~12 câu / tối đa 15 phút (**75 giây cố định mỗi câu**).
- **Dạng bài Logical tiêu biểu**: **Ma trận hình học 3×3** thiếu ô góc dưới bên phải (`?`). Để giải trong 75 giây, thí sinh phải tách riêng từng thuộc tính (hình dạng, góc xoay, kiểu tô nền, số lượng phần tử, vị trí dấu chấm vệ tinh/lõi trong) và kiểm tra quy luật độc lập theo **hàng ngang** và **cột dọc**.

---

## 4. McKinsey Solve (PSG), BCG Potential Test (Casey) & Criteria Cognitive Aptitude (CCAT)

- **McKinsey Solve & BCG Potential Test (~20–23 câu / 45–50 phút)**:
  - Trọng tâm là **suy luận nhiều bước nối tiếp (Multi-step Chaining)**: Trích xuất dữ liệu từ Bảng A → kết hợp điều kiện ràng buộc từ Biểu đồ B hoặc đoạn văn → tính chỉ số trung gian (biên lợi nhuận, trung bình có trọng số, CAGR, điểm hòa vốn) → đối chiếu ngưỡng ra quyết định.
  - Luôn cài **nhiễu dữ liệu (Distractor data)** — nhiều cột/chuỗi số trong biểu đồ không dùng tới để kiểm tra khả năng lọc thông tin.
- **CCAT (Criteria Cognitive Aptitude Test — 50 câu / 15 phút)**:
  - Tốc độ ~18 giây/câu, kết hợp từ vựng/logic ngôn ngữ, toán ứng dụng nhiều bước, và ma trận không gian — buộc thí sinh phải thành thạo phép ước lượng nhanh, tính nhẩm phân số–phần trăm và bỏ qua câu quá tốn thời gian.
- **Data Sufficiency (Đủ dữ kiện kết luận — GMAT / Consulting Screening Style)**:
  - Không yêu cầu tính ra đáp số cuối cùng mà hỏi **"Dữ kiện (1) và (2) có đủ để xác định duy nhất X không?"** với 4–5 lựa chọn chuẩn hóa.
  - Kiểm tra trực tiếp tư duy phân tích biến số (*còn thiếu ẩn nào trong phương trình?*): nhiều thí sinh sa bẫy thấy đủ số phần trăm rồi vội chọn "Đủ", quên mất thiếu *mẫu số gốc (base)* để quy ra giá trị tuyệt đối, hoặc ngược lại tưởng thiếu nhưng hai ẩn thực ra đã triệt tiêu nhau khi lập tỷ số.

---

## 5. Ma trận nâng cấp áp dụng cho Module 6 (24 đề · 192 câu — 100% tự biên soạn)

| Mảng | Trước Phase E | Nâng cấp từ gốc ở Phase E | Mục tiêu rèn luyện |
|---|---|---|---|
| **Numerical** (`num1`–`num8`, 64 câu) | 4 đề bảng đơn / chart tách rời, 1–2 phép tính thẳng | **8 đề** (10–12 phút/đề): kết hợp **Bảng + Biểu đồ SVG** cùng lúc (`combo`), chú thích khuyến mãi/tỷ giá chân trang, bài toán 2–3 bước (bình quân gia quyền, tăng trưởng kép, tính ngược `%`, quy đổi ngoại tệ chéo, điểm hòa vốn) + **16 câu Data Sufficiency** (`Dữ kiện (1) / (2)`). | Thành thạo lọc dữ liệu đa tầng, bẫy đơn vị/mẫu số và kiểm tra tính đủ dữ kiện trước khi bấm máy. |
| **Verbal** (`verb1`–`verb8`, 64 câu) | 2 đề đoạn văn ngắn ~110 từ | **8 đề** (8–9 phút/đề): đoạn văn báo cáo **170–230 từ** giàu sắc thái học thuật/kinh doanh; 100% chuẩn **Đúng / Sai / Không đủ dữ kiện** nghiêm ngặt (bẫy lượng từ *một số/đa số/chỉ*, ranh giới thời gian, nhân quả vs tương quan, `%` vs giá trị tuyệt đối). | Rèn kỷ luật bám sát câu chữ văn bản gốc theo chuẩn SHL / Korn Ferry / UVTN. |
| **Logical** (`log1`–`log8`, 64 câu) | 2 đề dãy số 1 chiều cơ bản | **8 đề** (9–11 phút/đề): **32 câu Ma trận 3×3 SVG** đa quy luật đồng thời (hình dạng, góc xoay, kiểu tô `solid/outline/striped/half`, số phần tử, dấu chấm góc, ký hiệu lõi) + **16 câu Ma trận số 2D (3×3 & 4×4)** kiểu UVTN + **16 câu Dãy quy luật kép & Mã ký tự 2 chiều / Suy luận ràng buộc**. | Phản xạ tách biến hình ảnh kiểu Korn Ferry/SHL Inductive & suy luận ma trận số nhiều tầng kiểu UVTN. |

> Toàn bộ số liệu, đoạn văn, ma trận SVG và dãy số trong `data/quizzes.js` đều được **tự biên soạn mới 100%** (không sao chép đề bản quyền) dựa trên cấu trúc và cơ chế bẫy đã tổng hợp ở trên, và được kiểm toán lại kết quả tính toán chính xác bằng script tự động.
