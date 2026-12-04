# Hướng dẫn kích hoạt Backend PostgreSQL thật với Supabase (5 phút · 0đ)

Trang web **Business Case Mastery** đã cài sẵn toàn bộ tầng tích hợp Supabase ([`supabase-config.js`](../supabase-config.js), [`backend.js`](../backend.js), [`analytics.js`](../analytics.js)). Khi bạn chưa điền config, web chạy offline bằng dữ liệu cục bộ; ngay khi bạn làm 4 bước dưới đây, **toàn bộ dữ liệu người dùng, điểm số, thống kê lượt xem và đáp án chấm phía server** sẽ hoạt động thật:

> **Trạng thái 04/12/2026:** project của bản web đang chạy **đã được thiết lập xong** (schema, seed, Site URL, tắt *Confirm email*, publishable key trong `supabase-config.js`). Các bước bên dưới chỉ cần khi dựng lại project mới.
>
> - Xem học viên: **Table Editor → `profiles`** hoặc view **`v_admin_user_overview`** (đăng nhập dashboard là xem được, không cần phong role admin).
> - Chưa bật đăng nhập Google. Sau khi bật provider Google trong Supabase, đổi `googleEnabled: true` trong `supabase-config.js`.
> - Vì *Confirm email* đang tắt, email đăng ký **không được xác minh**; đừng dùng email của học viên làm căn cứ cấp quyền. Muốn bật lại cần cấu hình SMTP riêng.

---

## Bước 1 — Tạo project Supabase miễn phí (1 phút)
1. Truy cập [supabase.com](https://supabase.com/) → đăng nhập GitHub → **New project**.
2. Chọn **Free Plan (0đ)**, chọn Region gần Việt Nam nhất (ví dụ **Singapore — `ap-southeast-1`**), đặt mật khẩu Database rồi bấm **Create new project**.

---

## Bước 2 — Tạo bảng PostgreSQL, RLS & Hàm chấm điểm (1 phút)
1. Trong bảng điều khiển Supabase, mở mục **SQL Editor** (menu trái).
2. Mở file [`supabase/01_schema.sql`](01_schema.sql) trong repo này, **copy toàn bộ** → dán vào SQL Editor → bấm **Run**.
3. Sau khi báo `Success`, mở file [`supabase/02_seed.sql`](02_seed.sql), **copy toàn bộ** → dán vào SQL Editor → bấm **Run** để nạp sẵn:
   - `4` tracks (`general`, `functional`, `functional-finance`, `functional-marketing`)
   - `9` modules · `48` tài liệu gốc · `24` Case Interview (144 bước công khai + 144 đáp án mật) · `24` bộ Aptitude (192 câu công khai + 192 đáp án mật).

---

## Bước 3 — Bật Đăng nhập & Phong quyền Admin cho chính bạn (2 phút)
1. Vào **Authentication → Providers**:
   - **Email** đã bật sẵn (nên tắt *Confirm email* ở **Authentication → Providers → Email** nếu muốn học viên đăng ký là dùng được ngay không cần xác nhận mail).
   - *(Khuyến nghị)* Bật thêm **Google** (dán Client ID / Secret từ Google Cloud Console), và ở **Authentication → URL Configuration**, thêm `https://anhducop0210-byte.github.io/business-case-mastery/` vào **Redirect URLs**.
2. Tự đăng ký tài khoản của chính bạn trên web (hoặc trong **Authentication → Users**), rồi chạy 1 dòng SQL trong **SQL Editor** để phong bạn làm Admin (xem được toàn bộ bảng `v_admin_*` & `analytics_events`):
   ```sql
   UPDATE public.profiles SET role = 'admin' WHERE email = 'email-cua-ban@gmail.com';
   ```

---

## Bước 4 — Dán `url` + `anonKey` vào `supabase-config.js` & Bật Analytics (1 phút)
1. Vào **Project Settings (⚙️) → API** (hoặc **Connect**): copy **Project URL** (`https://xxxx.supabase.co`) và **anon / public key** (KHÔNG dùng `service_role` secret!).
2. Mở file [`supabase-config.js`](../supabase-config.js) ở gốc repo, dán vào:
   ```js
   window.BCM_SUPABASE_CONFIG = {
     url: "https://xxxx.supabase.co",
     anonKey: "eyJhbGciOi..."
   };

   window.BCM_ANALYTICS_CONFIG = {
     cloudflareBeaconToken: "", // Tuỳ chọn: dán token từ Cloudflare Web Analytics (miễn phí, không cookie)
     ga4MeasurementId: "",      // Tuỳ chọn: dán mã G-XXXXXXXXXX từ Google Analytics 4
     enableSupabaseEvents: true // Tự động ghi nhận lượt xem / đọc PDF / giải case vào analytics_events
   };
   ```
3. `git add`, `git commit`, `git push` lên GitHub.

---

## Xem dữ liệu học viên & thống kê ở đâu?
Vào **Supabase → Table Editor / SQL Editor**, chọn schema `public`:
- **`v_admin_user_overview`**: danh sách học viên đăng ký, số module đã xong, số case/quiz đã làm, điểm trung bình, số PDF đã đọc.
- **`v_admin_daily_traffic`**: lượt truy cập theo ngày (session, user đăng nhập, lượt mở PDF, lượt hoàn thành case/quiz).
- **`v_admin_case_performance`**: case nào được giải nhiều nhất, điểm trung bình từng case.
- **Thêm case/tài liệu mới không cần sửa code web:** chỉ cần chèn dòng vào `cases`, `case_steps`, `case_step_answers_secret`, `case_debriefs_secret` trong Supabase Table Editor (hoặc sửa file `data/` rồi chạy lại `python supabase/export_seed.py`).
