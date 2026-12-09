// 콘텐츠 검사: node dev/check.js
// 모든 문제의 형식과 정답 위치, id 중복, 영어판(content/en)이 빠짐없는지 확인해요.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const LP = { units: [], tr: {}, unit(u) { u.track = u.track || 'eng'; u.tier = u.tier || 1; this.units.push(u); }, en(o) { Object.assign(this.tr, o); } };
const ctx = vm.createContext({ LP });
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m => m[1]);
const list = d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f);
const onDisk = [...list('content'), ...list('content/en')];
const errs = [], warns = [];
for (const f of onDisk) if (!files.includes(f)) errs.push(`${f} 가 index.html 에 없어요`);
for (const f of files) {
  if (!fs.existsSync(path.join(root, f))) { errs.push(`${f} 파일이 없어요`); continue; }
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
const ids = new Set();
let nL = 0, nQ = 0;
const str = x => typeof x === 'string' && x.length > 0;
for (const u of LP.units) {
  if (ids.has(u.id)) errs.push(`월드 id 중복: ${u.id}`); ids.add(u.id);
  for (const k of ['icon', 'title', 'en', 'why']) if (!str(u[k])) errs.push(`${u.id}: ${k} 없음`);
  if (![1, 2].includes(u.tier)) errs.push(`${u.id}: tier는 1 또는 2`);
  for (const l of u.lessons) {
    nL++;
    const w = `${l.id}`;
    if (ids.has(l.id)) errs.push(`레슨 id 중복: ${l.id}`); ids.add(l.id);
    if (!l.id.startsWith(u.id + 'l')) errs.push(`${w}: id가 월드(${u.id})와 안 맞아요`);
    for (const k of ['title', 'en', 'mission']) if (!str(l[k])) errs.push(`${w}: ${k} 없음`);
    if (!Array.isArray(l.learn) || l.learn.length < 2) errs.push(`${w}: 개념 카드가 2장 미만`);
    (l.learn || []).forEach((c, i) => { if (!str(c.h)) errs.push(`${w} 카드${i}: h 없음`); if (!str(c.b) && !str(c.code)) errs.push(`${w} 카드${i}: 내용 없음`); });
    if (!Array.isArray(l.quiz) || l.quiz.length < 4) errs.push(`${w}: 문제가 4개 미만`);
    (l.quiz || []).forEach((q, i) => {
      nQ++;
      const where = `${w} 문제${i}(${q.t})`;
      if (!str(q.q)) errs.push(`${where}: q 없음`);
      if (!str(q.ex)) errs.push(`${where}: ex(해설) 없음`);
      switch (q.t) {
        case 'mc': case 'fill':
          if (!Array.isArray(q.o) || q.o.length < 2) errs.push(`${where}: 보기 부족`);
          else { if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)) errs.push(`${where}: 정답 위치 오류`);
            if (new Set(q.o).size !== q.o.length) errs.push(`${where}: 보기 중복`); }
          if (q.t === 'fill' && !(q.code || q.q).includes('___')) errs.push(`${where}: 빈칸(___) 없음`);
          break;
        case 'tf': if (typeof q.a !== 'boolean') errs.push(`${where}: a는 true/false`); break;
        case 'bug': if (!Array.isArray(q.lines) || !(Number.isInteger(q.a) && q.a >= 0 && q.a < q.lines.length)) errs.push(`${where}: 줄/정답 오류`); break;
        case 'order':
          if (!Array.isArray(q.lines) || q.lines.length < 2) errs.push(`${where}: 줄이 2개 미만`);
          else if (new Set(q.lines).size !== q.lines.length) errs.push(`${where}: 같은 줄이 있어요`);
          break;
        case 'type': if (!Array.isArray(q.a) || !q.a.length || !q.a.every(str)) errs.push(`${where}: a는 문자열 배열`); break;
        case 'code':
          // 코드 쓰기: code(시작 코드), sol(정답 예시), tests([식, 기대값] 쌍). 실제로 도는지는 dev/pycheck.js 가 봐요.
          if (!str(q.code) || !str(q.sol)) errs.push(`${where}: code(시작 코드)와 sol(정답) 필요`);
          if (!Array.isArray(q.tests) || !q.tests.length || !q.tests.every(x => Array.isArray(x) && x.length === 2 && x.every(str))) errs.push(`${where}: tests는 [식, 기대값] 쌍의 배열`);
          break;
        default: errs.push(`${where}: 모르는 형식`);
      }
    });
  }
}

/* ---- 영어판: 모양이 맞는지, 한국어가 남았는지 ---- */
const HAN = /[가-힣]/;
for (const k of Object.keys(LP.tr)) if (!ids.has(k)) errs.push(`영어판 ${k}: 그런 월드/레슨이 없어요`);
for (const u of LP.units) {
  const tu = LP.tr[u.id];
  if (!tu || !str(tu.title) || !str(tu.why)) errs.push(`영어판 ${u.id}: title/why 없음`);
  for (const l of u.lessons) {
    const tl = LP.tr[l.id], w = '영어판 ' + l.id;
    if (!tl) { errs.push(`${w}: 없음`); continue; }
    if (!str(tl.title) || !str(tl.mission)) errs.push(`${w}: title/mission 없음`);
    if ((tl.learn || []).length !== l.learn.length) errs.push(`${w}: 카드 수가 달라요 (${(tl.learn || []).length}/${l.learn.length})`);
    if ((tl.quiz || []).length !== l.quiz.length) errs.push(`${w}: 문제 수가 달라요 (${(tl.quiz || []).length}/${l.quiz.length})`);
    // 영어로 바꾼 뒤의 모습에 한국어가 남았는지
    const left = [];
    const chk = (where, s) => { if (typeof s === 'string' && HAN.test(s)) left.push(where); };
    l.learn.forEach((c, i) => { const t = (tl.learn || [])[i] || {}; ['h', 'b', 'tip', 'code'].forEach(f => chk(`카드${i}.${f}`, t[f] != null ? t[f] : c[f])); });
    l.quiz.forEach((q, i) => {
      const t = (tl.quiz || [])[i] || {};
      ['q', 'ex', 'code', 'sol'].forEach(f => chk(`문제${i}.${f}`, t[f] != null ? t[f] : q[f]));
      const o = t.o || q.o; if (o) { if (t.o && t.o.length !== q.o.length) errs.push(`${w} 문제${i}: 보기 수가 달라요`); o.forEach((x, j) => chk(`문제${i}.o${j}`, x)); }
      const ln = t.lines || q.lines; if (ln) { if (t.lines && t.lines.length !== q.lines.length) errs.push(`${w} 문제${i}: 줄 수가 달라요`);
        if (t.lines && q.t === 'order' && new Set(t.lines).size !== t.lines.length) errs.push(`${w} 문제${i}: 같은 줄이 있어요`);
        if (t.lines && q.t === 'bug') { /* 정답 줄 위치는 같아야 해요 */ }
        ln.forEach((x, j) => chk(`문제${i}.lines${j}`, x)); }
      if (q.t === 'type') (t.a || q.a).forEach((x, j) => chk(`문제${i}.a${j}`, x));
    });
    if (left.length) errs.push(`${w}: 한국어가 남았어요 → ${left.join(', ')}`);
  }
}
/* ---- 정답이 보기 중 혼자 눈에 띄게 길면 안 돼요 (읽지 않고도 맞힐 수 있어서) ---- */
// 화면에서 보이는 길이: 한글은 영문자보다 넓어서 1.7로 셈. 정답이 다른 보기보다 30% 넘게 길면 오류.
const vis = s => [...String(s)].reduce((a, c) => a + (/[가-힣]/.test(c) ? 1.7 : 1), 0);
const longGiveaway = (o, a) => { const L = o.map(vis); if (L[a] <= 14) return false; return L[a] >= 1.3 * Math.max(...L.filter((_, i) => i !== a)); };
let nMc = 0, nLong = 0;
for (const u of LP.units) for (const l of u.lessons) l.quiz.forEach((q, i) => {
  if (q.t !== 'mc' || !Array.isArray(q.o)) return;
  const tq = ((LP.tr[l.id] || {}).quiz || [])[i] || {};
  [['', q.o], ['영어판 ', tq.o]].forEach(([tag, o]) => {
    if (!o) return;
    if (longGiveaway(o, q.a)) errs.push(`${tag}${l.id} 문제${i}: 정답 보기만 눈에 띄게 길어요. 오답 보기도 비슷한 길이로 써주세요`);
  });
  nMc++; const L = q.o.map(vis); if (L[q.a] > Math.max(...L.filter((_, k) => k !== q.a))) nLong++;
});
console.log(`월드 ${LP.units.length}개 · 레슨 ${nL}개 · 문제 ${nQ}개 · 영어판 ${Object.keys(LP.tr).length}항목`);
console.log(`고르기 문제 ${nMc}개 중 정답이 가장 긴 문제 ${nLong}개 (${Math.round(nLong / nMc * 100)}%, 우연이면 약 25%)`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('문제 없음 ✓');
