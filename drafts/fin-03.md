# FIN-03: AquaViet — Đánh giá đầu tư Dây chuyền Tự động hóa 120 tỷ

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Sản xuất Đồ uống (Corporate Finance / Capital Budgeting).
- **Tình huống**: Giám đốc Kỹ thuật trình HĐQT dự án thay thế khâu đóng gói thủ công bằng dây chuyền tự động trị giá **120 tỷ VND**, vòng đời 5 năm (giá trị thanh lý = 0, khấu hao đường thẳng **24 tỷ/năm**). Bộ phận Kỹ thuật báo cáo **"EBITDA tiết kiệm trung bình 36 tỷ/năm → ROI 30%/năm, hoàn vốn 3.3 năm — rất hấp dẫn!"**. Tuy nhiên CFO nghi ngờ báo cáo bỏ qua vốn lưu động (NWC), thuế 20% (sau lá chắn thuế khấu hao), và WACC **11%**. Hãy thẩm định tài chính và khuyến nghị.

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Đầu tư ban đầu (Năm 0)**: CapEx **-120 tỷ** + Tăng NWC vật tư/phụ tùng dự phòng **-15 tỷ** = **-135 tỷ** (NWC 15 tỷ thu hồi cuối Năm 5).
- **Lá chắn thuế khấu hao**: Khấu hao = `120 / 5 = 24 tỷ/năm`, thuế suất TNDN `20%` → **Depreciation Tax Shield = 4.8 tỷ/năm**.
- **Dòng tiền tự do gia tăng (Incremental FCF, tỷ VND)**:
  - EBITDA tiết kiệm thực tế (sau trừ chi phí bảo trì tăng từ Năm 4): `[34, 39, 39, 34, 34]` (trung bình đúng 36 tỷ/năm).
  - EBIT (`EBITDA − 24`): `[10, 15, 15, 10, 10]`.
  - NOPAT (`EBIT × 0.8`): `[8, 12, 12, 8, 8]`.
  - OCF (`NOPAT + 24` hay `EBITDA × 0.8 + 4.8`): `[32, 36, 36, 32, 32]`.
  - Cộng thu hồi NWC +15 tỷ năm 5 → **FCF (Y0 → Y5) = `[-135, 32, 36, 36, 32, 47]`**.
- **NPV tại WACC = 11%**:
  - `PV(32/1.11 + 36/1.2321 + 36/1.3676 + 32/1.5181 + 47/1.6851) = 28.83 + 29.22 + 26.32 + 21.08 + 27.89 = 133.34 tỷ`.
  - **NPV = 133.34 − 135.00 = -1.66 tỷ VND** (IRR ≈ 10.6% < WACC 11%).
- **Kiểm tra kịch bản bất lợi (Downside -20% sản lượng)**: EBITDA giảm 10 tỷ/năm (`[24, 29, 29, 24, 24]`), FCF = `[-135, 24, 28, 28, 24, 39]` → **NPV lao dốc xuống -31.23 tỷ VND**!
- **Ngưỡng giá đàm phán**: Nếu đàm phán giảm CapEx từ 120 tỷ xuống **100 tỷ** (`Dep = 20 tỷ`, FCF = `[-115, 31.2, 35.2, 35.2, 31.2, 46.2]`), **NPV đảo dương thành +15.39 tỷ VND**.

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Duyệt ngay theo báo cáo kỹ thuật 120 tỷ)**: Phá huỷ nhẹ giá trị ở kịch bản cơ sở (-1.66 tỷ NPV) và gánh rủi ro lỗ nặng (-31.23 tỷ NPV) nếu nhu cầu thấp hơn dự báo 20%.
2. **Phương án B (Từ chối ở mức giá 120 tỷ; Tái đàm phán / Triển khai phân kỳ — Chọn)**: Đàm phán hạ CapEx trọn gói xuống ≤ 105 tỷ (hoặc kèm cam kết bảo trì + hợp đồng thuê/trả chậm nhà cung cấp để hạ đầu tư Năm 0), hoặc nâng cấp bán tự động 65 tỷ ở khâu nút cổ chai chính thay vì thay toàn bộ dây chuyền.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu thẩm định bằng dòng tiền tự do gia tăng (Incremental FCF) sau thuế và chiết khấu theo WACC 11%, không dùng ROI kế toán trước thuế.
2. **Structure**: Khung `Initial Outlay (CapEx + NWC) → Operating Cash Flow = EBITDA×(1−T) + Dep×T → Terminal NWC recovery → NPV @ WACC & Downside Sensitivity`.
3. **Data**: Mở `ex1` (Thông số CapEx, NWC, thuế, WACC) và `ex2` (Dự báo EBITDA tiết kiệm & chi phí bảo trì 5 năm).
4. **Analysis**: Tính ra FCF `[-135, 32, 36, 36, 32, 47]`, giải thích vai trò lá chắn thuế khấu hao 4.8 tỷ/năm nhưng vẫn không đủ bù NWC 15 tỷ & chiết khấu 11% → **NPV = -1.66 tỷ**, downside -20% sản lượng → **-31.23 tỷ**.
5. **Synthesis**: Chỉ số ROI 30% & hoàn vốn 3.3 năm của bộ phận Kỹ thuật mắc 3 lỗi kinh điển (bỏ NWC, bỏ thuế, bỏ giá trị thời gian của tiền).
6. **Recommend**: Không phê duyệt ở giá 120 tỷ; đàm phán giảm CapEx ≤ 105 tỷ (mục tiêu 100 tỷ đạt NPV +15.4 tỷ) hoặc tách pha nâng cấp nút cổ chai.

## 5. Self-Critique của Interviewer
- Bẫy tài chính kinh điển: ứng viên thấy "lãi kế toán" hoặc quên cộng lại khấu hao / quên trừ NWC năm 0 dẫn tới định giá sai dấu NPV.
