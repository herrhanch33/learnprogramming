// Job prep 3 · English
LP.en({
  j3: { title: "C Under Python", why: "The thin layer that lets Python use a vendor C++ SDK: why it exists, where it breaks, and how to build it for another board" },
  j3l1: {
    title: "Why a thin C layer",
    learn: [
      { h: "Python can call compiled libraries", b: "Camera and sensor vendors usually ship their SDK as a **C++ library** (`.so` on Linux, `.dll` on Windows) plus header files.\nPython can load such a **shared library** and call the functions inside.\nBut what Python can call directly are **C-style functions**." },
      { h: "C++ changes function names (name mangling)", b: "C++ allows several functions with the same name and different argument types, so the compiler **mixes type information into the name**.\n`extern \"C\"` exports the name unchanged, **the C way**.\n`nm -D library.so` shows the names visible from outside.", code: "int get_frame(int cam, unsigned char* buf);\n// compiled as C++, the symbol is:  _Z9get_frameiPh\n\nextern \"C\" int get_frame(int cam, unsigned char* buf);\n// symbol:  get_frame" },
      { h: "The shim: keep the border simple", b: "You write **a few small C functions** that wrap the C++ classes: open, read one frame, close.\nOnly simple types cross the border: **integers, floats, pointers**.\nC++ **exceptions must not cross it**. Catch them inside and return an error code (0 = success, negative = failure).", code: "extern \"C\" {\n  void* cam_open(int index);                     // returns a handle\n  int   cam_read(void* h, unsigned char* buf, int size);\n  void  cam_close(void* h);\n}", tip: "The interview answer to 'why did you do it that way?': the vendor SDK was C++, the robot-side code was Python, and the contract between them should stay **small and stable**." }
    ],
    quiz: [
      { q: "What does `extern \"C\"` do?", o: ["Exports the function name unchanged, the C way", "Recompiles the function with a C compiler", "Turns C++ exceptions into C error codes", "Hides the function from other files"], ex: "It **turns off name mangling**, so Python (ctypes) can find the function by that name." },
      { q: "What is the file extension of a shared library on Linux?", ex: "`.so` = shared object. Windows uses `.dll`." },
      { q: "A C++ exception passes safely across the C border all the way to Python.", ex: "An exception crossing the border **can kill the program**. Catch it inside and turn it into an error code." },
      { q: "How do you see the function names a library exports?", ex: "`nm -D` lists the dynamic symbols. When Python says it can't find a function, look here first." },
      { q: "What is good to pass across the border of a thin C layer?", o: ["Simple types: integers, floats, pointers", "std::string and std::vector as they are", "C++ class objects and their methods", "C++ exceptions, passed with throw"], ex: "Pass only simple types that **both languages understand the same way**." }
    ],
    mission: "On Linux, run `nm -D` on any `.so` file and find one function with a readable name and one that starts with `_Z`."
  },
  j3l2: {
    title: "ctypes basics",
    learn: [
      { h: "Load it, then declare the types", b: "Open the library with `ctypes.CDLL`.\nA C function doesn't announce the types of its arguments and return value. **You have to write them down.**\n• `argtypes`: the list of argument types\n• `restype`: the return type" },
      { h: "The most common bug: no restype", b: "Without `restype`, ctypes treats the return value as a **c_int** (32 bits).\nOn a 64-bit system, for a function that returns a **pointer**, the **upper part of the address is cut off**. Calling again with that value crashes the program.\nAlways write `c_void_p` for a pointer and `c_float` / `c_double` for a real number.", tip: "When you review ctypes code an AI wrote: first count whether every function has **both** `argtypes` and `restype`." },
      { h: "Common types and error codes", b: "`c_int` integer · `c_uint8` one byte · `c_float`, `c_double` real numbers · `c_char_p` C string (**bytes** in Python) · `c_void_p` any pointer\nA C function **doesn't raise an exception** when it fails. You check the return value (the error code) and turn it into a Python exception yourself." }
    ],
    quiz: [
      { q: "If you don't set `restype`, what does ctypes assume the return value is?", o: ["c_int", "c_void_p", "c_double", "A Python string"], ex: "The default is **c_int**. So functions returning a pointer or a real number must declare it." },
      { q: "On a 64-bit system, what happens if you don't set `restype` for a function that returns a pointer?", o: ["The address is cut off and it may crash later", "ctypes raises a TypeError right away", "ctypes picks c_void_p for you", "Memory leaks every time you call it"], ex: "The 64-bit address is **truncated** to a 32-bit integer. It crashes only sometimes, which makes the bug hard to find." },
      { q: "How do you declare the argument types?", ex: "`argtypes` is for arguments, `restype` for the return value." },
      { q: "When a C function returns a failure code, ctypes turns it into a Python exception automatically.", ex: "No. **You check the return value** and raise the exception yourself." },
      { q: "Which Python value do you pass for a C `const char*` argument?", o: ["bytes (e.g. b\"cam0\")", "str (e.g. \"cam0\")", "list (e.g. [\"c\",\"a\"])", "int (a character code)"], ex: "`c_char_p` takes **bytes**. For a str, convert with `.encode()`." }
    ],
    mission: "Find a file that uses `ctypes` in your work or home code and check that every function has both `argtypes` and `restype`."
  },
  j3l3: {
    title: "Buffers and memory: who cleans up",
    learn: [
      { h: "Pass the size along with the buffer", b: "For large data such as one video frame, Python creates a **buffer** and C fills it in.\nGiven only a pointer, C **doesn't know how big the buffer is**. So always pass the size too.\nWriting past the buffer overwrites the memory next to it (a buffer overflow).", code: "W, H = 160, 120\nbuf = (ctypes.c_uint8 * (W * H))()        # Python creates the buffer\nrc = lib.cam_read(h, buf, len(buf))      # pointer and size together" },
      { h: "Whoever creates it cleans it up", b: "• A buffer Python created → Python manages it. But it must **stay alive** while C uses it. If the variable goes away, C points at **memory that's already gone**.\n• Something the library created and returned → free it with **that library's release function** (`cam_close`, `cam_free`, …).\nIf you open it, close it. In Python, `try ... finally` or `with` guarantees the close." },
      { h: "A segfault: it dies with no traceback", b: "When the C side touches invalid memory, the operating system **kills the process at once** (segmentation fault). Python's `except` can't catch it.\nCommon causes: wrong `argtypes`/`restype`, a buffer that's too small, use after close, a NULL pointer.\nTurning on `faulthandler` shows **which Python line** was running when it died.", tip: "'It only crashes sometimes' is typical of a memory bug. Start with buffer sizes and lifetimes (when is it created, when does it go away)." }
    ],
    quiz: [
      { q: "When you pass a Python-created buffer to a C function, what must you pass with it?", o: ["The size of the buffer", "The Python version", "The file name", "The current time"], ex: "From the pointer alone, C **doesn't know the size**. It needs the size to avoid writing past the end." },
      { q: "How do you free memory that a library allocated and returned?", o: ["With the release function that library provides", "Leave it to Python's garbage collector", "Delete the Python variable with `del`", "Call libc's free() yourself"], ex: "**Whoever creates it cleans it up.** Python's garbage collector doesn't know about memory that C created." },
      { q: "On a segfault, Python shows a traceback and keeps running.", ex: "The operating system **kills the process immediately**. `except` can't catch it." },
      { q: "What happens if the Python-side buffer goes away while C is still using it?", o: ["C points at freed memory: garbage values or a crash", "C notices the buffer is gone and returns NULL", "Python raises a MemoryError right away", "ctypes keeps the buffer alive until C is done"], ex: "A **dangling pointer**. Keep the buffer alive by holding it in a variable." },
      { q: "Which standard module shows the Python line where a segfault happened?", ex: "`faulthandler.enable()` or `python -X faulthandler`." }
    ],
    mission: "In code that calls a C library, find the 'open' and 'close' pair and check that it still closes when an error happens in between (`finally` or `with`)."
  },
  j3l4: {
    title: "Cross-compiling for ARM boards",
    learn: [
      { h: "Your PC and the robot have different CPUs", b: "A development PC is usually **x86_64**; the robot's board is **aarch64** (64-bit ARM).\nA compiled file runs on **one kind of CPU only**.\n**Cross-compiling** = building, on the PC, an executable for the board. The compiler's name contains the target.", code: "uname -m                      # this machine's CPU: x86_64 or aarch64\naarch64-linux-gnu-g++ -shared -fPIC shim.cpp -o libcam.so\nfile libcam.so                # ELF 64-bit ... ARM aarch64" },
      { h: "The sysroot: a copy of the board's headers and libraries", b: "You have to build against **the versions on the board**, not the PC's libraries. That copy is the **sysroot**.\nBuild against a newer library than the board has, and the board says: `GLIBC_2.34 not found`.\nThe chip vendor's SDK usually ships **compiler + sysroot** as one bundle. In CMake you set them in a toolchain file." },
      { h: "Three things to check on the board", b: "• `Exec format error` → the file is for **a different CPU**.\n• `cannot open shared object file` → a needed `.so` **can't be found**.\n• `ldd ./program` → lists the libraries it needs and **whether each was found** (not found).", tip: "'It works on my PC but not on the robot' is almost always one of three: **architecture, library version, or path**. `file` and `ldd` separate most cases." }
    ],
    quiz: [
      { q: "You run a file on the board and get `Exec format error`. What does it mean?", o: ["It was built for a different CPU architecture", "The file is missing execute permission", "A shared library it needs wasn't found", "The file got corrupted during the copy"], ex: "The classic case is running an x86_64 file on an ARM board." },
      { q: "How do you see which CPU a file was built for?", ex: "`file` tells you whether it's 'ARM aarch64' or 'x86-64'." },
      { q: "What does `ldd ./capture` show?", o: ["The shared libraries it needs, and whether each was found", "The memory and CPU the program is using right now", "The list of function names compiled into the program", "The CPU architecture and version it was built for"], ex: "A `not found` means that library is missing or not on the search path." },
      { q: "The board says `GLIBC_2.34 not found`. The most likely cause?", o: ["It was built against a newer glibc than the board has", "The board has a different CPU architecture", "Python isn't installed on the board", "The binary was corrupted while copying"], ex: "Rebuild with a **sysroot** that matches the board's version." },
      { q: "What does `uname -m` print on 64-bit ARM Linux?", ex: "**aarch64**. 32-bit ARM shows something like `armv7l`." }
    ],
    mission: "Run `uname -m` on your development PC and on a robot (or a Raspberry Pi), then run `file` and `ldd` on one program and read the results."
  }
});
