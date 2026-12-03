# Business Case Mastery

Trang học Business Case từ zero đến thực chiến — dựng từ tài liệu ôn thi Management Trainee cá nhân, hoàn toàn tĩnh (vanilla HTML/CSS/JS), deploy miễn phí qua GitHub Pages.

- `index.html` — toàn bộ trang (7 module học, quiz Aptitude Test tương tác, Case Interview Thực Chiến, tủ tài liệu).
- `case-interview.js` — **Module 7: Case Interview Thực Chiến** gồm 24 case hoàn chỉnh (12 Case tổng hợp chuẩn McKinsey/Bain/BCG + 12 Finance Case chuyên sâu; 4 case tiêu biểu có chế độ song ngữ Tiếng Việt / English Native), mô phỏng quy trình 6 bước có mở khóa exhibit và giải mã ý đồ đề bài (`intentReveal`).
- `aptitude.js` — biểu đồ SVG Numerical, đồng hồ thi thật, máy tính nhanh, Mock Exam, biểu đồ tiến bộ, hỗ trợ in kết quả.
- `sync.js` & `firebase-config.js` — đồng bộ tiến độ đa thiết bị qua **Tên + Số điện thoại** (tạo khóa SHA-256 trên collection `phone_profiles`) hoặc **Google / Firebase Auth** (`users/{uid}`) qua Cloud Firestore.
- `firestore.rules` — quy tắc bảo mật Firestore cho cả `users/{userId}` và `phone_profiles/{profileKey}` (kiểm tra hash SHA-256, không cho list/xóa, xác thực độ dài/kiểu dữ liệu).
- `manifest.json` & `icons/` — hỗ trợ cài như app trên iPad / iPhone (Add to Home Screen).
- `docs/` — 48 tài liệu gốc (PDF/PPTX), mở trực tiếp trên trình duyệt qua `docs/<tên-file>`.

## Cách chỉnh sửa nội dung

Mở `index.html` bằng editor bất kỳ (VS Code...), sửa trực tiếp các mảng dữ liệu JS ở cuối file (`ASSETS`, `QUIZZES`, `FAQ`, `FRAMEWORKS`...), rồi:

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
