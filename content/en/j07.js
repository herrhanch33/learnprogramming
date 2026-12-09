// Job prep 7 · English
LP.en({
  j7: { title: "Explaining Your Work", why: "Support and field roles involve as much explaining as fixing. Explaining isn't a talent, it's a skill with a frame" },
  j7l1: {
    title: "Explaining a fault in plain words",
    learn: [
      { h: "The four things a listener wants to know", b: "A customer wants these four things more than a technical account, **in this order**.\n1) **What happened** (what stopped, and what was affected)\n2) **How is it now** (is it running)\n3) **Why** (only as far as you know)\n4) **What happens next** (who, when)\nStart with the conclusion. The story of how you found it can wait until someone asks." },
      { h: "Unpack the technical words", b: "One word the listener doesn't know blocks the whole explanation.\n• \"The watchdog restarted the service\" → \"The robot noticed that the program had frozen and restarted it by itself\"\n• \"12% packet loss\" → \"about one in eight messages was lost\"\n• \"The uplink was saturated\" → \"the robot tried to send more video than the connection can carry\"\nPut numbers in **the listener's units**: how many minutes it was down, how many times it happened.", tip: "A way to practise: explain the same fault to a colleague, then to someone in your family. If your family understands, the customer will." },
      { h: "Separate what you know from what you don't", b: "If you don't know the cause yet, **say so, and say when you will know**. A guess presented as fact costs trust later.\n• \"What we know so far is ...\"\n• \"We haven't confirmed the cause yet. We'll have the log analysis by tomorrow noon.\"\n• \"To prevent this, we will ...\"\nAnd **don't blame people**. Not 'the operator pressed the wrong button' but 'that button could be pressed without a confirmation. We will add one'." }
    ],
    quiz: [
      { q: "In what order do you explain a fault to a customer?", lines: ["What happened and what was affected", "How it is now", "Why (as far as you know)", "What happens next"], ex: "**What happened → now → why → next**. It starts with what the customer wants most." },
      { q: "Which is the best explanation for a customer?", o: ["The robot noticed its program had frozen and restarted it by itself. It was back to normal after 2 minutes.", "The watchdog sent SIGKILL to the unresponsive systemd unit and Restart=always brought it back up.", "It was a software problem that stopped it briefly, but it's fine now. We'll look into the details.", "It looks like a memory leak in the camera process, which will be patched in the next release."], ex: "It has **plain words + the impact (2 minutes) + the current state**. An answer that's too short sounds like hiding something." },
      { q: "What's the best thing to say when you don't know the cause yet?", o: ["We haven't confirmed the cause yet. We'll analyse the logs and tell you by tomorrow morning.", "It's probably a network problem on site. It may be worth asking your carrier.", "From the logs it doesn't look like our software. Please check the other side.", "The restart fixed it, so this won't happen again."], ex: "**What you don't know + when you will know.** Never present a guess as a fact." },
      { q: "The more technical terms you use, the more the customer trusts you.", ex: "An explanation that isn't understood doesn't build trust. **Plain and exact** is the real skill." },
      { q: "Which explanation doesn't blame a person?", o: ["That button could be pressed without a confirmation. We will add a confirmation step.", "We found the operator pressed a different button from the one in the training.", "Next time it would help if the operators read the manual once more first.", "We'll check the logs for which operator pressed it and let you know separately."], ex: "Talk about **the design that made the mistake possible**, not the person, and say what you will change." }
    ],
    mission: "Write one recent fault in four English sentences: what happened, current state, cause, next step. Then read it out loud."
  },
  j7l2: {
    title: "Writing a service report",
    learn: [
      { h: "The six boxes of a report", b: "After field work you leave a record. Fixed boxes make it easy to write and to read.\n1) **Summary**: what happened, cause, current state (two lines)\n2) **Symptom**: when, and what was seen\n3) **Findings**: measurements, logs\n4) **Action**: what was changed, which part\n5) **Result**: the state now, and how you checked it\n6) **Open items**: who, by when" },
      { h: "Separate fact from guess, and use numbers", b: "• \"The network was very slow\" → \"Uplink was 0.8 Mbit/s at 14:20 (normal: about 6)\"\n• \"It works now\" → \"Video was stable during a 30-minute test\"\n• Mark a guess as a guess: \"Probable cause: ...\", \"Not confirmed: ...\"\nWrite **time, value, unit**. A photo and a few log lines make it better.\nName who did it: \"I replaced the cable\" reads more easily than \"The cable was replaced\"." },
      { h: "A short example", b: "About this much is enough. It doesn't have to be long.", tip: "A report is for **the next person who meets the same fault**. Write it so that they find the cause in 10 minutes. That person is often you, six months from now." }
    ],
    quiz: [
      { q: "What goes at the top of a report?", o: ["A summary: what happened, cause, current state", "Every time and command, in the order you did them", "Who went on site and the tools they used", "Customer details and device serial numbers"], ex: "A busy reader reads **only the top two lines**. Put the conclusion there." },
      { q: "Which sentence is better?", ex: "It has **time, value, unit and the normal value**. The reader sees at once how bad it was." },
      { q: "Even if you aren't sure of the cause, it's best to write it in the report as if you were.", ex: "Mark it as a guess, as in \"Probable cause\", so the next person isn't sent down the wrong path." },
      { q: "Put the boxes of the report in order.", lines: ["Summary", "Symptom: when and what was seen", "Findings: measurements and logs", "Action: what was changed", "Result: the state now", "Open items: who, by when"], ex: "**Summary → symptom → findings → action → result → open items**." },
      { q: "What must the 'open items' box contain?", o: ["Who, and by when", "An apology", "A company introduction", "The weather"], ex: "A task with no owner and no date doesn't get done." }
    ],
    mission: "Pick one job from last month and write the six-box report in English. Leave out customer names and equipment numbers, and put the numbers in."
  },
  j7l3: {
    title: "Training a user",
    learn: [
      { h: "Tell, show, let them do", b: "People remember what they **do themselves**. There are three steps.\n1) **Tell**: what and why, in one sentence\n2) **Show**: you do it once, slowly\n3) **Let them do it**: the user does it, you watch\n**One thing** at a time. If you try to show every feature, nothing stays." },
      { h: "Safety first, then check", b: "The first topic is **safety**: where the emergency stop is, where not to stand when the robot moves, and three things never to do.\nIf you ask \"Do you understand?\", everyone says \"yes\". Have them **do it** instead.\n• \"Could you show me how you would restart it?\"\n• \"What would you do if this light turns red?\"", tip: "When the user gets it wrong, that tells you your explanation fell short. Don't correct them. Show it once more." },
      { h: "Leave a one-page summary", b: "A week later, half of a training is forgotten. Leave **one page**.\n• The three most common situations and what to do (with photos)\n• What never to do\n• Who to contact when there's a problem\nAnd record it: who was trained, when, and in what. It becomes part of the handover documents." }
    ],
    quiz: [
      { q: "What's the order of a training?", lines: ["Tell them what and why", "Show it slowly yourself", "The user does it", "Leave a one-page summary"], ex: "**Tell → show → let them do → leave a summary**." },
      { q: "What's the best way to check that the user understood?", o: ["Say: could you restart it once yourself?", "Check: did my explanation make sense?", "Explain the key part again, more slowly", "Tell them to call any time with questions"], ex: "A 'yes' isn't a check. **Doing it** is the check." },
      { q: "What do you cover first in a training?", o: ["Safety: where the emergency stop is and what never to do", "The everyday main screen and the start and stop buttons", "The most common errors and what to do about them", "A tour of everything the robot can do"], ex: "Other things may be forgotten, **safety** may not. At the very start, and once more at the end." },
      { q: "A good training shows as many features as possible in one go.", ex: "**One thing at a time.** Start with what's used every day and leave the rest to the one-page summary." },
      { q: "What belongs on the one-page summary?", o: ["The three most common situations, what to do, who to call", "A table of every error code and its meaning", "A diagram of the robot and its part names", "Every value you can change on each settings screen"], ex: "In a hurry on site, it has to be found **within 10 seconds**." }
    ],
    mission: "Write a task you know well (for example restarting the robot) as five steps, and teach it to someone with tell, show, let them do."
  },
  j7l4: {
    title: "A one-minute project story",
    learn: [
      { h: "STAR: four parts", b: "\"Tell me about a project\" has a frame.\n• **S**ituation: one sentence\n• **T**ask: what you had to solve\n• **A**ction: what you did, **the longest part**, concrete\n• **R**esult: a number, and one thing you learned\nOne minute of English is about 130 to 150 words. Write it and count, and you get a feel for the length." },
      { h: "Say \"I\", and be honest about AI", b: "Even in a team story, **what you did is \"I\"**. The interviewer hires you, not the team.\nIf an AI wrote most of the code, say so, and be concrete about **your part**.\n\"An AI agent wrote most of the code. I defined the requirements, reviewed every diff, wrote the test plan and ran the tests on the device.\"\nWhen asked about something you don't know: \"I haven't used that yet. The closest thing I've done is ..., and this is how I would learn it.\"", tip: "Not knowing something is normal. Interviewers aren't looking for someone who knows everything. They watch **how you deal with what you don't know**." },
      { h: "An example story", b: "Read it and see where the four parts are." }
    ],
    quiz: [
      { q: "What's the order of STAR?", lines: ["Situation", "Task", "Action: what I did", "Result"], ex: "**Situation → task → action → result**." },
      { q: "Which of the four parts should be the longest?", o: ["Action: what I did", "Situation", "Task", "All four the same"], ex: "A long situation is the most common mistake. What the interviewer wants to hear is **what you did**." },
      { q: "What do you do when asked about a technology you haven't used?", o: ["Say you haven't, then give your closest experience and how you'd learn it", "Answer confidently as if you'd used it, based on a tutorial", "Move on to a different technology you're better at", "Just say briefly that you'd pick it up quickly on the job"], ex: "Honesty + closest experience + how you learn. Those three make a good answer." },
      { q: "A team project is best told with \"we\" from start to finish.", ex: "\"We\" for the background, **\"I\" for what you did**. Otherwise your part is invisible." },
      { q: "If an AI wrote most of the code, how do you talk about it in an interview?", o: ["Say so, and be concrete about my part: requirements, review, testing", "Leave AI out and talk only about the project's results and numbers", "Say I wrote it all, since I reviewed and fixed what the AI wrote", "Modestly say the AI did nearly everything and move to the next question"], ex: "Hiding it comes out at the next question. Stating **your part exactly** is the skill." }
    ],
    mission: "Write one of your projects as STAR in at most 130 English words, then say it out loud against a timer. Leave out customer names."
  }
});
