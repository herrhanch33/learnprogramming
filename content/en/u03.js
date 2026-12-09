// World 3 · English
LP.en({
  u3: { title: "Python Data", why: "Collect and handle data, and read error messages on your own" },
  u3l1: {
    title: "Lists",
    learn: [
      { h: "List = numbered slots", b: "A **list** holds several values in order. Make one with `[ ]`.\n**Indexes start at 0!**", code: "distances = [1.2, 0.8, 2.5]\nprint(distances[0])   # 1.2\nprint(distances[-1])  # 2.5 (the last one)" },
      { h: "Things you'll use a lot", b: "`len(a)` length\n`a.append(x)` add to the end\n`a[1] = 5` change a value\n`for d in a:` take them out one by one" },
      { h: "Slicing", b: "`a[start:end]` → from start up to **just before end**.", tip: "NumPy arrays and image cropping use exactly this slicing syntax!" }
    ],
    quiz: [
      { q: "With `a = [5, 6, 7]`, what is `a[1]`?", o: ["6", "5", "7", "Error"], ex: "Indexes start **at 0**: a[0]=5, a[1]=6." },
      { q: "What does it print?", ex: "Appending 4 makes the length **4**." },
      { q: "With `a = [10, 20, 30, 40]`, what is `a[1:3]`?", ex: "From index 1 up to **just before 3 (index 2)**." },
      { q: "With `a = [3, 4, 5]`, what happens when you run `a[3]`?", ex: "Indexes go 0, 1, 2. 3 is **out of range**." },
      { q: "The simplest way to get the **last** value of a list?", ex: "Negative indexes count from the end. `a[len(a)]` is out of range!" },
      { q: "Write it: return the average of the **last 3** values in the list. (Slicing: `xs[-3:]`)", ex: "`xs[-3:]` means 'from the third from the end to the end'. Leaving out the end index goes all the way." }
    ],
    mission: "Find the smallest value in `[0.5, 0.9, 0.2, 1.4]` with your own for loop, then check with `min()`!"
  },
  u3l2: {
    title: "Dictionaries",
    learn: [
      { h: "Dictionary = look things up by name", b: "A **dict** holds **key → value** pairs. Make one with `{ }`.\nYou look values up **by name** instead of by number." },
      { h: "Add, change, check", b: "Change or add a value by assigning to a key; check membership with `in`.", code: "robot[\"battery\"] = 75      # change\nrobot[\"mode\"] = \"auto\"      # add\nprint(\"mode\" in robot)       # True\nprint(robot.get(\"color\", \"none\"))  # none" },
      { h: "Where are they used?", b: "Settings (config), JSON data, detection results and more.\nROS parameters and YAML config files are handled like dictionaries once loaded.", tip: "Reading a missing key with `d[\"x\"]` raises **KeyError**. If you're not sure, use `d.get(\"x\")`." }
    ],
    quiz: [
      { q: "What does it print?", o: ["2", "1", "b", "Error"], ex: "The value for key \"b\" is **2**." },
      { q: "What happens with `d[\"z\"]` when the key doesn't exist?", o: ["KeyError", "None", "0", "Empty string"], ex: "`d.get(\"z\")` returns None, but `d[\"z\"]` raises **KeyError**." },
      { q: "From `det = {\"label\": \"cup\", \"score\": 0.8}`, which code gets the score?", ex: "Dictionaries are read by **key name**." },
      { q: "Dictionaries normally look values up by number (0, 1, 2…).", ex: "That's a list. Dictionaries look up by **key**." },
      { q: "What does it print?", o: ["{'fps': 60}", "{'fps': 30}", "{'fps': 30, 'fps': 60}", "Error"], ex: "Assigning to the same key **overwrites** the value." },
      { q: "Write it: take a list of detected labels and return a dictionary **counting each label**. Example: `[\"cup\", \"cup\", \"person\"]` → `{\"cup\": 2, \"person\": 1}`", code: "def count_labels(labels):\n    counts = {}\n    for name in labels:\n        # update counts (start from 0 for a new label)\n        pass\n    return counts\n", ex: "`counts.get(name, 0)` returns 0 when the key is missing, so you can count without a KeyError. `collections.Counter` does the same job." }
    ],
    mission: "Open a `.yaml` or `.json` config file in your work code. What do the keys and values look like?"
  },
  u3l3: {
    title: "Working with strings",
    learn: [
      { h: "Neat output with f-strings", b: "Put `f` before a string and variables inside `{ }`.", code: "name = \"R1\"\nbattery = 80\nprint(f\"{name} battery: {battery}%\")\n# R1 battery: 80%" },
      { h: "Controlling decimal places", b: "`{value:.2f}` → 2 decimal places.", code: "dist = 1.23456\nprint(f\"distance {dist:.2f} m\")   # distance 1.23 m" },
      { h: "Split and join", b: "`split()` breaks a string into a list; `join()` glues a list into a string.\n`strip()` removes surrounding whitespace; `upper()`/`lower()` change case.", tip: "Data read from files and serial ports is text, so split + float comes up constantly." }
    ],
    quiz: [
      { q: "What does it print?", code: "x = 3\nprint(f\"x is {x}\")", o: ["x is 3", "x is {x}", "f\"x is 3\"", "Error"], ex: "An f-string **replaces** what's inside `{ }` with its value." },
      { q: "What does `\"a,b,c\".split(\",\")` return?", ex: "It **splits on commas into a list**." },
      { q: "What does it print?", ex: "`.1f` = **1** decimal place." },
      { q: "What does `\"  hello \\n\".strip()` return?", ex: "`strip()` removes surrounding **spaces and newlines**." },
      { q: "What goes in the blank? (`[\"a\", \"b\"]` → `\"a-b\"`)", ex: "`separator.join(list)` → one string." },
      { q: "Write it: take a line like `\"cam0,41.26\"` and return `\"cam0: 41.3 C\"`. (Split on the comma, one decimal place.)", ex: "`split(\",\")` gives text pieces, so convert with `float()` before formatting with `:.1f`." }
    ],
    mission: "Use an f-string to build a log line like `camera 0: 30.0 FPS`."
  },
  u3l4: {
    title: "How to read errors",
    learn: [
      { h: "Errors are friendly hints", b: "Don't be scared of red text. A **traceback** is a map telling you where and why it went wrong.\nRead **from the bottom line**: the error type and the reason." },
      { h: "Errors you'll meet often", b: "**SyntaxError** broken grammar (missing `:`, unmatched brackets)\n**IndentationError** wrong indentation\n**NameError** unknown name (typo, used before defined)\n**TypeError** types don't fit (`\"3\" + 4`)\n**IndexError** list out of range\n**KeyError** key not in the dictionary\n**ModuleNotFoundError** package not installed" },
      { h: "Debugging steps", b: "1) Read the error type on the bottom line\n2) Use `File ..., line N` to find **which line**\n3) `print()` the variables on that line\n4) Still stuck? Search the exact error message", tip: "Among the traceback's `File` lines, find the one in **a file you wrote**. Lines inside libraries are rarely the culprit." }
    ],
    quiz: [
      { q: "What error does `print(\"age: \" + 25)` raise?", ex: "You can't `+` a str and an int. Use `str(25)` or an f-string." },
      { q: "Where should you start reading a traceback?", o: ["The bottom line", "The top line", "The middle line", "The longest line"], ex: "The bottom holds **the error type and the reason**." },
      { q: "`import cv2` gives `ModuleNotFoundError`. What does it mean?", o: ["The package isn't installed (pip install)", "The camera isn't connected (check USB)", "There's a syntax typo in the code", "Tabs and spaces are mixed in the indentation"], ex: "Module not found = **not installed, or a different environment**." },
      { q: "What happens when you run `prnt(\"hi\")`?", o: ["NameError", "TypeError", "KeyError", "It prints normally"], ex: "There's no name `prnt`. **Typo → NameError**." },
      { q: "Which line gives an `IndentationError`?", ex: "It's in the same block but indented **6 spaces**. It should be 4." },
      { q: "Fix it: this function raises an error. Read the traceback and fix it. Also make it return `0.0` for an empty list.", ex: "The first error is `NameError: name 'value' is not defined` (a typo). Fix it and the empty list gives `ZeroDivisionError`. Reading the bottom line first shows both right away." }
    ],
    mission: "Deliberately cause three errors (NameError, TypeError, IndexError) and read the messages. Make friends with errors!"
  },
  u3l5: {
    title: "Classes and objects",
    learn: [
      { h: "Class = blueprint, object = the real thing", b: "A **class** is a cookie cutter; an **object** is a cookie.\nOne blueprint can make many robots." },
      { h: "Attributes and methods", b: "**Attribute**: data the object has (`self.battery`)\n**Method**: something the object can do (a function inside the class)\n`self` means '**this object itself**'." },
      { h: "Why does it matter?", b: "ROS 2 nodes are built **as classes**!\nWith `class CameraNode(Node):` you **inherit** from the Node class, getting its features and adding only your own.", tip: "`__init__` is the **constructor**, run automatically when the object is created." }
    ],
    quiz: [
      { q: "Which describes classes and objects correctly?", o: ["A class is a blueprint; an object is the real thing made from it", "They're two names for exactly the same thing", "An object is the blueprint; a class is made from it", "A class is a kind of variable that holds many values"], ex: "Cookie cutter (class) → cookie (object)." },
      { q: "What does it print?", o: ["2", "0", "1", "Error"], ex: "up() twice → n is **2**." },
      { q: "When does the `__init__` method run?", o: ["Automatically when the object is created", "Automatically when the program ends", "Only when you call it yourself", "Once, when the class is imported"], ex: "It's the **constructor**: it runs the moment you write `Robot(\"R1\")`." },
      { q: "What does `(Node)` mean in `class CameraNode(Node):`?", o: ["It inherits from the Node class", "It takes Node as a parameter", "It imports Node", "It deletes Node"], ex: "**Inheritance**: it gets Node's features." },
      { q: "Inside a method, `self.battery` means that object's own battery.", ex: "For r1.move(), self is r1; for r2.move(), self is r2." },
      { q: "Write it: complete the `Battery` class. `use(amount)` lowers the level, **never below 0**, and returns the new level. `is_low()` is True below 20.", code: "class Battery:\n    def __init__(self, level):\n        self.level = level\n\n    def use(self, amount):\n        # lower self.level and return it\n        pass\n\n    def is_low(self):\n        pass\n", ex: "Inside a method, `self.level` reads and changes that object's value. `max(0, …)` keeps it from going below 0." }
    ],
    mission: "Make a `Camera` class with an attribute `fps` and a method `set_fps(new_fps)`."
  }
});
