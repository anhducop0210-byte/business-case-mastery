# FIN-04: HydroPure — Build vs. Buy mở rộng công suất 100,000 m³/ngày

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Hạ tầng Nước sạch Công nghiệp (M&A vs. Greenfield CapEx).
- **Tình huống**: **HydroPure** cần bổ sung **100,000 m³/ngày** công suất xử lý nước cho khu công nghiệp phía Bắc (nếu chạy đủ 100% công suất sẽ tạo ra **FCF ổn định = 80 tỷ/năm** sau thuế 20% & CapEx duy tu). Ban điều hành phân vân giữa:
  - **PA1 (Build — Tự xây Greenfield)**: Tổng CapEx **400 tỷ** (Năm 0 chi **250 tỷ**, Năm 1 chi **150 tỷ**), mất 2 năm thi công & xin đấu nối → Năm 1–2 không có dòng tiền; Năm 3 đạt 75% (FCF **60 tỷ**); từ Năm 4–5 đạt 100% (FCF **80 tỷ/năm**).
  - **PA2 (Buy — Thâu tóm nhà máy 80k m³/ngày hiện hữu)**: Giá mua EV = **450 tỷ** + **50 tỷ** nâng cấp lên 100k m³/ngày (chi ngay Năm 0 = **500 tỷ**). Có dòng tiền ngay lập tức: Năm 1 (80% công suất = FCF **64 tỷ**), Năm 2–5 đạt 100% (FCF **80 tỷ/năm**).
  - Giá trị kết thúc (Terminal Value cuối Năm 5) giả định vĩnh viễn không tăng trưởng tại **WACC = 10%**: `TV₅ = 80 / 0.10 = 800 tỷ VND`. Chọn PA nào?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Dòng tiền PA1 (Build)**: `[-250, -150, 0, 60, 80, 880]` tại WACC = 10%:
  - PV(CapEx) = `-250 - 150/1.10 = -386.36 tỷ`.
  - PV(Inflows Y3–Y5 + TV) = `60/1.331 (45.08) + 80/1.4641 (54.64) + 880/1.61051 (546.41) = 646.13 tỷ`.
  - **NPV (Build) = +259.77 tỷ VND**. (Steady-state ROIC = NOPAT 72 tỷ / 400 tỷ = **18.0%**).
- **Dòng tiền PA2 (Buy)**: `[-500, 64, 80, 80, 80, 880]` tại WACC = 10%:
  - Outflow Năm 0 = `-500.00 tỷ`.
  - PV(Inflows Y1–Y5 + TV) = `64/1.1 (58.18) + 80/1.21 (66.12) + 80/1.331 (60.11) + 80/1.4641 (54.64) + 880/1.61051 (546.41) = 785.45 tỷ`.
  - **NPV (Buy) = +285.45 tỷ VND**. (Steady-state ROIC = 72 tỷ / 500 tỷ = **14.4%**).
- **So sánh trực diện**: Dù PA2 (Buy) đắt hơn 100 tỷ vốn danh nghĩa (500 tỷ vs 400 tỷ) và ROIC ổn định thấp hơn (14.4% vs 18.0%), **PA2 (Buy) vượt PA1 (Build) tới +25.69 tỷ NPV** nhờ nhận ngay 144 tỷ FCF trong 2 năm đầu + triệt tiêu rủi ro trễ giấy phép xây dựng! (Lưu ý: Nếu PA1 trễ 1 năm, NPV của Build tụt thêm ~55 tỷ!).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Build Greenfield vì CapEx rẻ hơn 100 tỷ & ROIC 18% > 14.4%)**: Sai lầm do bỏ qua Time-to-Cash 2 năm đầu và đánh giá thấp rủi ro trượt tiến độ thi công / xin cấp phép xả thải.
2. **Phương án B (Buy + Nâng cấp ngay — Chọn)**: Tạo **NPV cao hơn +25.69 tỷ**, chiếm lĩnh ngay hợp đồng cấp nước cho khách thuê KCN hiện hữu trước đối thủ, đổi lại cần Due Diligence kỹ thuật (chất lượng đường ống, nghĩa vụ nợ/môi trường tiềm ẩn) và đàm phán cơ chế thanh toán giữ lại (escrow 10%) chờ hoàn tất nâng cấp 100k m³/ngày.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận tiêu chí chọn tối đa hoá **NPV tại WACC 10%** (giá trị tuyệt đối tạo ra cho cổ đông) thay vì nhìn mỗi ROIC % hay tổng CapEx danh nghĩa.
2. **Structure**: So sánh ngang 3 trục: `(1) Dòng tiền & NPV tại WACC 10%`, `(2) Tốc độ ra dòng tiền (Time-to-Cash) & Quyền chọn mở rộng`, `(3) Rủi ro thực thi (Xây dựng vs Hậu M&A)`.
3. **Data**: Mở `ex1` (Dòng tiền Năm 0–5 & Terminal Value hai phương án) và `ex2` (Phân tích độ nhạy nếu Build chậm tiến độ 1 năm & các chỉ số ROIC).
4. **Analysis**: Tính NPV Build = **+259.77 tỷ** vs NPV Buy = **+285.45 tỷ** (chênh **+25.69 tỷ**), đồng thời vạch trần bẫy ROIC: PA2 ROIC thấp hơn (14.4% vs 18%) vẫn thắng NPV tuyệt đối nhờ nhận tiền sớm 2 năm.
5. **Synthesis**: Thời gian ra dòng tiền (Time-to-Cash) và giảm rủi ro thực thi biến M&A đắt hơn 100 tỷ thành thương vụ tạo giá trị cao hơn.
6. **Recommend**: Chọn **PA2 (Buy 450B + Upgrade 50B)** với 2 điều kiện chặt: DD kỹ thuật/môi trường và đặt điều khoản giữ lại (escrow/earn-out 40–50 tỷ) cho tới khi nghiệm thu đạt chuẩn 100k m³/ngày.

## 5. Self-Critique của Interviewer
- Bẫy cổ điển của dân kỹ thuật & junior finance: chọn PA có ROIC % cao hơn hoặc CapEx nhỏ hơn mà không chiết khấu thời gian chờ 2 năm xây dựng.
