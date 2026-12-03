# FIN-05: Nam Việt Infra — Tái cấu trúc trái phiếu 600 tỷ đáo hạn trong 12 tháng

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Hạ tầng & Logistics (Debt Restructuring / Corporate Finance).
- **Tình huống**: Công ty **Nam Việt Infra** đang có **EBITDA = 240 tỷ/năm** (Khấu hao 60 tỷ -> EBIT 180 tỷ), tiền mặt hiện có **120 tỷ**. Tổng nợ vay = **1,400 tỷ**, gồm: **800 tỷ nợ ngân hàng cấp cao** (lãi 9% = 72 tỷ/năm, trả gốc đều 100 tỷ/năm; điều khoản covenant yêu cầu `EBITDA / Lãi vay >= 2.0x` và `Net Debt / EBITDA <= 4.5x`) và **600 tỷ trái phiếu** (lãi 10% = 60 tỷ/năm) **đáo hạn sau đúng 12 tháng**. Hiện `Net Debt / EBITDA = 1,280 / 240 = 5.33x`. CEO dự định phát hành trái phiếu mới 600 tỷ đảo nợ với lãi suất thị trường **14%/năm**. Bạn có đồng ý không?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Kiểm tra lỗ hổng thanh khoản 12 tháng tới (Liquidity Gap)**:
  - Dòng tiền hoạt động trước lãi = `EBITDA 240 tỷ - Thuế tiền mặt 10 tỷ - CapEx duy tu 30 tỷ = 200 tỷ`.
  - Trừ lãi vay hiện tại `132 tỷ` (`72 + 60`) → FCF trước trả nợ gốc = **+68 tỷ**.
  - Tổng nguồn tiền sẵn có = `Tiền mặt 120 + FCF 68 = 188 tỷ` vs Gốc phải trả = `600 tỷ trái phiếu + 100 tỷ ngân hàng = 700 tỷ` → **Thiếu hụt thanh khoản 512 tỷ VND**!
- **Kiểm tra Phương án A của CEO (Đảo toàn bộ 600 tỷ trái phiếu ở lãi 14%)**:
  - Lãi vay mới = `72 tỷ (NH) + 600 × 14% (84 tỷ) = 156 tỷ/năm`.
  - `EBITDA / Lãi vay = 240 / 156 = 1.54x` (**Thủng sàn covenant >= 2.0x!**) và `Net Debt / EBITDA = 5.33x` (tiếp tục vi phạm ngưỡng <= 4.5x) → **Kích hoạt điều khoản phạt/thu hồi nợ chéo (Cross-default) từ ngân hàng cấp cao!**
- **Kiểm tra Phương án B (Bán tài sản ngoài cốt lõi + Đảo phần còn lại)**:
  - Công ty sở hữu cụm **Kho bãi vệ tinh không cốt lõi** đóng góp **30 tỷ EBITDA** nhưng có bên mua chiến lược trả **420 tỷ (14x EV/EBITDA!)**.
  - Bán cụm kho thu **420 tỷ** dùng trả thẳng nợ trái phiếu, cộng một phần tiền mặt → chỉ cần phát hành/tái cấp vốn **380 tỷ** (lãi suất giảm về **11.5%** nhờ giảm rủi ro tín dụng) và giảm dư nợ NH xuống **600 tỷ** (lãi 9%) (hoặc dùng 420 tỷ trả gốc TP + NH).
  - Kiểm tra kết cấu sau tái cấu trúc: EBITDA còn `240 - 30 = 210 tỷ`. Tổng nợ còn `980 tỷ` (Ngân hàng 600 tỷ @9% = 54 tỷ + Trái phiếu 380 tỷ @11.5% = 43.7 tỷ), tiền mặt dự phòng 100 tỷ → **Net Debt = 880 tỷ**.
  - **Covenant check**:
    - `Net Debt / EBITDA = 880 / 210 = 4.19x` (**Đạt chuẩn <= 4.5x!**).
    - `EBITDA / Interest = 210 / 97.7 = 2.15x` (**Đạt chuẩn >= 2.0x!**).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Đảo nợ 100% trái phiếu @14%)**: Phá vỡ cả 2 covenant (`1.54x < 2.0x` và `5.33x > 4.5x`), kích hoạt vỡ nợ chéo.
2. **Phương án B (Bán tài sản ngoài cốt lõi 14x EV/EBITDA + Tái cấp vốn phần dư @11.5% — Chọn)**: Vừa lấp hổng 512 tỷ thanh khoản vừa đưa cả 2 tỷ lệ an toàn (`Net Debt/EBITDA = 4.19x`, `ICR_EBITDA = 2.15x`) về vùng xanh.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận ưu tiên số 1 là **tránh vỡ nợ thanh khoản và giữ nguyên điều khoản covenant với ngân hàng cấp cao** trong 12 tháng tới.
2. **Structure**: Khung tái cấu trúc 3 tầng: `(1) Bảng cân đối thanh khoản 12M (Sources vs Uses)`, `(2) Kiểm tra Debt Covenants (EBITDA/Int & Net Debt/EBITDA)`, `(3) Các đòn bẩy xử lý (Đảo nợ đơn thuần vs Bán tài sản + Đàm phán gia hạn vs Phát hành vốn chủ)`.
3. **Data**: Mở `ex1` (Cấu trúc nợ, dòng tiền & điều khoản covenant) và `ex2` (Phương án chào mua kho bãi 420 tỷ & kịch bản lãi suất).
4. **Analysis**: Chứng minh đảo nợ 14% đẩy chi phí lãi lên 156 tỷ làm `EBITDA/Interest` rơi xuống 1.54x (vi phạm covenant 2.0x); trong khi bán kho bãi giá 14x EV/EBITDA (420 tỷ) dù mất 30 tỷ EBITDA vẫn đưa `Net Debt/EBITDA` về `4.19x` và `EBITDA/Interest` lên `2.15x`.
5. **Synthesis**: Bán tài sản giá bội số cao (14x) để trả nợ đắt giúp giảm đòn bẩy thực chất, còn đảo nợ 14% chỉ "thay thuốc độc này bằng thuốc độc đắt hơn".
6. **Recommend**: Phủ quyết đảo nợ 100% ở lãi 14%; chốt bán cụm kho 420 tỷ để trả bớt nợ, chỉ tái cấp vốn phần dư ~380 tỷ ở lãi <= 11.5% và xin ngân hàng giãn lịch trả gốc năm tới.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Liquidity Bridge**, **Covenant Stress Test (EBITDA/Interest & Net Debt/EBITDA)** và **Deleveraging via Accretive Asset Sale**.
