// 콘텐츠 검사: node dev/check.js
// 모든 문제의 형식과 정답 위치가 맞는지, id가 겹치지 않는지 확인해요.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const LP = { units: [], unit(u) { u.track = u.track || 'eng'; this.units.push(u); } };
const ctx = vm.createContext({ LP });
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m => m[1]);
const onDisk = fs.readdirSync(path.join(root, 'content')).filter(f => f.endsWith('.js')).map(f => 'content/' + f);
const errs = [];
for (const f of onDisk) if (!files.includes(f)) errs.push(`${f} 가 index.html 에 없어요`);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const ids = new Set();
let nL = 0, nQ = 0;
const str = x => typeof x === 'string' && x.length > 0;
for (const u of LP.units) {
  if (ids.has(u.id)) errs.push(`월드 id 중복: ${u.id}`); ids.add(u.id);
  for (const k of ['icon', 'title', 'en', 'why']) if (!str(u[k])) errs.push(`${u.id}: ${k} 없음`);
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
        case 'order': if (!Array.isArray(q.lines) || q.lines.length < 2) errs.push(`${where}: 줄이 2개 미만`); break;
        case 'type': if (!Array.isArray(q.a) || !q.a.length || !q.a.every(str)) errs.push(`${where}: a는 문자열 배열`); break;
        default: errs.push(`${where}: 모르는 형식`);
      }
    });
  }
}
console.log(`월드 ${LP.units.length}개 · 레슨 ${nL}개 · 문제 ${nQ}개`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('문제 없음 ✓');
