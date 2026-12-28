const CACHE_NAME = "pegah-portfolio-v3";

// نام فایل‌ها دقیقاً مطابق فایل‌های موجود در public
const PRECACHE_ASSETS = [
  "/",
  "/manifest.json",
  "/icon-192x192.png",
  "/icon-512x512.png",
];

// ۱. مرحله نصب: کش کردن فایل‌های ضروری
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    }),
  );
  self.skipWaiting();
});

// ۲. مرحله فعال‌سازی: حذف کش‌های قدیمی
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

// ۳. مدیریت واکشی داده‌ها (Fetch)
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // نادیده گرفتن متدهای غیر GET و درخواست‌های خارج از سایت
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  // نادیده گرفتن درخواست‌های محیط دولوپمنت
  if (
    url.pathname.includes("webpack-hmr") ||
    url.pathname.includes("turbopack-hmr")
  ) {
    return;
  }

  // حالت ناوبری بین صفحات (Navigation / Refresh)
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          if (cachedPage) return cachedPage;

          return new Response("شما در وضعیت آفلاین هستید.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }),
    );
    return;
  }

  // برای سایر فایل‌ها (تصاویر، فونت‌ها و فایل‌های استاتیک)
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request)
        .then((networkResponse) => {
          if (
            !networkResponse ||
            networkResponse.status !== 200 ||
            networkResponse.type !== "basic"
          ) {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });

          return networkResponse;
        })
        .catch(() => {
          return new Response("", { status: 408 });
        });
    }),
  );
});
