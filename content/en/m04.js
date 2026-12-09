// Math & Thinking 4 · English
LP.en({
  m4: { title: "Reading Papers", why: "Know how a paper is built, read it in three passes, question the numbers, and put it to work" },
  m4l1: {
    title: "How a paper is built",
    learn: [
      { h: "Papers follow a fixed frame", b: "**Abstract** (summary) → **Introduction** (problem and contributions) → **Related Work** (what others did) → **Method** (how) → **Experiments** (evidence) → **Conclusion** (wrap-up and limits).\nOnce you know the frame, you can pick out the parts you need without reading start to finish." },
      { h: "What is where", b: "• 'What's new in this paper?' → the Abstract, and the **contributions** list at the end of the Introduction\n• 'How did they do it?' → start with the figures in Method (Figure 1, 2)\n• 'Does it really work?' → the tables in Experiments\n• 'What doesn't work?' → Limitations, and the last paragraph of the Conclusion" },
      { h: "Kinds of papers", b: "• **Conference papers**: robotics and AI revolve around conferences (ICRA, IROS, CVPR, NeurIPS).\n• **Journals**: longer, with slower review.\n• **arXiv preprints**: posted before review. Fast, but possibly less vetted.\n• **Surveys**: a paper that maps a whole field. **Start a new field with a survey.**", tip: "One line in a master's application about 'which papers I read and what I tried with them' shows the interest is real." }
    ],
    quiz: [
      { q: "Where can you find out fastest 'what's new' in a paper?", o: ["The Abstract and the contributions in the Introduction", "The first paragraph of the Related Work section", "The first results table in the Experiments section", "The future work paragraph at the end"], ex: "That's where the authors **summarize their own contributions**." },
      { q: "Put the usual paper sections in order.", ex: "Summary → problem → method → evidence → wrap-up." },
      { q: "To get up to speed on a field that's new to you, what do you read first?", o: ["A survey paper", "The newest arXiv paper", "The longest paper", "The paper with the most equations"], ex: "A survey is a **map** of the field. It shows the main methods and how they developed, all in one place." },
      { q: "Every paper on arXiv has passed peer review.", ex: "arXiv is a repository for papers **before review**. Read them all the more critically." },
      { q: "Which are leading robotics conferences?", ex: "ACL and EMNLP are natural language processing, SIGGRAPH is graphics, and CHI is human-computer interaction." }
    ],
    mission: "Search arXiv for a keyword from your work (e.g. thermal inspection robot), pick one paper, and read only its Abstract and contributions."
  },
  m4l2: {
    title: "The three-pass method",
    learn: [
      { h: "Pass 1: a 5–10 minute skim", b: "Title → Abstract → Introduction → **section headings** → figure and table captions → Conclusion. Skip the math and the body text.\nAfterwards you should be able to answer: what's the problem? What's the key idea? **Is it worth reading further?**\nFor most papers it's fine to stop here." },
      { h: "Pass 2: about an hour, grasp the content", b: "Read the body while studying the figures and tables closely. Skip proofs and detailed derivations.\nMark terms you don't know and references worth reading.\nAfterwards you should be able to **explain the main point to someone else, with the evidence**." },
      { h: "Pass 3: rebuild it", b: "Only for papers you really need. Ask 'how would I have done this as the author?', question each assumption, and if possible **run the code and reproduce it**.\nHidden assumptions and weak spots show up at this stage.", tip: "This is the three-pass approach from S. Keshav's 'How to Read a Paper'. It's two pages long, so it's good English reading practice too." }
    ],
    quiz: [
      { q: "What do you NOT read in pass 1 (the skim)?", o: ["Derivations and proofs", "The title and Abstract", "Section headings", "The Conclusion"], ex: "Pass 1 looks only at the **skeleton**. Details come after you've decided it's worth it." },
      { q: "The most important decision after pass 1?", o: ["Whether to read this paper further", "Whether to read every reference", "Whether to email the authors", "Whether to memorize the equations"], ex: "There are many papers and little time. **Filtering** is the purpose of pass 1." },
      { q: "Put the three passes in order.", lines: ["Skim the title, Abstract, headings and Conclusion", "Read the body with the figures and tables (skip proofs)", "Question the assumptions and reproduce it yourself"], ex: "Skim → grasp → rebuild. Each pass costs more time than the last." },
      { q: "A sign that pass 2 went well?", o: ["You can explain the main point to someone, with evidence", "You can derive every equation in the paper by hand", "You found and read every paper it references", "You downloaded the code and ran the experiments"], ex: "**If you can explain it**, you understood it." },
      { q: "Every paper should be read through pass 3.", ex: "Pass 3 is only for **papers you will use directly in your work**. Pass 1 is enough for most." }
    ],
    mission: "Set a 10-minute timer and do pass 1 on the paper you found last lesson. Write three lines: problem / key idea / read further?"
  },
  m4l3: {
    title: "Reading experiments and tables",
    learn: [
      { h: "Is the comparison fair?", b: "A **baseline** is an existing method used as the reference for comparison.\nDon't take the bold numbers for 'our method' at face value. Check:\n• Same dataset?\n• Same input size and amount of training?\n• Was the baseline tuned properly too?\n• Did they compare against recent methods?" },
      { h: "Ablation: remove one piece at a time", b: "An **ablation study** removes the parts of a method one at a time and measures the performance. It shows which part really made the difference.\nIt's the same principle as 'change one thing at a time'.\nWithout an ablation, the authors haven't shown **why it works** either." },
      { h: "Questions for doubting the numbers", b: "• Is the gap bigger than the **margin of error**? (A 0.2-point gap from a single run?)\n• Only means and no **variance**?\n• Only the best-looking figures (**cherry-picking**)? Any failure cases?\n• **Which hardware** was the speed measured on? (30 fps on a desktop GPU ≠ 30 fps on an edge board)\n• Does the paper's data resemble your environment (night, steam, thermal)?", tip: "A paper's performance is its performance 'on that dataset'. To know how it does at your site, measure it on your own eval set." }
    ],
    quiz: [
      { q: "What is an ablation study for?", o: ["Checking how much each part of a method contributes", "Checking that the method works across datasets", "Checking results hold when hyperparameters change", "Comparing the method side by side with others"], ex: "It **removes parts one at a time** to show what mattered." },
      { q: "The table shows our method at 71.2% and the baseline at 71.0%. Each was run once. The most fitting reading?", o: ["The gap could be chance, so you can't say it's better", "0.2 points higher still means ours is better", "The baseline was most likely implemented wrongly", "Both are above 70%, so both are good enough"], ex: "Just changing the random seed can move it that much. You need **the mean and variance over several runs**." },
      { q: "A paper claims '30 FPS real-time'. What must you check before putting it on an edge board?", o: ["Which hardware and input size it was measured on", "How many datasets the accuracy was measured on", "Whether the code is published", "Which conference published the paper"], ex: "Speed can differ by tens of times depending on **hardware and input size**." },
      { q: "If a paper shows only successful result figures, you should consider that failure cases were left out.", ex: "Good papers show **failure cases and limitations** too." },
      { q: "What is a baseline?", o: ["An existing method used as the reference for comparison", "The best-performing method published so far", "The standard dataset every paper uses", "The fixed random seed used to repeat experiments"], ex: "To say a new method is better, you need to say **better than what, and by how much**." }
    ],
    mission: "Pick one results table from a paper you read and answer three questions: same conditions? variance shown? which hardware?"
  },
  m4l4: {
    title: "Find, summarize, use",
    learn: [
      { h: "Finding papers", b: "• **Google Scholar**: search plus **citation counts**. Click 'Cited by' to follow the **later work** that cites a paper.\n• **arXiv**: the latest preprints. Categories: cs.RO (robotics), cs.CV (vision), cs.LG (machine learning).\n• **Hugging Face Papers**: trending papers with their linked code and models. (The older Papers with Code site closed in 2025.)\n• A good paper's **Related Work** section is the best map." },
      { h: "A four-line summary: problem, method, result, limits", b: "Leave four lines for every paper you read.\n1) **Problem**: what were they trying to solve\n2) **Method**: the key idea in one sentence\n3) **Result**: how much, on which data\n4) **Limits**: what doesn't work, and what stands in the way of using it in your work\nWrite it so you and your teammates can read it in 30 seconds three months from now." },
      { h: "Turn reading into work", b: "• If there's code, **run it**, then feed it one of your own images.\n• Measure it on your own eval set. How far is it from the paper's number?\n• Share it with the team in 5 minutes.\nIf you had an AI summarize a paper, **check it against the original**. Numbers, dataset names and limitations are what AI gets wrong most often.", tip: "Once you have about 10 paper notes, you have the material for the 'research interests' paragraph of a master's application." }
    ],
    quiz: [
      { q: "The fastest way to find related work published AFTER a given paper?", o: ["Google Scholar's Cited by", "The reference list at the end of the paper", "The author's homepage publication list", "The same conference's next proceedings"], ex: "References are work from **before** the paper. Later work is found in **the papers that cite it**." },
      { q: "What is arXiv's category for robotics?", ex: "cs.**RO** = Robotics. cs.CV is vision, cs.LG is machine learning, cs.CL is natural language processing." },
      { q: "Put the four-line summary in order.", lines: ["Problem: what they tried to solve", "Method: the key idea", "Result: how much, on which data", "Limits: what doesn't work and what blocks using it"], ex: "Problem → method → result → limits. Writing down the **limits** keeps you from being fooled later." },
      { q: "In an AI-written summary of a paper, what must you check against the original?", o: ["Numbers, dataset names, limitations", "The title and the authors' names", "The venue and the year", "The summary's sentence length and tone"], ex: "An AI can make up plausible **numbers and names**. Anything you base a decision on should be checked in the original." },
      { q: "You can assume the performance reported in a paper will carry over to your own field data.", ex: "Different data means different performance. Measure it on **your own eval set**." }
    ],
    mission: "Summarize one paper you read in four lines (problem / method / result / limits) and keep it in your notes."
  },
  m4l5: {
    title: "Your first six papers, in order",
    learn: [
      { h: "Easy ones first: systems papers", b: "To begin, choose papers with little math that explain **why it was built this way**.\n0) Keshav, **How to Read a Paper** (2007). The method itself. The three passes in the earlier lesson come from here\n1) Quigley et al., **ROS: an open-source Robot Operating System** (2009). The short paper that introduced ROS. Look for: **the five design goals** and their reasons\n2) Macenski et al., **Robot Operating System 2: Design, architecture, and uses in the wild** (Science Robotics, 2022). Look for: **why ROS 1 wasn't enough** (security, real time, unreliable networks, fleets of robots)\nSearch for the title and you'll find a public PDF." },
      { h: "Three that touch your work", b: "3) Redmon et al., **You Only Look Once: Unified, Real-Time Object Detection** (CVPR 2016). The first YOLO paper. Look for: the two figures and the **speed versus accuracy** table\n4) Welch & Bishop, **An Introduction to the Kalman Filter** (UNC technical report TR 95-041). Look for: the picture of the two steps, **predict → correct**. You can skip the equations the first time\n5) Zhang, **A Flexible New Technique for Camera Calibration** (IEEE TPAMI, 2000). Calibrating a camera from a few photos of a checkerboard. It's the basis of the OpenCV calibration functions\nEach connects to lessons in this app: AI vision, the intuition of the Kalman filter, camera calibration." },
      { h: "One a week, first pass only", b: "This pace is enough.\n• **One paper** a week, at first **only the first pass (a 5–10 minute skim)**\n• Then a **four-line summary**: problem, method, result, limits\n• Look up **only three** unknown words. If you chase all of them, it never ends\n• Take only the one you liked to the second pass (about an hour)\nSix weeks makes six papers.", tip: "Not following the equations is normal. Researchers skip them on a first read too. If you can answer 'what was this paper trying to solve', you've read it." }
    ],
    quiz: [
      { q: "Which is a suitable first paper for someone new to reading papers?", o: ["A paper with little math that explains its design choices", "The most recent paper, published this month", "The famous theory paper with the most citations", "A long survey that covers my whole field"], ex: "A text that gives the **reasons** for a design can be followed with little background." },
      { q: "Which question do you hold on to while reading the ROS 2 paper?", o: ["Why wasn't ROS 1 enough", "How many authors are there", "How many references are there", "Which font is used"], ex: "Security, real time, unreliable networks, fleets of robots. **What it set out to fix** is the backbone of the paper." },
      { q: "Which paper proposed calibrating a camera from photos of a checkerboard?", o: ["Zhang, A Flexible New Technique for Camera Calibration (2000)", "Redmon et al., You Only Look Once: Unified, Real-Time Object Detection (2016)", "Quigley et al., ROS: an open-source Robot Operating System (2009)", "Keshav, How to Read a Paper (2007)"], ex: "OpenCV's camera calibration is based on this method." },
      { q: "If you don't understand every equation in a paper, you haven't read it.", ex: "The goal of the first pass is **what was solved and how it turned out**. Come back for the equations when you need them." },
      { q: "What's the order of a week with one paper?", lines: ["Skim it in a 5–10 minute first pass", "Write a four-line summary", "Look up three unknown words", "If you liked it, go on to the second pass"], ex: "**Skim → summary → three words → (if you want) depth.** Finishing small is what keeps you going." }
    ],
    mission: "Find the ROS (2009) paper, skim it for 10 minutes as a first pass, and write down the design goals you remember."
  }
});
