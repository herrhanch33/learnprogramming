// World 20 · English
LP.en({
  u20: { title: "Rust Basics: Fast and Safe Code", why: "As fast as C++, with a compiler that blocks memory bugs. Plus why Linux, Android and robotics use it now" },
  u20l1: {
    title: "Why Rust now",
    learn: [
      { h: "The old C/C++ problem: memory bugs", b: "C and C++ are fast, but **people** manage memory by hand.\n• Using memory that was already freed (use-after-free)\n• Freeing twice (double free)\n• Two threads writing the same value at once (data race)\nMistakes like these are a big cause of **security holes and sudden crashes**.\nPython and Java have a **garbage collector (GC)** that cleans up for you, but it costs speed and makes pauses hard to predict." },
      { h: "Rust's answer: the compiler stops it first", b: "Rust catches those mistakes **at compile time** with its **ownership** and **borrowing** rules.\nWith no GC, it's as fast as C++, and it fits small devices (microcontrollers) and real-time code.\nThe tooling is good too: **Cargo** builds, tests, manages libraries and formats code. Error messages even tell you how to fix things." },
      { h: "Where it's used (2025–2026)", b: "• **Android**: Google reported about 0.2 vulnerabilities per million lines of Rust, far below C/C++ (around 1,000). In 2025, memory bugs fell below 20% of Android vulnerabilities for the first time.\n• **Linux kernel**: at the December 2025 Maintainers Summit, developers agreed to drop Rust's 'experimental' label.\n• **Developer survey**: #1 'most admired language' in the 2025 Stack Overflow survey (72%).\n• **Robotics and embedded**: the embedded-hal ecosystem, and Rust client libraries for ROS 2.", tip: "There are downsides: it takes longer to learn than Python, and for the first few weeks you'll fight the 'borrow checker'. That's normal." }
    ],
    quiz: [
      { q: "How does Rust keep memory safe without a garbage collector?", o: ["It checks ownership rules at compile time", "It cleans memory often while running", "It makes every variable global", "It never frees memory at all"], ex: "The **compiler** checks the ownership and borrowing rules and stops problems before the program runs." },
      { q: "What kind of bug is use-after-free?", o: ["Using memory that was already freed", "Using a variable name twice", "Calling a function too many times", "Ending without closing a file"], ex: "Using freed memory gives garbage values or a **security hole**." },
      { q: "Because Rust has no garbage collector, it can be used for real-time code and small devices.", ex: "No need to worry about when a GC might pause." },
      { q: "What is the official tool to create, build and test a Rust project?", o: ["cargo", "pip", "npm", "make"], ex: "**Cargo** does it all: `cargo new`, `cargo build`, `cargo test`." },
      { q: "In December 2025, Linux kernel developers agreed to treat Rust as a regular part of the kernel, not an experiment.", ex: "At the Maintainers Summit they judged the experiment a success and dropped the label." }
    ],
    mission: "Install Rust with rustup from rust-lang.org and write down the output of `rustc --version` in your notes."
  },
  u20l2: {
    title: "Cargo, variables and types",
    learn: [
      { h: "Your first project", b: "`cargo new` makes a folder with **Cargo.toml** (project settings) and **src/main.rs** (your code).\n`cargo run` compiles and runs it. Programs start at `fn main()`.", code: "cargo new robot_hello\ncd robot_hello\ncargo run      # Hello, world!" },
      { h: "Variables can't change by default", b: "In Python any variable can change, but a Rust `let` variable **can't**. Add `mut` to make it changeable.\nMaking you say what will change up front catches mistakes.", code: "let speed = 1.5;\n// speed = 2.0;   // error: cannot assign twice to immutable variable\nlet mut battery = 100;\nbattery -= 15;    // fine, it's mut" },
      { h: "Basic types and conversion", b: "`i32` `i64`: whole numbers · `u8` `u32`: whole numbers from 0 · `f64`: decimals · `bool` · `char` · `&str`: text\nRust usually works out the type, but you can write `: type`.\nRust **never converts number types silently**. To mix them, convert with `as`.\nUsing `let` again with the same name is **shadowing**: a new variable, even with a new type.", code: "fn main() {\n    let robot = \"Rover\";\n    let mut battery: u32 = 100;\n    battery -= 15;\n    let battery = battery as f64 / 100.0;   // shadowing\n    println!(\"{robot}: {battery}\");          // Rover: 0.85\n}", tip: "A `u8` holds 0 to 255. `let x: u8 = 300;` is a compile error (literal out of range). It's caught before the program runs." }
    ],
    quiz: [
      { q: "How is `let mut` different from `let`?", o: ["You can change the value later", "The variable becomes global", "You don't need to write a type", "It runs faster"], ex: "`mut` = mutable (changeable)." },
      { q: "Which line causes a compile error?", lines: ["fn main() {", "    let count = 0;", "    count += 1;", "    println!(\"{count}\");", "}"], ex: "`count` isn't `mut`, so it can't change. Fix it with `let mut count = 0;`." },
      { q: "Which type fits a battery percentage from 0 to 100?", o: ["u8", "f64", "bool", "char"], ex: "**u8** (0 to 255) is enough." },
      { q: "When you add an i32 and an f64, Rust automatically converts to f64.", ex: "It never converts silently. You convert **yourself**, like `x as f64`." },
      { q: "What does `cargo run` do?", o: ["Compiles and runs", "Only checks the code", "Deletes the libraries", "Makes a new project"], ex: "Build + run. A new project is `cargo new`." }
    ],
    mission: "Write a Rust program that takes a Celsius temperature as f64 and prints it in Fahrenheit (F = C × 9/5 + 32). 25 °C is 77 °F."
  },
  u20l3: {
    title: "Ownership: each value has one owner",
    learn: [
      { h: "Three rules", b: "① Every value has one **owner** variable.\n② There is only **one owner at a time**.\n③ When the owner goes out of scope (`{ }`), the value is **freed automatically** (dropped).\nThat's why memory doesn't leak or get freed twice, even without a GC." },
      { h: "Move", b: "Put a heap value like a `String` into another variable and **ownership moves**. The original variable can't be used anymore.\nTo use both, make a **copy** with `.clone()`.", code: "let a = String::from(\"lidar\");\nlet b = a;            // ownership moves a → b\n// println!(\"{a}\");   // error E0382: borrow of moved value\nlet c = b.clone();    // a real copy\nprintln!(\"{b} {c}\");  // lidar lidar" },
      { h: "Small values are copied (Copy)", b: "Small, fixed-size values like `i32`, `f64`, `bool` and `char` are **simply copied**. Not moved.\nPassing a `String` to a function is also a **move**. When the function ends, that value is freed.", code: "let x = 5;\nlet y = x;            // copy\nprintln!(\"{x} {y}\");  // 5 5", tip: "When you see 'value moved here': ask ① do I really want to hand it over, ② could I lend it instead (next lesson), ③ do I need a clone? Usually ② is the answer." }
    ],
    quiz: [
      { q: "After `let b = a;` (a is a String), what happens if you use a?", o: ["A compile error", "a and b hold the same value", "a becomes an empty string", "A crash at runtime"], ex: "Ownership **moved** to b. The compiler stops it before the program runs (E0382)." },
      { q: "With `let y = x;`, if x is an i32 you can keep using x.", ex: "i32 is a **Copy** type, so it's copied." },
      { q: "When is a value freed (dropped)?", o: ["When its owner goes out of scope", "Only when the program ends", "When the garbage collector runs", "When you call free()"], ex: "It's freed automatically when the owner's **`{ }` ends**." },
      { q: "Which line causes a compile error?", lines: ["let name = String::from(\"R1\");", "let owner = name;", "println!(\"{owner}\");", "println!(\"{name}\");"], ex: "`name` **moved** to `owner` on line 2." },
      { q: "You want to use two separate Strings. What do you use?", o: [".clone()", "mut", "as", "&&"], ex: "`.clone()` makes a **real copy**." }
    ],
    mission: "Pass a String to a function `fn shout(s: String)`, then try using the original variable again, and read what the compiler says."
  },
  u20l4: {
    title: "Borrowing: references instead of owners",
    learn: [
      { h: "Lend with &", b: "Moving ownership every time is awkward. **Lend** it with `&` (a reference): the owner stays, and the function only reads.", code: "fn length(s: &String) -> usize {\n    s.len()\n}\nlet name = String::from(\"Rover\");\nlet n = length(&name);\nprintln!(\"{name}: {n}\");   // Rover: 5 (name is still usable)" },
      { h: "Lend for changes with &mut", b: "If the function needs to **change** the value, lend it with `&mut`. The original variable must be `mut` too.", code: "fn add_reading(v: &mut Vec<f64>, t: f64) {\n    v.push(t);\n}\nlet mut log = Vec::new();\nadd_reading(&mut log, 41.5);\nadd_reading(&mut log, 42.0);\nprintln!(\"{log:?}\");   // [41.5, 42.0]" },
      { h: "The rule: many readers or one writer", b: "At the same time, you can have\n• **many** `&` (read references), or\n• **exactly one** `&mut` (write reference), with no read references meanwhile.\nThis rule stops 'someone changes it while someone else reads it' (a data race) **at compile time**.\nAlso, you can't make a reference that outlives its owner (a dangling reference).", tip: "Error E0502 'cannot borrow as mutable because it is also borrowed as immutable' is this rule. Finish using the read references before making the &mut, and it goes away." }
    ],
    quiz: [
      { q: "How do you pass a value to a function that only reads it?", o: ["&value", "&mut value", "only value.clone()", "*value"], ex: "Lend with **`&`** and the owner stays the same." },
      { q: "Which is allowed at the same time?", o: ["Several read references", "Two write references", "One write + one read", "Three write references"], ex: "Reads: **many**. Writes: **just one** (and no reads meanwhile)." },
      { q: "To lend with &mut, the original variable must also be mut.", ex: "You can't lend something for changes if it can't change." },
      { q: "Which line causes a compile error?", lines: ["let mut s = String::from(\"cam\");", "let r1 = &s;", "let r2 = &mut s;", "println!(\"{r1} {r2}\");"], ex: "r1 is still reading, but a **write reference** was made (E0502)." },
      { q: "Which bug does this rule stop at compile time?", o: ["data races", "infinite loops", "typos", "slow algorithms"], ex: "It stops **data races**, where one place changes a value while another reads it." }
    ],
    mission: "Write `fn average(v: &Vec<f64>) -> f64` to average a vector of sensor readings, and check you can still use the vector after the call."
  },
  u20l5: {
    title: "Structs, enums and Result",
    learn: [
      { h: "struct and impl", b: "A `struct` is your own type that groups values (like the data part of a Python class).\nMethods go inside `impl`. `&self` reads, `&mut self` changes.", code: "struct Robot {\n    name: String,\n    battery: u8,\n}\nimpl Robot {\n    fn drive(&mut self, minutes: u8) {\n        self.battery = self.battery.saturating_sub(minutes);\n    }\n    fn is_low(&self) -> bool {\n        self.battery < 20\n    }\n}" },
      { h: "enum and match: a state machine", b: "An `enum` is a 'one of these' type. Each case can carry values.\n`match` only compiles if it **handles every case**. Miss one and it's an error.", code: "enum State {\n    Idle,\n    Moving { speed: f64 },\n    Error(String),\n}\nfn describe(s: &State) -> String {\n    match s {\n        State::Idle => String::from(\"idle\"),\n        State::Moving { speed } => format!(\"moving at {speed} m/s\"),\n        State::Error(msg) => format!(\"error: {msg}\"),\n    }\n}" },
      { h: "Option and Result: instead of null and exceptions", b: "Rust has no null. If a value might be missing, use **`Option<T>`** (`Some(x)` or `None`).\nIf something can fail, use **`Result<T, E>`** (`Ok(x)` or `Err(e)`).\n`?` means 'if it's Err, return it right away; if it's Ok, take the value out'.", code: "fn parse_temp(text: &str) -> Result<f64, std::num::ParseFloatError> {\n    let t: f64 = text.trim().parse()?;\n    Ok(t)\n}\nmatch parse_temp(\"abc\") {\n    Ok(t) => println!(\"temp {t}\"),\n    Err(e) => println!(\"bad input: {e}\"),   // bad input: invalid float literal\n}", tip: "Like Python's try/except, but in Rust the chance of failure **shows in the function's type**. Forget to handle it and the compiler tells you." }
    ],
    quiz: [
      { q: "When a method needs to change the struct's values, its first parameter is…", o: ["&mut self", "&self", "self: i32", "mut"], ex: "Borrow it for changes with **`&mut self`**." },
      { q: "If a match misses one of the enum's cases, it's a compile error.", ex: "A Rust match must cover **every case**. When you add a state, it finds the places you forgot." },
      { q: "Which type do you use when a value 'might not be there'?", o: ["Option<T>", "Result<T, E>", "Vec<T>", "Box<T>"], ex: "**Option**: Some(x) or None. Used instead of null." },
      { q: "What does the `?` operator do?", o: ["Returns early on Err, unwraps on Ok", "Turns any value into 0, Err or Ok", "Ends the whole program on any Err", "Quietly ignores the error and goes on"], ex: "It's a short way to **pass the error up**." },
      { q: "What best represents a robot's state (idle, moving, error)?", o: ["enum", "f64", "three Strings", "a u8 array"], ex: "'One of these' is an **enum**. Used with match, no state gets missed." }
    ],
    mission: "Add a `charge(&mut self)` method to the `Robot` struct, and add `Charging` to the `State` enum. See which match the compiler tells you to fix."
  }
});
