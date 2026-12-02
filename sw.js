/* snote2026: 앱 설치(홈 화면 추가)용 최소 서비스워커. 캐시를 하지 않아 항상 최신 index.html과 Supabase 데이터를 사용합니다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  // 같은 사이트의 GET 요청만 처리. Supabase(동기화/사진/녹음)·폰트 등 외부 요청은 브라우저가 직접 처리(오디오 구간 재생 보장)
  if (u.origin !== self.location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
