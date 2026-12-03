# Business Case Mastery

Trang học Business Case từ zero đến thực chiến — dựng từ tài liệu ôn thi Management Trainee cá nhân.

- `index.html` — toàn bộ trang (6 module học, quiz Aptitude Test tương tác, tủ tài liệu).
- `docs/` — 48 tài liệu gốc (PDF/PPTX), mở trực tiếp trên trình duyệt qua `docs/<tên-file>`.

## Cách chỉnh sửa

Mở `index.html` bằng editor bất kỳ (VS Code...), sửa trực tiếp các mảng dữ liệu JS ở cuối file (`ASSETS`, `QUIZZES`, `FAQ`, `FRAMEWORKS`...), rồi:

```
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
