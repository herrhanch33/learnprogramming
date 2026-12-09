// World 11 · English
LP.en({
  u11: { title: "Algorithms & Data Structures", why: "Spot slow code and build the basics every master's program and interview asks about" },
  u11l1: {
    title: "Fast code, slow code: Big-O",
    learn: [
      { h: "Big-O = how much slower it gets as data grows", b: "**Big-O** describes **the shape** of how time grows as the input size n grows.\n`O(1)`: constant, no matter n\n`O(n)`: proportional to n\n`O(n²)`: 10× the data, 100× the time\n`O(log n)`: doubling n adds just one step", tip: "It's not about exact seconds, it's about **the growth shape**. That's the difference between 10 thousand and 10 million log lines." },
      { h: "A loop inside a loop = O(n²)", b: "Comparing every pair means n×n steps.\n1,000 points: a million steps. 100,000 points (about one lidar frame): ten billion." },
      { h: "Binary search = O(log n)", b: "If the list is **sorted**, look at the middle and throw away half, again and again. Even a million items take about 20 steps.\nPython has the `bisect` module.", code: "import bisect\ntimes = [0.0, 0.1, 0.2, 0.3, 0.4]  # sorted timestamps\ni = bisect.bisect_left(times, 0.25)  # → 3" }
    ],
    quiz: [
      { q: "If n grows 10×, roughly how much longer does an `O(n²)` algorithm take?", o: ["100×", "10×", "2×", "Same"], ex: "(10n)² = 100n². It grows by the **square**." },
      { q: "Binary search on a sorted list of 1 million items needs roughly how many comparisons?", o: ["About 20", "About 1,000", "About 500,000", "About 1 million"], ex: "2²⁰ ≈ 1 million. Halving each time gives **log₂ n** steps." },
      { q: "Binary search works just as well on an unsorted list.", ex: "You need the guarantee 'bigger than the middle means it's on the right'. **Sorted** is a requirement." },
      { q: "If `seen` is a list, what is the time complexity of this code?", ex: "`in` on a list scans one by one: **O(n)**. Doing that n times gives O(n²). Next lesson, a set brings it down to O(n)." },
      { q: "Popping from the front of a list with `list.pop(0)` is ___, because every remaining element shifts one slot.", ex: "That's why queues use `collections.deque`: `popleft()` is O(1)." },
      { q: "Write it: find the index of `target` in a sorted list with **binary search**. Return -1 if it isn't there.", code: "def bsearch(xs, target):\n    lo, hi = 0, len(xs) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        # equal → mid, smaller → right half, bigger → left half\n        break\n    return -1\n", ex: "Half is thrown away each step, so it's O(log n). Move past mid (`lo = mid + 1`, `hi = mid - 1`), or the loop can run forever." }
    ],
    mission: "Find a loop inside a loop in one of your scripts or in work code, and write down how much slower it gets with 10× more data."
  },
  u11l2: {
    title: "Dicts and sets: lookups in O(1)",
    learn: [
      { h: "Hashing = lockers you open by label", b: "**dict** and **set** are **hash tables** inside.\nThe key is turned into a number (a hash) that points straight to its slot, so lookup, insert and delete are **O(1)** on average." },
      { h: "Searching a list vs a set", b: "Asking 'have I seen this?' a lot: use a **set**. Asking 'what's the value for this key?': use a **dict**.", code: "ids = list(range(1_000_000))\n999_999 in ids      # scans a million items: O(n)\n\nid_set = set(ids)\n999_999 in id_set   # jumps straight there: O(1)" },
      { h: "What can be a key", b: "Keys must be **immutable**: numbers, strings, tuples. Lists can't be keys.\n'Something per something', like the last status per robot, is almost always a dict.", code: "last_seen = {}\nlast_seen[\"robot_07\"] = \"09:14\"\ngrid = {(3, 4): \"obstacle\"}  # tuple key OK" }
    ],
    quiz: [
      { q: "You must check 'did I already process this message ID?' thousands of times per second. Best fit?", ex: "`in` on a set is **O(1)** on average." },
      { q: "Which line raises an error?", ex: "Lists can change, so they're **unhashable** (TypeError: unhashable type). Use the tuple `(3, 4)`." },
      { q: "Looking up a key in a dict takes about the same time on average even if the dict grows 100×.", ex: "It's a hash table: **O(1)** on average." },
      { q: "You want to count errors by type. What fills the blank?", ex: "`get(key, default)` returns the default when the key is missing. `collections.Counter` works too." },
      { q: "What's the most natural way to store 'robot ID → last battery reading' for 21 robots?", o: ["dict", "two lists", "set", "one string"], ex: "'Something per something' = **key → value** = dict." },
      { q: "Write it: return the **first ID that shows up a second time** (None if there isn't one). Remembering what you've seen in a `set` makes it O(n).", ex: "`x in seen` is O(1) for a set. With a list it would scan everything each time: O(n²)." }
    ],
    mission: "Write a 5-line script that counts error types in a log file with `collections.Counter`."
  },
  u11l3: {
    title: "Stacks, queues and deques",
    learn: [
      { h: "Stack = a pile of plates (LIFO)", b: "The last thing in is the first out (**L**ast **I**n **F**irst **O**ut).\nUndo, function calls and depth-first search (DFS) are stacks." },
      { h: "Queue = a line of people (FIFO)", b: "First come, first served (**F**irst **I**n **F**irst **O**ut).\nSensor buffers, job queues and breadth-first search (BFS) are queues." },
      { h: "Fixed-size buffer: deque(maxlen=N)", b: "Keeps only the latest N items and drops the oldest automatically. Perfect for a **ring buffer**: the average of the last 10 frames, the last 100 log lines.\nThe `depth` in ROS 2 QoS is the same idea." }
    ],
    quiz: [
      { q: "Camera frames must be processed in arrival order. Which structure?", o: ["Queue (FIFO)", "Stack (LIFO)", "set", "Sorted list"], ex: "Oldest frame first = **queue**." },
      { q: "What does it print?", ex: "With maxlen=2, the 5 gets pushed out, leaving [6, 7]. `d[0]` is 6." },
      { q: "Popping from a stack returns the value that was pushed first.", ex: "A stack returns **the last one pushed** (LIFO)." },
      { q: "Push A, B, C onto a stack, then pop three times. In what order do they come out?", ex: "C, the last one in, comes out first." },
      { q: "Why is `deque.popleft()` better than `list.pop(0)` for a queue?", o: ["It's O(1), so it stays fast with lots of data", "It can hold more items than a list", "It keeps items sorted automatically", "It lets several threads use it at once"], ex: "Removing from the front of a list shifts everything: O(n)." },
      { q: "Write it: check with a **stack** whether the brackets `()[]{}` are correctly paired.", ex: "Push opening brackets; on a closing one, check it matches the **top** (LIFO). At the end the stack must be empty." }
    ],
    mission: "Write a function that keeps a moving average of the last 10 sensor values using `deque(maxlen=10)`."
  },
  u11l4: {
    title: "Graph search: from BFS to A*",
    learn: [
      { h: "A map is a graph", b: "A graph is **nodes** (points) and **edges** (connections).\nGrid cells, waypoints in a plant and network devices are all nodes." },
      { h: "BFS = spread out from the closest", b: "Using a queue, it spreads 1 step out, then 2 steps, and so on.\nWhen every move costs the same, the first path BFS finds is a **shortest path**." },
      { h: "Dijkstra and A*", b: "When edges have different costs, use **Dijkstra**: always expand the node with the lowest cost so far (a priority queue, `heapq`).\n**A*** adds an estimate of the remaining distance to the goal (a heuristic), so it explores toward the goal first. It's the core idea behind planners like Nav2.", tip: "If the heuristic **never overestimates** the real distance, A* is guaranteed to find a shortest path. Straight-line distance is the classic example." }
    ],
    quiz: [
      { q: "On a grid where every move costs the same, what's the simplest way to find a shortest path?", o: ["BFS", "DFS", "Sorting", "Binary search"], ex: "BFS spreads out in distance order, so the first path to arrive is the shortest." },
      { q: "BFS uses a ___, while DFS uses a stack (or recursion).", o: ["queue", "hash", "heap", "tree"], ex: "Wide = queue, deep = stack." },
      { q: "Using straight-line distance as the A* heuristic still finds a shortest path.", ex: "Straight-line distance is never longer than the real path (an admissible heuristic)." },
      { q: "This BFS never ends on a graph with cycles. Which line is the problem?", ex: "Without recording visited nodes (`seen`), it keeps adding A→B→A→B… forever. Check `if nxt not in seen:` before appending." },
      { q: "What does Dijkstra use to pick the next node quickly?", o: ["Priority queue (heapq)", "Stack (list.pop())", "Queue (deque.popleft)", "Set (visited nodes)"], ex: "It pops the cheapest node in O(log n)." },
      { q: "Write it: on a grid map (`#` is a wall), find the **fewest steps** from start to goal with BFS. Return -1 if it can't be reached.", code: "from collections import deque\n\ndef steps(grid, start, goal):\n    rows, cols = len(grid), len(grid[0])\n    q = deque([(start, 0)])\n    seen = {start}\n    while q:\n        (r, c), d = q.popleft()\n        if (r, c) == goal:\n            return d\n        # add the up/down/left/right neighbours (skip walls and seen cells)\n    return -1\n", ex: "BFS spreads from the nearest cells, so **the first time you reach the goal is the shortest**. Mark cells as seen when you enqueue them so none is added twice." }
    ],
    mission: "Draw 6 waypoints from your site (or home) as a graph on paper and run BFS by hand to find the shortest path."
  }
});
