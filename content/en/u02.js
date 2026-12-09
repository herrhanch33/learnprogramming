// World 2 · English
LP.en({
  u2: { title: "Python Basics", why: "Learn the 6 building blocks of programming in the easiest language" },
  u2l1: {
    title: "Variables: labeled boxes",
    learn: [
      { h: "Variable = a box with a label", b: "A **variable** is a box that holds a value, with a name label on it.\n`=` doesn't mean 'equals'; it means **'put the value on the right into the box on the left'**.", code: "speed = 10\nname = \"robot1\"\nprint(speed)   # prints 10" },
      { h: "Values can change", b: "Putting a new value in the box replaces the old one.\nThe right side is computed first, then stored on the left." },
      { h: "Naming rules", b: "Use letters, digits and `_`. **Don't start with a digit.**\nCase matters (`Speed` ≠ `speed`).\nPython usually uses `snake_case`: `max_speed`, `camera_id`.\nAfter `#` is a **comment**, a note that doesn't run." }
    ],
    quiz: [
      { q: "What does it print?", o: ["5", "3", "x + 2", "Error"], ex: "It computes the right side `x + 2` = 5 and stores it back in x." },
      { q: "What does `=` mean in Python?", o: ["Put the right value into the left variable", "Check whether both sides are equal", "Add the two values and keep the sum", "Delete the left variable and make a new one"], ex: "Comparison is `==`. `=` is **assignment**." },
      { q: "Which one **can't** be a variable name?", ex: "Variable names **can't start with a digit.**" },
      { q: "What does it print?", ex: "b got a's value at that moment, 1. Changing a later doesn't change b." },
      { q: "A line written as `# set speed` is ignored when the code runs.", ex: "From `#` to the end of the line is a **comment**: a note for humans." },
      { q: "Write it: reduce `battery` by 15 **using battery itself**. It should end up as 65.", code: "battery = 80\n# write one line below\n", ex: "The right side `battery - 15` is computed first (65), then stored back in the box. `battery -= 15` means the same." }
    ],
    mission: "Run `python3` on your PC (or use an online Python site) and type `speed = 10` then `print(speed * 2)`."
  },
  u2l2: {
    title: "Data types: kinds of values",
    learn: [
      { h: "Four basic types", b: "**int** integer: `3`, `-7`\n**float** decimal: `3.14`, `0.5`\n**str** string: `\"hello\"` (quotes!)\n**bool** true/false: `True`, `False` (capitalized)" },
      { h: "Check with type()", b: "Curious what kind a value is? Use `type()`." },
      { h: "Careful when types differ!", b: "`\"3\"` isn't a number; it's the **character** 3.\n`\"3\" + 4` is an error; `int(\"3\") + 4` is 7.\nConvert with `int()`, `float()`, `str()`", tip: "Sensor values read from a file usually come in as str. Convert with float() before doing math!" }
    ],
    quiz: [
      { q: "What type is `3.0`?", ex: "A decimal point makes it a **float**." },
      { q: "What does it print?", o: ["34", "7", "Error", "3 4"], ex: "`+` between strings **joins** them." },
      { q: "What does it print?", o: ["7", "34", "Error", "\"7\""], ex: "`int(\"3\")` becomes the number 3, so 3 + 4 = 7." },
      { q: "In Python, true is written in lowercase as `true`.", ex: "Python uses **True / False**, capitalized." },
      { q: "Which type fits 'did the robot detect an obstacle?' (yes/no)", ex: "Two possibilities, yes or no: **bool** is perfect." },
      { q: "Write it: the sensor sent the text `\"42\"`. Turn it into a number, add 0.5, and store it in `value` (a float, 42.5).", code: "reading = \"42\"   # arrived from the sensor as text\nvalue = ___\n", ex: "`\"42\" + 0.5` is a TypeError. Convert it **to a number first** with `int(reading)` or `float(reading)`, then add." }
    ],
    mission: "Check the result of `type(10/2)` yourself. Why isn't it int? (Hint: next lesson)"
  },
  u2l3: {
    title: "Operators",
    learn: [
      { h: "Arithmetic operators", b: "`+ - * /` work as you'd expect.\n`/` division always gives a **float**: `10 / 2` → `5.0`\n`//` quotient: `7 // 2` → `3`\n`%` remainder: `7 % 2` → `1`\n`**` power: `2 ** 3` → `8`" },
      { h: "Comparison operators → bool", b: "`==` equal, `!=` not equal, `<`, `>`, `<=`, `>=`\nThe result is always `True` or `False`." },
      { h: "Logical operators", b: "`and`: true when both are true\n`or`: true when at least one is true\n`not`: flips it", tip: "`%` is often used to check even/odd: `n % 2 == 0` means even." }
    ],
    quiz: [
      { q: "What is `7 // 2`?", ex: "`//` keeps only the **quotient**." },
      { q: "What is `7 % 3`?", ex: "7 = 3×2 + **1**, so the remainder is 1." },
      { q: "What does it print?", o: ["5.0", "5", "2", "Error"], ex: "`/` always returns a **float**, so 5.0." },
      { q: "What's the result?", o: ["False", "True", "5", "Error"], ex: "x < 4 is False, so the whole `and` is **False**." },
      { q: "Which operator checks whether two values are equal?", ex: "`=` assigns, `==` compares. Beginner mistake #1!" },
      { q: "Write it: 5 robots share 17 boxes equally. Compute how many each robot carries (`each`), how many are left over (`left`), and whether '17 is over 10 and 5 is over 10' (`both_big`).", ex: "`//` gives the quotient (3) and `%` the remainder (2). `and` is True only when **both** sides are, and `5 > 10` is False." }
    ],
    mission: "Think of an expression that tells whether a number from 1 to 20 is a multiple of 3. (Hint: `%`)"
  },
  u2l4: {
    title: "if statements",
    learn: [
      { h: "Making a fork in the road", b: "An **if statement** runs code only when a condition is true.\nThe `:` at the end of the line and the **indentation (4 spaces)** matter. The indented part is 'inside the if'.", code: "distance = 0.3\nif distance < 0.5:\n    print(\"Stop!\")\nprint(\"done\")" },
      { h: "elif, else", b: "Checked top to bottom; **only the first true one** runs.", code: "if battery > 50:\n    print(\"normal\")\nelif battery > 20:\n    print(\"power saving\")\nelse:\n    print(\"go charge\")" },
      { h: "Indentation is syntax", b: "Other languages group code with `{ }`; Python groups it with **indentation**.\nWrong indentation gives an `IndentationError`.", tip: "The standard (PEP 8) is 4 spaces instead of tabs." }
    ],
    quiz: [
      { q: "With battery = 30, what's printed?", code: "if battery > 50:\n    print(\"normal\")\nelif battery > 20:\n    print(\"power saving\")\nelse:\n    print(\"charge\")", o: ["power saving", "normal", "charge", "power saving, charge"], ex: "30 > 50 is false, 30 > 20 is true → only **power saving**." },
      { q: "Find the line that causes an error.", lines: ["speed = 3", "if speed > 2", "    print(\"fast\")"], ex: "The **colon `:`** is missing at the end of the if line." },
      { q: "With x = 10, how many lines are printed?", o: ["2 lines (A, B)", "1 line (A only)", "3 lines (A, B, C)", "1 line (C only)"], ex: "There are **two separate** ifs. Each is checked, printing A and B." },
      { q: "In an if-elif-else chain, only one branch runs even if several conditions are true.", ex: "Only **the first true one**, checked from the top, runs." },
      { q: "Build 'if distance is under 0.5, stop; otherwise go forward'.", ex: "if → its body → else → its body. Indentation shows the grouping." },
      { q: "Write it: complete the if statement so it returns `\"HOT\"` at 80 or above, `\"WARM\"` at 50 or above, and `\"OK\"` otherwise. (The function frame is given; fill in the inside.)", code: "def level(temp):\n    # 80 or above → \"HOT\", 50 or above → \"WARM\", else → \"OK\"\n    if ___:\n        return \"HOT\"\n    return \"OK\"\n", ex: "80 and 50 are **included**, so use `>=`. Check the bigger condition first, or 85 would fall into WARM." }
    ],
    mission: "Write an if statement that takes a temperature and prints 'hot' at 30 or above, 'cold' below 10, and 'nice' otherwise."
  },
  u2l5: {
    title: "Loops: for and while",
    learn: [
      { h: "for: repeat a set number of times", b: "`range(n)` produces the numbers **from 0 to n-1**." },
      { h: "while: as long as a condition is true", b: "Use it when you don't know when it'll end. If the condition stays true: **infinite loop**!", code: "battery = 3\nwhile battery > 0:\n    print(\"working\")\n    battery = battery - 1", tip: "A robot's main loop is deliberately an infinite `while True:`." },
      { h: "break and continue", b: "`break`: **end the loop immediately**\n`continue`: skip just this round and **go to the next**" }
    ],
    quiz: [
      { q: "Which numbers does `range(4)` produce?", ex: "**Starts at 0, doesn't include 4.**" },
      { q: "What's the final printed value?", ex: "range(1, 4) = 1, 2, 3 → 1+2+3 = **6**" },
      { q: "This code never ends. Which line is the problem?", ex: "n keeps **growing**, so the condition is true forever. It should be `n = n - 1`." },
      { q: "What does it print?", ex: "`continue` skips only the round where i is 2." },
      { q: "Robot control programs sometimes use an infinite loop like `while True:` on purpose.", ex: "Because Sense-Plan-Act must run **until it's stopped**." },
      { q: "Write it: complete the loop that counts how many temperatures are 80 or above.", code: "def count_hot(temps):\n    n = 0\n    for t in temps:\n        # if it's 80 or above, add 1 to n\n        pass\n    return n\n", ex: "`for` takes the values one by one and `n += 1` runs only when the condition holds. With an empty list the loop never runs, so it's 0." }
    ],
    mission: "Write a for loop that adds 1 to 100 and check that the result is 5050."
  },
  u2l6: {
    title: "Functions",
    learn: [
      { h: "Function = a named bundle of code", b: "Bundle code you use often and give it a name. **Make it once, call it many times.**", code: "def greet(name):\n    print(\"Hi, \" + name)\n\ngreet(\"robot\")\ngreet(\"camera\")" },
      { h: "Parameters and return", b: "**Parameter**: an input you pass to the function\n**return**: the output the function gives back\nWhen it hits return, the function **ends immediately**." },
      { h: "Why use functions?", b: "1) Less repetition 2) Names explain meaning 3) Only one place to fix\nA good function does **one thing**.", tip: "A function without return gives back `None`. print and return are different!" }
    ],
    quiz: [
      { q: "What does it print?", o: ["11", "12", "10", "Error"], ex: "double(5) = 10, and 10 + 1 = **11**." },
      { q: "Which keyword **defines** a function?", ex: "Python uses `def`, unlike C++ or JS." },
      { q: "What does it print?", o: ["A, then None on the next line", "Only A, on a single line", "Only None, on a single line", "An error, because there's no return"], ex: "f() prints A, and with no return, x is **None**." },
      { q: "Complete the Celsius→Fahrenheit function.", ex: "Define → compute → return → call." },
      { q: "Once return is reached, the rest of the function doesn't run.", ex: "return hands back a value and **ends the function**." },
      { q: "Write it: create a function `c_to_f(c)` **from scratch** that converts Celsius to Fahrenheit. The formula is `c × 9 / 5 + 32`.", code: "# write a function starting with def here\n", ex: "After `def name(parameter):` the body is indented, and the result must be **returned** with `return`, not printed, so other code can use it." }
    ],
    mission: "Write a function `distance()` that returns the distance between points (x1, y1) and (x2, y2). (Hint: `** 0.5` is the square root)"
  }
});
