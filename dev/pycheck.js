// 실행 버튼이 붙는 코드가 정말 파이썬으로 돌아가는지 검사해요. 실행: node dev/pycheck.js  (python3 필요)
// 월드에 run: true 가 있으면 그 월드의 코드에 "직접 실행해보기"가 붙어요.
// 조각 코드는 pre(앞에 붙일 줄)를 주거나 run: false 로 버튼을 빼세요. 버그 찾기 문제는 일부러 에러가 나요.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
// 파일을 쓰는 예제가 저장소를 어지럽히지 않게 임시 폴더에서 돌려요.
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'pycheck-'));
const root = path.join(__dirname, '..');
global.LP = { units: [], tr: {}, unit(u) { this.units.push(u); }, en(o) { Object.assign(this.tr, o); } };
for (const f of fs.readdirSync(path.join(root, 'content')).filter(f => f.endsWith('.js')).sort()) require(path.join(root, 'content', f));
for (const f of fs.readdirSync(path.join(root, 'content/en')).filter(f => f.endsWith('.js')).sort()) require(path.join(root, 'content/en', f));

// app.js 의 runCode 와 같은 규칙
function runCode(x, u, code) {
  if (x.run === false || !(u.run || x.run === true)) return '';
  const c = x.t === 'bug' ? x.lines.join('\n') : code;
  if (!c || /_{3,}/.test(c) || (x.t && !['mc', 'tf', 'bug'].includes(x.t))) return '';
  return (x.pre ? x.pre + '\n' : '') + c;
}
let n = 0, bad = 0;
function test(id, x, u, code) {
  const src = runCode(x, u, code); if (!src) return;
  n++;
  const r = spawnSync('python3', ['-I', '-c', src], { encoding: 'utf8', timeout: 5000, input: '5\n5\n5\n', cwd: TMP });
  const failed = r.status !== 0;
  if (x.t === 'bug') { if (!failed) console.log(`  (참고) ${id}: 버그 찾기 문제인데 에러 없이 끝나요 (결과가 틀리는 버그일 수 있어요)`); return; }
  if (failed) { bad++; console.log(`✗ ${id}: ${(r.stderr || 'timeout').trim().split('\n').pop()}`); }
}
for (const u of LP.units) for (const l of u.lessons) {
  const tl = LP.tr[l.id] || {};
  l.learn.forEach((c, i) => { test(`${l.id} 카드 ${i + 1}`, c, u, c.code); const e = (tl.learn || [])[i]; if (e && e.code) test(`${l.id} card ${i + 1} (en)`, c, u, e.code); });
  l.quiz.forEach((q, i) => { test(`${l.id} 문제 ${i + 1}`, q, u, q.code); const e = (tl.quiz || [])[i]; if (e && (e.code || e.lines)) test(`${l.id} question ${i + 1} (en)`, Object.assign({}, q, e.lines ? { lines: e.lines } : {}), u, e.code || q.code); });
}
console.log(`실행 버튼이 붙는 코드 ${n}개 · 실패 ${bad}개`);
process.exit(bad ? 1 : 0);
