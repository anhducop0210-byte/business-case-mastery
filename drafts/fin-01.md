# Draft FIN-01 — Thẩm định M&A Chuỗi Nhà thuốc MedCare (EV vs Equity Bridge)

- **Track:** Functional — Finance Case (`M&A & Định giá doanh nghiệp`) · Song ngữ VN / EN
- **Nguồn cảm hứng cấu trúc:** `case-mastery-2-ma.pdf` + `case-mastery-8-finance.pdf` (EV/EBITDA, Normalization, Net Debt bridge, Synergy Haircut)

## 1. Hand-worked Consultant Calculations
- **Bối cảnh:** VitaGroup (180 cửa hàng miền Nam) cân nhắc mua 100% cổ phần chuỗi nhà thuốc MedCare (45 cửa hàng miền Trung). Kỷ luật đầu tư của VitaGroup: không trả vượt **EV/EBITDA = 8,5x** trên EBITDA bền vững (đã tính synergy chắc chắn). Chủ sở hữu MedCare chào giá **Equity Value = 340 tỷ đồng**.
- **Bước chuẩn hóa EBITDA (Normalized EBITDA):**
  - EBITDA báo cáo năm gần nhất: **42 tỷ**.
  - Điều chỉnh (+): Chi phí cá nhân/thưởng một lần của chủ cũ không phát sinh sau M&A = **+3 tỷ**.
  - Điều chỉnh (−): 5 mặt bằng thuộc sở hữu gia đình chủ cũ đang cho thuê dưới giá thị trường `5 tỷ/năm`; sau M&A phải ký lại theo giá thị trường = **−5 tỷ**.
  - **Normalized EBITDA = `42 + 3 − 5 = 40 tỷ đồng`.**
- **Cầu nối Enterprise Value ↔ Equity Value (Bẫy M&A kinh điển):**
  - Bảng cân đối kế toán MedCare: Tổng nợ vay chịu lãi (Total Debt) = **100 tỷ**, Tiền mặt & tiền gửi (Cash) = **20 tỷ** → **Net Debt = `100 − 20 = 80 tỷ`**.
  - Với giá chào **Equity Value = 340 tỷ**, **Implied Enterprise Value (EV) = `340 + 80 = 420 tỷ`**.
  - **Bội số chào bán trước synergy = `420 / 40 = 10,5x`** (cao hơn hẳn trần 8,5x!).
- **Định giá trần (Walk-away Price) sau Synergy & Integration Cost:**
  - Bên bán hứa synergy mua hàng 10 tỷ/năm, nhưng thẩm định chuỗi cung ứng cho thấy độ trễ đồng bộ và chồng chéo SKU → **Recurring Synergy khả thi (sau haircut) = +4 tỷ/năm**.
  - **Post-synergy EBITDA = `40 + 4 = 44 tỷ`**.
  - Tại trần 8,5x: **Max Enterprise Value = `8,5 × 44 = 374 tỷ`**.
  - Trừ chi phí tích hợp hệ thống POS/ERP & đổi biển hiệu một lần (`14 tỷ`): **EV ròng tối đa trả cho bên bán = `374 − 14 = 360 tỷ`**.
  - Trừ Net Debt (`80 tỷ`): **Walk-away Equity Value = `360 − 80 = 280 tỷ đồng`!**
  - Chênh lệch giá chào (`340 tỷ`) vs giá trần (`280 tỷ`) = **đắt hơn 60 tỷ (+21,4%)**.

## 2. Two Competing Approaches
1. **Hướng A (So sánh trực tiếp Equity Price 340 tỷ với EBITDA báo cáo 42 tỷ → 8,1x < 8,5x và bấm nút Mua):** Sai lầm nghiêm trọng vì (i) nhầm **Equity Value** với **Enterprise Value** (quên cộng 80 tỷ Net Debt bên mua phải gánh), và (ii) tin vào EBITDA báo cáo chưa chuẩn hóa giá thuê mặt bằng thật.
2. **Hướng B (Định giá chuẩn theo Implied EV trên Normalized EBITDA + Walk-away Discipline — Khuyến nghị):** Từ chối mức 340 tỷ; phản đề xuất **265–280 tỷ Equity Value** (tương ứng EV ~345–360 tỷ) với 20% thanh toán trả chậm theo điều kiện giữ mặt bằng & đạt synergy năm 2. Nếu bên bán giữ giá >280 tỷ → rút lui, chuyển sang mở mới (greenfield) tại miền Trung.

## 3. Interviewer Self-Critique & Distractor Check
- **Số liệu nhất quán:** `42+3-5=40`; `100-20=80`; `340+80=420`; `420/40=10.5`; `40+4=44`; `8.5*44=374`; `374-14=360`; `360-80=280`. Khớp 100%.
- **Intent Reveal:** Kiểm tra khả năng vận dụng chuẩn mực cầu nối **EV = Equity Value + Net Debt**, tư duy chuẩn hóa dòng tiền hoạt động (Quality of Earnings) và kỷ luật walk-away trong đàm phán M&A.
