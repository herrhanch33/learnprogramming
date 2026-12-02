// 학습 허브 서비스 워커. 페이지·콘텐츠: 네트워크 먼저 (업데이트가 바로 보여요), 오프라인이면 저장된 것.
// 콘텐츠를 바꾸면 CACHE 이름의 숫자를 올려주세요.
const CACHE = 'learnhub-1';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './content/u01-thinking.js','./content/u02-python.js','./content/u03-data.js','./content/u04-tools.js','./content/u05-math.js','./content/u06-robot.js','./content/u07-ros.js','./content/u08-ai.js','./content/u09-vision.js','./content/u10-cpp.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('learnhub-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function keep(req, res) {
  if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 이 앱의 범위 안 파일만 (독일어·말씀 앱은 자기 서비스 워커가 맡아요)
  if (url.origin === location.origin && url.pathname.startsWith(new URL(self.registration.scope).pathname)) {
    e.respondWith(fetch(req).then(r => keep(req, r))
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
    return;
  }
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => keep(req, r))));
  }
});
