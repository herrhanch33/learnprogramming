/* 학습 허브 · 앱 엔진
 * 화면: 오늘 / 배우기 / 독일어 / 말씀 / 나 (아래 탭)
 * 진도는 이 기기의 localStorage(KEY)에 자동 저장. 나 탭에서 백업 파일 저장·불러오기, 계정 동기화.
 * 화면 글자는 i18n.js 의 t(), 레슨 영어판은 content/en/*.js 에 있어요.
 */
'use strict';
applyLang();
document.documentElement.lang = LANG;
document.body.classList.toggle('en', LANG === 'en');

/* ---------- 과목(트랙) · 단계 · 다른 앱 ---------- */
const TRACKS = [
  { id: 'eng', icon: '💻', name: () => t('trackEng'), sub: () => t('trackEngSub') },
  { id: 'think', icon: '📐', name: () => t('trackThink'), sub: () => t('trackThinkSub') },
  { id: 'job', icon: '🧳', name: () => t('trackJob'), sub: () => t('trackJobSub') }
];
// 과목마다 묶음 이름이 달라요. 엔지니어링은 1·2단계, 수학·생각은 수학 / 생각하는 법.
const TIERS = {
  eng: { 1: { name: () => t('tier1'), desc: () => t('tier1d') }, 2: { name: () => t('tier2'), desc: () => t('tier2d') } },
  think: { 1: { name: () => t('thinkT1'), desc: () => t('thinkT1d') }, 2: { name: () => t('thinkT2'), desc: () => t('thinkT2d') } },
  job: { 1: { name: () => t('jobT1'), desc: () => t('jobT1d') }, 2: { name: () => t('jobT2'), desc: () => t('jobT2d') } }
};
const COLORS = { u1: '#7b61ff', u2: '#2f9e44', u3: '#1c7ed6', u4: '#5c6b7a', u5: '#e8590c', u6: '#0ca678', u7: '#3b5bdb', u8: '#c2255c',
  u9: '#9c36b5', u10: '#495057', u11: '#d9480f', u12: '#2b8a3e', u13: '#364fc7', u14: '#a61e4d', u15: '#0b7285', u16: '#e67700', u17: '#343a40', u18: '#5f3dc4', u19: '#c2255c', u20: '#b7410e',
  m1: '#1971c2', m2: '#c2410c', m3: '#6741d9', m4: '#087f5b', m5: '#2f9e44', m6: '#1864ab',
  j1: '#2b8a3e', j2: '#1864ab', j3: '#5f3dc4', j4: '#c2255c', j5: '#e8590c', j6: '#0b7285', j7: '#a61e4d', j8: '#e67700', j9: '#495057' };
// 세 앱이 같은 사이트(herrhanch33.github.io)의 옆 폴더라서 진도를 함께 읽을 수 있어요.
const SIB = /\/learnprogramming\//.test(location.pathname) ? '../' : 'https://herrhanch33.github.io/';
const SIBLINGS = {
  de: { icon: '🇩🇪', url: SIB + 'learngerman/', name: { ko: '독일어 놀이터', en: 'German playground' } },
  bible: { icon: '📖', url: SIB + 'memorizeword/', name: { ko: '말씀암송 놀이터', en: 'Bible verse playground' } }
};
const sibName = id => SIBLINGS[id].name[LANG] || SIBLINGS[id].name.ko;
const TABS = [{ id: 'home', icon: '🏠', k: 'tabHome' }, { id: 'learn', icon: '🗺️', k: 'tabLearn' },
  { id: 'de', icon: '🇩🇪', k: 'tabDe' }, { id: 'bible', icon: '📖', k: 'tabBible' }, { id: 'me', icon: '🤖', k: 'tabMe' }];
// 독일어·말씀 앱과 같은 동기화 서버. 학습 허브 자리(/hub)는 docs/SYNC.md 대로 서버에 추가해야 해요.
const SYNC_URL = 'https://amsong-sync.tail4c443c.ts.net/hub';

/* ---------- 콘텐츠 색인 ---------- */
const UNITS = LP.units;
const LESSONS = [], LBY = {}, QBY = {};
UNITS.forEach((u, ui) => {
  u.n = ui + 1; u.color = COLORS[u.id] || '#10806f';
  u.lessons.forEach((l, li) => {
    l.unit = u; l.n = li + 1; LESSONS.push(l); LBY[l.id] = l;
    l.quiz.forEach((q, qi) => { q.id = l.id + '-' + qi; QBY[q.id] = { q, lesson: l, unit: u }; });
  });
});
const UBY = {}; UNITS.forEach(u => { UBY[u.id] = u; });

/* ---------- 날짜 ---------- */
function dayStr(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function addDays(n, from = new Date()) { const d = new Date(from); d.setDate(d.getDate() + n); return dayStr(d); }
const today = () => dayStr();
const yesterday = () => addDays(-1);
const daysSince = ts => Math.floor((Date.now() - ts) / 864e5);
const fmtDate = ts => new Date(ts).toLocaleString(LANG === 'en' ? 'en-US' : 'ko-KR', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

/* ---------- 저장 ---------- */
const KEY = 'learnhub-v1';
function blank() {
  return { v: 1, xp: 0, streak: 0, best: 0, lastDay: null, todayXp: { day: null, xp: 0 }, goal: 40,
    done: {}, doneDay: {}, cards: {}, missions: {}, boss: {}, rot: 0, log: [], tour: 0,
    skill: {}, skillAt: 0, skip: {}, backupAt: 0, acct: null, syncAt: 0, rz: 0, updatedAt: 0,
    days: {}, fz: 0, fzUsed: {}, fzEarn: 0, path: null, iv: {} };
}
function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (o && typeof o === 'object' && !Array.isArray(o)) {
      const s = Object.assign(blank(), o);
      // 예전 저장에는 공부한 날 기록이 없어요: 레슨을 끝낸 날과 XP 기록에서 되살려요
      if (!o.days) {
        Object.values(s.doneDay || {}).forEach(d => { if (DAY_RE.test(d)) s.days[d] = 1; });
        (s.log || []).forEach(x => { if (x && x.t) s.days[dayStr(new Date(x.t))] = 1; });
        if (s.lastDay) s.days[s.lastDay] = 1;
      }
      return s;
    }
  } catch (e) { /* 깨진 저장은 무시 */ }
  return blank();
}
let S = load();
function store() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
function save() { S.updatedAt = Date.now(); store(); syncSoon(); }
// 이미 끝낸 레슨에 나중에 들어온 문제(예: 코드 쓰기)는 복습 상자에 넣어서 다음 복습 때 만나게 해요
(function deckNewQuestions() {
  let n = 0;
  LESSONS.forEach(l => { if (S.done[l.id]) l.quiz.forEach(q => { if (!(S.cards[q.id] || {}).b) { addToDeck(q.id); n++; } }); });
  if (n) store();
})();

/* ---------- 레벨 ---------- */
const LV_AT = [0, 50, 120, 220, 350, 520, 740, 1000, 1300, 1650, 2050, 2500, 3000, 3600, 4300, 5100];
function lvl(xp = S.xp) { let L = 1; while (L < LV_AT.length && xp >= LV_AT[L]) L++; return L; }
const lvTitle = L => t('levels')[L - 1];
function lvInfo() {
  const L = lvl(), lo = LV_AT[L - 1], hi = LV_AT[L];
  return { L, title: lvTitle(L), pct: hi ? Math.round((S.xp - lo) / (hi - lo) * 100) : 100, toNext: hi ? hi - S.xp : 0 };
}
const dayNum = s => { const p = s.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 864e5); };
// 마지막으로 공부한 날과 오늘 사이에 쉰 날 수 (어제 했으면 0)
const gapDays = () => S.lastDay ? dayNum(today()) - dayNum(S.lastDay) - 1 : Infinity;
// 연속 기록 얼음 ❄️: 7일 공부할 때마다 1개(최대 2개). 쉰 날을 얼음이 대신 메워줘요.
const FZ_MAX = 2, FZ_EVERY = 7;
const curStreak = () => (S.lastDay && gapDays() <= (S.fz || 0)) ? S.streak : 0;
const todayXp = () => S.todayXp.day === today() ? S.todayXp.xp : 0;

function gain(x, why) {
  if (!x) return;
  const L0 = lvl(), d = today();
  if (S.lastDay !== d) {
    const gap = gapDays();
    let msg = '';
    if (gap <= 0) S.streak = (S.streak || 0) + 1;
    else if (S.streak > 0 && gap <= (S.fz || 0)) {
      for (let i = 1; i <= gap; i++) S.fzUsed[addDays(-i)] = 1;
      S.fz -= gap; S.streak += 1; msg = t('fzUsedToast', { n: gap, s: S.streak });
    } else S.streak = 1;
    S.lastDay = d; S.days[d] = 1;
    S.best = Math.max(S.best || 0, S.streak);
    S.fzEarn = (S.fzEarn || 0) + 1;
    if (S.fzEarn >= FZ_EVERY) { S.fzEarn = 0; if ((S.fz || 0) < FZ_MAX) { S.fz = (S.fz || 0) + 1; msg = msg || t('fzEarnToast'); } }
    if (msg || S.streak > 1) toast(msg || t('streakToast', { n: S.streak }));
    const old = addDays(-200);
    ['days', 'fzUsed'].forEach(k => Object.keys(S[k]).forEach(x => { if (x < old) delete S[k][x]; }));
  }
  if (S.todayXp.day !== d) S.todayXp = { day: d, xp: 0 };
  const before = S.todayXp.xp;
  S.todayXp.xp += x; S.xp += x;
  if (before < S.goal && S.todayXp.xp >= S.goal) { toast(t('goalToast')); confetti(60); }
  if (lvl() > L0) { toast(t('lvToast', { t: lvTitle(lvl()) })); confetti(90); }
  S.log.unshift({ t: Date.now(), k: why || '', x });
  S.log = S.log.slice(0, 300);
  save();
}

/* ---------- 간격 반복 (라이트너 상자) ---------- */
const INTERVAL = [0, 1, 2, 4, 7, 15, 30, 60]; // 상자 1~7 → 며칠 뒤
function card(qid) { return S.cards[qid] || (S.cards[qid] = { b: 0, d: null, w: 0, r: 0, t: 0 }); }
function addToDeck(qid) { const c = card(qid); if (!c.b) { c.b = 1; c.d = addDays(1); c.t = Date.now(); } }
function grade(qid, ok, srs) {
  const c = card(qid);
  if (ok) c.r++; else c.w++;
  c.t = Date.now();
  if (srs && c.b) {
    if (ok) { c.b = Math.min(7, c.b + 1); c.d = addDays(INTERVAL[c.b]); }
    else { c.b = 1; c.d = addDays(1); }
  }
}
function dueList() {
  const d = today();
  return Object.keys(S.cards).filter(id => QBY[id] && S.cards[id].b && S.cards[id].d && S.cards[id].d <= d)
    .sort((a, b) => (S.cards[a].d < S.cards[b].d ? -1 : 1));
}

// 자주 틀리는 문제: 틀린 횟수가 맞힌 횟수의 절반보다 많은 것, 많이 틀린 순
function weakList() {
  const sc = id => S.cards[id].w * 2 - S.cards[id].r;
  return Object.keys(S.cards).filter(id => QBY[id] && S.cards[id].w > 0 && sc(id) > 0).sort((a, b) => sc(b) - sc(a));
}

/* ---------- 진도 계산 ---------- */
const isDone = l => !!S.done[l.id];
const isSkipped = u => (S.skip[u.id] || 0) > 0; // 건너뛰면 +시각, 되돌리면 -시각 (동기화에서 나중 것이 이겨요)
function unitStats(u) {
  const n = u.lessons.length, d = u.lessons.filter(isDone).length;
  const stars = u.lessons.reduce((s, l) => s + (S.done[l.id] || 0), 0);
  return { n, d, stars, all: d === n, pct: Math.round(d / n * 100) };
}
function unlocked(l) { const i = l.unit.lessons.indexOf(l); return i === 0 || isSkipped(l.unit) || isDone(l.unit.lessons[i - 1]) || inPath(l); }

/* ---------- 지도와 내 경로 ---------- */
// 지도(path.js): 지원하는 직무에서 알아야 할 주제. 주제마다 스스로 표시해요: 0 처음, 1 애매, 2 설명할 수 있음.
// '설명할 수 있음'으로 표시한 주제는 빼고, 남은 레슨을 지도 순서대로 하루에 하나씩 추천해요.
const PATH = LP.path || { name: {}, src: {}, topics: [] };
const TOPICS = PATH.topics, TBY = {};
TOPICS.forEach(tp => { TBY[tp.id] = tp; tp.ls = tp.lessons.map(id => LBY[id]).filter(Boolean); tp.name = tp[LANG] || tp.ko; tp.can = LANG === 'en' ? tp.canEn : tp.canKo; tp.why = LANG === 'en' ? tp.whyEn : tp.whyKo; });
const pathName = () => PATH.name[LANG] || PATH.name.ko || '';
const pathOn = () => !!(S.path && S.path.on);
const rateOf = id => (S.path && S.path.rate ? S.path.rate[id] : undefined);
const topicStats = tp => { const d = tp.ls.filter(isDone).length; return { n: tp.ls.length, d, pct: tp.ls.length ? Math.round(d / tp.ls.length * 100) : 0 }; };
// 경로에 드는 레슨: 면접 전(core) 주제 먼저, 그다음 있으면 좋은(nice) 주제. 나중(later) 주제는 세지 않아요.
function pathLessons(groups) {
  const seen = {}, out = [];
  (groups || ['core', 'nice']).forEach(g => TOPICS.forEach(tp => {
    if (tp.g !== g || rateOf(tp.id) === 2) return;
    tp.ls.forEach(l => { if (!seen[l.id] && !isSkipped(l.unit)) { seen[l.id] = 1; out.push(l); } });
  }));
  return out;
}
function pathStats(groups) { const ls = pathLessons(groups), d = ls.filter(isDone).length; return { n: ls.length, d, left: ls.length - d, pct: ls.length ? Math.round(d / ls.length * 100) : 0 }; }
// 화면에는 '면접 전에' 묶음의 진도를 먼저 보여줘요. 그 묶음을 끝내면 경로 전체로 바뀌어요.
function shownStats() { const c = pathStats(['core']); return c.left ? Object.assign(c, { core: 1 }) : pathStats(); }
function inPath(l) { return pathOn() && pathLessons().includes(l); }
function nextOnPath() { return pathOn() ? pathLessons().find(l => !isDone(l)) || null : null; }
function setRate(id, k) {
  if (!S.path) S.path = { on: 1, rate: {}, at: 0 };
  S.path.rate[id] = k; S.path.at = Date.now(); save();
}
function nextInTrack(tr) { return LESSONS.find(l => l.unit.track === tr && !isSkipped(l.unit) && !isDone(l)) || null; }
// 과목을 돌아가며(rotate) 다음 레슨을 고르기
function nextLesson() {
  const onPath = nextOnPath();
  if (onPath) return onPath;
  for (let k = 0; k < TRACKS.length; k++) {
    const l = nextInTrack(TRACKS[((S.rot || 0) + k) % TRACKS.length].id);
    if (l) return l;
  }
  return null;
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
function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
const plain = s => String(s || '').replace(/\*\*/g, '');
// wrap: 코드가 아니라 읽는 글(보고서, 말하기 예)일 때 줄을 접어서 보여줘요.
const codeBlock = (c, wrap) => c ? '<pre class="code' + (wrap ? ' wrap' : '') + '"><code>' + esc(c) + '</code></pre>' : '';
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function stars(n, max = 3) { let s = ''; for (let i = 0; i < max; i++) s += i < n ? '★' : '<span class="off">★</span>'; return '<span class="stars" aria-label="' + n + '/' + max + '">' + s + '</span>'; }
const ring = (p, c, inner, sz = 52) => `<span class="ring" style="--p:${p};--c:${c};--sz:${sz}px" aria-hidden="true"><span>${inner}</span></span>`;
let toastT = 0;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2800);
}
const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n) {
  if (reduced()) return;
  const fx = $('#fx'), cols = ['#f6c445', '#10806f', '#2b5fd0', '#e8590c', '#c2255c', '#5fb8ff', '#2f9e44'];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('i');
    el.style.left = Math.random() * 100 + 'vw';
    el.style.background = cols[i % cols.length];
    el.style.setProperty('--x', (Math.random() * 160 - 80) + 'px');
    el.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
    el.style.setProperty('--d', (1.2 + Math.random() * 1.2) + 's');
    el.style.animationDelay = Math.random() * .3 + 's';
    fx.appendChild(el);
  }
  setTimeout(() => { fx.innerHTML = ''; }, 3000);
}
const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
const LOGO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13" r="1.4" fill="currentColor"/><circle cx="15" cy="13" r="1.4" fill="currentColor"/><path d="M2 12v3M22 12v3"/></svg>';

// 레벨이 오를수록 로봇이 자라요: 안테나(2) 팔(4) 바퀴(6) 빛나는 눈(8) 제트(11) 왕관(15)
function mascot(L) {
  const eye = L >= 8 ? '#5ff7d2' : '#8fd3ff';
  let s = '<svg class="mascot bob" viewBox="0 0 100 100" aria-hidden="true">';
  if (L >= 11) s += '<path d="M36 84q4 16 8 0zM56 84q4 16 8 0z" fill="#ffb347"/><path d="M38 84q2 9 4 0zM58 84q2 9 4 0z" fill="#fff3a0"/>';
  if (L >= 6) s += '<circle cx="34" cy="84" r="7" fill="#2b2f38"/><circle cx="66" cy="84" r="7" fill="#2b2f38"/><circle cx="34" cy="84" r="2.5" fill="#9aa3b2"/><circle cx="66" cy="84" r="2.5" fill="#9aa3b2"/>';
  if (L >= 4) s += '<rect x="11" y="56" width="15" height="7" rx="3.5" fill="#e9eef5"/><circle cx="11" cy="59.5" r="5" fill="#f6c445"/><rect x="74" y="56" width="15" height="7" rx="3.5" fill="#e9eef5"/><circle cx="89" cy="59.5" r="5" fill="#f6c445"/>';
  s += '<rect x="25" y="50" width="50" height="32" rx="11" fill="#f4f7fb"/><rect x="39" y="59" width="22" height="13" rx="4" fill="#10806f"/><circle cx="45" cy="65.5" r="2" fill="#f6c445"/><circle cx="55" cy="65.5" r="2" fill="#5fb8ff"/>';
  if (L >= 15) s += '<path d="M35 19l3-12 7 7 5-10 5 10 7-7 3 12z" fill="#f6c445" stroke="#b98b10" stroke-width="1.5"/>';
  else if (L >= 2) s += '<line x1="50" y1="19" x2="50" y2="8" stroke="#f4f7fb" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="7" r="4.5" fill="#f6c445"/>';
  s += '<rect x="21" y="17" width="58" height="38" rx="15" fill="#f4f7fb"/><rect x="28" y="24" width="44" height="24" rx="9" fill="#1d2129"/>';
  s += `<circle cx="41" cy="35" r="4.5" fill="${eye}"/><circle cx="59" cy="35" r="4.5" fill="${eye}"/><path d="M44 41.5q6 4.5 12 0" stroke="${eye}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if (L >= 8) s += `<circle cx="41" cy="35" r="7.5" fill="${eye}" opacity=".25"/><circle cx="59" cy="35" r="7.5" fill="${eye}" opacity=".25"/>`;
  return s + '</svg>';
}

/* ---------- 상태 ---------- */
let tab = 'home';
let view = { name: 'home' };
let Q = null;          // 진행 중인 퀴즈 세션
let sheet = null;      // 열린 아래 시트

/* ---------- 탭 ---------- */
function renderTabs() {
  const due = dueList().length;
  $('#tabbar').innerHTML = TABS.map(x => `<button role="tab" aria-selected="${tab === x.id}" data-act="tab" data-id="${x.id}">
    <span class="ic" aria-hidden="true">${x.icon}</span><span>${esc(t(x.k))}</span>${x.id === 'home' && due && tab !== 'home' ? '<i class="dot"></i>' : ''}</button>`).join('');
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
      f.id = 'fr-' + id; f.title = sibName(id); f.src = fr.url; f.loading = 'eager';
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
  else if (n === 'review' || n === 'checkIntro') { Q = null; go({ name: tab === 'me' ? 'me' : 'home' }); }
  else if (n === 'check') { const m = Q && Q.kind === 'tcheck'; Q = null; go({ name: m ? 'map' : tab === 'me' ? 'me' : 'home' }); }
  else if (n === 'iv') { IVS = null; go({ name: 'home' }); }
  else if (n === 'unit') go({ name: 'learn' });
  else go({ name: tab });
}
function render() {
  const V = { home: vHome, learn: vLearn, unit: vUnit, me: vMe, checkIntro: vCheckIntro, lesson: vSession, review: vSession, boss: vSession, check: vSession, map: vMap, iv: vIv };
  $('#app').innerHTML = (V[view.name] || vHome)();
  const inp = $('#typein'); if (inp && !inp.disabled) inp.focus();
}
function weekStrip() {
  const dow = (new Date().getDay() + 6) % 7, names = t('dow'); // 월요일 = 0
  let h = `<div class="week" role="img" aria-label="${esc(t('weekAria', { n: Object.keys(S.days).filter(d => d >= addDays(-dow)).length }))}">`;
  for (let i = 0; i < 7; i++) {
    const ds = addDays(i - dow), on = S.days[ds], fr = S.fzUsed[ds];
    h += `<span class="wd ${on ? 'on' : fr ? 'fz' : i > dow ? 'fut' : 'miss'}${i === dow ? ' today' : ''}"><i>${on ? '✓' : fr ? '❄' : ''}</i><small>${esc(names[i])}</small></span>`;
  }
  return h + `<span class="wd ice"><i>❄️</i><small>×${S.fz || 0}</small></span></div>`;
}
function topBar(title, back) {
  if (!back) return `<header class="top"><div class="logo" aria-hidden="true">${LOGO}</div><h1>${esc(title)}</h1><span class="spacer"></span>
    <span class="chip" title="${esc(t('streakTitle'))}">🔥 ${esc(t('streakDays', { n: curStreak() }))}</span>
    <button class="chip lang" data-act="setLang" data-id="${LANG === 'en' ? 'ko' : 'en'}" aria-label="${LANG === 'en' ? '한국어로 보기' : 'Switch to English'}">${LANG === 'en' ? '한' : 'EN'}</button></header>`;
  return `<header class="top"><button class="backbtn" data-act="back" aria-label="${esc(t('back'))}">${BACK}${esc(t('back'))}</button><span class="vtitle">${esc(title)}</span></header>`;
}
function heroBlock(extra) {
  const li = lvInfo();
  return `<section class="hero pop"><div class="herotop">${mascot(li.L)}<div><div class="hsub">${esc(t('lv', { n: li.L }))} · ${esc(t('xp', { n: S.xp.toLocaleString() }))}</div>
    <h2>${esc(li.title)}</h2><div class="hsub">${esc(li.toNext ? t('toNext', { n: li.toNext }) : t('maxLevel'))}</div></div></div>
    <div class="xpbar" aria-hidden="true"><i style="width:${li.pct}%"></i></div>${extra || ''}</section>`;
}

/* ----- 오늘 ----- */
function vHome() {
  const due = dueList().length, nx = nextLesson(), tx = todayXp();
  const gpct = Math.min(100, Math.round(tx / S.goal * 100));
  const total = LESSONS.length, dn = LESSONS.filter(isDone).length;
  let h = topBar(t('appName'));
  h += heroBlock(`<div class="stats"><div class="stat"><b>🔥 ${curStreak()}</b><span>${esc(t('statStreak'))}</span></div>
    <div class="stat"><b>${tx}<small>/${S.goal}</small></b><span>${esc(t('statToday'))}</span></div>
    <div class="stat"><b>${dn}<small>/${total}</small></b><span>${esc(t('statLessons'))}</span></div></div>
    <div class="hsub" style="margin-top:12px">${esc(tx >= S.goal ? t('goalDone') : t('goalLeft', { n: S.goal - tx }))}</div>
    <div class="xpbar" style="height:8px;margin-top:6px" aria-hidden="true"><i style="width:${gpct}%"></i></div>${weekStrip()}`);
  if (doneToday()) h += `<div class="card calm">${esc(t('enoughToday'))}</div>`;
  if (TOPICS.length) {
    if (!S.path) {
      h += `<button class="cta gold" data-act="map"><span class="big" aria-hidden="true">🗺️</span><span><span class="cta-main">${esc(t('mapCta'))}</span><span class="cta-sub">${esc(t('mapCtaSub', { n: TOPICS.filter(x => x.g === 'core').length }))}</span></span></button>`;
    } else {
      const ps = shownStats();
      h += `<button class="card pathcard" data-act="map"><span class="row"><b>🗺️ ${esc(t('mapMine'))}</b><span class="spacer"></span><span class="tag">${ps.d} / ${ps.n}</span></span>
        <span class="bar" aria-hidden="true"><i style="width:${ps.pct}%"></i></span><span class="m">${esc(pathOn() ? (ps.left ? t(ps.core ? 'mapLeftCore' : 'mapLeft', { n: ps.left, w: Math.ceil(ps.left / 5), w2: Math.ceil(ps.left / 10) }) : t('mapAllDone')) : t('mapOff'))}</span></button>`;
    }
  }
  // 지도가 있으면 실력 진단은 '나' 탭에만 둬요 (오늘 화면에는 할 일 하나만).
  if (!S.skillAt && !TOPICS.length) {
    h += `<button class="cta gold" data-act="checkIntro"><span class="big" aria-hidden="true">🧭</span><span><span class="cta-main">${esc(t('checkCta'))}</span><span class="cta-sub">${esc(t('checkCtaSub'))}</span></span></button>`;
  }
  if (due || nx) {
    const sub = [due ? t('dailySubReview', { n: Math.min(due, 10) }) : '', nx ? t('dailySubNew', { t: nx.title }) : ''].filter(Boolean).join(' → ');
    h += `<button class="cta${S.skillAt || S.path ? '' : ' second'}" data-act="daily"><span class="big" aria-hidden="true">▶️</span><span><span class="cta-main">${esc(t('startDaily'))}</span><span class="cta-sub">${esc(sub)}</span></span></button>`;
  } else {
    h += `<div class="card">${esc(t('allDone'))}</div>`;
  }
  const weak = weakList().length;
  if (weak >= 3) h += `<button class="cta second" data-act="weak"><span class="big" aria-hidden="true">🎯</span><span><span class="cta-main">${esc(t('weakCta'))}</span><span class="cta-sub">${esc(t('weakCtaSub', { n: Math.min(weak, 10) }))}</span></span></button>`;
  if ((LP.iv || []).length) h += `<button class="cta second" data-act="iv"><span class="big" aria-hidden="true">🎤</span><span><span class="cta-main">${esc(t('ivCta'))}</span><span class="cta-sub">${esc(t('ivCtaSub', { d: ivCount(2), n: LP.iv.length }))}</span></span></button>`;
  if (due && nx) h += `<button class="cta second" data-act="review"><span class="big" aria-hidden="true">🔁</span><span><span class="cta-main">${esc(t('reviewOnly'))}</span><span class="cta-sub">${esc(t('reviewOnlySub', { n: due }))}</span></span></button>`;

  const de = sibling('de'), bi = sibling('bible');
  const todo = (on, icon, tt, m, act, id) => `<button class="todo${on ? ' on' : ''}" data-act="${act}" data-id="${id || ''}"><span class="ck" aria-hidden="true">${on ? '✓' : ''}</span>
    <span class="main"><span class="t">${icon} ${esc(tt)}</span><span class="m">${esc(m)}</span></span><span aria-hidden="true">›</span></button>`;
  h += `<h2 class="secttl">${esc(t('todayTodo'))}</h2><div class="card" style="padding:4px 14px">`;
  h += todo(doneToday(), nx ? nx.unit.icon : '💻', t('todoEng'), nx ? t('todoEngNext', { u: nx.unit.title, t: nx.title }) : t('todoEngDone'), 'daily');
  h += todo(de && de.today, '🇩🇪', t('todoDe'), de ? t('sibStat', { x: de.xp.toLocaleString(), s: de.streak }) : t('todoDeOpen'), 'tab', 'de');
  h += todo(bi && bi.today, '📖', t('todoBible'), bi ? t('sibStat', { x: bi.xp.toLocaleString(), s: bi.streak }) : t('todoBibleOpen'), 'tab', 'bible');
  h += `</div>`;

  if (nx) h += `<h2 class="secttl">${esc(t('nowWorld'))}</h2><ul class="list">${worldCard(nx.unit, true)}</ul>`;
  if (S.skillAt) h += `<button class="cta second" data-act="checkIntro"><span class="big" aria-hidden="true">🧭</span><span><span class="cta-main">${esc(t('checkAgain'))}</span><span class="cta-sub">${esc(t('checkAgainSub', { d: fmtDate(S.skillAt) }))}</span></span></button>`;
  if (dn >= 3 && !S.acct && (!S.backupAt || daysSince(S.backupAt) >= 7)) {
    h += `<button class="card" style="display:block;width:100%;text-align:left" data-act="tab" data-id="me">${esc(S.backupAt ? t('backupNudge', { n: daysSince(S.backupAt) }) : t('backupNudgeNever'))}</button>`;
  }
  if (!S.tour) {
    h += `<div class="card"><b>${esc(t('welcomeT'))}</b><p class="muted">${md(t('welcomeB'))}</p><button class="ghost" data-act="tourOk">${esc(t('gotIt'))}</button></div>`;
  }
  return h;
}

const SKL = { known: 'known', shaky: 'shaky', new: 'unknown' };
function worldCard(u, isNext) {
  const st = unitStats(u), sk = S.skill[u.id], sp = isSkipped(u);
  return `<li><button class="world${isNext ? ' next' : ''}${sp ? ' skipped' : ''}" style="--c:${u.color}" data-act="unit" data-id="${u.id}">
    ${ring(st.pct, u.color, u.icon, 56)}<span class="main"><span class="t">${esc(u.title)}</span>${u.alt && u.alt !== u.title ? `<span class="m">${esc(u.alt)}</span>` : ''}
    <span class="m">${esc(t('lessonsN', { d: st.d, n: st.n }))}${S.boss[u.id] >= 80 ? ' · 🏅' : ''}</span></span>
    <span class="side">${sp ? `<span class="tag">${esc(t('skipped'))}</span>` : ''}${sk ? `<span class="tag ${sk}">${esc(t(SKL[sk]))}</span>` : ''}</span></button></li>`;
}

/* ----- 배우기 ----- */
function vLearn() {
  const tr = view.track || 'eng';
  let h = topBar(t('learnTitle'));
  h += `<div class="seg" role="group" aria-label="${esc(t('learnTitle'))}">` + TRACKS.map(x => `<button aria-pressed="${x.id === tr}" data-act="track" data-id="${x.id}">${x.icon} ${esc(x.name())}<br><small>${esc(x.sub())}</small></button>`).join('') + `</div>`;
  h += `<input type="search" id="find" class="find" placeholder="${esc(t('findPh'))}" aria-label="${esc(t('findPh'))}" value="${esc(view.find || '')}" autocomplete="off" enterkeyhint="search">
    <div id="findout">${findHtml(view.find)}</div>`;
  h += `<button class="cta second slim" data-act="playground"><span class="big" aria-hidden="true">🐍</span><span><span class="cta-main">${esc(t('playT'))}</span><span class="cta-sub">${esc(t('playSub'))}</span></span></button>`;
  const nx = nextInTrack(tr);
  [1, 2].forEach(tier => {
    const us = UNITS.filter(u => u.track === tr && u.tier === tier);
    if (!us.length) return;
    h += `<div class="tierhead"><span class="num">${tier}</span><b>${esc(TIERS[tr][tier].name())}</b><span class="rule"></span></div>
      <p class="muted tierdesc">${esc(TIERS[tr][tier].desc())}</p><ul class="list">` + us.map(u => worldCard(u, nx && nx.unit === u)).join('') + `</ul>`;
  });
  if (tr === 'think') h += `<p class="muted tierdesc" style="margin-top:12px">${esc(t('thinkNext'))}</p>`;
  return h;
}

// 찾기: 레슨 제목(두 언어)과 개념 카드 글에서, 모든 낱말이 들어 있는 카드
function findHtml(qs) {
  const terms = norm(qs || '').split(' ').filter(Boolean);
  if (!terms.length) return '';
  const hits = [];
  LESSONS.forEach(l => l.learn.forEach((c, i) => {
    const head = (l.title + ' ' + (l.alt || '') + ' ' + plain(c.h)).toLowerCase();
    const body = (plain(c.b) + ' ' + (c.tip || '') + ' ' + (c.code || '')).toLowerCase();
    if (!terms.every(w => head.includes(w) || body.includes(w))) return;
    const inHead = terms.every(w => head.includes(w));
    let snip = '';
    if (!inHead) {
      const txt = plain(c.b || '') + ' ' + plain(c.tip || ''), at = txt.toLowerCase().indexOf(terms.find(w => !head.includes(w)));
      snip = at < 0 ? '' : (at > 30 ? '…' : '') + txt.slice(Math.max(0, at - 30), at + 60).replace(/[\n`]/g, ' ') + '…';
    }
    hits.push({ l, i, c, inHead, snip });
  }));
  if (!hits.length) return `<p class="muted">${esc(t('findNone'))}</p>`;
  hits.sort((a, b) => (b.inHead - a.inHead));
  return `<ul class="list finds">` + hits.slice(0, 20).map(x => `<li><button class="hit" data-act="notes" data-id="${x.l.id}" data-k="${x.i}">
    <span class="t">${x.l.unit.icon} ${esc(plain(x.c.h))}</span><span class="m">${esc(x.l.unit.title)} › ${esc(x.l.title)}</span>${x.snip ? `<span class="m">${esc(x.snip)}</span>` : ''}</button></li>`).join('') + `</ul>`
    + (hits.length > 20 ? `<p class="tiny">${esc(t('findMore', { n: hits.length - 20 }))}</p>` : '');
}

function vUnit() {
  const u = UBY[view.id]; if (!u) return vLearn();
  const st = unitStats(u), sp = isSkipped(u);
  let h = topBar(u.title, true);
  h += `<section class="unithero pop" style="--c:${u.color}"><span class="uicon" aria-hidden="true">${u.icon}</span><h2>${esc(u.title)}</h2>
    <div class="hsub">${esc(u.why)}</div><div class="xpbar"><i style="width:${st.pct}%"></i></div>
    <div class="hsub" style="margin-top:6px">${esc(t('lessonsN', { d: st.d, n: st.n }))} · ${esc(t('starsN', { s: st.stars, n: st.n * 3 }))}${sp ? ' · ' + esc(t('skipped')) : ''}</div></section>`;
  const pos = ['', 'r', '', 'l'];
  const first = u.lessons.find(l => unlocked(l) && !isDone(l));
  h += `<div class="path">`;
  u.lessons.forEach((l, i) => {
    const un = unlocked(l), d = S.done[l.id] || 0;
    const cls = ['pnode', pos[i % 4], un ? '' : 'locked', d ? 'done' : '', l === first ? 'pulse' : ''].filter(Boolean).join(' ');
    if (i) h += `<span class="connector${d ? ' on' : ''}" aria-hidden="true"></span>`;
    h += `<button class="${cls}" style="--c:${u.color}" data-act="lesson" data-id="${l.id}" ${un ? '' : 'aria-disabled="true"'}>
      ${l === first ? `<span class="start">${esc(t('start'))}</span>` : ''}<span class="disc" aria-hidden="true">${un ? (d ? '✔' : l.n) : '🔒'}</span>
      <span class="st">${d ? '★'.repeat(d) : ''}</span><span class="lbl"><b>${esc(l.title)}</b>${esc(l.alt || '')}${S.missions[l.id] ? ' · 🛠️' : ''}</span></button>`;
  });
  const b = S.boss[u.id];
  h += `<span class="connector${st.all ? ' on' : ''}" aria-hidden="true"></span>
    <button class="pnode boss${st.all ? '' : ' locked'}" style="--c:#e03131" data-act="boss" data-id="${u.id}"><span class="disc" aria-hidden="true">👾</span>
    <span class="st">${b != null ? (b >= 80 ? '🏅 ' : '') + b + '%' : ''}</span><span class="lbl"><b>${esc(t('boss'))}</b>${esc(st.all ? t('bossSub') : t('bossLocked'))}</span></button></div>`;
  h += sp ? `<button class="ghost" data-act="unskip" data-id="${u.id}">${esc(t('unskip'))}</button>`
    : (!st.all ? `<button class="link" style="display:block;margin:14px auto" data-act="skipWorld" data-id="${u.id}">${esc(t('skipWorld'))}</button>` : '');
  return h;
}

/* ----- 지도 ----- */
const RATE_KEY = ['rate0', 'rate1', 'rate2'], RATE_CLS = ['new', 'shaky', 'known'];
function vMap() {
  const ps = shownStats(), marked = TOPICS.filter(tp => rateOf(tp.id) != null).length;
  let h = topBar(t('mapT'), true);
  h += `<section class="unithero pop" style="--c:#0f766e"><span class="uicon" aria-hidden="true">🗺️</span><h2>${esc(pathName())}</h2>
    <div class="hsub">${esc(PATH.src[LANG] || PATH.src.ko || '')}</div>`;
  if (S.path) h += `<div class="xpbar"><i style="width:${ps.pct}%"></i></div><div class="hsub" style="margin-top:6px">${esc(t(ps.core ? 'mapProgCore' : 'mapProg', { d: ps.d, n: ps.n }))}${ps.left ? ' · ' + esc(t('mapPace', { w: Math.ceil(ps.left / 5), w2: Math.ceil(ps.left / 10) })) : ''}</div>`;
  h += `</section><div class="card calm">${md(t(S.path ? 'mapHow2' : 'mapHow'))}</div>`;
  const GROUPS = [['core', 'mapCore', 'mapCoreD'], ['nice', 'mapNice', 'mapNiceD'], ['later', 'mapLater', 'mapLaterD']];
  GROUPS.forEach(([g, k, kd], gi) => {
    const tps = TOPICS.filter(tp => tp.g === g); if (!tps.length) return;
    h += `<div class="tierhead"><span class="num">${gi + 1}</span><b>${esc(t(k))}</b><span class="rule"></span></div><p class="muted tierdesc">${esc(t(kd))}</p>`;
    tps.forEach(tp => {
      const st = topicStats(tp), r = rateOf(tp.id), open = view.open === tp.id;
      h += `<div class="card topic${r === 2 ? ' sure' : ''}" id="tp-${tp.id}"><div class="row"><b class="tt">${tp.icon} ${esc(tp.name)}</b><span class="spacer"></span><span class="tag">${st.d} / ${st.n}</span></div>
        <div class="can">${esc(tp.can)}</div><div class="tiny">${esc(tp.why)}${tp.soon ? ' · ' + esc(t('mapSoon')) : ''}</div>
        <div class="seg rate" role="group" aria-label="${esc(tp.name)}">` + [0, 1, 2].map(k2 => `<button aria-pressed="${r === k2}" data-act="rate" data-id="${tp.id}" data-k="${k2}">${esc(t(RATE_KEY[k2]))}</button>`).join('') + `</div>
        <div class="row links">${st.n ? `<button class="link" data-act="mapOpen" data-id="${tp.id}" aria-expanded="${open}">${esc(t(open ? 'mapHide' : 'mapShow', { n: st.n }))}</button>` : ''}
        ${tp.ls.length >= 2 ? `<button class="link" data-act="tcheck" data-id="${tp.id}">${esc(t('mapCheck'))}</button>` : ''}</div>`;
      if (open) h += `<ul class="list finds">` + tp.ls.map(l => `<li><button class="hit" data-act="lesson" data-id="${l.id}"><span class="t">${isDone(l) ? '✅' : '▫️'} ${esc(l.title)}</span><span class="m">${l.unit.icon} ${esc(l.unit.title)}</span></button></li>`).join('') + `</ul>`;
      h += `</div>`;
    });
  });
  if (S.path) {
    const nx = nextOnPath();
    if (nx) h += `<button class="btn3d" data-act="lesson" data-id="${nx.id}">${esc(t('mapNext', { t: nx.title }))}</button>`;
    h += `<p class="muted" style="text-align:center">${esc(t('mapMarked', { d: marked, n: TOPICS.length }))}</p>
      <button class="ghost" data-act="pathToggle">${esc(t(pathOn() ? 'pathTurnOff' : 'pathTurnOn'))}</button>`;
  }
  return h;
}

/* ----- 면접 연습: AI 없이 말해보기 ----- */
let IVS = null;
const ivCount = r => Object.keys(S.iv || {}).filter(id => (S.iv[id] || {}).r >= r).length;
function startIv() {
  const all = (LP.iv || []).filter(q => TBY[q.tp] ? rateOf(q.tp) !== 2 || !S.iv[q.id] : true);
  const key = q => { const c = S.iv[q.id]; return c ? [1 + c.r, c.d || ''] : [0, '']; };
  // 안 해본 질문 먼저, 그다음 '아직'이라고 한 질문, 오래된 순서. 한 번에 주제가 겹치지 않게 골라요.
  const sorted = shuffle(all).sort((a, b) => { const x = key(a), y = key(b); return x[0] - y[0] || (x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0); });
  const items = [], used = {};
  sorted.forEach(q => { if (items.length < 3 && !used[q.tp]) { used[q.tp] = 1; items.push(q); } });
  sorted.forEach(q => { if (items.length < 3 && !items.includes(q)) items.push(q); });
  if (!items.length) return;
  IVS = { items, i: 0, shown: false, text: '', rated: [], xp: 0 };
  go({ name: 'iv' });
}
function vIv() {
  if (!IVS) return vHome();
  let h = topBar(t('ivT'), true);
  if (IVS.i >= IVS.items.length) {
    h += `<div class="result pop"><div class="emo">🎤</div><h2>${esc(t('ivDone'))}</h2><p class="muted">${esc(t('ivDoneD', { d: ivCount(2), n: LP.iv.length }))}</p>
      <div class="rstats"><div><b>+${IVS.xp}</b><span>${esc(t('gainedXp'))}</span></div><div><b>${ivCount(2)}</b><span>${esc(t('ivCan'))}</span></div></div>
      <ul class="list finds" style="text-align:left">` + IVS.items.map((q, i) => `<li><div class="hit"><span class="t">${esc(q.en)}</span><span class="m"><span class="tag ${RATE_CLS[IVS.rated[i]]}">${esc(t('ivR' + IVS.rated[i]))}</span></span></div></li>`).join('') + `</ul>
      <button class="btn3d" data-act="iv">${esc(t('ivMore'))}</button><button class="ghost" data-act="home">${esc(t('toHome'))}</button></div>`;
    return h;
  }
  const q = IVS.items[IVS.i], tp = TBY[q.tp], pts = LANG === 'en' ? q.ptsEn : q.pts;
  h += `<div class="qhead"><span class="pill">${IVS.i + 1} / ${IVS.items.length}</span>${tp ? `<span class="tiny">${tp.icon} ${esc(tp.name)}</span>` : ''}</div>
    <div class="lcard pop"><div class="qtype">${esc(t('ivType'))}</div><div class="qtext ivq">${md(q.en)}</div>${LANG === 'en' ? '' : `<p class="muted">${md(q.ko)}</p>`}`;
  if (!IVS.shown) {
    h += `<p class="muted">${esc(t('ivHow'))}</p><textarea id="ivtext" class="ivtext" placeholder="${esc(t('ivPh'))}" aria-label="${esc(t('ivPh'))}">${esc(IVS.text)}</textarea>
      <button class="btn3d" data-act="ivShow">${esc(t('ivShow'))}</button>`;
  } else {
    if (IVS.text.trim()) h += `<div class="tipbox"><b>${esc(t('ivMine'))}</b><br>${esc(IVS.text)}</div>`;
    h += `<div class="mission"><b>${esc(t('ivPts'))}</b><ul class="pts">` + pts.map(x => `<li>${md(x)}</li>`).join('') + `</ul></div>
      <div class="fbrow">${LBY[q.l] ? `<button class="ghost" data-act="notes" data-id="${q.l}">📖 ${esc(t('notesBtn'))}</button>` : ''}<button class="ghost" data-act="ivAsk">🤖 ${esc(t('ivAsk'))}</button></div>
      <p class="muted" style="margin-bottom:6px">${esc(t('ivRateQ'))}</p>
      <div class="seg rate" role="group" aria-label="${esc(t('ivRateQ'))}">` + [0, 1, 2].map(k => `<button data-act="ivRate" data-id="${k}">${esc(t('ivR' + k))}</button>`).join('') + `</div>`;
  }
  return h + `</div>`;
}
function ivRate(k) {
  const q = IVS.items[IVS.i], c = S.iv[q.id] || {};
  S.iv[q.id] = { r: k, n: (c.n || 0) + 1, d: today() };
  IVS.rated[IVS.i] = k; IVS.xp += 2; IVS.i++; IVS.shown = false; IVS.text = '';
  gain(2, 'iv');
  render(); window.scrollTo(0, 0);
}
function promptIv() {
  const q = IVS.items[IVS.i], p = PL(), pts = LANG === 'en' ? q.ptsEn : q.pts;
  return `${ME[LANG]}\n\n${p.iv(q.en, IVS.text.trim(), pts.map(x => '- ' + plain(x).replace(/`/g, '')).join('\n'))}`;
}

/* ----- 나 ----- */
function skillMap() {
  return `<div class="legend"><span class="tag known">${esc(t('known'))}</span><span class="tag shaky">${esc(t('shaky'))}</span><span class="tag new">${esc(t('unknown'))}</span><span class="tag">${esc(t('notChecked'))}</span></div>
    <div class="skmap">` + UNITS.filter(u => u.track === 'eng').map(u => `<button class="sk ${S.skill[u.id] || ''}" data-act="unit" data-id="${u.id}"><span class="i" aria-hidden="true">${u.icon}</span>${esc(u.title)}</button>`).join('') + `</div>`;
}
function vMe() {
  const boxes = [0, 0, 0, 0, 0, 0, 0, 0];
  Object.keys(S.cards).forEach(id => { const c = S.cards[id]; if (QBY[id] && c.b) boxes[c.b]++; });
  const deck = boxes.reduce((a, b) => a + b, 0);
  let h = topBar(t('meTitle'));
  h += heroBlock(`<div class="stats"><div class="stat"><b>${LESSONS.filter(isDone).length}</b><span>${esc(t('statLessons'))}</span></div>
    <div class="stat"><b>${Object.keys(S.missions).length}</b><span>${esc(t('missionsDone'))}</span></div>
    <div class="stat"><b>${Object.values(S.boss).filter(x => x >= 80).length}</b><span>${esc(t('badges'))}</span></div></div>
    <div class="hsub" style="margin-top:10px">${esc(t('bestStreak', { n: S.best || 0 }))} · ❄️ ${esc(t('fzHave', { n: S.fz || 0 }))}</div>
    <div class="hsub">${esc(t('fzInfo', { n: FZ_EVERY - (S.fzEarn || 0) }))}</div>`);

  h += `<h2 class="secttl">🧭 ${esc(t('checkMapT'))}</h2><div class="card">${skillMap()}
    <button class="ghost" data-act="checkIntro">${esc(S.skillAt ? t('checkAgain') : t('checkCta'))}</button></div>`;

  h += `<h2 class="secttl">${esc(t('saveT'))}</h2><div class="card"><p class="muted" style="margin-top:0">${md(t('saveD'))}</p>
    <button class="btn3d" data-act="saveFile">💾 ${esc(t('saveFile'))}</button>
    <button class="ghost" data-act="loadFile">📂 ${esc(t('loadFile'))}</button><input type="file" id="filein" accept="application/json,.json,.txt" hidden>
    <div class="row" style="justify-content:center"><button class="link" data-act="export">${esc(t('copyCode'))}</button><button class="link" data-act="import">${esc(t('pasteCode'))}</button></div>
    <div class="tiny" style="text-align:center">${esc(S.backupAt ? t('lastBackup', { d: fmtDate(S.backupAt) }) : t('neverBackup'))}</div></div>`;

  h += `<h2 class="secttl">${esc(t('syncT'))}</h2><div class="card">`;
  if (S.acct) {
    h += `<p style="margin-top:0"><span class="tag known">● ${esc(t('syncAs', { n: S.acct.name }))}</span></p>
      <div class="tiny">${S.syncAt ? esc(t('syncLast', { d: fmtDate(S.syncAt) })) : ''}${sync.err ? ' · ' + esc(sync.err) : ''}</div>
      <div class="row"><button class="ghost" style="flex:1" data-act="syncNow">${esc(t('syncNow'))}</button><button class="ghost" style="flex:1" data-act="syncOut">${esc(t('syncOut'))}</button></div>`;
  } else {
    h += `<p class="muted" style="margin-top:0">${esc(t('syncD'))}</p><button class="ghost" data-act="acct">${esc(t('syncLogin'))}</button>`;
  }
  h += `</div>`;

  h += `<h2 class="secttl">🌐 ${esc(t('language'))}</h2><div class="seg" role="group" aria-label="Language">
    <button aria-pressed="${LANG === 'ko'}" data-act="setLang" data-id="ko">한국어</button><button aria-pressed="${LANG === 'en'}" data-act="setLang" data-id="en">English</button></div>`;
  h += `<h2 class="secttl">🎯 ${esc(t('goal'))}</h2><div class="seg" role="group" aria-label="${esc(t('goal'))}">` +
    [[20, 'goalEasy'], [40, 'goalMid'], [60, 'goalHard']].map(([g, k]) => `<button aria-pressed="${S.goal === g}" data-act="goal" data-id="${g}">${esc(t(k))}<br><small>${g} XP</small></button>`).join('') + `</div>`;
  h += `<h2 class="secttl">📦 ${esc(t('boxes'))}</h2><div class="card"><div class="muted">${esc(t('boxesD'))}</div>
    <div class="row" style="margin-top:8px">${[1, 2, 3, 4, 5, 6, 7].map(b => `<span class="tag">${esc(t('boxN', { b, n: boxes[b] }))}</span>`).join('')}</div>
    <div class="tiny">${esc(t('boxTotal', { n: deck, d: dueList().length }))}</div></div>`;
  h += `<h2 class="secttl">${esc(t('aiT'))}</h2><div class="card"><p class="muted" style="margin-top:0">${md(t('aiD'))}</p>
    <button class="btn3d" data-act="profile">${esc(t('aiBtn'))}</button></div>`;
  h += `<h2 class="secttl">${esc(t('otherApps'))}</h2><div class="card">` + Object.keys(SIBLINGS).map(id => `<a class="link" href="${SIBLINGS[id].url}" target="_blank" rel="noopener">${SIBLINGS[id].icon} ${esc(t('openNew', { a: sibName(id) }))}</a>`).join('<br>') + `</div>`;
  h += `<div class="foot muted">📚 <a class="link" href="https://github.com/herrhanch33/learnprogramming/blob/main/CURRICULUM.md" target="_blank" rel="noopener">${esc(t('planLink'))}</a> ·
    <button class="link danger" data-act="reset">${esc(t('reset'))}</button></div>`;
  return h;
}

/* ---------- 퀴즈 세션 ---------- */
function newSession(kind, items, extra) {
  return Object.assign({ kind, phase: 'quiz', items: items.map(q => ({ q, retry: false })), i: 0, miss: 0, combo: 0, xp: 0, missed: {}, right: 0 }, extra || {});
}
function startLesson(id, from) {
  const l = LBY[id]; if (!l) return;
  Q = newSession('lesson', l.quiz, { lesson: l, phase: 'learn', card: 0 });
  go({ name: 'lesson', id, unitId: l.unit.id, from });
}
function startReview(then) {
  const ids = dueList().slice(0, 10);
  if (!ids.length) { if (then) startLesson(then.id, 'home'); return; }
  Q = newSession('review', shuffle(ids).map(id => QBY[id].q), { then });
  go({ name: 'review' });
}
function startWeak() {
  const ids = weakList().slice(0, 10);
  if (!ids.length) return;
  Q = newSession('weak', shuffle(ids).map(id => QBY[id].q));
  go({ name: 'review' });
}
function startBoss(uid) {
  const u = UBY[uid];
  if (!unitStats(u).all) { toast(t('lockedBoss')); return; }
  Q = newSession('boss', shuffle(u.lessons.flatMap(l => l.quiz)).slice(0, 10), { unit: u });
  go({ name: 'boss', unitId: uid });
}
// 실력 진단: 월드마다 뒤쪽 레슨에서 2문제 (O/X 는 찍기 쉬워서 빼요)
function startCheck() {
  const items = [];
  UNITS.filter(u => u.track === 'eng').forEach(u => {
    const ls = shuffle(u.lessons.slice(Math.floor(u.lessons.length / 3))).slice(0, 2);
    ls.forEach(l => { const qs = l.quiz.filter(q => q.t !== 'tf' && q.t !== 'code'); if (qs.length) items.push(qs[Math.floor(Math.random() * qs.length)]); });
  });
  Q = newSession('check', items, { res: {} });
  go({ name: 'check' });
}
// 주제 하나를 짧게 확인: 그 주제의 레슨에서 3문제 (O/X 는 찍기 쉬워서 빼요)
function startTopicCheck(id) {
  const tp = TBY[id]; if (!tp) return;
  const items = [];
  shuffle(tp.ls).forEach(l => { const qs = l.quiz.filter(q => q.t !== 'tf' && q.t !== 'code'); if (qs.length && items.length < 3) items.push(qs[Math.floor(Math.random() * qs.length)]); });
  if (items.length < 2) return;
  Q = newSession('tcheck', items, { topic: id });
  go({ name: 'check' });
}
function startDaily() {
  const nx = nextLesson();
  if (dueList().length) startReview(nx); else if (nx) startLesson(nx.id, 'home');
}
function prepQ(it) {
  const q = it.q;
  it.ans = null; it.picked = [];
  // 떠올리기 먼저: 복습에서 이미 두 번 넘게 맞힌 고르기 문제는 보기를 가리고 시작해요
  it.cover = Q.kind === 'review' && q.t === 'mc' && !it.retry && (S.cards[q.id] || {}).b >= 3;
  it.recall = it.cover;
  if (q.t === 'mc' || q.t === 'fill') it.perm = shuffle(q.o.map((_, i) => i));
  if (q.t === 'order') { let p; do { p = shuffle(q.lines.map((_, i) => i)); } while (q.lines.length > 1 && p.every((v, i) => q.lines[v] === q.lines[i])); it.perm = p; }
}
const cur = () => Q.items[Q.i];
const isCheck = () => Q.kind === 'check' || Q.kind === 'tcheck';

function vSession() {
  if (!Q) return vHome();
  if (Q.phase === 'learn') return vLearnCard();
  if (Q.phase === 'done') return vResult();
  const it = cur(); if (!it.prepped) { prepQ(it); it.prepped = true; }
  const q = it.q, meta = QBY[q.id];
  const total = Q.items.length, pct = Math.round(Q.i / total * 100);
  const title = Q.kind === 'lesson' ? `${Q.lesson.unit.icon} ${Q.lesson.title}` : Q.kind === 'boss' ? t('bossT', { u: Q.unit.title }) : Q.kind === 'check' ? t('checkT') : Q.kind === 'tcheck' ? t('tcheckT', { t: TBY[Q.topic].name }) : Q.kind === 'weak' ? t('weakT') : t('review');
  let h = topBar(title, true);
  h += `<div class="prog" aria-label="${pct}%"><i style="width:${pct}%"></i></div>`;
  h += `<div class="qhead"><span class="pill">${Q.i + 1} / ${total}</span>${Q.combo >= 2 && !isCheck() ? `<span class="pill combo">${esc(t('combo', { n: Q.combo }))}</span>` : ''}${it.retry ? `<span class="pill">${esc(t('retry'))}</span>` : ''}
    ${Q.kind !== 'lesson' ? `<span class="tiny">${meta.unit.icon} ${esc(isCheck() ? meta.unit.title : meta.lesson.title)}</span>` : ''}</div>`;
  const A = it.ans != null; // 답했나
  h += `<div class="lcard pop${A && !it.ok ? ' shake' : ''}" style="border-top:6px solid ${meta.unit.color}">`;
  const TYPE = { mc: 'qMc', fill: 'qFill', tf: 'qTf', order: 'qOrder', bug: 'qBug', type: 'qType', code: 'qWrite' };
  h += `<div class="qtype">${esc(t(TYPE[q.t]))}${q.code && q.t === 'mc' ? ' · ' + esc(t('qCode')) : ''}</div><div class="qtext">${md(q.q)}</div>${q.t === 'code' ? '' : codeBlock(q.code)}`;
  if (it.cover && !A) {
    h += `<div class="cover"><div class="big" aria-hidden="true">🙈</div><p>${esc(t('coverT'))}</p><button class="btn3d" data-act="reveal">${esc(t('coverBtn'))}</button></div>`;
  } else if (q.t === 'mc' || q.t === 'fill') {
    h += `<div class="opts">` + it.perm.map((oi, k) => {
      let cls = '';
      if (A) { if (oi === q.a) cls = ' good'; else if (oi === it.ans) cls = ' wrong'; }
      return `<button class="opt${cls}" data-act="pick" data-id="${oi}" ${A ? 'disabled' : ''}><span class="k">${'ABCDEFG'[k]}</span><span>${md(q.o[oi])}</span></button>`;
    }).join('') + `</div>`;
  } else if (q.t === 'tf') {
    const c = v => A ? (v === q.a ? 'good' : (v === it.ans ? 'wrong' : '')) : '';
    h += `<div class="ansrow"><button class="${c(true)}" data-act="pick" data-id="1" ${A ? 'disabled' : ''} aria-label="O">O</button>
      <button class="${c(false)}" data-act="pick" data-id="0" ${A ? 'disabled' : ''} aria-label="X">X</button></div>`;
  } else if (q.t === 'bug') {
    h += `<div class="lines">` + q.lines.map((ln, i) => {
      let cls = ''; if (A) { if (i === q.a) cls = ' good'; else if (i === it.ans) cls = ' wrong'; }
      return `<button class="ln${cls}" data-act="pick" data-id="${i}" ${A ? 'disabled' : ''}><span class="no">${i + 1}</span><span>${esc(ln)}</span></button>`;
    }).join('') + `</div>`;
  } else if (q.t === 'order') {
    const isCode = q.lines.some(s => /[=()\[\]:;{}]|^\s/.test(s));
    const lc = isCode ? 'ln' : 'ln txt';
    h += `<div class="slot" data-empty="${esc(t('orderEmpty'))}">` + it.picked.map((pi, k) => {
      let cls = ''; if (A) cls = q.lines[pi] === q.lines[k] ? ' good' : ' wrong';
      return `<button class="${lc}${cls}" data-act="unpick" data-id="${k}" ${A ? 'disabled' : ''}><span class="no">${k + 1}</span><span>${esc(q.lines[pi])}</span></button>`;
    }).join('') + `</div>`;
    if (!A) {
      h += `<div class="lines">` + it.perm.filter(pi => !it.picked.includes(pi)).map(pi => `<button class="${lc}" data-act="place" data-id="${pi}"><span>${esc(q.lines[pi])}</span></button>`).join('') + `</div>`;
      h += `<button class="btn3d" data-act="checkOrder" ${it.picked.length === q.lines.length ? '' : 'disabled'}>${esc(t('check'))}</button>`;
    } else if (!it.ok) {
      h += `<div class="tiny">${esc(t('correctOrder'))}</div>` + codeBlock(q.lines.join('\n'));
    }
  } else if (q.t === 'code') {
    // 코드 쓰기: 직접 써서 채점(숨은 테스트를 진짜 파이썬으로 돌려요)
    h += `<textarea id="codein" class="runcode codein" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="${esc(t('qWrite'))}" ${A ? 'readonly' : ''}>${esc(it.typed != null ? it.typed : q.code)}</textarea>`;
    if (!A) h += `<div class="tiny">${esc(t('codeHint'))}</div>
      <div class="runrow"><button class="btn3d" data-act="codeCheck">✓ ${esc(t('codeCheck'))}</button><button class="ghost" data-act="codeRun" aria-label="${esc(t('runGo'))}">▶</button><button class="ghost" data-act="runTab" data-id="codein" aria-label="${esc(t('runTab'))}">⇥</button></div>
      <div class="tiny" id="codestate" role="status"></div><pre class="code out${it.outBad ? ' bad' : ''}" id="codeout" ${it.out ? '' : 'hidden'}>${esc(it.out || '')}</pre>
      <button class="idk" data-act="codeGive">${esc(t('codeGive'))}</button>`;
  } else if (q.t === 'type') {
    h += `<form data-act="typeForm"><input id="typein" class="typein" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
      aria-label="${esc(t('typeHere'))}" placeholder="${esc(t('typeHere'))}" value="${esc(it.typed || '')}" ${A ? 'disabled' : ''}>${A ? '' : `<button class="btn3d" type="submit">${esc(t('check'))}</button>`}</form>`;
  }
  if (!A && isCheck()) h += `<button class="idk" data-act="idk">🤷 ${esc(t('idk'))}</button>`;
  if (A) {
    const right = it.ok;
    let ansTxt = '';
    if (!right) {
      if (q.t === 'mc' || q.t === 'fill') ansTxt = t('answerIs', { a: md(q.o[q.a]) });
      else if (q.t === 'tf') ansTxt = t('answerIs', { a: q.a ? 'O' : 'X' });
      else if (q.t === 'bug') ansTxt = t('answerIs', { a: esc(t('lineN', { n: q.a + 1 })) });
      else if (q.t === 'type') ansTxt = t('answerIs', { a: '<code>' + esc(q.a[0]) + '</code>' });
      else if (q.t === 'code') ansTxt = esc(t('codeSolT')) + codeBlock(q.sol);
    }
    h += `<div class="fb ${right ? 'ok' : 'bad'}"><b class="h">${esc(right ? (it.gain ? t('rightXp', { n: it.gain }) : t('right')) : t('wrong'))}</b>${ansTxt ? ansTxt + '<br>' : ''}${md(q.ex || '')}
      ${!right && (Q.kind === 'lesson' || Q.kind === 'review' || Q.kind === 'weak') ? `<div class="tiny">${esc(t('again'))}</div>` : ''}
      <div class="fbrow"><button class="askbtn" data-act="notes" data-id="${meta.lesson.id}">${esc(t('notesBtn'))}</button>${runCode(q, meta.unit) ? `<button class="askbtn" data-act="runQ">${esc(t('runTry'))}</button>` : ''}<button class="askbtn" data-act="ask">${esc(t('askAi'))}</button></div></div>`;
    h += `<button class="btn3d ${right ? 'ok' : 'bad'}" data-act="next">${esc(Q.i + 1 < Q.items.length ? t('next') : t('results'))}</button>`;
  }
  return h + `</div>`;
}

function vLearnCard() {
  const l = Q.lesson, u = l.unit, c = l.learn[Q.card], n = l.learn.length;
  let h = topBar(`${u.icon} ${l.title}`, true);
  h += `<div class="prog"><i style="width:${Math.round(Q.card / (n + 1) * 100)}%"></i></div>`;
  h += `<article class="lcard pop" style="border-top:6px solid ${u.color}"><span class="badge" style="color:${u.color};background:color-mix(in srgb,${u.color} 12%,transparent)">${esc(t('concept', { i: Q.card + 1, n }))}${l.alt ? ' · ' + esc(l.alt) : ''}</span>
    <h2>${md(c.h)}</h2>${c.b ? `<div class="body">${md(c.b)}</div>` : ''}${codeBlock(c.code, c.wrap)}
    ${runCode(c, u) ? `<button class="runbtn" data-act="runCard">${esc(t('runTry'))}</button>` : ''}
    ${c.copy && c.code ? `<button class="runbtn" data-act="copyCard">${esc(t('copyTpl'))}</button>` : ''}
    ${c.tip ? `<div class="tipbox">💡 ${md(c.tip)}</div>` : ''}
    <button class="askbtn" data-act="askCard">${esc(t('easier'))}</button></article>`;
  h += `<div class="navrow"><button class="ghost" style="margin:0" data-act="cardPrev" ${Q.card ? '' : 'disabled'}>${esc(t('prev'))}</button>
    <button class="btn3d" style="margin:0" data-act="cardNext">${esc(Q.card + 1 < n ? t('next') : t('startQuiz'))}</button></div>`;
  return h;
}

function vCheckIntro() {
  let h = topBar(t('checkT'), true);
  h += `<section class="hero pop"><div class="herotop">${mascot(lvl())}<div><h2>${esc(t('checkT'))}</h2><div class="hsub">${esc(t('checkCtaSub'))}</div></div></div>
    <p style="margin:14px 0 0">${md(t('checkIntro'))}</p></section>`;
  if (S.skillAt) h += `<div class="card"><b>${esc(t('checkMapT'))}</b> <span class="tiny">${esc(t('checkAgainSub', { d: fmtDate(S.skillAt) }))}</span>${skillMap()}</div>`;
  return h + `<button class="btn3d gold" data-act="checkStart">🧭 ${esc(t('checkStart'))}</button>`;
}

function vResult() {
  const K = { lesson: 'doneLesson', review: 'doneReview', weak: 'doneWeak', boss: 'doneBoss', check: 'doneCheck' };
  let h = topBar(t(K[Q.kind]), true);
  h += `<div class="lcard result pop">`;
  const rstats = `<div class="rstats"><div><b>+${Q.xp}</b><span>${esc(t('gainedXp'))}</span></div><div><b>${Q.miss}</b><span>${esc(t('mistakes'))}</span></div></div>`;
  const home = `<button class="ghost" data-act="home">${esc(t('toHome'))}</button>`;
  if (Q.kind === 'lesson') {
    const l = Q.lesson, st = Q.stars;
    h += `<div class="emo">${st === 3 ? '🏆' : st === 2 ? '🎉' : '👍'}</div><h2>${esc(t('lessonDone', { t: l.title }))}</h2>${stars(st)}${rstats}`;
    if (l.mission) {
      const md0 = !!S.missions[l.id];
      h += `<div class="mission"><b>${esc(t('mission'))}</b><p style="margin:6px 0">${md(l.mission)}</p>
        <button class="${md0 ? 'ghost' : 'btn3d gold'}" data-act="mission" data-id="${l.id}" ${md0 ? 'disabled' : ''}>${esc(md0 ? t('missionDone') : t('missionDo'))}</button></div>`;
    }
    h += `<button class="ghost" data-act="teach">${esc(t('teachBtn'))}</button>`;
    const nx = nextLesson();
    if (nx && nx.unit === l.unit) h += `<button class="btn3d" data-act="lesson" data-id="${nx.id}">${esc(t('nextLesson', { t: nx.title }))}</button>`;
    else if (unitStats(l.unit).all && S.boss[l.unit.id] == null) h += `<button class="btn3d bad" data-act="boss" data-id="${l.unit.id}">${esc(t('bossGo'))}</button>`;
    else if (nx) h += `<button class="btn3d" data-act="lesson" data-id="${nx.id}">${esc(t('nextIn', { u: nx.unit.title, t: nx.title }))}</button>`;
    // 과목을 돌아가며 추천하지만, 같은 월드를 이어서 하고 싶을 때도 한 번에 갈 수 있게
    const same = l.unit.lessons.find(x => !isDone(x));
    if (same && same !== nx && unlocked(same)) h += `<button class="ghost" data-act="lesson" data-id="${same.id}">${esc(t('nextLesson', { t: same.title }))}</button>`;
    h += home;
  } else if (Q.kind === 'review' || Q.kind === 'weak') {
    const tot = Q.items.filter(x => !x.retry).length;
    h += `<div class="emo">${Q.kind === 'weak' ? '🎯' : '🔁'}</div><h2>${esc(t(Q.kind === 'weak' ? 'weakDone' : 'reviewDone'))}</h2><p class="muted">${esc(t('reviewStat', { n: tot, r: tot - Object.keys(Q.missed).length }))}</p>${rstats}`;
    if (Q.then) h += `<button class="btn3d" data-act="lesson" data-id="${Q.then.id}">${esc(t('continueNew', { t: Q.then.title }))}</button>`;
    h += home;
  } else if (Q.kind === 'boss') {
    const pct = Q.pct, pass = pct >= 80;
    h += `<div class="emo">${pass ? '🏅' : '👾'}</div><h2>${esc(pass ? t('bossWin') : t('bossLose'))}</h2><p class="muted">${esc(t('bossStat', { r: Q.right, n: Q.items.length, p: pct }))}</p>${rstats}
      <p class="muted">${esc(pass ? t('bossBadge', { u: Q.unit.title }) : t('bossTry'))}</p>
      <button class="btn3d bad" data-act="boss" data-id="${Q.unit.id}">${esc(t('retry'))}</button>${home}`;
  } else if (Q.kind === 'tcheck') {
    const tp = TBY[Q.topic];
    h += `<div class="emo">🧭</div><h2>${tp.icon} ${esc(tp.name)}</h2><p class="muted">${esc(t('tcheckStat', { r: Q.right, n: Q.items.length }))}</p>
      <p><span class="tag ${RATE_CLS[Q.sug]}">${esc(t(RATE_KEY[Q.sug]))}</span></p><p class="muted">${esc(t('tcheckNote'))}</p>
      <button class="btn3d" data-act="map">${esc(t('mapBack'))}</button>${home}`;
  } else {
    const known = UNITS.filter(u => S.skill[u.id] === 'known' && !isSkipped(u) && !unitStats(u).all);
    const rec = UNITS.find(u => u.track === 'eng' && S.skill[u.id] !== 'known' && !isSkipped(u) && !unitStats(u).all);
    h += `<div class="emo">🧭</div><h2>${esc(t('checkMapT'))}</h2><div style="text-align:left">${skillMap()}</div>`;
    if (known.length) h += `<button class="btn3d gold" data-act="skipKnown">${esc(t('checkSkip', { n: known.length }))}</button>`;
    if (rec) h += `<button class="btn3d" data-act="unit" data-id="${rec.id}">${esc(t('checkRec', { u: rec.title }))}</button>`;
    h += home;
  }
  return h + `</div>`;
}

/* ---------- 답 처리 ---------- */
function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, ' '); }
function answer(val) {
  const it = cur(), q = it.q;
  if (it.ans != null) return;
  let ok;
  if (val === 'idk') { it.ans = 'idk'; ok = false; }
  else if (q.t === 'mc' || q.t === 'fill' || q.t === 'bug') { it.ans = +val; ok = it.ans === q.a; }
  else if (q.t === 'tf') { it.ans = val === '1'; ok = it.ans === q.a; }
  else if (q.t === 'order') { it.ans = 1; ok = it.picked.every((pi, k) => q.lines[pi] === q.lines[k]); }
  else if (q.t === 'type') { it.typed = val; it.ans = val; ok = q.a.some(a => norm(a) === norm(val)); }
  else if (q.t === 'code') { it.ans = val; ok = val === 'pass'; }
  it.ok = ok; it.gain = 0;
  const first = !it.retry;
  if (Q.kind === 'tcheck') { if (ok) Q.right++; else Q.miss++; render(); return; }
  if (Q.kind === 'check') {
    // 진단은 점수만 세요 (XP·복습 상자 없음)
    const uid = QBY[q.id].unit.id, r = Q.res[uid] || (Q.res[uid] = { r: 0, n: 0 });
    r.n++; if (ok) { r.r++; Q.right++; } else Q.miss++;
    render(); return;
  }
  if (ok) {
    Q.combo++;
    // 약점 연습은 1 XP, 보기 없이 떠올린 문제는 +1 XP
    if (first) { it.gain = Q.kind === 'weak' ? 1 : 2 + (it.recall ? 1 : 0) + (q.t === 'code' ? 3 : 0); if (Q.combo % 3 === 0 && Q.kind !== 'weak') it.gain += 3; }
    if (Q.kind === 'boss') Q.right++;
  } else {
    Q.combo = 0; Q.miss++; Q.missed[q.id] = 1;
    if (Q.kind !== 'boss') Q.items.push({ q, retry: true });
  }
  // 기록: 복습·보스는 상자를 옮기고, 레슨은 끝날 때 상자에 넣어요
  if (first) grade(q.id, ok, Q.kind === 'review' || Q.kind === 'boss');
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
    // 방금 끝낸 과목의 다음 과목 차례로 (엔지니어링 → 수학·생각 → 엔지니어링 …)
    if (firstTime) S.rot = (TRACKS.findIndex(x => x.id === l.unit.track) + 1) % TRACKS.length;
    const bonus = firstTime ? 10 + (Q.stars === 3 ? 5 : 0) : 3;
    Q.xp += bonus; gain(bonus, 'lesson');
    confetti(Q.stars === 3 ? 70 : 35);
  } else if (Q.kind === 'boss') {
    Q.pct = Math.round(Q.right / Q.items.length * 100);
    const prev = S.boss[Q.unit.id];
    S.boss[Q.unit.id] = Math.max(prev || 0, Q.pct);
    const bonus = Q.pct >= 80 ? (prev >= 80 ? 10 : 30) : 5;
    Q.xp += bonus; gain(bonus, 'boss');
    if (Q.pct >= 80) confetti(90);
  } else if (Q.kind === 'check') {
    Object.keys(Q.res).forEach(uid => { const r = Q.res[uid]; S.skill[uid] = r.r === r.n ? 'known' : r.r > 0 ? 'shaky' : 'new'; });
    S.skillAt = Date.now();
    Q.xp = 10; gain(10, 'check');
  } else if (Q.kind === 'tcheck') {
    // 짧은 확인: 다 맞히면 '설명할 수 있음', 반 이상이면 '애매', 아니면 '처음'. 지도에서 언제든 바꿀 수 있어요.
    const n = Q.items.length;
    Q.sug = Q.right === n ? 2 : Q.right * 2 >= n ? 1 : 0;
    setRate(Q.topic, Q.sug);
    Q.xp = 3; gain(3, 'check');
  } else {
    save();
  }
  Q.phase = 'done'; render(); window.scrollTo(0, 0); renderTabs();
}

/* ---------- AI에게 물어보기 ---------- */
// 배경: 이력서 세션의 최신 포트폴리오(2026-12)에서. 연락처 같은 개인정보는 넣지 않아요.
const ME = {
  ko: '나는 컴퓨터공학·전자공학을 전공했고(2023 졸업), 2024년 11월부터 로봇 회사에서 로봇 배치(deployment) 엔지니어로 일해. 산업 현장 점검 로봇의 설치·수리·시험에 참여했고, 임베디드 리눅스(ARM 보드)에서 도는 Python 서비스(systemd, 워치독, 로그 감시, 원격 접속), 벤더 C++ 카메라 SDK를 감싸는 얇은 C 레이어와 Python 바인딩(크로스 컴파일), 사설 LTE 회선 측정, 현장 데이터 검증 도구, 로그와 모터 전류로 고장 원인 찾기를 다뤄. 회사와 집에서 코드는 대부분 AI 에이전트가 쓰고, 나는 요구 사항·설계·보안을 정하고 테스트하고 운영해. 그래서 일은 많이 해냈지만 원리를 차근차근 배우지는 못했다고 느껴. 앞으로의 목표는 로봇 기술 지원·필드 서비스·시험 직무고(면접은 영어로 볼 수 있어야 해), 그러려면 그 코드를 AI 없이 읽고 설명하고 조금 고칠 수 있어야 해. 나중에는 석사도 하고 싶어. 설명은 짧고 쉽게, 결론부터 해줘. 왜 그렇게 동작하는지 먼저 알려주고, 내가 해보게 한 다음, 내가 다시 설명할 수 있는지 확인해줘. 예는 가능하면 내가 하는 일(로봇, 카메라, 네트워크, 홈서버)에서 들어줘. 한 번에 하나씩, 서두르지 않게.',
  en: "I studied computer science & electronics engineering (graduated 2023) and since Nov 2024 I've worked as a robot deployment engineer at a robotics company. I took part in installing, repairing and testing inspection robots at industrial sites, and I work with Python services on embedded Linux (ARM boards: systemd, watchdogs, log monitoring, remote access), a thin C layer and Python binding around a vendor C++ camera SDK (cross-compiled), measuring private LTE links, tools that validate field data, and finding fault causes from logs and motor currents. At work and at home AI agents write most of my code: I set requirements, decide design and security, test and operate. So I've delivered a lot, but I feel I never learned the principles step by step. My next goal is robot technical support, field service and test work (with interviews in English), and for that I want to read, explain and make small changes to that code without the AI. Later I'd like to do a master's. Keep explanations short and plain, result first. Tell me why it works, then let me try, then check that I can explain it back. Take examples from my own work where you can (robots, cameras, networks, my home server). One thing at a time, without rushing."
};
const P = {
  ko: { progress: (d, n, L, u) => `(내 진도: 레슨 ${d}/${n} 완료, Lv.${L}${u ? `, 지금 「${u}」 공부 중` : ''})`, lessonQ: (u, l) => `「${u} › ${l}」 레슨의 문제야.`,
    q: '문제', code: '코드', opts: '보기', lines: '줄들', ans: '정답', mine: '내가 고른 답', wrongTag: '(틀렸어)', ex: '해설', idk: '모르겠다고 했어',
    askQ: ok => `이 개념을 아주 쉬운 비유로 다시 설명해주고, ${ok === false ? '내가 왜 헷갈렸을지 짚어주고, ' : ''}실제 로봇·카메라·리눅스 현장에서 어떻게 쓰이는지 예를 하나 들어줘. 마지막에 비슷한 연습 문제 2개를 내주고 내가 답하면 채점해줘. 한국어로, 기술 용어는 영어를 같이 적어줘.`,
    cardIntro: (u, l) => `「${u} › ${l}」 레슨에서 이 개념을 배우고 있어.`, tip: '팁',
    askCard: '이걸 일상 비유로 더 쉽게 설명해주고, 실제 로봇 회사 현장(카메라, 리눅스, ROS 2, 엣지 AI)에서 어디에 나오는지 예를 들어줘. 마지막에 내가 이해했는지 확인하는 질문 2개를 내줘. 한국어로, 기술 용어는 영어를 같이 적어줘.',
    tf: v => v ? 'O (맞다)' : 'X (틀리다)', line: n => `${n}번 줄`, orderAns: '위에 적힌 순서 그대로',
    iv: (q, mine, pts) => `면접 연습 중이야. 면접은 영어로 봐.\n\n질문: ${q}\n\n${mine ? '내 답: ' + mine : '내 답은 말로 했어.'}\n\n좋은 답에 들어갈 핵심:\n${pts}\n\n면접관처럼 봐줘. ${mine ? '(1) 내 답에서 맞은 점, (2) 빠지거나 틀린 점, (3) 30초 안에 말할 수 있는 더 좋은 영어 답을 보여줘.' : '30초 안에 말할 수 있는 영어 모범 답을 보여줘.'} 그다음 꼬리 질문을 하나만 해줘. 내 실제 경험을 지어내지는 말고, 빈칸으로 남겨서 내가 채우게 해줘.`,
    teach: (u, l, hs) => `방금 「${u} › ${l}」 레슨을 끝냈어. 다룬 개념: ${hs}.\n\n파인만 방식으로 내가 정말 이해했는지 확인해줘. 개념을 하나씩, 내가 신입 동료에게 설명하듯 내 말로 설명하게 시켜줘. 네가 먼저 설명하지는 마. 내 설명마다 (1) 맞은 점, (2) 빠지거나 틀린 점, (3) 더 정확한 한 문장을 알려주고 다음 개념으로 넘어가줘. 마지막에는 현장 로봇·카메라·리눅스 일에서 이 개념이 나오는 상황을 하나 주고 내가 어떻게 할지 물어봐줘. 한국어로, 기술 용어는 영어를 같이 적어줘.` },
  en: { progress: (d, n, L, u) => `(My progress: ${d}/${n} lessons done, Lv.${L}${u ? `, currently studying "${u}"` : ''})`, lessonQ: (u, l) => `This question is from the "${u} › ${l}" lesson.`,
    q: 'Question', code: 'Code', opts: 'Options', lines: 'Lines', ans: 'Correct answer', mine: 'My answer', wrongTag: '(wrong)', ex: 'Explanation', idk: "I said I don't know",
    askQ: ok => `Explain this concept again with a very simple analogy, ${ok === false ? 'point out why I probably got confused, ' : ''}and give one example of how it shows up in real robot, camera or Linux field work. Then give me 2 similar practice questions and grade my answers.`,
    cardIntro: (u, l) => `I'm learning this concept in the "${u} › ${l}" lesson.`, tip: 'Tip',
    askCard: 'Explain this more simply with an everyday analogy, and show where it appears in real robotics field work (cameras, Linux, ROS 2, edge AI). Then ask me 2 questions to check I understood.',
    tf: v => v ? 'True' : 'False', line: n => `line ${n}`, orderAns: 'the order listed above',
    iv: (q, mine, pts) => `I'm practising for interviews, which will be in English.\n\nQuestion: ${q}\n\n${mine ? 'My answer: ' + mine : 'I answered out loud.'}\n\nKey points of a good answer:\n${pts}\n\nAct as the interviewer. ${mine ? 'Tell me (1) what was right in my answer, (2) what was missing or wrong, and (3) show a better answer I could say in 30 seconds.' : 'Show a model answer I could say in 30 seconds.'} Then ask exactly one follow-up question. Don't invent my real experience: leave blanks for me to fill in.`,
    teach: (u, l, hs) => `I just finished the "${u} › ${l}" lesson. Concepts covered: ${hs}.\n\nCheck whether I really understood it, Feynman style. One concept at a time, make me explain it in my own words as if to a new teammate. Don't explain first. After each of my explanations tell me (1) what was right, (2) what was missing or wrong, (3) one more precise sentence, then move to the next concept. At the end give me one situation from field robot, camera or Linux work where this concept shows up and ask what I would do.` }
};
const PL = () => P[LANG] || P.ko;
function profileLine() {
  const nx = nextLesson();
  return PL().progress(LESSONS.filter(isDone).length, LESSONS.length, lvl(), nx && nx.unit.title);
}
function promptForQ(it) {
  const q = it.q, m = QBY[q.id], p = PL();
  let s = `${ME[LANG]} ${profileLine()}\n\n${p.lessonQ(m.unit.title, m.lesson.title)}\n\n${p.q}: ${plain(q.q)}\n`;
  if (q.code) s += `\n${p.code}:\n${q.code}\n`;
  if (q.o) s += `\n${p.opts}: ${q.o.map((o, i) => `(${i + 1}) ${o}`).join('  ')}\n`;
  if (q.lines) s += `\n${p.lines}:\n${q.lines.map((x, i) => `${i + 1}: ${x}`).join('\n')}\n`;
  const right = q.t === 'tf' ? p.tf(q.a) : q.t === 'code' ? '\n' + q.sol : q.t === 'type' ? q.a[0] : q.t === 'bug' ? p.line(q.a + 1) : q.t === 'order' ? p.orderAns : q.o[q.a];
  s += `${p.ans}: ${right}\n`;
  if (it.ans != null && !it.ok) {
    const mine = it.ans === 'idk' ? p.idk : q.t === 'tf' ? p.tf(it.ans) : q.t === 'code' ? '\n' + (it.typed || q.code) + '\n' : q.t === 'type' ? it.typed : q.t === 'bug' ? p.line(it.ans + 1) : q.t === 'order' ? it.picked.map(pi => q.lines[pi]).join(' → ') : q.o[it.ans];
    s += `${p.mine}: ${mine} ${p.wrongTag}\n`;
  }
  s += `${p.ex}: ${plain(q.ex)}\n\n${p.askQ(it.ok)}`;
  return s;
}
function promptForCard() {
  const l = Q.lesson, c = l.learn[Q.card], p = PL();
  const body = [c.b, c.code ? `\n${c.code}` : '', c.tip ? `\n(${p.tip}) ${c.tip}` : ''].join('');
  return `${ME[LANG]} ${profileLine()}\n\n${p.cardIntro(l.unit.title, l.title)}\n\n[${plain(c.h)}]\n${plain(body)}\n\n${p.askCard}`;
}
function promptTeach(l) {
  return `${ME[LANG]} ${profileLine()}\n\n${PL().teach(l.unit.title, l.title, l.learn.map(c => plain(c.h)).join(' / '))}`;
}
function profileMd() {
  const li = lvInfo(), en = LANG === 'en';
  const skillName = k => k ? t(SKL[k]) : t('notChecked');
  let s = en ? `# My learning profile (${today()})\n\n${ME.en}\n\n` : `# 내 학습 프로필 (${today()})\n\n${ME.ko}\n\n`;
  s += en ? `- Level: Lv.${li.L} · ${S.xp} XP\n- Streak: ${curStreak()} days (best ${S.best || 0})\n- Lessons done: ${LESSONS.filter(isDone).length}/${LESSONS.length}\n\n## Worlds (skill check · progress)\n`
    : `- 레벨: Lv.${li.L} · ${S.xp} XP\n- 연속 학습: ${curStreak()}일 (최고 ${S.best || 0}일)\n- 완료 레슨: ${LESSONS.filter(isDone).length}/${LESSONS.length}\n\n## 월드별 (실력 진단 · 진도)\n`;
  UNITS.forEach(u => {
    const st = unitStats(u);
    s += `- [${u.track !== 'eng' ? TRACKS.find(x => x.id === u.track).name() : u.tier === 2 ? (en ? 'Stage 2' : '2단계') : (en ? 'Stage 1' : '1단계')}] ${u.title}: ${u.track === 'eng' ? skillName(S.skill[u.id]) + ' · ' : ''}${t('lessonsN', { d: st.d, n: st.n })}${isSkipped(u) ? ' · ' + t('skipped') : ''}${S.boss[u.id] != null ? ` · boss ${S.boss[u.id]}%` : ''}\n`;
  });
  if (TOPICS.length) {
    s += en ? `\n## My map: ${pathName()} (my own rating · lessons done)\n` : `\n## 내 지도: ${pathName()} (스스로 표시 · 끝낸 레슨)\n`;
    TOPICS.forEach(tp => { const st = topicStats(tp), r = rateOf(tp.id); s += `- ${tp.name}: ${r == null ? t('notChecked') : t(RATE_KEY[r])} · ${st.d}/${st.n}\n`; });
    const ivs = (LP.iv || []).filter(q => S.iv[q.id]);
    if (ivs.length) {
      s += en ? `\n## Interview questions I practised (my own rating)\n` : `\n## 연습한 면접 질문 (스스로 평가)\n`;
      ivs.forEach(q => { s += `- ${q.en} → ${t('ivR' + S.iv[q.id].r)}\n`; });
    }
  }
  const weak = Object.entries(S.cards).filter(([id, c]) => QBY[id] && c.w > 0).sort((a, b) => (b[1].w - b[1].r * 0.5) - (a[1].w - a[1].r * 0.5)).slice(0, 12);
  s += en ? `\n## Questions I keep missing\n` : `\n## 자주 틀린 문제 (약한 부분)\n`;
  if (!weak.length) s += en ? `- none yet\n` : `- 아직 없음\n`;
  weak.forEach(([id, c]) => { const m = QBY[id]; s += `- [${m.unit.title} › ${m.lesson.title}] ${plain(m.q.q)} (✗${c.w} ✓${c.r})\n`; });
  const strong = LESSONS.filter(l => S.done[l.id] === 3).map(l => l.title);
  if (strong.length) s += (en ? `\n## Strong (3-star lessons)\n- ` : `\n## 잘하는 부분 (별 3개 레슨)\n- `) + strong.slice(-15).join(', ') + '\n';
  const nx = nextLesson();
  s += (en ? `\n## Next up\n- ` : `\n## 다음에 배울 것\n- `) + (nx ? `${nx.unit.title} › ${nx.title}` : t('todoEngDone')) + '\n';
  const de = sibling('de'), bi = sibling('bible');
  if (de || bi) {
    s += en ? `\n## Other studies\n` : `\n## 다른 공부\n`;
    if (de) s += `- ${sibName('de')}: ${de.xp} XP, 🔥${de.streak}\n`;
    if (bi) s += `- ${sibName('bible')}: ${bi.xp} XP, 🔥${bi.streak}\n`;
  }
  s += en ? `\n---\nBased on this profile: (1) diagnose my level in one paragraph, (2) re-explain my weak spots with simple analogies, (3) suggest 3 small hands-on exercises for this week that fit my job.`
    : `\n---\n이 프로필을 보고 (1) 내 수준을 한 문단으로 진단하고, (2) 약한 부분을 쉬운 비유로 다시 설명하고, (3) 내 일에 맞는 이번 주 작은 실습 3개를 추천해줘. 한국어로, 기술 용어는 영어 병기.`;
  return s;
}

/* ---------- 백업 파일 ---------- */
const SYNC_FIELDS = ['xp', 'streak', 'best', 'lastDay', 'todayXp', 'goal', 'done', 'doneDay', 'cards', 'missions', 'boss', 'rot', 'skill', 'skillAt', 'skip', 'tour', 'rz', 'days', 'fz', 'fzUsed', 'fzEarn', 'path', 'iv'];
function packFields() { const s = {}; SYNC_FIELDS.forEach(k => { s[k] = S[k]; }); return s; }
function backupText() { return JSON.stringify({ v: 1, app: 'learnhub', kind: 'backup', at: Date.now(), s: packFields() }); }
const isFresh = s => !s.xp && !Object.keys(s.done || {}).length && !s.skillAt;
function saveFile() {
  try {
    const blob = new Blob([backupText()], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'learnhub-backup-' + today() + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(() => { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) { } }, 2000);
    S.backupAt = Date.now(); store(); render(); toast(t('saved'));
  } catch (e) { toast(t('copyFail')); }
}
// 백업을 지금 진도에 합쳐요 (더 많이 한 쪽이 남아요). 지금 기기가 비었으면 그대로 받아요.
function restore(txt) {
  let d;
  try { d = JSON.parse(String(txt).trim()); } catch (e) { return false; }
  if (!d || typeof d !== 'object') return false;
  let s = null;
  if (d.app === 'learnhub' && d.s && typeof d.s === 'object') s = d.s;
  else if (d.v === 1 && d.done && typeof d.done === 'object') s = d; // 1차 버전의 내보내기 글
  if (!s) return false;
  const R = Object.assign({}, s, { rz: S.rz || 0 });
  if (isFresh(S)) { const keep = { acct: S.acct, backupAt: S.backupAt }; S = Object.assign(blank(), mergeState(blank(), R), keep); if (typeof s.goal === 'number') S.goal = s.goal; }
  else mergeState(S, R);
  save(); return true;
}

/* ---------- 계정 동기화 (독일어·말씀 앱과 같은 서버, /hub 자리) ---------- */
// 서버에는 사람마다 JSON 하나: {v, app, at, s: 진도, pub: 요약}. 두 기기의 진도는 mergeState 로 합쳐요.
const sync = { busy: false, again: false, t: null, err: '' };
function mergeState(L, R) {
  if (!R || typeof R !== 'object') return L;
  const num = x => (typeof x === 'number' && isFinite(x) && x >= 0) ? x : 0;
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x)) ? x : {};
  const rz = num(R.rz);
  if (rz < (L.rz || 0)) return L;
  if (rz > (L.rz || 0)) { const keep = { acct: L.acct, goal: L.goal, tour: L.tour, backupAt: L.backupAt }; Object.assign(L, blank(), keep, { rz }); }
  const rc = obj(R.cards);
  Object.keys(rc).forEach(k => {
    const r = rc[k]; if (!QBY[k] || !r || typeof r !== 'object') return;
    const l = L.cards[k];
    if (!l || num(r.t) > num(l.t)) L.cards[k] = { b: Math.min(7, Math.floor(num(r.b))), d: typeof r.d === 'string' && DAY_RE.test(r.d) ? r.d : null, w: num(r.w), r: num(r.r), t: num(r.t) };
  });
  const rd = obj(R.done); Object.keys(rd).forEach(k => { if (LBY[k]) L.done[k] = Math.min(3, Math.max(L.done[k] || 0, num(rd[k]))); });
  const rdd = obj(R.doneDay); Object.keys(rdd).forEach(k => { const v = rdd[k]; if (LBY[k] && typeof v === 'string' && DAY_RE.test(v) && (!L.doneDay[k] || v > L.doneDay[k])) L.doneDay[k] = v; });
  const rm = obj(R.missions); Object.keys(rm).forEach(k => { if (LBY[k] && rm[k] && !L.missions[k]) L.missions[k] = rm[k]; });
  const rb = obj(R.boss); Object.keys(rb).forEach(k => { if (UBY[k]) L.boss[k] = Math.max(L.boss[k] || 0, Math.min(100, num(rb[k]))); });
  const rs = obj(R.skip); Object.keys(rs).forEach(k => { const v = +rs[k]; if (UBY[k] && isFinite(v) && Math.abs(v) > Math.abs(L.skip[k] || 0)) L.skip[k] = v; });
  if (num(R.skillAt) > (L.skillAt || 0)) {
    const sk = obj(R.skill), out = {};
    Object.keys(sk).forEach(k => { if (UBY[k] && SKL[sk[k]]) out[k] = sk[k]; });
    L.skill = out; L.skillAt = num(R.skillAt);
  }
  L.xp = Math.max(L.xp || 0, Math.floor(num(R.xp)));
  L.best = Math.max(L.best || 0, Math.floor(num(R.best)));
  L.tour = Math.max(L.tour || 0, num(R.tour));
  // 지도 표시는 더 나중에 고친 쪽, 면접 연습은 질문마다 더 최근 것을 따라요
  const rp = obj(R.path);
  if (rp.rate && num(rp.at) > ((L.path || {}).at || 0)) {
    const rate = {}; Object.keys(obj(rp.rate)).forEach(k => { const v = +rp.rate[k]; if (TBY[k] && [0, 1, 2].includes(v)) rate[k] = v; });
    L.path = { on: rp.on ? 1 : 0, rate, at: num(rp.at) };
  }
  const ri = obj(R.iv); L.iv = L.iv || {};
  Object.keys(ri).forEach(k => { const v = obj(ri[k]), r = +v.r; if (![0, 1, 2].includes(r) || !DAY_RE.test(v.d || '')) return; if (!L.iv[k] || v.d > L.iv[k].d) L.iv[k] = { r, n: Math.floor(num(v.n)) || 1, d: v.d }; });
  const rl = typeof R.lastDay === 'string' && DAY_RE.test(R.lastDay) ? R.lastDay : null;
  ['days', 'fzUsed'].forEach(k => { const r = obj(R[k]); L[k] = L[k] || {}; Object.keys(r).forEach(d => { if (DAY_RE.test(d) && r[d]) L[k][d] = 1; }); });
  // 얼음 개수와 과목 차례(rot)는 더 최근에 공부한 기기의 것을 따라요
  if (rl && (!L.lastDay || rl > L.lastDay)) { L.lastDay = rl; L.streak = Math.floor(num(R.streak)); L.rot = Math.max(0, Math.floor(num(R.rot))); L.fz = Math.min(FZ_MAX, Math.floor(num(R.fz))); L.fzEarn = Math.min(FZ_EVERY - 1, Math.floor(num(R.fzEarn))); }
  else if (rl && rl === L.lastDay) L.streak = Math.max(L.streak || 0, Math.floor(num(R.streak)));
  const rt = obj(R.todayXp);
  if (rt.day === today()) {
    if (L.todayXp.day === rt.day) L.todayXp.xp = Math.max(L.todayXp.xp || 0, num(rt.xp));
    else L.todayXp = { day: rt.day, xp: num(rt.xp) };
  }
  return L;
}
function packState() {
  return { v: 1, app: 'learnhub', at: S.updatedAt, s: packFields(),
    pub: { name: S.acct.name, xp: S.xp, lv: lvl(), streak: curStreak(), lessons: LESSONS.filter(isDone).length } };
}
const canSync = () => !!(SYNC_URL && S.acct && S.acct.code && typeof fetch === 'function');
function syncSoon() {
  if (!canSync()) return;
  clearTimeout(sync.t);
  sync.t = setTimeout(() => { sync.t = null; syncNow(); }, 1500);
}
async function syncOnce(st) {
  const url = SYNC_URL + '/v1/p/' + encodeURIComponent(st.acct.code);
  for (let n = 0; n < 3; n++) {
    const g = await fetch(url, { cache: 'no-store' });
    if (S !== st) return 'stale';
    let etag = null;
    if (g.status === 200) {
      etag = g.headers.get('ETag');
      const d = await g.json();
      if (S !== st) return 'stale';
      if (d && d.s) { mergeState(S, d.s); store(); }
    } else if (g.status !== 404) return t('syncFail') + ' (' + g.status + ')';
    const h = { 'Content-Type': 'application/json' };
    if (etag) h['If-Match'] = etag; else h['If-None-Match'] = '*';
    const p = await fetch(url, { method: 'PUT', headers: h, body: JSON.stringify(packState()), keepalive: true });
    if (S !== st) return 'stale';
    if (p.status === 204 || p.status === 200) return true;
    if (p.status !== 412) return t('syncFail') + ' (' + p.status + ')';
  }
  return t('syncFail');
}
async function syncNow(manual) {
  if (!canSync()) return false;
  if (sync.busy) { sync.again = true; return false; }
  sync.busy = true; sync.again = false;
  const st = S; let r;
  try { r = await syncOnce(st); } catch (e) { r = t('syncFail'); }
  sync.busy = false;
  if (S === st) {
    if (r === true) { sync.err = ''; S.syncAt = Date.now(); store(); if (manual) toast(t('syncOk')); }
    else if (r !== 'stale') { sync.err = r; if (manual) toast(r); }
    if (!Q && !sheet && (view.name === 'home' || view.name === 'me')) render();
  }
  if (sync.again) { sync.again = false; return syncNow(); }
  return r === true;
}
async function acctSubmit(mode) {
  if (!sheet || sheet.kind !== 'acct' || sheet.busy) return;
  const name = String(($('#acName') || {}).value || '').replace(/\s+/g, ' ').trim(), pin = String(($('#acPin') || {}).value || '').trim();
  if (name.length < 2 || name.length > 10 || /[<>]/.test(name)) { toast(t('syncName')); return; }
  if (!/^[0-9]{4,6}$/.test(pin)) { toast(t('syncPin')); return; }
  sheet.busy = true; const sh = sheet; let r;
  try { r = await fetch(SYNC_URL + '/v1/' + mode, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, pin }) }); }
  catch (e) { sh.busy = false; toast(t('syncFail') + ' ' + t('syncNoServer')); return; }
  sh.busy = false;
  if (sheet !== sh) return;
  if (r.status === 200 || r.status === 201) {
    let d = null; try { d = await r.json(); } catch (e) { }
    if (!d || typeof d.code !== 'string') { toast(t('syncFail')); return; }
    S.acct = { name: String(d.name || name), code: d.code }; store(); closeSheet(); render();
    toast(t('syncAs', { n: S.acct.name }));
    syncNow(true); return;
  }
  const why = { 400: 'syncBad', 401: 'syncWrongPin', 404: mode === 'signup' ? 'syncNoServer' : 'syncNoAcct', 409: 'syncTaken', 429: 'syncSlow' };
  toast(why[r.status] ? t(why[r.status]) : t('syncFail') + ' (' + r.status + ')');
}

/* ---------- 파이썬 실행기 ---------- */
// 진짜 파이썬(Pyodide)을 웹 워커(pyworker.js)에서 돌려요. 처음 한 번만 내려받고, 그 뒤로는 오프라인에서도 돼요.
// 월드에 run: true 가 있으면 그 월드의 코드에 실행 버튼이 붙어요. 조각 코드는 pre(앞에 붙일 줄)나 run: false 로.
const py = { w: null, ready: false, n: 0, t: 0, cb: null };
function runCode(x, u) {
  if (!u || x.run === false || !(u.run || x.run === true)) return '';
  const code = x.t === 'bug' ? x.lines.join('\n') : x.code;
  if (!code || /_{3,}/.test(code) || (x.t && !['mc', 'tf', 'bug'].includes(x.t))) return '';
  return (x.pre ? x.pre + '\n' : '') + code;
}
function pyStop() {
  if (py.w) { try { py.w.terminate(); } catch (e) { } }
  clearTimeout(py.t); py.w = null; py.ready = false; py.cb = null;
}
function pyFail(msg) { const f = py.cb; pyStop(); if (f) f({ err: msg }); }
function pyRun(code, inputs, cb) {
  if (py.cb) return;
  if (!py.w) {
    try { py.w = new Worker('pyworker.js', { type: 'module' }); } catch (e) { cb({ err: t('runNo') }); return; }
    py.w.onmessage = e => {
      const d = e.data, f = py.cb;
      if (d.type === 'ready') py.ready = true;
      else if (d.type === 'fail') pyFail(t('runFail'));
      else if (d.id !== py.n) return;
      else if (d.type === 'start') { clearTimeout(py.t); py.t = setTimeout(() => pyFail(t('runSlow')), 6000); if (f) f({ state: 'run' }); }
      else if (d.type === 'done') { clearTimeout(py.t); py.cb = null; if (f) f({ out: d.out }); }
    };
    py.w.onerror = () => pyFail(t('runFail'));
  }
  py.cb = cb; py.n++;
  cb({ state: py.ready ? 'run' : 'load' });
  clearTimeout(py.t); py.t = setTimeout(() => pyFail(t('runFail')), 90000);
  py.w.postMessage({ id: py.n, code, inputs });
}
function openRun(code, title) { openSheet({ kind: 'run', title: title || t('runT'), code, orig: code }); }
function runGo() {
  const ta = $('#runcode'), sh = sheet; if (!ta || !sh) return;
  sh.code = ta.value;
  const inp = $('#runin'), inputs = inp && inp.value.trim() ? inp.value.split(',').map(x => x.trim()) : [];
  const st = $('#runstate'), out = $('#runout'), btn = $('#rungo');
  btn.disabled = true;
  pyRun(sh.code, inputs, r => {
    if (sheet !== sh || !st.isConnected) return;
    if (r.state) { st.textContent = t(r.state === 'load' ? 'runLoad' : 'runRun'); return; }
    btn.disabled = false; st.textContent = '';
    out.hidden = false; out.classList.toggle('bad', !!r.err);
    out.textContent = r.err || r.out || t('runEmpty');
    out.scrollIntoView({ block: 'nearest' });
  });
}

// 코드 쓰기 문제의 채점 코드: 내 코드 뒤에 setup 과 테스트를 붙여요. 테스트는 [식, 기대값] 쌍이에요.
function codeTests(q) {
  const w = LANG === 'en' ? ['got', 'expected'] : ['결과', '기대'];
  return `\n${q.setup || ''}
def __lh_t(e, want):
    global __lh_bad
    try:
        got = eval(e)
    except Exception as x:
        __lh_bad += 1
        print('✗', e, '→', type(x).__name__ + ':', x)
        return
    if got == want:
        print('✓', e, '→', repr(got))
    else:
        __lh_bad += 1
        print('✗', e, '→ ${w[0]}', repr(got), '| ${w[1]}', repr(want))
__lh_bad = 0
${q.tests.map(([e, want]) => `__lh_t(${JSON.stringify(e)}, ${want})`).join('\n')}
print('__LH_OK__' if __lh_bad == 0 else '__LH_NO__')`;
}
function codeGo(check) {
  const it = cur(), q = it && it.q, ta = $('#codein');
  if (!ta || !q || q.t !== 'code' || it.ans != null) return;
  it.typed = ta.value;
  const src = check ? it.typed + '\n' + codeTests(q) : (q.setup ? q.setup + '\n' : '') + it.typed;
  const st = $('#codestate'), out = $('#codeout');
  const btns = document.querySelectorAll('[data-act="codeCheck"],[data-act="codeRun"]');
  btns.forEach(b => { b.disabled = true; });
  pyRun(src, [], r => {
    if (cur() !== it || !st.isConnected) return;
    if (r.state) { st.textContent = t(r.state === 'load' ? 'runLoad' : 'runRun'); return; }
    btns.forEach(b => { b.disabled = false; });
    const pass = check && !r.err && /__LH_OK__\s*$/.test(r.out || '');
    let o = r.err || (r.out || '').replace(/\n?__LH_(OK|NO)__\s*$/, '') || t('runEmpty');
    it.out = o; it.outBad = check ? !pass : !!r.err;
    out.hidden = false; out.textContent = o; out.classList.toggle('bad', it.outBad);
    st.textContent = check && !pass ? t('codeNotYet') : '';
    if (pass) answer('pass');
    else out.scrollIntoView({ block: 'nearest' });
  });
}

/* ---------- 아래 시트 ---------- */
function openSheet(s) { sheet = s; renderSheet(); }
function renderSheet() {
  const el = $('#sheet');
  if (!sheet) { el.innerHTML = ''; return; }
  let h = `<div class="sheetbg" data-act="sheetBg"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(sheet.title)}">`;
  h += `<div class="row"><h3>${esc(sheet.title)}</h3><span class="spacer"></span><button class="backbtn" data-act="closeSheet">${esc(t('close'))}</button></div>`;
  if (sheet.kind === 'ask') {
    h += `<p class="muted" style="margin-top:0">${esc(t('askD'))}</p><textarea id="asktext" aria-label="${esc(sheet.title)}">${esc(sheet.text)}</textarea>
      <button class="btn3d" data-act="toClaude">${esc(t('toClaude'))}</button>
      <button class="ghost" data-act="toGemini">${esc(t('toGemini'))}</button>
      <button class="ghost" data-act="copyAsk">${esc(t('copyOnly'))}</button><p class="tiny">${esc(t('homelabSoon'))}</p>`;
  } else if (sheet.kind === 'notes') {
    const l = LBY[sheet.lessonId];
    h += `<p class="muted" style="margin-top:0">${l.unit.icon} ${esc(l.unit.title)}</p>` + l.learn.map((c, i) => `<article class="note"${i === sheet.focus ? ' data-focus="1"' : ''}>
      <h4>${md(c.h)}</h4>${c.b ? `<div class="body">${md(c.b)}</div>` : ''}${codeBlock(c.code, c.wrap)}${c.tip ? `<div class="tipbox">💡 ${md(c.tip)}</div>` : ''}</article>`).join('');
    if (!Q && unlocked(l)) h += `<button class="ghost" data-act="lesson" data-id="${l.id}">${esc(t(isDone(l) ? 'notesRedo' : 'notesStart'))}</button>`;
  } else if (sheet.kind === 'run') {
    h += `<p class="muted" style="margin-top:0">${esc(t('runD'))}</p>
      <textarea id="runcode" class="runcode" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="${esc(t('runT'))}">${esc(sheet.code)}</textarea>
      ${/\binput\s*\(/.test(sheet.code) || sheet.free ? `<input id="runin" class="field" autocapitalize="off" autocomplete="off" placeholder="${esc(t('runIn'))}" aria-label="${esc(t('runIn'))}">` : ''}
      <div class="runrow"><button class="btn3d" id="rungo" data-act="runGo">▶ ${esc(t('runGo'))}</button>
      <button class="ghost" data-act="runTab" aria-label="${esc(t('runTab'))}">⇥</button><button class="ghost" data-act="runReset" aria-label="${esc(t('runReset'))}">↺</button></div>
      <div class="tiny" id="runstate" role="status"></div><pre class="code out" id="runout" hidden></pre>`;
  } else if (sheet.kind === 'export') {
    h += `<p class="muted" style="margin-top:0">${esc(t('exportD'))}</p><textarea id="asktext" readonly>${esc(backupText())}</textarea>
      <button class="btn3d" data-act="copyAsk" data-id="backup">${esc(t('copyCode'))}</button>`;
  } else if (sheet.kind === 'import') {
    h += `<p class="muted" style="margin-top:0">${esc(t('importD'))}</p><textarea id="asktext" placeholder="{&quot;v&quot;:1, ...}"></textarea>
      <button class="btn3d" data-act="doImport">${esc(t('importBtn'))}</button>`;
  } else if (sheet.kind === 'reset') {
    h += `<p>${esc(t('resetD'))}</p><button class="btn3d bad" data-act="doReset">${esc(t('resetBtn'))}</button><button class="ghost" data-act="closeSheet">${esc(t('cancel'))}</button>`;
  } else if (sheet.kind === 'acct') {
    h += `<p class="muted" style="margin-top:0">${esc(t('syncD'))}</p>
      <label class="tiny" for="acName">${esc(t('syncName'))}</label><input id="acName" class="field" maxlength="10" autocomplete="username">
      <label class="tiny" for="acPin">${esc(t('syncPin'))}</label><input id="acPin" class="field" inputmode="numeric" maxlength="6" autocomplete="current-password" type="password">
      <div class="row"><button class="btn3d" style="flex:1" data-act="acctIn">${esc(t('syncIn'))}</button><button class="ghost" style="flex:1;margin-top:12px" data-act="acctNew">${esc(t('syncNew'))}</button></div>
      <p class="tiny">${esc(t('syncNote'))}</p>`;
  }
  el.innerHTML = h + `</div></div>`;
  const f = el.querySelector('[data-focus]'); if (f) f.scrollIntoView({ block: 'start' });
}
function closeSheet() { sheet = null; renderSheet(); }
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); return true; }
  catch (e) {
    const ta = $('#asktext'); if (ta) { ta.removeAttribute('readonly'); ta.select(); try { return document.execCommand('copy'); } catch (x) { } }
    return false;
  }
}
function setLang(l) {
  if (l !== 'ko' && l !== 'en') return;
  try { localStorage.setItem('learnhub-lang', l); } catch (e) { }
  location.reload();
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
    case 'home': Q = null; IVS = null; if (tab !== 'home') setTab('home'); else go({ name: 'home' }); break;
    case 'setLang': setLang(id); break;
    case 'daily': startDaily(); break;
    case 'review': startReview(null); break;
    case 'checkIntro': Q = null; go({ name: 'checkIntro' }); break;
    case 'checkStart': startCheck(); break;
    case 'map': Q = null; if (tab !== 'home') { tab = 'home'; renderTabs(); } go({ name: 'map' }); break;
    case 'rate': setRate(id, +b.dataset.k); render(); break;
    case 'mapOpen': view.open = view.open === id ? null : id; render(); break;
    case 'tcheck': startTopicCheck(id); break;
    case 'pathToggle': S.path.on = S.path.on ? 0 : 1; S.path.at = Date.now(); save(); render(); toast(t(S.path.on ? 'pathOnToast' : 'pathOffToast')); break;
    case 'iv': Q = null; startIv(); break;
    case 'ivShow': IVS.text = ($('#ivtext') || {}).value || ''; IVS.shown = true; render(); break;
    case 'ivRate': ivRate(+id); break;
    case 'ivAsk': openSheet({ kind: 'ask', title: t('ivAskT'), text: promptIv() }); break;
    case 'idk': answer('idk'); break;
    case 'skipKnown': {
      UNITS.forEach(u => { if (S.skill[u.id] === 'known' && !isSkipped(u) && !unitStats(u).all) S.skip[u.id] = Date.now(); });
      save(); toast(t('checkSkipDone')); render(); break;
    }
    case 'skipWorld': S.skip[id] = Date.now(); save(); toast(t('checkSkipDone')); render(); break;
    case 'unskip': S.skip[id] = -Date.now(); save(); render(); break;
    case 'track': go({ name: 'learn', track: id }); break;
    case 'unit': Q = null; go({ name: 'unit', id }); break;
    case 'lesson': {
      const l = LBY[id];
      if (!unlocked(l)) { toast(t('lockedLesson')); break; }
      if (sheet) closeSheet();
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
    case 'mission': if (!S.missions[id]) { S.missions[id] = today(); gain(5, 'mission'); toast(t('missionToast')); confetti(30); render(); } break;
    case 'ask': openSheet({ kind: 'ask', title: t('askSheetT'), text: promptForQ(cur()) }); break;
    case 'askCard': openSheet({ kind: 'ask', title: t('askCardT'), text: promptForCard() }); break;
    case 'profile': openSheet({ kind: 'ask', title: t('profileT'), text: profileMd() }); break;
    case 'closeSheet': closeSheet(); break;
    case 'toClaude': window.open('https://claude.ai/new?q=' + encodeURIComponent($('#asktext').value), '_blank', 'noopener'); break;
    case 'toGemini': {
      const ok = await copyText($('#asktext').value);
      toast(ok ? t('copiedGemini') : t('copyFail'));
      window.open('https://gemini.google.com/app', '_blank', 'noopener'); break;
    }
    case 'copyAsk': {
      const ok = await copyText($('#asktext').value);
      toast(ok ? t('copied') : t('copyFail'));
      if (ok && id === 'backup') { S.backupAt = Date.now(); store(); }
      break;
    }
    case 'goal': S.goal = +id; save(); render(); break;
    case 'saveFile': saveFile(); break;
    case 'loadFile': { const f = $('#filein'); if (f) { f.value = ''; f.click(); } break; }
    case 'export': openSheet({ kind: 'export', title: t('exportT') }); break;
    case 'import': openSheet({ kind: 'import', title: t('importT') }); break;
    case 'doImport':
      if (restore($('#asktext').value)) { closeSheet(); toast(t('imported')); render(); renderTabs(); } else toast(t('importBad'));
      break;
    case 'reset': openSheet({ kind: 'reset', title: t('resetT') }); break;
    case 'doReset': {
      // 계정이 있으면 rz(초기화 번호)를 올려서 다른 기기도 함께 초기화돼요
      const keep = { acct: S.acct, rz: (S.rz || 0) + 1, goal: S.goal, tour: 1 };
      S = Object.assign(blank(), keep); save(); closeSheet(); toast(t('resetDone')); setTab('home'); break;
    }
    case 'acct': openSheet({ kind: 'acct', title: t('syncT') }); break;
    case 'acctIn': acctSubmit('login'); break;
    case 'acctNew': acctSubmit('signup'); break;
    case 'syncNow': syncNow(true); break;
    case 'syncOut': S.acct = null; S.syncAt = 0; sync.err = ''; store(); render(); break;
    case 'tourOk': S.tour = 1; save(); render(); break;
    case 'weak': startWeak(); break;
    case 'reveal': cur().cover = false; render(); break;
    case 'notes': if (LBY[id]) openSheet({ kind: 'notes', title: LBY[id].title, lessonId: id, focus: b.dataset.k != null ? +b.dataset.k : -1 }); break;
    case 'teach': if (Q && Q.lesson) openSheet({ kind: 'ask', title: t('teachT'), text: promptTeach(Q.lesson) }); break;
    case 'copyCard': { const ok = await copyText(Q.lesson.learn[Q.card].code); toast(ok ? t('copied') : t('copyFail')); break; }
    case 'runCard': openRun(runCode(Q.lesson.learn[Q.card], Q.lesson.unit)); break;
    case 'runQ': openRun(runCode(cur().q, QBY[cur().q.id].unit)); break;
    case 'playground': openSheet({ kind: 'run', title: t('playT'), code: t('playCode'), orig: t('playCode'), free: true }); break;
    case 'runGo': runGo(); break;
    case 'codeCheck': codeGo(true); break;
    case 'codeRun': codeGo(false); break;
    case 'codeGive': { const ta = $('#codein'); if (ta) cur().typed = ta.value; answer('give'); break; }
    case 'runReset': { const ta = $('#runcode'); if (ta && sheet) ta.value = sheet.orig; break; }
    case 'runTab': {
      const ta = $('#' + (id || 'runcode')); if (!ta) break;
      const a = ta.selectionStart, z = ta.selectionEnd;
      ta.value = ta.value.slice(0, a) + '    ' + ta.value.slice(z); ta.focus(); ta.selectionStart = ta.selectionEnd = a + 4; break;
    }
  }
});
document.addEventListener('change', e => {
  if (e.target.id !== 'filein' || !e.target.files || !e.target.files[0]) return;
  const r = new FileReader();
  r.onload = () => { if (restore(r.result)) { toast(t('imported')); render(); renderTabs(); } else toast(t('importBad')); };
  r.onerror = () => toast(t('importBad'));
  r.readAsText(e.target.files[0]);
});
document.addEventListener('input', e => {
  if (e.target.id === 'codein') { const it = Q && cur(); if (it && it.q.t === 'code' && it.ans == null) it.typed = e.target.value; return; }
  if (e.target.id !== 'find') return;
  view.find = e.target.value;
  $('#findout').innerHTML = findHtml(view.find);
});
// 코드 칸에서 Tab 키는 들여쓰기
document.addEventListener('keydown', e => {
  if (e.key !== 'Tab' || !['runcode', 'codein'].includes(e.target.id) || e.shiftKey) return;
  e.preventDefault();
  const ta = e.target, a = ta.selectionStart;
  ta.value = ta.value.slice(0, a) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = a + 4;
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-act="typeForm"]'); if (!f) return;
  e.preventDefault();
  const v = $('#typein').value; if (!v.trim()) return;
  answer(v);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) closeSheet(); });
window.addEventListener('popstate', () => {
  goBack();
  if (view.name !== tab && view.name !== 'learn') history.pushState({ d: 1 }, '');
});
// 다른 탭(독일어·말씀)이나 다른 앱에서 돌아오면 동기화하고 오늘 할 일을 새로
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (canSync()) syncNow();
  if (!SIBLINGS[tab] && view.name === 'home' && !sheet) render();
});

/* ---------- 시작 ---------- */
setTab('home');
if (S.acct) syncNow();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { }); });
}
