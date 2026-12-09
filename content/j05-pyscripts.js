// 취업 준비 5 · Python 스크립트 손으로 쓰기
LP.unit({
  id: "j5", track: "job", icon: "🐍", title: "Python 스크립트 손으로 쓰기", en: "Python Scripts by Hand",
  why: "현장에서 쓰는 스크립트는 거의 이 다섯 가지로 돼 있어요: 파일, 예외, 로그, 다른 명령 부르기, 뼈대",
  lessons: [
    {
      id: "j5l1", title: "파일 읽고 쓰기", en: "Reading and Writing Files",
      learn: [
        { h: "with open: 열면 반드시 닫혀요", b: "파일은 **열고, 쓰고, 닫아요**. `with` 로 열면 블록을 벗어날 때 **자동으로 닫혀요**. 중간에 에러가 나도요.\n`for line in f` 는 **한 줄씩** 읽어요. 큰 로그 파일도 메모리를 조금만 써요.", code: "from pathlib import Path\n\np = Path(\"robot.log\")\np.write_text(\"boot ok\\ntemp=41\\ntemp=95 WARN\\n\")\n\nwith open(p) as f:          # with 를 벗어나면 자동으로 닫혀요\n    for line in f:          # 한 줄씩\n        if \"WARN\" in line:\n            print(line.strip())", run: true },
        { h: "모드: r, w, a", b: "• `\"r\"` 읽기 (기본값). 파일이 없으면 `FileNotFoundError`\n• `\"w\"` 쓰기. **있던 내용을 지우고** 새로 써요\n• `\"a\"` 덧붙이기. 끝에 이어 써요 (로그에 알맞아요)\n읽은 줄 끝에는 줄바꿈 `\\n` 이 붙어 있어요. `line.strip()` 으로 떼요.\n글자가 깨지면 `open(p, encoding=\"utf-8\")` 처럼 인코딩을 적어요.", tip: "`\"w\"` 로 여는 순간 파일이 비워져요. 설정 파일을 고치는 코드를 볼 때는 모드부터 확인하세요." },
        { h: "pathlib 과 JSON", b: "`Path` 는 경로를 다루는 도구예요. `/` 로 이어 붙이고, `.exists()` 로 있는지 보고, `.glob(\"*.log\")` 로 찾아요.\n설정 파일은 흔히 **JSON** 이에요. `json.load(f)` 는 파일의 글자를 **딕셔너리/리스트**로 바꿔줘요. 반대는 `json.dump(data, f)`.", code: "import json\nfrom pathlib import Path\n\ncfg = Path(\"config.json\")\ncfg.write_text('{\"robot\": \"r1\", \"limit_c\": 80}')\n\nwith open(cfg) as f:\n    data = json.load(f)      # 글자 → 딕셔너리\nprint(data[\"limit_c\"] + 5)", run: true }
      ],
      quiz: [
        { t: "mc", q: "이미 있는 파일을 `open(path, \"w\")` 로 열면?", o: ["있던 내용이 지워지고 새로 써진다", "있던 내용 끝에 이어서 써진다", "파일이 이미 있어서 FileExistsError", "읽기와 쓰기를 둘 다 할 수 있다"], a: 0, ex: "`\"w\"` 는 **덮어쓰기**예요. 이어 쓰려면 `\"a\"`." },
        { t: "fill", q: "로그 파일 끝에 한 줄을 덧붙이려면?", code: "with open(\"run.log\", ___) as f:\n    f.write(\"started\\n\")", o: ["\"a\"", "\"w\"", "\"r\"", "\"x\""], a: 0, ex: "`\"a\"` = append. 있던 내용은 그대로 두고 끝에 써요." },
        { t: "mc", q: "출력은?", code: "line = \"temp=95 WARN\\n\"\nprint(line.strip().split(\"=\")[1])", o: ["95 WARN", "95", "temp", "WARN"], a: 0, ex: "`strip()` 이 줄바꿈을 떼고, `split(\"=\")` 가 `[\"temp\", \"95 WARN\"]` 을 만들어요. 1번 칸은 `95 WARN`." },
        { t: "tf", q: "`with open(...) as f:` 블록 안에서 에러가 나도 파일은 닫힌다.", a: true, ex: "맞아요. 그래서 `f.close()` 를 직접 부르는 것보다 `with` 가 안전해요." },
        { t: "mc", q: "`json.load(f)` 가 돌려주는 것은?", o: ["Python 딕셔너리나 리스트", "JSON 글자 그대로의 문자열", "열린 파일 객체 그 자체", "키와 값의 튜플 목록"], a: 0, ex: "JSON의 `{}` 는 딕셔너리, `[]` 는 리스트가 돼요. 그래서 `data[\"limit_c\"]` 처럼 바로 꺼내 써요." },
        { t: "code", q: "직접 써보세요: 로그 파일 경로를 받아 `ERROR` 가 든 줄이 몇 개인지 돌려주세요. `with open` 으로 한 줄씩 읽어요. (채점할 때 `test.log`, `empty.log` 파일을 만들어 넣어요)", code: "def count_errors(path):\n    n = 0\n    # with open(...) as f: 로 한 줄씩 읽으세요\n    return n\n", tests: [["count_errors('test.log')", "2"], ["count_errors('empty.log')", "0"]], sol: "def count_errors(path):\n    n = 0\n    with open(path) as f:\n        for line in f:\n            if \"ERROR\" in line:\n                n += 1\n    return n", setup: "from pathlib import Path as __P\n__P('test.log').write_text('boot ok\\nERROR cam0 timeout\\ntemp=41\\nERROR disk full\\n')\n__P('empty.log').write_text('')", ex: "`with` 를 벗어나면 파일이 저절로 닫혀요. `for line in f` 는 한 줄씩이라 큰 로그도 메모리를 조금만 써요." }
      ],
      mission: "AI 없이 써보세요: 로그 파일을 한 줄씩 읽어서 `ERROR` 가 든 줄의 개수를 출력하는 10줄짜리 스크립트."
    },
    {
      id: "j5l2", title: "예외 처리", en: "Handling Exceptions",
      learn: [
        { h: "try / except: 아는 예외만 잡아요", b: "실패할 수 있는 줄을 `try` 에 넣고, **어떤 예외**를 어떻게 처리할지 `except` 에 적어요.\n예외 이름을 적는 게 중요해요. `except ValueError:` 는 '숫자로 못 바꾼 경우'만 잡고, 다른 버그는 그대로 드러나요.", code: "def read_temp(text):\n    try:\n        return float(text)\n    except ValueError:\n        return None          # 숫자가 아니면 None\n\nprint(read_temp(\"41.5\"))\nprint(read_temp(\"n/a\"))", run: true },
        { h: "raise 와 finally", b: "`raise` 는 **내가 예외를 일으키는** 거예요. 잘못된 입력을 조용히 넘기지 않고 바로 알려요.\n`finally` 는 성공하든 실패하든 **항상** 실행돼요. 닫기, 끄기 같은 뒷정리를 넣어요.\n`except ValueError as e` 로 받으면 `e` 에 메시지가 들어 있어요.", code: "def set_speed(v):\n    if not 0 <= v <= 1.5:\n        raise ValueError(f\"speed out of range: {v}\")\n    return v\n\ntry:\n    set_speed(3)\nexcept ValueError as e:\n    print(\"rejected:\", e)\nfinally:\n    print(\"done\")", run: true },
        { h: "삼키지 않기", b: "`except: pass` 는 **모든 에러를 숨겨요**. 진짜 원인은 사라지고, 한참 뒤 엉뚱한 줄에서 터져요.\n잡았으면 셋 중 하나를 해요:\n1) **처리**한다 (다시 시도, 기본값)\n2) **기록**하고 다시 던진다 (`raise`)\n3) 못 다루면 **안 잡는다**\n로봇이라면 '모르는 에러 → 안전하게 멈춤'이 기본이에요.", tip: "면접 질문 '센서 읽기가 실패하면 어떻게 하나요?'의 뼈대: 정해진 횟수만 다시 시도 → 로그 남김 → 그래도 안 되면 안전한 상태로." }
      ],
      quiz: [
        { t: "mc", q: "`int(\"abc\")` 는 어떤 예외를 일으키나요?", o: ["ValueError", "TypeError", "KeyError", "IndexError"], a: 0, ex: "종류(문자열)는 맞는데 **값**을 숫자로 못 바꿔서 `ValueError` 예요." },
        { t: "mc", q: "출력은?", code: "try:\n    x = {\"a\": 1}[\"b\"]\nexcept KeyError:\n    print(\"no key\")\nfinally:\n    print(\"done\")", o: ["no key 다음에 done", "done 만", "no key 만", "아무것도 안 나오고 에러로 끝난다"], a: 0, ex: "없는 키라 `KeyError` → `no key`. `finally` 는 항상 실행되니 `done` 도 나와요." },
        { t: "tf", q: "`except: pass` 는 에러를 안전하게 처리하는 좋은 방법이다.", a: false, ex: "에러를 **숨길** 뿐이에요. 원인을 찾을 단서가 사라져요." },
        { t: "fill", q: "잘못된 입력이면 예외를 일으키려면?", code: "if v < 0:\n    ___ ValueError(\"negative speed\")", o: ["raise", "return", "except", "throw"], a: 0, ex: "Python은 `raise`. (`throw` 는 C++, Java, JavaScript의 낱말이에요.)" },
        { t: "mc", q: "파일이 없을 때 이 코드는 어떻게 되나요?", code: "try:\n    rows = open(\"data.csv\").readlines()\nexcept:\n    pass\nprint(len(rows))", o: ["마지막 줄에서 NameError (rows가 없음)", "except가 잡아서 0을 출력한다", "FileNotFoundError가 그대로 보인다", "경고만 찍고 빈 리스트로 계속한다"], a: 0, ex: "진짜 원인(`FileNotFoundError`)은 `pass` 가 삼켰고, **다른 줄에서 다른 에러**가 나요. 삼키면 이렇게 원인이 멀어져요." },
        { t: "code", q: "직접 써보세요: 글자를 실수로 바꿔 돌려주되, 숫자가 아니면 **`ValueError` 만** 잡아서 `None` 을 돌려주세요.", code: "def read_temp(text):\n    return float(text)\n", tests: [["read_temp('41.5')", "41.5"], ["read_temp(' 7 ')", "7.0"], ["read_temp('abc')", "None"], ["read_temp('')", "None"]], sol: "def read_temp(text):\n    try:\n        return float(text)\n    except ValueError:\n        return None", ex: "`except:` 만 쓰면 오타 같은 다른 버그까지 삼켜요. 예상하는 예외 **하나만** 이름으로 잡는 게 습관이 되면 좋아요." }
      ],
      mission: "내 코드나 AI가 쓴 코드에서 `except:` 또는 `except Exception:` 을 찾아, 그 안에서 무엇을 하는지(처리, 기록, 삼킴) 적어보세요."
    },
    {
      id: "j5l3", title: "logging: print 를 졸업하기", en: "logging: Graduating from print",
      learn: [
        { h: "레벨이 있는 기록", b: "`print` 는 켜고 끌 수 없고, 언제 찍혔는지도 몰라요. `logging` 은 **레벨**이 있어요.\n`DEBUG` < `INFO` < `WARNING` < `ERROR` < `CRITICAL`\n설정한 레벨 **이상**만 나와요. 평소엔 INFO, 문제를 찾을 땐 DEBUG.\n모듈마다 `logging.getLogger(\"이름\")` 으로 이름을 붙이면 어디서 나온 기록인지 보여요.", code: "import logging, sys\n\nlogging.basicConfig(stream=sys.stdout, level=logging.INFO, force=True,\n                    format=\"%(levelname)s %(name)s: %(message)s\")\nlog = logging.getLogger(\"camera\")\n\nlog.debug(\"frame 12 ok\")        # INFO 보다 낮아서 안 나와요\nlog.info(\"camera started\")\nlog.warning(\"temp %s C\", 95)", run: true },
        { h: "예외를 기록하기", b: "`except` 안에서 `log.exception(\"설명\")` 을 쓰면 메시지와 함께 **traceback 전체**가 기록돼요.\n나중에 로그만 보고도 어느 줄에서 왜 실패했는지 알 수 있어요.", code: "import logging, sys\n\nlogging.basicConfig(stream=sys.stdout, level=logging.INFO, force=True)\nlog = logging.getLogger(\"motor\")\n\ntry:\n    ratio = 10 / 0\nexcept ZeroDivisionError:\n    log.exception(\"ratio calculation failed\")\nprint(\"still running\")", run: true },
        { h: "현장에서의 로그", b: "• systemd 서비스가 화면에 찍는 것은 **journal** 로 들어가요. `journalctl -u 서비스이름` 으로 봐요.\n• 파일에 쓴다면 `RotatingFileHandler` 로 **크기를 제한**해요. 안 그러면 작은 보드의 디스크가 차요.\n• 좋은 메시지에는 **무엇이, 어느 장치에서, 어떤 값으로**가 들어 있어요.\n• 비밀번호와 토큰은 로그에 적지 않아요.", tip: "`\"error!\"` 는 쓸모없는 로그예요. `\"cam0 read failed: timeout after 2.0 s (retry 3/3)\"` 은 새벽 3시의 나를 구해줘요." }
      ],
      quiz: [
        { t: "order", q: "로그 레벨을 낮은 것부터 놓으세요.", lines: ["DEBUG", "INFO", "WARNING", "ERROR"], ex: "**DEBUG < INFO < WARNING < ERROR** (< CRITICAL). 설정한 레벨 이상만 나와요." },
        { t: "mc", q: "`level=logging.WARNING` 으로 설정하면 무엇이 나오나요?", o: ["WARNING 과 그보다 높은 것만", "WARNING 하나만 정확히", "WARNING 과 그보다 낮은 것", "DEBUG 를 뺀 모든 레벨"], a: 0, ex: "설정한 레벨 **이상**만 나와요. INFO 와 DEBUG 는 걸러져요." },
        { t: "mc", q: "`except` 블록에서 traceback 까지 기록하려면?", o: ["log.exception(\"...\")", "log.error(\"...\", e)", "log.warning(str(e))", "print(\"error:\", e)"], a: 0, ex: "`log.exception` 은 ERROR 레벨로 메시지와 **traceback** 을 함께 남겨요." },
        { t: "tf", q: "로그 파일을 크기 제한 없이 쌓으면 임베디드 보드의 디스크가 찰 수 있다.", a: true, ex: "실제로 흔한 현장 고장이에요. 크기를 제한하고(rotate) 오래된 것은 지워요." },
        { t: "mc", q: "가장 쓸모 있는 로그 메시지는?", o: ["cam0 read failed: timeout after 2.0 s (retry 3/3)", "ERROR: something went wrong in the camera module", "camera problem detected, please check the system", "exception occurred while running main loop!!"], a: 0, ex: "**무엇이, 어느 장치에서, 어떤 값으로** 실패했는지 있어야 로그만 보고 원인을 좁혀요." },
        { t: "code", q: "직접 써보세요: 온도가 80 이상이면 `log.warning(\"temp high: %s\", t)`, 아니면 `log.info(\"temp ok: %s\", t)` 를 남기세요. (`log` 는 밖에서 받아요. 채점할 때는 기록만 하는 가짜 로거가 들어가요)", code: "def check_temp(t, log):\n    print(\"temp\", t)\n", tests: [["run_check(85)", "[('WARNING', 'temp high: 85')]"], ["run_check(40)", "[('INFO', 'temp ok: 40')]"], ["run_check(80)", "[('WARNING', 'temp high: 80')]"]], sol: "def check_temp(t, log):\n    if t >= 80:\n        log.warning(\"temp high: %s\", t)\n    else:\n        log.info(\"temp ok: %s\", t)", setup: "class __FakeLog:\n    def __init__(self):\n        self.lines = []\n    def _add(self, lv, m, a):\n        self.lines.append((lv, m % a if a else m))\n    def debug(self, m, *a): self._add('DEBUG', m, a)\n    def info(self, m, *a): self._add('INFO', m, a)\n    def warning(self, m, *a): self._add('WARNING', m, a)\n    def error(self, m, *a): self._add('ERROR', m, a)\ndef run_check(t):\n    lg = __FakeLog()\n    check_temp(t, lg)\n    return lg.lines", ex: "레벨을 나누면 현장에서 `WARNING` 이상만 걸러 볼 수 있어요. 로거를 **인자로 받으면** 테스트에서 가짜를 넣을 수 있어요 (의존성 주입)." }
      ],
      mission: "내 스크립트 하나에서 `print` 세 개를 골라 알맞은 레벨의 `log.info` / `log.warning` / `log.error` 로 바꿔보세요."
    },
    {
      id: "j5l4", title: "다른 명령 부르기: subprocess", en: "Calling Other Commands: subprocess",
      learn: [
        { h: "subprocess.run 과 결과 읽기", b: "Python에서 `ping`, `systemctl`, `iperf3` 같은 **명령을 실행**할 때 써요.\n명령은 **리스트**로 줘요. 결과에서 세 가지를 봐요:\n• `returncode`: **0 이면 성공**, 아니면 실패\n• `stdout`: 정상 출력\n• `stderr`: 에러 출력\n`text=True` 를 주면 바이트가 아니라 문자열로 받아요.", code: "import subprocess\n\nr = subprocess.run([\"ping\", \"-c\", \"1\", \"10.0.0.5\"],\n                   capture_output=True, text=True, timeout=5)\nif r.returncode == 0:\n    print(\"reachable\")\nelse:\n    print(\"no reply:\", r.stderr.strip())" },
        { h: "check 와 timeout", b: "`check=True` 를 주면 실패(0이 아닌 코드)일 때 `CalledProcessError` 예외가 나요. 실패를 **깜빡 지나치지 않게** 해줘요.\n`timeout=5` 는 5초 안에 안 끝나면 프로세스를 죽이고 `TimeoutExpired` 예외를 내요. 멈춘 명령 때문에 스크립트 전체가 **영원히 기다리는 것**을 막아요.", code: "try:\n    subprocess.run([\"systemctl\", \"restart\", \"camera\"],\n                   check=True, timeout=10)\nexcept subprocess.CalledProcessError as e:\n    log.error(\"restart failed with code %s\", e.returncode)\nexcept subprocess.TimeoutExpired:\n    log.error(\"restart did not finish in 10 s\")" },
        { h: "shell=True 는 조심", b: "`subprocess.run(f\"ping {host}\", shell=True)` 처럼 **문자열 + shell=True** 로 쓰면, `host` 에 `; rm -rf /` 같은 것이 들어왔을 때 **그대로 실행돼요** (명령 주입).\n리스트로 주면 각 칸이 인자 하나로만 쓰여서 안전해요.\n파이프(`|`)가 꼭 필요하면 Python 쪽에서 출력을 받아 처리해요.", tip: "AI가 쓴 코드를 볼 때: `shell=True` 와 f-string 이 한 줄에 있으면 멈추고 물어보세요. 그 값은 어디서 오나요?" }
      ],
      quiz: [
        { t: "mc", q: "`returncode` 가 0 이면?", o: ["명령이 성공했다", "명령이 실패했다", "아직 실행 중이다", "출력이 없다"], a: 0, ex: "리눅스의 약속: **0 = 성공**, 그 밖의 숫자 = 실패." },
        { t: "fill", q: "출력을 바이트가 아닌 문자열로 받으려면?", code: "subprocess.run(cmd, capture_output=True, ___=True)", o: ["text", "shell", "check", "string"], a: 0, ex: "`text=True` 가 없으면 `stdout` 은 `b\"...\"` 바이트예요." },
        { t: "mc", q: "`check=True` 인데 명령이 실패하면?", o: ["CalledProcessError 예외가 난다", "returncode만 0이 아닌 값이 된다", "stderr를 출력하고 계속 진행한다", "같은 명령을 한 번 더 실행한다"], a: 0, ex: "실패를 **예외로** 바꿔줘서, 확인을 잊어도 지나치지 않아요." },
        { t: "tf", q: "사용자가 입력한 값을 f-string 으로 넣어 `shell=True` 로 실행해도 안전하다.", a: false, ex: "입력에 `;` 나 `&&` 가 있으면 **다른 명령까지 실행**돼요. 리스트로 주세요." },
        { t: "mc", q: "`timeout=5` 인데 명령이 5초 안에 안 끝나면?", o: ["프로세스를 죽이고 TimeoutExpired 예외가 난다", "경고만 찍고 프로세스가 끝날 때까지 계속 기다린다", "프로세스는 그대로 두고 None을 돌려준다", "returncode -1로 예외 없이 조용히 끝난다"], a: 0, ex: "timeout 이 없으면 멈춘 명령 하나가 스크립트 전체를 붙잡아요." },
        { t: "code", q: "직접 써보세요: `subprocess.run([\"ping\", ...]).stdout` 로 받은 ping 출력에서 **손실률(%)** 을 숫자로 꺼내세요. 손실 줄이 없으면 `None`.", code: "def loss_percent(output):\n    for line in output.splitlines():\n        # 'packet loss' 가 든 줄을 찾아 % 앞의 숫자를 꺼내세요\n        pass\n    return None\n", tests: [["loss_percent('PING 10.0.0.5\\n20 packets transmitted, 19 received, 5% packet loss, time 19027ms')", "5.0"], ["loss_percent('3 packets transmitted, 0 received, 100% packet loss')", "100.0"], ["loss_percent('ping: unknown host')", "None"]], sol: "def loss_percent(output):\n    for line in output.splitlines():\n        if \"packet loss\" in line:\n            for part in line.split(\",\"):\n                if \"packet loss\" in part:\n                    return float(part.strip().split(\"%\")[0])\n    return None", ex: "명령 출력은 그냥 글자예요. 줄로 나누고(`splitlines`), 쉼표로 나누고, `%` 앞을 `float()` 로 바꾸면 돼요. 정규식 `re.search(r\"([\\d.]+)% packet loss\", line)` 도 좋아요." }
      ],
      mission: "AI 없이 써보세요: `subprocess.run` 으로 `ping -c 1` 을 실행하고 returncode 로 '연결됨 / 안 됨'을 출력하는 함수. timeout 도 넣으세요."
    },
    {
      id: "j5l5", title: "스크립트의 뼈대", en: "The Skeleton of a Script",
      learn: [
        { h: "main() 과 __name__", b: "할 일을 `main()` 함수에 넣고, 맨 아래에서 부르는 모양이 표준이에요.\n`if __name__ == \"__main__\":` 은 **이 파일을 직접 실행했을 때만** 참이에요. 다른 파일이 `import` 할 때는 `main()` 이 돌지 않아요. 그래서 함수를 가져다 테스트할 수 있어요.", code: "def is_overheat(temp_c, limit=80.0):\n    return temp_c >= limit\n\ndef main():\n    print(is_overheat(95))\n    return 0\n\nif __name__ == \"__main__\":\n    main()", run: true },
        { h: "argparse: 인자 받기", b: "값을 코드에 박아 넣지 않고 **실행할 때** 받아요: `python check.py robot.log --limit 75`\n• 이름만 쓰면 **꼭 줘야 하는** 인자\n• `--` 로 시작하면 **선택** 인자. `default` 로 기본값, `type` 으로 종류를 정해요\n`-h` 도움말은 저절로 생겨요.", code: "import argparse\n\nparser = argparse.ArgumentParser(description=\"Check a robot log\")\nparser.add_argument(\"logfile\")\nparser.add_argument(\"--limit\", type=float, default=80.0)\n\nargs = parser.parse_args([\"robot.log\", \"--limit\", \"75\"])\nprint(args.logfile, args.limit)", run: true },
        { h: "종료 코드로 결과를 알려요", b: "스크립트도 명령이에요. 끝날 때 **0(성공)** 또는 **0이 아닌 수(실패)**를 돌려줘요.\n`sys.exit(main())` 처럼 `main` 이 돌려준 수를 종료 코드로 써요.\n셸의 `&&`, systemd, CI가 모두 이 숫자를 보고 다음 일을 정해요.\n전체 순서: **인자 읽기 → 로그 설정 → 일하기 → 종료 코드**", code: "import sys\n\ndef main():\n    try:\n        run_check()\n    except Exception:\n        log.exception(\"check failed\")\n        return 1\n    return 0\n\nif __name__ == \"__main__\":\n    sys.exit(main())", tip: "이 뼈대 20줄을 외워서 쓸 수 있으면, 면접의 '간단한 스크립트를 써보세요'에서 출발이 편해요." }
      ],
      quiz: [
        { t: "mc", q: "`if __name__ == \"__main__\":` 을 쓰는 이유는?", o: ["다른 파일이 import 할 때는 main 이 실행되지 않게", "명령줄에서 실행할 때 인자를 받을 수 있게 하려고", "main 안의 변수가 전역 변수로 새지 않게 하려고", "프로그램이 끝날 때 종료 코드를 돌려주게 하려고"], a: 0, ex: "직접 실행할 때만 참이에요. 그래서 함수만 **가져다 테스트**할 수 있어요." },
        { t: "mc", q: "`args.limit` 의 값은?", code: "parser.add_argument(\"logfile\")\nparser.add_argument(\"--limit\", type=float, default=80.0)\nargs = parser.parse_args([\"a.log\"])", o: ["80.0", "None", "\"a.log\"", "에러가 난다"], a: 0, ex: "`--limit` 을 안 줬으니 **default** 인 80.0 이에요." },
        { t: "tf", q: "종료 코드 0 은 실패를 뜻한다.", a: false, ex: "**0 = 성공**. 0이 아닌 수가 실패예요." },
        { t: "order", q: "스크립트 뼈대의 순서는?", lines: ["인자를 읽는다 (argparse)", "로그를 설정한다", "일을 한다 (try 안에서)", "종료 코드를 돌려준다"], ex: "**인자 → 로그 → 일 → 종료 코드**. 이 순서면 실패해도 기록이 남고, 부른 쪽이 결과를 알아요." },
        { t: "fill", q: "`--limit` 을 실수로 받으려면?", code: "parser.add_argument(\"--limit\", ___=float, default=80.0)", o: ["type", "kind", "as", "cast"], a: 0, ex: "`type=float` 가 없으면 `\"75\"` 라는 **문자열**로 들어와요." },
        { t: "code", q: "직접 써보세요: `argparse` 로 로그 파일(필수 위치 인자 `logfile`)과 `--limit`(정수, 기본값 80)을 받는 `parse(argv)` 를 완성하세요.", code: "import argparse\n\ndef parse(argv):\n    p = argparse.ArgumentParser()\n    # 인자 두 개를 추가하세요\n    return p.parse_args(argv)\n", tests: [["parse(['a.log']).logfile", "'a.log'"], ["parse(['a.log']).limit", "80"], ["parse(['a.log', '--limit', '90']).limit", "90"]], sol: "import argparse\n\ndef parse(argv):\n    p = argparse.ArgumentParser()\n    p.add_argument(\"logfile\")\n    p.add_argument(\"--limit\", type=int, default=80)\n    return p.parse_args(argv)", ex: "`type=int` 가 없으면 `'90'` 이라는 글자가 들어와요. `argv` 를 인자로 받으면 테스트에서 명령줄 없이 시험할 수 있어요 (실제로는 `parse(sys.argv[1:])`)." }
      ],
      mission: "빈 파일에서 시작해 AI 없이 써보세요: 인자로 로그 파일을 받고, ERROR 줄이 있으면 종료 코드 1, 없으면 0 을 돌려주는 스크립트."
    }
  ]
});
