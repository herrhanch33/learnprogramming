// 월드 11 · 알고리즘과 자료구조 (2단계)
LP.unit({
  id: "u11", run: true, tier: 2, icon: "🧮", title: "알고리즘과 자료구조", en: "Algorithms & Data Structures",
  why: "느린 코드를 알아보고, 석사·면접에서 꼭 묻는 기본기 다지기",
  lessons: [
    {
      id: "u11l1", title: "빠른 코드, 느린 코드: Big-O", en: "Big-O & Binary Search",
      learn: [
        { h: "Big-O = 데이터가 커지면 얼마나 느려지나", b: "**Big-O**는 입력 크기 n이 커질 때 시간이 **어떤 모양으로 늘어나는지**를 나타내요.\n`O(1)`: n과 상관없이 일정\n`O(n)`: n에 비례\n`O(n²)`: n이 10배면 100배\n`O(log n)`: n이 2배가 돼도 한 단계만 늘어요", tip: "정확한 초가 아니라 **늘어나는 모양**을 봐요. 로그 1만 줄과 1,000만 줄의 차이가 여기서 나와요." },
        { h: "반복문 안의 반복문 = O(n²)", run: false, b: "모든 쌍을 비교하면 n×n번 일해요.\n점 1,000개면 100만 번, 점 10만 개(라이다 한 프레임쯤)면 100억 번이에요.", code: "for a in points:\n    for b in points:\n        if dist(a, b) < 0.1:\n            near += 1" },
        { h: "이진 탐색 = O(log n)", b: "**정렬된** 목록이면 가운데를 보고 절반을 버리는 걸 반복해요. 100만 개도 약 20번이면 찾아요.\n파이썬에는 `bisect` 모듈이 있어요.", code: "import bisect\ntimes = [0.0, 0.1, 0.2, 0.3, 0.4]  # 정렬된 타임스탬프\ni = bisect.bisect_left(times, 0.25)  # → 3" }
      ],
      quiz: [
        { t: "mc", q: "n이 10배 커지면 `O(n²)` 알고리즘의 시간은 대략?", o: ["100배", "10배", "2배", "그대로"], a: 0, ex: "(10n)² = 100n². **제곱**으로 늘어요." },
        { t: "mc", q: "정렬된 100만 개 목록에서 이진 탐색은 대략 몇 번 비교할까요?", o: ["약 20번", "약 1,000번", "약 50만 번", "약 100만 번"], a: 0, ex: "2²⁰ ≈ 100만. 매번 절반을 버리니 **log₂ n**번이에요." },
        { t: "tf", q: "이진 탐색은 정렬되지 않은 리스트에서도 그대로 쓸 수 있다.", a: false, ex: "'가운데보다 크면 오른쪽에 있다'는 보장이 있어야 해요. **정렬**이 전제예요." },
        { t: "mc", q: "`seen`이 리스트일 때 이 코드의 시간 복잡도는?", run: false, code: "for x in data:\n    if x in seen:\n        dup += 1\n    seen.append(x)", o: ["O(n²)", "O(n)", "O(log n)", "O(1)"], a: 0, ex: "리스트의 `in`은 하나씩 훑는 **O(n)**. 그걸 n번 하니 O(n²). 다음 레슨에서 set으로 O(n)까지 줄여요." },
        { t: "fill", q: "리스트 맨 앞에서 꺼내는 `list.pop(0)`은 ___ 예요. 뒤의 원소를 전부 한 칸씩 당겨야 하거든요.", o: ["O(n)", "O(1)", "O(log n)", "O(n²)"], a: 0, ex: "그래서 큐는 `collections.deque`를 써요. `popleft()`는 O(1)이에요." },
        { t: "code", q: "직접 써보세요: 정렬된 리스트에서 `target` 의 위치를 **이진 탐색**으로 찾으세요. 없으면 -1.", code: "def bsearch(xs, target):\n    lo, hi = 0, len(xs) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        # 같으면 mid, 작으면 오른쪽 반, 크면 왼쪽 반\n        break\n    return -1\n", tests: [["bsearch([1, 3, 5, 7, 9], 7)", "3"], ["bsearch([1, 3, 5, 7, 9], 1)", "0"], ["bsearch([1, 3, 5, 7, 9], 9)", "4"], ["bsearch([1, 3, 5, 7, 9], 4)", "-1"], ["bsearch([], 1)", "-1"]], sol: "def bsearch(xs, target):\n    lo, hi = 0, len(xs) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if xs[mid] == target:\n            return mid\n        elif xs[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1", ex: "한 번에 절반씩 버려서 O(log n). `lo = mid + 1`, `hi = mid - 1` 처럼 **mid 를 빼야** 끝없이 도는 일이 없어요." }
      ],
      mission: "내 스크립트나 회사 코드에서 반복문 안에 반복문이 있는 곳을 하나 찾아, 데이터가 10배 많아지면 얼마나 느려질지 적어보세요."
    },
    {
      id: "u11l2", title: "딕셔너리와 집합: 찾기를 O(1)로", en: "Hash Tables (dict & set)",
      learn: [
        { h: "해시 = 이름표로 바로 찾는 사물함", b: "**dict**와 **set**은 속이 **해시 테이블**이에요.\n키를 숫자(해시)로 바꿔서 바로 그 칸으로 가요. 그래서 찾기·넣기·지우기가 평균 **O(1)**이에요." },
        { h: "리스트에서 찾기 vs 집합에서 찾기", b: "'이미 봤나?'를 자주 묻는다면 **set**, '이 키의 값은?'이면 **dict**.", code: "ids = list(range(1_000_000))\n999_999 in ids      # 100만 개를 훑어요: O(n)\n\nid_set = set(ids)\n999_999 in id_set   # 바로 찾아요: O(1)" },
        { h: "키가 될 수 있는 것", b: "키는 **바뀌지 않는(immutable)** 값이어야 해요: 숫자, 문자열, 튜플. 리스트는 안 돼요.\n'로봇별 마지막 상태'처럼 '무엇별 무엇'은 거의 항상 dict예요.", code: "last_seen = {}\nlast_seen[\"robot_07\"] = \"09:14\"\ngrid = {(3, 4): \"obstacle\"}  # 튜플 키 OK" }
      ],
      quiz: [
        { t: "mc", q: "'이 메시지 ID를 이미 처리했나?'를 초당 수천 번 확인해야 해요. 가장 알맞은 것은?", o: ["set", "list", "str", "tuple"], a: 0, ex: "set의 `in`은 평균 **O(1)**이에요." },
        { t: "bug", q: "에러가 나는 줄은?", lines: ["cells = {}", "cells[(1, 2)] = 'free'", "cells[[3, 4]] = 'wall'", "print(len(cells))"], a: 2, ex: "리스트는 바뀔 수 있어서 **해시할 수 없어요** (TypeError: unhashable type). 튜플 `(3, 4)`를 써요." },
        { t: "tf", q: "dict에서 키로 값을 찾는 시간은 dict가 100배 커져도 평균적으로 거의 같다.", a: true, ex: "해시 테이블이라 평균 **O(1)**이에요." },
        { t: "fill", q: "에러 종류별 개수를 세려고 해요. 빈칸은?", code: "count = {}\nfor err in errors:\n    count[err] = count.___(err, 0) + 1", o: ["get", "pop", "keys", "append"], a: 0, ex: "`get(key, 기본값)`은 키가 없으면 기본값을 줘요. `collections.Counter`를 써도 돼요." },
        { t: "mc", q: "로봇 21대의 '로봇 ID → 마지막 배터리 값'을 저장하기에 가장 자연스러운 것은?", o: ["dict", "list 두 개", "set", "문자열 하나"], a: 0, ex: "'무엇별 무엇' = **키 → 값** = dict." },
        { t: "code", q: "직접 써보세요: ID 리스트에서 **두 번째로 나온 첫 번째 ID** 를 돌려주세요 (없으면 None). `set` 으로 본 것을 기억하면 O(n) 이에요.", code: "def first_duplicate(ids):\n    seen = set()\n    for x in ids:\n        pass\n    return None\n", tests: [["first_duplicate([3, 1, 4, 1, 5])", "1"], ["first_duplicate(['a', 'b', 'a'])", "'a'"], ["first_duplicate([1, 2, 3])", "None"], ["first_duplicate([2, 7, 7, 2])", "7"]], sol: "def first_duplicate(ids):\n    seen = set()\n    for x in ids:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None", ex: "`x in seen` 은 set 에서 O(1) 이에요. 리스트로 했다면 매번 전부 훑어서 O(n²) 이 돼요." }
      ],
      mission: "로그 파일에서 에러 종류별 개수를 `collections.Counter`로 세는 5줄짜리 스크립트를 써보세요."
    },
    {
      id: "u11l3", title: "스택, 큐, 덱: 줄 세우기", en: "Stack, Queue & Deque",
      learn: [
        { h: "스택 = 접시 쌓기 (LIFO)", b: "마지막에 넣은 걸 먼저 꺼내요 (**L**ast **I**n **F**irst **O**ut).\n되돌리기(undo), 함수 호출, 깊이 우선 탐색(DFS)이 스택이에요.", code: "stack = []\nstack.append('a')\nstack.append('b')\nstack.pop()  # 'b'" },
        { h: "큐 = 줄 서기 (FIFO)", b: "먼저 온 게 먼저 나가요 (**F**irst **I**n **F**irst **O**ut).\n센서 데이터 버퍼, 작업 대기열, 너비 우선 탐색(BFS)이 큐예요.", code: "from collections import deque\nq = deque()\nq.append('frame1')\nq.append('frame2')\nq.popleft()  # 'frame1'" },
        { h: "고정 길이 버퍼: deque(maxlen=N)", pre: "from collections import deque", b: "최근 N개만 남기고 오래된 건 자동으로 버려요. 최근 10프레임 평균, 최근 100줄 로그 같은 **링 버퍼**에 딱이에요.\nROS 2 QoS의 `depth`도 같은 생각이에요.", code: "recent = deque(maxlen=3)\nfor v in [1, 2, 3, 4]:\n    recent.append(v)\nprint(list(recent))  # [2, 3, 4]" }
      ],
      quiz: [
        { t: "mc", q: "카메라 프레임을 도착한 순서대로 처리해야 해요. 어떤 구조?", o: ["큐 (FIFO)", "스택 (LIFO)", "set", "정렬된 리스트"], a: 0, ex: "먼저 온 프레임을 먼저 처리 = **큐**." },
        { t: "type", q: "출력은?", code: "from collections import deque\nd = deque(maxlen=2)\nfor v in [5, 6, 7]:\n    d.append(v)\nprint(d[0])", a: ["6"], ex: "maxlen=2라서 5가 밀려나고 [6, 7]. `d[0]`은 6." },
        { t: "tf", q: "스택에서 pop하면 가장 먼저 넣은 값이 나온다.", a: false, ex: "스택은 **마지막에 넣은 것**이 먼저 나와요 (LIFO)." },
        { t: "order", q: "스택에 A, B, C를 차례로 넣고 세 번 pop 했을 때 나오는 순서는?", lines: ["C", "B", "A"], ex: "마지막에 넣은 C부터 나와요." },
        { t: "mc", q: "큐에서 `deque.popleft()`가 `list.pop(0)`보다 좋은 이유는?", o: ["O(1)이라 데이터가 많아도 빨라요", "더 많은 항목을 담을 수 있어서", "넣는 순서대로 자동 정렬해서", "여러 스레드에서 동시에 써서"], a: 0, ex: "리스트는 앞을 빼면 전부 당겨야 해서 O(n)이에요." },
        { t: "code", q: "직접 써보세요: 괄호 `()[]{}` 가 올바르게 짝지어졌는지 **스택**으로 검사하세요.", code: "def balanced(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in s:\n        pass\n    return True\n", tests: [["balanced('([]{})')", "True"], ["balanced('([)]')", "False"], ["balanced('((')", "False"], ["balanced('')", "True"], ["balanced('a[b(c)]')", "True"], ["balanced(')(')", "False"]], sol: "def balanced(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in s:\n        if ch in '([{':\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack", ex: "여는 괄호는 쌓고, 닫는 괄호가 오면 **맨 위**와 짝인지 봐요(LIFO). 끝났을 때 스택이 비어 있어야 해요." }
      ],
      mission: "센서 값 스트림에서 최근 10개의 이동 평균을 `deque(maxlen=10)`으로 계산하는 함수를 써보세요."
    },
    {
      id: "u11l4", title: "그래프 탐색: BFS에서 A*까지", en: "Graph Search: BFS to A*",
      learn: [
        { h: "지도 = 그래프", b: "**노드**(점)와 **엣지**(연결)로 이뤄진 게 그래프예요.\n격자 지도의 칸, 공장 안의 웨이포인트, 네트워크 장비가 다 노드예요.", code: "graph = {\n    'dock': ['A'],\n    'A': ['dock', 'B', 'C'],\n    'B': ['A', 'silo'],\n    'C': ['A'],\n    'silo': ['B']\n}" },
        { h: "BFS = 가까운 곳부터 넓게", b: "큐를 써서 1칸 거리, 2칸 거리… 순서로 퍼져요.\n모든 이동 비용이 같으면 BFS가 처음 찾은 경로가 **최단 경로**예요.", code: "def bfs(g, start, goal):\n    q = deque([[start]])\n    seen = {start}\n    while q:\n        path = q.popleft()\n        if path[-1] == goal:\n            return path\n        for nxt in g[path[-1]]:\n            if nxt not in seen:\n                seen.add(nxt)\n                q.append(path + [nxt])" },
        { h: "다익스트라와 A*", b: "길마다 비용이 다르면 **다익스트라(Dijkstra)**: 지금까지 비용이 가장 작은 노드부터 꺼내요 (우선순위 큐 `heapq`).\n**A***는 여기에 '목표까지 남은 거리 추정(휴리스틱)'을 더해 목표 쪽부터 살펴요. Nav2 같은 경로 계획기의 기본 아이디어예요.", tip: "휴리스틱이 실제 거리보다 **크지 않으면** A*는 최단 경로를 보장해요. 직선거리가 대표적이에요." }
      ],
      quiz: [
        { t: "mc", q: "모든 이동 비용이 같은 격자에서 최단 경로를 찾는 가장 간단한 방법은?", o: ["BFS", "DFS", "정렬", "이진 탐색"], a: 0, ex: "BFS는 거리 순서로 퍼지니 먼저 도착한 경로가 최단이에요." },
        { t: "fill", q: "BFS는 ___ 를, DFS는 스택(또는 재귀)을 써요.", o: ["큐", "해시", "힙", "트리"], a: 0, ex: "넓게 = 큐, 깊게 = 스택." },
        { t: "tf", q: "A*에서 직선거리를 휴리스틱으로 쓰면 최단 경로를 찾을 수 있다.", a: true, ex: "직선거리는 실제 경로보다 항상 짧거나 같아요 (허용 가능한 휴리스틱)." },
        { t: "bug", q: "이 BFS는 사이클이 있는 그래프에서 끝나지 않아요. 문제의 줄은?", lines: ["q = deque([start])", "while q:", "    node = q.popleft()", "    for nxt in g[node]:", "        q.append(nxt)"], a: 4, ex: "방문 기록(`seen`) 없이 계속 넣어서 A→B→A→B… 무한 반복이에요. `if nxt not in seen:`으로 확인하고 넣어야 해요." },
        { t: "mc", q: "다익스트라가 '다음에 볼 노드'를 빠르게 고르려고 쓰는 것은?", o: ["우선순위 큐 (heapq)", "스택 (list.pop)", "큐 (deque.popleft)", "집합 (set, 방문 표시)"], a: 0, ex: "가장 비용이 작은 노드를 O(log n)에 꺼내요." },
        { t: "code", q: "직접 써보세요: 격자 지도(`#` 는 벽)에서 시작점부터 목표까지 **최소 몇 칸**인지 BFS 로 구하세요. 못 가면 -1.", code: "from collections import deque\n\ndef steps(grid, start, goal):\n    rows, cols = len(grid), len(grid[0])\n    q = deque([(start, 0)])\n    seen = {start}\n    while q:\n        (r, c), d = q.popleft()\n        if (r, c) == goal:\n            return d\n        # 위·아래·왼쪽·오른쪽 이웃을 큐에 넣으세요 (벽과 본 곳은 빼고)\n    return -1\n", tests: [["steps(['...', '.#.', '...'], (0, 0), (2, 2))", "4"], ["steps(['.#.', '.#.', '.#.'], (0, 0), (0, 2))", "-1"], ["steps(['..', '..'], (1, 1), (1, 1))", "0"], ["steps(['....', '##.#', '....'], (0, 0), (2, 0))", "6"]], sol: "from collections import deque\n\ndef steps(grid, start, goal):\n    rows, cols = len(grid), len(grid[0])\n    q = deque([(start, 0)])\n    seen = {start}\n    while q:\n        (r, c), d = q.popleft()\n        if (r, c) == goal:\n            return d\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != '#' and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                q.append(((nr, nc), d + 1))\n    return -1", ex: "BFS 는 가까운 칸부터 퍼져서 **처음 도착한 거리가 최소**예요. 큐에 넣을 때 `seen` 에 넣어야 같은 칸을 두 번 넣지 않아요." }
      ],
      mission: "종이에 현장(또는 집)의 웨이포인트 6개를 그래프로 그리고, 손으로 BFS를 돌려 최단 경로를 찾아보세요."
    }
  ]
});
