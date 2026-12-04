# Kiến trúc Hệ thống, Dữ liệu & Báo cáo Đánh giá (E2 · E4 · E5 · E6)

> Tài liệu này giải thích rõ ràng bằng ngôn ngữ dễ hiểu toàn bộ **cách trang web Business Case Mastery hoạt động**, **dữ liệu đang nằm ở đâu**, **cơ chế xem mọi tài liệu trực tiếp không cần tải về**, cùng đánh giá **thẳng thắn về độ ổn định (STABLE), khả năng mở rộng (SCALABLE) và rủi ro bảo mật**.

---

## 1. Phân nhóm nội dung MECE & Bằng chứng kiểm tra (E2-Bổ sung)

Toàn bộ nội dung được phân loại theo **duy nhất 1 tiêu chí**: **Chế độ tương tác & Cơ chế phản hồi với người học**. Bảng chi tiết từng nhánh con được lưu tại [`docs-notes/mece-audit.md`](docs-notes/mece-audit.md).

| Nhóm MECE | Thành phần & Nhánh con | Màu & Dấu hiệu nhận diện | Vì sao CHỈ thuộc nhóm này (không thuộc nhóm khác) |
|---|---|---|---|
| **Trang chủ (`hub`)** | `#overview` (Banner học dở, 4 KPI, Lộ trình) | Trung tính · Icon `⌂` | Chỉ tổng hợp trạng thái và dẫn sang 4 nhóm dưới; không có bài giảng hay bài thi riêng. |
| **1. Học lý thuyết (`learn`)** | Module 1 `#whatiscase` (định nghĩa, 5 vòng MT, 5 kỹ năng, 4 FAQ)<br>Module 2 `#toolkit` (6 bước LOCA, 6 framework)<br>Module 3 `#marketing` (STP, 4P/7P, Brand Funnel, Brand P&L, Ansoff)<br>Module 4 `#casetypes` + nhánh `#industries` (7 dạng case + 6 playbook ngành) | Xanh ngọc (`--cat-learn`) · `📘` | Thuần đọc hiểu phương pháp luận & kiến thức nền; **không** có đề thi thật để tự giải và **không** có engine chấm điểm. |
| **2. Thực hành tự giải (`selfstudy`)** | Module 5 `#practice` (Harvard 2023–2025, HSBC Teamwork 01–03 & Individual, UVTN 2025 Big Case Team 1–2, CBS Marathon) | Hổ phách (`--cat-pdf`) · `📄` · Badge **`PDF tự giải`** | Bộ đề thi thật nguyên bản dạng PDF ghép cặp *Đề ↔ Đáp án* để tự làm trên giấy và tự đối chiếu; **không** có trắc nghiệm hay chấm điểm tự động. |
| **3. Mô phỏng tương tác (`interactive`)** | Module 6 `#aptitude` (24 đề · 192 câu: Numerical+DS, Verbal T/F/CS, Logical Ma trận 3×3 SVG + Mock Exam 15p)<br>Module 7 `#caseinterview` (12 case `GEN-01..12` song ngữ + 12 case `FIN-01..12` 6 bước) | Chàm Indigo (`--cat-sim`) · `⚡` · Badge **`24 đề`** / **`Mô phỏng 6 bước`** | Người học bấm chọn đáp án trực tiếp với timer/máy tính/mở khóa Exhibit và nhận điểm + giải thích tự động ngay trên web. |
| **4. Kho tài liệu gốc (`resource`)** | Tủ tài liệu `#library` (chỉ mục 48 file gốc trong `docs/`, lọc 2 chiều theo 6 Mảng × 7 Loại) | Xám đá (`--cat-res`) · `🗂` · Badge **`Tra cứu`** | Phục vụ tìm kiếm, lọc đa chiều và đọc trực tiếp qua PDF.js — không sắp xếp theo trình tự bài giảng hay bộ đề thi. |

**Các chồng lấn (Overlap) đã rà soát & gỡ bỏ:**
- Gỡ khối 3 cuốn sách kinh điển bị lặp ở cuối Module 5 (giữ tại Module 2 và Kho `#library`, thay bằng link dẫn chéo).
- Tách hẳn Module 5 (`PDF tự giải`, màu hổ phách) ra khỏi Module 7 (`Mô phỏng 6 bước`, màu chàm indigo) cả trên sidebar, eyebrow trang và thanh điều hướng 5 tab dưới cùng của điện thoại/iPad dọc.
- Đổi nhãn tab tài liệu trong Module 6 thành `📎 Tài liệu tham khảo từ Kho gốc (9 file)` kèm nút mở thẳng bộ lọc `#library?cat=Aptitude`.

---

## 2. Luồng hoạt động tổng thể (Từ lúc mở web đến khi đồng bộ dữ liệu)

```text
+--------------------------------------------------------------------------------------+
| 1. NGƯỜI DÙNG MỞ TRANG (anhducop0210-byte.github.io/business-case-mastery)           |
|    Trình duyệt tải từ GitHub Pages/CDN:                                              |
|    • HTML + CSS + Engine JS + Dữ liệu tĩnh (tổng ~1,007 KB raw chưa nén)             |
|    • Đọc ngay tiến độ cũ lưu sẵn trên máy từ localStorage (nếu có) -> Vẽ giao diện  |
+--------------------------------------------------------------------------------------+
            |
            +---> [Bấm vào Module 1–4 / 5 / 6 / 7]
            |       • Tất cả nội dung chạy 100% ở trình duyệt từ data/*.js (không gọi server).
            |       • Đánh dấu xong module / Làm xong đề Aptitude / Xong Case Interview:
            |         -> Lưu tức thì vào localStorage (bcm_done, bcm_quiz_scores,
            |            bcm_quiz_history, bcm_case_progress, bcm_last_section).
            |
            +---> [Bấm "👁 Xem ngay" bất kỳ tài liệu PDF / PPTX nào]
            |       • Đọc chiến lược từ viewerType trong data/content-index.js.
            |       • Lần đầu mở: tải lazy thư viện vendor/pdfjs/pdf.min.js + worker (~1.38 MB).
            |       • Tải đúng 1 file PDF cần xem từ docs/ -> Render từng trang lên <canvas>.
            |       • Ghi nhận đã đọc vào localStorage (bcm_assets_read) -> gắn nhãn "✓ Đã đọc".
            |
            +---> [Bấm "☁️ Đăng nhập để đồng bộ"] (Không bắt buộc)
                    |
                    +--> (A) Chưa cấu hình Firebase (firebase-config.js rỗng):
                    |        • Tự chạy bộ lưu cục bộ theo Tên+SĐT hoặc tài khoản Demo
                    |          trên chính trình duyệt đó (dữ liệu CHƯA lên mây).
                    |
                    +--> (B) Đã dán firebase-config.js thật (Spark Free):
                             • Cách 1 — Tên + SĐT: băm SHA-256 ở trình duyệt thành profileKey
                               (64 ký tự hex), đọc/ghi Firestore: phone_profiles/{profileKey}.
                             • Cách 2 — Google Auth: đăng nhập OAuth pop-up/redirect, đọc/ghi
                               Firestore: users/{firebaseAuthUid}.
                             • Trước khi ghi đè: merge dữ liệu trên máy (Guest) với dữ liệu
                               trên Cloud (hợp nhất module đã xong, giữ Math.max điểm cao nhất,
                               khử trùng lịch sử theo attemptId, gộp danh sách file đã đọc).
                             • Thiết bị khác đăng nhập cùng tài khoản -> onSnapshot nhận bản mới.
```

---

## 3. Bản đồ nơi lưu dữ liệu (Data Storage Map)

Hệ thống tách bạch hoàn toàn **Nội dung học tĩnh (chứa trong Repo GitHub)** và **Tiến độ cá nhân người dùng (chứa ở Trình duyệt / Firestore)** — không trộn 2 loại này với nhau.

| Loại dữ liệu | Thực chất đang nằm ở đâu? | Tải khi nào? | Dung lượng / Quy mô hiện tại | Ghi chú quan trọng |
|---|---|---|---|---|
| **Nội dung học tập & bài tập tĩnh** (`index.html`, `data/*.js`, engine JS) | Repo GitHub -> serve qua GitHub Pages CDN.<br>• `data/content-index.js` (48 doc + chỉ mục thống nhất)<br>• `data/cases.js` (24 case 6 bước)<br>• `data/quizzes.js` (24 đề · 192 câu)<br>• `data/frameworks.js` (9 module, 6 framework, 7 dạng case)<br>• `data/schema.js` (join tiến độ & kiểm tra toàn vẹn) | Tải **1 lần ngay khi mở trang** (*eager load*, trình duyệt & CDN cache lại sau lần đầu) | Tổng **1,006.9 KB** (~1.0 MB raw trước nén gzip):<br>`cases.js` 398.9 KB · `quizzes.js` 235.2 KB · `index.html` 146.8 KB · `case-interview.js` 43.5 KB · `content-index.js` 42.7 KB · `aptitude.js` 40.2 KB · `sync.js` 38.5 KB · `doc-viewer.js` 33.3 KB · `frameworks.js` 18.0 KB · `schema.js` 9.1 KB | Nhờ hợp nhất schema ở `data/content-index.js` (`SCHEMA_VERSION = 2`), toàn bộ 118 thực thể dùng chung `id`, `kind`, `title`, `type`, `category`, `tags`, `relatedModules`, `source`, `addedDate`. |
| **48 tài liệu gốc + 2 bản PDF chuyển từ PPTX** | Thư mục tĩnh `docs/` trong chính Repo GitHub (serve trực tiếp theo URL tĩnh cùng tên miền GitHub Pages) | **Lazy load theo nhu cầu**: CHỈ tải đúng file nào người dùng bấm `👁 Xem ngay` hoặc `⬇` | **50 file** trong `docs/`:<br>• 48 file gốc (46 `.pdf` + 2 `.pptx`): **211.28 MB**<br>• 2 file PDF chuyển sẵn từ 2 PPTX: **16.25 MB**<br>• Toàn bộ working tree (trừ `.git`): **219.52 MiB** (`.git`: 185.66 MiB) | Nặng nhất: `template-business-case.pptx` (20.46 MB), `template-consulting-toolkit.pptx` (12.85 MB), `harvard-2023-cases.pdf` (12.33 MB). Không dùng dịch vụ lưu trữ ngoài. |
| **Engine đọc PDF nội bộ** (`vendor/pdfjs/`) | Tệp tĩnh trong `vendor/pdfjs/` (`pdf.min.js`, `pdf.worker.min.js`) | **Lazy load**: CHỈ tải khi lần đầu người dùng mở xem 1 tài liệu | **1,384.2 KB** (~1.35 MiB gồm `pdf.min.js` 320 KB + `pdf.worker.min.js` 1.09 MB) | Chạy 100% ở trình duyệt, không gọi CDN bên ngoài. |
| **Tiến độ người dùng khi ĐÃ đồng bộ** | Google Cloud Firestore (gói Spark miễn phí):<br>• Google Login -> collection `users/{uid}`<br>• Tên + SĐT -> collection `phone_profiles/{sha256Key}` | Đọc khi đăng nhập + lắng nghe realtime `onSnapshot`; ghi sau thay đổi 250ms | Tối đa vài chục KB / 1 người dùng (lưu `done`, `quizScores`, max 100 `quizHistory`, `caseProgress`, `assetsRead`, `lastSection`, `schemaVersion: 2`) | **Lưu ý thực trạng hiện tại:** file `firebase-config.js` trong repo đang để **chuỗi rỗng `""`** — tức người dùng thực tế đang chạy ở chế độ lưu trên trình duyệt cho tới khi chủ repo dán `firebaseConfig` của project Firebase vào. |
| **Tiến độ & Giao diện trên trình duyệt (chưa đăng nhập / cache)** | `localStorage` của trình duyệt (công cụ `sync.js` + `index.html`). Không dùng `sessionStorage`. | Đọc khi load trang, ghi ngay khi người dùng thao tác | **14 key `localStorage`**: `bcm_theme`, `bcm_done`, `bcm_quiz_scores`, `bcm_quiz_history`, `bcm_case_progress`, `bcm_assets_read`, `bcm_last_section`, `bcm_updated_at`, `bcm_owner_uid`, `bcm_pending_sync`, `bcm_phone_cloud_store`, `bcm_phone_session`, `bcm_demo_cloud_users`, `bcm_demo_session` | **Rủi ro mất dữ liệu:** nếu người dùng *chưa bật đồng bộ cloud* mà đổi máy, mở tab ẩn danh, xóa dữ liệu trình duyệt — hoặc dùng **Safari iOS/iPadOS mà quá 7 ngày không vào lại web** (chính sách ITP tự dọn `localStorage` script-written) — toàn bộ tiến độ cục bộ sẽ mất. |

---

## 4. Cách xem tài liệu online (E6 — Mọi định dạng không cần tải về)

Mọi nút mở tài liệu trên toàn trang mặc định gọi [`doc-viewer.js`](doc-viewer.js) (`BCMDocViewer`) dựa trên trường `viewerType` trong [`data/content-index.js`](data/content-index.js) — **không viết rẽ nhánh theo đuôi file rải rác nhiều chỗ**:

| Định dạng thực tế | Số lượng | `viewerType` | Cơ chế hiển thị & Lý do kỹ thuật | Phương án phụ |
|---|---|---|---|---|
| **`.pdf`** | 46/48 file gốc | `"pdf-js"` | Nhúng **Mozilla PDF.js 3.11.174** chạy hoàn toàn ở client. Render từng trang theo vùng nhìn thấy (`IntersectionObserver`), tự khớp chiều rộng trên iPhone 390px / iPad / PC, có nút zoom, tìm chữ trong PDF (kèm thông báo `"PDF ảnh (không có lớp chữ)"` cho slide xuất từ Canva), thanh cuộn liên tục và không phụ thuộc `<iframe src="...pdf">` (vốn hay ép tải về trên Safari iOS). | Nút phụ `⬇ Tải gốc` và `↗ Tab mới`. |
| **`.pptx`** (`template-business-case.pptx`, `template-consulting-toolkit.pptx`) | 2/48 file gốc | `"converted-pdf"` | **Chọn Phương án 1 (chuyển sẵn sang PDF lúc thêm file bằng PowerPoint headless)**: sinh thêm `template-business-case.pdf` (299 trang, 8.75 MB) và `template-consulting-toolkit.pdf` (205 trang, 7.51 MB) trong `docs/`.<br>**Vì sao chọn Phương án 1 thay vì Phương án 2 (Office Online Viewer)?** Hiện chỉ có 2 file PPTX nên chuyển sẵn 1 lần giúp: **(a)** không phụ thuộc server Microsoft/Google bên thứ ba, **(b)** chạy được cả khi test local/mất mạng ngoài, **(c)** giao diện & tìm chữ đồng nhất 100% với 46 file PDF qua PDF.js. | Dải banner vàng chỉ rõ đây là bản PDF xem trực tuyến từ `.pptx`, giữ nguyên nút `⬇ Tải gốc (.pptx)` để tải file PowerPoint chỉnh sửa khi cần. |
| **`.docx` / `.xlsx`** *(dự phòng mở rộng sau)* | Hiện có 0 file | `"office-embed"` | Hỗ trợ sẵn chiến lược **Phương án 2 (Microsoft Office Online Viewer + nút chuyển Google Docs Viewer)** cho trường hợp sau này thêm bảng tính Excel nhiều sheet/công thức phức tạp mà xuất PDF sẽ vỡ bảng. | Hệ thống **chủ động phát hiện** `localhost`/offline hoặc timeout 15 giây để hiện thẻ thông báo lỗi rõ ràng kèm nút `⬇ Tải gốc` — không bao giờ treo màn hình trắng.<br>**Rủi ro nếu dịch vụ ngoài sập/chặn:** chỉ ảnh hưởng các file gán `"office-embed"` sau này; toàn bộ 48 file hiện tại (46 PDF + 2 PPTX dùng `"converted-pdf"`) **vẫn hoạt động 100% bình thường** vì không phụ thuộc bên thứ ba. |

---

## 5. Đánh giá STABLE — Độ ổn định (Thẳng thắn, không tô hồng)

### A. Dễ vỡ hay an toàn khi thêm nội dung mới?
- **Thêm 1 tài liệu PDF, 1 case 6 bước, hoặc 1 đề Aptitude mới: RẤT DỄ & KHÓ VỠ.** Chỉ cần chỉnh đúng **1 nơi** (`DOCS_INDEX` trong `data/content-index.js`, `data/cases.js`, hoặc `data/quizzes.js`) — giao diện `#library`, liên kết chéo Case Interview, thanh đếm và Mock Exam tự cập nhật theo. Chạy `BCMContentIndex.validate()` trong Console bắt được ngay lỗi thiếu trường, trùng `id`, sai `viewerType`, hoặc trỏ nhầm ID.
- **Nhược điểm thực tế cần biết:** vì là dự án vanilla JS không dùng TypeScript hay bước build (`npm run build`), lỗi cú pháp hoặc gõ nhầm tên trường chỉ lộ ra khi chạy trên trình duyệt nếu tác giả quên gọi `BCMContentIndex.validate()`. Riêng việc **thêm 1 file `.pptx` mới** đòi hỏi nhớ chạy bước xuất `.pdf` bằng PowerPoint/LibreOffice rồi mới khai báo `previewUrl`.
- **Thêm 1 Module điều hướng hoàn toàn mới (Module 8):** vẫn cần thêm markup `<section id="sec-...">` và link nav trong `index.html`, chưa tự sinh section UI từ JSON.

### B. Single-Point-of-Failure (Điểm chết đơn lẻ)
- **Nếu Firebase bị tắt, bị xóa project, hoặc vượt hạn mức Spark miễn phí:** chỉ tính năng **đồng bộ tài khoản lên Cloud (`sync.js`)** dừng cập nhật lên mây. **100% chức năng học lý thuyết, 24 đề Aptitude, 24 Case Interview, Tủ tài liệu 48 file và bộ xem PDF.js vẫn chạy hoàn toàn bình thường** nhờ nội dung tĩnh và cache `localStorage`.
- **Nếu GitHub Pages hoặc Fastly CDN gặp sự cố:** toàn bộ trang web không truy cập được cho đến khi GitHub khôi phục (đây là điểm phụ thuộc duy nhất của mô hình static site; bù lại bản clone local mở qua HTTP server vẫn chạy nguyên vẹn).

### C. Đánh giá thẳng thắn về bảo mật `firestore.rules`
1. **Luồng Google Auth (`users/{uid}`) — AN TOÀN TỐT:** Rule bắt buộc `request.auth != null && request.auth.uid == userId`, mỗi người chỉ đọc/ghi đúng thư mục mang UID thật do Google Auth cấp.
2. **Luồng Tên + Số điện thoại (`phone_profiles/{profileKey}`) — CÓ RỦI RO BẢO MẬT CẦN BIẾT RÕ:**
   - Trong [`firestore.rules`](firestore.rules), collection `phone_profiles` **không yêu cầu `request.auth != null`**. Ai có `profileKey` hợp lệ (64 ký tự hex) đều được phép `get`, `create`, `update` trực tiếp từ trình duyệt.
   - Dù đã chặn `allow list, delete: if false` (không quét hàng loạt được danh sách người dùng và không lưu SĐT thô trên Firestore), công thức tạo khóa nằm công khai trong `sync.js` (`SHA-256("bcm_phone_v1|" + tên_thường + "|" + sđt)`). Hệ quả thực tế: **nếu ai đó biết chính xác Họ Tên + Số điện thoại của bạn, họ có thể tự tính ra `profileKey` để xem điểm số hoặc ghi đè tiến độ của bạn.** Đây là sự đánh đổi chủ ý để không cần OTP/mật khẩu; không nên dùng chế độ này cho dữ liệu nhạy cảm.
   - Ngoài ra, `firestore.rules` hiện **chưa kiểm tra kiểu/kích thước chi tiết của các map/array bên trong** (ví dụ giới hạn số phần tử `quizHistory <= 100` ngay tại tầng rule) nên một script cố tình spam có thể ghi document phình tới trần 1 MiB của Firestore hoặc đốt quota write.

---

## 6. Đánh giá SCALABLE — Khả năng mở rộng (Số liệu cụ thể)

### A. Trần giới hạn hạ tầng miễn phí hiện tại

| Thành phần | Giới hạn gói miễn phí | Mức đang dùng hiện tại | Ước tính thực tế khi mở rộng |
|---|---|---|---|
| **Firebase Spark (Firestore)** | • `50,000` lượt đọc / ngày<br>• `20,000` lượt ghi / ngày<br>• `1 GiB` dung lượng DB<br>• `10 GiB` băng thông/tháng | Hiện tại: **0** (vì `firebase-config.js` chưa cấu hình). Nếu bật cho 1 user bình thường: ~1 lần đọc khi mở web + 10–15 lần ghi khi làm bài/ngày | Nút thắt đầu tiên là trần **20,000 writes/ngày**: với ~15 lượt ghi/user/ngày, Spark chịu tốt **~1,000–1,300 người học tích cực mỗi ngày**. Vượt ngưỡng này cần nâng cấp gói Blaze trả phí theo lượt (~$0.18/100K writes) hoặc tăng debounce gộp ghi ở `sync.js`. |
| **GitHub Pages** | • Soft limit dung lượng site publish: **`1 GB`**<br>• Soft limit băng thông: **`100 GB/tháng`**<br>• Hard limit từng file Git: **`100 MB/file`**<br>• Tối đa **`10` lần build/giờ** | • Working tree: **219.52 MiB (~21.4% của 1 GB)**<br>• File nặng nhất: **20.46 MB (20.5% của 100 MB)** | Băng thông `100 GB/tháng` chủ yếu bị tiêu thụ bởi PDF/PPTX nặng (~3–20 MB/file). Nếu mỗi người học tải/xem 50 MB tài liệu/tháng, ~**2,000 người xem mới/tháng** sẽ chạm ngưỡng 100 GB — lúc đó nên chuyển thư mục `docs/` sang Cloudflare R2 / AWS S3. |
| **Tốc độ tải trang ban đầu** | Phụ thuộc kích thước `index.html` + `data/*.js` | **1,006.9 KB raw** (~250–300 KB qua Brotli/Gzip của Fastly CDN) | Với kết nối 4G thông thường vẫn tải dưới 1 giây nhờ cache CDN; nhưng nếu phình thêm vài MB JSON cùng lúc sẽ làm chậm thiết bị mobile yếu. |

### B. Dự báo khi mở rộng tương lai (Theo cấu trúc hiện có)
1. **Nếu thêm `+100` Case Interview nữa (tổng ~124 case):**
   - `data/cases.js` sẽ tăng thêm khoảng **+1.6 MB raw JS** (lên ~2 MB raw), bắt đầu ảnh hưởng nhẹ tốc độ mở trang lần đầu trên điện thoại mạng yếu.
   - *Cách mở rộng chuẩn không cần sửa kiến trúc UI:* chỉ giữ phần metadata nhẹ (mục lục 124 case) tải ngay lúc đầu, còn nội dung 6 bước chi tiết từng case tách thành file nhỏ `data/cases/GEN-025.json` tải *on-demand* khi người dùng bấm mở đúng case đó.
2. **Nếu có `1,000` người dùng truy cập cùng lúc (concurrent):**
   - Phần nội dung tĩnh, PDF, và trắc nghiệm **chịu tải gần như vô hạn** vì phục vụ bởi CDN toàn cầu của GitHub Pages (Fastly), không có server Node/Python riêng để nghẽn CPU/RAM.
   - Phần đồng bộ Firebase có thể chạm ngưỡng `20,000 writes/ngày` nếu cả 1,000 người cùng thao tác liên tục trong ngày; đồng thời 1,000 người mở nhiều PDF nặng cùng lúc sẽ nhanh chạm quota băng thông `100 GB/tháng` của GitHub Pages.
3. **Nếu thêm `+1` Module hoàn toàn mới (vd Module 8 "Case Operations"):**
   - Rất gọn ở tầng dữ liệu: thêm 1 entry vào `MODULE_META` (`group: "learn"` hoặc `"interactive"` theo bảng MECE) và gắn `relatedModules` từ các file `docs/` / case liên quan -> Kho tài liệu `#library` và `BCMData.validateIntegrity()` tự nhận ngay. Chỉ cần bổ sung `<section>` + 1 link điều hướng ở `index.html`.

---

## 7. Rủi ro cần biết & Khuyến nghị nếu mở rộng tiếp

### Rủi ro thẳng thắn cần ghi nhớ
1. **Chưa bật cấu hình Firebase thực tế:** chừng nào `firebase-config.js` vẫn rỗng, nút "Đồng bộ Tên+SĐT" chỉ lưu cục bộ trên trình duyệt hiện tại (`bcm_phone_cloud_store`) — người dùng mở máy khác sẽ KHÔNG thấy dữ liệu trừ phi đã dán config project thật.
2. **Rủi ro mất tiến độ Guest trên iPad/iPhone:** trình duyệt Safari xóa `localStorage` của site tĩnh nếu không mở lại sau 7 ngày không tương tác (ITP).
3. **Slide Canva cũ (`cm1`–`cm8`) dạng PDF ảnh:** người dùng vẫn xem mượt qua PDF.js trên mọi thiết bị, nhưng tính năng "Tìm chữ trong PDF" không tìm được từ khóa trên nhóm file không có lớp text ẩn (đã hiển thị thông báo rõ trên UI).
4. **Rủi ro dung lượng Git repo & `phone_profiles`:** mỗi lần cập nhật/thay thế file PDF hoặc PPTX lớn vào Git, `.git/` giữ lại lịch sử cũ (`185.66 MiB` hiện tại) khiến dung lượng repo tăng dần nhanh hơn thư mục working tree.

### Khuyến nghị thực tế cho bước phát triển tiếp theo
- **[Ưu tiên cao] Điền `firebase-config.js` + bổ sung ràng buộc kích thước vào `firestore.rules`:** giới hạn `quizHistory.size() <= 100` và độ dài tối đa cho các map, hoặc chuyển hẳn sang OTP/Auth nếu cần bảo vệ dữ liệu học viên thật sự nghiêm ngặt.
- **[Khi số file vượt ~400–500 MB] Tách `docs/` sang Object Storage có CDN miễn phí egress (như Cloudflare R2):** giữ code & `data/*.js` trên GitHub Pages, chỉ đổi trường `url` / `previewUrl` trong `data/content-index.js` — toàn bộ PDF.js viewer và Tủ tài liệu vẫn chạy mà không cần sửa giao diện.
- **[Khi số Case > 50] Lazy-load chi tiết từng Case:** giữ bảng mục lục ở `data/content-index.js`, tải nội dung chi tiết 6 bước theo demand khi bấm vào case.
- **[Khi bổ sung file `.docx` / `.xlsx` mới]** Ưu tiên xuất sang PDF nếu chỉ để đọc tĩnh (`viewerType: "converted-pdf"`); chỉ dùng `viewerType: "office-embed"` cho file bảng tính cần nguyên bảng biểu, và luôn nhớ test link thật trên GitHub Pages HTTPS.
