// World 6 · English
LP.en({
  u6: { title: "Robot Fundamentals", why: "Sensors, cameras, transforms and control: the big picture of what your company builds" },
  u6l1: {
    title: "What is a robot made of?",
    learn: [
      { h: "Three kinds of parts", b: "**Sensors**: senses that feel the world (eyes, ears)\n**Computer (brain)**: decides\n**Actuators**: muscles that move (motors, grippers)" },
      { h: "Sense-Plan-Act, again", b: "**Sense**: recognize the surroundings with cameras and lidar (perception)\n**Plan**: plan paths, decide actions (planning)\n**Act**: command the motors (control)\nCompanies often split teams along these lines, like a 'perception team' and a 'control team'." },
      { h: "Degrees of freedom (DOF)", b: "**Degrees of freedom**: the number of independent directions something can move.\nAn object floating in the air: 6 DOF (move along x, y, z + rotate roll, pitch, yaw)\nA 6-axis robot arm: 6 joints = 6 DOF", tip: "The sensor that measures how far a motor has turned is an **encoder**. It sits next to the motor." }
    ],
    quiz: [
      { q: "Which of these is an **actuator**?", o: ["Wheel motor", "Camera", "IMU", "Lidar"], ex: "Parts that create motion are actuators. The rest are sensors." },
      { q: "Finding people in camera images belongs to which stage?", o: ["Perception (Sense)", "Control (Act)", "Planning (Plan)", "Localization (Map)"], ex: "Seeing and understanding is **perception**." },
      { q: "How many degrees of freedom does a drone moving freely in the air have?", ex: "3 translations (x, y, z) + 3 rotations (roll, pitch, yaw) = **6**." },
      { q: "Which sensor measures how far a motor has turned?", o: ["Encoder", "Lidar", "IMU", "GPS receiver"], ex: "Wheel encoders estimate **how far it has traveled**." },
      { q: "Robot software can be thought of in Sense, Plan and Act stages.", ex: "In ROS 2, nodes are often split along these stages too." }
    ],
    mission: "List every sensor and actuator on a robot (or product) at your company."
  },
  u6l2: {
    title: "Meet the sensors",
    learn: [
      { h: "Sensors that see", b: "**Camera (RGB)**: color and shape. Cheap and information-rich, but no distance.\n**Depth camera**: a distance per pixel. Stereo, ToF or structured light.\n**Lidar**: measures distances around it with lasers. Accurate but expensive. The output is a **point cloud**." },
      { h: "Sensors that feel", b: "**IMU**: accelerometer + gyroscope. Tilt and rotation speed. Your phone's screen rotation uses an IMU!\n**Encoders**: how much wheels and joints turn\n**Ultrasonic and infrared**: distance to nearby obstacles (robot vacuums)" },
      { h: "Sensor fusion", b: "Every sensor has strengths and weaknesses. Combining several so they cover each other's weak spots is **sensor fusion**.\nExample: encoders (accurate short-term) + IMU (accurate rotation) + camera (position correction)", tip: "**Timestamps** matter for sensor data. If the times don't line up, you can't combine them." }
    ],
    quiz: [
      { q: "Which sensor gives a **distance value** for every pixel?", o: ["Depth camera", "Regular RGB camera", "IMU (inertial sensor)", "Wheel encoder"], ex: "RGB gives only color; a depth camera adds **distance**." },
      { q: "What does a lidar mainly output?", o: ["A point cloud", "Color photos", "Sound files", "Text"], ex: "A collection of (x, y, z) points = a **point cloud**." },
      { q: "Which sensor tells whether the robot is tilted and how fast it's turning?", o: ["IMU", "Camera", "Lidar", "Encoder"], ex: "**IMU** = accelerometer + gyro." },
      { q: "What do you call combining several sensors for a more accurate estimate?", o: ["Sensor fusion", "Sensor calibration", "Sensor reset", "Sensor compression"], ex: "**Sensor fusion**. The Kalman filter is the classic tool." },
      { q: "With a single regular RGB camera, it's hard to know the exact distance to an object directly.", ex: "That's why we use stereo, depth cameras or AI depth estimation." }
    ],
    mission: "Find the resolution, FPS and depth method in your work camera's spec sheet (TE-EV1 or similar)."
  },
  u6l3: {
    title: "Camera basics",
    learn: [
      { h: "Resolution, FPS, channels", b: "**Resolution**: the number of pixels. 1920×1080 = 1920 wide, 1080 tall.\n**FPS**: frames per second. 30 FPS = 30 images a second.\n**Channels**: color has 3 (R, G, B); grayscale has 1." },
      { h: "The pinhole camera model", b: "A camera **projects** the 3D world onto a 2D image.\n**Focal length (fx, fy)**: how much it magnifies\n**Principal point (cx, cy)**: the image center\nThe 3×3 matrix of these values is the **intrinsics (K)**." },
      { h: "Calibration", b: "Lenses bend images (**distortion**, especially wide-angle).\nShooting a checkerboard from many angles to compute the intrinsics and distortion coefficients is **calibration**.\nWhere the camera sits on the robot (position and orientation) is the **extrinsics**.", tip: "In ROS, the `camera_info` topic carries K, the distortion coefficients and more." }
    ],
    quiz: [
      { q: "How many images does a 30 FPS camera take per second?", o: ["30", "1", "3", "300"], ex: "**Frames Per Second**." },
      { q: "How many numbers are in a 640×480 color (3-channel) image?", ex: "640 × 480 × 3 = **921,600**. At 1 byte each, about 0.9 MB!" },
      { q: "Which matrix holds the camera's focal length and image center?", o: ["Intrinsics K", "Extrinsics", "Rotation matrix", "Identity matrix"], ex: "**K = [[fx,0,cx],[0,fy,cy],[0,0,1]]**." },
      { q: "Where and in which direction the camera is mounted on the robot is…", o: ["the extrinsics", "the intrinsics", "the FPS", "the resolution"], ex: "**Extrinsics** = the camera's position and orientation." },
      { q: "Checkerboard patterns are commonly used for camera calibration.", ex: "Their corner positions are known exactly, which makes the math easy." }
    ],
    mission: "Search your work camera code for words like `camera_info`, `intrinsic`, `fx` and `distortion`."
  },
  u6l4: {
    title: "TF: coordinate transforms",
    learn: [
      { h: "Why transforms are needed", b: "The camera says 'cup 1 m in front of me' (**camera frame**).\nThe robot arm needs 'where is it relative to my shoulder?' (**base frame**).\nRe-expressing the same cup's coordinates in another frame is a **transform**." },
      { h: "Common ROS frames", b: "**map**: the map (fixed, the whole world)\n**odom**: relative to the starting point (smooth but drifts slowly)\n**base_link**: the robot body's center\n**camera_link**: where the camera is\nThey connect as a **tree**: map → odom → base_link → camera_link" },
      { h: "The tf2 library", b: "ROS 2's **tf2** keeps track of how frames relate over time.\nAsk 'convert this point seen in camera_link into map', and it does the math.", code: "ros2 run tf2_ros tf2_echo base_link camera_link\nros2 run tf2_tools view_frames   # TF tree as a PDF", tip: "The TF error 'Could not transform... frame does not exist' is usually a typo in a frame name or a frame that isn't being published." }
    ],
    quiz: [
      { q: "What frame name does ROS commonly use for the robot body's center?", ex: "**base_link** = the robot body frame." },
      { q: "Order the TF tree from the biggest (fixed world) down.", ex: "World → driving history → robot body → sensor." },
      { q: "For the robot arm to use an object position found by the camera…", o: ["Transform camera frame → base frame", "Zoom into the image and detect again", "Raise the FPS to detect more often", "Use the camera coordinates as they are"], ex: "The frames differ, so a **transform** is required." },
      { q: "The odom frame can slowly accumulate error over time.", ex: "Wheel slip and such cause **drift**. The map frame corrects it." },
      { q: "Which ROS 2 library manages transforms between frames?", ex: "**tf2** (transform 2)." }
    ],
    mission: "Find the frame names (`_link`, `_frame`) in your work robot's URDF or launch files and draw its TF tree."
  },
  u6l5: {
    title: "Control: PID, and finding where I am",
    learn: [
      { h: "PID = getting the shower temperature right", b: "The difference between target and current temperature = the **error**.\n**P (proportional)**: big difference, big turn of the knob\n**I (integral)**: short for a long time, keep adding a little (removes leftover error)\n**D (derivative)**: changing too fast, brake (prevents overshoot)" },
      { h: "PID code", b: "Every control cycle, compute the error and combine the three terms.", tip: "Too big a Kp makes it **oscillate**; too small makes it **slow**. Finding the values is called **tuning**." },
      { h: "Odometry and SLAM", b: "**Odometry**: estimate 'I've probably come this far' from how much the wheels turned. Errors accumulate.\n**SLAM**: Simultaneous Localization And Mapping. **Build a map while finding your own position in it.** With cameras, it's Visual SLAM." }
    ],
    quiz: [
      { q: "In PID, the **error** is…", o: ["target − current", "current × 2", "target + current", "speed / time"], ex: "How much it **falls short or overshoots**." },
      { q: "A robot keeps oscillating around the target. What do you suspect first?", o: ["Kp is too large", "Kp is too small", "Camera resolution", "Battery color"], ex: "A large P **overreacts**, overshooting back and forth. Raising D also helps." },
      { q: "Which PID term acts as 'brake if it's changing too fast'?", o: ["D (derivative)", "P (proportional)", "I (integral)", "None"], ex: "**D** reacts to the rate of change." },
      { q: "What two things does SLAM do at once?", o: ["Build a map and find its own position", "Avoid obstacles and control speed", "Take pictures and recognise objects", "Plan a path and drive the motors"], ex: "**Localization + Mapping**." },
      { q: "Driving for a long time on wheel odometry alone accumulates more and more error.", ex: "Small errors like slipping **accumulate (drift)**, so cameras and lidar correct it." }
    ],
    mission: "Search your work code for `Kp`, `pid` and `odom`. Where are they used?"
  }
});
