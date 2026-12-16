// Math & Thinking 6 · English
LP.en({
  m6: { title: "Linear Algebra 2: From Least Squares to Neural Nets", why: "Sensor calibration, frame transforms, one neural-net layer: put Linear Algebra 1 straight into robot and AI code" },
  m6l1: {
    title: "Least squares: a line through noise",
    learn: [
      { h: "More equations than unknowns", b: "You're calibrating a distance sensor. True distance x and sensor reading y:\n(0, 1), (1, 3), (2, 4), (3, 6).\nYou want y = m·x + c, but there are **4 equations** and **2 unknowns** (m, c). Because of noise, no line passes through all four points.\nAs matrices: A = [[0,1],[1,1],[2,1],[3,1]], b = (1, 3, 4, 6), **Ax ≈ b**. A is 4×2, so it has no inverse." },
      { h: "Make the sum of squared errors smallest", b: "At each point, 'reading − line value' is the **residual**.\nLeast squares picks the m and c with the smallest **sum of squared residuals**.\nSquaring makes everything positive and punishes big errors more.\nMultiply both sides by Aᵀ to get the **normal equations AᵀA x = Aᵀb**, which are 2×2 and solvable.", tip: "AᵀAx = Aᵀb is the same as **projecting** b onto the plane spanned by A's columns. It finds the closest point." },
      { h: "Solve it yourself", b: "For this data, AᵀA = [[14, 6], [6, 4]] and Aᵀb = (29, 14).\nSolving gives **m = 1.6, c = 1.1**: y = 1.6x + 1.1.\nIn real code, use `np.linalg.lstsq(A, b)`. It gives the same answer, more stably.", code: "xs = [0, 1, 2, 3]\nys = [1, 3, 4, 6]\nn = len(xs)\nsx, sy = sum(xs), sum(ys)\nsxx = sum(x * x for x in xs)\nsxy = sum(x * y for x, y in zip(xs, ys))\n# AᵀA = [[sxx, sx], [sx, n]],  Aᵀb = (sxy, sy)\ndet = sxx * n - sx * sx\nm = (sxy * n - sx * sy) / det\nc = (sxx * sy - sx * sxy) / det\nprint(round(m, 2), round(c, 2))   # 1.6 1.1" }
    ],
    quiz: [
      { q: "When do you use least squares?", o: ["More equations than unknowns, no exact fit", "A is square and has an inverse, exact fit", "There are no equations at all to solve", "There is exactly one answer that fits all"], ex: "With many noisy measurements, you look for the **least wrong** answer." },
      { q: "What does least squares make as small as possible?", o: ["The sum of squared residuals", "The single biggest error", "The number of points off the line", "The slope of the line"], ex: "The **sum of squared residuals**. Hence 'least squares'." },
      { q: "If A is a 100×3 matrix, what size is AᵀA? (e.g. 3x3)", ex: "Aᵀ(3×100) × A(100×3) = **3×3**. A small square matrix, one row per unknown." },
      { q: "Why does A have a column of all 1s?", o: ["It's what multiplies the intercept c", "To make the matrix A square", "To remove the noise from y", "To fix the slope m at exactly 1"], ex: "y = m·x + **c·1**. That way the line doesn't have to go through the origin." },
      { q: "Fitting a line with least squares is the same as linear regression in machine learning.", ex: "Linear regression is exactly this. It's the simplest kind of 'learning'." }
    ],
    mission: "In the Python playground, find m and c for the points (1, 2), (2, 3), (3, 5). You should get m = 1.5 and c ≈ 0.33."
  },
  m6l2: {
    title: "2D rotations and frames",
    learn: [
      { h: "The rotation matrix R(θ)", b: "The matrix that turns a point by θ (counter-clockwise) around the origin:\nR(θ) = [[cos θ, −sin θ], [sin θ, cos θ]].\nThe first column (cos θ, sin θ) is where (1, 0) lands (from Linear Algebra 1: 'the columns show you the transformation').", code: "import math\ndef rot(theta, p):\n    c, s = math.cos(theta), math.sin(theta)\n    return (round(c * p[0] - s * p[1], 6), round(s * p[0] + c * p[1], 6))\nprint(rot(math.radians(90), (2, 0)))   # (0.0, 2.0)" },
      { h: "Undo = transpose", b: "To undo a rotation, turn back the other way: R(θ)⁻¹ = R(−θ).\nAnd R(−θ) equals R(θ) with **rows and columns swapped (Rᵀ)**.\nSo for rotation matrices, **Rᵀ = R⁻¹**. No inverse calculation needed, just a transpose.\nRotation doesn't change lengths: det(R) = 1." },
      { h: "Changing frames", b: "When the LiDAR says '2 m in front of me', that's in the **robot's** frame.\nTo get the position on the map, **rotate** by the robot's heading and **shift** by the robot's position.\nRobot at (3, 1) facing 90°: robot-frame (2, 0) → rotate to (0, 2) → shift to map-frame **(3, 3)**.", code: "import math\ndef to_map(robot_xy, robot_theta, p):\n    c, s = math.cos(robot_theta), math.sin(robot_theta)\n    x = c * p[0] - s * p[1] + robot_xy[0]\n    y = s * p[0] + c * p[1] + robot_xy[1]\n    return (round(x, 6), round(y, 6))\nprint(to_map((3, 1), math.radians(90), (2, 0)))   # (3.0, 3.0)", tip: "This is exactly what tf2 does in ROS 2. Lose track of 'which frame is this number in?' and the robot drives somewhere strange." }
    ],
    quiz: [
      { q: "Rotating the point (1, 0) with R(90°) gives…", o: ["(0, 1)", "(1, 0)", "(-1, 0)", "(0, -1)"], ex: "90° counter-clockwise: a point on the x-axis moves **onto the y-axis**." },
      { q: "The inverse of a rotation matrix R is…", o: ["Rᵀ (transpose)", "−R", "R itself", "R × R"], ex: "For rotations, **Rᵀ = R⁻¹**. Just transpose." },
      { q: "Multiplying by a rotation matrix doesn't change a vector's length.", ex: "Rotation changes **direction only**. det(R) = 1." },
      { q: "A robot at (0, 0) faces 180°. Robot-frame (1, 0) in the map frame is…", o: ["(-1, 0)", "(1, 0)", "(0, 1)", "(0, -1)"], ex: "The robot's 'forward' is the map's **−x direction**, so (-1, 0)." },
      { q: "Write it yourself: return the point p = (x, y) rotated counter-clockwise by theta (radians). Round results to 6 decimal places.", code: "import math\ndef rotate(theta, p):\n    x, y = p\n    return (x, y)\n", sol: "import math\ndef rotate(theta, p):\n    x, y = p\n    c, s = math.cos(theta), math.sin(theta)\n    return (round(c * x - s * y, 6), round(s * x + c * y, 6))", ex: "x' = cos θ·x − sin θ·y, y' = sin θ·x + cos θ·y. That's the matrix R(θ) times the vector, written out." }
    ],
    mission: "A robot at (2, 2) faces −90°. Work out by hand where robot-frame (1, 1) is on the map, then check it in the playground. (Answer: (3, 1))"
  },
  m6l3: {
    title: "Homogeneous transforms: rotation and shift in one matrix",
    learn: [
      { h: "The problem: shifting isn't a matrix product", b: "Rotation is a matrix product, but shifting (adding) isn't.\nSo write the 2D point (x, y) with a 1 on the end, **(x, y, 1)**, and put rotation and shift together in one 3×3 matrix:\nT = [[cos θ, −sin θ, tx], [sin θ, cos θ, ty], [0, 0, 1]].\nIn 3D the same idea gives a **4×4**." },
      { h: "Chaining transforms = multiplying", b: "Multiply T(map→base) by T(base→camera) and you get **T(map→camera)**.\nTo place a point the camera saw onto the map, that one product is all you need.\nOrder matters: the transform on the right is applied to the point first.", code: "import math\ndef T(theta, tx, ty):\n    c, s = math.cos(theta), math.sin(theta)\n    return [[c, -s, tx], [s, c, ty], [0, 0, 1]]\ndef mul(A, B):\n    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]\ndef apply(M, p):\n    v = (p[0], p[1], 1)\n    return tuple(round(sum(M[i][k] * v[k] for k in range(3)), 6) for i in range(2))\nmap_base = T(math.radians(90), 3, 1)   # robot: (3,1), 90°\nbase_cam = T(0, 0.5, 0)                # camera: 0.5 m in front of the robot\nprint(apply(mul(map_base, base_cam), (2, 0)))   # (3.0, 3.5)" },
      { h: "The inverse transform", b: "The inverse of T(base→camera) is T(camera→base).\nThe rotation part is Rᵀ, and the shift part is **−Rᵀ·t**.\nThanks to this rule, robot code almost never needs a general 4×4 inverse formula.", tip: "If coordinates look wrong in logs or rviz: check the transform **order** and **direction** (A→B or B→A?) first. It's the most common bug." }
    ],
    quiz: [
      { q: "What size is a 2D homogeneous transform matrix?", o: ["3×3", "2×2", "4×4", "2×3"], ex: "A 2D point plus a 1 has 3 entries, so **3×3**. 3D uses 4×4." },
      { q: "In homogeneous coordinates, the point (x, y) is written…", o: ["(x, y, 1)", "(x, y, 0)", "(1, x, y)", "(x, y, x·y)"], ex: "Put a **1** on the end. That's what makes the shift column (tx, ty) get added in." },
      { q: "T(map→base) × T(base→camera) is T(map→camera).", ex: "The base in the middle **cancels out**." },
      { q: "When points land in the wrong place, what do you suspect first?", o: ["The transform's order and direction", "The robot CPU's temperature", "The rviz screen resolution", "The installed Python version"], ex: "Swapping A→B with B→A, or the order of the product, is the **most common** mistake." },
      { q: "For a transform with rotation R and shift t, the inverse's rotation part is…", o: ["Rᵀ", "R", "−R", "t"], ex: "The inverse of a rotation is its **transpose**. The shift part is −Rᵀ·t." }
    ],
    mission: "On a ROS 2 robot, run `ros2 run tf2_ros tf2_echo map base_link` (or use a docs example), and write the shift and rotation it prints as a 3×3 (2D) matrix."
  },
  m6l4: {
    title: "A neural-net layer is a matrix product",
    learn: [
      { h: "y = W·x + b", b: "One neural-net layer (a dense layer):\n① multiplies the input vector x by a **weight matrix W**, ② adds a **bias b**, ③ applies an **activation function**.\nWith 3 inputs and 2 outputs, W is **2×3** (outputs × inputs).\n'Training' = nudging the numbers in W and b so the outputs get closer to the right answers.", code: "W = [[1, 2], [0, -1]]\nx = [3, 1]\nb = [0, 1]\nz = [sum(w * xi for w, xi in zip(row, x)) + bi for row, bi in zip(W, b)]\nprint(z)   # [5, 0]" },
      { h: "ReLU: negatives become 0", b: "The most common activation function is **ReLU(z) = max(0, z)**.\nWithout it, no matter how many layers you stack, they collapse into **one matrix** (a product of matrices is a matrix).\nA non-linear function in between is what lets a network learn complex shapes.", code: "def relu(v):\n    return [max(0, z) for z in v]\nprint(relu([5, -2, 0.5]))   # [5, 0, 0.5]" },
      { h: "Counting parameters, and batches", b: "A layer with 784 inputs (a 28×28 image) and 128 outputs: W is 128×784, b has 128 numbers.\nParameters = 128 × 784 + 128 = **100,480**.\nFeed many inputs at once (a batch) and it becomes **matrix × matrix**. Those big matrix products are why GPUs are fast at this.", code: "n_in, n_out = 784, 128\nprint(n_out * n_in + n_out)   # 100480", tip: "'A 125B-parameter model' means 125 billion numbers like these in W and b. 3-bit quantization stores each number in 3 bits." }
    ],
    quiz: [
      { q: "A layer has 4 inputs and 3 outputs. What size is its weight matrix W?", o: ["3×4", "4×3", "4×4", "3×3"], ex: "**Outputs × inputs** = 3×4. x must have 4 entries for W·x to work." },
      { q: "What is ReLU(−3)?", ex: "Negatives become **0**." },
      { q: "Stacking several linear layers with no activation function is the same as a single matrix.", ex: "A chain of matrix products is still **one matrix**. That's why non-linear functions are needed." },
      { q: "How many parameters (W and b) does a layer with 10 inputs and 5 outputs have?", ex: "5 × 10 + 5 = **55**." },
      { q: "The main reason GPUs are fast for neural networks is…", o: ["they do big matrix products in parallel", "they read and run Python code quickly", "they come with lots of disk storage", "they connect to a faster internet"], ex: "Most of a neural network's work is **matrix products**, and a GPU does many of them at once." }
    ],
    mission: "In the Python playground, write the forward pass of a network with 2 inputs → 3 hidden (ReLU) → 1 output, using only lists. Any weights are fine."
  }
});
