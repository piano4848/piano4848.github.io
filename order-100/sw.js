/* 12월 개편 안내 — 이전에 설치된 오프라인 저장본(주문서 100선)을 모두 지우고 스스로 등록을 해제합니다. */
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    } catch (e) {}
    try {
      await self.registration.unregister();
    } catch (e) {}
    try {
      await self.clients.claim();
    } catch (e) {}
  })());
});
