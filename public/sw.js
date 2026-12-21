const CACHE_NAME = "pegah-portfolio-full-v2"; // نسخه را به v2 ارتقا دادیم تا کش قدیمی پاک شود

// لیست فایل‌هایی که حتماً باید همان اول کش شوند
const PRECACHE_ASSETS = [
  "/",
  "/offline",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

// ۱. نصب و کش کردن فایل‌های اولیه
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_ASSETS.map((asset) => cache.add(asset)),
      );
      await self.skipWaiting();
    }),
  );
});

// ۲. فعال‌سازی و پاکسازی کش‌های قدیمی
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      ),
  );
  self.clients.claim();
});

// ۳. مدیریت درخواست‌ها (Fetch)
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // فقط درخواست‌های GET و هم‌مبدأ را مدیریت کن
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  // نادیده گرفتن درخواست‌های توسعه Next.js (مثل HMR)
  if (
    url.pathname.includes("webpack-hmr") ||
    url.pathname.includes("/_next/webpack-hmr")
  ) {
    return;
  }
  if (url.pathname.startsWith("/api/") || url.hostname === "api.github.com") {
    event.respondWith(fetch(request));
    return;
  }
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      // اگر در کش بود، همان را برگردان
      if (cachedResponse) {
        return cachedResponse;
      }

      // اگر در کش نبود، از شبکه بگیر و در کش ذخیره کن
      return fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // اگر اینترنت قطع بود و درخواست صفحه (Navigate) بود، صفحه آفلاین را نشان بده
          if (request.mode === "navigate") {
            return caches.match("/offline").then((offlineRes) => {
              return offlineRes || caches.match("/");
            });
          }
        });
    }),
  );
});
