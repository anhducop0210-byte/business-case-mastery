# GEN-05: VietTrust Bank — Chiến lược Zero-Fee kéo CASA giữa lúc NIM bị ép

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Ngân hàng Bán lẻ (Retail Banking).
- **Tình huống**: **VietTrust Bank** có 2.0 triệu khách hàng cá nhân hoạt động. Hiện tỷ lệ tiền gửi không kỳ hạn (CASA) thấp, bình quân chỉ 8 triệu/khách (tổng **16,000 tỷ**), trong khi ngân hàng đang thu bình quân **180,000đ/khách/năm** phí chuyển khoản & thanh toán (**360 tỷ/năm**). Lãi suất huy động kỳ hạn (TD) là **5.5%/năm** vs CASA **0.5%/năm** (tiết kiệm chi phí vốn **5.0% spread**). CEO muốn tung gói **"Miễn 100% phí giao dịch trọn đời" (Zero-Fee)** tốn thêm **90 tỷ/năm** IT & cashback để tăng CASA. Phương án này có hiệu quả không và nên thiết kế thế nào?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic)
- **Chi phí hằng năm của Zero-Fee toàn bộ**:
  - Phí giao dịch mất đi: `2.0M × 180k = 360 tỷ/năm`.
  - Chi phí IT & marketing kích hoạt thêm: `+90 tỷ/năm`.
  - **Tổng chi phí = 450 tỷ/năm**.
- **Điểm hòa vốn CASA gia tăng**:
  - Spread tiết kiệm chi phí vốn = `5.5% - 0.5% = 5.0%/năm`.
  - CASA cần tăng thêm tối thiểu để bù 450 tỷ = `450 / 5.0% = +9,000 tỷ VND` (**+56% tổng CASA hiện hữu**, tương đương +4.5 triệu/khách).
- **Kết quả thí điểm 6 tháng trên 200,000 khách hàng (tổng chi phí thí điểm = 45 tỷ/năm)**:
  1. **Nhóm SME / Lương cao (40k khách = 20%)**: CASA tăng +15 triệu/khách → `+600 tỷ` → tiết kiệm vốn **+30 tỷ** trừ chi phí 9 tỷ → **Lãi ròng +21 tỷ**.
  2. **Nhóm Mass (80k khách = 40%)**: CASA tăng +3 triệu/khách → `+240 tỷ` → tiết kiệm vốn **+12 tỷ** trừ chi phí 18 tỷ → **Lỗ ròng -6 tỷ**.
  3. **Nhóm Free-rider / Săn chuyển khoản miễn phí (80k khách = 40%)**: CASA tăng +0.5 triệu/khách → `+40 tỷ` → tiết kiệm vốn **+2 tỷ** trừ chi phí 18 tỷ → **Lỗ ròng -16 tỷ**.
  - **Tổng kết Pilot**: `+21 - 6 - 16 = -1 tỷ` (Zero-Fee đại trà không điều kiện **lỗ nhẹ/không hoàn vốn**, thậm chí phình lỗ nếu thu hút thêm nhiều khách 0đ).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Zero-Fee vô điều kiện toàn dân)**: Thu hút 40% khách "free-rider" chỉ để tài khoản vài trăm nghìn lấy miễn phí chuyển khoản → lỗ ròng -16 tỷ/năm trên nhóm này, tổng danh mục không đạt +9,000 tỷ CASA.
2. **Phương án B (Tiered Zero-Fee theo điều kiện số dư / lương + Hệ sinh thái thanh toán — Chọn)**:
   - Miễn phí có điều kiện: duy trì số dư bình quân >= 5 triệu hoặc nhận lương / thanh toán hóa đơn >= 3 lần/tháng (loại bỏ lỗ -16 tỷ từ nhóm free-rider, chuyển phần lớn sang giữ phí hoặc buộc nạp thêm CASA).
   - Nhắm mạnh gói **Payroll + Merchant QR + Tài khoản sinh lời tự động (Auto-sweep)** vào nhóm Lương cao & Hộ kinh doanh (SME) vốn sinh +21 tỷ/40k khách.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu là **cải thiện NIM / Lợi nhuận ròng sau bù chi phí mất phí** (không phải chỉ lấy số lượng user mở tài khoản).
2. **Structure**: Khung kinh tế Zero-Fee: `Lợi ích ròng = (CASA gia tăng × CoF Spread 5.0%) - (Phí dịch vụ mất đi + Chi phí IT/Marketing)`, phân tách theo phân khúc hành vi (Cohort Segmentation).
3. **Data**: Mở `ex1` (Thông số NIM, CoF spread, chi phí Zero-Fee) và `ex2` (Kết quả thí điểm 200k khách chia 3 nhóm).
4. **Analysis**: Tính được ngưỡng hòa vốn **+9,000 tỷ CASA** (+56%), nhưng pilot cho thấy 40% là nhóm free-rider chỉ tăng 0.5M CASA (lỗ -16 tỷ), kéo tổng pilot về **-1 tỷ**.
5. **Synthesis**: Zero-Fee chỉ sinh lời nếu giải quyết được bài toán "bị ăn bám" (free-rider) và khóa được luồng tiền lương/doanh thu của nhóm SME & Lương cao.
6. **Recommend**: Áp dụng **Zero-Fee có điều kiện** (số dư tối thiểu 5M hoặc giao dịch lương/hóa đơn), dồn thưởng cashback vào khách nhận lương/QR merchant, giữ ngưỡng hòa vốn CASA vượt xa +9,000 tỷ.

## 5. Self-Critique của Interviewer
- Kỹ năng: Tính **Breakeven Balance Sheet metric** (CASA × Spread) vs **P&L Fee Sacrifice** và bóc tách Cohort pilot.
