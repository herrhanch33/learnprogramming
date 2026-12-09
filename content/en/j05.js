// Job prep 5 · English
LP.en({
  j5: { title: "Python Scripts by Hand", why: "Almost every field script is made of these five things: files, exceptions, logs, calling other commands, and a skeleton" },
  j5l1: {
    title: "Reading and writing files",
    learn: [
      { h: "with open: what you open always gets closed", b: "A file is **opened, used, closed**. Open it with `with` and it's **closed automatically** when the block ends, even if an error happens inside.\n`for line in f` reads **one line at a time**, so even a big log file needs little memory.", code: "from pathlib import Path\n\np = Path(\"robot.log\")\np.write_text(\"boot ok\\ntemp=41\\ntemp=95 WARN\\n\")\n\nwith open(p) as f:          # closed automatically after the block\n    for line in f:          # one line at a time\n        if \"WARN\" in line:\n            print(line.strip())" },
      { h: "Modes: r, w, a", b: "• `\"r\"` read (the default). A missing file raises `FileNotFoundError`\n• `\"w\"` write. It **erases what was there** and starts fresh\n• `\"a\"` append. It writes at the end (right for logs)\nEach line you read ends with a newline `\\n`. Remove it with `line.strip()`.\nIf characters come out garbled, name the encoding: `open(p, encoding=\"utf-8\")`.", tip: "The moment you open with `\"w\"`, the file is emptied. When you read code that edits a config file, check the mode first." },
      { h: "pathlib and JSON", b: "`Path` is the tool for paths. Join with `/`, test with `.exists()`, search with `.glob(\"*.log\")`.\nConfig files are often **JSON**. `json.load(f)` turns the text in a file into a **dict or list**. The reverse is `json.dump(data, f)`.", code: "import json\nfrom pathlib import Path\n\ncfg = Path(\"config.json\")\ncfg.write_text('{\"robot\": \"r1\", \"limit_c\": 80}')\n\nwith open(cfg) as f:\n    data = json.load(f)      # text → dict\nprint(data[\"limit_c\"] + 5)" }
    ],
    quiz: [
      { q: "What happens when you open an existing file with `open(path, \"w\")`?", o: ["Its content is erased and written fresh", "New text is added after the old content", "FileExistsError, because it already exists", "You can both read and write it"], ex: "`\"w\"` **overwrites**. To add at the end, use `\"a\"`." },
      { q: "How do you add one line at the end of a log file?", ex: "`\"a\"` = append. What was there stays, and you write at the end." },
      { q: "What does this print?", ex: "`strip()` removes the newline, and `split(\"=\")` gives `[\"temp\", \"95 WARN\"]`. Slot 1 is `95 WARN`." },
      { q: "If an error happens inside a `with open(...) as f:` block, the file is still closed.", ex: "True. That's why `with` is safer than calling `f.close()` yourself." },
      { q: "What does `json.load(f)` return?", o: ["A Python dict or list", "The JSON text as a string", "The open file object itself", "A list of (key, value) tuples"], ex: "A JSON `{}` becomes a dict and `[]` becomes a list, so you can use `data[\"limit_c\"]` right away." },
      { q: "Write it: take a log file path and return how many lines contain `ERROR`. Read it line by line with `with open`. (The checker creates `test.log` and `empty.log` for you.)", code: "def count_errors(path):\n    n = 0\n    # read it line by line with: with open(...) as f:\n    return n\n", ex: "The file closes by itself when you leave `with`. `for line in f` reads one line at a time, so even big logs use little memory." }
    ],
    mission: "Write it without AI: a 10-line script that reads a log file line by line and prints how many lines contain `ERROR`."
  },
  j5l2: {
    title: "Handling exceptions",
    learn: [
      { h: "try / except: catch only what you know", b: "Put the line that can fail in `try`, and say in `except` **which exception** you handle and how.\nNaming the exception matters. `except ValueError:` catches only 'could not turn this into a number', and other bugs stay visible.", code: "def read_temp(text):\n    try:\n        return float(text)\n    except ValueError:\n        return None          # not a number → None\n\nprint(read_temp(\"41.5\"))\nprint(read_temp(\"n/a\"))" },
      { h: "raise and finally", b: "`raise` means **you raise the exception yourself**. A bad input is reported at once instead of slipping through.\n`finally` **always** runs, on success or failure. Put cleanup there: closing, switching off.\nWith `except ValueError as e`, the message is in `e`." },
      { h: "Don't swallow errors", b: "`except: pass` **hides every error**. The real cause is gone, and much later something breaks on an unrelated line.\nOnce you catch, do one of three things:\n1) **Handle** it (retry, default value)\n2) **Log** it and raise it again (`raise`)\n3) If you can't deal with it, **don't catch it**\nFor a robot the default is 'unknown error → stop safely'.", tip: "A frame for the interview question 'what do you do when a sensor read fails?': retry a fixed number of times → log it → if it still fails, go to a safe state." }
    ],
    quiz: [
      { q: "Which exception does `int(\"abc\")` raise?", ex: "The type (a string) is fine, but the **value** can't become a number, so it's a `ValueError`." },
      { q: "What does this print?", o: ["no key, then done", "only done", "only no key", "Nothing, it ends with an error"], ex: "The key is missing, so `KeyError` → `no key`. `finally` always runs, so `done` is printed too." },
      { q: "`except: pass` is a good, safe way to handle errors.", ex: "It only **hides** the error. The clue you need to find the cause disappears." },
      { q: "How do you raise an exception for a bad input?", ex: "In Python it's `raise`. (`throw` is the word in C++, Java and JavaScript.)" },
      { q: "What happens with this code when the file is missing?", o: ["NameError on the last line: no rows", "except catches it and it prints 0", "You see FileNotFoundError", "It warns and carries on with an empty list"], ex: "The real cause (`FileNotFoundError`) was swallowed by `pass`, and **a different error appears on a different line**. That's how swallowing moves you away from the cause." },
      { q: "Write it: convert the text to a float and return it, but if it isn't a number, catch **only `ValueError`** and return `None`.", ex: "A bare `except:` also swallows other bugs, like typos. Make a habit of catching **only** the exception you expect, by name." }
    ],
    mission: "Find an `except:` or `except Exception:` in your code or in AI-written code and write down what it does inside: handle, log, or swallow."
  },
  j5l3: {
    title: "logging: graduating from print",
    learn: [
      { h: "Records with levels", b: "`print` can't be switched on and off, and it doesn't say when it happened. `logging` has **levels**.\n`DEBUG` < `INFO` < `WARNING` < `ERROR` < `CRITICAL`\nOnly the configured level **and above** is shown. INFO for normal running, DEBUG when you hunt a problem.\nGive each module a name with `logging.getLogger(\"name\")` and you can see where a record came from.", code: "import logging, sys\n\nlogging.basicConfig(stream=sys.stdout, level=logging.INFO, force=True,\n                    format=\"%(levelname)s %(name)s: %(message)s\")\nlog = logging.getLogger(\"camera\")\n\nlog.debug(\"frame 12 ok\")        # below INFO, so not shown\nlog.info(\"camera started\")\nlog.warning(\"temp %s C\", 95)" },
      { h: "Logging an exception", b: "Inside `except`, `log.exception(\"what failed\")` records the message together with the **whole traceback**.\nLater you can tell from the log alone which line failed and why." },
      { h: "Logs in the field", b: "• What a systemd service prints goes to the **journal**. Read it with `journalctl -u service-name`.\n• If you write to a file, **limit its size** with `RotatingFileHandler`. Otherwise the disk of a small board fills up.\n• A good message says **what, on which device, with which value**.\n• Never write passwords or tokens to a log.", tip: "`\"error!\"` is a useless log. `\"cam0 read failed: timeout after 2.0 s (retry 3/3)\"` saves you at 3 a.m." }
    ],
    quiz: [
      { q: "Put the log levels in order, lowest first.", ex: "**DEBUG < INFO < WARNING < ERROR** (< CRITICAL). Only the configured level and above is shown." },
      { q: "With `level=logging.WARNING`, what is shown?", o: ["Only WARNING and above", "Exactly WARNING, nothing else", "WARNING and everything below it", "Every level except DEBUG"], ex: "Only the configured level **and above**. INFO and DEBUG are filtered out." },
      { q: "How do you record the traceback too, inside an `except` block?", ex: "`log.exception` logs at ERROR level with the message and the **traceback**." },
      { q: "If log files pile up with no size limit, the disk of an embedded board can fill up.", ex: "It's a common field fault. Limit the size (rotate) and delete old files." },
      { q: "Which log message is the most useful?", ex: "It has to say **what failed, on which device, with which value**, so you can narrow the cause from the log alone." },
      { q: "Write it: if the temperature is 80 or above, log `log.warning(\"temp high: %s\", t)`, otherwise `log.info(\"temp ok: %s\", t)`. (`log` comes from outside; the checker passes in a fake logger that just records.)", ex: "With levels you can filter to `WARNING` and above in the field. Taking the logger **as an argument** lets a test pass in a fake one (dependency injection)." }
    ],
    mission: "Pick three `print` calls in one of your scripts and change them to `log.info` / `log.warning` / `log.error` at the right level."
  },
  j5l4: {
    title: "Calling other commands: subprocess",
    learn: [
      { h: "subprocess.run and reading the result", b: "Use it to **run a command** from Python: `ping`, `systemctl`, `iperf3`.\nGive the command as **a list**. Look at three things in the result:\n• `returncode`: **0 means success**, anything else is failure\n• `stdout`: normal output\n• `stderr`: error output\nWith `text=True` you get strings instead of bytes." },
      { h: "check and timeout", b: "With `check=True`, a failure (non-zero code) raises `CalledProcessError`. You **can't miss a failure by accident**.\n`timeout=5` kills the process if it isn't done in 5 seconds and raises `TimeoutExpired`. It stops one stuck command from making the whole script **wait forever**." },
      { h: "Be careful with shell=True", b: "If you write `subprocess.run(f\"ping {host}\", shell=True)`, **a string plus shell=True**, and `host` contains something like `; rm -rf /`, **it gets executed** (command injection).\nIn a list, each slot is used as exactly one argument, so it's safe.\nIf you really need a pipe (`|`), take the output into Python and process it there.", tip: "When you read AI-written code: if `shell=True` and an f-string are on the same line, stop and ask. Where does that value come from?" }
    ],
    quiz: [
      { q: "What does a `returncode` of 0 mean?", o: ["The command succeeded", "The command failed", "It's still running", "There was no output"], ex: "The Linux convention: **0 = success**, any other number = failure." },
      { q: "How do you get the output as a string instead of bytes?", ex: "Without `text=True`, `stdout` is bytes like `b\"...\"`." },
      { q: "With `check=True`, what happens when the command fails?", o: ["CalledProcessError is raised", "Only returncode becomes non-zero", "It prints stderr and carries on", "It runs the same command once more"], ex: "It turns a failure **into an exception**, so you can't skip it by forgetting to check." },
      { q: "It's safe to put user input into an f-string and run it with `shell=True`.", ex: "If the input contains `;` or `&&`, **another command runs too**. Pass a list." },
      { q: "With `timeout=5`, what happens when the command isn't done in 5 seconds?", o: ["The process is killed and TimeoutExpired is raised", "It prints a warning and keeps waiting", "It leaves the process running and returns None", "It quietly finishes with returncode -1"], ex: "Without a timeout, one stuck command holds up the whole script." },
      { q: "Write it: from ping output (what `subprocess.run([\"ping\", ...]).stdout` gives you), pull out the **packet loss (%)** as a number. Return `None` if there's no loss line.", code: "def loss_percent(output):\n    for line in output.splitlines():\n        # find the line with 'packet loss' and take the number before %\n        pass\n    return None\n", ex: "Command output is just text: split into lines (`splitlines`), split on commas, and `float()` the part before `%`. A regex such as `re.search(r\"([\\d.]+)% packet loss\", line)` works too." }
    ],
    mission: "Write it without AI: a function that runs `ping -c 1` with `subprocess.run` and prints 'reachable / not reachable' from the returncode. Add a timeout."
  },
  j5l5: {
    title: "The skeleton of a script",
    learn: [
      { h: "main() and __name__", b: "The standard shape: put the work in a `main()` function and call it at the bottom.\n`if __name__ == \"__main__\":` is true **only when this file is run directly**. When another file does `import`, `main()` doesn't run. That's what lets you import the functions and test them." },
      { h: "argparse: taking arguments", b: "Don't hard-code values. Take them **when the script is run**: `python check.py robot.log --limit 75`\n• A bare name is a **required** argument\n• A name starting with `--` is **optional**. `default` sets the fallback, `type` sets the kind\nThe `-h` help text comes for free." },
      { h: "Report the result with the exit code", b: "A script is a command too. When it ends it returns **0 (success)** or **a non-zero number (failure)**.\nWith `sys.exit(main())`, the number `main` returns becomes the exit code.\nThe shell's `&&`, systemd and CI all read this number to decide what happens next.\nThe whole order: **read arguments → set up logging → do the work → exit code**", tip: "If you can write this 20-line skeleton from memory, 'please write a simple script' in an interview starts comfortably." }
    ],
    quiz: [
      { q: "Why do we write `if __name__ == \"__main__\":`?", o: ["So main doesn't run when another file imports it", "So the script can take command-line arguments", "So main's variables don't leak into globals", "So the program returns an exit code at the end"], ex: "It's true only when run directly. So you can **import the functions and test them**." },
      { q: "What is the value of `args.limit`?", o: ["80.0", "None", "\"a.log\"", "It raises an error"], ex: "`--limit` wasn't given, so it's the **default**, 80.0." },
      { q: "An exit code of 0 means failure.", ex: "**0 = success**. A non-zero number means failure." },
      { q: "What's the order of a script skeleton?", lines: ["Read the arguments (argparse)", "Set up logging", "Do the work (inside try)", "Return the exit code"], ex: "**Arguments → logging → work → exit code**. In this order a failure is still recorded, and the caller learns the result." },
      { q: "How do you receive `--limit` as a real number?", ex: "Without `type=float` it arrives as the **string** `\"75\"`." },
      { q: "Write it: complete `parse(argv)` with `argparse`: a required positional `logfile` and `--limit` (an int, default 80).", code: "import argparse\n\ndef parse(argv):\n    p = argparse.ArgumentParser()\n    # add the two arguments\n    return p.parse_args(argv)\n", ex: "Without `type=int` you get the text `'90'`. Taking `argv` as a parameter lets you test it without a command line (in real use: `parse(sys.argv[1:])`)." }
    ],
    mission: "Start from an empty file and write it without AI: a script that takes a log file as an argument and returns exit code 1 if there are ERROR lines, 0 if there are none."
  }
});
