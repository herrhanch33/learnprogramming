// 파이썬 실행기 (웹 워커). 진짜 CPython(Pyodide)을 한 번 내려받아 폰 안에서 돌려요.
// 워커에서 돌리는 이유: 무한 루프에 빠져도 앱이 멈추지 않고, 밖에서 워커를 끝낼 수 있어요.
import { loadPyodide } from './vendor/pyodide/pyodide.mjs';

const MAX = 20000; // 출력 글자 수 한도
let out = '', cut = false;
function push(s) {
  if (cut) return;
  out += s + '\n';
  if (out.length > MAX) { out = out.slice(0, MAX) + '\n…'; cut = true; }
}
const RUNNER = `
import sys, traceback, linecache
def __lh_run(src, inputs):
    it = iter(inputs)
    def _input(prompt=''):
        v = next(it, '')
        print(str(prompt) + v)
        return v
    linecache.cache['main.py'] = (len(src), None, src.splitlines(True), 'main.py')
    try:
        exec(compile(src, 'main.py', 'exec'), {'__name__': '__main__', 'input': _input})
    except SystemExit:
        pass
    except BaseException as e:
        tb = e.__traceback__
        while tb is not None and tb.tb_frame.f_code.co_filename != 'main.py':
            tb = tb.tb_next
        traceback.print_exception(type(e), e, tb)
    finally:
        sys.stdout.flush(); sys.stderr.flush()
`;
let run = null;
const ready = loadPyodide({ indexURL: new URL('./vendor/pyodide/', import.meta.url).href, stdout: push, stderr: push })
  .then(py => { py.runPython(RUNNER); run = py.globals.get('__lh_run'); postMessage({ type: 'ready' }); return py; })
  .catch(e => { postMessage({ type: 'fail', error: String(e && e.message || e) }); throw e; });

onmessage = async e => {
  const { id, code, inputs } = e.data;
  let py;
  try { py = await ready; } catch (err) { return; }
  out = ''; cut = false;
  postMessage({ type: 'start', id });
  try { run(code, py.toPy(inputs || [])); }
  catch (err) { push(String(err && err.message || err)); }
  postMessage({ type: 'done', id, out: out.replace(/\n$/, '') });
};
