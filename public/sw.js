const CACHE_NAME = "pegah-portfolio-v2";

// فقط فایل‌هایی که مطمئنیم در پوشه public یا روت وجود دارند
const PRECACHE_ASSETS = [
  "/",
  "/offline",
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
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

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // ۱. درخواست‌های غیر GET یا دامنه‌های دیگر را نادیده بگیر
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }
  self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // ۱. درخواست‌های غیر GET و درخواست‌های خارج از سایت خودت نادیده گرفته شوند
    if (request.method !== "GET" || url.origin !== self.location.origin) {
      return;
    }

    // ۲. فقط وب‌سوکت‌های ری‌لود محیط دولوپمنت نادیده گرفته شوند (نه استایل‌ها و فونت‌ها)
    if (
      url.pathname.includes("webpack-hmr") ||
      url.pathname.includes("turbopack-hmr")
    ) {
      return;
    }

    // ۳. حالت جابه‌جایی بین صفحات (Navigation / Refresh):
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
            // اگر اینترنت نبود: اول خود همان صفحه را از کش نشان بده
            const cachedPage = await caches.match(request);
            if (cachedPage) return cachedPage;

            // اگر کش نبود، صفحه اختصاصی آفلاین را نشان بده
            const cachedOffline = await caches.match("/offline");
            return (
              cachedOffline ||
              new Response("شما در وضعیت آفلاین هستید.", {
                status: 503,
                headers: { "Content-Type": "text/plain; charset=utf-8" },
              })
            );
          }),
      );
      return;
    }

    // ۴. برای بقیه فایل‌ها (CSS، فونت‌ها، تصاویر و فایلهای _next/static):
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        // اگر قبلاً در کش بود، فوراً از کش تحویل بده (حتی در حالت آفلاین)
        if (cachedResponse) {
          return cachedResponse;
        }

        // اگر در کش نبود، از شبکه بگیر و نسخه جدیدش را کش کن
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
            // اگر آفلاین بود و فایل هم نبود، ارور خالی بده تا کرش نکند
            return new Response("", { status: 408 });
          });
      }),
    );
  });
});
