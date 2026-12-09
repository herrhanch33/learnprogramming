// Math & Thinking 1 · English
LP.en({
  m1: { title: "Linear Algebra for Robots & AI", why: "What dot products, matrices, inverses and eigenvalues actually mean, in pictures" },
  m1l1: {
    title: "Length and the dot product",
    learn: [
      { h: "Vector length (norm) and unit vectors", b: "The **length** of v = (3, 4) comes from Pythagoras: √(3² + 4²) = **5**.\nA vector of length 1 is a **unit vector**. Use it when you only care about direction.\nDivide a vector by its own length to get one: (3, 4) ÷ 5 = (0.6, 0.8)." },
      { h: "Dot product = how much two vectors point the same way", b: "Multiply matching entries and add them up: a·b = a₁b₁ + a₂b₂ + …\nThe result is **a single number**.\n• Same direction: **positive**\n• Perpendicular: **0**\n• Opposite direction: **negative**\nAs a formula: a·b = |a| |b| cos θ." },
      { h: "Cosine similarity: how AI measures 'similar'", b: "cos θ = a·b ÷ (|a| |b|). It ranges from **-1 to 1**.\nIt ignores length and compares **direction only**. Close to 1 means nearly the same direction.\nEmbedding search, face recognition and recommender systems all find 'similar things' with this number.", tip: "On a robot, one dot product tells you whether the goal is in front of you (positive) or behind you (negative)." }
    ],
    quiz: [
      { q: "What is (1, 2) · (3, 4)?", ex: "1×3 + 2×4 = **11**." },
      { q: "If the dot product of two non-zero vectors is 0, then…", o: ["they are perpendicular", "they point the same way", "they have the same length", "they point in opposite directions"], ex: "cos 90° = 0. A dot product of 0 means **perpendicular**." },
      { q: "What is the length of the vector (6, 8)?", ex: "√(36 + 64) = √100 = **10**." },
      { q: "Two embeddings have a cosine similarity close to 1. That means…", o: ["they point in almost the same direction", "they have almost the same length", "they are perpendicular (unrelated)", "they point in opposite directions"], ex: "Cosine similarity looks at **direction** only. Length doesn't matter." },
      { q: "The robot's forward direction is f = (1, 0), and the vector from robot to goal is g = (-2, 1). What does f·g tell you?", o: ["The goal is behind the robot", "The goal is in front of the robot", "The goal is exactly to the side", "The goal is 2 m away"], ex: "f·g = 1×(-2) + 0×1 = **-2**. Negative means the angle is more than 90° → behind." }
    ],
    mission: "In the Python playground, write a function for the cosine similarity of two vectors. (1,0) and (0,1) should give 0; (1,1) and (2,2) should give 1."
  },
  m1l2: {
    title: "Matrices are transformations",
    learn: [
      { h: "A matrix is a machine that moves vectors", b: "Matrix × vector = a new vector. Each entry is the **dot product of one row with the vector**.\nThe matrix below stretches x by 2 and y by 3." },
      { h: "The columns show you the transformation", b: "The **first column is where (1, 0) lands**, and the **second column is where (0, 1) lands**.\nThe 90° rotation matrix [[0, -1], [1, 0]]: (1, 0) → (0, 1), (0, 1) → (-1, 0).\nThe **identity matrix I** = [[1, 0], [0, 1]] changes nothing (like the number 1)." },
      { h: "Multiplying = doing one after another, and order matters", b: "B × A × v means **A first, then B**. It applies from the right.\n**AB ≠ BA**: 'turn 90° then go forward 1 m' ends somewhere different from 'go forward 1 m then turn 90°'.\nRobot frame transforms are multiplication too: T(map→camera) = T(map→base) × T(base→camera).", tip: "Rotation (3×3) and translation (3×1) packed into one 4×4 matrix is a **homogeneous transform**. That's exactly what tf2 multiplies internally." }
    ],
    quiz: [
      { q: "What is [[2, 0], [0, 3]] × (4, 1)?", ex: "First row: 2×4 + 0×1 = 8. Second row: 0×4 + 3×1 = 3." },
      { q: "Where does the matrix [[0, -1], [1, 0]] send (1, 0)?", ex: "The **first column** is where (1, 0) lands: (0, 1). A 90° counter-clockwise rotation." },
      { q: "The matrix products AB and BA are always equal.", ex: "They are usually **different**. Changing the order of transformations changes the result." },
      { q: "In `C × B × A × v`, which transformation is applied to v first?", o: ["A", "B", "C", "All three at once"], ex: "It applies starting from the side **closest to the vector** (the right)." },
      { q: "Multiplying a vector by the identity matrix I gives…", o: ["the same vector", "the zero vector", "the vector rotated 90°", "a vector of length 1"], ex: "I plays the role of the number **1**." }
    ],
    mission: "Find a 4×4 transform matrix in your company's code or the ROS docs, and mark the rotation part (top-left 3×3) and the translation part (right column)."
  },
  m1l3: {
    title: "Inverses and solving Ax = b",
    learn: [
      { h: "Inverse = undo", b: "A⁻¹ **undoes** what A did: A⁻¹A = I.\nThe inverse of a matrix that doubles is one that halves.\nThe inverse of the 'base frame → camera frame' transform is the 'camera frame → base frame' transform." },
      { h: "Determinant = how much area scales", b: "For a 2×2 matrix [[a, b], [c, d]] the determinant is **ad − bc**.\nIt tells you how many times bigger an area gets after the transformation.\nIf **det = 0** the plane is squashed onto a line and can't be restored → **no inverse exists** (singular).", code: "A = [[2, 1],\n     [4, 2]]\ndet = A[0][0] * A[1][1] - A[0][1] * A[1][0]\nprint(det)   # 0 → no inverse" },
      { h: "Ax = b: asking the question backwards", b: "'Which x do I put in to get b out?'\nIf the equations fit exactly, x = A⁻¹b.\nWith more measurements than unknowns, plus noise, no exact answer exists. Then you find **the x with the smallest sum of squared errors** = **least squares**.\nCamera calibration, line fitting and SLAM are all this problem.", tip: "Real code doesn't compute the inverse directly. It calls `np.linalg.solve(A, b)` or `np.linalg.lstsq`, which are faster and more accurate." }
    ],
    quiz: [
      { q: "What is the determinant of [[3, 1], [2, 4]]?", ex: "3×4 − 1×2 = **10**." },
      { q: "A matrix whose determinant is 0…", o: ["has no inverse", "is the identity matrix", "is a rotation matrix", "is its own inverse"], ex: "It squashes area to 0, so it **can't be undone**." },
      { q: "T converts coordinates from the base frame to the camera frame. What does T⁻¹ do?", o: ["Converts from the camera frame to the base frame", "Converts from the base frame to the map frame", "Doubles the coordinates", "Nothing"], ex: "The inverse is the transform in the **opposite direction**." },
      { q: "Which method fits one line to 100 noisy measurements?", o: ["Least squares", "Computing the determinant", "Eigenvalue decomposition", "Joining the two end points"], ex: "No line passes through every point, so you find the one with **the smallest sum of squared errors**." },
      { q: "The determinant of a rotation matrix is 1 (it doesn't change area).", ex: "A rotation keeps shape and size and only changes direction." }
    ],
    mission: "In the Python playground, write a 2×2 determinant function and test it on [[1, 2], [3, 4]]. (You should get -2.)"
  },
  m1l4: {
    title: "Eigenvalues and eigenvectors",
    learn: [
      { h: "Vectors that keep their direction", b: "Most vectors change direction when you multiply them by a matrix.\nBut some keep **the same direction and only change length**: **Av = λv**.\nSuch a vector v is an **eigenvector**, and the factor λ is its **eigenvalue**.", code: "A = [[2, 1],\n     [1, 2]]\nv = [1, 1]\nAv = [sum(a * x for a, x in zip(row, v)) for row in A]\nprint(Av)   # [3, 3] = 3 × v → eigenvalue 3" },
      { h: "In data: the directions of greatest spread", b: "The eigenvectors of a dataset's **covariance matrix** are the **main directions** the data spreads along. The eigenvalues say how much it spreads in each (the variance).\nKeeping only the directions with large eigenvalues is **PCA (principal component analysis)**: fewer dimensions with the most information kept." },
      { h: "Where you meet them in robots and AI", b: "• Covariance of LiDAR points → the direction of the **smallest eigenvalue** = the plane's normal\n• A Kalman filter's uncertainty ellipse = the covariance's eigenvectors (axis directions) and eigenvalues (axis lengths)\n• Control: a system matrix's eigenvalues tell you whether it is **stable**\n• **SVD**: a generalization of eigendecomposition, used for least squares and compression.", tip: "You'll almost never compute these by hand. What matters is knowing **what the result means** when `np.linalg.eig` hands it to you." }
    ],
    quiz: [
      { q: "In Av = λv, what is λ?", o: ["The eigenvalue: how much v is scaled", "The eigenvector: the direction that doesn't change", "The determinant: how much area scales", "The inverse"], ex: "v is the **eigenvector**, λ is the **eigenvalue**." },
      { q: "A = [[2, 0], [0, 5]] and v = (0, 1). What is λ in Av = λv?", ex: "Av = (0, 5) = **5** × (0, 1)." },
      { q: "Which directions does PCA keep?", o: ["The directions where the data spreads most", "The directions where the data spreads least", "Always the x axis", "Randomly chosen directions"], ex: "The directions of large spread carry the most **information (variance)**." },
      { q: "For LiDAR points on a flat floor, the eigenvector with the 'smallest eigenvalue' is…", o: ["the normal of the floor plane", "the robot's direction of travel", "the direction of the farthest point", "the direction of greatest spread"], ex: "Points on a plane **barely spread** along the normal." },
      { q: "Multiplying [[2, 1], [1, 2]] by (1, 1) gives (3, 3), so (1, 1) is an eigenvector with eigenvalue 3.", ex: "(3, 3) = 3 × (1, 1). The direction is unchanged." }
    ],
    mission: "In the Python playground, multiply A = [[2, 1], [1, 2]] by (1, -1). What is the eigenvalue?"
  }
});
