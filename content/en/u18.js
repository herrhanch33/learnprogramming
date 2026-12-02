// World 18 · English
LP.en({
  u18: { title: "Steering AI-Written Code", why: "Read, question and test the code your AI coding agents write, so you can stand behind it" },
  u18l1: {
    title: "Reading a diff",
    learn: [
      { h: "A diff = what changed", b: "When an AI finishes a task, what you check is **the change (the diff)**, not the whole result.\nLines starting with `-` were removed; `+` lines were added. `@@ -12,6 +12,8 @@` marks the location: 'around line 12'." },
      { h: "Four questions for every review", b: "1) **Did it do what I asked?** (and only that?)\n2) Did files **unrelated to the request** change?\n3) Among removed lines (`-`), was anything **needed**? (checks, logging, error handling)\n4) **How can I verify** this change? (tests, running it)", tip: "Start with `git diff --stat` to see which files changed and by how many lines. The scope is visible at a glance." },
      { h: "Take it in small pieces", b: "Nobody can properly read a diff that changes 1,000 lines at once.\nGive the AI **small units** of work and have it commit after each; both review and rollback get easier.", code: "git diff --stat          # changed lines per file\ngit diff src/capture.py  # just one file\ngit log --oneline -5     # recent commits" }
    ],
    quiz: [
      { q: "In a diff, lines starting with `-` are…", o: ["removed lines", "added lines", "comments", "lines with errors"], ex: "`-` removed, `+` added." },
      { q: "You asked 'fix the camera fps setting bug', but the diff also changes a network config file. Best response?", o: ["Ask why, and have it reverted if unrelated", "Leave it; the AI knows best", "Throw everything away and restart", "Test fps only and merge"], ex: "Always check changes **outside the scope**. On site, that could cut communications." },
      { q: "In a review, looking only at added lines (+) is enough.", ex: "Removed lines (-) may have held **error handling or safety checks**." },
      { q: "Summarize changed lines per file: `git diff ___`", ex: "See the scope first, then read file by file." },
      { q: "When handing an AI a big feature, what's easiest to review?", o: ["Small steps, with a commit after each", "Do it all at once and look at the end", "Skip the diff", "Turn off tests"], ex: "Small means **readable and revertible**." }
    ],
    mission: "Pick a recent AI-made commit in your homelab repo, look at `git show --stat` and the diff, and answer the four questions above."
  },
  u18l2: {
    title: "Common mistakes in AI code",
    learn: [
      { h: "Plausible but nonexistent", b: "AI sometimes invents **plausible** function names, options and parameters (hallucination).\nWhen you see an unfamiliar function or flag, check the official docs, `help()` or `--help` to confirm **it really exists**." },
      { h: "Silently swallowed errors", b: "Code that catches an error and **does nothing** hides problems. On site it becomes 'why is the data empty?'", code: "try:\n    frame = cam.read()\nexcept Exception:\n    pass          # 😱 nobody ever learns it failed\n\ntry:\n    frame = cam.read()\nexcept TimeoutError as e:\n    log.warning(\"camera timeout: %s\", e)\n    raise" },
      { h: "Other regulars", b: "• **Hard-coded paths, IPs and passwords** (`/home/me/...`, API keys)\n• Off-by-one errors (`range(1, n)`, `<` vs `<=`)\n• **Editing the tests** to make them pass\n• Unit mix-ups (kelvin/celsius, mm/m, degrees/radians)\n• 'Big cleanup' changes larger than the request", tip: "Verify 'all tests pass!' by **running them yourself**. The claim and the result can differ." }
    ],
    quiz: [
      { q: "The AI used `cv2.read_thermal_radiometric()`, a function you've never seen. What first?", o: ["Check the docs or help() to see if it really exists", "It sounds right; trust it", "Rename it", "Add a comment"], ex: "**Plausible fake APIs** are a classic AI-code mistake." },
      { q: "Which line could explain 'the data is sometimes empty' on site?", ex: "It **silently turns failure into None**. At least log it, and check the caller handles None." },
      { q: "If the AI says 'all tests passed', there's no need to check yourself.", ex: "**Run them yourself** and look. It may have edited the tests to pass." },
      { q: "Which should a review stop first?", o: ["An API key written directly in the code", "A slightly long variable name", "A typo in a comment", "Two blank lines"], ex: "Secrets pushed to a repo are **hard to take back**. Move them to environment variables or config files." },
      { q: "In the diff of a temperature conversion function, `- 273.15` disappeared. Which mistake do you suspect?", o: ["Unit mix-up (kelvin/celsius)", "QoS mismatch", "Deadlock", "Data leakage"], ex: "Kelvin and Celsius differ by **273.15**. Unit mix-ups are quiet and dangerous." }
    ],
    mission: "Search your AI-written code for `except Exception` and `except: pass` and find any places that hide errors."
  },
  u18l3: {
    title: "Verifying with tests",
    learn: [
      { h: "Tests = a checklist that runs itself", b: "Instead of 'seems to work', let **code check code**. In Python the standard is `pytest`." },
      { h: "Good tests poke at the edges", b: "One normal value isn't enough. Try **edges and odd inputs**:\n• 0, negatives, huge values\n• empty lists, None\n• just before/after a boundary (for an 80 °C threshold: 79.9, 80.0, 80.1)", tip: "Ask the AI to 'write edge-case tests for this function', then break the code on purpose to check those tests **can actually fail**." },
      { h: "When fixing a bug, test first", b: "1) Write **a test that reproduces the bug** → watch it fail\n2) Fix the code → the test passes\n3) Keep the test → if the bug returns, it's caught right away\nGive the AI the same order, and 'I fixed it' comes **with evidence**." }
    ],
    quiz: [
      { q: "An overheating alarm triggers at 80 °C. Which set of test inputs is best?", o: ["79.9, 80.0, 80.1", "Only 25.0", "Only 1000.0", "Any single number"], ex: "Bugs hide **right at the boundary** (`>` vs `>=`)." },
      { q: "Order the steps for fixing a bug", lines: ["Write a test that reproduces the bug", "Watch the test fail", "Fix the code", "Watch the test pass"], ex: "Seeing it fail first proves the test **really catches the bug**." },
      { q: "A test that has never failed hasn't proven it can catch bugs.", ex: "Break the code on purpose and see **whether it fails**; then you can trust it." },
      { q: "In pytest, the keyword that checks a condition is ___.", ex: "If `assert condition` is false, the test fails." },
      { q: "Which command runs all the tests in the current folder?", ex: "`pytest -x` stops at the first failure; `-k name` picks tests by name." }
    ],
    mission: "Pick one function from your own project (the German app, homelab scripts…), write 3 edge-case tests by hand and run them with pytest."
  },
  u18l4: {
    title: "Writing good requests",
    learn: [
      { h: "Four boxes in a request", b: "AI needs **context**, just like a human coworker.\n1) **Goal**: what, and why\n2) **Constraints**: what must not change (APIs, files, performance, hardware)\n3) **Done when**: what counts as finished (tests pass, stays at 9 Hz…)\n4) **Show me**: what to run to prove it" },
      { h: "Bad request vs good request", code: "😕 fix the camera code\n\n🙂 capture.py publishes empty frames during FFC,\n   and downstream treats 0 °C as an alarm.\n   Goal: don't publish frames during FFC.\n   Constraints: keep topic name and message type, keep 9 Hz.\n   Done when: a test simulating FFC frames is added and passes,\n              and you show the hz result from a rosbag replay.", b: "A good request even sets the **review criteria** in advance." },
      { h: "Plan first, code later", b: "For big tasks, say **'show me a plan first'** instead of 'just fix it'. Reading the plan tells you, without a single line of code, whether the AI understood the problem.\nIf it got it wrong, correct it right there. Much cheaper than finding out after reading a 1,000-line diff.", tip: "Writing requests with the concepts from this app (QoS, quantization, boundary values…) makes the AI's answers precise too. That's exactly why the basics matter." }
    ],
    quiz: [
      { q: "Which of these is a 'done when' criterion?", o: ["New test passes + 9 Hz confirmed", "Fix the camera code", "The capture.py file", "Work hard"], ex: "'Done when' is a condition you **can verify**." },
      { q: "Getting and reading a plan first for big tasks lets you catch misunderstandings before any code is written.", ex: "Fixing at the plan stage is **cheapest**." },
      { q: "Why list 'what must not change' in a request?", o: ["So the AI doesn't break things with out-of-scope changes", "To make it look longer", "It makes the AI faster", "No reason"], ex: "Without **constraints**, an AI trying to 'improve' things can break interfaces." },
      { q: "Order the steps for handing a feature to an AI", lines: ["Write the request with goal, constraints and done-when", "Read the plan and correct it", "Have it implement in small steps", "Review the diff and run the tests yourself"], ex: "Request → plan → small implementation → review and test. **You're the engineer; the AI is the hands.**" },
      { q: "The biggest reason knowing the basics (QoS, quantization…) helps when working with AI?", o: ["You can write precise requests and judge whether results are right", "You no longer need AI", "You type faster", "It doesn't help"], ex: "You need the concepts to **ask, doubt and verify**." }
    ],
    mission: "Pick the next task you'll give an AI and write the request first, filling in all four boxes: goal, constraints, done-when, show-me."
  }
});
