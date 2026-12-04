# Business Case Mastery

Trang học Business Case từ zero đến thực chiến — dựng từ tài liệu ôn thi Management Trainee cá nhân, hoàn toàn tĩnh (vanilla HTML/CSS/JS), deploy miễn phí qua GitHub Pages.

- `index.html` — giao diện, bộ định tuyến (`#overview`, `#case/GEN-05`, alias `#whatis`/`#framework`/`#industries`), trình xem tài liệu split-screen (Desktop), và phần render các module 1–6.
- `data/` — dữ liệu tách rời hoàn toàn khỏi logic render để dễ mở rộng:
  - `data/assets.js` — danh mục 48 tài liệu gốc (`window.BCM_ASSETS`, `window.BCM_CATS`).
  - `data/frameworks.js` — nội dung Module 1–4, 6 bước, Framework kèm nguồn (`window.BCM_CONTENT`).
  - `data/quizzes.js` — ngân hàng đề Aptitude Test kèm nguồn (`window.BCM_QUIZZES`).
  - `data/cases.js` — 24 Case Interview (`GEN-01..12`, `FIN-01..12`, gồm 4 case song ngữ VN/EN, `tags`, `source`).
- `case-interview.js` — engine điều phối **Module 7: Case Interview Thực Chiến** (walkthrough 6 bước, mở khóa exhibit, máy tính nổi `#ci-calc-dock`, deep-link, nguồn & `Case liên quan`).
- `aptitude.js` — biểu đồ SVG (hỗ trợ cả giá trị dương/âm), đồng hồ thi thật, máy tính nhanh, Mock Exam, biểu đồ tiến bộ, in kết quả.
- `sync.js` & `firebase-config.js` — đồng bộ tiến độ đa thiết bị qua **Tên + Số điện thoại** (`phone_profiles`) hoặc **Google / Firebase Auth** (`users/{uid}`).
- `firestore.rules` — quy tắc bảo mật Firestore cho `users/{userId}` và `phone_profiles/{profileKey}`.
- `manifest.json` & `icons/` — hỗ trợ cài như app trên iPad / iPhone (Add to Home Screen).
- `docs/` — 48 tài liệu gốc (PDF/PPTX).

## Cách chỉnh sửa & mở rộng dữ liệu (`data/`)

- **Thêm / sửa Case Interview mới:** mở `data/cases.js` và push thêm object theo schema chuẩn (`id`, `code`, `track`, `tags`, `source`, `exhibits`, 6 `steps`, `finalAnswer`, `intentReveal`) vào `window.CASE_INTERVIEWS` — không cần chạm vào code giao diện ở `case-interview.js` hay `index.html`. Mỗi case tự động có đường dẫn trực tiếp `#case/<MÃ_CASE>` (vd: `#case/GEN-05`) và tự động ghép gợi ý **Case liên quan**.
- **Thêm đề Aptitude mới:** sửa `data/quizzes.js` (`window.BCM_QUIZZES`).
- **Thêm khung tư duy / lý thuyết:** sửa `data/frameworks.js` (`window.BCM_CONTENT`).
- **Thêm tài liệu vào Tủ tài liệu:** chép file vào `docs/` (tên không dấu, không khoảng trắng) rồi thêm 1 mục vào `data/assets.js`.
- Sau khi sửa, chỉ cần:

```bash
git add -A
git commit -m "update content"
git push
```

GitHub Pages sẽ tự build lại sau ít phút.

## Thêm tài liệu mới

1. Copy file vào `docs/` (nên đặt tên không dấu, không khoảng trắng).
2. Thêm 1 object vào mảng `ASSETS` trong `index.html`, ví dụ:
   ```js
   {id:"my-doc", title:"Tên hiển thị", url:"docs/ten-file.pdf", mb:1.2, cat:"framework", ext:"pdf"}
   ```
3. Commit & push như trên.

---

## Đồng bộ tiến độ đa thiết bị với Firebase (100% miễn phí — gói Spark)

Mặc định (khi chưa cấu hình Firebase), trang vẫn chạy bình thường và lưu tiến độ vào `localStorage` trên từng thiết bị. Để đăng nhập bằng tài khoản Google và đồng bộ giữa Laptop ↔ iPad mà **không cần dựng backend**:

1. **Tạo project Firebase miễn phí:**
   - Truy cập [Firebase Console](https://console.firebase.google.com/) → **Create a project**.
   - Giữ nguyên gói **Spark (No-cost / Free)** — **KHÔNG** cần nâng cấp lên gói Blaze, **KHÔNG** bật Cloud Functions hay Cloud Run (chỉ dùng client SDK).
2. **Bật Đăng nhập Google:**
   - Vào **Build → Authentication → Get started → Sign-in method → Google → Enable → Save**.
   - Vào **Authentication → Settings → Authorized domains → Add domain**, thêm domain GitHub Pages của bạn (ví dụ `anhducop0210-byte.github.io`, và `localhost` nếu kiểm thử trên máy).
3. **Tạo Cloud Firestore & dán Security Rules:**
   - Vào **Build → Firestore Database → Create database**.
   - Chọn region gần Việt Nam (ví dụ `asia-southeast1` Singapore) và chọn **Start in production mode**.
   - Mở tab **Rules**, copy toàn bộ nội dung file `firestore.rules` trong repo này và dán vào rồi bấm **Publish**:
     ```
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /users/{userId} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
       }
     }
     ```
     > **Lưu ý bảo mật:** Rule dùng wildcard `{userId}` (`request.auth.uid == userId`) thay vì chỉ kiểm tra `resource.id`, vì ở lần đăng nhập đầu tiên document chưa tồn tại (`resource == null`). Mỗi người dùng chỉ đọc/ghi được duy nhất document `users/<uid>` của chính họ.
4. **Lấy `firebaseConfig` và dán vào code:**
   - Vào **Project Overview → Project Settings (⚙️) → Your apps → Web (`</>`) → Register app**.
   - Copy các trường trong `firebaseConfig` (chỉ là client config công khai, **không** dán secret admin vào repo) và điền vào file `firebase-config.js`:
     ```js
     window.BCM_FIREBASE_CONFIG = {
       apiKey: "PASTE_YOUR_WEB_API_KEY",
       authDomain: "your-project.firebaseapp.com",
       projectId: "your-project",
       storageBucket: "your-project.appspot.com",
       messagingSenderId: "1234567890",
       appId: "1:1234567890:web:abcdef"
     };
     ```
   - Lưu ý: không commit key thật lên hướng dẫn công khai nếu không muốn; chỉ cần đặt vào `firebase-config.js` cho repo cá nhân của bạn rồi `git push`.

### Cơ chế đồng bộ

- **Chưa đăng nhập:** dùng `localStorage` hoàn toàn như cũ.
- **Đăng nhập lần đầu:** tiến độ đang có trên máy hiện tại (module đã tick, điểm quiz, lịch sử thi, trang đang học dở) được **merge an toàn** với dữ liệu trên Firestore — không ghi đè mất tiến độ cũ.
- **Các lần sau / thiết bị khác:** Firestore là nguồn chính (đồng bộ realtime khi online), `localStorage` đóng vai trò cache & fallback khi mất mạng (tự đồng bộ bù khi có mạng lại).

---

## Cài như ứng dụng trên iPad / iPhone (Add to Home Screen)

1. Mở trang bằng **Safari** trên iPad hoặc iPhone.
2. Bấm biểu tượng **Share** (ô vuông có mũi tên lên) trên thanh công cụ Safari.
3. Chọn **Add to Home Screen (Thêm vào MH chính)** → bấm **Add**.
4. Mở từ biểu tượng ngoài màn hình chính để chạy toàn màn hình (ẩn thanh địa chỉ Safari). Các file PDF trong `docs/` mở trực tiếp bằng trình xem PDF mặc định của Safari mà không ép tải về.


---

## Module 7: Case Interview Thực Chiến (`case-interview.js`)

Module 7 bổ sung 24 Case Interview hoàn chỉnh theo chuẩn quy trình 6 bước (**Làm rõ → Cấu trúc → Xin dữ liệu → Phân tích → Tổng hợp → Đề xuất**), tách biệt khỏi ngân hàng quiz cũ và có sẵn trên cả hai nhánh:

- **Case Interview thường (`GEN-01` → `GEN-12`)**: 12 case tổng hợp bao phủ FMCG, F&B, Thời trang, Food Delivery, Ngân hàng bán lẻ, Viễn thông 5G, Chuỗi Nha khoa, Sản xuất Bao bì B2B, E-commerce mỹ phẩm, Kho lạnh Logistics ĐBSCL, Hạ tầng trạm sạc EV + Cửa hàng tiện lợi và Hàng không LCC.
- **Functional Case — Finance (`FIN-01` → `FIN-12`)**: 12 case tài chính thực chiến gồm Định giá M&A & Cầu nối EV–Equity, Liên kết 3 báo cáo tài chính, Thẩm định CapEx/NPV & Lá chắn thuế khấu hao, Build vs. Buy, Tái cấu trúc nợ trái phiếu & Covenant, Chu kỳ chuyển đổi tiền mặt (`2/10 net 45`), Định giá IPO & Pha loãng EPS, Đòn bẩy hoạt động & Điểm hòa vốn, Rủi ro tín dụng doanh nghiệp (DSCR & Haircut LTV), Cấu trúc vốn Nợ vs Vốn cổ phần (`EBIT-EPS Indifference`), Brand P&L FMCG 3 năm (`API Index` / `Trade Term` / `Front-loaded A&P`), và Thoái vốn danh mục theo ROIC/EVA & SOTP.
- **Chế độ song ngữ & Cơ chế học thật**:
  - 4 case đầu (`GEN-01`, `GEN-02`, `FIN-01`, `FIN-02`) có nút chuyển đổi **Tiếng Việt / English (Native)**.
  - Cơ chế **mở khóa exhibit lũy tiến** (mở bảng/biểu đồ khi hỏi đúng dữ liệu, không cho quay lại bước đã khóa, và vẫn cho đi tiếp không soft-lock nếu chọn chưa tối ưu), tích hợp **máy tính nhanh**, **Khung tổng hợp Pyramid Principle**, và khối **Giải mã ý đồ đề bài (`intentReveal`)**.

## Đồng bộ nhanh bằng Tên + Số điện thoại (`phone_profiles`)

Ngoài tùy chọn đăng nhập **Google / Firebase Auth**, cửa sổ đồng bộ hỗ trợ tab mặc định **Tên + Số điện thoại**:
- Chỉ dùng để gom tiến độ học tập cá nhân giữa Laptop và iPad/iPhone; giao diện hiển thị rõ lưu ý: *"Đây không phải đăng nhập bảo mật — chỉ dùng để đồng bộ tiến độ cá nhân, đừng dùng số điện thoại của người khác."*
- Chuẩn hóa đầu vào (tách ký tự, chuẩn hóa số điện thoại E.164 VN), băm SHA-256 ở client tạo `profileKey` (không lưu số điện thoại thô lên Firestore) và đồng bộ trên collection `phone_profiles/{profileKey}` tuân thủ `firestore.rules` (chặn `list` và `delete`, kiểm tra độ dài/kiểu trường dữ liệu).


---

## Phase D — Bảo trì, Tối ưu UI, Ghi nguồn & Tái cấu trúc Dữ liệu

1. **Các lỗi thật đã phát hiện & xử lý triệt để:**
   - **Lỗi `dataUnlocked: "ex1,ex2"` (20/24 case):** logic cũ tra cứu khóa nguyên chuỗi nên không mở ra Exhibit trong hồ sơ; đã sửa bộ tách `parseUnlockedKeys()` hiển thị đủ `2/2` Exhibit ở cả bước hiện tại lẫn cột hồ sơ bên phải.
   - **Lỗi biểu đồ cột giá trị âm (`aptitude.js`):** 7 case (`GEN-04`, `GEN-05`, `GEN-09`, `FIN-03`, `FIN-08`, `FIN-11`, `FIN-12`) trước đây vẽ cột âm tràn ra ngoài khung SVG `viewBox` và đè lên đáp án A; đã nâng cấp `renderQuizChart()` tính động dải `yMin..yMax`, neo đường trục `0` đậm, vẽ cột âm hướng xuống kèm viền nền chữ số, và chuẩn hóa thang đo biểu đồ EVA ở `FIN-12`.
   - **Lỗi rò rỉ tiếng Việt trong chế độ English (Native):** chuẩn hóa lại toàn bộ nhãn (`6 stages`, `Best:`, `Optimal`, `Off-track`, `Your choice:`, `Optimal path:`).
   - **Alias đường dẫn:** bổ sung map cho `#whatis` → `#whatiscase`, `#framework` → `#toolkit`, `#industries` → `#casetypes`, kèm hỗ trợ deep-link `#case/<CODE>` và `#aptitude/<ID>`.
2. **Thiết kế lại Máy tính trong Case Interview (Floating Persistent Dock `#ci-calc-dock`):**
   - Trước đây máy tính chèn trực tiếp vào cột phải dưới hồ sơ đề bài, làm lệch bố cục trên iPad/Mobile và bị reset giá trị mỗi khi bấm *"Chốt lựa chọn"*.
   - **Phương án đã chọn (Floating Persistent Dock):** giữ 1 thể hiện máy tính cố định ở góc dưới-phải màn hình (kéo-thả tự do trên Desktop, thu gọn thành nút pill 1 chạm `Máy tính: <giá trị>` và tự động ẩn khi rời Module 7), hoàn toàn **không đẩy lệch cột Exhibit** và **bảo toàn phép tính xuyên suốt 6 bước**. Trên màn hình `<= 960px`, tự động chừa khoảng đệm đáy `.ci-calc-active` để luôn cuộn và bấm được nút *"Chốt lựa chọn"*.
3. **Cơ chế Ghi nguồn thống nhất (`.src-cite`):**
   - Cuối mỗi Case Interview (ngay dưới khối *Giải mã Ý đồ Ra đề*), mỗi đề Aptitude Test, mỗi Framework ở Module 2 và phần lý thuyết Marketing Module 3 đều dùng chung 1 class `.src-cite` định dạng gọn (`Nguồn: <tên-nguồn-ngắn> ↗`). Các nguồn ngoài được kiểm chứng URL thực (`mckinsey.com`, `bain.com`, `corporatefinanceinstitute.com`, `hbr.org`, `preplounge.com`, `igotanoffer.com`, `tomorrowmarketers.org`) hoặc trỏ về tài liệu nội bộ trong `docs/`; case tự biên soạn ghi minh bạch *"Tự biên soạn dựa trên format..."*.
4. **Quyết định trình xem tài liệu Split-Screen (`#library`):**
   - Đã kiểm thử thực tế nhúng PDF qua `<iframe>` trên giả lập **iPad Safari (WebKit `768×1024` & `1024×768`)** và **Chrome Desktop (`1440px`)**: Chrome Desktop hiển thị trình đọc PDF đầy đủ thanh công cụ trong cột phải rất mượt, **nhưng WebKit iPad Safari trả về khung `iframe` trắng trơn (`contentType: 'text/html', bodyLen: 0`)**.
   - **Quyết định kỹ thuật:** chỉ bật chế độ **Split-Screen xem PDF tại chỗ trên Desktop (`>= 1024px`, không phải thiết bị cảm ứng iPad/iPhone)** — riêng `.pptx` hiển thị thẻ thông tin kèm nút tải thay vì `iframe` trống; trên **iPad & Mobile giữ nguyên mở trực tiếp bằng trình xem PDF toàn màn hình gốc của Safari** để không đánh đổi trải nghiệm iPad.
5. **Tái cấu trúc `data/` + Deep-link + Case liên quan:**
   - Toàn bộ dữ liệu được tách sang `data/assets.js`, `data/frameworks.js`, `data/quizzes.js`, `data/cases.js` (kèm mảng `tags` và `source`); thêm nút **Sao chép link** (`#case/GEN-05`) và khối **Case liên quan** gợi ý 3 case cùng kỹ năng/ngành cuối màn hình Debrief.
