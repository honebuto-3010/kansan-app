// ============================
// Mutare Unitatem - Service Worker
// ============================

const CACHE_NAME = "unitatem-cache-v4";

// キャッシュするファイル
const urlsToCache = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.json",

  // CSS
  "./css/style.css",
  "./css/pages.css",

  // JS
  "./js/main.js",
  "./js/length.js",
  "./js/weight.js",
  "./js/capacity.js",
  "./js/screen.js",
  "./js/golden.js",

  // Pages
  "./pages/length.html",
  "./pages/weight.html",
  "./pages/capacity.html",
  "./pages/screen.html",
  "./pages/golden.html",

  // PWAアイコン
  "./images/180-icon.png",
  "./images/192-icon.png",
  "./images/512-icon.png",

  // 機能アイコン
  "./images/icon_000121_64.png",
  "./images/icon_109921_64.png",
  "./images/icon_121911_64.png",
  "./images/icon_134021_64.png",
  "./images/icon_144531_64.png",
  "./images/icon_150381_64.png",

  // favicon
  "./images/favicon.png"
];

// ============================
// インストール時
// ============================
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("キャッシュ作成");
      return cache.addAll(urlsToCache);
    })
  );

  self.skipWaiting();
});

// ============================
// リクエスト処理
// ============================
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {

      // キャッシュがあれば返す
      if (response) {
        return response;
      }

      // ネットワーク取得
      return fetch(event.request)
        .then(networkResponse => {
          return networkResponse;
        })
        .catch(() => {

          // HTMLページならオフラインページ表示
          if (event.request.mode === "navigate") {
            return caches.match("./offline.html");
          }

          return new Response("オフラインです", {
            status: 503,
            statusText: "Offline"
          });
        });
    })
  );
});

// ============================
// 有効化時
// ============================
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log("古いキャッシュ削除:", cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );

  self.clients.claim();
});
