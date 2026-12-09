// World 13 · English
LP.en({
  u13: { title: "ROS 2 in Depth", why: "Go from someone who uses ROS 2 to someone who knows why it isn't working" },
  u13l1: {
    title: "QoS: the real reason messages don't arrive",
    learn: [
      { h: "QoS = a delivery promise", b: "Every topic has a promise about how messages are delivered.\n**Reliability**: `RELIABLE` (must arrive, with resends) vs `BEST_EFFORT` (fast, losses OK)\n**History/Depth**: how many to keep queued\n**Durability**: `VOLATILE` (from now on) vs `TRANSIENT_LOCAL` (late subscribers also get the last value)" },
      { h: "Mismatched promises = no connection", b: "If the publisher is `BEST_EFFORT` and the subscriber demands `RELIABLE`, **they never connect**. There's no loud error, so you get 'the topic exists but no messages arrive'.\nCamera and lidar drivers usually publish `BEST_EFFORT` (the sensor data profile).", code: "ros2 topic info /thermal/image -v   # check QoS on both sides" },
      { h: "Matching it in code", b: "When subscribing to sensor topics, matching the **sensor data profile** is the safe choice.\nTopics published once, like `/map`, are `TRANSIENT_LOCAL`, so nodes started later still get them." }
    ],
    quiz: [
      { q: "`ros2 topic list` shows the camera topic, but your node never receives a message. What do you suspect first?", o: ["QoS mismatch (BEST_EFFORT vs RELIABLE)", "A typo in the topic name (upper/lower case)", "The node's CPU is too busy to receive", "The two sides use different ROS_DOMAIN_IDs"], ex: "If the topic is listed, the name is probably right. Compare **QoS** with `ros2 topic info -v`." },
      { q: "A BEST_EFFORT publisher connects to a RELIABLE subscriber.", ex: "If the subscriber demands a stronger promise, **they don't connect**. The reverse (RELIABLE publisher, BEST_EFFORT subscriber) works." },
      { q: "Which Durability lets a node started later still get the last map?", ex: "With TRANSIENT_LOCAL the publisher **keeps the last value** and hands it to new subscribers." },
      { q: "The rclpy profile for sensor topics: `qos_profile_sensor___`", ex: "`qos_profile_sensor_data`: BEST_EFFORT with a small depth." },
      { q: "Show a topic's publishers, subscribers and their QoS: `ros2 topic info /cam -___`", ex: "Adding `-v` (--verbose) shows QoS." }
    ],
    mission: "Pick a camera topic on a work robot, check it with `ros2 topic info -v`, and write down its Reliability and Depth."
  },
  u13l2: {
    title: "tf2: the tree of coordinate frames",
    learn: [
      { h: "Every sensor has its own frame", b: "'2 m ahead' for the camera is somewhere else from the robot body's point of view.\n**tf2** keeps the relationships between frames as a tree.\nTypically: `map` → `odom` → `base_link` → `camera_link`", tip: "ROS convention (REP 103): x forward, y left, z up. A camera **optical** frame is z forward, x right, y down." },
      { h: "Fixed relationships are static", b: "A camera bolted to the body **never moves relative to it**: a static transform.\nMoving relationships (wheel odometry, `odom`→`base_link`) are published continuously." },
      { h: "tf debugging commands", code: "ros2 run tf2_ros tf2_echo base_link camera_link\nros2 run tf2_tools view_frames   # tree as a PDF", b: "'Could not transform' errors usually mean the tree is **broken**, timestamps don't line up (stale tf), or a frame name has a typo." }
    ],
    quiz: [
      { q: "A camera is fixed to the robot body. The transform between them is…", o: ["a static transform", "odometry computed every frame", "a QoS profile", "a launch parameter"], ex: "If it never changes, announce it once as **static**." },
      { q: "Order a typical tf tree from top to bottom", ex: "World → odometry → robot body → sensor." },
      { q: "In ROS, the z axis of a camera optical frame points where the camera looks.", ex: "Optical frames are z forward, x right, y down. That's why `camera_link` and `camera_optical_frame` both exist." },
      { q: "A common cause of 'Lookup would require extrapolation into the future'?", o: ["tf timestamps don't match the data time", "A frame is missing from the tf tree", "QoS is set to RELIABLE", "The two nodes run different ROS versions"], ex: "There's no tf yet for the requested time. Check clock sync, `use_sim_time` and latency." },
      { q: "The tool that prints the transform between two frames live: `ros2 run tf2_ros ___ base_link camera_link`", ex: "`tf2_echo` keeps showing translation and rotation." }
    ],
    mission: "Generate your work robot's tf tree with `view_frames` and count how many sensor frames it has."
  },
  u13l3: {
    title: "Launch files and parameters",
    learn: [
      { h: "launch = many nodes at once", b: "A robot runs dozens of nodes. A **launch file** is the script saying which nodes to start, with which settings and names." },
      { h: "Parameters = settings you change without rebuilding", b: "Don't hard-code fps, exposure or thresholds; make them **parameters**.", tip: "Inside the node, declare it first with `declare_parameter('fps', 9)` before reading it." },
      { h: "Inspect and change them live", b: "Values changed in the field are lost on restart. Save good ones with `dump` and put them in the YAML." }
    ],
    quiz: [
      { q: "You rebuild every time you change a temperature threshold. A better way?", o: ["Make it a ROS parameter managed in YAML", "Move it to a constants file and rebuild", "export an environment variable every time", "Make a separate node for each value"], ex: "**Parameters** change without a build, and even at runtime with `ros2 param set`." },
      { q: "A value changed with `ros2 param set` survives a node restart.", ex: "It only changes in memory. Save it with `param dump` and put it in the YAML." },
      { q: "Connecting the node's `image` topic to `/thermal/image` is done with launch ___.", ex: "The code stays the same; only **the wiring** changes." },
      { q: "With this YAML the node can't read fps. Which line is wrong?", ex: "ROS 2 parameter YAML needs `ros__parameters:` (with **two** underscores)." },
      { q: "Save a running node's parameters: `ros2 param ___ /thermal_node`", ex: "Save the `dump` output as YAML for the next run." }
    ],
    mission: "Open one launch file from work and make a table of its node names, parameter files and remappings."
  },
  u13l4: {
    title: "rosbag2 and debugging tools",
    learn: [
      { h: "rosbag = a black box recorder", b: "Record topics as they are and **replay them exactly** later. It's the most powerful way to reproduce a field problem at the office." },
      { h: "Topic health check", code: "ros2 topic hz /thermal/image     # actual rate in Hz?\nros2 topic echo /odom --once     # look at one value\nros2 topic bw /camera/image_raw  # bandwidth\nros2 doctor                      # environment check", b: "For 'the camera is slow', get **a number** with `hz` first. If a thermal camera that should run at 9 Hz shows 4 Hz, start looking for the bottleneck." },
      { h: "Time when replaying", b: "When you replay a bag, the data's timestamps are **in the past**. If nodes use the current clock, tf won't line up.\nSo publish the bag's clock with `--clock` and run nodes with `use_sim_time:=true` to follow it.", tip: "If you don't record `/tf_static` too, sensor frames vanish on replay." }
    ],
    quiz: [
      { q: "A detection error only happens in the field and you want to study it repeatedly at the office. Best approach?", o: ["Record a rosbag in the field and replay it", "Bring back screenshots of the screen from site", "Copy the field log files back and read them", "Log in remotely and fix it live on site"], ex: "A bag gives you **the same input** as many times as you like." },
      { q: "Measure a topic's actual rate: `ros2 topic ___ /thermal/image`", ex: "`hz` also shows the jitter (std dev)." },
      { q: "When replaying with --clock, nodes started with use_sim_time:=true follow the bag's time.", ex: "They follow the `/clock` topic, so tf and data timestamps match." },
      { q: "Replaying this bag gives 'can't transform camera' errors. Which line relates to what's missing?", ex: "`/tf_static` is missing. **Fixed transforms** like body↔camera live there." },
      { q: "What does `ros2 bag info` tell you?", o: ["Duration, message count and type per topic", "CPU usage of each node while recording", "Why messages arrived late, and QoS", "Camera calibration and the tf tree"], ex: "It shows **what and how much** is inside before you open it." }
    ],
    mission: "On your next field visit, record a 1-minute bag, check per-topic message counts with `ros2 bag info`, and work out the camera's Hz."
  }
});
