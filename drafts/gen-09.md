# GEN-09: GlowBox — Tỷ lệ hoàn hàng E-commerce mỹ phẩm vọt lên 14%

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: E-commerce Mỹ phẩm (D2C & Livestream Retail).
- **Tình huống**: **GlowBox** gửi đi **100,000 đơn/tháng** (AOV = **400,000đ** → GMV gửi đi 40 tỷ/tháng). Tuy nhiên, tỷ lệ hoàn/hủy COD toàn sàn bất ngờ tăng vọt lên **14.0%** khiến lợi nhuận ròng sụt mạnh. Với mỗi đơn giao thành công (trên kênh Search/Organic), biên đóng góp **+100k/đơn**; nhưng mỗi đơn bị hoàn mất tới **-150k đến -160k/đơn** (gồm cước 2 chiều, vỡ/mở seal mỹ phẩm, CAC quảng cáo đã đốt và kiểm hàng). Nguyên nhân gốc ở kênh nào và xử lý ra sao?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Phân rã 100,000 đơn gửi đi/tháng theo Kênh × Hình thức thanh toán**:
  1. **Search / Organic — Trả trước (Prepaid: 30,000 đơn)**:
     - Giao thành công **98%** (`29.4k × +100k = +2.94 tỷ`), Hoàn **2%** (`0.6k × -150k = -0.09 tỷ`) → **Net CM = +2.85 tỷ/tháng**.
  2. **Search / Social — Thu hộ COD (40,000 đơn)**:
     - Giao thành công **89%** (`35.6k × +100k = +3.56 tỷ`), Hoàn **11%** (`4.4k × -150k = -0.66 tỷ`) → **Net CM = +2.90 tỷ/tháng**.
  3. **Livestream Bốc đồng — Thu hộ COD (30,000 đơn)**:
     - Thêm voucher/KOL fee nên đơn giao thành công chỉ lãi **+50k/đơn**, còn đơn hoàn (có CAC 70k + vỡ/bóc seal 40k + ship 2 chiều 40k + CSKH 10k) lỗ **-160k/đơn**!
     - Hoàn hàng đạt **30.0%** (`9,000 đơn hoàn`) vs giao thành công **70.0%** (`21,000 đơn`):
       `21k × (+50k) - 9k × 160k = +1.05 tỷ - 1.44 tỷ = -0.39 tỷ (-390 triệu/tháng LỖ RÒNG!)`.
- **Kiểm tra tổng thể**: `(0.6k + 4.4k + 9.0k) / 100k = 14,000 / 100,000 = 14.0%` exact! Tổng CM hiện đạt `+2.85 + 2.90 - 0.39 = +5.36 tỷ` (so với +6.15 tỷ nếu đưa tỷ lệ hoàn Livestream về 10%).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Cắt bỏ hoàn toàn thanh toán COD trên toàn bộ website/sàn)**: Trên phân khúc Search/Social COD đang tạo +2.90 tỷ ròng dù hoàn 11%; cấm COD đột ngột khiến tỷ lệ chuyển đổi (Conversion) rơi 50%, thổi bay lãi ròng của kênh này.
2. **Phương án B (Phân tầng COD + Khuyến khích Prepaid đúng kinh tế + Xử lý hoàn do sai màu — Chọn)**:
   - Tách nguyên nhân trên **Livestream COD (30% hoàn -> lỗ -390M/tháng)**: áp dụng xác nhận OTP/đặt cọc 20k cho đơn Livestream giá trị cao hoặc tài khoản có lịch sử boom >1 đơn, dùng AR Shade Finder chống chọn nhầm tone phấn/son (nguyên nhân 40% hoàn trả thật), và niêm phong tamper-evident seal chống bóc thử.
   - Đổi ưu đãi: Tặng **Freeship 25k + quà sample 15k** CHỈ khi khách chuyển sang **Prepaid** (tránh được khoản lỗ kỳ vọng từ rủi ro hoàn `30% × 160k = 48k` trên Livestream và `11% × 150k = 16.5k` trên Search!).

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu tối đa hóa **Contribution Margin ròng** (tức cân bằng giữa giữ tỷ lệ chuyển đổi bán hàng và cắt lỗ hoàn hàng), không phải hạ tỷ lệ hoàn bằng mọi giá làm sụt đơn.
2. **Structure**: Khung `Net CM = (Đơn thành công × Lãi/đơn) - (Đơn hoàn × Chi phí đầy đủ/đơn hoàn)`, phân rã theo 2 trục `Kênh bán (Search vs Livestream)` × `Thanh toán (Prepaid vs COD)` và `Lý do hoàn (Boom hàng vs Sai màu/Hỏng)`.
3. **Data**: Mở `ex1` (Bảng chi phí ẩn của 1 đơn hoàn) và `ex2` (Phân rã 100,000 đơn theo 3 cụm Kênh × Thanh toán).
4. **Analysis**: Chứng minh chi phí 1 đơn hoàn không chỉ là 40k phí ship mà lên tới **150k–160k/đơn** (gồm CAC đã chi & hủy hàng bóc seal), khiến **Livestream COD (30% hoàn = 9,000/14,000 đơn hoàn)** bị âm **-390 triệu/tháng** dù giao được 21,000 đơn!
5. **Synthesis**: 14% không đến đều từ mọi khách: 30% đơn Livestream COD gây tới 64% tổng lượng hoàn (`9k/14k`) và là kênh duy nhất đốt tiền.
6. **Recommend**: Không cấm COD đại trà; khóa chặt **Livestream COD** bằng cọc nhẹ/blacklist lịch sử boom + AR Shade Finder, và trích 25k khuyến khích chuyển sang Prepaid.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Asymmetric E-commerce Unit Economics (`Win×Margin - Fail×Full_Loss`)** — nhắc ứng viên tính **full cost of return** (ship 2 chiều + hàng hỏng + CAC chìm) thay vì chỉ tính tiền ship 40k.
