// 월드 2 · Python 첫걸음
LP.unit({
  id: "u2", run: true, icon: "🐍", title: "Python 첫걸음", en: "Python Basics",
  why: "가장 쉬운 언어로 프로그래밍의 6가지 기본 블록 익히기",
  lessons: [
    {
      id: "u2l1", title: "변수: 이름표 붙인 상자", en: "Variables & print",
      learn: [
        { h: "변수 = 이름표 붙인 상자", b: "**변수(variable)**는 값을 담아두는 상자에 이름표를 붙인 거예요.\n`=`는 '같다'가 아니라 **'오른쪽 값을 왼쪽 상자에 넣어라'**는 뜻이에요.", code: "speed = 10\nname = \"robot1\"\nprint(speed)   # 10 출력" },
        { h: "값은 바꿀 수 있어요", b: "상자에 새 값을 넣으면 예전 값은 사라져요.\n오른쪽을 먼저 계산하고, 그 결과를 왼쪽에 넣어요.", code: "speed = 10\nspeed = speed + 5\nprint(speed)   # 15" },
        { h: "이름 짓기 규칙", b: "영어, 숫자, `_` 사용. **숫자로 시작하면 안 돼요.**\n대소문자를 구분해요 (`Speed` ≠ `speed`).\nPython은 보통 `snake_case`: `max_speed`, `camera_id`.\n`#` 뒤는 **주석(comment)**, 실행되지 않는 메모예요." }
      ],
      quiz: [
        { t: "mc", q: "출력 결과는?", code: "x = 3\nx = x + 2\nprint(x)", o: ["5", "3", "x + 2", "에러"], a: 0, ex: "오른쪽 `x + 2` = 5를 계산해서 다시 x에 넣어요." },
        { t: "mc", q: "Python에서 `=`의 뜻은?", o: ["오른쪽 값을 왼쪽 변수에 넣는다", "양쪽 값이 같은지 비교한다", "두 값을 더해서 저장한다", "왼쪽 변수를 지우고 새로 만든다"], a: 0, ex: "비교는 `==`. `=`는 **대입(assignment)**이에요." },
        { t: "mc", q: "변수 이름으로 쓸 수 **없는** 것은?", o: ["`2nd_camera`", "`camera_2`", "`_temp`", "`maxSpeed`"], a: 0, ex: "변수 이름은 **숫자로 시작할 수 없어요.**" },
        { t: "mc", q: "출력 결과는?", code: "a = 1\nb = a\na = 5\nprint(b)", o: ["1", "5", "6", "a"], a: 0, ex: "b에는 그 순간 a의 값 1이 들어갔어요. 나중에 a를 바꿔도 b는 1." },
        { t: "tf", q: "`# 속도 설정` 이라고 쓴 줄은 실행될 때 무시된다.", a: true, ex: "`#`부터 줄 끝까지는 **주석**이에요. 사람을 위한 메모." },
        { t: "code", q: "직접 써보세요: `battery` 를 **battery 자신을 써서** 15 줄이세요. 끝나면 65 가 돼야 해요.", code: "battery = 80\n# 아래에 한 줄을 쓰세요\n", tests: [["battery", "65"]], sol: "battery = 80\nbattery = battery - 15", ex: "오른쪽 `battery - 15` 를 먼저 계산(65)하고 왼쪽 상자에 다시 넣어요. `battery -= 15` 도 같은 뜻이에요." }
      ],
      mission: "PC에서 `python3`를 실행(또는 온라인 Python 사이트 이용)하고 `speed = 10`, `print(speed * 2)`를 입력해보세요."
    },
    {
      id: "u2l2", title: "자료형: 값의 종류", en: "Data Types",
      learn: [
        { h: "4가지 기본 자료형", b: "**int** 정수: `3`, `-7`\n**float** 실수: `3.14`, `0.5`\n**str** 문자열: `\"hello\"` (따옴표!)\n**bool** 참/거짓: `True`, `False` (첫 글자 대문자)" },
        { h: "type()으로 확인", b: "값의 종류가 궁금하면 `type()`.", code: "type(3)        # <class 'int'>\ntype(3.0)      # <class 'float'>\ntype(\"3\")      # <class 'str'>\ntype(True)     # <class 'bool'>" },
        { h: "종류가 다르면 조심!", b: "`\"3\"`은 숫자가 아니라 **글자** 3이에요.\n`\"3\" + 4`는 에러, `int(\"3\") + 4`는 7.\n변환: `int()`, `float()`, `str()`", tip: "센서 값을 파일에서 읽으면 보통 str로 들어와요. 계산 전에 float()로 바꾸기!" }
      ],
      quiz: [
        { t: "mc", q: "`3.0`의 자료형은?", o: ["float", "int", "str", "bool"], a: 0, ex: "소수점이 있으면 **float**예요." },
        { t: "mc", q: "출력 결과는?", code: "print(\"3\" + \"4\")", o: ["34", "7", "에러", "3 4"], a: 0, ex: "문자열끼리 `+`는 **이어 붙이기**예요." },
        { t: "mc", q: "출력 결과는?", code: "print(int(\"3\") + 4)", o: ["7", "34", "에러", "\"7\""], a: 0, ex: "`int(\"3\")`이 숫자 3이 되어 3 + 4 = 7." },
        { t: "tf", q: "Python에서 참은 `true`라고 소문자로 쓴다.", a: false, ex: "Python은 **True / False**, 첫 글자가 대문자예요." },
        { t: "mc", q: "로봇이 장애물을 감지했는지(예/아니오) 담기 좋은 자료형은?", o: ["bool", "float", "str", "int"], a: 0, ex: "예/아니오 두 가지면 **bool**이 딱이에요." },
        { t: "code", q: "직접 써보세요: 센서가 글자 `\"42\"` 를 보냈어요. 이걸 숫자로 바꾼 뒤 0.5 를 더해서 `value` 에 넣으세요. (`value` 는 float 42.5)", code: "reading = \"42\"   # 센서에서 글자로 온 값\nvalue = ___\n", tests: [["value", "42.5"], ["type(value).__name__", "'float'"]], sol: "reading = \"42\"\nvalue = int(reading) + 0.5", ex: "`\"42\" + 0.5` 는 TypeError 예요. `int(reading)` 이나 `float(reading)` 으로 **먼저 숫자로 바꿔야** 더할 수 있어요." }
      ],
      mission: "`type(10/2)`의 결과를 직접 확인해보세요. 왜 int가 아닐까요? (힌트: 다음 레슨)"
    },
    {
      id: "u2l3", title: "연산자", en: "Operators",
      learn: [
        { h: "산술 연산자", b: "`+ - * /` 는 아는 그대로.\n`/` 나누기는 항상 **float**: `10 / 2` → `5.0`\n`//` 몫: `7 // 2` → `3`\n`%` 나머지: `7 % 2` → `1`\n`**` 거듭제곱: `2 ** 3` → `8`" },
        { h: "비교 연산자 → bool", b: "`==` 같다, `!=` 다르다, `<`, `>`, `<=`, `>=`\n결과는 항상 `True` 또는 `False`.", code: "distance = 0.3\nprint(distance < 0.5)   # True" },
        { h: "논리 연산자", b: "`and` 둘 다 참일 때 참\n`or` 하나라도 참이면 참\n`not` 반대로", code: "battery_ok = True\nobstacle = False\ncan_move = battery_ok and not obstacle   # True", tip: "`%`는 짝수/홀수 판별에 자주 써요: `n % 2 == 0`이면 짝수." }
      ],
      quiz: [
        { t: "mc", q: "`7 // 2`의 결과는?", o: ["3", "3.5", "1", "4"], a: 0, ex: "`//`는 **몫**만 남겨요." },
        { t: "mc", q: "`7 % 3`의 결과는?", o: ["1", "2", "2.33", "21"], a: 0, ex: "7 = 3×2 + **1**, 나머지는 1." },
        { t: "mc", q: "출력 결과는?", code: "print(10 / 2)", o: ["5.0", "5", "2", "에러"], a: 0, ex: "`/`의 결과는 항상 **float**라서 5.0." },
        { t: "mc", q: "결과는?", code: "x = 5\nprint(x > 3 and x < 4)", o: ["False", "True", "5", "에러"], a: 0, ex: "x < 4가 False라서 `and` 전체가 **False**." },
        { t: "mc", q: "두 값이 '같은지' 비교하는 연산자는?", o: ["`==`", "`=`", "`!=`", "`=>`"], a: 0, ex: "`=`는 대입, `==`는 비교. 초보자 실수 1위!" },
        { t: "code", q: "직접 써보세요: 상자 17개를 로봇 5대가 똑같이 나눠 날라요. 한 대가 나르는 개수 `each`, 남는 개수 `left`, 그리고 '17이 10보다 크고 5도 10보다 크다'가 맞는지 `both_big` 을 계산하세요.", code: "boxes = 17\nrobots = 5\neach = ___\nleft = ___\nboth_big = ___\n", tests: [["each", "3"], ["left", "2"], ["both_big", "False"]], sol: "boxes = 17\nrobots = 5\neach = boxes // robots\nleft = boxes % robots\nboth_big = boxes > 10 and robots > 10", ex: "`//` 는 몫(3), `%` 는 나머지(2). `and` 는 **둘 다** 참이어야 True 라서 `5 > 10` 때문에 False 예요." }
      ],
      mission: "1부터 20까지 중 3의 배수를 판별하는 식을 생각해보세요. (힌트: `%`)"
    },
    {
      id: "u2l4", title: "조건문 if", en: "if / elif / else",
      learn: [
        { h: "갈림길 만들기", b: "**조건문(if)**은 조건이 참일 때만 코드를 실행해요.\n줄 끝의 `:`와 **들여쓰기(4칸)**가 중요해요. 들여쓴 부분이 'if 안쪽'이에요.", code: "distance = 0.3\nif distance < 0.5:\n    print(\"멈춰!\")\nprint(\"끝\")" },
        { h: "elif, else", b: "위에서부터 검사해서 **처음 참인 하나만** 실행해요.", pre: "battery = 35", code: "if battery > 50:\n    print(\"정상\")\nelif battery > 20:\n    print(\"절약 모드\")\nelse:\n    print(\"충전하러 가기\")" },
        { h: "들여쓰기가 문법이다", b: "다른 언어는 `{ }`로 묶지만 Python은 **들여쓰기**로 묶어요.\n들여쓰기가 틀리면 `IndentationError`가 나요.", tip: "에디터에서 Tab 대신 스페이스 4칸을 쓰는 게 표준(PEP 8)이에요." }
      ],
      quiz: [
        { t: "mc", q: "battery = 30 일 때 출력은?", pre: "battery = 30", code: "if battery > 50:\n    print(\"정상\")\nelif battery > 20:\n    print(\"절약 모드\")\nelse:\n    print(\"충전\")", o: ["절약 모드", "정상", "충전", "절약 모드, 충전"], a: 0, ex: "30 > 50 거짓, 30 > 20 참 → **절약 모드** 하나만." },
        { t: "bug", q: "에러가 나는 줄을 찾아보세요.", lines: ["speed = 3", "if speed > 2", "    print(\"빠름\")"], a: 1, ex: "if 줄 끝에 **콜론 `:`**이 빠졌어요." },
        { t: "mc", q: "x = 10 일 때 출력되는 줄 수는?", pre: "x = 10", code: "if x > 5:\n    print(\"A\")\nif x > 8:\n    print(\"B\")\nelse:\n    print(\"C\")", o: ["2줄 (A, B)", "1줄 (A만)", "3줄 (A, B, C)", "1줄 (C만)"], a: 0, ex: "if가 **두 개 따로** 있어요. 각각 검사해서 A, B 출력." },
        { t: "tf", q: "if-elif-else 묶음에서는 조건이 여러 개 참이어도 하나만 실행된다.", a: true, ex: "위에서부터 **처음 참인 것 하나**만 실행돼요." },
        { t: "order", q: "'거리가 0.5 미만이면 정지, 아니면 전진' 코드를 맞춰보세요.", lines: ["if distance < 0.5:", "    stop()", "else:", "    go_forward()"], ex: "if → 안쪽 → else → 안쪽. 들여쓰기로 묶음을 표현해요." },
        { t: "code", q: "직접 써보세요: 온도 `temp` 가 80 이상이면 `\"HOT\"`, 50 이상이면 `\"WARM\"`, 나머지는 `\"OK\"` 를 돌려주게 if 문을 완성하세요. (함수 틀은 이미 있어요. 안쪽만 채우면 돼요)", code: "def level(temp):\n    # 80 이상 → \"HOT\", 50 이상 → \"WARM\", 나머지 → \"OK\"\n    if ___:\n        return \"HOT\"\n    return \"OK\"\n", tests: [["level(85)", "'HOT'"], ["level(80)", "'HOT'"], ["level(79.9)", "'WARM'"], ["level(50)", "'WARM'"], ["level(12)", "'OK'"]], sol: "def level(temp):\n    if temp >= 80:\n        return \"HOT\"\n    elif temp >= 50:\n        return \"WARM\"\n    else:\n        return \"OK\"", ex: "경계값 80 과 50 이 **포함**이라 `>=` 를 써요. 큰 조건부터 검사해야 85 가 WARM 으로 빠지지 않아요." }
      ],
      mission: "온도 값을 받아 30 이상 '더움', 10 미만 '추움', 나머지 '적당'을 출력하는 if문을 써보세요."
    },
    {
      id: "u2l5", title: "반복문 for, while", en: "Loops",
      learn: [
        { h: "for: 정해진 만큼 반복", b: "`range(n)`은 **0부터 n-1까지**의 숫자를 만들어요.", code: "for i in range(3):\n    print(i)\n# 0\n# 1\n# 2" },
        { h: "while: 조건이 참인 동안", b: "언제 끝날지 모를 때 써요. 조건이 계속 참이면 **무한 루프**!", code: "battery = 3\nwhile battery > 0:\n    print(\"작업 중\")\n    battery = battery - 1", tip: "로봇의 메인 루프는 일부러 `while True:`로 무한 반복해요." },
        { h: "break와 continue", b: "`break`: 반복을 **즉시 끝내기**\n`continue`: 이번 회차만 건너뛰고 **다음 회차로**", code: "for i in range(10):\n    if i == 3:\n        break\n    print(i)   # 0 1 2" }
      ],
      quiz: [
        { t: "mc", q: "`range(4)`가 만드는 숫자는?", o: ["0, 1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3, 4", "4"], a: 0, ex: "**0부터 시작, 4는 포함 안 함**." },
        { t: "mc", q: "출력되는 마지막 값은?", code: "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)", o: ["6", "10", "3", "4"], a: 0, ex: "range(1, 4) = 1, 2, 3 → 1+2+3 = **6**" },
        { t: "bug", q: "이 코드는 끝나지 않아요. 문제의 줄은?", lines: ["n = 5", "while n > 0:", "    print(n)", "    n = n + 1"], a: 3, ex: "n이 계속 **커져서** 조건이 영원히 참. `n = n - 1`이어야 해요." },
        { t: "mc", q: "출력 결과는?", code: "for i in range(5):\n    if i == 2:\n        continue\n    print(i)", o: ["0 1 3 4", "0 1", "0 1 2 3 4", "2"], a: 0, ex: "`continue`는 i가 2인 회차만 건너뛰어요." },
        { t: "tf", q: "로봇 제어 프로그램은 일부러 `while True:` 같은 무한 루프를 쓰기도 한다.", a: true, ex: "Sense-Plan-Act를 **멈출 때까지 계속** 돌려야 하니까요." },
        { t: "code", q: "직접 써보세요: 온도 리스트에서 80 이상인 값이 몇 개인지 세는 반복문을 완성하세요.", code: "def count_hot(temps):\n    n = 0\n    for t in temps:\n        # 80 이상이면 n 을 1 늘리세요\n        pass\n    return n\n", tests: [["count_hot([90, 70, 85])", "2"], ["count_hot([80])", "1"], ["count_hot([])", "0"], ["count_hot([10, 20])", "0"]], sol: "def count_hot(temps):\n    n = 0\n    for t in temps:\n        if t >= 80:\n            n += 1\n    return n", ex: "`for` 가 값을 하나씩 꺼내고, 조건이 맞을 때만 `n += 1`. 빈 리스트면 반복이 한 번도 안 돌아서 0 이에요." }
      ],
      mission: "1부터 100까지 더하는 for문을 써서 결과가 5050인지 확인해보세요."
    },
    {
      id: "u2l6", title: "함수", en: "Functions",
      learn: [
        { h: "함수 = 이름 붙인 코드 묶음", b: "자주 쓰는 코드를 묶고 이름을 붙여요. **한 번 만들고 여러 번 호출(call)**.", code: "def greet(name):\n    print(\"안녕, \" + name)\n\ngreet(\"로봇\")\ngreet(\"카메라\")" },
        { h: "매개변수와 return", b: "**매개변수(parameter)**: 함수에 넣는 입력\n**return**: 함수가 돌려주는 출력\nreturn을 만나면 함수는 **즉시 끝나요**.", code: "def area(w, h):\n    return w * h\n\nresult = area(3, 4)   # 12" },
        { h: "왜 함수를 쓸까?", b: "1) 반복 줄이기 2) 이름으로 의미 전달 3) 고칠 곳이 한 군데\n좋은 함수는 **한 가지 일**만 해요.", tip: "return이 없는 함수는 `None`을 돌려줘요. print와 return은 달라요!" }
      ],
      quiz: [
        { t: "mc", q: "출력 결과는?", code: "def double(x):\n    return x * 2\n\nprint(double(5) + 1)", o: ["11", "12", "10", "에러"], a: 0, ex: "double(5) = 10, 10 + 1 = **11**" },
        { t: "mc", q: "함수를 **정의**할 때 쓰는 키워드는?", o: ["def", "func", "function", "fn"], a: 0, ex: "Python은 `def`. C++, JS와 달라요." },
        { t: "mc", q: "출력 결과는?", code: "def f():\n    print(\"A\")\n\nx = f()\nprint(x)", o: ["A 다음 줄에 None", "A 한 줄만", "None 한 줄만", "에러 (return 없음)"], a: 0, ex: "f()가 A를 출력하고, return이 없으니 x는 **None**." },
        { t: "order", q: "섭씨→화씨 변환 함수를 완성하세요.", lines: ["def c_to_f(c):", "    f = c * 9 / 5 + 32", "    return f", "print(c_to_f(100))"], ex: "정의 → 계산 → 반환 → 호출." },
        { t: "tf", q: "return을 만나면 함수 안의 나머지 코드는 실행되지 않는다.", a: true, ex: "return은 값을 돌려주며 **함수를 끝내요**." },
        { t: "code", q: "직접 써보세요: 섭씨를 화씨로 바꾸는 함수 `c_to_f(c)` 를 **처음부터** 만드세요. 식은 `c × 9 / 5 + 32`.", code: "# 여기에 def 로 시작하는 함수를 쓰세요\n", tests: [["c_to_f(0)", "32"], ["c_to_f(100)", "212"], ["c_to_f(-40)", "-40"]], sol: "def c_to_f(c):\n    return c * 9 / 5 + 32", ex: "`def 이름(매개변수):` 다음 줄은 들여쓰고, 결과는 `print` 가 아니라 **`return`** 으로 돌려줘야 다른 코드가 쓸 수 있어요." }
      ],
      mission: "두 점 (x1, y1), (x2, y2) 사이의 거리를 구하는 함수 `distance()`를 만들어보세요. (힌트: `** 0.5`는 제곱근)"
    }
  ]
});
