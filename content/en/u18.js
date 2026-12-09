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
      { q: "You asked 'fix the camera fps setting bug', but the diff also changes a network config file. Best response?", o: ["Ask why, and have it reverted if unrelated", "Merge it; the network side probably got fixed too", "Throw away the diff and write it all yourself", "Merge as is if the fps test passes"], ex: "Always check changes **outside the scope**. On site, that could cut communications." },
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
      { q: "The AI used `cv2.read_thermal_radiometric()`, a function you've never seen. What first?", o: ["Check the docs or help() to see if it exists", "The name sounds right, so trust it and move on", "Wrap it in try/except to hide any error", "Ask the AI the same question again"], ex: "**Plausible fake APIs** are a classic AI-code mistake." },
      { q: "Which line could explain 'the data is sometimes empty' on site?", ex: "It **silently turns failure into None**. At least log it, and check the caller handles None." },
      { q: "If the AI says 'all tests passed', there's no need to check yourself.", ex: "**Run them yourself** and look. It may have edited the tests to pass." },
      { q: "Which should a review stop first?", o: ["An API key written directly in the code", "A function name slightly off convention", "One leftover debug print line", "An out-of-date comment"], ex: "Secrets pushed to a repo are **hard to take back**. Move them to environment variables or config files." },
      { q: "In the diff of a temperature conversion function, `- 273.15` disappeared. Which mistake do you suspect?", o: ["Unit mix-up (kelvin/celsius)", "Floating-point rounding error", "Integer division mistake", "Boundary mistake (< vs <=)"], ex: "Kelvin and Celsius differ by **273.15**. Unit mix-ups are quiet and dangerous." }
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
      { q: "An overheating alarm triggers at 80 °C. Which set of test inputs is best?", o: ["79.9, 80.0, 80.1", "25.0, 50.0, 100.0", "0, -40, 1000", "Only 80.0"], ex: "Bugs hide **right at the boundary** (`>` vs `>=`)." },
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
      { q: "Which of these is a 'done when' criterion?", o: ["New test passes + 9 Hz confirmed", "Fix empty frames being sent during FFC", "capture.py and its test file", "Keep topic names and message types"], ex: "'Done when' is a condition you **can verify**." },
      { q: "Getting and reading a plan first for big tasks lets you catch misunderstandings before any code is written.", ex: "Fixing at the plan stage is **cheapest**." },
      { q: "Why list 'what must not change' in a request?", o: ["So the AI doesn't break things outside the scope", "So the AI writes shorter and cleaner code", "So the AI writes more tests than usual", "So the AI gives its answer faster"], ex: "Without **constraints**, an AI trying to 'improve' things can break interfaces." },
      { q: "Order the steps for handing a feature to an AI", lines: ["Write the request with goal, constraints and done-when", "Read the plan and correct it", "Have it implement in small steps", "Review the diff and run the tests yourself"], ex: "Request → plan → small implementation → review and test. **You're the engineer; the AI is the hands.**" },
      { q: "The biggest reason knowing the basics (QoS, quantization…) helps when working with AI?", o: ["You can write precise requests and judge the results", "You can write code faster than the AI", "You can memorize the parts the AI doesn't know", "You can cut what you spend on AI tools"], ex: "You need the concepts to **ask, doubt and verify**." }
    ],
    mission: "Pick the next task you'll give an AI and write the request first, filling in all four boxes: goal, constraints, done-when, show-me."
  },
  u18l5: {
    title: "The 80% after building: evals and feedback loops",
    learn: [
      { h: "20% building, 80% everything after", b: "Building an AI feature the first time is about **20%** of the development time. The other **80%** comes after you ship:\n• **Evals**: measuring with numbers whether it works\n• **Feedback loops**: getting the cases it got wrong in the field back into development\n• Finding and fixing edge cases\nWith agents, a prototype takes an hour. So **the difference is made in the 80% that follows**.", tip: "Source: a talk by a former OpenAI Codex engineer, summarized on GeekNews (news.hada.io/topic?id=38169)." },
      { h: "Eval = answer key + metric + repeat", b: "A good eval has three parts:\n1) **Eval set**: typical cases from the field + hard cases (night, steam, reflections…)\n2) **Metric**: what 'better' means, as a number (recall, false alarms, latency in ms)\n3) **Run it the same way every time**: whenever the model or code changes\nInstead of 'it seems better', you should be able to say **'recall on the eval set went from 0.91 → 0.95'**.", code: "# the habit: run the same eval on every change\npython eval.py --set field_cases_v3 --model new.onnx\n# recall 0.95  false_alarms/day 1.2  p95_latency 38ms" },
      { h: "Don't do the work; build the system that does it", b: "What great engineers have in common is **removing friction**: checks done by hand every time, slow test environments, field feedback that never reaches the dev team.\nWorking with agents multiplies this. Cut QA time by 10% and **every agent's work** speeds up with it.\nAsk **'how do I make this happen automatically?'** before 'how do I do this myself?'" }
    ],
    quiz: [
      { q: "In the talk, where does 80% of AI development time go?", o: ["Evals, feedback loops and edge cases after shipping", "Building the first prototype and the demo", "Choosing the model and refining prompts", "Requirement meetings and writing design docs"], ex: "Prototypes come fast. **The real work comes after.**" },
      { q: "The best way to show a new detection model is 'better'?", o: ["Field eval recall 0.91 → 0.95, false alarms unchanged", "It now finds the person it missed in the demo video", "The training loss dropped from 0.30 to 0.12", "It's a newer model with twice the parameters"], ex: "The same **eval set**, a fixed **metric**, **numbers** you can compare." },
      { q: "An eval set should contain only easy cases.", ex: "You need **hard cases** (night, steam, reflections) to see the weak spots." },
      { q: "Put the field feedback loop in order", lines: ["Collect the cases it got wrong in the field", "Add them to the eval set", "Fix the model or the code", "Rerun the same eval and compare"], ex: "Wrong cases have to **come back into the eval set**, or the same mistake repeats." },
      { q: "Which is closest to 'agent-first thinking'?", o: ["Turn a log check you do by hand into an automatic script", "Do everything yourself so the agent can't make mistakes", "Hand work to the agent and skip checking the result", "Run many agents at once to finish faster"], ex: "Build **the system that does the work** and both people and agents get faster." }
    ],
    mission: "Write down one check you repeat by hand every week at work. What would it take (a script, an eval set, an alert) to make it automatic?"
  },
  u18l6: {
    title: "Showing what you can do",
    learn: [
      { h: "Depth over count", b: "Making 10 projects is easy now, so **the count doesn't set you apart**.\nInstead, dig **deep into one problem** that has real users:\n• What data and which metric did you judge it by?\n• What did you try, and why did you pick that (and not the alternatives)?\n• Which edge cases did you find?\nInterviewers ask **'why did you build it that way?'** more than 'did you use multi-agent?'" },
      { h: "Resume lines: XYZ", b: "**Accomplished X, as measured by Y, by doing Z.**\n😕 Was responsible for robot data validation\n🙂 **Caught bad logs before deployment** (X) by automating data-schema validation, cutting weekly manual checks from **N hours → 0** (Y), by **designing the validation script and CI step myself** (Z)\nAlways separate the team's result from **what you did**. That tells the interviewer where to dig.", tip: "Can't remember the numbers? Start logging them now. Test distance (km), robot count, hours, false alarms: all numbers." },
      { h: "Three things that stand out in interviews", b: "1) **Context first**: the interviewer isn't your teammate. Go problem → alternatives → why you chose → what you learned.\n2) **Explain simply**: don't list jargon; explain it like you would to a child (the Feynman way). Be ready for deep questions on every skill on your resume.\n3) **Teach the interviewer one thing**: something you only know from the field (e.g. why steelworks thermal cameras get fooled by steam).\nIn coding tests, **confidence solving common problems within an hour**, plus system design, matters more and more than memorizing hard ones." }
    ],
    quiz: [
      { q: "In an XYZ resume line, what is Y?", o: ["The metric (number) the result was measured by", "What you did yourself (the method)", "What you achieved (what got better)", "The list of tools and languages you used"], ex: "**X** result, **Y** metric, **Z** what you did." },
      { q: "The best resume line?", o: ["Cut thermal false alarms from 12 to 2 a day by filtering frames during FFC", "Responsible for thermal camera software and field troubleshooting", "Developed a range of camera features with Python, ROS 2 and OpenCV", "Helped speed up the team's development by using AI coding tools"], ex: "It has the result + a number + **what you did**." },
      { q: "Now that AI makes prototypes fast, posting lots of similar demo projects is the strongest portfolio.", ex: "Count is easy to fake. **Depth on one problem** and the reasons behind your decisions make the difference." },
      { q: "Order for explaining a project in an interview", lines: ["What the problem was (context)", "The alternatives you considered", "Which one you picked and why", "The result and what you learned"], ex: "Jump straight into details (cache, queue size…) and the interviewer **loses the context**." },
      { q: "Why do coding basics still matter when agents write the code?", o: ["You must judge an approach to evaluate and direct agents", "People still have to retype the code agents write", "Agents only write Python and can't write C++", "Agents are banned in every interview"], ex: "That's this whole world's point. **To judge, you have to know.**" }
    ],
    mission: "Pick one line from your resume (or your Germany application) and rewrite it as XYZ. If there's no number, go find that number this week."
  }
});
