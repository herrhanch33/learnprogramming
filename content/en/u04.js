// World 4 · English
LP.en({
  u4: { title: "Developer Tools", why: "The terminal, Git and package management you use every day at work" },
  u4l1: {
    title: "Getting comfortable with the terminal",
    learn: [
      { h: "Terminal = control the computer with text", b: "Instead of a mouse, you type **commands**.\nRobot PCs often have no screen, so you connect remotely (ssh) and do everything in a terminal." },
      { h: "Five basic commands", b: "`pwd` where am I? (print working directory)\n`ls` what's here? (`ls -la` shows hidden files, in detail)\n`cd folder` move into a folder (`cd ..` goes up)\n`mkdir name` make a folder\n`cat file` show a file's contents" },
      { h: "Handy things to know", b: "**Tab**: autocomplete (the best typo prevention!)\n**↑**: previous command\n**Ctrl+C**: stop the running program\n`clear`: clean the screen\n`man ls` or `ls --help`: show usage", tip: "`rm` deletes immediately, with no trash bin. Be especially careful with `rm -rf`!" }
    ],
    quiz: [
      { q: "Which command shows your current location (folder path)?", ex: "**p**rint **w**orking **d**irectory." },
      { q: "Which command moves up one folder?", ex: "`..` means **the parent folder**." },
      { q: "Which keys stop a running program (e.g. a ROS node)?", ex: "In a terminal, **Ctrl+C** sends 'interrupt'. (It's not copy!)" },
      { q: "Which command lists files in detail, including hidden ones?", ex: "`-l` detailed, `-a` includes hidden files (starting with .)." },
      { q: "Files deleted with `rm` in the terminal can be restored from the trash.", ex: "`rm` **deletes immediately**. Be careful!" }
    ],
    mission: "Open a terminal and run `pwd` → `ls -la` → `mkdir test_ws` → `cd test_ws` → `pwd` in that order."
  },
  u4l2: {
    title: "File paths",
    learn: [
      { h: "A path = a file's address", b: "In Linux everything is a tree starting from **`/` (root)**.\n`/home/me/ros2_ws/src/camera/main.py`", tip: "Windows uses `\\`; Linux and Mac use `/`." },
      { h: "Absolute vs relative paths", b: "**Absolute**: the full address from `/`. Same place from anywhere.\n**Relative**: based on where you are now. `src/main.py`\n`.` current folder, `..` parent folder, `~` your home folder" },
      { h: "Errors caused by paths", b: "Most `FileNotFoundError`s happen because you ran the program **from a different place**, so the relative path points somewhere else.\nYou'll meet this when code loads model or calibration files.", code: "# the result can depend on where you run it\nopen(\"config/camera.yaml\")\n\n# how to check\nimport os\nprint(os.getcwd())   # where am I now" }
    ],
    quiz: [
      { q: "Which is an **absolute path**?", ex: "**Starting with `/`** makes it absolute." },
      { q: "What does `~` mean?", o: ["Your home folder", "The root folder", "The current folder", "The trash"], ex: "`~` = `/home/your-username`." },
      { q: "From `/home/me/ws/src`, where does `cd ../..` take you?", ex: "src → ws → me. Two levels up." },
      { q: "The same code works from one folder but gives `FileNotFoundError` from another. The most likely cause?", o: ["Relative paths depend on where you run it", "Each folder uses a different Python version", "The file's permissions are read-only", "There's a space in the file name"], ex: "Relative paths are based on **the current working directory**." },
      { q: "`.` means the current folder and `..` means the parent folder.", ex: "`./run.sh` means 'run run.sh in the current folder'." }
    ],
    mission: "Find where your work code opens files (`open(`, `imread(`, `.yaml`) and check whether the paths are absolute or relative."
  },
  u4l3: {
    title: "Git: a time machine for code",
    learn: [
      { h: "Git = save points", b: "Like save points in a game, you save the state of your code as a **commit**.\nYou can view or go back to an earlier state any time." },
      { h: "The basic flow", b: "1) Edit files\n2) `git add file` choose what to save (staging)\n3) `git commit -m \"message\"` save!\n4) `git push` upload to a remote like GitHub\n`git pull` fetch what others uploaded\n`git status` see the current state (used most!)" },
      { h: "Branch = a parallel world", b: "Build a new feature on a **branch**, then get it reviewed in a **Pull Request (PR)** and merge it into main.\n`git checkout -b fix-camera` creates a new branch and switches to it", tip: "Keep commit messages short, saying what and why: `Change camera FPS setting 30→60`." }
    ],
    quiz: [
      { q: "In what order do you upload edited code to GitHub?", lines: ["git add main.py", "git commit -m \"Fix FPS\"", "git push"], ex: "**add → commit → push**." },
      { q: "Which git command shows what has changed right now? (git ___)", ex: "`git status`: you can't use it too often." },
      { q: "Which command fetches the latest code others pushed?", ex: "pull = fetch it down, push = send it up." },
      { q: "The main reason to use a branch?", o: ["To work separately without touching main", "To shrink the total size of the repository", "To upload commits to the server faster", "To be able to commit without the internet"], ex: "Experiment on a branch, then merge via PR after it's checked." },
      { q: "`git commit` alone automatically uploads to GitHub too.", ex: "A commit saves **only on your computer**. Use `git push` to upload." }
    ],
    mission: "Read the 10 latest commits in your work repo with `git log --oneline -10`. You'll see what the team is working on."
  },
  u4l4: {
    title: "Packages and virtual environments",
    learn: [
      { h: "Packages = toolboxes others built", b: "You don't have to build everything. Bring it in with `import`.\n**numpy** (number crunching), **opencv-python** (images), **torch** (AI) and more.", code: "pip install numpy\n\n# in your code\nimport numpy as np" },
      { h: "Virtual environment = a room per project", b: "Each project needs different versions. A **virtual environment (venv)** is a separate room of packages for each project." },
      { h: "requirements.txt", b: "A file listing the packages you need, so someone else (or a robot PC) can build **the same environment**.\nCreate it with `pip freeze > requirements.txt`.", tip: "ROS 2 often uses the system Python. When mixing it with a virtual environment, check your team's rules." }
    ],
    quiz: [
      { q: "Which command installs a package?", o: ["`pip install name`", "`import name`", "`git install name`", "`cd name`"], ex: "Install **with pip in the terminal**; use it **with import in code**." },
      { q: "What does `as np` mean in `import numpy as np`?", o: ["Call numpy by the short name np", "Install the np package instead of numpy", "Pick the np version of numpy", "Import only the np function from numpy"], ex: "It's an alias. Everyone writes `np`, `cv2`, `plt` and so on." },
      { q: "Why use a virtual environment (venv)?", o: ["To keep packages and versions separate per project", "To make the same code run a bit faster", "To install the GPU drivers automatically", "To be able to use pip without the internet"], ex: "Project A needs numpy 1.x, project B 2.x… no conflicts!" },
      { q: "Which command installs everything in requirements.txt at once? (pip install -r ___)", ex: "`-r` means 'read from a file'." },
      { q: "A `ModuleNotFoundError` can happen because the virtual environment isn't activated.", ex: "The package was installed inside the venv, so running outside it can't find it." }
    ],
    mission: "Run `pip list` to see installed packages and check your numpy and opencv versions."
  }
});
