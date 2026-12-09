// 취업 준비 3 · Python 아래의 C
LP.unit({
  id: "j3", track: "job", icon: "🔌", title: "Python 아래의 C", en: "C Under Python",
  why: "벤더 C++ SDK를 Python에서 쓰게 만드는 얇은 층: 왜 필요하고, 어디서 터지고, 다른 보드용으로 어떻게 빌드하는지",
  lessons: [
    {
      id: "j3l1", title: "얇은 C 레이어는 왜 필요한가", en: "Why a Thin C Layer",
      learn: [
        { h: "Python은 컴파일된 라이브러리를 부를 수 있어요", b: "카메라나 센서 회사는 SDK를 보통 **C++ 라이브러리**(리눅스 `.so`, 윈도우 `.dll`)와 헤더 파일로 줘요.\nPython은 이런 **공유 라이브러리**를 불러서 그 안의 함수를 호출할 수 있어요.\n단, Python이 바로 부를 수 있는 건 **C 방식의 함수**예요." },
        { h: "C++는 함수 이름을 바꿔요 (name mangling)", b: "C++는 같은 이름의 함수를 인자 타입별로 여러 개 둘 수 있어서, 컴파일러가 이름에 **타입 정보를 섞어요**.\n`extern \"C\"` 를 붙이면 이름을 바꾸지 않고 **C 방식 그대로** 내보내요.\n`nm -D 라이브러리.so` 로 밖에 보이는 이름을 확인해요.", code: "int get_frame(int cam, unsigned char* buf);\n// C++ 로 컴파일하면 심볼:  _Z9get_frameiPh\n\nextern \"C\" int get_frame(int cam, unsigned char* buf);\n// 심볼:  get_frame" },
        { h: "shim: 경계는 단순하게", b: "C++ 클래스를 감싸는 **작은 C 함수 몇 개**를 만들어요: 열기, 한 장 받기, 닫기.\n경계를 넘는 것은 **정수, 실수, 포인터** 같은 단순한 타입만.\nC++ **예외는 경계를 넘기지 않아요**. 안에서 잡아서 에러 코드(0 = 성공, 음수 = 실패)로 돌려줘요.", code: "extern \"C\" {\n  void* cam_open(int index);                     // 손잡이(handle)를 돌려줌\n  int   cam_read(void* h, unsigned char* buf, int size);\n  void  cam_close(void* h);\n}", tip: "면접에서 '왜 그렇게 했나요?'의 답: 벤더 SDK는 C++ 인데 로봇 쪽 코드는 Python이었고, 둘 사이의 약속을 **작고 안정적으로** 유지하려고요." }
      ],
      quiz: [
        { t: "mc", q: "`extern \"C\"` 가 하는 일은?", o: ["함수 이름을 바꾸지 않고 C 방식으로 내보낸다", "함수를 C 컴파일러로 다시 컴파일한다", "C++ 예외를 C 에러 코드로 바꿔준다", "함수를 다른 파일에서 못 보게 숨긴다"], a: 0, ex: "**이름 맹글링을 꺼서** Python(ctypes)이 그 이름으로 찾을 수 있게 해요." },
        { t: "mc", q: "리눅스에서 공유 라이브러리의 확장자는?", o: [".so", ".dll", ".py", ".exe"], a: 0, ex: "`.so` = shared object. 윈도우는 `.dll`." },
        { t: "tf", q: "C++ 예외는 C 경계를 넘어 Python까지 안전하게 전달된다.", a: false, ex: "경계를 넘는 예외는 **프로그램을 죽일 수 있어요**. 안에서 잡아 에러 코드로 바꿔요." },
        { t: "fill", q: "라이브러리가 밖으로 내보내는 함수 이름을 보려면?", code: "___ -D libcam.so", o: ["nm", "ls", "cat", "cd"], a: 0, ex: "`nm -D` 가 동적 심볼 목록을 보여줘요. Python에서 '함수를 못 찾는다'는 에러가 나면 여기부터 봐요." },
        { t: "mc", q: "얇은 C 레이어의 경계로 넘기기 좋은 것은?", o: ["정수, 실수, 포인터 같은 단순한 타입", "std::string과 std::vector 그대로", "C++ 클래스 객체와 그 메서드", "C++ 예외 (throw로 전달)"], a: 0, ex: "양쪽 언어가 **똑같이 이해하는** 단순한 타입만 넘겨요." }
      ],
      mission: "리눅스에서 아무 `.so` 파일 하나에 `nm -D` 를 실행해서, 이름이 읽기 쉬운 함수와 `_Z` 로 시작하는 함수를 하나씩 찾아보세요."
    },
    {
      id: "j3l2", title: "ctypes 기초", en: "ctypes Basics",
      learn: [
        { h: "불러오고, 타입을 알려주기", b: "`ctypes.CDLL` 로 라이브러리를 열어요.\nC 함수는 인자와 반환값의 타입을 스스로 알려주지 않아요. **내가 적어줘야** 해요.\n• `argtypes`: 인자 타입 목록\n• `restype`: 반환 타입", code: "import ctypes\nlib = ctypes.CDLL(\"./libcam.so\")\n\nlib.cam_open.argtypes = [ctypes.c_int]\nlib.cam_open.restype = ctypes.c_void_p\n\nh = lib.cam_open(0)" },
        { h: "가장 흔한 버그: restype을 안 적음", b: "`restype` 을 안 적으면 ctypes는 반환값을 **c_int**(32비트)로 봐요.\n64비트 시스템에서 **포인터**를 돌려주는 함수라면 주소의 **윗부분이 잘려요**. 그 값으로 다시 부르면 프로그램이 죽어요.\n포인터를 돌려주면 `c_void_p`, 실수면 `c_float` / `c_double` 을 꼭 적어요.", tip: "AI가 쓴 ctypes 코드를 볼 때: 함수마다 `argtypes` 와 `restype` 이 **둘 다** 있는지부터 세어보세요." },
        { h: "자주 쓰는 타입과 에러 코드", b: "`c_int` 정수 · `c_uint8` 바이트 하나 · `c_float`, `c_double` 실수 · `c_char_p` C 문자열(Python에서는 **bytes**) · `c_void_p` 아무 포인터\nC 함수는 실패해도 **예외를 던지지 않아요**. 반환값(에러 코드)을 내가 확인해서 Python 예외로 바꿔요.", code: "rc = lib.cam_read(h, buf, len(buf))\nif rc < 0:\n    raise RuntimeError(f\"cam_read failed: {rc}\")" }
      ],
      quiz: [
        { t: "mc", q: "`restype` 을 정하지 않으면 ctypes는 반환값을 무엇으로 보나요?", o: ["c_int", "c_void_p", "c_double", "Python 문자열"], a: 0, ex: "기본은 **c_int**. 그래서 포인터나 실수를 돌려주는 함수는 꼭 적어줘야 해요." },
        { t: "mc", q: "64비트 시스템에서 포인터를 돌려주는 함수의 `restype` 을 안 적으면?", o: ["주소가 잘려서 나중에 프로그램이 죽을 수 있다", "ctypes가 바로 TypeError를 낸다", "ctypes가 c_void_p로 알아서 맞춘다", "함수를 부를 때마다 메모리가 샌다"], a: 0, ex: "64비트 주소가 32비트 정수로 **잘려요**. 가끔만 죽어서 찾기 어려운 버그가 돼요." },
        { t: "fill", q: "인자 타입을 알려주려면?", code: "lib.cam_open.___ = [ctypes.c_int]", o: ["argtypes", "restype", "types", "params"], a: 0, ex: "`argtypes` 는 인자, `restype` 은 반환값." },
        { t: "tf", q: "C 함수가 실패 코드를 돌려주면 ctypes가 자동으로 Python 예외로 바꿔준다.", a: false, ex: "아니에요. **반환값을 내가 확인**해서 예외로 바꿔야 해요." },
        { t: "mc", q: "C의 `const char*` 인자에 넘길 Python 값은?", o: ["bytes (예: b\"cam0\")", "str (예: \"cam0\")", "list (예: [\"c\",\"a\"])", "int (문자 코드)"], a: 0, ex: "`c_char_p` 는 **bytes** 를 받아요. str이면 `.encode()` 로 바꿔요." }
      ],
      mission: "회사나 집 코드에서 `ctypes` 를 쓰는 파일을 찾아, 함수마다 `argtypes` 와 `restype` 이 둘 다 있는지 확인해보세요."
    },
    {
      id: "j3l3", title: "버퍼와 메모리: 누가 치우나", en: "Buffers & Memory: Who Cleans Up",
      learn: [
        { h: "버퍼를 넘길 때는 크기도 같이", b: "영상 한 장처럼 큰 데이터는 Python이 **버퍼**를 만들고, C가 거기에 채워 넣게 해요.\nC는 포인터만 받으면 **버퍼가 얼마나 큰지 몰라요**. 그래서 크기를 꼭 같이 넘겨요.\n버퍼보다 많이 쓰면 옆의 메모리를 덮어써요(buffer overflow).", code: "W, H = 160, 120\nbuf = (ctypes.c_uint8 * (W * H))()        # Python이 버퍼를 만듦\nrc = lib.cam_read(h, buf, len(buf))      # 포인터와 크기를 같이" },
        { h: "만든 쪽이 치워요", b: "• Python이 만든 버퍼 → Python이 관리해요. 단, C가 쓰는 동안 **살아 있어야** 해요. 변수가 사라지면 C는 **이미 치워진 메모리**를 가리켜요.\n• 라이브러리가 만들어서 돌려준 것 → **그 라이브러리의 해제 함수**로 치워요 (`cam_close`, `cam_free` 등).\n열었으면 닫아요. Python에서는 `try ... finally` 나 `with` 로 닫는 걸 보장해요.", code: "h = lib.cam_open(0)\ntry:\n    lib.cam_read(h, buf, len(buf))\nfinally:\n    lib.cam_close(h)" },
        { h: "segfault: traceback 없이 죽어요", b: "C 쪽에서 잘못된 메모리를 건드리면 운영체제가 프로세스를 **즉시 죽여요**(Segmentation fault). Python의 `except` 로 못 잡아요.\n흔한 원인: 틀린 `argtypes`/`restype`, 너무 작은 버퍼, 닫은 뒤에 사용, NULL 포인터.\n`faulthandler` 를 켜면 죽을 때 **어느 Python 줄**이었는지 보여줘요.", code: "import faulthandler\nfaulthandler.enable()", tip: "'가끔만 죽는다'는 메모리 버그의 전형이에요. 버퍼 크기와 수명(언제 만들어지고 언제 사라지나)부터 따져보세요." }
      ],
      quiz: [
        { t: "mc", q: "Python이 만든 버퍼를 C 함수에 넘길 때 꼭 같이 넘겨야 하는 것은?", o: ["버퍼의 크기", "Python 버전", "파일 이름", "현재 시각"], a: 0, ex: "C는 포인터만으로는 **크기를 몰라요**. 크기를 받아야 넘치지 않게 쓸 수 있어요." },
        { t: "mc", q: "라이브러리가 할당해서 돌려준 메모리는 어떻게 해제하나요?", o: ["그 라이브러리가 제공하는 해제 함수로", "Python의 가비지 컬렉터에 맡긴다", "`del` 로 Python 변수를 지운다", "libc의 free()를 직접 부른다"], a: 0, ex: "**만든 쪽이 치워요**. Python의 가비지 컬렉터는 C가 만든 메모리를 몰라요." },
        { t: "tf", q: "segfault가 나면 Python이 traceback을 보여주고 계속 실행된다.", a: false, ex: "운영체제가 프로세스를 **바로 죽여요**. `except` 로 잡을 수 없어요." },
        { t: "mc", q: "C가 쓰는 동안 Python 쪽 버퍼가 사라지면?", o: ["C가 치워진 메모리를 가리켜 엉뚱한 값이 나오거나 죽는다", "C가 버퍼가 사라진 걸 알아채고 NULL을 돌려준다", "Python이 MemoryError 예외로 바로 알려준다", "ctypes가 C가 다 쓸 때까지 버퍼를 살려둔다"], a: 0, ex: "**댕글링 포인터**(dangling pointer). 버퍼를 변수에 잡아 두어 살려 놓아야 해요." },
        { t: "type", q: "segfault가 난 Python 줄을 보여주는 표준 모듈 이름은?", a: ["faulthandler"], ex: "`faulthandler.enable()` 또는 `python -X faulthandler`." }
      ],
      mission: "C 라이브러리를 부르는 코드에서 '열기'와 '닫기' 짝을 찾아, 중간에 에러가 나도 닫히는지(`finally` 나 `with`) 확인해보세요."
    },
    {
      id: "j3l4", title: "ARM 보드용으로 크로스 컴파일", en: "Cross-Compiling for ARM Boards",
      learn: [
        { h: "PC와 로봇의 CPU가 달라요", b: "개발 PC는 보통 **x86_64**, 로봇의 보드는 **aarch64**(64비트 ARM).\n컴파일된 파일은 **한 종류의 CPU에서만** 돌아요.\n**크로스 컴파일** = PC에서, 보드용 실행 파일을 만드는 것. 컴파일러 이름에 대상이 들어 있어요.", code: "uname -m                      # 이 장비의 CPU: x86_64 또는 aarch64\naarch64-linux-gnu-g++ -shared -fPIC shim.cpp -o libcam.so\nfile libcam.so                # ELF 64-bit ... ARM aarch64" },
        { h: "sysroot: 보드의 헤더와 라이브러리 사본", b: "PC의 라이브러리가 아니라 **보드에 있는 버전**에 맞춰 빌드해야 해요. 그 사본이 **sysroot** 예요.\n보드보다 새 라이브러리에 맞춰 빌드하면 보드에서 이런 에러가 나요: `GLIBC_2.34 not found`.\n칩 회사의 SDK가 보통 **컴파일러 + sysroot** 를 한 묶음으로 줘요. CMake에서는 toolchain 파일에 적어요." },
        { h: "보드에서 확인하는 세 가지", b: "• `Exec format error` → **다른 CPU용** 파일이에요.\n• `cannot open shared object file` → 필요한 `.so` 를 **못 찾아요**.\n• `ldd ./프로그램` → 필요한 라이브러리 목록과 **찾았는지**(not found)를 보여줘요.", code: "ldd ./capture\n#   libcam.so => not found\n#   libc.so.6 => /lib/aarch64-linux-gnu/libc.so.6", tip: "'내 PC에서는 되는데 로봇에서는 안 돼요'는 대부분 **아키텍처, 라이브러리 버전, 경로** 셋 중 하나예요. `file`, `ldd` 두 명령으로 거의 갈라져요." }
      ],
      quiz: [
        { t: "mc", q: "보드에서 실행했더니 `Exec format error`. 뜻은?", o: ["다른 CPU 아키텍처용으로 빌드된 파일이다", "실행 권한(x)이 빠진 파일이다", "필요한 공유 라이브러리를 못 찾았다", "파일이 복사하는 중에 깨졌다"], a: 0, ex: "x86_64용 파일을 ARM 보드에서 돌리려 한 경우가 대표적이에요." },
        { t: "fill", q: "파일이 어떤 CPU용인지 보려면?", code: "___ libcam.so", o: ["file", "ldd", "cd", "top"], a: 0, ex: "`file` 이 'ARM aarch64' 인지 'x86-64' 인지 알려줘요." },
        { t: "mc", q: "`ldd ./capture` 가 보여주는 것은?", o: ["필요한 공유 라이브러리와, 각각을 찾았는지", "프로그램이 지금 쓰고 있는 메모리와 CPU", "프로그램 안에 들어 있는 함수 이름 목록", "프로그램이 빌드된 CPU 아키텍처와 버전"], a: 0, ex: "`not found` 가 있으면 그 라이브러리가 없거나 경로에 없어요." },
        { t: "mc", q: "보드에서 `GLIBC_2.34 not found` 가 나와요. 가장 그럴듯한 원인은?", o: ["보드보다 새 라이브러리에 맞춰 빌드했다", "보드의 CPU 아키텍처가 다르다", "보드에 Python이 설치돼 있지 않다", "실행 파일이 복사 중에 깨졌다"], a: 0, ex: "보드의 버전에 맞는 **sysroot** 로 다시 빌드해야 해요." },
        { t: "type", q: "64비트 ARM 리눅스에서 `uname -m` 이 출력하는 것은?", a: ["aarch64"], ex: "**aarch64**. 32비트 ARM은 `armv7l` 처럼 나와요." }
      ],
      mission: "개발 PC와 로봇(또는 라즈베리 파이)에서 각각 `uname -m` 을 실행하고, 프로그램 하나에 `file` 과 `ldd` 를 돌려 결과를 읽어보세요."
    }
  ]
});
