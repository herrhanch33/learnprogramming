// 월드 10 · C++ 생존 가이드
LP.unit({
  id: "u10", icon: "⚙️", title: "C++ 생존 가이드", en: "C++ for Robot Code",
  why: "드라이버와 고성능 로봇 코드를 '읽을 수 있는' 수준까지",
  lessons: [
    {
      id: "u10l1", title: "C++과 컴파일", en: "Why C++ · Compiling",
      learn: [
        { h: "왜 로봇은 C++을 쓸까", b: "**빠르고**, 메모리를 **직접** 다룰 수 있고, 하드웨어 가까이에서 동작해요.\n카메라 드라이버, 실시간 제어, SLAM, TensorRT 추론 코드는 C++이 많아요." },
        { h: "컴파일 과정", b: "`.cpp` 소스 → **컴파일러(g++, clang)** → 실행 파일\n코드를 고치면 **다시 빌드**해야 반영돼요. (Python과 가장 큰 차이!)", code: "g++ main.cpp -o main\n./main" },
        { h: "타입을 꼭 적어요", b: "Python은 타입을 알아서 정하지만, C++은 **변수 타입을 선언**해요. 이걸 **정적 타입(static typing)**이라고 해요.\n타입이 틀리면 실행 전에 **컴파일 에러**로 알려줘요.", code: "int count = 3;\ndouble speed = 1.5;\nbool ok = true;\nstd::string name = \"R1\";", tip: "컴파일 에러는 **첫 번째 에러부터** 고치세요. 뒤의 에러들은 첫 에러 때문에 줄줄이 생긴 경우가 많아요." }
      ],
      quiz: [
        { t: "mc", q: "C++ 코드를 고친 뒤 결과에 반영하려면?", o: ["다시 컴파일(빌드)한다", "그냥 실행하면 된다", "파일 이름을 바꾼다", "인터넷에 올린다"], a: 0, ex: "컴파일 언어는 **빌드**가 필수예요." },
        { t: "mc", q: "C++에서 실수(소수) 1.5를 담는 변수 선언으로 맞는 것은?", o: ["`double speed = 1.5;`", "`speed = 1.5`", "`int speed = 1.5;`", "`var speed = 1.5`"], a: 0, ex: "실수는 `double`(또는 `float`). `int`에 넣으면 1로 잘려요." },
        { t: "mc", q: "C++ 컴파일 에러가 50개 나왔다. 어디부터 볼까요?", o: ["첫 번째 에러", "마지막 에러", "중간 아무거나", "경고(warning)만"], a: 0, ex: "첫 에러가 **연쇄 에러**의 원인인 경우가 많아요." },
        { t: "tf", q: "C++은 변수의 타입을 선언해야 하는 정적 타입 언어다.", a: true, ex: "덕분에 실행 전에 많은 실수를 잡아줘요." },
        { t: "mc", q: "다음 중 C++이 특히 많이 쓰이는 곳은?", o: ["실시간 모터 제어, 카메라 드라이버", "데이터 분석 노트북, 그래프 그리기", "웹페이지 디자인, 버튼 꾸미기", "엑셀 매크로, 문서 자동화"], a: 0, ex: "**속도와 하드웨어 제어**가 필요한 곳." }
      ],
      mission: "`main.cpp`에 Hello World를 써서 `g++ main.cpp -o main && ./main`으로 실행해보세요."
    },
    {
      id: "u10l2", title: "C++ 기본 문법", en: "Syntax Basics",
      learn: [
        { h: "Python과 비교", b: "문장 끝에 **`;`** 세미콜론\n블록은 들여쓰기 대신 **`{ }`**\n조건은 **`( )`** 괄호 안에\n주석은 `//`", code: "#include <iostream>\n\nint main() {\n    int battery = 30;\n    if (battery < 50) {\n        std::cout << \"충전 필요\" << std::endl;\n    }\n    return 0;\n}" },
        { h: "반복문", b: "", code: "for (int i = 0; i < 3; i++) {\n    std::cout << i << std::endl;   // 0 1 2\n}\n\nwhile (running) {\n    update();\n}", tip: "`i++`는 `i = i + 1`. Python의 `range(3)`과 같은 일을 해요." },
        { h: "std:: 와 #include", b: "`#include <iostream>`: Python의 `import`처럼 기능 가져오기\n`std::`: **표준 라이브러리(standard)**라는 이름표(namespace)\n`std::cout << x`: 화면 출력 (Python `print`)\n`main()`: 프로그램 시작점" }
      ],
      quiz: [
        { t: "bug", q: "컴파일 에러가 나는 줄은?", lines: ["int main() {", "    int x = 5", "    return 0;", "}"], a: 1, ex: "문장 끝 **세미콜론 `;`**이 빠졌어요." },
        { t: "mc", q: "출력 결과는?", code: "for (int i = 0; i < 4; i += 2) {\n    std::cout << i << \" \";\n}", o: ["0 2", "0 1 2 3", "0 2 4", "2 4"], a: 0, ex: "i = 0, 2 다음 4는 `i < 4`가 거짓이라 끝." },
        { t: "mc", q: "C++에서 Python의 `import`와 비슷한 역할은?", o: ["`#include`", "`std::`", "`main`", "`return`"], a: 0, ex: "`#include <vector>`처럼 써요." },
        { t: "mc", q: "C++에서 코드 블록을 묶는 방법은?", o: ["중괄호 `{ }`", "들여쓰기만", "콜론 `:`", "대괄호 `[ ]`"], a: 0, ex: "들여쓰기는 보기 좋게 하는 용도. 문법은 **`{ }`**." },
        { t: "tf", q: "모든 C++ 프로그램은 `main()` 함수에서 시작한다.", a: true, ex: "**진입점(entry point)**이에요." }
      ],
      mission: "u2의 '1부터 100까지 더하기'를 C++로 바꿔서 실행해보세요."
    },
    {
      id: "u10l3", title: "참조와 포인터", en: "References & Pointers",
      learn: [
        { h: "메모리 주소", b: "변수는 메모리 어딘가에 살아요. 그 위치 = **주소(address)**.\n**포인터(pointer)**: 주소를 담는 변수. '집 주소가 적힌 쪽지'.", code: "int x = 10;\nint* p = &x;     // &x: x의 주소, p: 주소를 담은 포인터\nstd::cout << *p;  // *p: 그 주소에 가서 값 읽기 → 10" },
        { h: "참조 = 별명", b: "**참조(reference)** `&`: 같은 변수에 붙인 **다른 이름**. 복사가 아니에요!", code: "int x = 10;\nint& r = x;   // r은 x의 별명\nr = 20;\nstd::cout << x;   // 20" },
        { h: "const & = 복사 없이, 안전하게", b: "큰 데이터(이미지!)를 함수에 넘길 때 복사하면 느려요.\n`const T&`로 넘기면 **복사 없이 읽기만** 해요. 로봇 코드에서 정말 많이 봐요.", code: "void process(const cv::Mat& image) {\n    // image를 복사하지 않고 읽기만\n}", tip: "포인터가 아무것도 안 가리키면 `nullptr`. nullptr을 `*`로 읽으면 프로그램이 죽어요 (**Segmentation fault**)." }
      ],
      quiz: [
        { t: "mc", q: "`int* p = &x;`에서 `&x`의 의미는?", o: ["x의 메모리 주소", "x에 든 값", "x의 복사본", "x와 x의 비교"], a: 0, ex: "변수 앞의 `&` = **주소 연산자**." },
        { t: "mc", q: "출력 결과는?", code: "int a = 1;\nint& b = a;\nb = 7;\nstd::cout << a;", o: ["7", "1", "8", "에러"], a: 0, ex: "b는 a의 **별명**. b를 바꾸면 a가 바뀌어요." },
        { t: "mc", q: "큰 이미지를 함수에 넘길 때 복사 없이 읽기만 하려면?", o: ["`const cv::Mat& image`", "`cv::Mat image`", "`cv::Mat* image = nullptr`", "`int image`"], a: 0, ex: "**const 참조**: 복사 없음 + 수정 금지." },
        { t: "mc", q: "로봇 프로그램이 'Segmentation fault'로 죽었다. 흔한 원인은?", o: ["잘못된 포인터(nullptr 등)로 메모리 접근", "헤더 파일을 두 번 include 했음", "컴파일러 경고를 그냥 무시했음", "int를 double로 나눴음"], a: 0, ex: "**잘못된 메모리 접근**. 배열 범위 밖 접근도 원인이에요." },
        { t: "tf", q: "`*p`는 포인터 p가 가리키는 곳의 값을 읽는다.", a: true, ex: "포인터 앞의 `*` = **역참조(dereference)**." }
      ],
      mission: "회사 C++ 코드에서 `const` + `&` 매개변수를 하나 찾아보세요. 무엇을 복사하지 않으려는 걸까요?"
    },
    {
      id: "u10l4", title: "클래스, 헤더, 네임스페이스", en: "Classes · Headers · Namespaces",
      learn: [
        { h: "헤더와 소스", b: "**`.hpp` (헤더)**: '이런 클래스와 함수가 있어요' 선언, 목차\n**`.cpp` (소스)**: 실제 구현, 본문\n다른 파일은 헤더만 `#include`해서 써요." },
        { h: "C++ 클래스", b: "", code: "// camera.hpp\nclass Camera {\npublic:\n    Camera(int fps);        // 생성자\n    void start();\nprivate:\n    int fps_;               // 멤버 변수 (끝에 _ 붙이는 관례)\n};\n\n// camera.cpp\nCamera::Camera(int fps) : fps_(fps) {}\nvoid Camera::start() { /* ... */ }", tip: "`public`: 밖에서 사용 가능 / `private`: 클래스 안에서만. Python의 `self.x`는 C++에서 멤버 변수(`fps_`, `this->fps_`)." },
        { h: "네임스페이스와 ::", b: "**`::`**는 '~안의'라는 뜻.\n`std::vector` = std 안의 vector\n`Camera::start` = Camera 클래스 안의 start\n`rclcpp::Node` = rclcpp 안의 Node\n이름 충돌을 막아주는 **성(last name)** 같은 거예요." }
      ],
      quiz: [
        { t: "mc", q: "클래스·함수의 '선언(목차)'이 주로 들어가는 파일은?", o: ["`.hpp` / `.h` 헤더", "`.cpp` / `.cc` 소스", "`.o` 오브젝트 파일", "`CMakeLists.txt`"], a: 0, ex: "헤더 = **선언**, 소스 = **구현**." },
        { t: "mc", q: "`rclcpp::Node`에서 `::`의 의미는?", o: ["rclcpp 안에 있는 Node", "rclcpp와 Node를 곱함", "주석", "포인터"], a: 0, ex: "**범위 지정 연산자(scope resolution)**." },
        { t: "mc", q: "클래스 밖에서 접근할 수 **없는** 멤버는?", o: ["private 멤버", "public 멤버", "생성자", "모든 멤버"], a: 0, ex: "**private** = 클래스 내부 전용." },
        { t: "mc", q: "`Camera::Camera(int fps) : fps_(fps) {}`는 무엇일까요?", o: ["Camera 생성자 구현 (fps_를 fps로 초기화)", "Camera 소멸자 구현 (fps_를 지움)", "fps_를 돌려주는 getter 함수", "Camera를 상속하는 새 클래스"], a: 0, ex: "`: fps_(fps)`는 **멤버 초기화 리스트**." },
        { t: "tf", q: "Python의 `__init__`과 비슷한 C++ 개념은 생성자(constructor)다.", a: true, ex: "클래스 이름과 같은 이름의 함수예요." }
      ],
      mission: "회사 C++ 패키지의 `include/` 폴더와 `src/` 폴더를 열어, 같은 이름의 `.hpp`와 `.cpp` 한 쌍을 찾아보세요."
    },
    {
      id: "u10l5", title: "빌드와 현대 C++", en: "CMake · vector · smart pointers",
      learn: [
        { h: "CMake와 colcon", b: "파일이 많아지면 컴파일 명령이 복잡해져요. **CMake**가 `CMakeLists.txt`를 읽고 빌드 방법을 정리해줘요.\nROS 2 C++ 패키지는 **CMakeLists.txt + package.xml**이 있고, `colcon build`가 CMake를 불러요.", code: "add_executable(camera_node src/camera_node.cpp)\nament_target_dependencies(camera_node rclcpp sensor_msgs)", tip: "새 `.cpp` 파일을 만들었는데 빌드에 안 들어가면 `CMakeLists.txt`에 추가했는지 확인!" },
        { h: "std::vector와 auto", b: "**`std::vector<T>`**: 크기가 바뀌는 배열 (Python 리스트와 비슷)\n**`auto`**: 타입을 컴파일러가 알아서 추론", code: "std::vector<double> ranges = {1.2, 0.8, 2.5};\nranges.push_back(0.5);          // append\nfor (const auto& r : ranges) {  // for r in ranges\n    std::cout << r << std::endl;\n}" },
        { h: "스마트 포인터", b: "옛날 C++은 `new`/`delete`로 메모리를 직접 관리해서 실수(메모리 누수)가 많았어요.\n**스마트 포인터**는 안 쓰이면 **자동으로 정리**해줘요.\n`std::unique_ptr`: 주인 한 명\n`std::shared_ptr`: 여러 명이 공유. ROS 2 C++ 코드에 가득해요!", code: "auto node = std::make_shared<CameraNode>();\nrclcpp::spin(node);\n// 콜백 메시지도 shared_ptr\nvoid on_image(const sensor_msgs::msg::Image::SharedPtr msg);" }
      ],
      quiz: [
        { t: "mc", q: "ROS 2 C++ 패키지에서 빌드 대상과 의존성을 적는 파일은?", o: ["CMakeLists.txt", "requirements.txt", "README.md", "setup.bash"], a: 0, ex: "CMake 설정 파일이에요. (Python 패키지는 `setup.py`)" },
        { t: "mc", q: "Python 리스트 `append`에 해당하는 `std::vector` 함수는?", o: ["`push_back`", "`add`", "`insert_end`", "`append`"], a: 0, ex: "`v.push_back(x)`." },
        { t: "mc", q: "여러 곳에서 공유하고 자동으로 정리되는 스마트 포인터는?", o: ["`std::shared_ptr`", "`std::unique_ptr`", "`int*`", "`nullptr`"], a: 0, ex: "**shared** = 공유. ROS 2의 `SharedPtr`가 바로 이거예요." },
        { t: "mc", q: "`for (const auto& r : ranges)`를 Python으로 바꾸면?", o: ["`for r in ranges:`", "`for i in range(r):`", "`while r:`", "`ranges.forEach(r)`"], a: 0, ex: "범위 기반 for문. `const auto&`는 복사 없이 읽기." },
        { t: "tf", q: "새 .cpp 파일을 만들면 CMakeLists.txt를 수정하지 않아도 자동으로 빌드된다.", a: false, ex: "보통 `add_executable`이나 `add_library`에 **직접 추가**해야 해요." }
      ],
      mission: "회사 C++ 패키지의 `CMakeLists.txt`를 열어 `add_executable`과 `find_package` 줄을 찾아보세요. 어떤 라이브러리에 의존하나요?"
    }
  ]
});
