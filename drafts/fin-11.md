# FIN-11: PureCare — Xây dựng Brand P&L 3 năm cho Sữa rửa mặt mới (API, Trade Term & Front-loaded A&P)

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: FMCG Personal Care (Brand Commercial Finance — P&L 3 năm).
- **Tình huống**: Hãng mỹ phẩm **PureCare** chuẩn bị tung dòng sữa rửa mặt mới. Đối thủ dẫn đầu thị trường đang niêm yết giá bán lẻ (chưa VAT) **200,000đ/tuýp**, còn bộ phận Marketing muốn định vị PureCare ở chỉ số giá **API = 90** so với đối thủ (`RSP = 180,000đ/tuýp`) để nhanh chóng chiếm thị phần qua 3 kênh: **Modern Trade (50% sản lượng, Trade Term 26%)**, **E-commerce (25%, Trade Term 18%)**, và **General Trade (25%, Trade Term 10%)**. Giá vốn COGS = **54,000đ/tuýp**, chi phí bán hàng & vận chuyển biến đổi (Sales & Logistics Budget) = **18,000đ/tuýp**. Lãnh đạo dự kiến tung **ngân sách A&P đầu tư mạnh năm đầu (Front-loaded)** lần lượt Năm 1: **34.8 tỷ**, Năm 2: **22.4 tỷ**, Năm 3: **20.8 tỷ** cho sản lượng **400k → 700k → 900k tuýp**, thuế TNDN **20%** (giả định tách riêng từng năm, không chuyển lỗ sang năm sau). Tính Brand P&L 3 năm và đánh giá quyết định đầu tư.

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Từ Giá bán lẻ (RSP) về Doanh thu thuần nhà sản xuất (NTO) & Biên đóng góp sau Sales**:
  - `PureCare RSP = 200,000 × 90% = 180,000đ/tuýp`.
  - `Trade Term bình quân gia quyền = (50% × 26%) + (25% × 18%) + (25% × 10%) = 13.0% + 4.5% + 2.5% = 20.0% exact!`
  - **`NTO / tuýp = 180,000 × (1 - 20%) = 144,000đ/tuýp`**.
  - Trừ `COGS = 54,000đ` → `Gross Profit / tuýp = 90,000đ` (**GM = 62.5% trên NTO**).
  - Trừ `Sales & Logistics = 18,000đ` → **Biên đóng góp trước A&P = `72,000đ/tuýp` (`50.0% trên NTO exact!`)**.
- **Brand P&L 3 năm (Tỷ VND)**:
  | Khoản mục | Năm 1 (400k) | Năm 2 (700k) | Năm 3 (900k) | Tổng 3 năm (2.0M) |
  |---|---|---|---|---|
  | Doanh thu thuần (NTO @144k) | 57.6 | 100.8 | 129.6 | **288.0** |
  | Gross Profit (@90k, GM 62.5%) | 36.0 | 63.0 | 81.0 | **180.0** |
  | Sales & Logistics (@18k) | -7.2 | -12.6 | -16.2 | **-36.0** |
  | Đóng góp trước A&P (@72k) | **28.8** | **50.4** | **64.8** | **144.0** |
  | Đầu tư A&P (Front-loaded) | -34.8 | -22.4 | -20.8 | **-78.0** |
  | **EBIT Thương hiệu** | **-6.0** | **+28.0** | **+44.0** | **+66.0** |
  | Thuế TNDN (20% nếu EBIT > 0) | 0.0 | -5.6 | -8.8 | **-14.4** |
  | **Lợi nhuận ròng Thương hiệu (NOP)** | **-6.0** | **+22.4** | **+35.2** | **+51.6 tỷ** |
- **Chỉ số hiệu quả đầu tư A&P 3 năm**:
  - `3-Yr Marketing ROI (NOP lũy kế / A&P lũy kế) = 51.6 / 78.0 = 66.2%`!

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Cắt A&P Năm 1 xuống 26 tỷ để ép Năm 1 phải có lãi ngay +2.8 tỷ)**: Nếu cắt nhận diện thương hiệu năm ra mắt, sản lượng Năm 2–3 hụt 35–40% (chỉ đạt ~450k–550k/năm), làm tổng NOP 3 năm tụt sâu xuống dưới 25 tỷ! Hoặc **lấy nhầm giá bán lẻ 180k nhân sản lượng mà quên trừ Trade Term 20%**.
2. **Phương án B (Chấp nhận lỗ chiến lược -6.0 tỷ Năm 1 với A&P Front-loaded 34.8 tỷ, khóa Trade Term MT <= 26% — Chọn)**: Xây độ phủ và mua lại (repeat rate) giúp đạt tổng **+51.6 tỷ NOP trong 3 năm** (`ROI = 66.2%`).

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận quy ước **RSP chưa VAT**, cách tính **Trade Term theo tỷ trọng từng kênh (GT/MT/E-com)** để quy về NTO, và tầm nhìn đánh giá **lũy kế 3 năm** thay vì ép lãi ngay Năm 1.
2. **Structure**: Khung Brand P&L FMCG: `RSP (qua API Index) -> (-) Weighted Trade Term = NTO -> (-) COGS = Gross Profit -> (-) Sales/Logistics -> (-) Front-loaded A&P = EBIT -> (-) 20% Tax = NOP & 3-Year ROI`.
3. **Data**: Mở `ex1` (Cấu trúc giá API=90, Trade Term 3 kênh, COGS & Sales/tuýp) và `ex2` (Kế hoạch sản lượng & A&P 3 năm kèm kịch bản cắt A&P năm đầu).
4. **Analysis**: Tính chính xác Trade Term bình quân = **20.0%**, **NTO = 144k/tuýp**, đóng góp trước A&P = **72k/tuýp**, ra P&L EBIT `[-6.0, +28.0, +44.0]` → **NOP 3 năm = +51.6 tỷ** trên 78.0 tỷ A&P (**ROI 66.2%**).
5. **Synthesis**: Khoản lỗ -6.0 tỷ ở Năm 1 là chi phí đầu tư xây thương hiệu tất yếu của FMCG; giá trị nằm ở việc đòn bẩy sản lượng Năm 2–3 chuyển hóa thành +57.6 tỷ NOP chỉ trong 2 năm sau.
6. **Recommend**: Phê duyệt ngân sách A&P front-loaded 34.8 tỷ Năm 1 với 2 cổng kiểm soát: (1) Giữ Trade Term MT trần <= 26% (ưu tiên phát triển E-com 18% & GT 10%), (2) Đạt cột mốc độ phủ/tái mua (trial-to-repeat >= 35%) trước khi giải ngân đợt 2 A&P.

## 5. Self-Critique của Interviewer
- Kỹ năng: **FMCG Brand P&L Waterfall (RSP -> Trade Term -> NTO -> GP -> Sales -> A&P -> NOP)** — phỏng vấn trực tiếp các tập đoàn Unilever, P&G, Suntory PepsiCo, L'Oréal & UVTN Finance!
