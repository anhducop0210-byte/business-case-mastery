# GEN-06: VinaConnect — Triển khai 5G tại 5 đô thị lớn: ARPU vs CapEx & Churn Defense

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Viễn thông (Telecom Strategy).
- **Tình huống**: Đối thủ vừa bật thương mại hóa 5G. **VinaConnect** đang có **2.0 triệu thuê bao trả sau** tại 5 đô thị lớn (ARPU bình quân 200k/tháng). Khối Kỹ thuật trình kế hoạch phủ sóng 5G đồng loạt toàn bộ 5 đô thị với tổng **CapEx 2,800 tỷ VND** và **OpEx/tần số tăng thêm 280 tỷ/năm**. Tuy nhiên ước tính doanh thu ARPU nâng cấp trực tiếp chỉ đạt **+160 tỷ/năm** → Phó TGĐ Tài chính đòi bác bỏ vì "không bao giờ hoàn vốn!". Bạn phân tích và đề xuất thế nào?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic)
- **Phương án 1 — Phủ kín toàn bộ 5 đô thị (Blanket 5G)**:
  - CapEx Năm 0 = **2,800 tỷ**; Incremental OpEx & Điện năng = **280 tỷ/năm**.
  - Giá trị gia tăng hằng năm: (1) Nâng cấp gói 5G trả sau = **+160 tỷ/năm**; (2) Giá trị giữ chân khách hàng tránh rời mạng (Churn Defense: ngăn mất 50k thuê bao ARPU cao mỗi năm) = **+140 tỷ/năm** → Tổng EBITDA trước OpEx = **300 tỷ/năm**.
  - **EBITDA ròng = 300 - 280 = +20 tỷ/năm** → Với CapEx 2,800 tỷ thì gần như **không thể hoàn vốn**!
- **Phương án 2 — Phủ trọng điểm (Targeted CBD + 20 KCN + chia sẻ phổ tần DSS)**:
  - Chỉ phủ trạm 5G thực tại các khu trung tâm thương mại/văn phòng (CBD) mật độ cao và 20 Khu công nghiệp trọng điểm; vùng còn lại dùng Dynamic Spectrum Sharing (DSS) chia sẻ hạ tầng 4G hiện hữu.
  - CapEx giảm 68% xuống **900 tỷ**; Incremental OpEx giảm xuống **90 tỷ/năm**.
  - Giữ được 90% Churn Defense (**+125 tỷ/năm**) + 85% ARPU nâng cấp (**+135 tỷ/năm**) + mở khóa mảng **B2B Private 5G cho Nhà máy Thông minh** (**+100 tỷ/năm**) → Tổng đóng góp = **360 tỷ/năm**.
  - **EBITDA ròng = 360 - 90 = +270 tỷ/năm** → Thời gian hoàn vốn giản đơn = `900 / 270 = 3.33 năm`!

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Bác bỏ 5G hoàn toàn theo ý Tài chính)**: Mất lợi thế công nghệ và mất dần nhóm thuê bao trả sau ARPU cao vào tay đối thủ (+140 tỷ/năm giá trị churn lũy kế).
2. **Phương án B (Blanket 5-Metro)**: Lãng phí 2,800 tỷ CapEx vào vùng dân cư mật độ thấp vốn chỉ cần 4G+ (EBITDA ròng chỉ +20 tỷ/năm).
3. **Phương án C (Targeted CBD + 20 KCN + B2B Smart Factory + DSS — Chọn)**: Cắt 68% CapEx xuống 900 tỷ, bảo vệ thuê bao lõi và bổ sung +100 tỷ/năm từ B2B Private 5G → hoàn vốn **3.3 năm**.

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận mục tiêu đánh giá dự án theo **lợi ích ròng 5 năm (gồm cả doanh thu giữ chân khách hàng & cơ hội B2B)**, không chỉ tính riêng tiền bán gói cước 5G B2C.
2. **Structure**: Khung `Giá trị tổng = Direct ARPU Uplift + Defensive Churn Value + B2B Use Cases` đối chiếu với `CapEx + Incremental OpEx (điện & thuê trạm)` theo từng kịch bản phủ sóng.
3. **Data**: Mở `ex1` (So sánh P&L & CapEx giữa Phủ rộng Blanket vs Phủ trọng điểm Targeted) và `ex2` (Phân tích Churn Defense & B2B KCN).
4. **Analysis**: Chứng minh dù cộng cả Churn Defense (+140 tỷ), Blanket 2,800 tỷ vẫn chỉ lãi ròng +20 tỷ/năm (thất bại CapEx). Trong khi Targeted 900 tỷ cắt mạnh điện/trạm và thêm B2B KCN (+100 tỷ) tạo **+270 tỷ EBITDA/năm → hoàn vốn 3.3 năm**.
5. **Synthesis**: Sai lầm nằm ở cách triển khai "dàn trải 100%" (Blanket) chứ không phải ở công nghệ 5G; giá trị thật nằm ở mật độ cao + B2B KCN + phòng thủ churn.
6. **Recommend**: Phê duyệt gói **Targeted 900 tỷ** tập trung CBD & 20 KCN kèm gói B2B Private 5G & dùng DSS giữ chi phí ở vùng rìa.

## 5. Self-Critique của Interviewer
- Kỹ năng: Nhận diện **Defensive Value (Avoided Churn)** & chuyển dịch từ mô hình B2C dàn trải sang B2B/Cluster CapEx discipline (case McKinsey/BCG Telecom kinh điển).
