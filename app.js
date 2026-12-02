/* 학습 허브 · 앱 엔진
 * 화면: 오늘 / 배우기 / 독일어 / 말씀 / 나 (아래 탭)
 * 진도는 이 기기의 localStorage 에 저장돼요 (KEY). 나 탭에서 내보내기·가져오기 가능.
 */
'use strict';

/* ---------- 과목(트랙)과 다른 앱 ---------- */
const TRACKS = [
  { id: 'eng', icon: '💻', name: '엔지니어링', sub: '프로그래밍 · AI · 로봇' },
  { id: 'think', icon: '📐', name: '수학·생각', sub: '선형대수 · 공학 수학 · 논리 · 논문', soon: true }
];
// 세 앱이 같은 사이트(herrhanch33.github.io)의 옆 폴더라서 진도를 함께 읽을 수 있어요.
// 이 앱이 /learnprogramming/ 폴더에서 열렸으면 옆 폴더로, 아니면 실제 주소로 열어요.
const SIB = /\/learnprogramming\//.test(location.pathname) ? '../' : 'https://herrhanch33.github.io/';
const SIBLINGS = {
  de: { name: '독일어', icon: '🇩🇪', url: SIB + 'learngerman/', sub: '독일어 놀이터' },
  bible: { name: '말씀', icon: '📖', url: SIB + 'memorizeword/', sub: '말씀암송 놀이터' }
};
const TABS = [
  { id: 'home', icon: '🏠', name: '오늘' },
  { id: 'learn', icon: '🧭', name: '배우기' },
  { id: 'de', icon: '🇩🇪', name: '독일어' },
  { id: 'bible', icon: '📖', name: '말씀' },
  { id: 'me', icon: '🙂', name: '나' }
];

/* ---------- 콘텐츠 색인 ---------- */
const UNITS = LP.units;
const LESSONS = [];           // 추천 순서대로 모든 레슨
const LBY = {};               // lessonId -> lesson
const QBY = {};               // qid -> {q, lesson, unit}
UNITS.forEach((u, ui) => {
  u.n = ui + 1;
  u.lessons.forEach((l, li) => {
    l.unit = u; l.n = li + 1;
    LESSONS.push(l); LBY[l.id] = l;
    l.quiz.forEach((q, qi) => { q.id = l.id + '-' + qi; QBY[q.id] = { q, lesson: l, unit: u }; });
  });
});

/* ---------- 날짜 ---------- */
function dayStr(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function addDays(n, from = new Date()) { const d = new Date(from); d.setDate(d.getDate() + n); return dayStr(d); }
const today = () => dayStr();
const yesterday = () => addDays(-1);

/* ---------- 저장 ---------- */
const KEY = 'learnhub-v1';
function blank() {
  return { v: 1, xp: 0, streak: 0, best: 0, lastDay: null, todayXp: { day: null, xp: 0 }, goal: 40,
    done: {}, doneDay: {}, cards: {}, missions: {}, boss: {}, rot: 0, log: [], tour: 0, updatedAt: 0 };
}
function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (o && typeof o === 'object' && !Array.isArray(o)) return Object.assign(blank(), o);
  } catch (e) { /* 깨진 저장은 무시 */ }
  return blank();
}
let S = load();
function save() { S.updatedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

/* ---------- 레벨 ---------- */
const LV_AT = [0, 50, 120, 220, 350, 520, 740, 1000, 1300, 1650, 2050, 2500, 3000, 3600, 4300, 5100];
const LV_T = ['🔩 나사 하나', '🔌 전선 한 가닥', '🔋 배터리 충전', '🧩 회로 기판', '👀 센서 눈뜸', '🛞 첫 바퀴', '🚶 걸음마 로봇', '🗺️ 길 찾는 로봇',
  '🦾 팔 달린 로봇', '🧠 생각하는 로봇', '👁️ 보는 로봇', '🤝 협동 로봇', '🚀 자율주행 로봇', '🛰️ 로봇 군단 지휘관', '🏆 로봇 엔지니어', '👑 로봇 마스터'];
function lvl(xp = S.xp) { let L = 1; while (L < LV_AT.length && xp >= LV_AT[L]) L++; return L; }
function lvInfo() {
  const L = lvl(), lo = LV_AT[L - 1], hi = LV_AT[L];
  return { L, title: LV_T[L - 1], pct: hi ? Math.round((S.xp - lo) / (hi - lo) * 100) : 100, toNext: hi ? hi - S.xp : 0 };
}
const curStreak = () => (S.lastDay === today() || S.lastDay === yesterday()) ? S.streak : 0;
const todayXp = () => S.todayXp.day === today() ? S.todayXp.xp : 0;

function gain(x, why) {
  if (!x) return;
  const L0 = lvl();
  const t = today();
  if (S.lastDay !== t) {
    S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1;
    S.lastDay = t;
    S.best = Math.max(S.best || 0, S.streak);
    if (S.streak > 1) toast('🔥 ' + S.streak + '일 연속 학습!');
  }
  if (S.todayXp.day !== t) S.todayXp = { day: t, xp: 0 };
  const before = S.todayXp.xp;
  S.todayXp.xp += x; S.xp += x;
  if (before < S.goal && S.todayXp.xp >= S.goal) toast('🎯 오늘 목표 달성!');
  if (lvl() > L0) toast('⬆️ 레벨 업! ' + LV_T[lvl() - 1]);
  S.log.unshift({ t: Date.now(), k: why || '', x });
  S.log = S.log.slice(0, 300);
  save();
}

/* ---------- 간격 반복 (라이트너 상자) ---------- */
const INTERVAL = [0, 1, 2, 4, 7, 15, 30, 60]; // 상자 1~7 → 며칠 뒤
function card(qid) { return S.cards[qid] || (S.cards[qid] = { b: 0, d: null, w: 0, r: 0 }); }
function addToDeck(qid) { const c = card(qid); if (!c.b) { c.b = 1; c.d = addDays(1); } }
function grade(qid, ok, srs) {
  const c = card(qid);
  if (ok) c.r++; else c.w++;
  if (srs && c.b) {
    if (ok) { c.b = Math.min(7, c.b + 1); c.d = addDays(INTERVAL[c.b]); }
    else { c.b = 1; c.d = addDays(1); }
  }
}
function dueList() {
  const t = today();
  return Object.keys(S.cards).filter(id => QBY[id] && S.cards[id].b && S.cards[id].d && S.cards[id].d <= t)
    .sort((a, b) => (S.cards[a].d < S.cards[b].d ? -1 : 1));
}

/* ---------- 진도 계산 ---------- */
const isDone = l => !!S.done[l.id];
function unitStats(u) {
  const n = u.lessons.length, d = u.lessons.filter(isDone).length;
  const stars = u.lessons.reduce((s, l) => s + (S.done[l.id] || 0), 0);
  return { n, d, stars, all: d === n };
}
function unlocked(l) { const i = l.unit.lessons.indexOf(l); return i === 0 || isDone(l.unit.lessons[i - 1]); }
function nextInTrack(tr) { return LESSONS.find(l => l.unit.track === tr && !isDone(l)) || null; }
// 과목을 돌아가며(rotate) 다음 레슨을 고르기
function nextLesson() {
  const open = TRACKS.filter(t => !t.soon && nextInTrack(t.id));
  if (!open.length) return null;
  return nextInTrack(open[S.rot % open.length].id);
}
const doneToday = () => Object.values(S.doneDay || {}).includes(today());

/* ---------- 다른 앱(독일어·말씀) 진도 읽기 ---------- */
function readJSON(k) { try { const o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
function sibling(id) {
  let o = null;
  if (id === 'de') {
    const who = readJSON('deutsch-v1-who');
    const cur = who && typeof who.cur === 'string' ? who.cur : 'a';
    o = readJSON(cur === 'a' ? 'deutsch-v1' : 'deutsch-v1-' + cur);
  } else if (id === 'bible') o = readJSON('malsseum-amsong-v1');
  if (!o) return null;
  const last = typeof o.lastDay === 'string' ? o.lastDay : null;
  const streak = (last === today() || last === yesterday()) ? (+o.streak || 0) : 0;
  return { xp: +o.xp || 0, streak, today: last === today() };
}

/* ---------- 도우미 ---------- */
const $ = s => document.querySelector(s);
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
// **굵게**, `코드`, 줄바꿈
function md(s) {
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
}
const codeBlock = c => c ? '<pre class="code"><code>' + esc(c) + '</code></pre>' : '';
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function stars(n, max = 3) { let s = ''; for (let i = 0; i < max; i++) s += i < n ? '★' : '<span class="off">★</span>'; return '<span class="stars" aria-label="별 ' + n + '개">' + s + '</span>'; }
let toastT = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600);
}
const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
const LOGO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13" r="1.4" fill="currentColor"/><circle cx="15" cy="13" r="1.4" fill="currentColor"/><path d="M2 12v3M22 12v3"/></svg>';

/* ---------- 상태 ---------- */
let tab = 'home';
let view = { name: 'home' };
let Q = null;          // 진행 중인 퀴즈 세션
let sheet = null;      // 열린 아래 시트

/* ---------- 탭 ---------- */
function renderTabs() {
  const due = dueList().length;
  $('#tabbar').innerHTML = TABS.map(t => `<button role="tab" aria-selected="${tab === t.id}" data-act="tab" data-id="${t.id}">
    <span class="ic" aria-hidden="true">${t.icon}</span><span>${t.name}</span>${t.id === 'home' && due && tab !== 'home' ? '<i class="dot" aria-label="복습 있음"></i>' : ''}</button>`).join('');
}
function setTab(id) {
  tab = id;
  const fr = SIBLINGS[id];
  $('#frames').hidden = !fr;
  $('#app').hidden = !!fr;
  if (fr) {
    let f = document.getElementById('fr-' + id);
    if (!f) {
      f = document.createElement('iframe');
      f.id = 'fr-' + id; f.title = fr.sub; f.src = fr.url; f.loading = 'eager';
      f.setAttribute('allow', 'autoplay; clipboard-write');
      $('#frames').appendChild(f);
    }
    document.querySelectorAll('#frames iframe').forEach(x => { x.hidden = x !== f; });
  } else {
    Q = null;
    view = { name: id };
    render(); window.scrollTo(0, 0);
  }
  renderTabs();
}

/* ---------- 화면 그리기 ---------- */
function go(v) { view = v; render(); window.scrollTo(0, 0); if (v.name !== tab && !history.state) history.pushState({ d: 1 }, ''); }
function goBack() {
  if (sheet) { closeSheet(); return; }
  const n = view.name;
  if (n === 'lesson' || n === 'boss') { Q = null; go(view.from === 'home' ? { name: 'home' } : { name: 'unit', id: view.unitId }); }
  else if (n === 'review') { Q = null; go({ name: 'home' }); }
  else if (n === 'unit') go({ name: 'learn' });
  else go({ name: tab });
}
function render() {
  const n = view.name;
  const html = n === 'home' ? vHome() : n === 'learn' ? vLearn() : n === 'unit' ? vUnit() : n === 'me' ? vMe()
    : (n === 'lesson' || n === 'review' || n === 'boss') ? vSession() : vHome();
  $('#app').innerHTML = html;
  const inp = $('#typein'); if (inp && !inp.disabled) inp.focus();
}
function topBar(title, back) {
  if (!back) return `<header class="top"><div class="logo" aria-hidden="true">${LOGO}</div><h1>${esc(title)}</h1><span class="spacer"></span>
    <span class="chip" title="연속 학습">🔥 ${curStreak()}일</span></header>`;
  return `<header class="top"><button class="backbtn" data-act="back" aria-label="뒤로">${BACK}뒤로</button><span class="vtitle">${esc(title)}</span></header>`;
}

/* ----- 오늘 ----- */
function vHome() {
  const li = lvInfo(), due = dueList().length, nx = nextLesson(), tx = todayXp();
  const gpct = Math.min(100, Math.round(tx / S.goal * 100));
  const total = LESSONS.length, dn = LESSONS.filter(isDone).length;
  let h = topBar('학습 허브');
  h += `<section class="hero pop"><h2>${esc(li.title)}</h2><div class="muted">Lv.${li.L} · ${S.xp.toLocaleString()} XP${li.toNext ? ` · 다음 레벨까지 ${li.toNext} XP` : ''}</div>
    <div class="bar" aria-hidden="true"><i style="width:${li.pct}%"></i></div>
    <div class="stats"><div class="stat"><b>🔥 ${curStreak()}</b><span>연속 일수</span></div>
    <div class="stat"><b>${tx}<span style="font-size:14px;opacity:.7">/${S.goal}</span></b><span>오늘 XP</span></div>
    <div class="stat"><b>${dn}<span style="font-size:14px;opacity:.7">/${total}</span></b><span>완료 레슨</span></div></div>
    <div class="tiny" style="color:inherit;opacity:.8;margin:10px 0 0">🎯 오늘 목표 ${tx >= S.goal ? '달성!' : `${S.goal - tx} XP 남음`}</div>
    <div class="bar thin" aria-label="오늘 목표 ${gpct}%"><i style="width:${gpct}%"></i></div></section>`;
  if (due || nx) {
    const sub = [due ? `복습 ${Math.min(due, 10)}문제` : '', nx ? `새 레슨: ${nx.title}` : ''].filter(Boolean).join(' → ');
    h += `<button class="cta" data-act="daily"><span class="big" aria-hidden="true">▶️</span><span><span class="cta-main">오늘의 학습 시작</span><span class="cta-sub">${esc(sub)}</span></span></button>`;
  } else {
    h += `<div class="card">🎉 준비된 레슨을 모두 끝냈어요! 복습이 생기면 여기에 나타나요.</div>`;
  }
  if (due && nx) h += `<button class="cta second" data-act="review"><span class="big" aria-hidden="true">🔁</span><span><span class="cta-main">복습만 하기</span><span class="cta-sub">오늘 다시 볼 문제 ${due}개</span></span></button>`;

  // 오늘 할 일: 과목을 돌아가며
  const de = sibling('de'), bi = sibling('bible');
  const todo = (on, icon, t, m, act, id) => `<button class="todo${on ? ' on' : ''}" data-act="${act}" data-id="${id || ''}"><span class="ck" aria-hidden="true">${on ? '✓' : ''}</span>
    <span class="main"><span class="t">${icon} ${esc(t)}</span><span class="m">${esc(m)}</span></span><span aria-hidden="true">›</span></button>`;
  h += `<h2 class="secttl">오늘 할 일</h2><div class="card" style="padding:4px 12px">`;
  h += todo(doneToday(), '💻', '엔지니어링 레슨 1개', nx ? `다음: 월드 ${nx.unit.n} · ${nx.title}` : '모두 완료!', 'daily');
  h += todo(de && de.today, '🇩🇪', '독일어 5분', de ? `${de.xp.toLocaleString()} XP · 🔥 ${de.streak}일` : '독일어 놀이터 열기', 'tab', 'de');
  h += todo(bi && bi.today, '📖', '말씀 한 구절', bi ? `${bi.xp.toLocaleString()} XP · 🔥 ${bi.streak}일` : '말씀암송 놀이터 열기', 'tab', 'bible');
  h += `</div>`;

  if (nx) {
    h += `<h2 class="secttl">지금 배우는 월드</h2>`;
    const u = nx.unit, st = unitStats(u);
    h += `<button class="wrow" data-act="unit" data-id="${u.id}"><span class="ico" aria-hidden="true">${u.icon}</span><span class="main"><span class="t">${u.n}. ${esc(u.title)}</span>
      <span class="m">${esc(u.why)}</span><span class="bar thin"><i style="width:${Math.round(st.d / st.n * 100)}%"></i></span></span><span class="side">${st.d}/${st.n}</span></button>`;
  }
  if (!S.tour) {
    h += `<div class="card"><b>👋 처음 오셨네요!</b><p class="muted">매일 <b>오늘의 학습</b> 버튼 하나만 누르면 돼요. 복습 → 새 레슨 순서로, 하루 10분.
      어려운 문제는 <b>🤖 AI에게 물어보기</b>로 Claude나 Gemini에게 바로 물어볼 수 있어요. 아래 탭으로 독일어와 말씀도 이어서 해요.</p>
      <button class="ghost" data-act="tourOk">알겠어요</button></div>`;
  }
  return h;
}

/* ----- 배우기 ----- */
function vLearn() {
  const tr = view.track || 'eng';
  let h = topBar('배우기');
  h += `<div class="tabs" role="group" aria-label="과목">` + TRACKS.map(t => `<button aria-pressed="${t.id === tr}" data-act="track" data-id="${t.id}">${t.icon} ${esc(t.name)}</button>`).join('') + `</div>`;
  const T = TRACKS.find(t => t.id === tr);
  if (T.soon) {
    return h + `<div class="card"><b>📐 수학·생각 트랙은 준비 중이에요</b><p class="muted">다음 업데이트에서 이 순서로 열려요:</p>
      <ol class="muted"><li>선형대수 (벡터, 행렬, 고유값, 좌표 변환)</li><li>공학 수학 (미분·적분, 최적화)</li><li>확률·통계 (분포, 베이즈, 칼만 필터의 직관)</li>
      <li>논리적 사고 (문제 쪼개기, 가설과 검증, 디버깅 사고법)</li><li>논문 읽기·쓰기 (구조, 3단계 읽기, 기술 영어)</li></ol>
      <p class="muted">그동안 엔지니어링 월드 5 「로봇을 위한 쉬운 수학」에서 기초를 먼저 다질 수 있어요.</p></div>`;
  }
  const nx = nextInTrack(tr);
  h += `<p class="muted">${esc(T.sub)} · 위에서부터 차례로 하면 가장 쉬워요. 어느 월드든 바로 시작할 수 있어요.</p><ul class="list">`;
  UNITS.filter(u => u.track === tr).forEach(u => {
    const st = unitStats(u), isNext = nx && nx.unit === u;
    h += `<li><button class="wrow${isNext ? ' next' : ''}" data-act="unit" data-id="${u.id}"><span class="ico" aria-hidden="true">${u.icon}</span>
      <span class="main"><span class="t">${u.n}. ${esc(u.title)}</span><span class="m">${esc(u.en)}</span>
      <span class="bar thin"><i style="width:${Math.round(st.d / st.n * 100)}%"></i></span></span>
      <span class="side">${st.d}/${st.n}${S.boss[u.id] >= 80 ? '<br>🏅' : ''}</span></button></li>`;
  });
  return h + '</ul>';
}

function vUnit() {
  const u = UNITS.find(x => x.id === view.id);
  const st = unitStats(u);
  let h = topBar(`${u.icon} ${u.title}`, true);
  h += `<div class="card"><b>${esc(u.en)}</b><p class="muted" style="margin:4px 0 0">${esc(u.why)}</p>
    <div class="bar thin"><i style="width:${Math.round(st.d / st.n * 100)}%"></i></div><div class="tiny">레슨 ${st.d}/${st.n} · 별 ${st.stars}/${st.n * 3}</div></div><ul class="list">`;
  u.lessons.forEach(l => {
    const un = unlocked(l), d = S.done[l.id] || 0;
    const isNext = un && !d;
    h += `<li><button class="wrow${un ? '' : ' locked'}${isNext ? ' next' : ''}${d ? ' done' : ''}" data-act="lesson" data-id="${l.id}" ${un ? '' : 'aria-disabled="true"'}>
      <span class="ico" aria-hidden="true">${un ? (d ? '✅' : '▶️') : '🔒'}</span><span class="main"><span class="t">${u.n}-${l.n}. ${esc(l.title)}</span><span class="m">${esc(l.en)}${S.missions[l.id] ? ' · 미션 ✓' : ''}</span></span>
      <span class="side">${d ? stars(d) : ''}</span></button></li>`;
  });
  const b = S.boss[u.id];
  h += `<li><button class="wrow${st.all ? '' : ' locked'}" data-act="boss" data-id="${u.id}"><span class="ico" aria-hidden="true">${st.all ? '👾' : '🔒'}</span>
    <span class="main"><span class="t">보스전</span><span class="m">${st.all ? '월드 전체에서 10문제 · 80% 이상이면 배지' : '모든 레슨을 끝내면 열려요'}</span></span>
    <span class="side">${b != null ? (b >= 80 ? '🏅 ' : '') + b + '%' : ''}</span></button></li></ul>`;
  return h;
}

/* ----- 나 ----- */
function vMe() {
  const li = lvInfo();
  const boxes = [0, 0, 0, 0, 0, 0, 0, 0];
  Object.values(S.cards).forEach(c => { if (c.b) boxes[c.b]++; });
  const deck = boxes.reduce((a, b) => a + b, 0);
  let h = topBar('나의 기록');
  h += `<section class="hero"><h2>${esc(li.title)}</h2><div class="muted">Lv.${li.L} · ${S.xp.toLocaleString()} XP · 최고 연속 ${S.best || 0}일</div>
    <div class="stats"><div class="stat"><b>${LESSONS.filter(isDone).length}</b><span>완료 레슨</span></div>
    <div class="stat"><b>${Object.keys(S.missions).length}</b><span>완료 미션</span></div>
    <div class="stat"><b>${Object.values(S.boss).filter(x => x >= 80).length}</b><span>보스 배지</span></div></div></section>`;
  h += `<h2 class="secttl">하루 목표</h2><div class="seg" role="group" aria-label="하루 목표">` +
    [[20, '가볍게'], [40, '보통'], [60, '열심히']].map(([g, n]) => `<button aria-pressed="${S.goal === g}" data-act="goal" data-id="${g}">${n}<br><small>${g} XP</small></button>`).join('') + `</div>`;
  h += `<h2 class="secttl">복습 상자</h2><div class="card"><div class="muted">문제를 맞힐 때마다 다음 상자로 이동해요. 상자가 높을수록 오래 기억하는 문제예요.</div>
    <div class="row" style="margin-top:8px">${[1, 2, 3, 4, 5, 6, 7].map(b => `<span class="tag">${b}상자 ${boxes[b]}</span>`).join('')}</div>
    <div class="tiny">전체 ${deck}문제 · 오늘 복습 ${dueList().length}문제</div></div>`;
  h += `<h2 class="secttl">🤖 AI 튜터에게 내 실력 알려주기</h2><div class="card"><p class="muted" style="margin-top:0">내가 어디까지 배웠고 무엇을 자주 틀리는지 정리한 <b>학습 프로필</b>이에요.
    Claude, Gemini, 홈랩 AI에게 붙여넣으면 내 수준에 맞춰 설명하고 다음 공부를 추천해줘요.</p>
    <button class="primary" data-act="profile">학습 프로필 만들기</button></div>`;
  h += `<h2 class="secttl">진도 옮기기</h2><div class="card"><p class="muted" style="margin-top:0">진도는 이 기기에 저장돼요. 다른 폰으로 옮길 땐 내보낸 글을 그쪽에서 가져오기 하세요.</p>
    <div class="row"><button class="ghost" style="flex:1" data-act="export">내보내기</button><button class="ghost" style="flex:1" data-act="import">가져오기</button></div></div>`;
  h += `<h2 class="secttl">다른 앱</h2><div class="card">` + Object.values(SIBLINGS).map(x => `<a class="link" href="${x.url}" target="_blank" rel="noopener">${x.icon} ${esc(x.sub)} 새 창으로 열기 ↗</a>`).join('<br>') + `</div>`;
  h += `<div class="foot muted">📚 <a class="link" href="https://github.com/herrhanch33/learnprogramming/blob/main/CURRICULUM.md" target="_blank" rel="noopener">학습 플랜 보기</a> ·
    <button class="link danger" data-act="reset">진도 초기화</button></div>`;
  return h;
}

/* ---------- 퀴즈 세션 ---------- */
function startLesson(id, from) {
  const l = LBY[id]; if (!l) return;
  Q = { kind: 'lesson', lesson: l, phase: 'learn', card: 0, items: l.quiz.map(q => ({ q, retry: false })), i: 0, miss: 0, combo: 0, xp: 0, missed: {} };
  go({ name: 'lesson', id, unitId: l.unit.id, from });
}
function startReview(then) {
  const ids = dueList().slice(0, 10);
  if (!ids.length) { if (then) startLesson(then.id, 'home'); return; }
  Q = { kind: 'review', phase: 'quiz', items: shuffle(ids).map(id => ({ q: QBY[id].q, retry: false })), i: 0, miss: 0, combo: 0, xp: 0, missed: {}, then };
  go({ name: 'review' });
}
function startBoss(uid) {
  const u = UNITS.find(x => x.id === uid);
  if (!unitStats(u).all) { toast('🔒 모든 레슨을 끝내면 열려요'); return; }
  const all = u.lessons.flatMap(l => l.quiz);
  Q = { kind: 'boss', unit: u, phase: 'quiz', items: shuffle(all).slice(0, 10).map(q => ({ q, retry: false })), i: 0, miss: 0, combo: 0, xp: 0, missed: {}, right: 0 };
  go({ name: 'boss', unitId: uid });
}
function startDaily() {
  const nx = nextLesson();
  if (dueList().length) startReview(nx); else if (nx) startLesson(nx.id, 'home');
}

function prepQ(it) {
  // 보기 섞기 등, 문제를 낼 때마다 새로
  const q = it.q;
  it.ans = null; it.picked = [];
  if (q.t === 'mc' || q.t === 'fill') it.perm = shuffle(q.o.map((_, i) => i));
  if (q.t === 'order') { let p; do { p = shuffle(q.lines.map((_, i) => i)); } while (q.lines.length > 1 && p.every((v, i) => q.lines[v] === q.lines[i])); it.perm = p; }
}
function cur() { return Q.items[Q.i]; }

function vSession() {
  if (!Q) { return vHome(); }
  if (Q.phase === 'learn') return vLearnCard();
  if (Q.phase === 'done') return vResult();
  const it = cur(); if (!it.prepped) { prepQ(it); it.prepped = true; }
  const q = it.q, meta = QBY[q.id];
  const total = Q.items.length, pct = Math.round(Q.i / total * 100);
  const title = Q.kind === 'lesson' ? `${Q.lesson.unit.n}-${Q.lesson.n}. ${Q.lesson.title}` : Q.kind === 'boss' ? `👾 보스전 · ${Q.unit.title}` : '🔁 복습';
  let h = topBar(title, true);
  h += `<div class="prog" aria-label="진행 ${pct}%"><i style="width:${pct}%"></i></div>`;
  h += `<div class="qhead"><span class="pill">${Q.i + 1} / ${total}</span>${Q.combo >= 2 ? `<span class="pill">🔥 콤보 ${Q.combo}</span>` : ''}${it.retry ? '<span class="pill">다시 도전</span>' : ''}
    ${Q.kind !== 'lesson' ? `<span class="tiny">${meta.unit.icon} ${esc(meta.lesson.title)}</span>` : ''}</div>`;
  h += `<div class="lcard pop">`;
  const TYPE = { mc: '고르기', fill: '빈칸 채우기', tf: 'O / X', order: '순서 맞추기', bug: '버그 찾기', type: '직접 입력' };
  h += `<div class="qtype">${TYPE[q.t] || ''}${q.code && (q.t === 'mc') ? ' · 코드 읽기' : ''}</div><div class="qtext">${md(q.q)}</div>${codeBlock(q.code)}`;
  const A = it.ans != null; // 답했나
  if (q.t === 'mc' || q.t === 'fill') {
    h += `<div class="opts">` + it.perm.map(oi => {
      let cls = '';
      if (A) { if (oi === q.a) cls = ' good'; else if (oi === it.ans) cls = ' wrong'; }
      return `<button class="opt${cls}" data-act="pick" data-id="${oi}" ${A ? 'disabled' : ''}>${md(q.o[oi])}</button>`;
    }).join('') + `</div>`;
  } else if (q.t === 'tf') {
    const c = v => A ? (v === q.a ? ' good' : (v === it.ans ? ' wrong' : '')) : '';
    h += `<div class="ansrow"><button class="${c(true)}" data-act="pick" data-id="1" ${A ? 'disabled' : ''} aria-label="맞다">O</button>
      <button class="${c(false)}" data-act="pick" data-id="0" ${A ? 'disabled' : ''} aria-label="틀리다">X</button></div>`;
  } else if (q.t === 'bug') {
    h += `<div class="lines">` + q.lines.map((ln, i) => {
      let cls = ''; if (A) { if (i === q.a) cls = ' good'; else if (i === it.ans) cls = ' wrong'; }
      return `<button class="ln${cls}" data-act="pick" data-id="${i}" ${A ? 'disabled' : ''}><span class="no">${i + 1}</span><span>${esc(ln)}</span></button>`;
    }).join('') + `</div>`;
  } else if (q.t === 'order') {
    const isCode = q.lines.some(s => /[=()\[\]:;{}]|^\s/.test(s));
    const lc = isCode ? 'ln' : 'ln txt';
    h += `<div class="slot" aria-label="내가 쌓은 순서">` + it.picked.map((pi, k) => {
      let cls = ''; if (A) cls = q.lines[pi] === q.lines[k] ? ' good' : ' wrong';
      return `<button class="${lc}${cls}" data-act="unpick" data-id="${k}" ${A ? 'disabled' : ''}><span class="no">${k + 1}</span><span>${esc(q.lines[pi])}</span></button>`;
    }).join('') + `</div>`;
    if (!A) {
      h += `<div class="lines">` + it.perm.filter(pi => !it.picked.includes(pi)).map(pi => `<button class="${lc}" data-act="place" data-id="${pi}"><span>${esc(q.lines[pi])}</span></button>`).join('') + `</div>`;
      h += `<button class="primary" data-act="checkOrder" ${it.picked.length === q.lines.length ? '' : 'disabled'}>확인</button>`;
    } else if (!it.ok) {
      h += `<div class="tiny">정답 순서</div>` + codeBlock(q.lines.join('\n'));
    }
  } else if (q.t === 'type') {
    h += `<form data-act="typeForm"><input id="typein" class="typein" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
      aria-label="답 입력" value="${esc(it.typed || '')}" ${A ? 'disabled' : ''}>${A ? '' : '<button class="primary" type="submit">확인</button>'}</form>`;
  }
  if (A) {
    const right = it.ok;
    let ansTxt = '';
    if (!right) {
      if (q.t === 'mc' || q.t === 'fill') ansTxt = '정답: ' + md(q.o[q.a]);
      else if (q.t === 'tf') ansTxt = '정답: ' + (q.a ? 'O' : 'X');
      else if (q.t === 'bug') ansTxt = '정답: ' + (q.a + 1) + '번 줄';
      else if (q.t === 'type') ansTxt = '정답: <code>' + esc(q.a[0]) + '</code>';
    }
    h += `<div class="fb ${right ? 'ok' : 'bad'}"><b class="h">${right ? (it.gain ? `정답! +${it.gain} XP` : '정답!') : '아쉬워요'}</b>${ansTxt ? ansTxt + '<br>' : ''}${md(q.ex || '')}
      ${!right && Q.kind !== 'boss' ? '<div class="tiny">이 문제는 끝에서 한 번 더 나와요.</div>' : ''}
      <div><button class="askbtn" data-act="ask">🤖 AI에게 물어보기</button></div></div>`;
    h += `<button class="primary" data-act="next">${Q.i + 1 < Q.items.length ? '다음' : '결과 보기'}</button>`;
  }
  h += `</div>`;
  return h;
}

function vLearnCard() {
  const l = Q.lesson, c = l.learn[Q.card], n = l.learn.length;
  let h = topBar(`${l.unit.n}-${l.n}. ${l.title}`, true);
  h += `<div class="prog"><i style="width:${Math.round(Q.card / (n + 1) * 100)}%"></i></div>`;
  h += `<div class="qhead"><span class="pill">개념 ${Q.card + 1} / ${n}</span><span class="tiny">${esc(l.en)}</span></div>`;
  h += `<article class="lcard pop"><h2>${md(c.h)}</h2>${c.b ? `<div class="body">${md(c.b)}</div>` : ''}${codeBlock(c.code)}
    ${c.tip ? `<div class="tipbox">💡 ${md(c.tip)}</div>` : ''}
    <button class="askbtn" data-act="askCard">🤖 더 쉽게 설명해줘</button></article>`;
  h += `<div class="navrow"><button class="ghost" data-act="cardPrev" ${Q.card ? '' : 'disabled'}>이전</button>
    <button class="primary" style="margin-top:8px" data-act="cardNext">${Q.card + 1 < n ? '다음' : '퀴즈 시작 ✏️'}</button></div>`;
  return h;
}

function vResult() {
  let h = topBar(Q.kind === 'review' ? '복습 완료' : Q.kind === 'boss' ? '보스전 결과' : '레슨 완료', true);
  h += `<div class="lcard result pop">`;
  if (Q.kind === 'lesson') {
    const l = Q.lesson, st = Q.stars;
    h += `<div class="emo">${st === 3 ? '🏆' : st === 2 ? '🎉' : '👍'}</div><h2>${esc(l.title)} 완료!</h2>${stars(st)}
      <p class="muted">+${Q.xp} XP · 실수 ${Q.miss}번</p>`;
    if (l.mission) {
      const md0 = !!S.missions[l.id];
      h += `<div class="mission"><b>🛠️ 오늘의 미션</b><p style="margin:6px 0">${md(l.mission)}</p>
        <button class="${md0 ? 'ghost' : 'primary'}" data-act="mission" data-id="${l.id}" ${md0 ? 'disabled' : ''}>${md0 ? '미션 완료 ✓' : '해봤어요! (+5 XP)'}</button></div>`;
    }
    const nx = nextLesson();
    if (nx && nx.unit === l.unit) h += `<button class="primary" data-act="lesson" data-id="${nx.id}">다음 레슨: ${esc(nx.title)}</button>`;
    else if (unitStats(l.unit).all && S.boss[l.unit.id] == null) h += `<button class="primary" data-act="boss" data-id="${l.unit.id}">👾 보스전 도전!</button>`;
    else if (nx) h += `<button class="primary" data-act="lesson" data-id="${nx.id}">다음: ${esc(nx.unit.title)} · ${esc(nx.title)}</button>`;
    h += `<button class="ghost" data-act="home">오늘 화면으로</button>`;
  } else if (Q.kind === 'review') {
    const tot = Q.items.filter(x => !x.retry).length;
    h += `<div class="emo">🔁</div><h2>복습 끝!</h2><p class="muted">${tot}문제 중 ${tot - Object.keys(Q.missed).length}문제 한 번에 정답 · +${Q.xp} XP</p>`;
    if (Q.then) h += `<button class="primary" data-act="lesson" data-id="${Q.then.id}">이어서 새 레슨: ${esc(Q.then.title)}</button>`;
    h += `<button class="ghost" data-act="home">오늘 화면으로</button>`;
  } else {
    const pct = Q.pct, pass = pct >= 80;
    h += `<div class="emo">${pass ? '🏅' : '👾'}</div><h2>${pass ? '보스 격파!' : '아깝다!'}</h2><p class="muted">${Q.right}/${Q.items.length} 정답 (${pct}%) · +${Q.xp} XP</p>
      <p class="muted">${pass ? `「${esc(Q.unit.title)}」 배지를 얻었어요.` : '80% 이상이면 배지! 틀린 문제는 복습 상자에 넣어뒀어요.'}</p>
      <button class="primary" data-act="boss" data-id="${Q.unit.id}">다시 도전</button><button class="ghost" data-act="home">오늘 화면으로</button>`;
  }
  return h + `</div>`;
}

/* ---------- 답 처리 ---------- */
function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, ' '); }
function answer(val) {
  const it = cur(), q = it.q;
  if (it.ans != null) return;
  let ok;
  if (q.t === 'mc' || q.t === 'fill' || q.t === 'bug') { it.ans = +val; ok = it.ans === q.a; }
  else if (q.t === 'tf') { it.ans = val === '1'; ok = it.ans === q.a; }
  else if (q.t === 'order') { it.ans = 1; ok = it.picked.every((pi, k) => q.lines[pi] === q.lines[k]); }
  else if (q.t === 'type') { it.typed = val; it.ans = val; ok = q.a.some(a => norm(a) === norm(val)); }
  it.ok = ok;
  it.gain = 0;
  const first = !it.retry;
  if (ok) {
    Q.combo++;
    if (first) { it.gain = 2; if (Q.combo % 3 === 0) it.gain += 3; }
    if (Q.kind === 'boss') Q.right++;
  } else {
    Q.combo = 0; Q.miss++; Q.missed[q.id] = 1;
    if (Q.kind !== 'boss') Q.items.push({ q, retry: true });
  }
  // 기록: 복습·보스는 상자를 옮기고, 레슨은 끝날 때 상자에 넣어요
  if (first) grade(q.id, ok, Q.kind !== 'lesson');
  if (!ok && Q.kind === 'boss') { addToDeck(q.id); const c = card(q.id); c.b = 1; c.d = addDays(1); }
  if (it.gain) { Q.xp += it.gain; gain(it.gain, Q.kind); }
  else save();
  render();
  try { if (navigator.vibrate) navigator.vibrate(ok ? 15 : [30, 40, 30]); } catch (e) { }
}
function nextQ() {
  if (Q.i + 1 < Q.items.length) { Q.i++; render(); window.scrollTo(0, 0); return; }
  finish();
}
function finish() {
  if (Q.kind === 'lesson') {
    const l = Q.lesson;
    Q.stars = Q.miss === 0 ? 3 : Q.miss <= 2 ? 2 : 1;
    const firstTime = !S.done[l.id];
    S.done[l.id] = Math.max(S.done[l.id] || 0, Q.stars);
    S.doneDay[l.id] = today();
    l.quiz.forEach(q => addToDeck(q.id));
    if (firstTime) S.rot = (S.rot || 0) + 1;
    const bonus = firstTime ? 10 + (Q.stars === 3 ? 5 : 0) : 3;
    Q.xp += bonus; gain(bonus, 'lesson');
  } else if (Q.kind === 'boss') {
    Q.pct = Math.round(Q.right / Q.items.length * 100);
    const prev = S.boss[Q.unit.id];
    S.boss[Q.unit.id] = Math.max(prev || 0, Q.pct);
    const bonus = Q.pct >= 80 ? (prev >= 80 ? 10 : 30) : 5;
    Q.xp += bonus; gain(bonus, 'boss');
  } else {
    save();
  }
  Q.phase = 'done'; render(); window.scrollTo(0, 0); renderTabs();
}

/* ---------- AI에게 물어보기 ---------- */
function profileLine() {
  const dn = LESSONS.filter(isDone).length;
  const nx = nextLesson();
  return `(내 진도: 레슨 ${dn}/${LESSONS.length} 완료, Lv.${lvl()}${nx ? `, 지금 「${nx.unit.title}」 월드 공부 중` : ''})`;
}
const ME = '나는 로봇 회사에서 일하는 신입 엔지니어고, 프로그래밍·AI·로봇 기초를 처음부터 다지는 중이야.';
function promptForQ(it) {
  const q = it.q, m = QBY[q.id];
  let s = `${ME} ${profileLine()}\n\n「${m.unit.title} › ${m.lesson.title}」 레슨의 문제야.\n\n문제: ${q.q.replace(/\*\*/g, '')}\n`;
  if (q.code) s += `\n코드:\n${q.code}\n`;
  if (q.o) s += `\n보기: ${q.o.map((o, i) => `(${i + 1}) ${o}`).join('  ')}\n`;
  if (q.lines) s += `\n줄들:\n${q.lines.map((x, i) => `${i + 1}: ${x}`).join('\n')}\n`;
  const right = q.t === 'tf' ? (q.a ? 'O (맞다)' : 'X (틀리다)') : q.t === 'type' ? q.a[0] : q.t === 'bug' ? `${q.a + 1}번 줄` : q.t === 'order' ? '위에 적힌 순서 그대로' : q.o[q.a];
  s += `정답: ${right}\n`;
  if (it.ans != null && !it.ok) {
    const mine = q.t === 'tf' ? (it.ans ? 'O' : 'X') : q.t === 'type' ? it.typed : q.t === 'bug' ? `${it.ans + 1}번 줄` : q.t === 'order' ? it.picked.map(pi => q.lines[pi]).join(' → ') : q.o[it.ans];
    s += `내가 고른 답: ${mine} (틀렸어)\n`;
  }
  s += `해설: ${(q.ex || '').replace(/\*\*/g, '')}\n\n`;
  s += `이 개념을 아주 쉬운 비유로 다시 설명해주고, ${it.ok === false ? '내가 왜 헷갈렸을지 짚어주고, ' : ''}실제 로봇·카메라 코드에서 어떻게 쓰이는지 예를 하나 들어줘. 마지막에 비슷한 연습 문제 2개를 내주고 내가 답하면 채점해줘. 한국어로, 기술 용어는 영어를 같이 적어줘.`;
  return s;
}
function promptForCard() {
  const l = Q.lesson, c = l.learn[Q.card];
  const body = [c.b, c.code ? `\n${c.code}` : '', c.tip ? `\n(팁) ${c.tip}` : ''].join('').replace(/\*\*/g, '');
  return `${ME} ${profileLine()}\n\n「${l.unit.title} › ${l.title}」 레슨에서 이 개념을 배우고 있어.\n\n[${c.h}]\n${body}\n\n이걸 중학생도 알 수 있게 일상 비유로 더 쉽게 설명해주고, 실제 로봇 회사 코드에서 어디에 나오는지 예를 들어줘. 마지막에 내가 이해했는지 확인하는 질문 2개를 내줘. 한국어로, 기술 용어는 영어를 같이 적어줘.`;
}
function profileMd() {
  const li = lvInfo();
  let s = `# 내 학습 프로필 (${today()})\n\n${ME}\n목표: 회사의 로봇·카메라(비전) 코드를 읽고 이해하고 고칠 수 있게 되기.\n\n`;
  s += `- 레벨: Lv.${li.L} ${li.title.replace(/^\S+\s/, '')} · ${S.xp} XP\n- 연속 학습: ${curStreak()}일 (최고 ${S.best || 0}일)\n- 완료 레슨: ${LESSONS.filter(isDone).length}/${LESSONS.length}\n\n## 월드별 진도\n`;
  UNITS.forEach(u => {
    const st = unitStats(u);
    s += `- ${u.n}. ${u.title} (${u.en}): 레슨 ${st.d}/${st.n}, 별 ${st.stars}/${st.n * 3}${S.boss[u.id] != null ? `, 보스전 ${S.boss[u.id]}%` : ''}\n`;
  });
  const weak = Object.entries(S.cards).filter(([id, c]) => QBY[id] && c.w > 0).sort((a, b) => (b[1].w - b[1].r * 0.5) - (a[1].w - a[1].r * 0.5)).slice(0, 12);
  s += `\n## 자주 틀린 문제 (약한 부분)\n`;
  if (!weak.length) s += `- 아직 없음\n`;
  weak.forEach(([id, c]) => { const m = QBY[id]; s += `- [${m.unit.title} › ${m.lesson.title}] ${m.q.q.replace(/\*\*/g, '')} (틀림 ${c.w}번, 맞음 ${c.r}번)\n`; });
  const strong = LESSONS.filter(l => S.done[l.id] === 3).map(l => l.title);
  if (strong.length) s += `\n## 잘하는 부분 (별 3개 레슨)\n- ${strong.slice(-15).join(', ')}\n`;
  const nx = nextLesson();
  s += `\n## 다음에 배울 것\n- ${nx ? `${nx.unit.title} › ${nx.title} (${nx.en})` : '엔지니어링 트랙 완료'}\n`;
  const de = sibling('de'), bi = sibling('bible');
  if (de || bi) {
    s += `\n## 다른 공부\n`;
    if (de) s += `- 독일어: ${de.xp} XP, 연속 ${de.streak}일\n`;
    if (bi) s += `- 말씀암송: ${bi.xp} XP, 연속 ${bi.streak}일\n`;
  }
  s += `\n---\n이 프로필을 보고 (1) 내 수준을 한 문단으로 진단하고, (2) 약한 부분을 쉬운 비유로 다시 설명하고, (3) 이번 주에 해볼 작은 실습 3개를 추천해줘. 한국어로, 기술 용어는 영어 병기.`;
  return s;
}
function openAsk(text, title) {
  sheet = { kind: 'ask', text, title };
  renderSheet();
}
function renderSheet() {
  const el = $('#sheet');
  if (!sheet) { el.innerHTML = ''; return; }
  let h = `<div class="sheetbg" data-act="sheetBg"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(sheet.title)}">`;
  h += `<div class="row"><h3>${esc(sheet.title)}</h3><span class="spacer"></span><button class="backbtn" data-act="closeSheet" aria-label="닫기">닫기</button></div>`;
  if (sheet.kind === 'ask') {
    h += `<p class="muted" style="margin-top:0">질문을 만들어 뒀어요. 고쳐도 돼요. Claude는 질문이 바로 들어가고, 다른 AI는 복사한 뒤 붙여넣어요.</p>
      <textarea id="asktext" aria-label="AI에게 보낼 질문">${esc(sheet.text)}</textarea>
      <button class="primary" data-act="toClaude">Claude에게 물어보기</button>
      <button class="ghost" data-act="toGemini">복사하고 Gemini 열기</button>
      <button class="ghost" data-act="copyAsk">복사만 하기 (홈랩 AI 등)</button>
      <p class="tiny">홈랩 AI 바로 연결은 다음 업데이트에서 추가할게요.</p>`;
  } else if (sheet.kind === 'export') {
    h += `<p class="muted" style="margin-top:0">아래 글 전체를 복사해서 다른 기기의 "가져오기"에 붙여넣으세요.</p>
      <textarea id="asktext" readonly>${esc(JSON.stringify(S))}</textarea><button class="primary" data-act="copyAsk">복사하기</button>`;
  } else if (sheet.kind === 'import') {
    h += `<p class="muted" style="margin-top:0">내보낸 글을 붙여넣으세요. 지금 기기의 진도는 덮어써져요.</p>
      <textarea id="asktext" placeholder="{&quot;v&quot;:1, ...}"></textarea><button class="primary" data-act="doImport">가져오기</button>`;
  } else if (sheet.kind === 'reset') {
    h += `<p>정말 이 기기의 학습 허브 진도를 모두 지울까요? 독일어·말씀 앱 진도는 그대로예요.</p>
      <button class="primary" style="background:var(--warn)" data-act="doReset">모두 지우기</button><button class="ghost" data-act="closeSheet">취소</button>`;
  }
  el.innerHTML = h + `</div></div>`;
}
function closeSheet() { sheet = null; renderSheet(); }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch (e) {
    const ta = $('#asktext'); if (ta) { ta.removeAttribute('readonly'); ta.select(); try { return document.execCommand('copy'); } catch (x) { } }
    return false;
  }
}

/* ---------- 이벤트 ---------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  if (act === 'sheetBg') { if (e.target === b) closeSheet(); return; }
  if (act === 'typeForm') return;
  switch (act) {
    case 'tab': setTab(id); break;
    case 'back': if (history.state) history.back(); else goBack(); break;
    case 'home': Q = null; if (tab !== 'home') setTab('home'); else go({ name: 'home' }); break;
    case 'daily': startDaily(); break;
    case 'review': startReview(null); break;
    case 'track': go({ name: 'learn', track: id }); break;
    case 'unit': go({ name: 'unit', id }); break;
    case 'lesson': {
      const l = LBY[id];
      if (!unlocked(l)) { toast('🔒 앞 레슨을 먼저 끝내요'); break; }
      startLesson(id, view.name === 'home' || (Q && Q.kind === 'review') ? 'home' : 'unit'); break;
    }
    case 'boss': startBoss(id); break;
    case 'cardPrev': if (Q.card) { Q.card--; render(); } break;
    case 'cardNext': if (Q.card + 1 < Q.lesson.learn.length) Q.card++; else Q.phase = 'quiz'; render(); window.scrollTo(0, 0); break;
    case 'pick': answer(id); break;
    case 'place': cur().picked.push(+id); render(); break;
    case 'unpick': cur().picked.splice(+id, 1); render(); break;
    case 'checkOrder': answer(null); break;
    case 'next': nextQ(); break;
    case 'mission': if (!S.missions[id]) { S.missions[id] = today(); gain(5, 'mission'); toast('🛠️ 미션 완료! +5 XP'); render(); } break;
    case 'ask': openAsk(promptForQ(cur()), '🤖 AI에게 물어보기'); break;
    case 'askCard': openAsk(promptForCard(), '🤖 더 쉽게 설명해줘'); break;
    case 'profile': openAsk(profileMd(), '🤖 내 학습 프로필'); break;
    case 'closeSheet': closeSheet(); break;
    case 'toClaude': {
      const t = $('#asktext').value;
      window.open('https://claude.ai/new?q=' + encodeURIComponent(t), '_blank', 'noopener'); break;
    }
    case 'toGemini': {
      const ok = await copyText($('#asktext').value);
      toast(ok ? '📋 복사했어요. Gemini에 붙여넣으세요' : '복사가 안 됐어요. 글을 길게 눌러 복사해주세요');
      window.open('https://gemini.google.com/app', '_blank', 'noopener'); break;
    }
    case 'copyAsk': { const ok = await copyText($('#asktext').value); toast(ok ? '📋 복사했어요' : '복사가 안 됐어요. 글을 길게 눌러 복사해주세요'); break; }
    case 'goal': S.goal = +id; save(); render(); break;
    case 'export': sheet = { kind: 'export', title: '진도 내보내기' }; renderSheet(); break;
    case 'import': sheet = { kind: 'import', title: '진도 가져오기' }; renderSheet(); break;
    case 'doImport': {
      try {
        const o = JSON.parse($('#asktext').value);
        if (!o || typeof o !== 'object' || o.v !== 1) throw new Error('bad');
        S = Object.assign(blank(), o); save(); closeSheet(); toast('✅ 진도를 가져왔어요'); render(); renderTabs();
      } catch (x) { toast('형식이 맞지 않아요. 내보낸 글 전체를 붙여넣어 주세요'); }
      break;
    }
    case 'reset': sheet = { kind: 'reset', title: '진도 초기화' }; renderSheet(); break;
    case 'doReset': S = blank(); save(); closeSheet(); toast('진도를 지웠어요'); go({ name: 'home' }); setTab('home'); break;
    case 'tourOk': S.tour = 1; save(); render(); break;
  }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-act="typeForm"]'); if (!f) return;
  e.preventDefault();
  const v = $('#typein').value; if (!v.trim()) return;
  answer(v);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && sheet) closeSheet();
});
window.addEventListener('popstate', () => {
  goBack();
  if (view.name !== tab && view.name !== 'learn') history.pushState({ d: 1 }, '');
});
// 다른 탭(독일어·말씀)에서 공부하고 돌아오면 오늘 할 일을 새로
document.addEventListener('visibilitychange', () => { if (!document.hidden && !SIBLINGS[tab] && (view.name === 'home')) render(); });

/* ---------- 시작 ---------- */
setTab('home');
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { }); });
}
