# GEN-10: MekongCold — Kho lạnh ĐBSCL kẹt tính mùa vụ khắc nghiệt

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Cold-Chain Logistics (Nông sản & Thủy sản ĐBSCL).
- **Tình huống**: **MekongCold** vận hành tổ hợp kho lạnh công suất **50,000 pallets** tại Cần Thơ. Do phụ thuộc vào mùa vụ thu hoạch sầu riêng & thủy sản xuất khẩu, công suất lấp đầy biến động cực gắt: **4 tháng cao điểm đạt 98%**, nhưng **8 tháng thấp điểm chỉ đạt 38%**. Đơn giá lưu kho trung bình **600,000đ/pallet/tháng**, chi phí biến đổi điện phụ tải & bốc xếp **150,000đ/pallet/tháng** (`CM = 450,000đ/pallet/tháng`), trong khi định phí vận hành cố định (khấu hao hệ thống lạnh, thuê đất, điện duy trì -20°C 24/7 và nhân sự) lên tới **15.0 tỷ/tháng (180 tỷ/năm)**. Công ty đang lỗ EBITDA **-23.4 tỷ/năm**. Cần tái cấu trúc thế nào để có lãi bền vững?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Thực trạng công suất & Điểm hòa vốn (Break-even Occupancy)**:
  - Công suất lấp đầy bình quân năm = `(4 × 98% + 8 × 38%) / 12 = 696% / 12 = 58.0%` (`29,000 pallets` bình quân).
  - Điểm hòa vốn hàng tháng = `15.0 tỷ / 450,000đ = 33,333 pallets` → **`BEP Occupancy = 33,333 / 50,000 = 66.7%`!**
  - EBITDA hiện tại/năm = `(50,000 × 58% × 0.45M × 12) - 180 tỷ = 156.6 tỷ - 180.0 tỷ = -23.4 tỷ VND`!
- **Tác động của 2 đòn bẩy tái cấu trúc**:
  1. **Hàng trái mùa trong 8 tháng thấp điểm (Counter-seasonal Cargo Mix)**: Thu hút nguồn hàng nhập khẩu/nội địa ổn định quanh năm (sữa tươi bảo quản mát, thực phẩm chế biến đông lạnh từ TP.HCM về ĐBSCL, trái cây nhập khẩu) với giá ưu đãi (CM **360k/pallet/tháng**) để lấp thêm **+16,000 pallets** suốt 8 tháng thấp điểm (nâng công suất thấp điểm từ 38% lên **70%** mà vẫn giữ 98% chỗ cho nông/thủy sản biên cao 4 tháng cao điểm!):
     `CM tăng thêm = 16,000 × 360k × 8 tháng = +46.08 tỷ/năm`.
  2. **Tối ưu điện năng Thermal Ice-Bank (Peak-Shaving)**: Chạy máy nén lạnh sâu tích nhiệt vào giờ thấp điểm ban đêm (giá điện công nghiệp rẻ hơn 55% so với giờ cao điểm) để giảm định phí điện **-1.0 tỷ/tháng = +12.0 tỷ/năm**.
  - **EBITDA sau tái cấu trúc = `-23.4 + 46.08 + 12.0 = +34.68 tỷ VND/năm`** (Lội ngược dòng +58.1 tỷ!).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Giảm giá thuê đồng loạt cả 12 tháng xuống 450k để giữ chân khách thủy sản)**: Mất doanh thu ngay cả trong 4 tháng cao điểm đang cháy phòng (98%), trong khi khách thủy sản không thể tự sinh thêm hàng để gửi vào 8 tháng trái mùa!
2. **Phương án B (Khách trái mùa mùa thấp điểm + Định giá theo mùa & Hợp đồng Take-or-Pay + Peak-Shaving Điện — Chọn)**: Giữ nguyên giá cao điểm 4 tháng, mở khối khách trái mùa (+16k pallets trong 8 tháng -> +46.1 tỷ CM) kết hợp tích nhiệt giờ thấp điểm (+12 tỷ) -> **EBITDA đảo chiều từ -23.4 tỷ thành +34.7 tỷ/năm**.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận liệu hệ thống kho lạnh có thể điều chỉnh dải nhiệt độ theo block (kho mát 0–5°C cho sữa/trái cây nhập vs kho đông -20°C cho thủy sản) và mục tiêu phục hồi **EBITDA dương bền vững**.
2. **Structure**: Khung `Kinh tế Kho lạnh Định phí cao = [Công suất lấp đầy TB × (Giá - Biến phí) - Định phí 24/7]`, tách rạch ròi 4 tháng Cao điểm (Price Optimization) vs 8 tháng Thấp điểm (Utilization Gap) + Đòn bẩy Chi phí Điện.
3. **Data**: Mở `ex1` (Thông số công suất theo mùa, đơn giá, định phí 15 tỷ/tháng) và `ex2` (Tiềm năng khách hàng trái mùa ĐBSCL & giải pháp điện năng Thermal Bank).
4. **Analysis**: Tính ra lấp đầy bình quân năm hiện tại = **58.0%** dưới ngưỡng hòa vốn **66.7%** → lỗ **-23.4 tỷ/năm**; thêm +16,000 pallets trái mùa CM 360k suốt 8 tháng (+46.08 tỷ) + peak-shaving điện (+12 tỷ) đưa EBITDA lên **+34.68 tỷ/năm**.
5. **Synthesis**: Kho lạnh lỗ nặng không phải do thiếu khách cả năm mà do **cơ cấu 1 chân phụ thuộc mùa vụ nông sản (8 tháng dư 62% công suất nhưng vẫn trả 100% định phí chạy máy nén)**.
6. **Recommend**: Tách block nhiệt độ đón +16k pallets hàng tiêu dùng/nhập khẩu trái mùa trong 8 tháng, ký hợp đồng giữ chỗ Take-or-Pay mùa cao điểm, và đầu tư giải pháp tích nhiệt giờ thấp điểm tiết kiệm 1 tỷ điện/tháng.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Capacity Utilization & Seasonality Economics (`Weighted Occupancy vs BEP Occupancy`)**, tránh bẫy giảm giá cho mùa cao điểm vốn đã 98%.
