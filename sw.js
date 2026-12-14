// 학습 허브 서비스 워커. 페이지·콘텐츠: 네트워크 먼저 (업데이트가 바로 보여요), 오프라인이면 저장된 것.
// 콘텐츠를 바꾸면 CACHE 이름의 숫자를 올려주세요.
const CACHE = 'learnhub-9';
const CORE = ['./', './index.html', './app.js', './pyworker.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './style.css','./i18n.js','./content/u01-thinking.js','./content/u02-python.js','./content/u03-data.js','./content/u04-tools.js','./content/u05-math.js','./content/u06-robot.js','./content/u07-ros.js','./content/u08-ai.js','./content/u09-vision.js','./content/u10-cpp.js','./content/u11-dsa.js','./content/u12-linux.js','./content/u13-ros2pro.js','./content/u14-mlpro.js','./content/u15-edge.js','./content/u16-sensors.js','./content/u17-cpppro.js','./content/u18-aicode.js','./content/u19-prompts.js','./content/u20-rust.js','./content/en/u01.js','./content/en/u02.js','./content/en/u03.js','./content/en/u04.js','./content/en/u05.js','./content/en/u06.js','./content/en/u07.js','./content/en/u08.js','./content/en/u09.js','./content/en/u10.js','./content/en/u11.js','./content/en/u12.js','./content/en/u13.js','./content/en/u14.js','./content/en/u15.js','./content/en/u16.js','./content/en/u17.js','./content/en/u18.js','./content/en/u19.js','./content/en/u20.js',
  './content/m01-linalg.js','./content/m02-prob.js','./content/m03-logic.js','./content/m04-papers.js','./content/m05-physics.js','./content/m06-linalg2.js','./content/en/m01.js','./content/en/m02.js','./content/en/m03.js','./content/en/m04.js','./content/en/m05.js','./content/en/m06.js',
  './content/j01-shell.js','./content/j02-netmeasure.js','./content/j03-cpython.js','./content/j04-testing.js','./content/j05-pyscripts.js','./content/j06-teamtools.js','./content/j07-explain.js','./content/j08-electrical.js','./content/j09-fieldgerman.js','./content/en/j01.js','./content/en/j02.js','./content/en/j03.js','./content/en/j04.js','./content/en/j05.js','./content/en/j06.js','./content/en/j07.js','./content/en/j08.js','./content/en/j09.js','./path.js','./interview.js'];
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
