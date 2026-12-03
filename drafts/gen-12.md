# GEN-12: SkyViet LCC — Có nên mở đường bay đêm TP.HCM – Đài Bắc?

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Hàng không Giá rẻ (Low-Cost Carrier Aviation).
- **Tình huống**: Hãng bay giá rẻ **SkyViet** đang có **2 tàu bay A321 (cấu hình 200 ghế)** nằm bãi qua đêm không khai thác khung giờ **23:00–06:00** tại TP.HCM. Ban thương mại đề xuất mở đường bay khứ hồi đêm **TP.HCM – Đài Bắc (SGN–TPE)** tận dụng tàu bay rảnh. Chi phí tăng thêm trực tiếp cho mỗi chuyến bay một chiều là **300 triệu VND** (nhiên liệu **160M**, phí sân bay/điều hành **60M**, tổ bay/bảo dưỡng biến đổi **50M**, dịch vụ/khác **30M** — không tốn thêm chi phí thuê tàu bay cố định). Tuy nhiên khảo sát giá vé cơ sở trung bình ròng chỉ bán được **1.60 triệu/khách**, khiến đội Kế hoạch e ngại "phải lấp 94% ghế mới hòa vốn!". Nhưng đội Thương mại nhắc còn doanh thu phụ trợ (**Ancillary Revenue** từ hành lý ký gửi, chọn chỗ, suất ăn) bình quân **0.40 triệu/khách**. Đường bay có khả thi không?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Kiểm tra Hệ số lấp đầy hòa vốn (Break-even Load Factor — BELF) trên 200 ghế**:
  - **Chỉ tính Giá vé cơ sở (`1.60M/khách`)**:
    `300M / 1.60M = 187.5 khách` → `BELF = 187.5 / 200 = 93.75%` (Không khả thi trong thực tế vận hành!).
  - **Cộng thêm Doanh thu Phụ trợ (`Ancillary 0.40M -> Tổng doanh thu/khách = 2.00M/khách`)**:
    `300M / 2.00M = 150 khách` → **`BELF = 150 / 200 = 75.0% exact`!**
- **Kiểm tra Khả năng lấp ghế thực tế & Độ nhạy Giá nhiên liệu**:
  - Nghiên cứu nhu cầu chặng SGN–TPE giờ đêm (lao động, doanh nhân nối chuyến, du lịch tiết kiệm cuối tuần) cho Load Factor dự báo **84%** (`168 khách/chuyến`) → Doanh thu/chuyến = `168 × 2.00M = 336M` → **Lãi đóng góp/chuyến = +36 triệu/chuyến** (`+72 triệu/khứ hồi` × 360 chuyến/năm = **~25.9 tỷ/năm** tăng thêm trên tàu bay đang đắp chiếu!).
  - **Kiểm tra Stress Test giá xăng Jet A1 tăng +15%** (`160M × 15% = +24M/chuyến` → Tổng chi phí lên `324M`):
    `BELF mới = 324M / 2.00M = 162 khách = 81.0%` (Vẫn dưới mức dự báo 84% một chút — biên an toàn còn **3 điểm % LF**, tức cực nhạy với biến động giá dầu!).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Từ chối mở đường bay vì nhìn giá vé cơ sở 1.60M cần tới 93.75% Load Factor)**: Bỏ qua mô hình kinh tế cốt lõi của hãng bay LCC (Ancillary Revenue chiếm 20% tổng thu/khách) và để tàu bay nằm không ban đêm.
2. **Phương án B (Mở đường bay kèm Tối ưu Ancillary, Kênh B2B Lao động/Du lịch & Cơ chế Stop-Loss — Chọn)**: Với tổng thu **2.00M/khách**, BELF chỉ còn **75.0%**, giúp khai thác tàu bay rảnh đêm sinh ~26 tỷ đóng góp/năm, kết hợp bán bundle hành lý 20kg + chọn chỗ (đẩy Ancillary lên 0.50M) và hedging nhiên liệu / điều khoản thuê slot linh hoạt.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận bài toán chỉ tính **Chi phí tăng thêm (Incremental Cash Cost)** vì tàu bay sẵn có nằm bãi đêm (thuê tàu bay là sunk/fixed cost theo tháng), và đánh giá theo tổng thu **Base Fare + Ancillary**.
2. **Structure**: Khung Kinh tế Hàng không LCC: `BELF = Incremental Cost per Flight ÷ [(Base Fare + Ancillary) × Seats]`, kiểm định với `Expected Load Factor (84%)` và `Fuel Price Shock (+15%)`.
3. **Data**: Mở `ex1` (Cơ cấu chi phí 300M/chuyến & Doanh thu 2.00M/khách) và `ex2` (Dự báo Load Factor 84% & Stress test giá nhiên liệu +15%).
4. **Analysis**: Tính ra BELF chỉ tính vé gốc = **93.75%**, nhưng khi tính đủ Ancillary `0.40M -> 2.00M/khách`, **BELF tụt xuống 75.0%** (`150/200 ghế`). Tại Load Factor dự báo 84% (`168 khách`), mỗi chuyến lãi **+36M**; khi xăng tăng +15% (chi phí 324M), **BELF tăng lên 81.0%**.
5. **Synthesis**: Bản chất LCC kiếm lãi chính từ **tăng hiệu suất sử dụng tàu bay ban đêm (Aircraft Utilization)** và **doanh thu phụ trợ 20%**, giúp biến một chặng tưởng hòa vốn ở 93.8% thành có lãi từ 75%.
6. **Recommend**: **Phê duyệt mở tuyến SGN–TPE khung đêm** với 3 hàng rào bảo vệ: (1) Đóng gói gói vé kèm hành lý 20–30kg nhắm khách lao động/du lịch để đẩy Ancillary từ 0.40M lên >=0.50M (hạ BELF về ~71%), (2) Ký hợp đồng công ty lữ hành bao tiêu 25% ghế mùa thấp điểm, (3) Áp ngưỡng dừng tuyến nếu LF thực tế 3 tháng dưới 78% hoặc giá Jet A1 vượt trần +20%.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Aviation LCC Economics (Incremental Utilization, Base vs Ancillary BELF & Fuel Shock Sensitivity)**.
