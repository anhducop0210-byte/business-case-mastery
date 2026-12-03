# GEN-04: BếpNhanh — GMV tăng +40% nhưng Lỗ EBITDA gấp 4 lần

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Nền tảng giao đồ ăn (Food Delivery Marketplace).
- **Tình huống**: Năm qua, **BếpNhanh** tăng GMV **+40%** từ **1,000 tỷ lên 1,400 tỷ VND** (số đơn tăng từ 10 triệu lên **14 triệu đơn**, AOV bình quân giữ nguyên **100,000đ/đơn**). Tuy nhiên, **EBITDA lỗ nặng gấp 4 lần**, từ **-30 tỷ lên -120 tỷ VND**. Nhà đầu tư Series C đặt tối hậu thư phải đạt hoà vốn Contribution Margin trong 6 tháng. Nguyên nhân gốc ở đâu và tái cấu trúc thế nào?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic)
- **So sánh Year N-1 vs Year N**:
  - **Năm N-1 (10M đơn, AOV 100k)**: Doanh thu/đơn = 32,000đ (Hoa hồng 18% = 18k + Phí ship thu khách 14k); Chi phí biến đổi/đơn = 31,000đ (Trả tài xế 17k + Voucher sàn tài trợ 9k + Thanh toán/CSKH 5k) → **CM = +1,000đ/đơn** → Tổng CM = **+10 tỷ**. Trừ Fixed Tech & Ops 40 tỷ → **EBITDA = -30 tỷ**.
  - **Năm N (14M đơn, AOV 100k, GMV 1,400 tỷ)**: Hoa hồng giảm nhẹ còn 17k + Freeship cạnh tranh kéo phí ship thu khách xuống 12k → **Doanh thu/đơn = 29,000đ**. Chi phí tăng lên **34,000đ/đơn** (Tài xế 19k + Voucher 10k + Pay/CSKH 5k) → **CM = -5,000đ/đơn** → Tổng CM = **-70 tỷ**. Trừ Fixed Tech & Ops 50 tỷ → **EBITDA = -120 tỷ**.

- **Phân rã 3 phân khúc đơn hàng Năm N (Tổng 14M đơn, AOV = 100k exact)**:
  1. **Nhóm A — Nội thành giỏ ≥120k (6M đơn, AOV 150k)**: Rev = 25.5k + 12k = **37.5k**; Cost = 17k + 6.5k + 5k = **28.5k** → **CM = +9,000đ/đơn** → **+54 tỷ**.
  2. **Nhóm B — Cận biên giỏ 80–119k (4M đơn, AOV 90k)**: Rev = 15.3k + 12k = **27.3k**; Cost = 18k + 10.3k + 5k = **33.3k** → **CM = -6,000đ/đơn** → **-24 tỷ**.
  3. **Nhóm C — Vùng ven & Săn mã giỏ nhỏ <50k (4M đơn, AOV 35k)**: Rev = 6.0k + 12k = **18.0k**; Cost = 23k + 15k + 5k = **43.0k** → **CM = -25,000đ/đơn** → **-100 tỷ**.
  - **Kiểm tra tổng hợp**: `(6×150 + 4×90 + 4×35)/14 = 1,400/14 = 100.0k`; `+54 - 24 - 100 = -70 tỷ CM exact`!

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Cắt đồng loạt chi phí cố định Tech/Ops 50 tỷ)**: Dù giảm 40% bộ máy (-20 tỷ), mỗi đơn vẫn âm -5,000đ CM — tăng trưởng tiếp tục đốt tiền.
2. **Phương án B (Phẫu thuật Unit Economics theo phân khúc — Chọn)**:
   - Đặt **ngưỡng giỏ tối thiểu 80,000đ** để áp dụng freeship/voucher; tính **phụ phí chặng xa** khi khoảng cách > 4 km để cắt phần lớn -100 tỷ lỗ từ Nhóm C.
   - Chuyển ngân sách voucher sang **gói Hội viên/Batching nhiều đơn** cho Nhóm A nội thành (đẩy AOV ≥150k, gom đơn giảm Driver cost từ 17k xuống 14.5k/đơn) và đàm phán tăng hoa hồng chuỗi vừa lên 19% hoặc phí dịch vụ nền tảng +2,000đ/đơn để đưa Nhóm B về điểm hoà vốn.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Mục tiêu bắt buộc đạt **Contribution Margin ≥ 0 trong 6 tháng** trước vòng Series C, chấp nhận hy sinh GMV ảo nếu cần.
2. **Structure**: Phân rã `EBITDA = (Số đơn × [Commission% × AOV + Phí ship - Tài xế - Voucher - Pay/CSKH]) - Fixed Cost` theo phân khúc giỏ hàng & khoảng cách.
3. **Data**: Mở `ex1` (Unit economics Năm N-1 vs Năm N) và `ex2` (Phân khúc 3 nhóm A/B/C Năm N).
4. **Analysis**: Chứng minh Nhóm C (4M đơn AOV 35k, CM -25k/đơn) đốt **-100 tỷ**, nuốt trọn **+54 tỷ** lãi đóng góp của Nhóm A.
5. **Synthesis**: GMV +40% thực chất là "mua lỗ bằng trợ giá đơn nhỏ vùng xa" — tăng trưởng quy mô làm âm nặng hơn (negative unit economics scale).
6. **Recommend**: Ngừng đốt voucher cho đơn <80k & phụ phí theo km cho Nhóm C, tối ưu batching cho Nhóm A, và áp dụng platform fee + co-fund nhà hàng để đưa CM dương trong 6 tháng.

## 5. Self-Critique của Interviewer
- Bẫy cổ điển trên thị trường Tech/Marketplace: nhìn **GMV** và **AOV bình quân không đổi (100k)** nên bỏ qua đuôi đơn nhỏ AOV 35k đang lỗ -25k/đơn.
