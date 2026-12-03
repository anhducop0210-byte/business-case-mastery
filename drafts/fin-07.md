# FIN-07: TechMart — Định giá IPO, Pha loãng EPS & Chọn bội số phù hợp

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Bán lẻ Điện máy (Equity Capital Markets / IPO Valuation).
- **Tình huống**: Chuỗi bán lẻ **TechMart** chuẩn bị IPO niêm yết trên HOSE, phát hành thêm cổ phần sơ cấp để huy động **500 tỷ VND tiền mặt**. Các thông số dự phóng 12 tháng tới (NTM): **EBITDA = 500 tỷ**, **Lợi nhuận ròng = 280 tỷ** (hiện có **100 triệu cổ phiếu** trước IPO). Trả trên bảng cân đối kế toán: Tổng nợ vay & Nợ thuê tài chính mặt bằng (Lease Liabilities) = **1,700 tỷ**, Tiền mặt = **200 tỷ** (**Net Debt = 1,500 tỷ**). Các công ty niêm yết cùng ngành đang giao dịch ở trung vị **NTM EV/EBITDA = 9.0x** và **NTM P/E = 14.0x**. Theo thông lệ thị trường, đợt IPO cần mức **chiết khấu thanh khoản/chào bán ~15–17%** so với giá trị hợp lý.
- Một nhà phân tích junior lấy `280 × 14.0 = 3,920 tỷ` làm định giá Pre-Money cơ sở, trong khi Giám đốc Tài chính khăng khăng dùng **EV/EBITDA**. Nên chọn định giá nào và mức giá chào bán + tỷ lệ pha loãng ra sao?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Định giá theo chuẩn NTM EV/EBITDA (phản ánh đầy đủ Nợ vay & Nợ thuê mặt bằng)**:
  - `Pre-IPO Enterprise Value = 500 tỷ × 9.0x = 4,500 tỷ VND`.
  - Trừ Nợ ròng (gồm cả nợ thuê dài hạn IFRS 16) `1,500 tỷ`: **`Pre-Money Equity Value (hợp lý) = 4,500 - 1,500 = 3,000 tỷ`** (tương đương **30,000đ/cp** trên 100M cổ phiếu).
  - Áp dụng chiết khấu IPO **16.7%** (nằm trong khung 15–17% để thu hút nhà đầu tư tổ chức và tạo dư địa tăng giá hậu niêm yết): **Giá trị Pre-Money chào bán = 2,500 tỷ -> Giá IPO = `25,000đ/cp`**!
- **Tại sao phương pháp `P/E 14.0x` của Junior tạo định giá sai lệch (+30%)?**:
  - TechMart đang có đòn bẩy tài chính & nợ thuê cửa hàng **gấp đôi** trung vị các công ty so sánh (Net Debt/EBITDA = `3.0x` vs trung vị ngành `1.0x`), cộng thêm khoản **ưu đãi thuế TNDN 10% sắp hết hạn vào năm sau** làm Lợi nhuận ròng NTM (280 tỷ) bị thổi phồng giả tạo. Nếu lấy `280 × 14.0 = 3,920 tỷ` sẽ định giá cao hơn thực tế tới **+920 tỷ (+30.7%)**, khiến cổ phiếu dễ **bể kèo IPO hoặc giảm sâu ngay phiên chào sàn**!
- **Tính toán Pha loãng (Primary Offering Dilution) khi huy động 500 tỷ ở giá 25,000đ/cp**:
  - Số cổ phiếu phát hành mới = `500 tỷ / 25,000đ = 20 triệu cổ phiếu`.
  - Tổng cổ phiếu Post-IPO = `100M + 20M = 120 triệu cổ phiếu`.
  - Vốn hóa Post-Money ngay khi chào bán = `2,500 + 500 = 3,000 tỷ` (Cổ đông mới nắm `20 / 120 = 16.7%`).
  - **Pha loãng EPS ngắn hạn**: Pre-IPO EPS = `280 tỷ / 100M = 2,800đ/cp`; ngay ngày nhận tiền chưa kịp mở cửa hàng mới: Post-IPO EPS = `280 tỷ / 120M = 2,333đ/cp` (**giảm -16.7%** cho tới khi 500 tỷ tiền mới bắt đầu sinh lãi > 56 tỷ lợi nhuận ròng/năm tức ROE biên >= 11.2%).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Dùng NTM P/E 14.0x chưa điều chỉnh -> Định giá gốc 3,920 tỷ, giá chào ~33,000đ/cp)**: Bỏ qua nợ thuê 1,500 tỷ và thuế ưu đãi sắp hết hạn; nguy cơ ế chào bán (undersubscribed) và sụt giá hậu IPO cực cao.
2. **Phương án B (Dùng NTM EV/EBITDA 9.0x trừ 1,500 tỷ Net Debt + Chiết khấu IPO 16.7% -> Giá 25,000đ/cp — Chọn)**: Định giá trung thực theo cấu trúc vốn, thu đủ 500 tỷ (20M cổ phiếu mới, pha loãng 16.7%) và tạo vùng đệm tăng giá lành mạnh trên sàn.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu phát hành **500 tỷ cổ phần sơ cấp (primary shares)** để bơm vốn tăng trưởng, đồng thời ưu tiên thương vụ IPO "thành công & bền vững giá sau niêm yết" thay vì ép giá đỉnh phiên đầu.
2. **Structure**: Khung định giá ECM: `(1) So sánh EV/EBITDA vs P/E khi khác biệt đòn bẩy/thuế -> (2) Cầu nối EV sang Equity Value -> (3) Áp dụng Chiết khấu IPO -> (4) Tính pha loãng cổ phần & ngưỡng sinh lời cho 500 tỷ vốn mới`.
3. **Data**: Mở `ex1` (Số liệu tài chính & Cấu trúc nợ/thuế của TechMart vs Peers) và `ex2` (Chi tiết phương án chào bán & huy động 500 tỷ).
4. **Analysis**: Tính ra `EV = 4,500 tỷ -> Equity = 3,000 tỷ -> Chiết khấu 16.7% = 2,500 tỷ (25,000đ/cp)`. Phát hành 20M cổ phiếu nâng tổng lên 120M (cổ đông mới nắm 16.7%, EPS tức thời điều chỉnh từ 2,800đ về 2,333đ).
5. **Synthesis**: P/E 14x gây nhiễu nghiêm trọng vì bỏ qua đòn bẩy/nợ thuê 1,500 tỷ và ưu đãi thuế tạm thời; EV/EBITDA chuẩn hóa rủi ro cấu trúc vốn tốt hơn hẳn.
6. **Recommend**: Chốt định giá IPO vùng **24,500đ–26,000đ/cp (mục tiêu 25,000đ/cp)** theo EV/EBITDA, công bố rõ kế hoạch giải ngân 500 tỷ đạt ROE biên >= 11.2% trong 18 tháng để bù đắp pha loãng EPS 16.7%.

## 5. Self-Critique của Interviewer
- Kỹ năng: **EV/EBITDA vs P/E Divergence (Capital Structure & Tax Distortion)**, **IPO Discount**, và **Primary Issuance EPS Dilution + Breakeven ROE**.
