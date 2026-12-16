// 월드 20 · Rust 입문
LP.unit({
  id: "u20", tier: 2, icon: "🦀", title: "Rust 입문: 빠르고 안전한 코드", en: "Rust Basics",
  why: "C++처럼 빠르면서 메모리 버그를 컴파일러가 막아주는 언어. 왜 요즘 리눅스·안드로이드·로봇이 쓰는지까지",
  lessons: [
    {
      id: "u20l1", title: "왜 요즘 Rust를 쓸까", en: "Why Rust Now",
      learn: [
        { h: "C/C++의 오래된 문제: 메모리 버그", b: "C와 C++은 빠르지만 메모리를 **사람이 직접** 관리해요.\n• 이미 지운 메모리를 또 쓰기 (use-after-free)\n• 두 번 지우기 (double free)\n• 두 스레드가 동시에 같은 값 쓰기 (data race)\n이런 실수가 **보안 구멍과 갑작스런 크래시**의 큰 원인이에요.\nPython·Java는 **가비지 컬렉터(GC)**가 대신 치워주지만, 그만큼 느리고 언제 멈출지 예측하기 어려워요." },
        { h: "Rust의 답: 컴파일러가 미리 막기", b: "Rust는 **소유권(ownership)**과 **빌림(borrowing)** 규칙으로, 위 실수들을 **컴파일할 때** 잡아요.\nGC가 없어서 C++만큼 빠르고, 작은 장치(마이크로컨트롤러)와 실시간 코드에도 들어가요.\n도구도 좋아요: **Cargo** 하나로 빌드, 테스트, 라이브러리 관리, 포맷까지 해요. 에러 메시지가 고치는 법까지 알려줘요." },
        { h: "실제로 쓰이는 곳 (2025~2026)", b: "• **안드로이드**: 구글은 Rust 코드의 취약점 밀도가 100만 줄당 약 0.2개로, C/C++(약 1,000개)보다 훨씬 낮다고 발표했어요. 2025년 안드로이드 취약점 중 메모리 버그 비율이 처음으로 20% 아래로 내려갔어요.\n• **리눅스 커널**: 2025년 12월 메인테이너 서밋에서 Rust의 '실험' 꼬리표를 떼기로 했어요.\n• **개발자 설문**: 2025 Stack Overflow 설문에서 '가장 존경받는 언어' 1위 (72%).\n• **로봇·임베디드**: embedded-hal 생태계, ROS 2용 Rust 클라이언트 라이브러리.", tip: "단점도 있어요: 배우는 데 Python보다 오래 걸리고, 처음 몇 주는 '빌림 검사기(borrow checker)'와 싸우게 돼요. 정상이에요." }
      ],
      quiz: [
        { t: "mc", q: "Rust가 가비지 컬렉터 없이 메모리 안전을 지키는 방법은?", o: ["컴파일할 때 소유권 규칙을 검사", "실행 중에 메모리를 자주 청소", "모든 변수를 전역으로 만들기", "메모리를 절대 해제하지 않기"], a: 0, ex: "**컴파일러**가 소유권·빌림 규칙을 검사해서, 실행 전에 막아요." },
        { t: "mc", q: "use-after-free 는 어떤 버그?", o: ["이미 해제한 메모리를 또 쓰기", "변수 이름을 두 번 쓰기", "함수를 너무 많이 부르기", "파일을 닫지 않고 끝내기"], a: 0, ex: "해제된 메모리를 쓰면 엉뚱한 값이나 **보안 구멍**이 생겨요." },
        { t: "tf", q: "Rust는 가비지 컬렉터가 없어서 실시간 코드와 작은 장치에도 쓸 수 있다.", a: true, ex: "GC가 언제 멈출지 걱정할 필요가 없어요." },
        { t: "mc", q: "Rust 프로젝트를 만들고, 빌드하고, 테스트하는 공식 도구는?", o: ["cargo", "pip", "npm", "make"], a: 0, ex: "**Cargo**가 다 해요: `cargo new`, `cargo build`, `cargo test`." },
        { t: "tf", q: "2025년 12월, 리눅스 커널 개발자들은 Rust를 '실험'이 아닌 정식 일부로 보기로 했다.", a: true, ex: "메인테이너 서밋에서 실험이 성공했다고 보고 꼬리표를 떼기로 했어요." }
      ],
      mission: "rust-lang.org 에서 rustup 으로 Rust를 설치하고 `rustc --version` 결과를 노트에 적어보세요."
    },
    {
      id: "u20l2", title: "Cargo, 변수, 타입", en: "Cargo, Variables & Types",
      learn: [
        { h: "첫 프로젝트", b: "`cargo new` 가 폴더를 만들어요: **Cargo.toml**(프로젝트 설정)과 **src/main.rs**(코드).\n`cargo run` 은 컴파일하고 바로 실행해요. 프로그램은 `fn main()` 에서 시작해요.", code: "cargo new robot_hello\ncd robot_hello\ncargo run      # Hello, world!" },
        { h: "변수는 기본이 '못 바꿈'", b: "Python은 아무 변수나 바꿀 수 있지만, Rust의 `let` 변수는 **바꿀 수 없어요**. 바꾸려면 `mut` 를 붙여요.\n'무엇을 바꿀 건지' 미리 말하게 해서 실수를 잡아요.", code: "let speed = 1.5;\n// speed = 2.0;   // 에러: cannot assign twice to immutable variable\nlet mut battery = 100;\nbattery -= 15;    // 괜찮아요. mut 니까" },
        { h: "기본 타입과 변환", b: "`i32` `i64`: 정수 · `u8` `u32`: 0 이상 정수 · `f64`: 실수 · `bool` · `char` · `&str`: 글자\n타입은 보통 Rust가 알아서 정하지만 `: 타입` 으로 쓸 수도 있어요.\nRust는 숫자 타입을 **몰래 바꾸지 않아요**. 섞으려면 `as` 로 바꿔요.\n같은 이름으로 `let` 을 다시 쓰면 **섀도잉(shadowing)**: 타입까지 바꾼 새 변수예요.", code: "fn main() {\n    let robot = \"Rover\";\n    let mut battery: u32 = 100;\n    battery -= 15;\n    let battery = battery as f64 / 100.0;   // 섀도잉\n    println!(\"{robot}: {battery}\");          // Rover: 0.85\n}", tip: "`u8` 은 0~255 예요. `let x: u8 = 300;` 은 컴파일 에러(literal out of range)가 나요. 실행 전에 잡아주는 거예요." }
      ],
      quiz: [
        { t: "mc", q: "`let mut` 은 `let` 과 무엇이 다를까요?", o: ["나중에 값을 바꿀 수 있다", "변수가 전역이 된다", "타입을 안 써도 된다", "더 빨리 실행된다"], a: 0, ex: "`mut` = mutable(바꿀 수 있음)." },
        { t: "bug", q: "컴파일 에러가 나는 줄은?", lines: ["fn main() {", "    let count = 0;", "    count += 1;", "    println!(\"{count}\");", "}"], a: 2, ex: "`count` 가 `mut` 이 아니라서 바꿀 수 없어요. `let mut count = 0;` 으로 고쳐요." },
        { t: "mc", q: "0~100 배터리 퍼센트를 담기에 알맞은 타입은?", o: ["u8", "f64", "bool", "char"], a: 0, ex: "**u8** (0~255) 이면 충분해요." },
        { t: "tf", q: "Rust는 i32 와 f64 를 더할 때 알아서 f64 로 바꿔준다.", a: false, ex: "몰래 바꾸지 않아요. `x as f64` 처럼 **직접** 바꿔야 해요." },
        { t: "mc", q: "`cargo run` 이 하는 일은?", o: ["컴파일하고 실행한다", "코드만 검사하고 끝난다", "라이브러리를 지운다", "새 프로젝트를 만든다"], a: 0, ex: "빌드 + 실행. 새 프로젝트는 `cargo new`." }
      ],
      mission: "섭씨 온도를 f64 로 받아 화씨로 출력하는 Rust 프로그램을 써보세요 (F = C × 9/5 + 32). 25 °C 는 77 °F."
    },
    {
      id: "u20l3", title: "소유권: 값의 주인은 하나", en: "Ownership",
      learn: [
        { h: "세 가지 규칙", b: "① 모든 값에는 **주인(owner)** 변수가 하나 있어요.\n② 주인은 **한 번에 하나**뿐이에요.\n③ 주인이 범위(scope, `{ }`)를 벗어나면 값이 **자동으로 해제**돼요 (drop).\nGC 없이도 메모리가 새지 않고, 두 번 해제되지도 않는 이유예요." },
        { h: "이동(move)", b: "`String` 처럼 힙에 있는 값을 다른 변수에 넣으면 **주인이 옮겨가요**. 원래 변수는 더 못 써요.\n둘 다 쓰고 싶으면 `.clone()` 으로 **복사본**을 만들어요.", code: "let a = String::from(\"lidar\");\nlet b = a;            // 주인이 a → b 로 이동\n// println!(\"{a}\");   // 에러 E0382: borrow of moved value\nlet c = b.clone();    // 진짜 복사\nprintln!(\"{b} {c}\");  // lidar lidar" },
        { h: "작은 값은 복사(Copy)", b: "`i32`, `f64`, `bool`, `char` 같은 작고 고정된 값은 넣을 때 **그냥 복사**돼요. 이동이 아니에요.\n함수에 `String` 을 넘겨도 **이동**이에요. 함수가 끝나면 그 값은 해제돼요.", code: "let x = 5;\nlet y = x;            // 복사\nprintln!(\"{x} {y}\");  // 5 5", tip: "'value moved here' 에러가 나면: ① 정말 넘겨줄 건지 ② 빌려주면 되는지(다음 레슨) ③ clone 이 필요한지 생각해요. 대부분 ②가 답이에요." }
      ],
      quiz: [
        { t: "mc", q: "`let b = a;` (a는 String) 다음에 a 를 쓰면?", o: ["컴파일 에러가 난다", "a 와 b 가 같은 값을 가진다", "a 가 빈 글자가 된다", "실행 중에 크래시가 난다"], a: 0, ex: "주인이 b 로 **이동**했어요. 컴파일러가 실행 전에 막아요 (E0382)." },
        { t: "tf", q: "`let y = x;` 에서 x 가 i32 이면 x 를 계속 쓸 수 있다.", a: true, ex: "i32 는 **Copy** 타입이라 복사돼요." },
        { t: "mc", q: "값이 해제(drop)되는 때는?", o: ["주인이 범위를 벗어날 때", "프로그램이 끝날 때만", "가비지 컬렉터가 돌 때", "free() 를 부를 때"], a: 0, ex: "주인 변수의 **`{ }` 가 끝나면** 자동으로 해제돼요." },
        { t: "bug", q: "컴파일 에러가 나는 줄은?", lines: ["let name = String::from(\"R1\");", "let owner = name;", "println!(\"{owner}\");", "println!(\"{name}\");"], a: 3, ex: "`name` 은 2번째 줄에서 `owner` 로 **이동**했어요." },
        { t: "mc", q: "String 두 개를 모두 따로 쓰고 싶을 때 쓰는 것은?", o: [".clone()", "mut", "as", "&&"], a: 0, ex: "`.clone()` 은 **진짜 복사본**을 만들어요." }
      ],
      mission: "함수 `fn shout(s: String)` 에 String 을 넘긴 뒤 원래 변수를 다시 써보고, 컴파일러가 뭐라고 하는지 읽어보세요."
    },
    {
      id: "u20l4", title: "빌림: 주인 대신 참조", en: "Borrowing & References",
      learn: [
        { h: "& 로 빌려주기", b: "매번 주인을 옮기면 불편해요. `&` 로 **빌려주면(참조)** 주인은 그대로고, 함수는 읽기만 해요.", code: "fn length(s: &String) -> usize {\n    s.len()\n}\nlet name = String::from(\"Rover\");\nlet n = length(&name);\nprintln!(\"{name}: {n}\");   // Rover: 5 (name 을 계속 써요)" },
        { h: "&mut 로 고치게 빌려주기", b: "함수가 값을 **바꿔야** 하면 `&mut` 로 빌려줘요. 원래 변수도 `mut` 이어야 해요.", code: "fn add_reading(v: &mut Vec<f64>, t: f64) {\n    v.push(t);\n}\nlet mut log = Vec::new();\nadd_reading(&mut log, 41.5);\nadd_reading(&mut log, 42.0);\nprintln!(\"{log:?}\");   // [41.5, 42.0]" },
        { h: "규칙: 읽기 여럿 또는 쓰기 하나", b: "같은 때에\n• `&` (읽기 참조)는 **여러 개** 괜찮고\n• `&mut` (쓰기 참조)는 **딱 하나**만, 그동안 읽기 참조도 없어야 해요.\n누가 읽는 중에 다른 누가 바꾸는 일(data race)을 **컴파일할 때** 막는 규칙이에요.\n또, 주인보다 오래 사는 참조(dangling reference)는 만들 수 없어요.", tip: "에러 E0502 'cannot borrow as mutable because it is also borrowed as immutable' 이 바로 이 규칙이에요. 읽기 참조를 다 쓴 뒤에 &mut 를 만들면 풀려요." }
      ],
      quiz: [
        { t: "mc", q: "함수가 값을 읽기만 할 때 넘기는 방법은?", o: ["&value", "&mut value", "value.clone() 만", "*value"], a: 0, ex: "**`&`** 로 빌려주면 주인은 그대로예요." },
        { t: "mc", q: "같은 때에 허용되는 것은?", o: ["읽기 참조 여러 개", "쓰기 참조 두 개", "쓰기 하나 + 읽기 하나", "쓰기 참조 세 개"], a: 0, ex: "읽기는 **여럿**, 쓰기는 **하나만** (그동안 읽기 없음)." },
        { t: "tf", q: "&mut 로 빌려주려면 원래 변수도 mut 이어야 한다.", a: true, ex: "바꿀 수 없는 변수를 바꾸게 빌려줄 수는 없어요." },
        { t: "bug", q: "컴파일 에러가 나는 줄은?", lines: ["let mut s = String::from(\"cam\");", "let r1 = &s;", "let r2 = &mut s;", "println!(\"{r1} {r2}\");"], a: 2, ex: "r1 이 아직 읽는 중인데 **쓰기 참조**를 만들었어요 (E0502)." },
        { t: "mc", q: "이 규칙이 컴파일할 때 막아주는 버그는?", o: ["data race", "무한 루프", "오타", "느린 알고리즘"], a: 0, ex: "읽는 중에 다른 곳에서 바꾸는 **data race** 를 막아요." }
      ],
      mission: "`fn average(v: &Vec<f64>) -> f64` 를 써서 센서 값 벡터의 평균을 구하고, 호출한 뒤에도 벡터를 계속 쓸 수 있는지 확인해보세요."
    },
    {
      id: "u20l5", title: "struct, enum, Result", en: "Structs, Enums & Result",
      learn: [
        { h: "struct 와 impl", b: "`struct` 는 여러 값을 묶은 내 타입이에요 (Python 클래스의 데이터 부분).\n`impl` 안에 메서드를 써요. `&self` 는 읽기, `&mut self` 는 고치기.", code: "struct Robot {\n    name: String,\n    battery: u8,\n}\nimpl Robot {\n    fn drive(&mut self, minutes: u8) {\n        self.battery = self.battery.saturating_sub(minutes);\n    }\n    fn is_low(&self) -> bool {\n        self.battery < 20\n    }\n}" },
        { h: "enum 과 match: 상태 기계", b: "`enum` 은 '이 중 하나' 타입이에요. 각 경우에 값을 담을 수도 있어요.\n`match` 는 **모든 경우를 다 처리해야** 컴파일돼요. 경우를 빠뜨리면 에러예요.", code: "enum State {\n    Idle,\n    Moving { speed: f64 },\n    Error(String),\n}\nfn describe(s: &State) -> String {\n    match s {\n        State::Idle => String::from(\"idle\"),\n        State::Moving { speed } => format!(\"moving at {speed} m/s\"),\n        State::Error(msg) => format!(\"error: {msg}\"),\n    }\n}" },
        { h: "Option 과 Result: null 과 예외 대신", b: "Rust에는 null 이 없어요. 값이 없을 수 있으면 **`Option<T>`** (`Some(x)` 또는 `None`).\n실패할 수 있으면 **`Result<T, E>`** (`Ok(x)` 또는 `Err(e)`).\n`?` 는 'Err 면 바로 돌려주고, Ok 면 값을 꺼내기'.", code: "fn parse_temp(text: &str) -> Result<f64, std::num::ParseFloatError> {\n    let t: f64 = text.trim().parse()?;\n    Ok(t)\n}\nmatch parse_temp(\"abc\") {\n    Ok(t) => println!(\"temp {t}\"),\n    Err(e) => println!(\"bad input: {e}\"),   // bad input: invalid float literal\n}", tip: "Python 의 try/except 와 비슷하지만, Rust 는 실패 가능성이 **함수 타입에 보여요**. 처리를 잊으면 컴파일러가 알려줘요." }
      ],
      quiz: [
        { t: "mc", q: "메서드가 struct 의 값을 고쳐야 할 때 첫 인자는?", o: ["&mut self", "&self", "self: i32", "mut"], a: 0, ex: "**`&mut self`** 로 고치게 빌려와요." },
        { t: "tf", q: "match 에서 enum 의 경우 하나를 빠뜨리면 컴파일 에러가 난다.", a: true, ex: "Rust 의 match 는 **모든 경우**를 다뤄야 해요. 상태를 추가했을 때 빠진 곳을 찾아줘요." },
        { t: "mc", q: "값이 '없을 수도 있을 때' 쓰는 타입은?", o: ["Option<T>", "Result<T, E>", "Vec<T>", "Box<T>"], a: 0, ex: "**Option**: Some(x) 또는 None. null 대신 써요." },
        { t: "mc", q: "`?` 연산자가 하는 일은?", o: ["Err 면 바로 돌려주고, Ok 면 값을 꺼낸다", "Err 든 Ok 든 값을 무조건 0으로 바꾼다", "에러가 나면 프로그램을 그 자리에서 끝낸다", "에러를 조용히 무시하고 다음 줄로 간다"], a: 0, ex: "에러를 **위로 넘기는** 짧은 문법이에요." },
        { t: "mc", q: "로봇 상태(대기, 이동, 오류)를 나타내기에 가장 알맞은 것은?", o: ["enum", "f64", "String 세 개", "u8 배열"], a: 0, ex: "'이 중 하나'는 **enum**. match 와 함께 쓰면 빠진 상태가 없어요." }
      ],
      mission: "`Robot` struct 에 `charge(&mut self)` 메서드를 더하고, `State` enum 에 `Charging` 을 추가해보세요. 컴파일러가 어느 match 를 고치라고 하는지 보세요."
    }
  ]
});
