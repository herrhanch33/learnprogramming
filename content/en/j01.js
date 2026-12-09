// Job prep 1 · English
LP.en({
  j1: { title: "Shell & Remote Access", why: "Filter logs fast, read scripts, reach a faraway robot safely, and keep it alive when nobody is watching" },
  j1l1: {
    title: "Pipes, grep and redirects",
    learn: [
      { h: "The pipe | : chaining small commands", b: "`|` hands the **output** of one command to the next one as **input**.\nIt's the fastest way to cut tens of thousands of log lines down to the ones you need.\nBelow: 'camera service log → only lines with error → the last 20'." },
      { h: "Five grep options, and counting", b: "`-i` ignore case · `-v` lines **without** the word · `-n` line numbers · `-r` everything in a folder · `-c` just the count\n`wc -l` counts lines.\n`sort | uniq -c | sort -nr` shows **how many times each line appears**, most frequent first.", code: "grep -c \"timeout\" app.log          # number of lines with timeout\ngrep \"ERROR\" app.log | sort | uniq -c | sort -nr | head -5" },
      { h: "Redirects: sending output to a file", b: "`>` **overwrites**, `>>` **appends to the end**.\nOutput has two channels: normal output (1, stdout) and error output (2, stderr).\n`2>` sends only errors; `2>&1` sends errors to **the same place** as normal output.", code: "./test.sh > result.txt 2>&1    # results and errors in one file\n./test.sh >> history.txt       # append after what's there", tip: "Overwriting a log file with `>` and destroying the evidence is a common field mistake. When unsure, use `>>`." }
    ],
    quiz: [
      { q: "What does `cat app.log | grep ERROR | wc -l` print?", o: ["The number of lines containing ERROR", "The number of letters in the word ERROR", "The total number of lines in app.log", "The number of lines without ERROR"], ex: "grep keeps only the lines with ERROR, and `wc -l` counts **those lines**." },
      { q: "How do you search for timeout ignoring upper and lower case?", ex: "`-i` = ignore case. It also matches Timeout and TIMEOUT." },
      { q: "`>` appends to the end of the file's existing content.", ex: "`>` **overwrites**. Appending is `>>`." },
      { q: "What is the number of the error output (stderr)?", ex: "0 = input (stdin), 1 = normal output (stdout), **2** = error output (stderr). Hence `2>`." },
      { q: "What does `grep ERROR app.log | sort | uniq -c | sort -nr | head -5` show?", o: ["The 5 most frequent error lines, with counts", "The 5 most recent error lines", "The first 5 lines that aren't errors", "5 error lines in alphabetical order"], ex: "`uniq -c` counts identical lines and `sort -nr` orders them **most frequent first**. You see at a glance which error is the most common." }
    ],
    mission: "Pick one log on a robot or your home server and find the 3 most common errors with `grep -i error | sort | uniq -c | sort -nr | head`."
  },
  j1l2: {
    title: "Reading shell scripts",
    learn: [
      { h: "A script = commands written in a file", b: "The first line `#!/usr/bin/env bash` (the shebang) means 'run this file with bash'.\nA variable is `name=value`, with **no spaces around the =**. When you use it, wrap it in quotes: `\"$name\"`.\n`chmod +x file` makes it executable." },
      { h: "Exit codes: 0 means success", b: "Every command leaves a number when it ends. **0 = success, anything else = failure**.\n`$?` holds the exit code of the previous command.\n`A && B` runs B **if A succeeded**; `A || B` runs B **if A failed**." },
      { h: "A safe first line: set -euo pipefail", b: "`set -e` **stop** when a command fails\n`set -u` using an undefined variable is an **error**\n`set -o pipefail` a failure in the middle of a pipe counts as failure\nWithout these, a script runs past the failed line **all the way to the end**.", tip: "In `rm -rf \"$DIR/\"`, an empty DIR means it tries to delete `/`. `set -u` and the quotes prevent that accident. It's the first line to check when you review a script an AI wrote." }
    ],
    quiz: [
      { q: "A command's exit code is 0. That means…", o: ["Success", "Failure", "Still running", "Permission denied"], ex: "**0 = success**. Any other value is a failure, and the number often says why." },
      { q: "Which line of this script causes an error?", ex: "An assignment needs **no spaces around the =**: `HOST=10.0.0.21`. With spaces, bash looks for a command named `HOST`." },
      { q: "How do you run the second command only if the first succeeded?", ex: "`&&` = and (if it succeeded). `;` runs the next command regardless." },
      { q: "With `set -e`, a script keeps going to the end even when a command fails.", ex: "The opposite. `set -e` **stops** at the failed line." },
      { q: "Which makes the script stop with an error when an undefined variable is used?", ex: "`set -u` (unset). `set -x` prints each command as it runs, which is for **debugging**." }
    ],
    mission: "Open one shell script at work or at home. Check for the shebang and `set -e`, and find a variable that's missing its quotes."
  },
  j1l3: {
    title: "SSH: keys, config and tunnels",
    learn: [
      { h: "SSH keys: a pair of keys instead of a password", b: "`ssh-keygen -t ed25519` creates two keys.\n• The **private key**: stays on your PC. Never shared.\n• The **public key** (`.pub`): goes into `~/.ssh/authorized_keys` on the remote machine.\n`ssh-copy-id user@host` puts the public key there for you.", tip: "Rather than one **shared password** on many robots, it's safer to give each person a key and turn password login off. When someone leaves, you remove only their public key." },
      { h: "Keep it short with ~/.ssh/config", b: "Write the connection details down once and `ssh robot1` is all you type.\n`ProxyJump` makes the connection go **through a middle server**.\nCopy files with `scp`; to resume after a drop, use `rsync -av --partial`.", code: "Host robot1\n  HostName 10.0.0.21\n  User robot\n  ProxyJump gateway\n\n# usage\nssh robot1\nscp capture.log robot1:/tmp/" },
      { h: "Tunnels: carrying a port inside SSH", b: "`ssh -L 8080:localhost:80 robot1`\n= whatever arrives at **port 8080 on your PC** is sent to **port 80 on the robot**. You can open the robot's web page in your browser at `localhost:8080`.\nA robot behind NAT (private LTE, for example) can't be reached from outside first. Use a reverse tunnel (`-R`) or a VPN, where **the robot opens the connection outward**." }
    ],
    quiz: [
      { q: "What goes into `authorized_keys` on the remote machine?", o: ["The public key", "The private key", "The password", "The IP address"], ex: "Only the **public key**. The private key never leaves your PC." },
      { q: "It's fine to share your private key with teammates.", ex: "Whoever holds your private key can **log in as you**. Each person uses their own key." },
      { q: "How do you connect port 8080 on your PC to port 80 on the robot?", ex: "`-L` = local forward. `-R` goes the other way (a port on the remote side comes to you)." },
      { q: "A robot is behind NAT, so you can't connect to it directly from outside. What fits best?", o: ["A reverse tunnel or VPN where the robot connects outward", "Open port 22 on the router and forward it to the robot", "Get the robot a fixed public IP and connect directly", "Move the robot's ssh port from 22 to 2222"], ex: "NAT only accepts connections going **from inside to outside**. So the robot has to open the connection first." },
      { q: "In ssh config, which option makes the connection go through a middle server?", ex: "`ProxyJump gateway` = go in through gateway. On the command line: `ssh -J gateway robot1`." }
    ],
    mission: "Add one machine you often connect to as a `Host` in `~/.ssh/config` and check that the short name works."
  },
  j1l4: {
    title: "Robots that stay up alone",
    learn: [
      { h: "Dead and stuck are different", b: "When a program **crashes**, `Restart=on-failure` brings it back.\nBut if it's alive and **hung**, doing nothing, systemd can't tell.\nA **watchdog**: the program sends an 'I'm alive' signal regularly, and if none arrives within `WatchdogSec`, systemd kills it and starts it again." },
      { h: "Stopping a restart storm", b: "A service that dies right at startup because of a bad setting would restart forever, burning logs and CPU.\nBy default systemd **gives up** restarting after **5 failed starts within 10 seconds**.\nSpace restarts out with `RestartSec=3`, and check the restart count in `systemctl status`.", tip: "'I restarted it and it runs now' is not the end of the report. **Why it died** and **how many times** is the report." },
      { h: "Checking from outside: heartbeats", b: "Nobody is watching a robot in the field. The robot sends a **regular signal (heartbeat)**, and the server raises an alarm **when no signal arrives for a set time**.\nAn alert that fires on errors can't send anything when the whole robot is off. You have to detect **silence**.\nRun periodic checks (free disk space, time sync) with a systemd timer or cron." }
    ],
    quiz: [
      { q: "A process is alive but hung and does no work. What catches that?", o: ["A watchdog (WatchdogSec)", "Restart=on-failure alone", "chmod +x", "ssh-keygen"], ex: "A hung program hasn't 'failed', so Restart doesn't see it. You need a watchdog that notices **the signal stopping**." },
      { q: "With only `Restart=on-failure`, a hung program gets restarted too.", ex: "It hasn't died, so to systemd it looks **healthy**. You need a watchdog." },
      { q: "When does heartbeat monitoring raise an alarm?", o: ["When no signal arrives for a set time", "When signals arrive more often than usual", "Only when the robot sends an error message", "Once a day at a fixed time"], ex: "A robot that's off can't send an error either. **Silence** is the signal." },
      { q: "How do you make systemd restart the service if no 'alive' signal arrives within 30 seconds?", ex: "`RestartSec` is the **wait between restarts**." },
      { q: "A service keeps dying right at startup. What does systemd do by default?", o: ["It stops restarting after several quick failures", "It keeps restarting until it succeeds, even without Restart=", "It reboots the whole machine after three failures", "It disables the failing service"], ex: "The default is **5 times within 10 seconds**. After that it leaves the service in the failed state for a person to look at." }
    ],
    mission: "Pick one service you run and write three lines: who notices, and how, when it crashes / when it hangs / when the whole machine goes off."
  },
  j1l5: {
    title: "Remote debugging: finding a dead service",
    learn: [
      { h: "Look first, fix later", b: "'The robot isn't sending video.' If you log in and **restart first, the clues disappear**.\n1) `systemctl status name`: current state, since when, how many restarts, the last few log lines\n2) `journalctl -u name -n 50`: the log **right before it died**\nRead from the last error at the bottom and work upward." },
      { h: "Four usual suspects", b: "When the service log is unclear, look at the machine.\n• **Disk**: `df -h`. When it's full, neither logs nor files can be written\n• **Memory**: `free -h`, and whether the kernel killed a process (out of memory)\n• **Ports and processes**: `ss -tlnp`. Who is listening on which port\n• **Time**: `timedatectl`. A wrong clock makes certificate checks fail and scrambles log order" },
      { h: "After the fix: verify and write it down", b: "Once it's fixed, **watch for a while**: `journalctl -u name -f` shows new log lines live.\nThen write four lines.\n1) Symptom: what didn't work\n2) Cause: what was behind it\n3) Action: what you changed\n4) Check: how you verified it, and what you did so it doesn't return", tip: "Those four lines are your **service report** as they stand, and your **story** for an interview. Write them the day you fix it and you can still tell it three months later." }
    ],
    quiz: [
      { q: "A service on a faraway robot has died. What's the order?", lines: ["Connect over ssh", "Check state and restart count with systemctl status", "Read the log right before it died with journalctl", "Fix the cause and restart the service", "Watch the log for a while to confirm"], ex: "**Look → read → fix → confirm**. Restarting first destroys the clues." },
      { q: "Why is it a bad idea to restart the moment you log in?", o: ["The state and clues from the moment it died can be lost", "A restart resets the configuration files", "ssh drops during the restart and you can't get back in", "You may only restart with the customer's permission"], ex: "'I restarted it and it runs' means **the cause is still unknown**. The same fault comes back." },
      { q: "How do you see the free space on the disk?", ex: "`df -h` = disk free. `-h` prints human-readable units (GB)." },
      { q: "The last log line is `No space left on device`. What does it mean?", o: ["The disk is full", "Memory is short", "The network is down", "The CPU overheated"], ex: "The **disk** is full. Old logs or recordings are often the culprit." },
      { q: "How do you follow a service's new log lines live?", ex: "`-f` = follow. `-n 50` is the last 50 lines, `-k` the kernel log, `-b` this boot." }
    ],
    mission: "Write down one fault you fixed recently in four lines: symptom / cause / action / check."
  }
});
