// World 10 · English
LP.en({
  u10: { title: "C++ Survival Guide", why: "Enough to READ driver and high-performance robot code" },
  u10l1: {
    title: "C++ and compiling",
    learn: [
      { h: "Why do robots use C++?", b: "It's **fast**, it lets you manage memory **directly**, and it runs close to the hardware.\nCamera drivers, real-time control, SLAM and TensorRT inference code are often C++." },
      { h: "The compile step", b: "`.cpp` source → **compiler (g++, clang)** → executable\nWhen you change the code, you have to **build again** for it to take effect. (The biggest difference from Python!)", code: "g++ main.cpp -o main\n./main" },
      { h: "You always write the type", b: "Python figures out types for you, but in C++ you **declare each variable's type**. This is called **static typing**.\nIf a type is wrong, you find out from a **compile error** before the program ever runs.", code: "int count = 3;\ndouble speed = 1.5;\nbool ok = true;\nstd::string name = \"R1\";", tip: "Fix compile errors **starting with the first one**. The later errors are often a chain reaction caused by the first." }
    ],
    quiz: [
      { q: "You changed C++ code. How do you see the change?", o: ["Compile (build) again", "Just run it", "Rename the file", "Upload it to the internet"], ex: "Compiled languages need a **build**." },
      { q: "Which C++ declaration correctly holds the decimal 1.5?", ex: "Decimals use `double` (or `float`). Putting it in an `int` cuts it to 1." },
      { q: "You got 50 C++ compile errors. Where do you start?", o: ["The first error", "The last error", "Any one in the middle", "Only the warnings"], ex: "The first error is often the cause of a **chain of errors**." },
      { q: "C++ is a statically typed language where you must declare variable types.", ex: "That lets it catch many mistakes before the program runs." },
      { q: "Where is C++ used especially often?", o: ["Real-time motor control, camera drivers", "Data-analysis notebooks and plotting", "Web page design and button styling", "Excel macros and document automation"], ex: "Places that need **speed and hardware control**." }
    ],
    mission: "Write Hello World in `main.cpp` and run it with `g++ main.cpp -o main && ./main`."
  },
  u10l2: {
    title: "C++ basic syntax",
    learn: [
      { h: "Compared with Python", b: "A **`;`** semicolon at the end of each statement\n**`{ }`** for blocks instead of indentation\nConditions go inside **`( )`**\nComments start with `//`", code: "#include <iostream>\n\nint main() {\n    int battery = 30;\n    if (battery < 50) {\n        std::cout << \"Needs charging\" << std::endl;\n    }\n    return 0;\n}" },
      { h: "Loops", b: "`for` counts; `while` keeps going as long as a condition is true.", code: "for (int i = 0; i < 3; i++) {\n    std::cout << i << std::endl;   // 0 1 2\n}\n\nwhile (running) {\n    update();\n}", tip: "`i++` means `i = i + 1`. This does the same job as Python's `range(3)`." },
      { h: "std:: and #include", b: "`#include <iostream>`: brings in features, like Python's `import`\n`std::`: the name tag (namespace) for the **standard library**\n`std::cout << x`: print to the screen (Python `print`)\n`main()`: where the program starts" }
    ],
    quiz: [
      { q: "Which line causes a compile error?", ex: "The **semicolon `;`** at the end of the statement is missing." },
      { q: "What does it print?", ex: "i = 0, then 2; next is 4, but `i < 4` is false, so it stops." },
      { q: "What plays a role like Python's `import` in C++?", ex: "You write it like `#include <vector>`." },
      { q: "How do you group a block of code in C++?", o: ["Curly braces `{ }`", "Indentation only", "A colon `:`", "Square brackets `[ ]`"], ex: "Indentation is just for readability. The syntax is **`{ }`**." },
      { q: "Every C++ program starts at the `main()` function.", ex: "It's the **entry point**." }
    ],
    mission: "Rewrite 'add 1 to 100' from world 2 in C++ and run it."
  },
  u10l3: {
    title: "References and pointers",
    learn: [
      { h: "Memory addresses", b: "Every variable lives somewhere in memory. That location = its **address**.\n**Pointer**: a variable that holds an address. 'A note with a house address on it'.", code: "int x = 10;\nint* p = &x;     // &x: the address of x, p: a pointer holding it\nstd::cout << *p;  // *p: go to that address and read → 10" },
      { h: "Reference = nickname", b: "**Reference** `&`: **another name** for the same variable. Not a copy!", code: "int x = 10;\nint& r = x;   // r is a nickname for x\nr = 20;\nstd::cout << x;   // 20" },
      { h: "const & = no copy, and safe", b: "Copying big data (images!) into a function is slow.\nPass it as `const T&` and it's **read without copying**. You'll see this everywhere in robot code.", code: "void process(const cv::Mat& image) {\n    // reads image without copying it\n}", tip: "A pointer that points at nothing is `nullptr`. Reading a nullptr with `*` crashes the program (**Segmentation fault**)." }
    ],
    quiz: [
      { q: "In `int* p = &x;`, what does `&x` mean?", o: ["The memory address of x", "The value stored in x", "A copy of x", "x compared with x"], ex: "`&` in front of a variable = the **address-of operator**." },
      { q: "What does it print?", o: ["7", "1", "8", "error"], ex: "b is a **nickname** for a. Change b and a changes." },
      { q: "To pass a big image to a function and only read it, without copying?", ex: "A **const reference**: no copy + no changes allowed." },
      { q: "A robot program died with 'Segmentation fault'. A common cause?", o: ["Accessing memory through a bad pointer", "Including the same header twice", "Ignoring the compiler warnings", "Dividing an int by a double"], ex: "**Bad memory access**. Reading past the end of an array can do it too." },
      { q: "`*p` reads the value at the place pointer p points to.", ex: "`*` in front of a pointer = **dereference**." }
    ],
    mission: "Find a `const` + `&` parameter in your company's C++ code. What is it avoiding copying?"
  },
  u10l4: {
    title: "Classes, headers, namespaces",
    learn: [
      { h: "Headers and sources", b: "**`.hpp` (header)**: declares 'these classes and functions exist'. The table of contents.\n**`.cpp` (source)**: the actual implementation. The body.\nOther files just `#include` the header to use them." },
      { h: "A C++ class", b: "The class is declared in the header and its functions are written in the .cpp file.", code: "// camera.hpp\nclass Camera {\npublic:\n    Camera(int fps);        // constructor\n    void start();\nprivate:\n    int fps_;               // member variable (trailing _ by convention)\n};\n\n// camera.cpp\nCamera::Camera(int fps) : fps_(fps) {}\nvoid Camera::start() { /* ... */ }", tip: "`public`: usable from outside / `private`: only inside the class. Python's `self.x` is a member variable in C++ (`fps_`, `this->fps_`)." },
      { h: "Namespaces and ::", b: "**`::`** means 'inside of'.\n`std::vector` = vector inside std\n`Camera::start` = start inside the Camera class\n`rclcpp::Node` = Node inside rclcpp\nIt works like a **last name** that prevents name clashes." }
    ],
    quiz: [
      { q: "Which file usually holds the 'declarations' (table of contents) of classes and functions?", o: ["`.hpp` / `.h` header", "`.cpp` / `.cc` source", "`.o` object file", "`CMakeLists.txt`"], ex: "Header = **declaration**, source = **implementation**." },
      { q: "In `rclcpp::Node`, what does `::` mean?", o: ["Node inside rclcpp", "Multiply rclcpp by Node", "A comment", "A pointer"], ex: "The **scope resolution operator**." },
      { q: "Which members can NOT be accessed from outside the class?", o: ["private members", "public members", "the constructor", "all members"], ex: "**private** = for inside the class only." },
      { q: "What is `Camera::Camera(int fps) : fps_(fps) {}`?", o: ["The Camera constructor (sets fps_ to fps)", "The Camera destructor (clears fps_)", "A getter function that returns fps_", "A new class that inherits from Camera"], ex: "`: fps_(fps)` is the **member initializer list**." },
      { q: "The C++ concept similar to Python's `__init__` is the constructor.", ex: "It's a function with the same name as the class." }
    ],
    mission: "Open the `include/` and `src/` folders of a company C++ package and find a matching `.hpp` and `.cpp` pair."
  },
  u10l5: {
    title: "Builds and modern C++",
    learn: [
      { h: "CMake and colcon", b: "With many files, compile commands get complicated. **CMake** reads `CMakeLists.txt` and works out how to build.\nA ROS 2 C++ package has **CMakeLists.txt + package.xml**, and `colcon build` calls CMake.", code: "add_executable(camera_node src/camera_node.cpp)\nament_target_dependencies(camera_node rclcpp sensor_msgs)", tip: "Made a new `.cpp` file and it isn't getting built? Check that you added it to `CMakeLists.txt`!" },
      { h: "std::vector and auto", b: "**`std::vector<T>`**: an array that can change size (like a Python list)\n**`auto`**: the compiler works out the type for you", code: "std::vector<double> ranges = {1.2, 0.8, 2.5};\nranges.push_back(0.5);          // append\nfor (const auto& r : ranges) {  // for r in ranges\n    std::cout << r << std::endl;\n}" },
      { h: "Smart pointers", b: "Old C++ managed memory by hand with `new`/`delete`, which led to lots of mistakes (memory leaks).\n**Smart pointers** **clean up automatically** when nothing uses them anymore.\n`std::unique_ptr`: one owner\n`std::shared_ptr`: shared by many. ROS 2 C++ code is full of them!", code: "auto node = std::make_shared<CameraNode>();\nrclcpp::spin(node);\n// callback messages are shared_ptr too\nvoid on_image(const sensor_msgs::msg::Image::SharedPtr msg);" }
    ],
    quiz: [
      { q: "In a ROS 2 C++ package, which file lists build targets and dependencies?", ex: "It's the CMake config file. (Python packages use `setup.py`.)" },
      { q: "Which `std::vector` function matches Python's list `append`?", ex: "`v.push_back(x)`." },
      { q: "Which smart pointer is shared by many places and cleaned up automatically?", ex: "**shared** = shared. ROS 2's `SharedPtr` is exactly this." },
      { q: "What is `for (const auto& r : ranges)` in Python?", ex: "A range-based for loop. `const auto&` reads without copying." },
      { q: "A new .cpp file gets built automatically without editing CMakeLists.txt.", ex: "You usually have to **add it yourself** to `add_executable` or `add_library`." }
    ],
    mission: "Open your company C++ package's `CMakeLists.txt` and find the `add_executable` and `find_package` lines. Which libraries does it depend on?"
  }
});
