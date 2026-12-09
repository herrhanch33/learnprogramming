// World 17 · English
LP.en({
  u17: { title: "C++ in Practice", why: "The four C++ essentials you meet when reading and fixing robot drivers and nodes" },
  u17l1: {
    title: "RAII and smart pointers",
    learn: [
      { h: "RAII = acquire on creation, release on destruction", b: "In C++, when an object leaves its scope (`{ }`), its **destructor** runs automatically.\nSo if files, memory, locks and camera handles belong to objects, they get **cleaned up without you remembering**. That's RAII (Resource Acquisition Is Initialization).", code: "{\n    std::ifstream f(\"calib.yaml\");  // open\n    // ... read ...\n}   // closed automatically here" },
      { h: "Smart pointers instead of new/delete", b: "Forget to `delete` what you `new`ed: **memory leak**. Delete it twice: **crash**.\n`std::unique_ptr`: one owner; cleaned up when the owner goes away.\n`std::shared_ptr`: many owners; cleaned up when the last one goes away.", code: "auto cam = std::make_unique<ThermalCamera>(\"/dev/video0\");\ncam->start();\n// no delete needed" },
      { h: "Shapes you'll see in ROS 2", b: "ROS 2 C++ code is full of `shared_ptr`. `SharedPtr` is an alias for `std::shared_ptr<...>`.", tip: "If new code calls `new`/`delete` directly, be suspicious." }
    ],
    quiz: [
      { q: "The core idea of RAII?", o: ["Tie resources to objects so they're freed at scope exit", "Keep every resource global and free them all at once", "Free everything you new with a matching delete", "Manage cleanup with error codes instead of exceptions"], ex: "It relies on destructors running **automatically**." },
      { q: "This function leaks memory. Which line is the problem?", ex: "An early `return` skips the `delete`. With `auto f = std::make_unique<Frame>(640, 480);` it's cleaned up on every exit path." },
      { q: "Best fit for a resource with exactly one owner?", o: ["std::unique_ptr", "std::shared_ptr", "Raw pointer + delete", "Global variable"], ex: "A **unique_ptr** can't be copied; hand it over with `std::move`." },
      { q: "A `shared_ptr` frees the object when the last shared_ptr pointing to it goes away.", ex: "It's freed when the reference count hits 0." },
      { q: "In ROS 2 callbacks, `Image::___` is an alias for `std::shared_ptr<Image>`.", ex: "Use it with an arrow, like `msg->data`." }
    ],
    mission: "Search your work C++ code for `new` and find one place that could use a smart pointer instead."
  },
  u17l2: {
    title: "References, const and move",
    learn: [
      { h: "Pass big things by reference, not by copy", b: "Passing a 640×480 image to a function **by value** copies the whole thing every time. At 30 calls a second, that's a lot of waste.\nPass a **const reference** (`const T&`) to read it without copying.", code: "void detect(cv::Mat img);          // copy (cv::Mat is a shallow copy, but avoid the habit)\nvoid detect(const Frame& f);       // no copy, read-only\nvoid fill(Frame& out);             // no copy, can modify" },
      { h: "const = a promise not to change it", b: "With `const`, the compiler stops accidental changes. Readers instantly see 'this function doesn't modify its input'.\nA `const` at the end of a member function means 'this function doesn't change the object'." },
      { h: "move = hand it over instead of copying", b: "For a big object you won't use again, **moving** costs almost nothing: its internal memory is handed over.\nAfter a move, the original variable may be empty, so don't use it again.", code: "std::vector<Frame> batch;\nFrame f = grab();\nbatch.push_back(std::move(f));  // move instead of copy\n// don't use f from here on" }
    ],
    quiz: [
      { q: "Best parameter type for a function that only reads a big image?", ex: "**No copy, plus a promise not to modify it.**" },
      { q: "After `std::move(f)`, you can keep using f as before.", ex: "A moved-from f **may be empty**. Don't use it until you assign a new value." },
      { q: "Which line fails to compile?", ex: "It was received as a const reference but the code **tries to modify** it, so the compiler stops it. That's a good thing!" },
      { q: "In `double maxTemp() const;`, what does the trailing const mean?", o: ["The function doesn't modify the object's members", "The value it returns can't be modified", "The function is evaluated at compile time", "All of its arguments must be constants"], ex: "It becomes a read-only function you can call even on const objects." },
      { q: "To hand over a big object you won't use again without copying: `std::___(obj)`.", ex: "A **move** hands over the internal memory." }
    ],
    mission: "Find a function in your work C++ code that takes a big object (image, vector) by value, and decide whether it could take a const reference."
  },
  u17l3: {
    title: "Threads and mutexes",
    learn: [
      { h: "Threads = workers running at the same time", b: "Threads let you grab frames, process and save **at the same time**.\nThe trouble starts when two threads change **the same variable** at once: a **data race**, where results differ from run to run. It's a classic cause of hard-to-reproduce 'sometimes' bugs." },
      { h: "One at a time with a mutex", code: "std::mutex m;\nFrame latest;\n\nvoid onFrame(const Frame& f) {\n    std::lock_guard<std::mutex> lock(m);  // lock\n    latest = f;\n}   // unlocked automatically at scope exit (RAII!)", b: "A **mutex** is like a bathroom key: only the thread holding it gets in.\n`lock_guard` is RAII, so it unlocks **automatically** even on return or exceptions." },
      { h: "Avoiding deadlock", b: "If thread A holds m1 and waits for m2 while B holds m2 and waits for m1, **both freeze forever**.\nRule: always take multiple locks **in the same order**, or take them together with `std::scoped_lock(m1, m2)`. Don't do slow work (file writes, network) while holding a lock.", tip: "With ROS 2's MultiThreadedExecutor, callbacks can run **concurrently**. Watch variables shared between callbacks." }
    ],
    quiz: [
      { q: "Two threads ++ the same counter without a lock, and the result is sometimes wrong. What's this bug called?", o: ["Data race", "Memory leak", "QoS mismatch", "Overfitting"], ex: "They read-add-write at the same time and **overwrite each other**." },
      { q: "With `lock_guard`, the mutex is released automatically even if you return early.", ex: "It's RAII: **the destructor unlocks** at scope exit." },
      { q: "Thread A locks m1 then m2; thread B locks m2 then m1. What can happen?", o: ["Deadlock", "Memory leak", "Data race", "Stack overflow"], ex: "Each waits for the other's key. Lock **in the same order**." },
      { q: "This code sometimes stores strange values. Which line is the problem because it lacks a lock?", ex: "The reader must lock **the same mutex** too. Locking only the writer isn't safe." },
      { q: "What should you avoid while holding a lock?", o: ["Slow work like file writes or network calls", "Reading and copying one shared variable", "Incrementing a shared counter", "Popping one item off a shared queue"], ex: "Other threads end up **waiting a long time**. Copy what you need and release the lock." }
    ],
    mission: "Search your work code for `std::mutex` or `lock_guard` and write one line on what each lock protects."
  },
  u17l4: {
    title: "CMake and builds",
    learn: [
      { h: "CMake = the build recipe", b: "C++ projects have many files and libraries, so you can't write compile commands by hand. **CMakeLists.txt** is the recipe for what to build, with what, and how.\nROS 2's `colcon build` calls CMake under the hood." },
      { h: "Two build errors you'll meet often", b: "**Compile error** (`error: 'X' was not declared`): a missing `#include` or a typo.\n**Link error** (`undefined reference to ...`): the declaration was seen but **the actual code** wasn't found. Often a .cpp missing from `add_executable` or a library missing from `target_link_libraries`.", tip: "Read errors from **the first one at the top**. The dozens below are mostly fallout." },
      { h: "Debug and Release", b: "**Debug** (`-O0 -g`): slow, but you can step through it in a debugger.\n**Release** (`-O2`/`-O3`): optimized and fast. Measure field performance in Release.\n`colcon build --cmake-args -DCMAKE_BUILD_TYPE=Release`\nFor weird memory bugs, build with `-fsanitize=address` to get the exact location." }
    ],
    quiz: [
      { q: "You get `undefined reference to Thermal::start()`. What kind of error is it?", o: ["Link error (implementation not found)", "Syntax error (compile step)", "Runtime crash (while running)", "Header error (include not found)"], ex: "The declaration exists but **the implementation** wasn't linked. Check whether thermal.cpp is in the build." },
      { q: "When a build prints 50 lines of errors, fixing the bottom one first is fastest.", ex: "Start with **the first error**. The rest are usually fallout." },
      { q: "Link OpenCV into your executable: `___(capture PRIVATE ${OpenCV_LIBS})`", ex: "`find_package` finds it; `target_link_libraries` **links** it." },
      { q: "Which build should you use to measure field performance (FPS)?", o: ["Release", "Debug", "Doesn't matter", "Sanitizer build"], ex: "Debug has optimizations off and can be several times slower." },
      { q: "The sanitizer flag that pinpoints memory errors: `-fsanitize=___`", ex: "AddressSanitizer (ASan) catches buffer overflows, use-after-free and more." }
    ],
    mission: "Open the CMakeLists.txt of one ROS 2 C++ package at work and list its executable names, source files and linked libraries."
  }
});
