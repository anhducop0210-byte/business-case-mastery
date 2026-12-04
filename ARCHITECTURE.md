# Kiến trúc Dữ liệu & Hệ thống — Business Case Mastery (`SCHEMA_VERSION = 2`)

Trang web hoạt động 100% tĩnh trên GitHub Pages (zero build step, zero server), tách bạch hoàn toàn **tầng dữ liệu có cấu trúc (`data/*.js`)**, **lớp chỉ mục quan hệ (`data/schema.js`)**, **lớp đồng bộ tiến độ người dùng (`sync.js` + `firestore.rules`)**, và **tầng giao diện/điều phối (`index.html`, `aptitude.js`, `case-interview.js`)**.

---

## 1. Sơ đồ Thực thể Nội dung & Quan hệ (`window.BCMData`)

```text
+----------------------------------------------------------------------------------+
|                       NGÂN HÀNG NỘI DUNG THỐNG NHẤT (data/)                      |
+----------------------------------------------------------------------------------+
|                                                                                  |
|  [module] (9 bản ghi · data/frameworks.js :: MODULE_META)                        |
|   id: "whatiscase" | "toolkit" | "marketing" | "casetypes" |                     |
|       "practice"   | "aptitude"| "caseinterview" | "overview" | "library"        |
|   props: group("hub"|"learn"|"practice"|"resource"), tags, difficulty,           |
|          source, createdAt, author                                               |
|   rels : relatedAssets[], relatedQuizzes[], relatedCases[]                       |
|      |                     |                      |                              |
|      v                     v                      v                              |
|  [asset] (48)          [quiz] (24 bộ · 192 câu)  [case] (24 case · 6 bước)       |
|  data/assets.js        data/quizzes.js           data/cases.js                   |
|  id: "cm1","ind-fmcg"  id: "num1".."log8"        id: "gen-01".."fin-12"          |
|  url: "docs/..."       category, difficulty      track, code ("GEN-01".."FIN-12")|
|  tags, relatedModules  tags, relatedAssets[]     tags, relatedAssets[]           |
|                        relatedModules[]          relatedModules[]                |
|                                                                                  |
|  [framework] (6) & [casetype] (7) · data/frameworks.js                           |
|  id: "fw-mece".."fw-swot", "ct-cm2".."ct-cm8"                                    |
|  rels: relatedAssets[], relatedModules[]                                         |
+----------------------------------------------------------------------------------+
                                         |
                                         | Chỉ mục 1-lần trong window.BCMData
                                         v
             byId[id] · byType[entityType] · byTag[tag]
             getRelatedForCase() · getRelatedForQuiz() · getRelatedForModule()
             joinUserProgress(progressSnapshot) · validateIntegrity()
```

### Quy ước ID bất biến (Immutable IDs)
Mọi thực thể thuộc 6 nhóm (`asset`, `module`, `framework`, `casetype`, `quiz`, `case`) đều chia sẻ **một không gian ID duy nhất toàn cục** (được kiểm tra tự động bởi `BCMData.validateIntegrity()`):
- Không đổi `id` khi chỉnh sửa tiêu đề, nội dung hay đáp án, để dữ liệu tiến độ của người dùng cũ (trên `localStorage` và Firestore) không bị đứt gãy.
- Bất kỳ thực thể mới nào chỉ cần giữ đúng schema chuẩn tối thiểu (`id`, `entityType`, `tags`, `difficulty`, `source`, `createdAt`, `author`, cùng các mảng tham chiếu `relatedAssets`, `relatedModules`, …).

---

## 2. Mô hình Dữ liệu Tiến độ Người dùng & Phép Join (`BCMSync` ↔ `BCMData`)

```text
+-----------------------------------------------------------------------------+
|                    ĐỊNH DANH NGƯỜI DÙNG (Không bắt buộc)                     |
+-----------------------------------------------------------------------------+
|  1. Khách (Guest):           localStorage trên trình duyệt                  |
|  2. Google Auth (Spark):     Firestore -> users/{uid}                       |
|  3. Tên + SĐT (OWASP SHA256):Firestore -> phone_profiles/{sha256Key}        |
+-----------------------------------------------------------------------------+
                                      |
                                      v  Payload đồng bộ chuẩn v2 (merge an toàn)
+-----------------------------------------------------------------------------+
| schemaVersion: 2                                                            |
| updatedAt    : number (epoch ms)                                            |
| lastSection  : module id (ví dụ "caseinterview")                            |
|                                                                             |
| done         : { [moduleId]: true }                  ---> join -> [module]  |
| quizScores   : { [quizId | "mock"]: 0..100 }         ---> join -> [quiz]    |
| quizHistory  : [ { attemptId, id, pct, breakdown } ] ---> join -> [quiz]    |
| caseProgress : { [caseId]: { bestScore, totalSteps,                         |
|                              attempts, lastCompletedAt } } ---> join [case] |
| assetsRead   : { [assetId]: { count, firstReadAt,                           |
|                               lastReadAt } }         ---> join -> [asset]   |
+-----------------------------------------------------------------------------+
                                      |
                                      v  BCMData.joinUserProgress(snapshot)
             Báo cáo hợp nhất: % hoàn thành từng chặng, đề chưa làm,
             case đã luyện, tài liệu gốc đã mở (đánh dấu ✓ Đã đọc trong Tủ)
```

### Quy tắc Merge & Bảo mật (`firestore.rules` + `sync.js`)
- **Merge không mất dữ liệu**: khi đồng bộ đa thiết bị (`mergeProgressData`), `done` hợp nhất bằng phép OR, `quizScores` lấy `Math.max`, `caseProgress` lấy `Math.max` cho `bestScore`/`attempts`, `quizHistory` gộp và khử trùng theo `attemptId`, `assetsRead` giữ `Math.max(count)` và `min(firstReadAt)` / `max(lastReadAt)`.
- **OWASP Input Validation trên Firestore (`phone_profiles`)**: chỉ chấp nhận `profileKey` dạng SHA-256 hex 64 ký tự, chặn hoàn toàn `allow list, delete: if false`, và giới hạn strict allowlist `hasOnly(['displayName', 'done', 'quizScores', 'quizHistory', 'caseProgress', 'assetsRead', 'lastSection', 'updatedAt', 'schemaVersion'])`.

---

## 3. Luồng tương tác đa module & Điều hướng MECE

```text
+--------------------------+
|       TRANG CHỦ          |  Lộ trình gợi ý 3 chặng · Tiếp tục học dở
+--------------------------+
             |
   +---------+------------------------------+-------------------------+
   v                                        v                         v
[📘 HỌC LÝ THUYẾT]                 [🎯 LUYỆN TẬP & MÔ PHỎNG]    [🗂 TÀI NGUYÊN]
 1. Business Case là gì              5. Đề case thật (PDF)        Tủ tài liệu gốc
 2. Khung tư duy giải case           6. Thi thử Aptitude (24 đề)  (48 PDF/PPTX,
 3. Marketing chuyên sâu             7. Case Interview (24 case)   Split-Viewer PC,
 4. Các dạng case & ngành               └─ Debrief gợi ý chéo:     Native Safari iPad)
                                           • 3 Case liên quan
                                           • Tài liệu docs/ + Module lý thuyết
```

---

## 4. Hướng dẫn thêm nội dung mới (1 nơi duy nhất — không sửa code giao diện)

| Muốn thêm mới | File cần mở | Trường bắt buộc & tự động hóa |
|---|---|---|
| **Tài liệu PDF / PPTX** | Chép vào `docs/` + thêm object vào `data/assets.js` | `{ id, title, url, mb, cat, ext }` → tự sinh `entityType`, `tags`, `relatedModules`, tham gia tìm kiếm `#library` & ghi nhận `assetsRead`. |
| **Bộ đề Aptitude mới** | `data/quizzes.js` (`numerical` / `verbal` / `logical`) | Hỗ trợ bảng (`tableRows`), biểu đồ SVG (`chart`), kết hợp bảng+biểu đồ, Data Sufficiency (`dsStatements`), ma trận số 2D (`grid`) & ma trận hình học 3×3 SVG (`matrix` + `tile`). Tự xuất hiện ở tab mảng + Mock Exam. |
| **Case Interview 6 bước** | `data/cases.js` (`window.CASE_INTERVIEWS.push(...)`) | `{ id, code, track, tags, source, exhibits, steps[6], finalAnswer, intentReveal }` → tự có deep-link `#case/<CODE>`, ghép **Case liên quan**, và tự liên kết **Tài liệu & Module lý thuyết liên quan** via `BCMData`. |

Sau mọi chỉnh sửa dữ liệu, chạy kiểm tra hợp lệ ngay trên trình duyệt bằng Console: `BCMData.validateIntegrity()` (kỳ vọng `ok: true`, `duplicateIds: []`, `danglingRefs: []`).
