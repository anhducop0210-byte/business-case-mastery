/**
 * Cấu hình Firebase cho tính năng Đăng nhập Google & đồng bộ Cloud Firestore.
 *
 * - Để nguyên các giá trị rỗng (""): trang web chạy hoàn toàn offline bằng localStorage
 *   (và hỗ trợ chế độ Demo đồng bộ cục bộ để dùng thử).
 * - Khi muốn đồng bộ thật giữa Laptop <-> iPad (100% miễn phí với gói Firebase Spark):
 *   xem hướng dẫn từng bước trong README.md, tạo Web App trên Firebase Console,
 *   rồi dán các giá trị firebaseConfig vào object bên dưới.
 * - Lưu ý: KHÔNG dùng Cloud Functions hay Cloud Run (chỉ dùng SDK client).
 */
window.BCM_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
