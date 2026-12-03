# Business Case Mastery

Trang học Business Case từ zero đến thực chiến — dựng từ tài liệu ôn thi Management Trainee cá nhân, hoàn toàn tĩnh (vanilla HTML/CSS/JS), deploy miễn phí qua GitHub Pages.

- `index.html` — toàn bộ trang (6 module học, quiz Aptitude Test tương tác, tủ tài liệu).
- `aptitude.js` — biểu đồ SVG Numerical, đồng hồ thi thật, máy tính nhanh, Mock Exam, biểu đồ tiến bộ, hỗ trợ in kết quả.
- `sync.js` & `firebase-config.js` — đồng bộ tiến độ đa thiết bị qua Firebase Auth + Cloud Firestore (tùy chọn).
- `firestore.rules` — quy tắc bảo mật Firestore theo từng `uid`.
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
