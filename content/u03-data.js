// 월드 3 · Python 데이터 다루기
LP.unit({
  id: "u3", run: true, icon: "📦", title: "Python 데이터 다루기", en: "Python Data",
  why: "데이터를 모으고 다루기, 그리고 에러 메시지 혼자 읽기",
  lessons: [
    {
      id: "u3l1", title: "리스트", en: "Lists",
      learn: [
        { h: "리스트 = 번호 붙은 칸들", b: "**리스트(list)**는 여러 값을 순서대로 담아요. `[ ]`로 만들어요.\n**번호(index)는 0부터** 시작해요!", code: "distances = [1.2, 0.8, 2.5]\nprint(distances[0])   # 1.2\nprint(distances[-1])  # 2.5 (맨 뒤)" },
        { h: "자주 쓰는 기능", b: "`len(a)` 길이\n`a.append(x)` 맨 뒤에 추가\n`a[1] = 5` 값 바꾸기\n`for d in a:` 하나씩 꺼내기", code: "readings = []\nreadings.append(0.5)\nreadings.append(0.7)\nprint(len(readings))  # 2" },
        { h: "슬라이싱", b: "`a[시작:끝]` → 시작부터 **끝 바로 앞까지**.", code: "a = [10, 20, 30, 40, 50]\na[1:3]   # [20, 30]\na[:2]    # [10, 20]\na[2:]    # [30, 40, 50]", tip: "NumPy 배열과 이미지 자르기(crop)도 이 슬라이싱 문법을 그대로 써요!" }
      ],
      quiz: [
        { t: "mc", q: "`a = [5, 6, 7]`일 때 `a[1]`은?", o: ["6", "5", "7", "에러"], a: 0, ex: "인덱스는 **0부터**: a[0]=5, a[1]=6." },
        { t: "mc", q: "출력 결과는?", code: "a = [1, 2, 3]\na.append(4)\nprint(len(a))", o: ["4", "3", "5", "[1, 2, 3, 4]"], a: 0, ex: "4를 추가해서 길이 **4**." },
        { t: "mc", q: "`a = [10, 20, 30, 40]`일 때 `a[1:3]`은?", o: ["[20, 30]", "[10, 20, 30]", "[20, 30, 40]", "[10, 20]"], a: 0, ex: "1번부터 3번 **바로 앞(2번)**까지." },
        { t: "mc", q: "`a = [3, 4, 5]`일 때 `a[3]`을 실행하면?", o: ["IndexError", "5", "3", "None"], a: 0, ex: "인덱스는 0, 1, 2까지. 3은 **범위 밖(out of range)**." },
        { t: "mc", q: "리스트의 **마지막** 값을 꺼내는 가장 간단한 방법은?", o: ["`a[-1]`", "`a[last]`", "`a[len(a)]`", "`a.end()`"], a: 0, ex: "음수 인덱스는 뒤에서부터 세요. `a[len(a)]`는 범위 밖!" },
        { t: "code", q: "직접 써보세요: 측정값 리스트에서 **마지막 3개**의 평균을 돌려주세요. (슬라이싱 `xs[-3:]`)", code: "def recent_avg(xs):\n    recent = ___\n    return sum(recent) / len(recent)\n", tests: [["recent_avg([1, 2, 3, 4, 5])", "4.0"], ["recent_avg([10, 20, 30])", "20.0"], ["recent_avg([7, 7, 7, 1, 2, 3])", "2.0"]], sol: "def recent_avg(xs):\n    recent = xs[-3:]\n    return sum(recent) / len(recent)", ex: "`xs[-3:]` 는 '뒤에서 세 번째부터 끝까지'예요. 끝 번호를 비우면 끝까지 가요." }
      ],
      mission: "센서 값 리스트 `[0.5, 0.9, 0.2, 1.4]`에서 최솟값을 for문으로 직접 찾아보세요. 그다음 `min()`으로 확인!"
    },
    {
      id: "u3l2", title: "딕셔너리", en: "Dictionaries",
      learn: [
        { h: "딕셔너리 = 이름으로 찾는 사전", b: "**딕셔너리(dict)**는 **키(key) → 값(value)** 쌍을 담아요. `{ }`로 만들어요.\n번호 대신 **이름으로** 값을 찾아요.", code: "robot = {\"name\": \"R1\", \"speed\": 1.5, \"battery\": 80}\nprint(robot[\"speed\"])   # 1.5" },
        { h: "추가, 수정, 확인", b: "", pre: "robot = {\"name\": \"R1\", \"speed\": 1.5, \"battery\": 80}", code: "robot[\"battery\"] = 75      # 수정\nrobot[\"mode\"] = \"auto\"      # 추가\nprint(\"mode\" in robot)       # True\nprint(robot.get(\"color\", \"없음\"))  # 없음" },
        { h: "어디에 쓰나?", b: "설정값(config), JSON 데이터, 탐지 결과 등.\nROS 파라미터나 YAML 설정 파일도 읽으면 딕셔너리처럼 다뤄요.", code: "detection = {\"label\": \"person\", \"score\": 0.92,\n             \"box\": [120, 40, 200, 310]}", tip: "없는 키를 `d[\"x\"]`로 꺼내면 **KeyError**. 확실하지 않으면 `d.get(\"x\")`." }
      ],
      quiz: [
        { t: "mc", q: "출력 결과는?", code: "d = {\"a\": 1, \"b\": 2}\nprint(d[\"b\"])", o: ["2", "1", "b", "에러"], a: 0, ex: "키 \"b\"의 값은 **2**." },
        { t: "mc", q: "없는 키로 `d[\"z\"]`를 꺼내면?", o: ["KeyError", "None", "0", "빈 문자열"], a: 0, ex: "`d.get(\"z\")`는 None을 돌려주지만, `d[\"z\"]`는 **KeyError**." },
        { t: "mc", q: "탐지 결과 `det = {\"label\": \"cup\", \"score\": 0.8}`에서 점수를 꺼내는 코드는?", o: ["`det[\"score\"]`", "`det[1]`", "`det.score`", "`det(\"score\")`"], a: 0, ex: "딕셔너리는 **키 이름**으로 꺼내요." },
        { t: "tf", q: "딕셔너리는 번호(0, 1, 2...)로 값을 찾는 게 기본이다.", a: false, ex: "그건 리스트. 딕셔너리는 **키**로 찾아요." },
        { t: "mc", q: "출력 결과는?", code: "cfg = {\"fps\": 30}\ncfg[\"fps\"] = 60\nprint(cfg)", o: ["{'fps': 60}", "{'fps': 30}", "{'fps': 30, 'fps': 60}", "에러"], a: 0, ex: "같은 키에 대입하면 값이 **덮어써져요**." },
        { t: "code", q: "직접 써보세요: 탐지된 라벨 리스트를 받아 **라벨별 개수** 딕셔너리를 돌려주세요. 예: `[\"cup\", \"cup\", \"person\"]` → `{\"cup\": 2, \"person\": 1}`", code: "def count_labels(labels):\n    counts = {}\n    for name in labels:\n        # counts 를 고치세요 (처음 보는 라벨이면 0 에서 시작)\n        pass\n    return counts\n", tests: [["count_labels(['cup', 'cup', 'person'])", "{'cup': 2, 'person': 1}"], ["count_labels([])", "{}"], ["count_labels(['dog'])", "{'dog': 1}"]], sol: "def count_labels(labels):\n    counts = {}\n    for name in labels:\n        counts[name] = counts.get(name, 0) + 1\n    return counts", ex: "`counts.get(name, 0)` 은 키가 없으면 0 을 돌려줘서 KeyError 없이 셀 수 있어요. `collections.Counter` 도 같은 일을 해요." }
      ],
      mission: "회사 코드에서 `.yaml` 또는 `.json` 설정 파일 하나를 열어보세요. 키와 값이 어떻게 생겼나요?"
    },
    {
      id: "u3l3", title: "문자열 다루기", en: "Strings & f-strings",
      learn: [
        { h: "f-string으로 예쁘게 출력", b: "문자열 앞에 `f`를 붙이고 `{ }` 안에 변수를 넣어요.", code: "name = \"R1\"\nbattery = 80\nprint(f\"{name} 배터리: {battery}%\")\n# R1 배터리: 80%" },
        { h: "소수점 자리 맞추기", b: "`{값:.2f}` → 소수점 2자리까지.", code: "dist = 1.23456\nprint(f\"거리 {dist:.2f} m\")   # 거리 1.23 m" },
        { h: "나누고 붙이기", b: "`split()` 쪼개서 리스트로, `join()` 리스트를 붙여서 문자열로.\n`strip()` 앞뒤 공백 제거, `upper()`/`lower()` 대소문자.", code: "line = \"0.5,0.7,0.9\"\nparts = line.split(\",\")   # ['0.5', '0.7', '0.9']\nvalues = [float(p) for p in parts]", tip: "파일·시리얼 통신에서 읽은 데이터는 문자열이라 split + float 조합을 정말 많이 써요." }
      ],
      quiz: [
        { t: "mc", q: "출력 결과는?", code: "x = 3\nprint(f\"x는 {x}\")", o: ["x는 3", "x는 {x}", "f\"x는 3\"", "에러"], a: 0, ex: "f-string은 `{ }` 안을 **값으로 바꿔요**." },
        { t: "mc", q: "`\"a,b,c\".split(\",\")`의 결과는?", o: ["['a', 'b', 'c']", "['a,b,c']", "('a', 'b', 'c')", "'a b c'"], a: 0, ex: "쉼표 기준으로 **쪼개서 리스트**." },
        { t: "mc", q: "출력 결과는?", code: "v = 2.71828\nprint(f\"{v:.1f}\")", o: ["2.7", "2.71828", "2", "3"], a: 0, ex: "`.1f` = 소수점 **1자리**." },
        { t: "mc", q: "`\"  hello \\n\".strip()`의 결과는?", o: ["'hello'", "'  hello'", "'hello \\n'", "''"], a: 0, ex: "`strip()`은 앞뒤 **공백과 줄바꿈**을 지워요." },
        { t: "fill", q: "빈칸에 들어갈 것은? (`[\"a\", \"b\"]` → `\"a-b\"`)", code: "\"-\".____([\"a\", \"b\"])", o: ["join", "split", "strip", "append"], a: 0, ex: "`구분자.join(리스트)` → 하나의 문자열." },
        { t: "code", q: "직접 써보세요: `\"cam0,41.26\"` 같은 줄을 받아 `\"cam0: 41.3 C\"` 처럼 돌려주세요. (쉼표로 나누고, 소수점 한 자리)", code: "def show(line):\n    name, temp = ___\n    return ___\n", tests: [["show('cam0,41.26')", "'cam0: 41.3 C'"], ["show('thermal,9')", "'thermal: 9.0 C'"]], sol: "def show(line):\n    name, temp = line.split(\",\")\n    return f\"{name}: {float(temp):.1f} C\"", ex: "`split(\",\")` 은 글자 조각을 줘요. 그래서 `:.1f` 로 맞추기 전에 `float()` 로 숫자로 바꿔야 해요." }
      ],
      mission: "f-string으로 `카메라 0번: 30.0 FPS` 같은 로그 한 줄을 만들어보세요."
    },
    {
      id: "u3l4", title: "에러 읽는 법", en: "Reading Errors",
      learn: [
        { h: "에러는 친절한 힌트", run: false, b: "빨간 글씨에 겁먹지 마세요. **Traceback**은 '어디서, 왜' 틀렸는지 알려주는 지도예요.\n**맨 아래 줄부터** 읽어요: 에러 종류 + 이유.", code: "Traceback (most recent call last):\n  File \"main.py\", line 3, in <module>\n    print(speed + 1)\nNameError: name 'speed' is not defined" },
        { h: "자주 만나는 에러", b: "**SyntaxError** 문법 틀림 (`:` 빠짐, 괄호 짝 안 맞음)\n**IndentationError** 들여쓰기 틀림\n**NameError** 없는 이름 (오타, 정의 전 사용)\n**TypeError** 종류가 안 맞음 (`\"3\" + 4`)\n**IndexError** 리스트 범위 밖\n**KeyError** 딕셔너리에 없는 키\n**ModuleNotFoundError** 설치 안 된 패키지" },
        { h: "디버깅 순서", b: "1) 맨 아래 줄 에러 종류 읽기\n2) `File ..., line N`으로 **어느 줄**인지 찾기\n3) 그 줄의 변수 값을 `print()`로 찍어보기\n4) 그래도 모르면 에러 메시지를 그대로 검색", tip: "Traceback의 여러 `File` 줄 중 **내가 쓴 파일**이 나오는 줄을 찾으세요. 라이브러리 내부 줄은 보통 범인이 아니에요." }
      ],
      quiz: [
        { t: "mc", q: "`print(\"나이: \" + 25)`의 에러는?", o: ["TypeError", "NameError", "SyntaxError", "IndexError"], a: 0, ex: "str과 int를 `+`로 못 합쳐요. `str(25)` 또는 f-string을 쓰세요." },
        { t: "mc", q: "Traceback은 어디부터 읽는 게 좋을까요?", o: ["맨 아래 줄", "맨 위 줄", "가운데 줄", "가장 긴 줄"], a: 0, ex: "맨 아래에 **에러 종류와 이유**가 있어요." },
        { t: "mc", q: "`import cv2`에서 `ModuleNotFoundError`가 나면?", o: ["패키지가 설치 안 됐다 (pip install)", "카메라가 연결 안 됐다 (USB 확인)", "코드에 문법 오타가 있다", "들여쓰기가 섞여 있다 (탭과 공백)"], a: 0, ex: "모듈을 못 찾음 = **설치가 안 됐거나 다른 환경**이에요." },
        { t: "mc", q: "`prnt(\"hi\")`를 실행하면?", o: ["NameError", "TypeError", "KeyError", "정상 출력"], a: 0, ex: "`prnt`라는 이름은 없어요. **오타 → NameError**." },
        { t: "bug", q: "`IndentationError`가 나는 줄은?", lines: ["def go():", "    speed = 1", "      print(speed)", "go()"], a: 2, ex: "같은 블록인데 들여쓰기가 **6칸**이에요. 4칸으로 맞춰야 해요." },
        { t: "code", q: "직접 고쳐보세요: 이 함수는 실행하면 에러가 나요. Traceback 을 읽고 고치세요. 그리고 빈 리스트면 `0.0` 을 돌려주게 하세요.", code: "def average(values):\n    total = 0\n    for v in values:\n        total = total + v\n    return total / len(value)\n", tests: [["average([1, 2, 3])", "2.0"], ["average([5])", "5.0"], ["average([])", "0.0"]], sol: "def average(values):\n    if not values:\n        return 0.0\n    total = 0\n    for v in values:\n        total = total + v\n    return total / len(values)", ex: "첫 에러는 `NameError: name 'value' is not defined` (오타). 고치면 빈 리스트에서 `ZeroDivisionError` 가 나와요. 맨 아래 줄부터 읽으면 둘 다 바로 보여요." }
      ],
      mission: "일부러 에러 3종류(NameError, TypeError, IndexError)를 만들어보고 메시지를 읽어보세요. 에러와 친해지기!"
    },
    {
      id: "u3l5", title: "클래스와 객체", en: "Classes & Objects",
      learn: [
        { h: "클래스 = 설계도, 객체 = 실물", b: "**클래스(class)**는 붕어빵 틀, **객체(object)**는 붕어빵이에요.\n하나의 설계도로 로봇 여러 대를 만들 수 있어요.", code: "class Robot:\n    def __init__(self, name):\n        self.name = name\n        self.battery = 100\n\nr1 = Robot(\"R1\")\nr2 = Robot(\"R2\")" },
        { h: "속성과 메서드", b: "**속성(attribute)**: 객체가 가진 데이터 (`self.battery`)\n**메서드(method)**: 객체가 할 수 있는 행동 (클래스 안의 함수)\n`self`는 '**이 객체 자신**'이에요.", code: "class Robot:\n    def __init__(self, name):\n        self.name = name\n        self.battery = 100\n\n    def move(self):\n        self.battery -= 10\n\nr1 = Robot(\"R1\")\nr1.move()\nprint(r1.battery)   # 90" },
        { h: "왜 중요할까?", b: "ROS 2 노드는 **클래스로** 만들어요!\n`class CameraNode(Node):` 처럼 Node 클래스를 **상속(inheritance)**받아서, 이미 있는 기능을 물려받고 내 기능만 추가해요.", tip: "`__init__`은 객체가 만들어질 때 자동으로 실행되는 **생성자(constructor)**예요." }
      ],
      quiz: [
        { t: "mc", q: "클래스와 객체의 관계로 맞는 것은?", o: ["클래스는 설계도, 객체는 그걸로 만든 실물", "둘은 이름만 다른 같은 말", "객체가 설계도, 클래스가 그걸로 만든 실물", "클래스는 값을 여러 개 담는 변수의 한 종류"], a: 0, ex: "붕어빵 틀(클래스) → 붕어빵(객체)." },
        { t: "mc", q: "출력 결과는?", code: "class Counter:\n    def __init__(self):\n        self.n = 0\n    def up(self):\n        self.n += 1\n\nc = Counter()\nc.up()\nc.up()\nprint(c.n)", o: ["2", "0", "1", "에러"], a: 0, ex: "up()을 두 번 → n은 **2**." },
        { t: "mc", q: "`__init__` 메서드는 언제 실행될까요?", o: ["객체가 만들어질 때 자동으로", "프로그램이 끝날 때 자동으로", "내가 직접 부를 때만", "클래스를 import할 때 한 번"], a: 0, ex: "**생성자**: `Robot(\"R1\")` 하는 순간 실행돼요." },
        { t: "mc", q: "`class CameraNode(Node):`에서 `(Node)`의 의미는?", o: ["Node 클래스를 상속받는다", "Node를 매개변수로 받는다", "Node를 import한다", "Node를 삭제한다"], a: 0, ex: "**상속**: Node의 기능을 물려받아요." },
        { t: "tf", q: "메서드 안에서 `self.battery`는 그 객체 자신의 battery를 뜻한다.", a: true, ex: "r1.move()면 self는 r1, r2.move()면 self는 r2." },
        { t: "code", q: "직접 써보세요: `Battery` 클래스를 완성하세요. `use(amount)` 는 레벨을 줄이고 **0 아래로는 안 내려가며** 새 레벨을 돌려줘요. `is_low()` 는 20 미만이면 True.", code: "class Battery:\n    def __init__(self, level):\n        self.level = level\n\n    def use(self, amount):\n        # self.level 을 줄이고 돌려주세요\n        pass\n\n    def is_low(self):\n        pass\n", tests: [["Battery(50).use(20)", "30"], ["Battery(10).use(30)", "0"], ["Battery(19).is_low()", "True"], ["Battery(20).is_low()", "False"]], sol: "class Battery:\n    def __init__(self, level):\n        self.level = level\n\n    def use(self, amount):\n        self.level = max(0, self.level - amount)\n        return self.level\n\n    def is_low(self):\n        return self.level < 20", ex: "메서드 안에서는 `self.level` 로 그 객체의 값을 읽고 바꿔요. `max(0, …)` 가 0 아래로 내려가지 않게 막아요." }
      ],
      mission: "`Camera` 클래스를 만들어보세요: 속성 `fps`, 메서드 `set_fps(new_fps)`."
    }
  ]
});
