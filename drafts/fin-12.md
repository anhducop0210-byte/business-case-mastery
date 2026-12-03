# FIN-12: VinaGroup Holdings — Có nên thoái vốn mảng Vật liệu doanh thu 50% nhưng phá hủy giá trị?

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Tập đoàn Đa ngành (Corporate Strategy Finance / Portfolio Divestiture & SOTP).
- **Tình huống**: Tập đoàn **VinaGroup Holdings** (WACC = **10.0%**) đang có tổng doanh thu 2,400 tỷ và tổng lợi nhuận hoạt động sau thuế NOPAT = **210 tỷ**, nhưng chỉ được thị trường định giá ở mức chiết khấu tập đoàn **8.5x EV/NOPAT = 1,785 tỷ VND**. Tập đoàn gồm 3 mảng: **Unit A (Cloud/Tech: DT 400 tỷ, NOPAT 80 tỷ, Vốn đầu tư IC 400 tỷ)**, **Unit B (Logistics: DT 800 tỷ, NOPAT 70 tỷ, IC 500 tỷ)**, và **Unit C (Vật liệu cũ: DT 1,200 tỷ = 50% tập đoàn!, NOPAT 60 tỷ, IC 1,000 tỷ)**. Hiện có đối tác chiến lược trả mua đứt **Unit C giá 650 tỷ tiền mặt**. Tuy nhiên CEO phản đối vì "Unit C đóng góp 50% doanh thu tập đoàn và vẫn có lãi dương +60 tỷ/năm!", đồng thời nếu bán Unit C sẽ phát sinh **20 tỷ/năm định phí tập đoàn kẹt lại (Stranded Overhead sau thuế)**. Hãy dùng **ROIC vs WACC, EVA và SOTP** để phân tích.

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Phân tích Tạo hay Phá hủy giá trị theo EVA (`EVA = (ROIC - WACC) × Invested Capital`, WACC = 10%)**:
  1. **Unit A (Cloud/Tech)**: `ROIC = 80 / 400 = 20.0%` (> WACC 10%) → **`EVA = +40 tỷ/năm`**! (Định giá độc lập 12x NOPAT = **960 tỷ**).
  2. **Unit B (Logistics)**: `ROIC = 70 / 500 = 14.0%` (> WACC 10%) → **`EVA = +20 tỷ/năm`**! (Định giá độc lập 10x NOPAT = **700 tỷ**).
  3. **Unit C (Vật liệu cũ)**: `ROIC = 60 / 1,000 = 6.0%` (**< WACC 10%!!**) → **`EVA = (6% - 10%) × 1,000 = -40 tỷ/năm PHÁ HỦY GIÁ TRỊ!`**
  - **Nhận xét cốt lõi**: Mặc dù Unit C có lãi kế toán (+60 tỷ) và chiếm 50% quy mô doanh thu, nó chôn 1,000 tỷ vốn (chi phí cơ hội = 100 tỷ/năm) mà chỉ tạo ra 60 tỷ → đang phá hủy **-40 tỷ giá trị kinh tế mỗi năm** và kéo tổng EVA cả tập đoàn từ `+60 tỷ` xuống còn `+20 tỷ`!
- **Xử lý Stranded Overhead & Đánh giá SOTP sau thoái vốn**:
  - Nếu bán Unit C thu **650 tỷ** và **chưa cắt** 20 tỷ Stranded Overhead: Lợi ích EVA giảm từ +40 xuống `+20 tỷ/năm` (`+40 - 20`). Nhưng nếu tái cấu trúc cắt Stranded Overhead xuống còn **5 tỷ/năm** trong 12 tháng (`PV chi phí kẹt còn lại @10% = 5 / 0.10 = 50 tỷ`):
  - **SOTP Tập đoàn Tinh gọn (Pure-play Rerating)**:
    `Unit A (960B) + Unit B (700B) - PV Stranded Overhead (50B) + Tiền mặt bán Unit C (650B) = 2,260 tỷ EV`!
  - So với định giá hiện tại **1,785 tỷ** → **Tăng giá trị cho cổ đông +475 tỷ VND (+26.6%)**, chưa kể dùng 400–650 tỷ tiền mặt tái đầu tư vào mở rộng Unit A (ROIC ~18–20%)!

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Nghe CEO giữ lại Unit C để bảo toàn quy mô 2,400 tỷ doanh thu & 60 tỷ lãi kế toán)**: Tiếp tục chịu thâm hụt EVA `-40 tỷ/năm` trên 1,000 tỷ vốn bị chôn và hứng mức chiết khấu tập đoàn 8.5x (mất gần 500 tỷ vốn hóa tiềm năng).
2. **Phương án B (Bán đứt Unit C thu 650 tỷ + Kế hoạch cắt giảm >=75% Stranded Overhead + Tái phân bổ vốn vào Unit A — Chọn)**: Xóa bỏ hố đen EVA -40 tỷ/năm, mở khóa **SOTP Uplift +475 tỷ (+26.6%)** và chuyển tập đoàn thành mô hình tăng trưởng ROIC cao.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu tối thượng của Hội đồng quản trị là tối đa hóa **Giá trị kinh tế & Vốn hóa cổ đông (EVA & SOTP)** thay vì giữ quy mô doanh thu danh nghĩa 2,400 tỷ.
2. **Structure**: Khung Portfolio Strategy 3 lớp: `(1) Đo lường ROIC vs WACC 10% & EVA từng mảng -> (2) Định lượng Stranded Overhead khi tách bán Unit C -> (3) Tính Sum-of-the-Parts (SOTP) & Tái phân bổ vốn (Capital Allocation)`.
3. **Data**: Mở `ex1` (Bảng ROIC, Invested Capital, EVA 3 mảng) và `ex2` (Đề nghị mua 650B, Stranded Overhead & Bội số định giá SOTP độc lập).
4. **Analysis**: Chứng minh Unit C (`ROIC 6% < WACC 10%`) có **`EVA = -40 tỷ/năm`** dù doanh thu tới 1,200 tỷ & lãi kế toán 60 tỷ; bán Unit C giá 650 tỷ kèm cắt Stranded Overhead xuống <=5 tỷ đẩy **SOTP lên 2,260 tỷ vs 1,785 tỷ hiện tại (+475 tỷ = +26.6%)**.
5. **Synthesis**: "Doanh thu lớn + lãi kế toán dương" của Unit C là cái bẫy ảo giác: thực chất nó đang lấy đi 40 tỷ/năm từ túi cổ đông do chi phí vốn 10% trên 1,000 tỷ vốn đầu tư quá cao; tách bán giúp giải phóng cả vốn lẫn định giá tập đoàn.
6. **Recommend**: **Chấp thuận bán Unit C ở giá 650 tỷ**, đồng thời gắn kèm kế hoạch cắt giảm **Stranded Overhead từ 20 tỷ xuống <=5 tỷ** (chuyển giao nhân sự HQ kèm thương vụ bán/shared-service downsizing) và dùng 400–500 tỷ tái đầu tư vào **Unit A (ROIC 20%)** hoặc chia cổ tức đặc biệt/mua lại cổ phiếu.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Economic Value Added (`EVA = (ROIC - WACC) × IC`), Conglomerate Discount / SOTP Uplift & Stranded Overhead Management** — đỉnh cao Corporate Finance / Strategy Consulting.
