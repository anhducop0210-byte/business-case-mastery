# Research Notes — Case Interview & Finance Case Architecture (Phase C1)

> Tài liệu nghiên cứu nội bộ (không public link trên giao diện học) nhằm phân tích **cấu trúc, nhịp dẫn đề, cơ chế mở khóa dữ liệu, cách lộ ý đồ ra đề (`intentReveal`) và chuẩn bảo mật nhập liệu** trước khi tự biên soạn hoàn toàn bộ case gốc cho **Module 7: Case Interview Thực Chiến**.

---

## 1. McKinsey Official Practice Cases (Interviewer-Led Format)

Nguồn khảo sát chính thức:
- `https://www.mckinsey.com/careers/interviewing/electrolight` (*Electro-Light / SuperSoda*)
- Các case chính thức cùng series trên `mckinsey.com/careers/interviewing`: *Talbot Trucks*, *GlobaPharm*, *Diconsa*, *Beautify*.

### Cấu trúc điển hình học được
1. **Prompt mở đầu chặt chẽ:** Giới thiệu rõ khách hàng, vị thế chuỗi giá trị (ví dụ SuperSoda tự chủ từ sản xuất tinh chất đến đóng chai và phân phối bán lẻ) và câu hỏi quyết định cụ thể (có nên tung sản phẩm mới, thâu tóm startup công nghệ sinh học, hay mở rộng dịch vụ tài chính nông thôn).
2. **Dẫn dắt tuyến tính theo từng chặng (Interviewer-Led):**
   - *Chặng 1 — Structuring:* Không liệt kê lý thuyết chung chung mà chấm điểm cách ứng viên gắn framework vào đặc thù mô hình kinh doanh (ví dụ: có năng lực chuỗi cung ứng sẵn → giảm rủi ro vận hành nhưng phải kiểm tra rủi ro **cannibalization** lên dòng đồ uống hiện tại).
   - *Chặng 2 — Market / Consumer / Competitive Exhibits:* Tung bảng biểu hoặc biểu đồ lần lượt, buộc ứng viên đọc ra *tín hiệu chính* thay vì đọc lại từng con số.
   - *Chặng 3 — Quantitative Math Drill:* Luôn gắn bài toán định lượng có ý nghĩa ra quyết định: tính điểm hòa vốn (break-even), mục tiêu thị phần cần đạt (implied market share), Total Cost of Ownership (TCO so sánh xe điện vs diesel trong *Talbot Trucks*), hoặc thời gian hoàn vốn (payback khi chuyển đổi đội ngũ bán hàng tại cửa hàng sang tư vấn online trong *Beautify*).
   - *Chặng 4 — Brainstorming có cấu trúc:* Yêu cầu nêu các rủi ro, rào cản thương hiệu hoặc ý tưởng triển khai chia theo nhóm rõ ràng (MECE).
   - *Chặng 5 — Synthesis:* Kết luận đi thẳng vào khuyến nghị ("Go / No-Go + điều kiện"), 2–3 con số trụ cột, rủi ro lớn nhất và bước tiếp theo.

### Ý đồ ra đề (Why interviewers ask this)
- Bẫy phổ biến nhất ở dạng *Electro-Light* là ứng viên **chỉ tính doanh thu/lợi nhuận sản phẩm mới** mà quên trừ phần lợi nhuận bị mất do tự ăn mòn doanh số sản phẩm cũ (cannibalization), hoặc chọn thị phần mục tiêu phi thực tế so với quy mô thị trường.

---

## 2. Bain Official Case Library (Candidate-Led Format)

Nguồn khảo sát chính thức:
- `https://www.bain.com/careers/interview-prep/case-library/coffee-case-study` (*Coffee Shop Co.*)
- `https://www.bain.com/careers/roles/consulting/interviewing/` (*FashionCo.*)

### Cấu trúc điển hình học được
1. **Ngữ cảnh thực tế, câu hỏi mở:** Khách hàng có nguồn vốn giới hạn (ví dụ vốn tự có $50,000, hợp đồng thuê mặt bằng cố định 3 năm, chưa có kinh nghiệm vận hành F&B) và hỏi "Có nên mở quán cà phê không?".
2. **Ứng viên tự dẫn hướng điều tra (Hypothesis-Driven):**
   - Phải biết đặt giả thuyết ban đầu và tách rõ 4 trụ cột: sức hấp dẫn thị trường, cạnh tranh tại điểm bán, kinh tế đơn vị (unit economics + break-even), và năng lực/rủi ro vận hành.
3. **Market Sizing gắn với ràng buộc vật lý (Capacity Constraint):**
   - Không chỉ ước lượng nhu cầu thị trường chung (top-down), mà phải đối chiếu với số ly bán tối đa trong giờ cao điểm, chi phí thuê cố định hàng tháng và biên lợi nhuận gộp từng ly để tính sản lượng hòa vốn mỗi ngày.
4. **Cơ chế phân rã Mix (*FashionCo.*):**
   - Doanh thu đi ngang hoặc giảm không nhất thiết do giá giảm trên từng sản phẩm — thường đến từ sự dịch chuyển cơ cấu sản phẩm (product mix) hoặc kênh bán (channel mix) từ nhóm biên cao sang nhóm biên thấp.
5. **Khuyến nghị dạng điều kiện ("If / Then"):**
   - Thay vì trả lời "Có" hoặc "Không" tuyệt đối, câu trả lời chuẩn Bain đưa ra điều kiện cụ thể phải đạt (lưu lượng khách tối thiểu/ngày, giải pháp bù lỗ hổng kinh nghiệm quản lý, điểm khác biệt rõ so với chuỗi lớn).

---

## 3. BCG Online Case / "Casey" Chatbot Mechanics

Nguồn tổng hợp cơ chế: *Road to Offer*, *Hacking the Case Interview*, *Management Consulted*.

### Cơ chế tương tác áp dụng trực tiếp vào Module 7
1. **Giao diện chia đôi (Split-Screen):** Cột trái là tình huống/câu hỏi và lựa chọn từng bước; cột phải giữ hồ sơ đề bài cùng các Exhibit (bảng, biểu đồ) đã được mở khóa để đối chiếu xuyên suốt.
2. **Khóa tuyến tính (No-Backtrack Lock):** Khi đã chốt câu trả lời của một bước thì không thể quay lại sửa — mô phỏng áp lực ra quyết định trong phòng thi thật.
3. **Cơ chế mở khóa dữ liệu ("Data Request / Unlock"):**
   - Ở bước dữ liệu/cấu trúc, ứng viên phải chọn *cần xin thêm bảng số liệu nào* giữa nhiều lựa chọn hợp lý.
   - Chọn đúng nhánh → mở khóa Exhibit giá trị nhất và cộng điểm.
   - Chọn nhầm nhánh → mất điểm ở bước đó và bỏ lỡ Exhibit phụ (nhưng bước tính toán phía sau vẫn cung cấp dữ liệu nền tối thiểu để bài thi không bị kẹt chết hoàn toàn — giống nguyên tắc fail-safe trong đánh giá năng lực).
4. **Nhiễu dữ liệu có chủ đích (Distractor Noise):** Các bảng số liệu thật luôn chứa 1–2 dòng/cột gây nhiễu (ví dụ chi phí chìm / sunk cost, hoặc số liệu trung bình cộng gộp sai bản chất) để lọc ứng viên đọc lướt.

---

## 4. Tài liệu gốc trong repo (`docs/`) — Chuẩn mực Finance & Case Việt Nam

Đã đọc trực tiếp các tài liệu gốc hợp pháp trong thư mục `docs/` của chủ repo:

### 4.1. `uvtn-bigcase-2025-de.pdf`, `team1`, `team2` (BCG × Ứng viên Tài Năng 2025 — *Bamboo Energy Vietnam Entry*)
- **Đặc trưng thiết kế đề Việt Nam cấp độ cao:**
  - *Tín hiệu ẩn trong BCTC:* Doanh thu đi ngang (~33 tỷ USD) nhưng lợi nhuận ròng đảo chiều từ +122 triệu USD sang lỗ (387) triệu USD do biên lọc dầu thu hẹp và tồn kho giảm giá.
  - *Bối cảnh pháp lý đặc thù VN:* Giá bán lẻ xăng dầu bị trần điều hành (Nghị định 09/2018 và cơ chế điều chỉnh chu kỳ), biên lợi nhuận bán lẻ nhiên liệu truyền thống cực mỏng (~1,6–2,5%), trong khi mảng phi nhiên liệu (F&B/tiện ích tại trạm dừng như mô hình PTTOR) đạt biên EBITDA tới ~25%.
  - *Đánh đổi chiến lược tài chính:* Hai team xuất sắc chọn 2 cách giải khác nhau đều hợp lý nhưng khác khẩu vị rủi ro:
    - Team 1: Liên doanh với doanh nghiệp nhà nước lớn (PVOil) để vượt rào giấy phép + dùng nợ vay JPY lãi suất thấp từ công ty mẹ (chấp nhận rủi ro tỷ giá nếu không phòng ngừa).
    - Team 2: Liên doanh với doanh nghiệp cổ phần hóa tầm trung (Thalexim) để giữ quyền chi phối 51% + vay 50% nợ VND trong nước để khớp dòng tiền VND và triệt tiêu rủi ro tỷ giá, đặt mục tiêu hòa vốn năm thứ 3.

### 4.2. `case-mastery-8-finance.pdf` (*Tomorrow Marketers — Finance Case*)
Hai khung chuẩn cho Finance Case tại Việt Nam:
1. **Pricing & 3-Year New Product Brand P&L:**
   - `Net Turnover (NTO) = Price × Volume − Trade Term`.
   - Phân tích giá theo **API (Average Price Index = Giá SP / Giá TB ngành × 100)** kết hợp **Target Gross Margin (40–60% ở FMCG)**.
   - Bóc tách COGS (Raw material + Packaging + Conversion cost, điều chỉnh theo lạm phát từng năm) và khấu hao tài sản cố định (`Machinery 10 năm`, `Tools/Others 4 năm`).
   - **Channel-weighted Sales Budget:** Trọng số doanh thu từng kênh (GT / MT / E-com) × % ngân sách kênh + ngân sách tung hàng năm đầu.
   - **A&P front-loading:** Năm 1 chi mạnh media/activation/sampling kéo % Marketing/TO lên rất cao rồi giảm dần về ổn định ở năm 3–5.
   - Tính đầy đủ xuống `Operating Profit before tax`, `CIT (thuế TNDN 20%)` và `Net Operating Profit (NOP)`, `ROS`, `ROI`.
2. **Financial Investment / Build vs. M&A:**
   - Công thức chuẩn: `Annual Profit = Revenue × (1 − Opex%) + Revenue × Synergy%`, `Payback Period = Initial Investment / Annual Profit`, `Investment Value (Perpetuity) = Annual Profit / Discount Rate`, `ROIC = (Investment Value / Initial Investment) − 1`.
   - Phân biệt **Value Creator (`ROIC > 0`, hay `Investment Value > Initial Investment`)** với **Value Destroyer**.

### 4.3. `case-mastery-2-ma.pdf` & `case-mastery-3-profitability.pdf`
- **Clarify theo số tuyệt đối (Absolute Gain):** Mục tiêu "tăng trưởng 10%" phải hỏi rõ quy đổi ra số tiền cụ thể và khung thời gian / ràng buộc vốn.
- **Bẫy Product Mix:** Không bao giờ lấy giá bán trung bình giản đơn cho doanh nghiệp đa dòng sản phẩm; phải tách doanh thu = $\sum (\text{Volume}_i \times \text{Price}_i)$.
- **Phân biệt Price vs. Cost:** Giá giảm tác động thẳng vào Top-line; Cost giảm tác động Bottom-line nhưng giảm giá để đẩy sản lượng có thể khiến tổng lợi nhuận giảm nếu biên đóng góp âm.
- **Opportunity Cost & Synergy Check:** Luôn tính chi phí cơ hội của phương án thay thế và kiểm tra tính thực tế của synergy (có tốn thêm CapEx/thời gian tích hợp không).

---

## 5. OWASP Security Checklist cho Đồng bộ Tên + SĐT (Phase C4)

Tham chiếu trực tiếp từ `OWASP/CheatSheetSeries`:
- `Authentication_Cheat_Sheet.md` (*User IDs*, *Usernames*, *Authentication and Error Messages*, *Automated Attacks*)
- `Input_Validation_Cheat_Sheet.md` (*Allowlist vs Denylist*, *Parse Safely, Then Validate*, *Validating Free-form Unicode Text*, *Regular Expressions*, *Common Pitfalls*)

Các nguyên tắc áp dụng cho tính năng đồng bộ nhẹ (không mật khẩu, không OTP):
1. **Không dùng SĐT thô làm Document ID hay lưu trực tiếp:** Chuẩn hóa Unicode NFC cho tên và chuẩn hóa định dạng SĐT Việt Nam (`0xxxxxxxxx`, 9–11 chữ số) theo allowlist regex chặt, sau đó băm **SHA-256** (`bcm_phone_v1|<normalized_name>|<normalized_phone>`) để tạo `profileKey` gồm 64 ký tự hex không đoán trước được.
2. **Không cho phép liệt kê toàn bộ danh sách (Anti-Enumeration):** Trong `firestore.rules`, đặt `allow list: if false; allow delete: if false;` trên collection `phone_profiles/{profileKey}` để chặn việc query quét hàng loạt hồ sơ.
3. **Validate dữ liệu ngay tại Firestore Rules (không chỉ ở client):** Giới hạn đúng danh sách field cho phép (`hasOnly`), kiểm tra kiểu dữ liệu và giới hạn độ dài `displayName` (1–80 ký tự), kiểm tra định dạng hex 64 ký tự của `profileKey`.
4. **Thông báo lỗi trung tính & cảnh báo minh bạch:** Khi nhập sai định dạng, báo lỗi chung không rò rỉ thông tin profile khác; đồng thời hiển thị rõ dòng cảnh báo trên giao diện rằng đây **không phải đăng nhập bảo mật**, chỉ dùng để đồng bộ tiến độ cá nhân và không dùng SĐT của người khác.
5. **Output Encoding:** Mọi tên hiển thị và nội dung từ dữ liệu đều đi qua `esc()` trước khi render HTML để chống XSS.

---

## 6. Blueprint Thiết kế Module 7: Case Interview Thực Chiến

Mỗi case trong `case-interview.js` bám sát quy trình **6 bước cố định từ Module 2**:
1. `clarify` — Làm rõ mục tiêu định lượng, phạm vi và ràng buộc ngầm của khách hàng.
2. `structure` — Chọn cấu trúc Issue Tree MECE phù hợp nhất với bản chất bài toán (không chọn template rập khuôn).
3. `data` — Cơ chế kiểu **BCG Casey**: chọn đúng gói dữ liệu cần hỏi để mở khóa `Exhibit` quan trọng nhất vào hồ sơ bên phải.
4. `analysis` — Thực hiện tối thiểu 2 bước tính toán/đối chiếu số liệu thực (tích hợp bẫy phổ biến: sunk cost, cannibalization, EV vs Equity bridge, Net Income vs OCF, blended average mix, capex tax shield...).
5. `synthesis` — Tổng hợp phát hiện theo Pyramid Principle (câu trả lời trước, insight định lượng sau) kết hợp rủi ro chính.
6. `recommend` — Chọn khuyến nghị chiến lược tối ưu (hoặc phương án hành động có điều kiện & roadmap thực thi).

Sau bước 6, màn hình **Executive Debrief** hiển thị đồng thời:
- Điểm chuẩn hóa theo từng bước (`X/6`), số Exhibit đã mở khóa.
- **Đáp án chuẩn (Pyramid Recommendation + Lý do định lượng + Rủi ro)**.
- **Giải mã Ý đồ Ra đề (`intentReveal`)**: chỉ rõ kỹ năng thực sự đang bị kiểm tra, bẫy tâm lý phổ biến khiến đa số ứng viên trượt, và lý do các phương án sai nghe có vẻ hợp lý nhưng thất bại khi kiểm chứng bằng số liệu.
