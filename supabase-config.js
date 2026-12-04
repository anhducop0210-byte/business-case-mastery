/**
 * Cấu hình Supabase PostgreSQL Backend & Analytics cho Business Case Mastery.
 *
 * - Để trống url/anonKey (""): trang web chạy bình thường bằng dữ liệu tĩnh + localStorage.
 * - Khi muốn bật Backend thật + Database PostgreSQL + Chấm điểm phía Server +
 *   Lưu dữ liệu học viên thật trên Supabase (Free 0đ): làm theo hướng dẫn 5 phút tại
 *   `supabase/SETUP_SUPABASE.md` rồi dán Project URL + Anon Public Key vào đây.
 * - Analytics: hỗ trợ đồng thời Supabase first-party `analytics_events`, Cloudflare Web Analytics
 *   (token miễn phí, không cookie) và Google Analytics 4 (`G-...`).
 */
window.BCM_SUPABASE_CONFIG = {
  url: "https://vvvfjfloavijoeeadist.supabase.co",
  // Publishable key: được phép công khai, dữ liệu được bảo vệ bằng RLS. KHÔNG dán secret key vào đây.
  anonKey: "sb_publishable_oaw4_MtArvpzJT7z8JRWcQ_j5J9p-TS",
  // Đăng nhập chỉ qua Google (provider Email đã tắt trong Supabase)
  googleEnabled: true
};

window.BCM_ANALYTICS_CONFIG = {
  cloudflareBeaconToken: "",
  ga4MeasurementId: "",
  enableSupabaseEvents: true
};
