// Job prep 4 · English
LP.en({
  j4: { title: "Testing & Safe Deploys", why: "To own code an AI wrote, you have to be able to say how you checked it and how you undo it when it's wrong" },
  j4l1: {
    title: "pytest, one step further",
    learn: [
      { h: "The shape of one test: arrange, act, assert", b: "A good test has three parts.\n1) **Arrange**: build the input\n2) **Act**: call the function under test **once**\n3) **Assert**: check the result matches what you expect\nThe test's name says **what it checks**.", code: "def is_overheat(temp_c, limit=80.0):\n    return temp_c >= limit\n\ndef test_exactly_at_limit_is_overheat():\n    temp = 80.0                      # arrange\n    result = is_overheat(temp)       # act\n    assert result is True            # assert\n\ntest_exactly_at_limit_is_overheat()\nprint(\"ok\")" },
      { h: "parametrize: the same check with many inputs", b: "Don't copy a test just to change the input. Write the inputs as **a table**.\nOne row each for just below the boundary, the boundary, and just above.\nWhen one fails, pytest shows **which input** failed." },
      { h: "Fixtures and handy options", b: "A **fixture** is setup shared by several tests. A test receives it by **argument name**.\n`tmp_path` is a temporary-folder fixture that pytest provides. It keeps tests away from real files.\n`pytest -x` stop at the first failure · `pytest -k word` only tests whose name contains the word · `pytest -v` verbose", tip: "For the interview question 'how do you test?', say **what you checked** rather than tool names: boundary values, bugs that happened before, behavior on failure." }
    ],
    quiz: [
      { q: "What's the order inside one test?", lines: ["Arrange: build the input", "Act: call the function under test", "Assert: compare the result with what you expect"], ex: "**Arrange → Act → Assert**. With this shape a reader sees at once what's being checked." },
      { q: "When do you use `@pytest.mark.parametrize`?", o: ["To run the same check with many inputs", "To mark slow tests separately", "To set up shared fixtures for tests", "To mark a test you expect to fail"], ex: "Writing inputs and expected values as **a table** makes it easy to cover every boundary." },
      { q: "What is pytest's `tmp_path`?", o: ["A temporary folder given to each test", "A server that receives test results", "The name of the slowest test", "The Python install path"], ex: "It gives a temporary folder so the test **doesn't touch real files**." },
      { q: "How do you stop right at the first failure?", ex: "`-x` = exit first. `-k` selects by name, `-v` is verbose." },
      { q: "It's best for one test to call the function several times and check many things at once.", ex: "One test checks **one thing**. Then a failure tells you right away what's wrong." }
    ],
    mission: "Pick one function in your code and write a parametrize test with inputs just below, at, and just above a boundary."
  },
  j4l2: {
    title: "Testing without hardware",
    learn: [
      { h: "Separate the calculating from the input and output", b: "Code that only runs with a camera, a motor or a network attached is hard to test.\nSplit **the part that calculates** (decisions, conversions) from **the part that touches things** (reading, sending) into different functions.\nThe calculating part can be tested at your desk with nothing but numbers." },
      { h: "Hand it a fake", b: "Instead of the real camera, build **a fake with the same shape** and pass that in.\nIf the function **receives the camera as an argument** instead of creating it (dependency injection), you can swap in the fake.\nA fake returns whatever you want, so you can create 'the sensor reports 95℃' at will." },
      { h: "Create the failure cases on purpose", b: "In the field, problems appear **when things go wrong**. Use fakes to create those moments.\n• A read fails (an exception, an error code)\n• The value is empty\n• The connection drops halfway\n• It takes a long time\nWhat's hard to reproduce on real equipment, a fake produces **the same way every time**.", tip: "If the fake behaves differently from the real thing, tests pass and the field breaks. So there always has to be one last stage of **testing on real equipment**." }
    ],
    quiz: [
      { q: "What's the first step to make hardware-dependent code easy to test?", o: ["Separate the calculating part from the I/O part", "Wrap every hardware call in try/except", "Get one more device just for testing", "Rewrite the hardware code in C"], ex: "**Calculation needs only numbers** to be tested. Keep the part that touches hardware thin." },
      { q: "What is dependency injection?", o: ["A function receives what it uses instead of creating it", "Listing the packages you need in requirements.txt", "Installing libraries automatically at run time", "Changing global variables inside a function"], ex: "Because it comes from outside, a test can **swap in a fake**." },
      { q: "If every test with fakes passes, testing on real equipment isn't needed.", ex: "A fake **can differ** from the real thing. Confirm on real equipment at the end." },
      { q: "When is a fake sensor especially useful?", o: ["To create hard-to-reproduce cases like a dropped link or odd values", "When you need cleaner, more accurate values than the real sensor", "When you want to measure how fast the sensor driver is", "When you want to decide acceptance without a site test"], ex: "Its biggest advantage is producing a rare fault **the same way every time**." },
      { q: "Which line makes this hard to test?", ex: "The function **creates the real camera itself**. If it took the camera as an argument, a test could pass in a fake." }
    ],
    mission: "Pick one function that touches hardware directly and see whether you can pull the 'calculating' part out into a function that takes numbers."
  },
  j4l3: {
    title: "Kinds of tests and CI",
    learn: [
      { h: "Many small ones, a few big ones", b: "• **Unit tests**: one function. Fast, and there are many.\n• **Integration tests**: several parts connected. Example: capture → store.\n• **End-to-end**: the whole thing, including real equipment.\nThe lower in this list, the slower and costlier, so you **keep fewer of them**. This shape is called the test pyramid." },
      { h: "Tests that only robots have", b: "• **HIL** (hardware-in-the-loop): automated tests with a real board or sensor connected\n• **Soak test**: running for days to find problems that **only appear over time**, such as memory leaks, restarts and heat\n• **Factory acceptance test** (FAT) and **site acceptance test** (SAT): checking an agreed list of items together with the customer" },
      { h: "CI: automatically, on every push", b: "**CI** (continuous integration) = a server **runs the tests automatically** every time code is pushed.\nInstead of someone saying 'I ran them', there's **a record**.\nA test that fails only sometimes (flaky) must not be ignored. Either the test is wrong, or it's a real bug that happens now and then.", tip: "'Everything runs automatically on every push, and a failure blocks the deploy' is a stronger sentence than 'there are 1,600 tests'." }
    ],
    quiz: [
      { q: "In the test pyramid, which should there be the most of?", o: ["Unit tests", "End-to-end tests", "Manual tests by hand", "Soak tests"], ex: "Many **fast, cheap** unit tests; slow, costly tests only as many as you need." },
      { q: "Which test finds problems that only appear over time, such as memory leaks?", o: ["A soak test", "A unit test", "An integration test", "A regression test"], ex: "You run for days and watch **restart counts, memory and temperature**." },
      { q: "What does CI do?", o: ["Runs the tests automatically every time code is pushed", "Installs approved code on the robots automatically", "Picks code reviewers automatically", "Fixes failing tests automatically"], ex: "You can say 'it passed' from **the server's record**, not someone's memory." },
      { q: "A test that fails only sometimes can be ignored if it passes on a re-run.", ex: "Either the test is wrong or it's **a real bug that happens now and then**. Both are things to fix." },
      { q: "Which test is done together with the customer after installation on site?", o: ["SAT (site acceptance test)", "FAT (factory acceptance test)", "A soak test (long run)", "A smoke test (basic check)"], ex: "Before shipping it's the **FAT** (factory); after installation on site it's the **SAT** (site)." }
    ],
    mission: "In one of your projects, count roughly how many unit, integration and end-to-end tests there are, and see whether it's pyramid-shaped."
  },
  j4l4: {
    title: "Staged deploys and rollback",
    learn: [
      { h: "Don't change everything at once", b: "Push a new version to every robot at once, and the bug goes to **every robot** too.\n1) **Staging**: first in a test environment that resembles the real one\n2) **Just one** (canary): put it on one real unit and watch\n3) **The rest**: if it's fine, widen step by step" },
      { h: "After deploying, verify, and roll back if it's wrong", b: "A deploy isn't 'copy finished'. It ends at **'confirmed running well'**.\n• **Health check**: after the deploy, automatically confirm the service is alive and doing its job\n• **Rollback**: keep the previous version instead of deleting it, and go back with **one command** if something is wrong\nPrepare the way back **before** you deploy, and try it once.", code: "releases/\n  v1.4.0/\n  v1.4.1/        ← the new version\ncurrent -> releases/v1.4.1      # only the pointer changes\n\n# rollback: point current back at v1.4.0 and restart the service" },
      { h: "Rules to keep in the field", b: "• Don't log into a robot and **edit files by hand**. The change isn't recorded and disappears at the next deploy.\n• You must be able to tell **which version** every robot runs.\n• If power or the connection drops mid-deploy, it must not be left **half changed**.\n• Changes to data formats are hard to undo. Plan them separately.", tip: "A good answer to 'what do you do when a deploy goes wrong?': put it on one unit first, confirm with a health check, roll back to the previous version on failure. Then tell about a time you **actually did it**." }
    ],
    quiz: [
      { q: "What's the order of a safe deploy?", lines: ["Run it in staging first", "Put it on one real unit and watch", "Confirm it's healthy with a health check", "Widen to the rest step by step"], ex: "Start small and widen **after you've confirmed**." },
      { q: "What do you need in place to roll back quickly?", o: ["Keep the previous version instead of deleting it", "Overwrite the previous version with the new one", "Turn logging off", "Skip the tests"], ex: "If the previous version is still there, you only change **where the pointer points**." },
      { q: "A deploy is finished once the new files are copied.", ex: "It's finished when you've **confirmed it works**. That's why the health check is part of the deploy." },
      { q: "What's the biggest reason not to log into a robot and edit files by hand?", o: ["It isn't recorded and disappears at the next deploy", "The robot's warranty ends immediately", "The permissions change and the service can't read it", "It spreads to the other robots automatically"], ex: "**Nobody knows what state** each robot is in any more. Fix it in the repository and deploy it." },
      { q: "What do you call putting a new version on just one real unit first and watching it?", o: ["A canary", "A rollback", "A blue-green deploy", "A snapshot"], ex: "Like the canary in a coal mine, it's the one unit that **warns you first**." }
    ],
    mission: "Pick one thing you operate (a robot, a home server), write the steps to go back when a new version is wrong in three lines, and actually try it once."
  }
});
