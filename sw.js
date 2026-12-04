/* Lưu giao diện trên máy để lần mở sau gần như tức thì.
 * Chỉ cache file của chính trang này; tài liệu riêng tư, Supabase và trang quản trị không đụng tới. */
const CACHE = "bcm-shell-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("bcm-shell-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || req.headers.has("range")) return;
  if (/\/docs\/|admin/.test(url.pathname)) return;
  const isPage = req.mode === "navigate" && !url.search && /\/(index\.html)?$/.test(url.pathname);
  const isVersioned = /^\?v=/.test(url.search) || /\/(vendor|icons)\//.test(url.pathname);
  if (!isPage && !isVersioned) return;

  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req);
    // Trang chính: trả bản đã lưu ngay, âm thầm tải bản mới cho lần sau. File có ?v= không bao giờ đổi.
    if (hit && !isPage) return hit;
    const fresh = fetch(req, isPage ? { cache: "no-cache" } : undefined).then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  }));
});
