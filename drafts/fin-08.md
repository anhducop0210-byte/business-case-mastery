# FIN-08: BistroHouse — Biên lợi nhuận gộp 62% nhưng EBITDA âm

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: F&B / Chuỗi Nhà hàng (Cost Restructuring & Operating Leverage).
- **Tình huống**: Chuỗi **BistroHouse** (10 nhà hàng vị trí đắc địa) có **biên lợi nhuận gộp tới 62%** (doanh thu trung bình **500 triệu/cơ sở/tháng**, giá vốn đồ ăn thức uống 38% = **190 triệu**). Thế nhưng toàn chuỗi đang lỗ EBITDA **-20 triệu/cơ sở/tháng** (tức lỗ **-2.4 tỷ/năm**). Nhà sáng lập bối rối: *"Biên gộp cao gấp đôi ngành sản xuất mà sao tháng nào cũng thiếu tiền?"*. Bạn giải thích và tái cấu trúc thế nào?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **P&L trung bình 1 cửa hàng / tháng (Đơn vị: Triệu VND)**:
  - **Doanh thu**: **500M** (100%).
  - **Giá vốn F&B (38%)**: -190M → **Lợi nhuận gộp = 310M (62%)**.
  - **Phí biến đổi khác (GrabFood/Thẻ/Bao bì = 7%)**: -35M → **Contribution Margin = 275M/tháng (CM% = 55.0%)**.
  - **Chi phí Cố định (Fixed Costs = 295M/tháng)**:
    1. Tiền thuê mặt bằng cố định: **135M** (chiếm **27% doanh thu** — vượt xa ngưỡng an toàn F&B 12–15%!).
    2. Lương nhân sự bếp & phục vụ cố định toàn thời gian: **110M** (22% doanh thu — dư thừa nhân sự sáng/chiều thứ 2–5).
    3. Điện nước, marketing & bảo trì cố định: **50M** (10%).
  - **Store EBITDA = `275 - 295 = -20M/tháng`** (`-200M/tháng` cho 10 cửa hàng = **-2.4 tỷ/năm**).
- **Điểm hòa vốn (Break-even Revenue)**:
  - `BEP hiện tại = 295M / 55.0% = 536.4 triệu/tháng` (vượt +7.3% so với doanh thu thực tế 500M!).
- **Kịch bản Tái cấu trúc Đòn bẩy Hoạt động (Fixed-to-Variable Lease + Lịch ca bán thời gian)**:
  - Đàm phán chủ nhà đổi thuê cố định **135M** thành: **Thuê nền cố định 65M + 10% chia sẻ doanh thu** (tổng tiền thuê ở 500M DT = 115M, giảm 20M và biến phần dư thành biến phí!).
  - Tối ưu ca làm việc part-time sáng ngày thường giúp giảm lương cố định từ **110M xuống 90M (-20M)**.
  - **Kết cấu mới tại 500M doanh thu**:
    - CM% mới = `55% - 10% (chia sẻ DT) = 45.0%` (`= 225M/tháng`).
    - Định phí cố định mới = `65 + 90 + 50 = 205M/tháng` (giảm 90M/tháng!).
    - **Store EBITDA mới = `225 - 205 = +20M/cơ sở/tháng`** (+2.4 tỷ/năm cho toàn chuỗi — xoay chuyển **+4.8 tỷ/năm**!).
    - **BEP mới = `205 / 45.0% = 455.6 triệu/tháng`** (hạ **80.8 triệu/tháng**, tạo biên an toàn 9% dưới doanh thu hiện tại!).

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Ép giá nguyên liệu nấu ăn giảm từ 38% xuống 33%)**: Chỉ tiết kiệm được +25M/tháng nhưng phá vỡ chất lượng món ăn (làm doanh thu tụt dưới 450M thì lại càng lỗ nặng hơn!).
2. **Phương án B (Chuyển Định phí sang Biến phí + Tinh gọn lịch ca — Chọn)**: Hạ điểm hòa vốn từ **536.4M xuống 455.6M/tháng** bằng hợp đồng thuê chia sẻ doanh thu (`65M + 10%`) & cắt dư thừa nhân sự ngày thường (-20M), đảo chiều EBITDA từ **-20M lên +20M/cơ sở/tháng** mà không giảm chất lượng đồ ăn.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận chuỗi ưu tiên sửa cấu trúc chi phí để **đạt hòa vốn/có lãi bền vững trong 3–6 tháng** mà không hạ chất lượng món ăn cốt lõi.
2. **Structure**: Khung Đòn bẩy hoạt động (Operating Leverage): `CM = Doanh thu × CM%` đối đầu `Định phí (Mặt bằng + Nhân sự full-time + Tiện ích)`, từ đó tính **Điểm hòa vốn (BEP = Fixed / CM%)**.
3. **Data**: Mở `ex1` (Cơ cấu P&L 1 nhà hàng 500M/tháng) và `ex2` (So sánh mô hình thuê chia sẻ doanh thu & tối ưu ca).
4. **Analysis**: Tính ra `CM% = 55%` (275M) nhỏ hơn Định phí 295M (do tiền thuê chiếm tới 27% doanh thu = 135M + lương full-time 110M) → `BEP = 536.4M > 500M` nên lỗ -20M/tháng. Chuyển sang thuê `65M + 10% DT` + lịch ca tiết kiệm 20M giúp hạ BEP còn **455.6M** và tạo **+20M EBITDA/cơ sở/tháng**.
5. **Synthesis**: Biên gộp cao (62%) chỉ là "điều kiện cần"; nghẹt thở vì tiền thuê cố định 27% doanh thu + nhân sự full-time tạo đòn bẩy hoạt động quá cứng khiến chuỗi lỗ dưới ngưỡng 536.4M.
6. **Recommend**: Đàm phán chuyển thuê sang `65M + 10% revenue share` (những chủ nhà từ chối ở 2–3 mặt bằng lỗ sâu nhất thì trả mặt bằng), chuyển nhân sự sáng thứ 2–5 sang part-time, và tung combo trưa văn phòng đẩy doanh thu vượt 520M/tháng.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Operating Leverage, Break-even Analysis (`Fixed / CM%`)**, và **Fixed-to-Variable Cost Restructuring** — cực kỳ thực chiến cho các case F&B / Retail tại Việt Nam.
