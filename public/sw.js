const CACHE_NAME = "pegah-portfolio-v1";

// فقط فایل‌هایی که مطمئنیم در پوشه public یا روت وجود دارند
const PRECACHE_ASSETS = [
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

// ۲. مرحله فعال‌سازی: پاک‌کردن کش‌های قدیمی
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

// ۳. مدیریت درخواست‌ها
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // فقط درخواست‌های هم‌مبدأ (همین دامنه) و متد GET را مدیریت کن
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  // درخواست‌های HMR و وب‌پک در حالت توسعه را رد کن
  if (
    url.pathname.startsWith("/_next/webpack-hmr") ||
    url.pathname.includes("hmr")
  ) {
    return;
  }

  // برای صفحات و رفت‌وآمد مرورگر (Navigation): اول شبکه، در صورت قطع بودن صفحه آفلاین
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => {
        return caches.match("/offline");
      }),
    );
    return;
  }

  // برای سایر فایل‌های استاتیک داخلی: اول کش، اگر نبود شبکه و سپس کش کردن آن
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request).then((networkResponse) => {
        // فقط پاسخ‌های معتبر را در کش ذخیره کن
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
      });
    }),
  );
});
