# FIN-10: CloudViet — Huy động 250 tỷ mở Trung tâm Dữ liệu: Vay nợ hay Phát hành Cổ phần?

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Công nghệ / Data Center Infrastructure (Capital Structure & EPS Accretion/Dilution).
- **Tình huống**: **CloudViet** hiện có **0 đồng nợ vay** và **50 triệu cổ phiếu** lưu hành (giá thị trường hiện tại **25,000đ/cp**). Công ty cần huy động **250 tỷ VND** xây Trung tâm Dữ liệu mới. Sau mở rộng, dự phóng **EBIT kịch bản Cơ sở (Base) = 180 tỷ**, **EBIT kịch bản Bất lợi (Downside) = 80 tỷ** (Khấu hao = 50 tỷ/năm, thuế TNDN = 20%). Ngân hàng chào vay kỳ hạn 5 năm **250 tỷ lãi suất 9.0%/năm** (chi phí vốn chủ sở hữu Ke = 13.5%). Ban điều hành phân vân giữa: **PA1 (100% Nợ vay)** vs **PA2 (100% Phát hành 10 triệu cổ phiếu mới giá 25k/cp -> 60M cp)** vs **PA hỗn hợp**. Hãy phân tích.

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **So sánh Chi phí vốn & Lá chắn thuế**:
  - Chi phí Nợ sau thuế (`Kd_after_tax`) = `9.0% × (1 - 20%) = 7.2%` vs Chi phí Vốn cổ phần (`Ke`) = `13.5%`!
- **Kiểm tra EPS tại 2 kịch bản EBIT (Lãi vay PA1 = `250 × 9% = 22.5 tỷ/năm`)**:
  - **Base Case (EBIT = 180 tỷ)**:
    - **100% Nợ (50M cp)**: `EBT = 180 - 22.5 = 157.5B -> NI = 126.0B -> EPS = 2,520đ/cp`.
    - **100% Cổ phần (60M cp)**: `EBT = 180 -> NI = 144.0B -> EPS = 2,400đ/cp`.
    - → Ở Base Case, **Vay Nợ tạo EPS cao hơn (+120đ/cp = +5.0%)** nhờ đòn bẩy tài chính & lá chắn thuế!
  - **Điểm bàng quan EBIT-EPS (EBIT-EPS Indifference Point)**:
    - `(EBIT - 22.5) × (1 - 0.2) / 50 = EBIT × (1 - 0.2) / 60` → `6 × (EBIT - 22.5) = 5 × EBIT` → **`EBIT* = 135.0 tỷ VND exact`**!
    - (Bất kỳ mức `EBIT > 135 tỷ` → Nợ thắng về EPS; `EBIT < 135 tỷ` → Cổ phần thắng!)
  - **Downside Case (EBIT = 80 tỷ < 135 tỷ)**:
    - **100% Nợ (50M cp)**: `EBT = 80 - 22.5 = 57.5B -> NI = 46.0B -> EPS = 920đ/cp`.
    - **100% Cổ phần (60M cp)**: `EBT = 80 -> NI = 64.0B -> EPS = 1,067đ/cp` (Vay nợ khiến EPS thấp hơn -147đ/cp trong kịch bản xấu!).
- **Kiểm tra Trần Đòn bẩy Tài chính**:
  - Do CloudViet hiện có **0 nợ** và EBITDA = `EBIT + 50B Dep`:
    - Ở Base Case (`EBITDA = 230 tỷ`): `Net Debt / EBITDA = 250 / 230 = 1.09x`, `EBIT / Interest = 180 / 22.5 = 8.0x` (Rất an toàn!).
    - Ngay cả ở Downside (`EBITDA = 130 tỷ`): `Net Debt / EBITDA = 250 / 130 = 1.92x` (vẫn dưới ngưỡng trần thận trọng 2.5x) và `EBIT / Interest = 80 / 22.5 = 3.56x`!

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (100% Phát hành cổ phần để "giữ bảng cân đối sạch 0 nợ")**: Tự đánh mất lá chắn thuế nợ vay 4.5 tỷ/năm, chịu chi phí vốn đắt đỏ 13.5% (so với 7.2% của nợ) và làm pha loãng EPS -120đ ở kịch bản cơ sở, đẩy WACC lên cao một cách không cần thiết.
2. **Phương án B (100% Nợ 250 tỷ @9% — hoặc Cấu trúc tối ưu thiên Nợ 200–250 tỷ có hợp đồng thuê Data Center dài hạn — Chọn)**: Vì công ty đang ở mức **0x đòn bẩy**, doanh thu Data Center có tính định kỳ cao (HĐ thuê chỗ đặt 3–5 năm) và ngay cả Downside `Net Debt/EBITDA` chỉ `1.92x` (`ICR = 3.56x`), dùng **80–100% Nợ** hạ mạnh WACC, giữ nguyên quyền sở hữu cổ đông và tạo EPS vượt trội **2,520đ > 2,400đ**!

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Làm rõ mức độ chắc chắn của dòng tiền Data Center (tỷ lệ đã ký cam kết pre-lease) và khẩu vị đòn bẩy tối đa của HĐQT (trần Net Debt/EBITDA).
2. **Structure**: Khung Capital Structure Optimization 3 góc: `(1) Chi phí vốn sau thuế & WACC (Tax Shield 7.2% vs Ke 13.5%)`, `(2) Điểm bàng quan EBIT-EPS ở Base vs Downside`, `(3) Khả năng trả nợ & Dư địa an toàn (Net Debt/EBITDA & ICR)`.
3. **Data**: Mở `ex1` (Thông số 2 phương án huy động 250 tỷ & chi phí vốn) và `ex2` (Bảng EPS & chỉ số an toàn nợ ở Base 180 tỷ vs Downside 80 tỷ).
4. **Analysis**: Tính ra chi phí nợ sau thuế = `7.2%`, **EBIT bàng quan = 135.0 tỷ**, Base Case (180 tỷ) Nợ cho EPS **2,520đ > 2,400đ**, Downside (80 tỷ) Cổ phần cho **1,067đ > 920đ**, nhưng `Net Debt/EBITDA` tối đa ở Downside mới chỉ **1.92x** (`ICR = 3.56x`) — hoàn toàn nằm trong vùng an toàn!
5. **Synthesis**: Với xuất phát điểm 0 nợ và khả năng tạo EBITDA vững chắc, việc phát hành cổ phần là sự lãng phí lớn lá chắn thuế và làm pha loãng vĩnh viễn cổ đông hiện hữu.
6. **Recommend**: Chọn **Vay nợ ngân hàng (250 tỷ @9%, hoặc kết hợp 200 tỷ nợ + 50 tỷ tiền mặt nội bộ)** để hạ WACC và tránh pha loãng, kèm khóa lãi suất cố định / hoán đổi lãi suất 3–5 năm và yêu cầu ký pre-lease >= 50% công suất trước khi giải ngân.

## 5. Self-Critique của Interviewer
- Kỹ năng: **WACC & Interest Tax Shield**, **EBIT-EPS Indifference Point (`135B exact`)**, và **Balance Sheet Debt Capacity Test** (không chọn Equity chỉ vì sợ nợ khi đòn bẩy còn ở 0x!).
