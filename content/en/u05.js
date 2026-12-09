// World 5 · English
LP.en({
  u5: { title: "Math for Robots", why: "Pictures and intuition over formulas: coordinates, vectors, rotation, matrices, noise" },
  u5l1: {
    title: "Coordinate frames",
    learn: [
      { h: "Coordinates = position as numbers", b: "Like '3 squares east, 2 north' on a map, we write a position as numbers **(x, y, z)**.\nThe reference point is the **origin**; the reference directions are the **axes**." },
      { h: "The ROS convention: x forward, y left, z up", b: "Relative to the robot body: **x = forward**, **y = left**, **z = up**.\nThis is a **right-handed** coordinate system.\nRight thumb = x, index finger = y, middle finger = z.", tip: "Cameras follow a different convention! A camera's optical frame is **z = forward (where the lens looks), x = right, y = down**." },
      { h: "Different reference, different numbers", b: "The same cup might be (1, 0, 0) relative to the robot and (3, 2, 0) relative to the room.\nSo a coordinate always needs **which frame it's in**. You'll meet this again with TF in World 6." }
    ],
    quiz: [
      { q: "In a ROS robot body frame, which way does the **x axis** point?", o: ["Forward", "Left", "Up", "Right"], ex: "ROS standard (REP 103): **x forward, y left, z up**." },
      { q: "Where is an object at (0, 1, 0) relative to the robot?", o: ["1 m to the robot's left", "1 m in front of the robot", "1 m above the robot", "1 m to the robot's right"], ex: "Positive y = **left**." },
      { q: "In a camera optical frame, which direction does the lens look?", ex: "Cameras have **z forward**, x right, y down. Different from the robot body frame, so watch out!" },
      { q: "The coordinates of the same object depend on which frame you view it from.", ex: "That's why coordinates always travel with **a frame name**." },
      { q: "In a right-handed system, if thumb = x and index finger = y, the middle finger is…", o: ["z", "-x", "-y", "the origin"], ex: "With all three fingers at right angles, the middle finger is **z**." }
    ],
    mission: "Pick an object on your desk and write its rough position in cm relative to your body (x forward, y left, z up)."
  },
  u5l2: {
    title: "Vectors",
    learn: [
      { h: "Vector = an arrow", b: "A **vector** is an arrow with a **magnitude (how much)** and a **direction (which way)**.\n`(3, 4)` = 3 to the right, 4 up.\nVelocity, force and position differences are all vectors." },
      { h: "Finding the magnitude", b: "Pythagoras! The magnitude of `(3, 4)` = √(3² + 4²) = **5**" },
      { h: "Addition and the dot product", b: "**Addition**: chain the arrows. (1,2) + (3,1) = (4,3)\n**Dot product**: how much two directions point the same way. Perpendicular gives **0**.\n`a·b = a.x*b.x + a.y*b.y`", tip: "Distance between two points = magnitude of the difference of their position vectors. The basis of every distance-to-obstacle calculation!" }
    ],
    quiz: [
      { q: "What's the magnitude of vector `(6, 8)`?", ex: "√(36 + 64) = √100 = **10**" },
      { q: "What is `(1, 2) + (3, -1)`?", ex: "Add matching components: (1+3, 2-1)." },
      { q: "What's the dot product of `(1, 0)` and `(0, 1)`?", ex: "1×0 + 0×1 = **0**. They're **perpendicular**." },
      { q: "Robot at (1, 1), cup at (4, 5). How far apart are they?", ex: "Difference (3, 4) → magnitude **5**." },
      { q: "Velocity has a magnitude and a direction, so it's a vector.", ex: "'1 m/s **north**': you need the direction for complete information." }
    ],
    mission: "Compute `np.linalg.norm(np.array([1, 2, 2]))` with NumPy. Does it match your hand calculation?"
  },
  u5l3: {
    title: "Angles, radians and rotation",
    learn: [
      { h: "Radians = the angle unit code uses", b: "People use degrees (°); code and ROS use **radians**.\n**180° = π rad ≈ 3.14**\n90° = π/2 ≈ 1.57, 360° = 2π ≈ 6.28" },
      { h: "Roll, pitch, yaw", b: "3D rotation is split into three parts.\n**Roll**: rotation about x (tilting side to side)\n**Pitch**: rotation about y (nodding)\n**Yaw**: rotation about z (turning your head left and right)\nRobots driving on the floor mostly change only **yaw**." },
      { h: "Quaternions (just know the name)", b: "ROS messages store rotation as a **quaternion**: four numbers `(x, y, z, w)`.\nRather than computing them by hand, **convert with a library**.\nNo rotation is `(0, 0, 0, 1)`.", tip: "`sin` and `cos` take radians. `math.sin(90)` is 90 radians, not 90 degrees!" }
    ],
    quiz: [
      { q: "How many radians is 180°?", o: ["π (about 3.14)", "180 (same as degrees)", "2π (about 6.28)", "π/2 (about 1.57)"], ex: "**π rad = 180°**. Remember this and you can work out the rest." },
      { q: "A robot turning left in place is which rotation?", o: ["Yaw", "Roll", "Pitch", "Zoom"], ex: "Rotation about the z (up) axis = **yaw**." },
      { q: "About how many radians is 90°?", ex: "π/2 ≈ **1.57**" },
      { q: "Python's `math.sin()` expects angles in degrees.", ex: "It expects **radians**: `math.sin(math.radians(30))`." },
      { q: "Which quaternion `(x, y, z, w)` means no rotation at all?", ex: "**w = 1**, the rest 0. You'll see it a lot while debugging." }
    ],
    mission: "Find the orientation's x, y, z, w values in `ros2 topic echo /odom` (or your work robot's data)."
  },
  u5l4: {
    title: "Matrices = transformation machines",
    learn: [
      { h: "Matrix = a table of numbers", b: "A **matrix** is a table of numbers arranged in rows and columns.\nA `3×4 matrix` has 3 rows and 4 columns.\n**A grayscale image is a matrix too**: a table of pixel brightnesses." },
      { h: "Matrix × vector = transformation", b: "A matrix is a **machine that rotates, stretches and moves** vectors.\nMultiply a point by a rotation matrix and you get the rotated point.", code: "# 90° rotation matrix (2D)\nR = [[0, -1],\n     [1,  0]]\n# R × (1, 0) = (0, 1)  → the x-axis arrow becomes the y axis" },
      { h: "Chaining transformations", b: "To apply several transforms, you can **multiply** the matrices into one.\nCamera → robot body → map coordinates are chained this way.\n**Order matters**: A×B ≠ B×A (usually)", tip: "A 4×4 **homogeneous transform** holds rotation and translation in one matrix. A regular in robotics." }
    ],
    quiz: [
      { q: "Viewed as a matrix, how many rows does a 640×480 grayscale image have?", o: ["480 rows", "640 rows", "307,200 rows", "3 rows"], ex: "Image sizes are usually said as **width×height**, but as a matrix it's **rows (height) = 480, columns (width) = 640**." },
      { q: "Multiplying a vector by a matrix is like…", o: ["a machine that rotates or stretches the vector", "a machine that sorts numbers by size", "a machine that compresses data", "a machine that makes random numbers"], ex: "Matrix = **linear transformation**." },
      { q: "Matrix multiplication always gives the same result if you swap the order.", ex: "Usually **A×B ≠ B×A**. Rotate-then-move ≠ move-then-rotate." },
      { q: "In 3D robotics, what size is the matrix that holds rotation and translation together?", ex: "**4×4 homogeneous transform**: 3×3 rotation + 3×1 translation + a bottom row [0 0 0 1]." },
      { q: "Multiply the 2D 90° rotation matrix [[0,-1],[1,0]] by (1, 0). The result?", ex: "Row 1: 0×1 + -1×0 = 0; row 2: 1×1 + 0×0 = 1 → **(0, 1)**." }
    ],
    mission: "With NumPy, compute `R = np.array([[0,-1],[1,0]])` and `R @ np.array([1,0])`. `@` is matrix multiplication."
  },
  u5l5: {
    title: "Probability and noise",
    learn: [
      { h: "Sensors are always a little wrong", b: "Measure the same wall with a distance sensor and you get 1.02, 0.98, 1.01… different every time. That's **noise**.\nA robot must think 'probably about here', not 'exactly this value'." },
      { h: "Mean and standard deviation", b: "**Mean**: the center of the values\n**Standard deviation (σ)**: how spread out they are. Smaller means a more precise sensor.", code: "import numpy as np\nd = np.array([1.02, 0.98, 1.01, 0.99])\nprint(d.mean())   # 1.0\nprint(d.std())    # about 0.016" },
      { h: "The normal (Gaussian) distribution", b: "Noise usually spreads out in a **bell curve**.\nAbout 68% falls within mean ± 1σ, about 95% within ± 2σ.\nAveraging many measurements reduces noise. The Kalman filter is built on this idea.", tip: "An AI's 'confidence 0.9' is a probability too: '90% sure', not '100% correct'." }
    ],
    quiz: [
      { q: "Sensor A (σ=0.01) and sensor B (σ=0.1). Which is more precise?", o: ["A", "B", "The same", "Can't tell"], ex: "The **smaller** the standard deviation, the less the values jitter." },
      { q: "What's the mean of 2, 4, 6?", ex: "(2+4+6) / 3 = **4**" },
      { q: "In a normal distribution, roughly what share falls within mean ± 2σ?", ex: "1σ ≈ 68%, **2σ ≈ 95%**, 3σ ≈ 99.7%." },
      { q: "Measuring the same thing many times and averaging reduces the effect of noise.", ex: "Random errors **cancel each other out**." },
      { q: "An AI outputs 'person: 0.85'. That means…", o: ["85% confidence that it's a person", "85% of the image is a person", "There are 85 people in view", "A person is 85 cm ahead"], ex: "**Confidence**. You decide using a threshold." }
    ],
    mission: "Measure the same object's length 5 times with a ruler and compute the mean and spread. Measurements have noise too!"
  }
});
