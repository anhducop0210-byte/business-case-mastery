# FIN-09: Thẩm định hạn mức tín dụng 200 tỷ cho doanh nghiệp Thương mại Thép

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Tín dụng Doanh nghiệp / Banking Risk Management.
- **Tình huống**: Ngân hàng nhận hồ sơ đề nghị cấp khoản vay mới **200 tỷ VND** (kỳ hạn 5 năm, trả gốc đều **30 tỷ/năm** ở Năm 1, lãi suất **9.0%/năm**) cho công ty thương mại Thép **An Phát Steel** (hiện đã có **100 tỷ nợ cũ** lãi 9%, trả gốc **10 tỷ/năm**). Doanh thu năm qua đạt 2,000 tỷ, EBITDA = **100 tỷ**, thuế & CapEx duy tu = **15 tỷ** (CFADS = **85 tỷ**). Tài sản đảm bảo gồm **250 tỷ hàng tồn kho thép** (theo giá sổ sách) và **120 tỷ bất động sản kho**. Ủy ban Tín dụng yêu cầu thẩm định **DSCR, Collateral LTV có cắt giảm (haircut), và Stress Test (-20% giá thép & +200 bps lãi suất)** để ra quyết định: Duyệt toàn bộ, Từ chối hay Tái cấu trúc khoản vay?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Đánh giá Base Case (Sau khi giải ngân 200 tỷ -> Tổng nợ = 300 tỷ)**:
  - Nghĩa vụ trả nợ Năm 1: Lãi vay = `300 × 9% = 27 tỷ`; Gốc trả đều = `10 + 30 = 40 tỷ` → **Total Debt Service = 67 tỷ**.
  - **Base DSCR = `CFADS 85 tỷ / 67 tỷ = 1.27x`** (Vừa chạm ngưỡng tối thiểu `>= 1.25x` — quá mỏng!).
- **Stress Test (Khi giá thép giảm -20% & Lãi suất tăng +200 bps lên 11%)**:
  - Doanh thu giảm 20% (2,000 -> 1,600 tỷ) và biên gộp bị ép (9% -> 7.5% = 120 tỷ GP), chi phí vận hành cứng 80 tỷ → **Stress EBITDA tụt từ 100 xuống 40 tỷ**, trừ CapEx 10 tỷ → **Stress CFADS = 30 tỷ**!
  - Lãi suất tăng lên **11%/năm** (`300 × 11% = 33 tỷ` + Gốc `40 tỷ`) → **Stress Debt Service = 73 tỷ**!
  - **`Stress DSCR = 30 / 73 = 0.41x`** (< 1.0x → **MẤT KHẢ NĂNG TRẢ NỢ NGAY LẬP TỨC!**).
- **Kiểm tra Tài sản đảm bảo (Collateral LTV với Haircut chuẩn ngân hàng)**:
  - Giá thép biến động mạnh -> Ngân hàng áp **Haircut 40% với tồn kho thép** (`250 × 60% = 150 tỷ`) và **Haircut 20% với BĐS kho** (`120 × 80% = 96 tỷ`) → **Giá trị định giá cho vay tối đa (Base Lending Value) = 246 tỷ**.
  - Nếu cho vay tổng **300 tỷ** → **LTV = `300 / 246 = 122%`** (Thiếu hụt tài sản đảm bảo! Còn nếu xét kịch bản giá thép giảm -20%, giá trị cho vay tồn kho giảm còn 120 tỷ → Tổng giá trị tài sản chỉ còn **216 tỷ**!).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Duyệt giải ngân đủ 200 tỷ theo LTV danh nghĩa 300 / 370 = 81% & Base DSCR 1.27x)**: Bỏ qua haircut hàng hóa chu kỳ (40%) và cú sốc Stress DSCR 0.41x -> Rủi ro nợ xấu nhóm 3–5 cực cao khi giá thép đảo chiều.
2. **Phương án B (Từ chối hoàn toàn)**: Bỏ lỡ khách hàng tốt có Base EBITDA 100 tỷ & tài sản BĐS sạch 96 tỷ (sau haircut).
3. **Phương án C (Conditional Approval / Tái cấu trúc Hạn mức — Chọn)**: Giảm hạn mức giải ngân từ 200 tỷ xuống **110–140 tỷ** (khóa tổng nợ `<= 210–240 tỷ` đảm bảo `Stressed LTV ~100%` hoặc `<70–80%` trên giá trị sau haircut), ép bên vay góp thêm vốn chủ/đối ứng, yêu cầu ký quỹ **DSRA 3 tháng trả nợ**, hợp đồng bán hàng bao tiêu/hedging đầu ra và giải ngân theo từng lô hàng có người mua (Self-liquidating trade finance).

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận khẩu vị rủi ro của Ủy ban Tín dụng: chuẩn tối thiểu `Base DSCR >= 1.25x`, `Stress DSCR >= 1.0x`, và LTV đánh giá dựa trên **giá trị sau Haircut chuẩn ngành thép** (không dùng giá sổ sách).
2. **Structure**: Khung Thẩm định Tín dụng Doanh nghiệp ("3C Quantitative"): `(1) Cash Flow Coverage (Base & Stress DSCR)`, `(2) Collateral Valuation (Asset-specific Haircut & LTV)`, `(3) Deal Structuring & Covenants` để giảm thiểu rủi ro mất vốn.
3. **Data**: Mở `ex1` (Hồ sơ nợ, dòng tiền CFADS & kịch bản Stress Test -20% giá thép / +2% lãi suất) và `ex2` (Danh mục tài sản đảm bảo & quy định Haircut ngân hàng).
4. **Analysis**: Tính ra `Base DSCR = 1.27x` nhưng `Stress DSCR sập về 0.41x` (CFADS 30B vs Debt Service 73B), và sau Haircut 40% tồn kho thép + 20% BĐS, tài sản chỉ còn **246 tỷ** (hoặc **216 tỷ** khi giá thép -20%) — hoàn toàn không đủ gánh tổng nợ 300 tỷ (LTV 122%).
5. **Synthesis**: Khoản vay 200 tỷ không thể duyệt nguyên trạng vì rủi ro kép "dòng tiền phụ thuộc giá thép (DSCR 0.41x)" và "tài sản thế chấp mất giá đúng lúc công ty cần thanh lý (wrong-way risk)".
6. **Recommend**: Duyệt có điều kiện: hạ hạn mức xuống **110–140 tỷ** (hoặc chuyển phần vốn lưu động sang tài trợ thương mại ngắn hạn theo hợp đồng bao tiêu/L/C tự thanh toán), áp DSRA 3 tháng và covenant chặt về tồn kho đầu cơ.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Credit Underwriting (DSCR, Cyclical Commodity Haircut, Wrong-Way Collateral Risk & Stress Testing)** — tiêu chuẩn phỏng vấn Khối Tín dụng / Rủi ro Doanh nghiệp (VCB/TCB/MB/HSBC).
