// 월드 17 · C++ 실무 (2단계)
LP.unit({
  id: "u17", tier: 2, icon: "🔧", title: "C++ 실무", en: "C++ in Practice",
  why: "로봇 드라이버·노드 코드를 읽고 고칠 때 꼭 나오는 C++ 핵심 네 가지",
  lessons: [
    {
      id: "u17l1", title: "RAII와 스마트 포인터", en: "RAII & Smart Pointers",
      learn: [
        { h: "RAII = 만들 때 잡고, 사라질 때 놓기", b: "C++에서는 객체가 범위(`{ }`)를 벗어나면 **소멸자**가 자동으로 불려요.\n그래서 파일, 메모리, 락, 카메라 핸들을 객체에 맡기면 **까먹지 않고 정리**돼요. 이게 RAII(Resource Acquisition Is Initialization)예요.", code: "{\n    std::ifstream f(\"calib.yaml\");  // 열기\n    // ... 읽기 ...\n}   // 여기서 자동으로 닫혀요" },
        { h: "new/delete 대신 스마트 포인터", b: "`new`로 만든 걸 `delete`하는 걸 잊으면 **메모리 누수**, 두 번 하면 **크래시**예요.\n`std::unique_ptr`: 주인이 하나. 주인이 사라지면 같이 정리.\n`std::shared_ptr`: 주인이 여럿. 마지막 주인이 사라질 때 정리.", code: "auto cam = std::make_unique<ThermalCamera>(\"/dev/video0\");\ncam->start();\n// delete 필요 없음" },
        { h: "ROS 2에서 자주 보는 모양", code: "auto node = std::make_shared<CaptureNode>();\nrclcpp::spin(node);\n\nvoid cb(const sensor_msgs::msg::Image::SharedPtr msg);", b: "ROS 2 C++ 코드에는 `shared_ptr`가 아주 많아요. `SharedPtr`는 `std::shared_ptr<...>`의 별명이에요.", tip: "새 코드에서 `new`/`delete`를 직접 쓰고 있다면 한 번 의심해봐요." }
      ],
      quiz: [
        { t: "mc", q: "RAII의 핵심 아이디어는?", o: ["자원을 객체에 맡겨 범위를 벗어나면 자동 정리", "모든 자원을 전역 변수에 모아 한 번에 정리", "new로 만든 것은 직접 delete로 정리", "예외 대신 에러 코드로 정리 순서를 관리"], a: 0, ex: "소멸자가 **자동으로** 불리는 걸 이용해요." },
        { t: "bug", q: "이 함수는 메모리가 새요. 문제의 줄은?", lines: ["void process() {", "    Frame* f = new Frame(640, 480);", "    if (!f->valid()) return;", "    use(f);", "    delete f;", "}"], a: 2, ex: "중간에 `return`하면 `delete`까지 못 가요. `auto f = std::make_unique<Frame>(640, 480);`이면 어디서 나가든 정리돼요." },
        { t: "mc", q: "주인이 한 명뿐인 자원에 가장 알맞은 것은?", o: ["std::unique_ptr", "std::shared_ptr", "날 포인터 + delete", "전역 변수"], a: 0, ex: "**unique_ptr**는 복사할 수 없고, 넘기려면 `std::move`해요." },
        { t: "tf", q: "`shared_ptr`는 그것을 가리키는 마지막 shared_ptr가 사라질 때 객체를 정리한다.", a: true, ex: "참조 횟수(reference count)가 0이 되면 정리돼요." },
        { t: "fill", q: "ROS 2에서 메시지 콜백 인자 `Image::___`는 `std::shared_ptr<Image>`의 별명이에요.", o: ["SharedPtr", "UniquePtr", "RawPtr", "WeakRef"], a: 0, ex: "`msg->data`처럼 화살표로 써요." }
      ],
      mission: "회사 C++ 코드에서 `new`를 검색해보고, 스마트 포인터로 바꿀 수 있는 곳이 있는지 하나 찾아보세요."
    },
    {
      id: "u17l2", title: "참조, const, move", en: "References, const & Move",
      learn: [
        { h: "큰 건 복사하지 말고 참조로", b: "640×480 이미지를 함수에 **값으로** 넘기면 매번 통째로 복사돼요. 초당 30번이면 큰 낭비예요.\n**const 참조**(`const T&`)로 넘기면 복사 없이 읽기만 해요.", code: "void detect(cv::Mat img);          // 복사 (cv::Mat은 예외적으로 얕은 복사지만 습관상 피해요)\nvoid detect(const Frame& f);       // 복사 없음, 읽기만\nvoid fill(Frame& out);             // 복사 없음, 고칠 수 있음" },
        { h: "const = '안 바꿀게요' 약속", b: "`const`를 붙이면 컴파일러가 실수로 바꾸는 걸 막아줘요. 읽는 사람도 '이 함수는 입력을 안 바꾸는구나' 바로 알아요.\n멤버 함수 끝의 `const`는 '이 함수는 객체를 안 바꿔요'라는 뜻이에요.", code: "double Thermal::maxTemp() const { return max_; }" },
        { h: "move = 복사 대신 넘겨주기", b: "더 이상 안 쓸 큰 객체는 **옮기면(move)** 복사 비용이 거의 없어요. 안의 메모리를 통째로 넘겨줘요.\n옮긴 뒤 원래 변수는 '비어 있을 수 있는' 상태라 다시 쓰면 안 돼요.", code: "std::vector<Frame> batch;\nFrame f = grab();\nbatch.push_back(std::move(f));  // 복사 대신 이동\n// 이제 f는 쓰지 않아요" }
      ],
      quiz: [
        { t: "mc", q: "큰 이미지를 읽기만 하는 함수의 인자로 가장 좋은 것은?", o: ["const Frame&", "Frame", "Frame*", "Frame&&"], a: 0, ex: "**복사 없이, 바꾸지 않겠다는 약속**까지." },
        { t: "tf", q: "`std::move(f)` 후에도 f를 예전처럼 마음껏 써도 된다.", a: false, ex: "옮겨진 뒤의 f는 **비어 있을 수 있는 상태**예요. 새 값을 넣기 전엔 쓰지 않아요." },
        { t: "bug", q: "컴파일 에러가 나는 줄은?", lines: ["void log(const Frame& f) {", "    std::cout << f.width();", "    f.clear();", "}"], a: 2, ex: "const 참조로 받았는데 **바꾸려고** 해서 컴파일러가 막아요. 좋은 일이에요!" },
        { t: "mc", q: "`double maxTemp() const;`에서 끝의 const의 뜻은?", o: ["이 함수는 객체의 멤버를 바꾸지 않는다", "이 함수가 돌려준 값은 바꿀 수 없다", "이 함수는 컴파일할 때 계산된다", "이 함수의 인자는 모두 상수여야 한다"], a: 0, ex: "const 객체에서도 부를 수 있는 '읽기 전용' 함수가 돼요." },
        { t: "fill", q: "더 이상 안 쓸 큰 객체를 복사 없이 넘기려면 `std::___(obj)`.", o: ["move", "copy", "ref", "swap"], a: 0, ex: "**이동(move)**은 내부 메모리를 넘겨줘요." }
      ],
      mission: "회사 C++ 코드에서 큰 객체(이미지, 벡터)를 값으로 받는 함수를 하나 찾아 const 참조로 바꿔도 되는지 판단해보세요."
    },
    {
      id: "u17l3", title: "스레드와 mutex", en: "Threads & Mutexes",
      learn: [
        { h: "스레드 = 동시에 도는 일꾼", b: "카메라 받기, 처리, 저장을 **동시에** 하려고 스레드를 써요.\n문제는 두 스레드가 **같은 변수**를 동시에 바꿀 때예요. 결과가 그때그때 달라지는 **데이터 레이스(data race)**가 생겨요. 재현이 어려운 '가끔' 버그의 단골 원인이에요." },
        { h: "mutex로 한 명씩", code: "std::mutex m;\nFrame latest;\n\nvoid onFrame(const Frame& f) {\n    std::lock_guard<std::mutex> lock(m);  // 잠그고\n    latest = f;\n}   // 범위를 벗어나면 자동으로 풀려요 (RAII!)", b: "**mutex**는 화장실 열쇠 같아요. 열쇠를 가진 스레드만 들어가요.\n`lock_guard`는 RAII라서 return이나 예외가 나도 **자동으로** 풀려요." },
        { h: "교착 상태(deadlock) 피하기", b: "스레드 A가 m1을 잡고 m2를 기다리고, B가 m2를 잡고 m1을 기다리면 **둘 다 영원히 멈춰요**.\n규칙: 여러 락은 **항상 같은 순서**로 잡거나 `std::scoped_lock(m1, m2)`로 한 번에 잡아요. 락을 잡은 채로 오래 걸리는 일(파일 쓰기, 네트워크)을 하지 않아요.", tip: "ROS 2의 MultiThreadedExecutor를 쓰면 콜백이 **동시에** 불릴 수 있어요. 콜백끼리 공유하는 변수를 조심해요." }
      ],
      quiz: [
        { t: "mc", q: "두 스레드가 락 없이 같은 카운터를 ++ 해서 결과가 가끔 틀려요. 이 버그의 이름은?", o: ["데이터 레이스", "메모리 누수", "QoS 불일치", "과적합"], a: 0, ex: "동시에 읽고-더하고-쓰다가 **서로 덮어써요**." },
        { t: "tf", q: "`lock_guard`를 쓰면 함수 중간에 return해도 mutex가 자동으로 풀린다.", a: true, ex: "RAII라서 범위를 벗어날 때 **소멸자가 unlock**해요." },
        { t: "mc", q: "스레드 A: m1→m2 순서, 스레드 B: m2→m1 순서로 잠가요. 생길 수 있는 문제는?", o: ["교착 상태 (deadlock)", "메모리 누수 (leak)", "경쟁 상태 (data race)", "스택 오버플로"], a: 0, ex: "서로 상대 열쇠를 기다려요. **같은 순서**로 잡아야 해요." },
        { t: "bug", q: "이 코드는 가끔 이상한 값을 저장해요. 락이 빠져서 문제인 줄은?", lines: ["std::mutex m;", "void writer(double t) {", "    std::lock_guard<std::mutex> l(m);", "    temp = t;", "}", "double reader() {", "    return temp;", "}"], a: 6, ex: "읽는 쪽도 **같은 mutex로** 잠가야 해요. 쓰는 쪽만 잠그면 안전하지 않아요." },
        { t: "mc", q: "락을 잡은 상태에서 피해야 할 일은?", o: ["파일 쓰기나 네트워크처럼 오래 걸리는 일", "공유 변수 하나를 읽어서 복사하기", "공유 카운터를 1 늘리기", "공유 큐에서 항목 하나 꺼내기"], a: 0, ex: "다른 스레드가 **오래 기다리게** 돼요. 필요한 값만 복사하고 락을 풀어요." }
      ],
      mission: "회사 코드에서 `std::mutex`나 `lock_guard`를 검색해, 그 락이 무엇(어떤 변수)을 지키는지 한 줄씩 적어보세요."
    },
    {
      id: "u17l4", title: "CMake와 빌드", en: "CMake & Builds",
      learn: [
        { h: "CMake = 빌드 레시피", b: "C++은 파일이 많고 라이브러리도 많아서 컴파일 명령을 손으로 쓸 수 없어요. **CMakeLists.txt**가 '무엇을, 무엇과 함께, 어떻게' 빌드할지 적은 레시피예요.\nROS 2의 `colcon build`도 속으로 CMake를 불러요.", code: "cmake_minimum_required(VERSION 3.16)\nproject(capture)\nfind_package(OpenCV REQUIRED)\nadd_executable(capture src/main.cpp src/thermal.cpp)\ntarget_link_libraries(capture PRIVATE ${OpenCV_LIBS})" },
        { h: "자주 만나는 빌드 에러 두 가지", b: "**컴파일 에러** (`error: 'X' was not declared`): 헤더 `#include`가 빠졌거나 오타.\n**링크 에러** (`undefined reference to ...`): 선언은 봤는데 **실제 코드**를 못 찾음. `target_link_libraries`나 `add_executable`에 .cpp가 빠진 경우가 많아요.", tip: "에러는 **맨 위의 첫 번째**부터 읽어요. 아래 수십 줄은 대부분 첫 에러의 여파예요." },
        { h: "Debug와 Release", b: "**Debug**(`-O0 -g`): 느리지만 디버거로 한 줄씩 볼 수 있어요.\n**Release**(`-O2`/`-O3`): 최적화돼서 빨라요. 현장 성능은 Release로 재요.\n`colcon build --cmake-args -DCMAKE_BUILD_TYPE=Release`\n이상한 메모리 버그는 `-fsanitize=address`로 빌드하면 위치를 알려줘요." }
      ],
      quiz: [
        { t: "mc", q: "`undefined reference to Thermal::start()` 에러가 났어요. 어떤 종류의 에러일까요?", o: ["링크 에러 (구현을 못 찾음)", "문법 에러 (컴파일 단계)", "런타임 크래시 (실행 중)", "헤더 에러 (include 못 찾음)"], a: 0, ex: "선언은 있지만 **실제 구현**이 링크되지 않았어요. thermal.cpp가 빌드에 빠졌는지 봐요." },
        { t: "tf", q: "빌드 에러가 50줄 나오면 맨 아래 에러부터 고치는 게 빠르다.", a: false, ex: "**첫 번째 에러**부터. 나머지는 대개 그 여파예요." },
        { t: "fill", q: "OpenCV를 내 실행 파일에 연결: `___(capture PRIVATE ${OpenCV_LIBS})`", o: ["target_link_libraries", "add_executable", "find_package", "include_directories"], a: 0, ex: "`find_package`로 찾고, `target_link_libraries`로 **연결**해요." },
        { t: "mc", q: "현장 성능(FPS)을 잴 때 알맞은 빌드는?", o: ["Release", "Debug", "아무거나 같음", "sanitizer 빌드"], a: 0, ex: "Debug는 최적화가 꺼져 몇 배 느릴 수 있어요." },
        { t: "type", q: "메모리 오류 위치를 알려주는 sanitizer 옵션: `-fsanitize=___`", a: ["address"], ex: "AddressSanitizer(ASan). 버퍼 넘침, 해제 후 사용 등을 잡아요." }
      ],
      mission: "회사 ROS 2 C++ 패키지 하나의 CMakeLists.txt를 열어, 실행 파일 이름, 소스 파일, 연결된 라이브러리를 정리해보세요."
    }
  ]
});
