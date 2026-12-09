// World 1 · English
LP.en({
  u1: { title: "Computational Thinking", why: "Get a feel for how computers work, before writing a single line of code" },
  u1l1: {
    title: "A program is a recipe",
    learn: [
      { h: "Program = a very precise recipe", b: "A **program** is a **list of instructions** for the computer to follow.\nLike a ramen recipe, it runs top to bottom, one step at a time.", code: "1. Boil 550 ml of water\n2. Add noodles and soup powder\n3. Wait 4 minutes 30 seconds\n4. Turn off the heat" },
      { h: "Algorithm = a way to solve a problem", b: "An **algorithm** is a **step-by-step method** for solving a problem.\nOne problem can have many algorithms. Faster and more accurate ones are better.", tip: "How a robot avoids obstacles and how a camera finds people are both algorithms." },
      { h: "Computers can't read between the lines", b: "People understand 'boil it for a bit', but a computer does **only exactly what's written**.\nSo programming is practice in breaking things down without ambiguity.\nChange the order and you change the result." }
    ],
    quiz: [
      { q: "Which best describes an **algorithm**?", o: ["A step-by-step method for solving a problem", "The names of the parts inside a computer", "A particular kind of programming language", "The internet address of a website"], ex: "An algorithm is a **procedure** for solving a problem. It exists independently of any language or hardware." },
      { q: "Computers understand vague instructions like 'roughly' or 'figure it out' the way people do.", ex: "Computers carry out **only exactly what's written**, so you must break instructions into small, precise steps." },
      { q: "Put the steps for a robot picking up a cup in order.", lines: ["Find the cup with the camera", "Reach the arm toward the cup", "Close the gripper", "Lift the arm"], ex: "See → approach → grab → lift. Swap any one step and it fails." },
      { q: "By default, in what order do a program's instructions run?", o: ["Top to bottom, one after another", "Bottom to top, in reverse", "In no fixed order, randomly", "The shortest commands first"], ex: "The default is **sequential execution**. Conditionals and loops change the flow (World 2)." },
      { q: "There is exactly one algorithm for any given problem.", ex: "There can be many, compared by **speed and accuracy**." }
    ],
    mission: "Write your morning routine as 10 or fewer steps a robot could follow. If a word is vague, break it down further."
  },
  u1l2: {
    title: "Input → Process → Output",
    learn: [
      { h: "The basic shape of every program", b: "**Input** → **Process** → **Output**.\nCalculator: type numbers → add → show the result.\nCamera app: light in → image processing → shown on screen." },
      { h: "Robots are the same", b: "A robot **repeats** this flow over and over.\n**Sense** → **Plan** → **Act**.\nCameras and sensors are the input, the brain (computer) is the processing, motors are the output.", tip: "This repetition is called a **control loop**. It runs tens to hundreds of times per second." },
      { h: "Data flows along", b: "Both input and output are **data**.\nOne program's output can be another program's input.\nExample: the camera driver's output (images) → the person-detection AI's input." }
    ],
    quiz: [
      { q: "In a robot vacuum, which is an **input**?", o: ["The bumper sensor signal when it hits a wall", "The wheel motors turning forward", "The beep that says cleaning is done", "Driving back to the charger by itself"], ex: "Sensor signals are input; motors and sounds are output." },
      { q: "Put one pass of a robot's loop in order.", lines: ["Sense: read the surroundings with sensors", "Plan: decide where to go", "Act: move the motors"], ex: "**Sense → Plan → Act**, then back to Sense again." },
      { q: "One program's output can be another program's input.", ex: "Robot software is built from these connections. ROS 2 is a tool for exactly that." },
      { q: "Camera → person-finding AI → warning beep. The person-finding AI is the…", o: ["process", "input", "output", "storage"], ex: "The part that takes the image and decides is the **process**." },
      { q: "Which is true of a control loop?", o: ["It repeats sense-plan-act continuously", "It runs once and ends", "A person must press a button each time", "It has output but no input"], ex: "The world keeps changing, so a robot must **keep looking and deciding again**." }
    ],
    mission: "Pick one robot (or camera) at work and write down one input, one process and one output."
  },
  u1l3: {
    title: "A world of 0s and 1s",
    learn: [
      { h: "Bit = one switch", b: "Computers know only two states: **on (1)** and **off (0)**.\nOne such slot is a **bit**.\nTwo bits give 00, 01, 10, 11: four possibilities." },
      { h: "Byte = 8 bits", b: "**1 byte = 8 bits**, holding 256 values from 0 to 255.\nThat's why one pixel's brightness is usually **0–255**!", tip: "KB → MB → GB each grow by about 1000× (exactly 1024×)." },
      { h: "Reading binary", b: "In decimal, each place is worth 10× more; in **binary**, 2× more.\n`101` (binary) = 4 + 0 + 1 = **5**\n`1111` = 8+4+2+1 = **15**", code: "place:   8  4  2  1\nbinary:  0  1  0  1   →  4 + 1 = 5" }
    ],
    quiz: [
      { q: "How many bits are in **1 byte**?", ex: "1 byte = 8 bits, the basic unit of memory and file sizes." },
      { q: "What is binary `110` in decimal?", ex: "4 + 2 + 0 = **6**" },
      { q: "The largest (unsigned) number 1 byte (8 bits) can hold?", ex: "0 to 255: **256 values**. The largest is 255." },
      { q: "Storing a grayscale pixel's brightness as 0–255 takes 1 byte per pixel.", ex: "That format is called **uint8** (unsigned 8-bit integer). You'll meet it again in World 9." },
      { q: "What is binary `1000` in decimal? (number only)", ex: "Only the 8s place is on, so **8**." }
    ],
    mission: "Check the resolution of a photo on your phone (e.g. 4000×3000) and work out how many pixels it has."
  },
  u1l4: {
    title: "CPU, memory and storage",
    learn: [
      { h: "Think of a kitchen", b: "**CPU** = the cook (where the actual computing happens)\n**RAM (memory)** = the countertop (ingredients in use; fast, but cleared when power is off)\n**Storage (SSD/disk)** = the fridge (long-term; slower, but kept when power is off)" },
      { h: "GPU = a crew for massive simple work", b: "A **GPU** does simple calculations **thousands at a time**.\nPerfect for images (millions of pixels) and AI (billions of multiplications), so it's everywhere in robot vision.", tip: "Boards like NVIDIA Jetson are small GPU computers for robots." },
      { h: "When a program runs", b: "1) The program on storage\n2) is loaded into RAM\n3) and the CPU runs its instructions one by one.\n**When memory runs out**, things slow down or the program dies (Out of Memory)." }
    ],
    quiz: [
      { q: "Which one **loses its contents** when the power is off?", o: ["RAM", "SSD", "USB drive", "Hard disk"], ex: "RAM is fast but **volatile**." },
      { q: "Which device is especially good at AI models and image processing?", o: ["GPU", "Keyboard", "SSD", "Network card"], ex: "GPUs excel at **parallel** computing." },
      { q: "When a program runs, it is loaded from storage into RAM.", ex: "The CPU quickly reads and runs what's in RAM." },
      { q: "In the kitchen analogy, who is the cook?", o: ["CPU", "RAM", "SSD", "Monitor"], ex: "The CPU does the actual work (computing)." },
      { q: "A robot PC shows 'Out of Memory'. What do you suspect first?", o: ["Not enough RAM (or GPU memory)", "The SSD storage is completely full", "The internet connection dropped", "The CPU clock speed is too low"], ex: "Large images or large AI models can run out of memory." }
    ],
    mission: "Check your PC's (or robot PC's) CPU, RAM size and GPU name. On Linux: `free -h`, `nproc`, `nvidia-smi`."
  },
  u1l5: {
    title: "How to talk to a computer",
    learn: [
      { h: "Programming languages", b: "The CPU only understands **machine code** made of 0s and 1s.\nWe write in a human-friendly **programming language** and translate it into machine code to run it." },
      { h: "Compiled vs interpreted", b: "**Compile**: translate everything ahead of time into an executable → fast. Example: **C++**\n**Interpret**: translate line by line while running → convenient, runs right away. Example: **Python**", tip: "Publishing a translated book in advance (compiler) vs a live interpreter (interpreter)." },
      { h: "Robotics companies use both", b: "**Python**: building and experimenting fast, AI, scripts, tests.\n**C++**: where speed matters, like camera drivers and real-time control.\nROS 2 supports both (rclpy, rclcpp)." }
    ],
    quiz: [
      { q: "Which approach translates everything ahead of time into an executable?", o: ["Compiling", "Interpreting", "Downloading", "Compressing"], ex: "For C++, a **compiler** produces the executable." },
      { q: "Which language is mainly used for code that must be **very fast**, like camera drivers?", o: ["C++", "HTML", "Excel", "Markdown"], ex: "C++ runs fast, close to the hardware." },
      { q: "With Python, it's easy to edit code and run it right away.", ex: "It's interpreted, so it runs with no compile step." },
      { q: "Which language does the CPU understand directly?", o: ["Machine code (0s and 1s)", "Python source code", "C++ source code", "Assembly language text"], ex: "Every language is ultimately turned into **machine code** to run." },
      { q: "What's the ROS 2 library for Python called?", ex: "**rcl + py** = Python, **rcl + cpp** = C++." }
    ],
    mission: "Find where the `.py` files and the `.cpp` files live in your work code repository. How are their roles divided?"
  }
});
