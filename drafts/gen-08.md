# GEN-08: PackPro — Thua thầu bao bì B2B liên tiếp vì giá cao hơn đối thủ 8%

## 1. Bối cảnh & Câu hỏi cốt lõi
- **Ngành**: Sản xuất Bao bì Công nghiệp B2B (Manufacturing Operations).
- **Tình huống**: **PackPro** là nhà sản xuất bao bì nhựa/carton cho khối FMCG. Giá chào thầu hiện tại là **30.0 triệu VND/tấn** (biên lợi nhuận trước thuế chỉ **6.7% = 2.0 triệu/tấn**). Tuy nhiên trong 6 tháng qua, công ty thua 4/5 gói thầu lớn vào tay đối thủ mới chào giá **27.6 triệu VND/tấn (rẻ hơn 8.0%)**. Ban Giám đốc nghi đối thủ đang "bán lỗ phá giá để giành thị phần". Thực hư thế nào và PackPro nên phản ứng ra sao?

## 2. Số liệu đã kiểm chứng (Verified Arithmetic via Python)
- **So sánh Cấu trúc Giá thành trên 1 tấn thành phẩm giao khách (Triệu VND/tấn)**:
  | Thành phần chi phí / Giá trị | PackPro (10,000 tấn/năm · OEE 60%) | Đối thủ (13,333 tấn/năm · OEE 80%) | Chênh lệch (Gap) |
  |---|---|---|---|
  | Nguyên liệu lý thuyết (Nhựa/Giấy) | 14.0M | 14.0M | 0.0M (mua cùng giá) |
  | **Phế phẩm & Hao hụt cài máy (Scrap)** | **1.5M** (tỷ lệ 9.7%) | **0.5M** (tỷ lệ 3.4%) | **+1.0M/tấn** |
  | **Khấu hao & Định phí nhà máy (60 tỷ/năm)** | **6.0M** (`60B / 10k`) | **4.5M** (`60B / 13.3k`) | **+1.5M/tấn** |
  | Điện năng & Nhân công trực tiếp | 4.5M | 3.8M | +0.7M/tấn |
  | Vận chuyển & SG&A | 2.0M | 1.8M | +0.2M/tấn |
  | **Tổng Giá thành sản xuất & giao hàng** | **28.0M/tấn** | **24.6M/tấn** | **+3.4M/tấn** |
  | Giá chào thầu & Biên lợi nhuận | Chào 30.0M -> Lãi **2.0M (6.7%)** | Chào 27.6M -> Vẫn lãi **3.0M (10.9%)!** | Thu hẹp hoàn toàn nhờ OEE & Scrap |

- **Nguyên nhân gốc trong nhà máy PackPro**: PackPro nhận quá nhiều đơn hàng lô cực nhỏ (làm thời gian chuyển đổi khuôn — *changeover downtime* chiếm 22% ca chạy máy), kéo OEE tụt xuống 60% và làm tăng phế phẩm khởi động máy lên 9.7%.

## 3. So sánh hướng giải quyết (>= 2 phương án)
1. **Phương án A (Ép giá xuống 27.5M ngay lập tức để thắng thầu)**: Ở giá thành 28.0M/tấn, mỗi tấn bán ra lỗ -0.5M; thắng thầu đồng nghĩa đốt tiền!
2. **Phương án B (Tối ưu OEE & Giảm Scrap để hạ giá thành trước — Chọn)**:
   - Áp dụng **MOQ (Sản lượng đặt tối thiểu)** & phụ phí chuyển đổi khuôn cho đơn lô nhỏ dưới chuẩn; dồn đơn hàng theo cụm màu/size cùng họ khuôn (SMED giảm thời gian đổi khuôn 50%).
   - Nâng **OEE từ 60% lên 78–80%** (tăng sản lượng hữu ích lên ~13,000 tấn giảm định phí từ 6.0M -> 4.6M) và hạ **Scrap từ 9.7% xuống <= 4.0%** (-0.9M/tấn) + tiết kiệm điện (-0.6M/tấn) → Tổng giá thành hạ **-2.9M/tấn xuống ~25.1M/tấn**. Khi đó PackPro dư sức chào thầu **27.4M/tấn** (rẻ hơn cả đối thủ 27.6M) mà vẫn giữ biên lợi nhuận **~8.4% (2.3M/tấn)**!

## 4. Lộ trình 6 bước Walkthrough
1. **Clarify**: Xác nhận liệu 2 bên có cùng tiêu chuẩn chất lượng ISO/chất liệu đầu vào không, và mục tiêu là giữ biên lợi nhuận dương khi cạnh tranh giá 27.6M hay chỉ đánh ngắn hạn.
2. **Structure**: Bóc tách chuỗi giá thành trên 1 tấn thành phẩm (`Nguyên liệu lý thuyết -> Hao hụt/Scrap -> Định phí hấp thụ theo OEE -> Năng lượng & Nhân công -> Logistics`) và đối chiếu với đối thủ.
3. **Data**: Mở `ex1` (Bảng bóc tách giá thành PackPro vs Đối thủ) và `ex2` (Phân tích nguyên nhân OEE thấp 60% & tỷ lệ đơn hàng lô nhỏ).
4. **Analysis**: Chứng minh đối thủ **không hề bán lỗ**: giá thành họ chỉ 24.6M/tấn nên chào 27.6M vẫn lãi 3.0M (10.9%). PackPro đắt hơn 3.4M/tấn chủ yếu vì định phí hấp thụ kém ở OEE 60% (+1.5M), phế phẩm 9.7% (+1.0M) và điện/nhân công (+0.7M).
5. **Synthesis**: Bài toán thua thầu giá 8% thực chất là bài toán **hiệu suất dây chuyền (OEE) & phân mảnh lô sản xuất**, không phải chiến tranh phá giá từ đối thủ.
6. **Recommend**: Không giảm giá khi cost chưa giảm; chạy chương trình SMED + đặt MOQ đơn nhỏ nâng OEE lên 78–80% & kéo scrap <=4% trong 4 tháng để hạ giá thành về ~25.1M, qua đó đủ sức đấu thầu giá 27.4M có lãi.

## 5. Self-Critique của Interviewer
- Kỹ năng: **Cost-per-Ton Decomposition**, **OEE Fixed-Cost Absorption Math** và bác bỏ giả định "đối thủ bán lỗ".
