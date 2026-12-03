# GEN-11: PetroRetail — Biên xăng dầu 2%, chuyển đổi Trạm sạc EV + Cửa hàng tiện lợi

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Bán lẻ Xăng dầu & Hạ tầng Năng lượng Di chuyển (Energy Transition Retail).
- **Tình huống**: Hệ thống **PetroRetail** sở hữu 100 trạm xăng có doanh thu nhiên liệu bình quân **120 tỷ/trạm/năm**, nhưng **biên lợi nhuận gộp xăng dầu chỉ 2.0%** (= 2.4 tỷ GP, trừ chi phí nhân sự/mặt bằng 2.0 tỷ → **EBITDA trạm xăng chỉ còn 0.4 tỷ/năm**!). Xe điện tăng trưởng nhanh khiến ban lãnh đạo muốn lắp trụ sạc EV nhanh. Tuy nhiên nếu chỉ lắp 4 trụ sạc nhanh tốn **3.0 tỷ CapEx/trạm** trên toàn bộ 100 trạm (PA1), EBITDA từ bán điện chỉ đạt **+0.25 tỷ/trạm/năm** (hoàn vốn tận **12 năm**!). Nên triển khai thế nào?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **PA1 (Chỉ gắn 4 trụ sạc EV đơn thuần tại trạm bất kỳ)**:
  - `CapEx = 3.0 tỷ/trạm`; Lợi nhuận gộp chênh lệch giá điện (+0.50 tỷ/năm) trừ bảo trì & phí công suất điện đỉnh (-0.25 tỷ) = **`+0.25 tỷ/năm` → Hoàn vốn giản đơn = `3.0 / 0.25 = 12.0 năm`!** (Thất bại đầu tư).
- **PA2 (Hub Trạm sạc EV cao tốc/cửa ngõ + Cửa hàng Tiện lợi 25% biên gộp — Chọn 30 điểm lưu lượng lớn)**:
  - Thời gian sạc nhanh trung bình của tài xế EV là **28 phút** (so với 3 phút đổ xăng!), mở khóa tỷ lệ ghé cửa hàng tiện lợi & cafe 60%!
  - `CapEx trọn gói = 3.0 tỷ (4 trụ sạc nhanh) + 1.5 tỷ (cải tạo Cửa hàng Tiện lợi 80m²) = 4.5 tỷ/trạm`.
  - **EBITDA gia tăng tại điểm Hub**:
    1. Lợi nhuận Cửa hàng Tiện lợi (doanh thu phi xăng dầu **8.0 tỷ/năm × 25% GM = 2.0 tỷ GP**, trừ nhân viên & khấu hao hàng/thuê thêm **0.80 tỷ**) = **`+1.20 tỷ EBITDA/năm`**.
    2. Lợi nhuận Trụ sạc EV công suất cao trên cao tốc/cửa ngõ (tỷ lệ lấp đầy gấp 2.4 lần trạm nội đô) = **`+0.60 tỷ EBITDA/năm`**.
    - **Tổng Incremental EBITDA = `+1.80 tỷ/trạm/năm`** (gấp 4.5 lần EBITDA bán xăng truyền thống!) → **Hoàn vốn giản đơn = `4.5 / 1.80 = 2.5 năm exact`!**

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Gắn trụ sạc thuần tại 100 trạm mà không mở bán lẻ phi nhiên liệu)**: Hoàn vốn 12 năm, gánh phí công suất trạm biến áp cao ở các điểm vắng khách.
2. **Phương án B (Chiến lược Hub 30 điểm cửa ngõ/cao tốc: Trụ sạc EV + Cửa hàng tiện lợi — Chọn)**: Biến trụ sạc thành **"nam châm giữ chân 28 phút"** để bán cà phê/đồ ăn biên gộp 25% (`+1.20B EBITDA`) cộng EV hiệu suất cao (`+0.60B EBITDA`) → **Hoàn vốn 2.5 năm**.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu tối đa hóa **ROIC & lợi nhuận trên mỗi mét vuông trạm đất vàng** thay vì chỉ tối ưu biên lợi nhuận bán kWh điện đơn lẻ.
2. **Structure**: Khung kinh tế trạm năng lượng thế hệ mới: `(1) Fuel Margin (2%) -> (2) EV Charging Standalone Economics (kWh markup vs Demand Charge CapEx) -> (3) Non-Fuel Convenience Uplift (Dwell time 3 phút -> 28 phút × Basket Margin 25%)`, phân tách theo vị trí (Cao tốc/Cửa ngõ vs Nội đô chật hẹp).
3. **Data**: Mở `ex1` (P&L trạm xăng hiện tại vs Trụ sạc EV đơn thuần) và `ex2` (Hiệu ứng Dwell-time 28 phút tại 30 Hub EV + Cửa hàng Tiện lợi).
4. **Analysis**: Chứng minh gắn trụ sạc đứng một mình chỉ thu +0.25 tỷ/năm (hoàn vốn 12 năm), trong khi mô hình kết hợp tại 30 Hub cao tốc/cửa ngõ chi 4.5 tỷ CapEx tạo **+1.80 tỷ EBITDA/năm** (1.20B Non-Fuel + 0.60B EV) → **hoàn vốn chỉ 2.5 năm**.
5. **Synthesis**: Bản chất mô hình kinh doanh mới không phải "bán điện thay xăng" mà là **monetize 28 phút thời gian chờ sạc** qua bán lẻ tiện lợi 25% biên gộp.
6. **Recommend**: Triển khai thí điểm trước tại **30 trạm cửa ngõ/cao tốc rộng >=1,000m²** với combo Trụ sạc nhanh + Mini-Cafe/Cửa hàng tiện lợi (+4.5 tỷ/trạm -> hoàn vốn 2.5 năm), kèm ứng dụng tích điểm xuyên xăng-sạc-cafe; không lắp đại trà ở các trạm nội đô chật hẹp thiếu chỗ đỗ.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Ecosystem Cross-Subsidy Economics** (monetize thời gian chờ thay vì nhìn từng P&L tách rời) & **Site Tiering**.
