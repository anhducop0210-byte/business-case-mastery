# Draft FIN-02 — VinaVolt: Lãi tăng 25% nhưng cạn tiền mặt (3-Statement & CCC Analysis)

- **Track:** Functional — Finance Case (`Phân tích Báo cáo Tài chính & Cash Flow`) · Song ngữ VN / EN
- **Nguồn cảm hứng cấu trúc:** Phân tích tương quan P&L – Balance Sheet – Cash Flow Statement thực tế doanh nghiệp phân phối B2B Việt Nam

## 1. Hand-worked Consultant Calculations
- **Bối cảnh:** VinaVolt (phân phối thiết bị điện công nghiệp B2B) vừa kết thúc năm tài chính tăng trưởng mạnh: Doanh thu `800 → 1.000 tỷ (+25%)`, Lợi nhuận sau thuế (Net Income) `40 → 50 tỷ (+25%)`. Tuy nhiên, tiền mặt tụt xuống mức báo động, phải vay nóng ngân hàng lãi suất 14%/năm để trả lương và thanh toán nhà cung cấp.
- **Số liệu P&L & Bảng cân đối kế toán (quy ước 360 ngày/năm để tính nhanh):**
  - Năm trước: Revenue = `800 tỷ`, COGS = `540 tỷ`, AR = `120 tỷ`, Inventory = `150 tỷ`, AP = `90 tỷ`.
  - Năm nay: Revenue = `1.000 tỷ`, COGS = `720 tỷ`, Net Income = `50 tỷ`, Khấu hao (Depreciation) = `15 tỷ`, AR = `240 tỷ`, Inventory = `230 tỷ`, AP = `110 tỷ`, CapEx = `25 tỷ`.
- **Bước 1 — Dòng tiền từ hoạt động kinh doanh (Operating Cash Flow):**
  - `ΔAR = 240 − 120 = +120 tỷ` (tiền bị kẹt tại khách hàng: `-120 tỷ`)
  - `ΔInventory = 230 − 150 = +80 tỷ` (tiền bị chôn vào tồn kho: `-80 tỷ`)
  - `ΔAP = 110 − 90 = +20 tỷ` (chiếm dụng thêm từ nhà cung cấp: `+20 tỷ`)
  - **Thay đổi Vốn lưu động ròng (`ΔNWC`) = `120 + 80 − 20 = +180 tỷ` (hút tiền `-180 tỷ`).**
  - **OCF = `Net Income (50) + Depreciation (15) − ΔNWC (180)` = `−115 tỷ đồng`!**
  - **Free Cash Flow (FCF) = `OCF (−115) − CapEx (25)` = `−140 tỷ đồng`!**
- **Bước 2 — Chu kỳ chuyển hóa tiền mặt (Cash Conversion Cycle — 360 ngày):**
  - *Năm trước:*
    - `DSO = (120 / 800) × 360 = 54 ngày`
    - `DIO = (150 / 540) × 360 = 100 ngày`
    - `DPO = (90 / 540) × 360 = 60 ngày`
    - **`CCC cũ = 54 + 100 − 60 = 94 ngày`.**
  - *Năm nay:*
    - `DSO = (240 / 1.000) × 360 = 86,4 ngày` (**+32,4 ngày**)
    - `DIO = (230 / 720) × 360 = 115 ngày` (**+15 ngày**)
    - `DPO = (110 / 720) × 360 = 55 ngày` (**−5 ngày**)
    - **`CCC mới = 86,4 + 115 − 55 = 146,4 ngày` (tăng +52,4 ngày!).**
- **Bước 3 — Lượng tiền mặt giải phóng nếu khôi phục kỷ luật Vốn lưu động cũ (DSO 54 ngày, DIO 100 ngày):**
  - AR mục tiêu = `(54 / 360) × 1.000 = 150 tỷ` → giải phóng `240 − 150 = 90 tỷ`.
  - Inventory mục tiêu = `(100 / 360) × 720 = 200 tỷ` → giải phóng `230 − 200 = 30 tỷ`.
  - **Tổng tiền mặt giải phóng ngay từ AR & tồn kho = `90 + 30 = 120 tỷ`** (chưa kể đàm phán kéo DPO từ 55 về 60 ngày mở khóa thêm `10 tỷ` → tổng `130 tỷ`!).

## 2. Two Competing Approaches
1. **Hướng A (Cắt giảm chi phí vận hành hoặc xin vay thêm nợ dài hạn để "bơm vốn tăng trưởng"):** Chỉ chữa ngọn; vay thêm nợ khi vòng quay tiền bị kéo giãn từ 94 lên 146,4 ngày sẽ biến tăng trưởng doanh thu thành cỗ máy đốt tiền càng mạnh.
2. **Hướng B (Thắt chặt chính sách công nợ DSO, thanh lý tồn kho chậm luân chuyển và tách KPI Sales gắn với tiền thu về — Khuyến nghị):** Giải phóng ngay ~120 tỷ tiền mặt kẹt trong AR và Inventory bằng cách bỏ cơ chế thưởng Sales theo doanh thu ghi nhận (chuyển sang thưởng theo tiền thực thu), chiết khấu thanh toán sớm có chọn lọc cho nhóm nợ quá hạn, và đẩy hàng tồn kho >90 ngày.

## 3. Interviewer Self-Critique & Distractor Check
- **Số liệu nhất quán:** `ΔNWC = +120+80-20 = +180`; `OCF = 50+15-180 = -115`; `DSO = 86.4`, `DIO = 115`, `DPO = 55`, `CCC = 146.4`; `AR target = 150` (`-90`), `Inv target = 200` (`-30`), total `120 tỷ`. Kiểm tra tuyệt đối chính xác.
- **Intent Reveal:** Kiểm tra khả năng đọc **mối liên kết 3 báo cáo tài chính** — bóc trần kiểu "tăng trưởng giả tạo nhờ nới công nợ" (Profitable on paper, bankrupt in cash).
