// Math & Thinking 3 · English
LP.en({
  m3: { title: "Logic & Problem Solving", why: "Read conditions precisely, avoid being fooled, debug with hypotheses, and sanity-check with estimates" },
  m3l1: {
    title: "Propositions and logic",
    learn: [
      { h: "True or false: propositions", b: "A **proposition** is a statement that is either true or false.\n`battery < 20` is a proposition; 'please check the battery' is not.\nEverything that goes inside an `if` in code is a proposition.\n**AND**: true only when both are true · **OR**: true when at least one is true · **NOT**: flips it" },
      { h: "De Morgan's laws: pushing the NOT inside", b: "not (A and B) = (not A) **or** (not B)\nnot (A or B) = (not A) **and** (not B)\nThe opposite of 'the door is closed and the speed is 0' is 'the door is open **or** the speed is not 0'. People often miss the and turning into or.", code: "door_closed, stopped = True, False\nprint(not (door_closed and stopped))        # True\nprint((not door_closed) or (not stopped))   # True (same meaning)" },
      { h: "'If A then B' and the contrapositive", b: "'If A then B' is false **only when A is true and B is false**.\nThe **contrapositive** 'if not B then not A' **always means the same** as the original.\nThe **converse** 'if B then A' is **a different statement**!\n'If it rains, the ground gets wet' → contrapositive: 'if the ground isn't wet, it didn't rain' (true). Converse: 'if the ground is wet, it rained' (someone may have hosed it down).", tip: "For a complicated condition, write out every case in a **truth table**. Two variables take 4 rows, three take 8." }
    ],
    quiz: [
      { q: "Which means the same as `not (a or b)`?", ex: "**De Morgan**: push the not inside and or becomes and." },
      { q: "What is the contrapositive of 'if it overheats, the motor is turned off'?", o: ["If the motor was not turned off, it did not overheat", "If the motor was turned off, it overheated", "If it does not overheat, the motor is not turned off", "Turning the motor off causes overheating"], ex: "The contrapositive **swaps the two parts and negates both**. 'If the motor was turned off, it overheated' is the converse, a different statement." },
      { q: "If 'if A then B' is true, then 'if B then A' is always true too.", ex: "The **converse** has to be checked separately. Only the **contrapositive** is always equivalent." },
      { q: "How many rows does the truth table of a condition with 3 variables have?", ex: "2 × 2 × 2 = **8** rows." },
      { q: "To start, the robot needs 'the door closed (A) and the emergency stop released (B)'. When can it NOT start?", o: ["A is false or B is false", "A is false and B is false", "A is true and B is true", "A is true or B is true"], ex: "not (A and B) = (not A) **or** (not B). Failing either one is enough to block it." }
    ],
    mission: "Find an if statement in your company's code that mixes three or more `and`/`or`, and write out every case in a truth table."
  },
  m3l2: {
    title: "Necessary, sufficient, and common traps",
    learn: [
      { h: "Necessary vs sufficient", b: "**Necessary**: it can't happen without it. 'Power is on' is necessary for the robot to move (but being on doesn't guarantee it moves).\n**Sufficient**: it's enough on its own. 'The emergency stop was pressed' is sufficient for the robot to stop (it can also stop for other reasons)." },
      { h: "Correlation is not causation", b: "Two things moving together doesn't make one the cause of the other. There are four possibilities:\n• A causes B\n• B causes A\n• **a third cause** drives both\n• coincidence\n'Days with more logs have more failures' → the logs didn't cause the failures; the failures produced more logs." },
      { h: "Traps people fall into", b: "• **Survivorship bias**: judging only from what's left (there are no logs from robots that failed and disappeared)\n• **Confirmation bias**: looking only for evidence that fits your idea\n• **Small samples**: trying three times and concluding 'it works'\n• **Order mistaken for cause**: it broke after the update, so the update must be the cause", tip: "Decide first: 'what would I have to see to admit I'm wrong?' That blocks confirmation bias." }
    ],
    quiz: [
      { q: "'The network is connected' is what for 'remote access works'?", o: ["Necessary but not sufficient", "Sufficient but not necessary", "Necessary and sufficient", "Unrelated"], ex: "Without a connection, access fails (necessary). But even with one, a firewall or authentication can block it (not sufficient)." },
      { q: "In summer, ice cream sales and swimming accidents rise together. The most plausible explanation?", o: ["Hot weather, a third cause, raises both", "Eating ice cream makes people swim worse", "News of accidents boosts ice cream sales", "They just happened to rise in the same year"], ex: "A **third cause (a confounder)** moves both." },
      { q: "You analyzed only the logs of robots that came back from the field working and concluded 'this part never fails'. Which trap is this?", o: ["Survivorship bias", "Confirmation bias", "Small sample", "De Morgan's law"], ex: "Data from the robots that failed is **missing**. The answer may be in what you can't see." },
      { q: "A failure right after a firmware update proves the update was the cause.", ex: "Timing is only a **clue**. You have to check whether rolling back makes the failure go away." },
      { q: "The best habit for reducing confirmation bias?", o: ["Write down what you'd see if your hypothesis were wrong", "Collect more logs that fit your hypothesis", "Follow the most experienced person's hypothesis", "Decide the answer, then run a test that shows it"], ex: "Setting the **disproof condition** first makes it hard to fool yourself." }
    ],
    mission: "Think of something you recently concluded 'failed because of X'. Write down a possible third cause, or the possibility that it runs the other way."
  },
  m3l3: {
    title: "Hypotheses and scientific debugging",
    learn: [
      { h: "A hypothesis, not a guess", b: "A **hypothesis** is a guess written so that it **can turn out wrong**.\n😕 'The network seems off'\n🙂 'Video drops when the LTE signal falls below -110 dBm'\nA good hypothesis comes with a **prediction**: 'then it shouldn't drop where the signal is good.'" },
      { h: "Change one thing at a time", b: "Change two things at once and you can't tell which one worked.\n1) **Reproduce** the problem\n2) Change **one thing**\n3) Write down the result\n4) Put it back and check again\nIf you can't reproduce a problem, you can't say you fixed it." },
      { h: "Halving (bisect)", b: "'It worked yesterday and not today' → take everything that changed in between and **cut it in half**.\nEven with 64 commits you find the culprit in 6 tries (2⁶ = 64). `git bisect` automates this.\nData flow works the same way: in camera → driver → topic → inference → alarm, check the **middle** first.", code: "git bisect start\ngit bisect bad            # broken now\ngit bisect good v1.4.0    # it worked here\n# git checks out the middle commit → test → repeat good / bad", tip: "Keep a debugging log: hypothesis, what you did, result. It stops you going in circles, and it becomes your report." }
    ],
    quiz: [
      { q: "Which is the best hypothesis?", o: ["Inference time doubles above 70℃ board temperature", "Inference seems slower since the last update", "There's probably a problem with the board hardware", "It sometimes behaves strangely in certain situations"], ex: "The **condition and the outcome are stated as numbers**, so a test can prove it wrong." },
      { q: "You changed two settings at once and the problem disappeared. What's wrong with that?", o: ["You can't tell which change worked", "Nothing is wrong", "You should have changed three", "The problem is gone, so the cause doesn't matter"], ex: "You have to revert one to learn the **real cause**. Otherwise the same problem comes back." },
      { q: "A bug appeared somewhere within 1,024 commits. Halving each time, what's the most tests you need to find it?", ex: "2¹⁰ = 1,024 → **10** tests." },
      { q: "Put scientific debugging in order.", lines: ["Reproduce the problem", "Form a hypothesis that could be wrong", "Change one thing and test", "Record the result and revise the hypothesis"], ex: "Reproduce → hypothesis → test → record. Even a wrong hypothesis **narrows the search**." },
      { q: "If you can't reproduce a bug, you can't confirm that you fixed it either.", ex: "That's why finding a way to reproduce it is the **first step of debugging**." }
    ],
    mission: "Write a current (or recent) problem as a hypothesis in the form 'when X, Y happens', and also write what you'd see if it were wrong."
  },
  m3l4: {
    title: "Breaking problems down and estimating",
    learn: [
      { h: "Turn a big problem into small questions", b: "'The robot can't find people' isn't one problem:\nIs video arriving? → Is the brightness OK? → Is the model input size right? → What's the threshold? → Is the result delivered?\nEach question must be **checkable with yes or no**.\nThe pieces should **not overlap** and together should **cover everything** (MECE)." },
      { h: "Estimation: get a feel before calculating", b: "Aim for the right **order of magnitude**, not the exact answer.\nSending 640×480 color video at 30 fps uncompressed?\n640 × 480 × 3 ≈ 0.9 MB, × 30 ≈ **28 MB/s ≈ 220 Mbps**.\nImpossible over LTE upload (tens of Mbps) → compression is a must. Three lines of math set the design direction." },
      { h: "Check with units and common sense", b: "• **Check units**: m/s × s = m. If the units don't match, the formula is wrong. mm vs m, degrees vs radians and ms vs s are the usual suspects.\n• **Try extremes**: does it still make sense with 0 or a huge value?\n• **Check the magnitude**: if the robot's speed comes out as 300 m/s, the math is wrong.", tip: "Check numbers from an AI the same way. Units and magnitude alone catch many wrong answers." }
    ],
    quiz: [
      { q: "Which breaks down 'the video keeps dropping' best?", o: ["Check each stage: camera → encoding → network → display", "Reinstall everything from camera to server", "Keep changing the most suspicious network settings", "Replace the plan and hardware all at once"], ex: "Splitting by **stage of the data flow** narrows down where it drops." },
      { q: "About how many MB is one 1920×1080 grayscale frame (1 channel, 1 byte per pixel)? (whole number)", ex: "1920 × 1080 ≈ 2.07 million bytes ≈ **2** MB." },
      { q: "A robot drives at 0.5 m/s for 20 seconds. How far does it go?", o: ["10 m", "40 m", "0.025 m", "10 m/s"], ex: "m/s × s = **m**. 0.5 × 20 = 10 m. The units tell you the shape of the answer." },
      { q: "Your calculation says the battery lasts 3,000 hours. What do you do first?", o: ["Check units and magnitude (mAh vs Ah)", "Put it in the report just as it is", "Switch to a smaller, cheaper battery", "Redo the sum to three decimal places"], ex: "A number that defies common sense is usually a **unit mistake**." },
      { q: "The point of an estimate is not the exact value but getting the magnitude right to set direction.", ex: "Just knowing whether it's 220 Mbps or 22 Mbps **changes the design**." }
    ],
    mission: "Estimate how much data (video, logs) one robot produces per day, and work out how much disk a month needs."
  }
});
