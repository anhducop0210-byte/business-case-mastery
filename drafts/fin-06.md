# FIN-06: TexVina — Giải phóng 150 tỷ tiền mặt từ Chu kỳ chuyển đổi tiền mặt (CCC)

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Dệt may Xuất khẩu (Working Capital Management).
- **Tình huống**: **TexVina** đạt doanh thu **1,825 tỷ/năm** (tức **5.0 tỷ/ngày**, quy ước 365 ngày) và Giá vốn hàng bán **1,460 tỷ/năm** (**4.0 tỷ/ngày**). Công ty đang thiếu tiền mặt mở rộng chuyền may mới nhưng lại có tới **540 tỷ** chôn trong Vốn lưu động ròng (NWC): Tồn kho = **360 tỷ**, Phải thu khách hàng = **300 tỷ**, Phải trả nhà cung cấp = **120 tỷ**. Bên cạnh đó, nhà cung cấp vải chính chào điều khoản **`2/10 net 45`** (giảm 2% nếu trả trong 10 ngày thay vì 45 ngày), và Kế toán trưởng nói: *"Nên cứ trả chậm tới ngày 45 cho DPO dài ra để giữ tiền!"*. Giám đốc Tài chính muốn giải phóng tối thiểu **150 tỷ tiền mặt** từ CCC và kiểm tra lời khuyên của Kế toán trưởng.

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **Hiện trạng Chu kỳ chuyển đổi tiền mặt (CCC)**:
  - `DIO = 360 / 4.0 = 90 ngày`.
  - `DSO = 300 / 5.0 = 60 ngày`.
  - `DPO = 120 / 4.0 = 30 ngày`.
  - **`CCC hiện tại = 90 + 60 - 30 = 120 ngày`** (`NWC = 360 + 300 - 120 = 540 tỷ`).
  - Giá trị 1 ngày: `1 ngày DIO hoặc DPO = 4.0 tỷ`; `1 ngày DSO = 5.0 tỷ`.
- **Kiểm tra bẫy chiết khấu thanh toán `2/10 net 45` (với lãi suất hạn mức vốn lưu động NH là 8.5%/năm)**:
  - Chi phí năm hóa (Annualized Cost) khi bỏ qua chiết khấu 2% để trì hoãn thêm 35 ngày (từ ngày 10 sang ngày 45):
    `(2 / 98) × (365 / 35) = 0.020408 × 10.4286 = 21.28% / năm`!
  - Nếu vay ngân hàng lãi suất **8.5%/năm** để trả sớm ngày 10 lấy chiết khấu 2%, công ty hưởng **chênh lệch lãi suất ròng +12.78%/năm**! Trả chậm ngày 45 trên nhà cung cấp có `2/10 net 45` là **sai lầm tài chính cực đắt (21.28% vs 8.5%)**.
- **Kế hoạch giải phóng >= 150 tỷ tiền mặt an toàn**:
  1. **Giảm tồn kho nguyên liệu/SKU chậm quay (DIO giảm 20 ngày: 90 -> 70 ngày)**: `20 × 4.0 tỷ = +80 tỷ`.
  2. **Đẩy nhanh thu hồi công nợ xuất khẩu & số hóa chứng từ L/C (DSO giảm 10 ngày: 60 -> 50 ngày)**: `10 × 5.0 tỷ = +50 tỷ`.
  3. **Đàm phán nới DPO từ 30 -> 45 ngày CHỈ VỚI các NCC không có chiết khấu sớm** (chiếm 50% lượng mua = 2.0 tỷ/ngày): `15 × 2.0 tỷ = +30 tỷ`; riêng NCC có `2/10 net 45` dùng hạn mức NH 8.5% để lấy chiết khấu 21.3%.
  - **Tổng tiền mặt giải phóng ròng = `80 + 50 + 30 = +160 tỷ VND`** (> mục tiêu 150 tỷ!) mà không mất biên lợi nhuận hay ép quan hệ nhà cung cấp chiến lược!

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Nghe Kế toán trưởng: kéo dài toàn bộ NCC sang ngày 45 kể cả NCC có `2/10 net 45`)**: Mất khoản chiết khấu tương đương chi phí vốn **21.3%/năm** trong khi vay ngân hàng chỉ **8.5%/năm**.
2. **Phương án B (Phẫu thuật 3 đòn bẩy CCC + Arbitrage lãi suất chiết khấu sớm — Chọn)**: Giảm 20 ngày DIO (+80 tỷ) + 10 ngày DSO (+50 tỷ) + nới DPO lên 45 ngày nhóm không chiết khấu (+30 tỷ) = **+160 tỷ tiền mặt**, đồng thời dùng hạn mức NH 8.5% để ăn chiết khấu 21.3%.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu giải phóng **>= 150 tỷ tiền mặt ròng bền vững** mà không làm sụt doanh thu (tránh thiếu vải sản xuất) hoặc làm hỏng quan hệ nhà cung cấp cốt lõi.
2. **Structure**: Khung `CCC = DIO + DSO - DPO` kết hợp quy đổi tiền/ngày (`4 tỷ/ngày COGS` vs `5 tỷ/ngày Revenue`) và công thức so sánh **chi phí bỏ chiết khấu thương mại vs chi phí vay ngân hàng**.
3. **Data**: Mở `ex1` (Doanh thu, COGS & số dư NWC hiện tại) và `ex2` (Chi tiết điều khoản NCC `2/10 net 45` & tiềm năng cắt DIO/DSO).
4. **Analysis**: Tính ra `DIO=90, DSO=60, DPO=30 -> CCC=120 ngày`; và chứng minh bỏ qua `2/10 net 45` tương đương chịu lãi **21.28%/năm** (cao gấp 2.5 lần lãi vay NH 8.5%).
5. **Synthesis**: Nguồn tiền lớn và an toàn nhất nằm ở **Tồn kho (4B/ngày) + Khoản phải thu (5B/ngày)**, còn với DPO phải tách đôi NCC có chiết khấu vs không chiết khấu.
6. **Recommend**: Triển khai tinh gọn SKU + chứng từ điện tử giảm 20 ngày DIO & 10 ngày DSO (+130 tỷ), nới DPO 15 ngày ở nhóm NCC không chiết khấu (+30 tỷ -> tổng +160 tỷ), và tận dụng tín dụng 8.5% để ăn chiết khấu `2/10 net 45`.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Cash Conversion Cycle (365/COGS vs 365/Rev)** và công thức **Trade Credit Annualized Cost `[d/(1-d)] × [365/(Net-Disc)]`**.
