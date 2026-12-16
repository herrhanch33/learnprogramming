// Math & Thinking 5 · English
LP.en({
  m5: { title: "Physics for Robots", why: "Velocity, force, energy and torque: explain with numbers why a robot moves the way it does" },
  m5l1: {
    title: "Position, velocity, acceleration",
    learn: [
      { h: "Get the units right first", b: "Physics uses **SI units**: length in **m**, time in **s**, velocity in **m/s**, acceleration in **m/s²**.\nConvert before you calculate. km/h → m/s means **divide by 3.6**: 36 km/h = 10 m/s.\n**Displacement** is the change in position. Go 5 m out and 5 m back: you travelled 10 m, but your displacement is **0 m**.", code: "kmh = 36\nmps = kmh / 3.6\nprint(mps)   # 10.0" },
      { h: "Velocity and acceleration", b: "**Velocity v = Δx ÷ Δt**: how much position changes per second.\n**Acceleration a = Δv ÷ Δt**: how much velocity changes per second.\nIn 2D, velocity is a vector. From (0, 0) to (3, 4) in 2 s: velocity (1.5, 2) m/s, and **speed** = the vector's length = 2.5 m/s.\n0 → 2 m/s in 4 s → a = 0.5 m/s².", code: "import math\nvx, vy = 3 / 2, 4 / 2\nprint(vx, vy)              # 1.5 2.0\nprint(math.hypot(vx, vy))  # 2.5 (speed)" },
      { h: "Computers simulate motion in small steps", b: "Simulators and odometry compute in tiny time steps **dt**:\n① update velocity from acceleration, ② update position from velocity.\nThis is the **Euler method**. The smaller dt is, the more accurate it gets.", code: "dt = 0.1\nx, v, a = 0.0, 0.0, 0.5\nfor step in range(40):   # 4 seconds\n    v = v + a * dt\n    x = x + v * dt\nprint(round(x, 2), round(v, 2))   # 4.1 2.0", tip: "The exact answer is x = ½·a·t² = ½ × 0.5 × 4² = 4 m. With dt = 0.01 you get 4.01 m, much closer." }
    ],
    quiz: [
      { q: "A robot travels 12 m in 4 s. What is its average velocity in m/s?", ex: "12 ÷ 4 = **3 m/s**." },
      { q: "How many m/s is 54 km/h?", ex: "54 ÷ 3.6 = **15 m/s**." },
      { q: "A robot goes 4 m forward, then 4 m back. Its displacement is…", o: ["0 m", "8 m", "4 m", "-4 m"], ex: "It's back where it started, so the change in position is **0**. The distance travelled is 8 m, though." },
      { q: "A car driving at a constant 20 m/s has zero acceleration.", ex: "If velocity **doesn't change**, acceleration is 0." },
      { q: "Write it yourself: take a start position x0, an end position x1 (m) and the time taken dt (s), and return the average velocity (m/s).", code: "def avg_velocity(x0, x1, dt):\n    return 0\n", sol: "def avg_velocity(x0, x1, dt):\n    return (x1 - x0) / dt", ex: "Velocity = displacement ÷ time. Going backwards gives a **negative** number. That means it has a direction." }
    ],
    mission: "In the Python playground, change the Euler simulation to dt = 0.01 and 400 steps. How close does x get to 4 m?"
  },
  m5l2: {
    title: "Newton's laws and friction",
    learn: [
      { h: "F = m·a: force makes acceleration", b: "**Force F (newtons, N) = mass m (kg) × acceleration a (m/s²)**.\nWith the same force, a heavier thing speeds up less.\nTo accelerate a 20 kg robot at 0.5 m/s² you need 20 × 0.5 = **10 N**.\nZero force means zero acceleration: a thing at rest stays at rest, and a moving thing keeps the same velocity (**inertia**).", code: "m = 20     # kg\na = 0.5    # m/s^2\nF = m * a\nprint(F)   # 10.0 N" },
      { h: "Free-body diagrams: draw forces as arrows", b: "Draw one object, and draw **every** force on it as an arrow.\n• **Gravity** m·g (down, g = 9.81 m/s²)\n• **Normal force** (the floor pushing up)\n• **Motor push**\n• **Friction** (against the motion)\nThe sum of all forces, the **net force**, is the F in F = m·a." },
      { h: "Friction = μ × normal force", b: "On a flat floor, friction ≈ **μ × m × g**. μ (mu) is the friction coefficient.\n20 kg robot, μ = 0.1 → friction 0.1 × 20 × 9.81 ≈ **19.6 N**.\nSo to accelerate at 0.5 m/s², the motors must give 10 + 19.6 ≈ **29.6 N**.\nAsk for more force than the wheels can grip with and the **wheels slip**: a common reason odometry drifts.", code: "m, a, mu, g = 20, 0.5, 0.1, 9.81\nfriction = mu * m * g\nmotor = m * a + friction\nprint(round(friction, 1), round(motor, 1))   # 19.6 29.6", tip: "On a wet floor or oily steel plate (steelworks!), μ drops sharply. That's why the same command can make a robot slip." }
    ],
    quiz: [
      { q: "How many N of net force does it take to accelerate a 10 kg object at 2 m/s²?", ex: "F = m·a = 10 × 2 = **20 N**." },
      { q: "Pushing with the same force, if the mass doubles, the acceleration…", o: ["halves", "doubles", "stays the same", "quadruples"], ex: "a = F ÷ m. Twice the mass means **half** the acceleration." },
      { q: "Which way does friction point?", o: ["Against the motion", "With the motion", "Always down", "Always up"], ex: "Friction acts to **resist motion**." },
      { q: "If the net force on a robot is 0, the robot must be standing still.", ex: "It could also **keep moving** at the same velocity (inertia). Net force 0 means acceleration 0." },
      { q: "The main reason robot wheels spin on an oily floor is…", o: ["the friction coefficient μ is small", "gravity gets weaker on oily floors", "the robot's mass went up a lot", "the motor voltage rose too high"], ex: "A small μ lowers the **maximum force** the wheels can push the floor with." }
    ],
    mission: "Look up your robot's weight (or any robot's), and compute the force needed to accelerate it at 0.3 m/s² with μ = 0.1."
  },
  m5l3: {
    title: "Work, energy and power",
    learn: [
      { h: "Two kinds of energy", b: "**Kinetic energy** KE = ½·m·v²: the energy a moving thing has (unit **J, joules**).\n**Potential energy** PE = m·g·h: the energy a raised thing has.\nTwice the speed means **four times** the kinetic energy. That's why a fast robot is much more dangerous in a collision.", code: "m, v = 20, 2          # 20 kg, 2 m/s\nKE = 0.5 * m * v ** 2\nprint(KE)             # 40.0 J\nm, g, h = 2, 9.81, 1.5\nprint(round(m * g * h, 2))   # 29.43 J (lifting 2 kg by 1.5 m)" },
      { h: "Power = energy used per second", b: "**Power P (watts, W) = force F × velocity v**.\nPushing with 30 N while moving at 1.5 m/s: P = 45 W.\n1 W = 1 J per second. A motor rating (say 100 W) is this number.", code: "F, v = 30, 1.5\nprint(F * v)   # 45.0 W" },
      { h: "How many hours will the battery last?", b: "Battery energy (Wh) = **voltage (V) × capacity (Ah)**.\n24 V, 10 Ah → 240 Wh. At an average 60 W: 240 ÷ 60 = **4 hours**.\nIn reality it's shorter: motor efficiency, computer and sensor power, and the cold.", code: "V, Ah, P = 24, 10, 60\nWh = V * Ah\nprint(Wh, Wh / P)   # 240 4.0 (hours)", tip: "If a field robot's battery drains faster than expected, suspect slopes, friction (floor condition), and always-on computer and camera power first." }
    ],
    quiz: [
      { q: "What is the kinetic energy in J of a 4 kg object moving at 3 m/s?", ex: "½ × 4 × 3² = **18 J**." },
      { q: "If a robot's speed doubles, its kinetic energy is…", o: ["four times", "twice", "the same", "half"], ex: "It goes with v², so **2² = 4 times**." },
      { q: "Pushing with 50 N at 2 m/s, what is the power in W?", ex: "P = F × v = 50 × 2 = **100 W**." },
      { q: "A 48 V, 20 Ah battery powers an average 120 W load. How many hours does it last?", ex: "48 × 20 = 960 Wh, 960 ÷ 120 = **8 hours**." },
      { q: "Lifting the same box twice as high doubles its potential energy.", ex: "PE = m·g·h. It is **proportional** to h." }
    ],
    mission: "Find your robot's (or an e-scooter's) battery voltage and capacity, compute the Wh, and compare with its run time to work out the average power."
  },
  m5l4: {
    title: "Rotation and torque",
    learn: [
      { h: "Angular velocity and wheels", b: "Rotation speed is measured as **angular velocity ω (rad/s)**. One turn = 2π rad.\n**rpm → rad/s**: × 2π ÷ 60. 60 rpm = 2π ≈ 6.28 rad/s.\nSpeed at the wheel's edge = **v = ω × r**. A 0.1 m radius wheel at 60 rpm gives v ≈ 0.63 m/s.", code: "import math\nrpm, r = 60, 0.1\nw = rpm * 2 * math.pi / 60\nprint(round(w, 2), round(w * r, 3))   # 6.28 0.628" },
      { h: "Torque = turning force", b: "**Torque τ (N·m) = distance r × force F** (when the force is perpendicular to the arm).\nThe same force turns things more easily when applied **further out**. That's why a longer wrench loosens a bolt more easily.\nHolding 2 kg at the end of a 0.5 m robot arm held horizontal: F = 2 × 9.81 = 19.6 N, τ = 0.5 × 19.6 ≈ **9.8 N·m**.", code: "r, m, g = 0.5, 2, 9.81\ntau = r * m * g\nprint(round(tau, 2))   # 9.81 N·m" },
      { h: "Gears trade speed for torque", b: "A 10:1 gearbox makes **speed 1/10** and **torque 10 times** (ignoring losses).\nThat's how a small, fast motor plus a gearbox moves a heavy arm.\n**Power stays the same**: P = τ × ω. Make one bigger and the other gets smaller.", tip: "When sizing a robot arm motor: torque is largest when the arm is **stretched out horizontally**. Calculate for that pose." }
    ],
    quiz: [
      { q: "A 30 N force is applied perpendicular at 0.2 m from the pivot. What is the torque in N·m?", ex: "τ = r × F = 0.2 × 30 = **6 N·m**." },
      { q: "A wheel of radius 0.1 m spins at 10 rad/s. The robot's speed is…", o: ["1 m/s", "10 m/s", "0.1 m/s", "100 m/s"], ex: "v = ω × r = 10 × 0.1 = **1 m/s**." },
      { q: "Adding a 10:1 gearbox, the output torque…", o: ["becomes 10 times larger", "becomes 1/10", "stays the same", "becomes 100 times larger"], ex: "Speed drops to 1/10, and in exchange torque is **10 times** larger." },
      { q: "When a robot arm holds the same object, the further it reaches out horizontally, the more shoulder torque it needs.", ex: "The **horizontal distance r** to the object grows, so τ = r × F grows." },
      { q: "120 rpm is about how many rad/s?", o: ["12.6", "2.0", "120", "754"], ex: "120 × 2π ÷ 60 = 4π ≈ **12.6 rad/s**." }
    ],
    mission: "Find your robot's wheel radius and the motor's maximum rpm, compute the top speed, and compare it with the spec sheet's top speed."
  }
});
