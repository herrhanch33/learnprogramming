// World 7 · English
LP.en({
  u7: { title: "ROS 2 Basics", why: "The common language of robot software, and the key to reading your work code" },
  u7l1: {
    title: "What is ROS 2?",
    learn: [
      { h: "A group chat for robot programs", b: "**ROS (Robot Operating System)** isn't really an OS. It's **a set of tools (middleware) that lets robot programs exchange data**.\nThe camera program, the detection program and the motor program run separately and talk to each other." },
      { h: "Node = a program that does one job", b: "A **node** is a small program with one role.\nExamples: `camera_driver`, `person_detector`, `motor_controller`\nSmall pieces are easier to fix and to reuse on other robots." },
      { h: "What's special about ROS 2", b: "The successor to ROS 1. It communicates over **DDS**, so nodes find each other without a master.\nReleases (distros) have names: Humble, Jazzy and so on (alphabetical).\n**Workspace**: put packages in `ros2_ws/src/` and build them.", tip: "Every terminal needs `source /opt/ros/<distro>/setup.bash` for ros2 commands to work. That's the culprit behind 'ros2: command not found'!" }
    ],
    quiz: [
      { q: "What best describes ROS?", o: ["Middleware and tools that let robot programs talk", "A robot operating system like Windows or Ubuntu", "A hardware brand that makes arms and wheels", "A programming language made just for robots"], ex: "It's called an OS, but it's really **middleware + tools**." },
      { q: "In ROS, what's the unit for 'a program that does one job'?", o: ["Node", "Topic", "Package", "Launch"], ex: "A **node** is the unit you run." },
      { q: "You see `ros2: command not found`. What do you do first?", o: ["source the ROS setup.bash", "Reinstall ROS from scratch", "Upgrade Python to the newest", "Run it once more with sudo"], ex: "Load the environment with something like `source /opt/ros/humble/setup.bash`." },
      { q: "Splitting ROS 2 nodes into small functions makes reuse and debugging easier.", ex: "You can keep the camera node and swap only the detector node." },
      { q: "Which folder structure holds and builds ROS 2 packages?", o: ["A workspace (ros2_ws/src)", "Your home folder (~/ directly)", "The system folder (/opt/ros)", "The temp folder (/tmp)"], ex: "Usually `~/ros2_ws/src/your_packages`." }
    ],
    mission: "Find your company's ROS workspace and list the package names in `src/`."
  },
  u7l2: {
    title: "Topics: radio broadcasts",
    learn: [
      { h: "Topic = a radio channel", b: "A **topic** is a named data channel, e.g. `/camera/image_raw`.\n**Publisher**: the side that broadcasts\n**Subscriber**: the side that listens\nThe station doesn't need to know who's listening, and there can be many listeners." },
      { h: "An example flow", b: "Data flows from node to node through topics.", code: "[camera_driver] --/image_raw--> [detector] --/detections--> [planner]\n                       \\\n                        --> [rviz2 display]", tip: "One topic can have **many** publishers and subscribers." },
      { h: "Data that keeps flowing", b: "Topics are perfect for **continuous data**: camera images, lidar scans, velocity commands.\nIt's 'send and done', **with no reply**. If you need a reply, use a service (two lessons ahead).\n**QoS**: delivery quality settings. Images: 'only the latest matters' (best effort). Commands: 'must arrive' (reliable)." }
    ],
    quiz: [
      { q: "Which side **sends** data on a topic?", ex: "**publish** = to broadcast." },
      { q: "A topic can have only one subscriber.", ex: "Many nodes can subscribe to the same topic **at the same time**." },
      { q: "Which kind of communication suits continuous data like camera images?", o: ["Topic", "Service", "Parameter", "Email"], ex: "Continuous stream = **topic**." },
      { q: "What characterizes topic communication?", o: ["Send and done, no reply", "Every request gets a reply", "Can only send once", "Saved only to files"], ex: "**One-way**." },
      { q: "The camera node publishes `/image_raw` but the detector receives nothing. What's most worth checking?", o: ["That topic names match exactly and QoS is compatible", "Whether the camera resolution is too high", "Whether the detector uses the right Python version", "Whether both nodes live in the same folder"], ex: "Name typos, namespaces and **QoS mismatches** are the big three." }
    ],
    mission: "List the running topics with `ros2 topic list`. If there's an image topic, check its FPS with `ros2 topic hz <topic>`!"
  },
  u7l3: {
    title: "Message types",
    learn: [
      { h: "Message = a fixed form", b: "Data sent on a topic follows a **fixed form (message type)**.\nSender and receiver must use **the same type**." },
      { h: "Messages you'll see a lot", b: "`sensor_msgs/msg/Image` camera image\n`sensor_msgs/msg/CameraInfo` camera intrinsics\n`sensor_msgs/msg/PointCloud2` 3D points\n`geometry_msgs/msg/Twist` velocity command (linear, angular)\n`geometry_msgs/msg/PoseStamped` position + orientation + time\n`std_msgs/msg/String` plain text" },
      { h: "Header: when, and relative to what", b: "Most sensor messages have a **header**.\n`stamp`: when it was captured (timestamp)\n`frame_id`: which coordinate frame it's in (e.g. `camera_optical_frame`)", code: "ros2 interface show geometry_msgs/msg/Twist\n# Vector3 linear   (x: forward/back speed)\n# Vector3 angular  (z: turning speed)", tip: "The standard topic for driving a mobile robot is `/cmd_vel` (type Twist)." }
    ],
    quiz: [
      { q: "The standard message type for camera images?", ex: "**sensor_msgs** holds the sensor-related messages." },
      { q: "Which type sends 'forward 0.5 m/s, turn 0.2 rad/s' to a robot?", ex: "**Twist** = linear + angular velocity." },
      { q: "What does `frame_id` in a message header tell you?", o: ["Which coordinate frame the data is in", "The name of the node that sent it", "The sequence number of the message", "The topic the message goes to"], ex: "It's the key link to TF." },
      { q: "Which command shows a message type's structure? (ros2 interface ___ type_name)", ex: "`ros2 interface show sensor_msgs/msg/Image`." },
      { q: "If publisher and subscriber use different message types, they're converted automatically.", ex: "Different types **don't connect**." }
    ],
    mission: "Run `ros2 interface show sensor_msgs/msg/Image` and find the height, width, encoding and data fields."
  },
  u7l4: {
    title: "Services and actions",
    learn: [
      { h: "Service = a phone call", b: "A **service**: send a request, get a response.\nFor things that finish quickly. Example: 'change the camera setting' → 'done'" },
      { h: "Action = parcel tracking", b: "An **action** is for long tasks: **goal** → ongoing **feedback** → **result**. You can also **cancel** it midway.\nExample: 'go over there' → '50% of the way' → 'arrived!'\nNav2's `navigate_to_pose` is the classic example." },
      { h: "Parameters = settings", b: "A **parameter** is a node setting you can change without touching code.\nExamples: camera FPS, detection threshold", tip: "Summary: continuous data → topic / short request-response → service / long-running goal → action / settings → parameter" }
    ],
    quiz: [
      { q: "You want to tell the robot 'go to the kitchen' and get progress updates. Use…", o: ["an action", "a topic", "a service", "a parameter"], ex: "Long-running, with feedback and cancel = **action**." },
      { q: "Asking once and getting an answer, like 'what's the battery level?', is…", o: ["a service", "an action", "a topic", "a launch file"], ex: "Short request-response = **service**." },
      { q: "To change the detection threshold without editing code…", o: ["use a parameter", "use a topic", "write a new node", "recompile"], ex: "**Parameters** can even change while running." },
      { q: "What do only actions have?", o: ["Ongoing feedback and cancel", "No reply", "Many publishers at once", "Image-only transport"], ex: "goal → **feedback** → result, plus **cancel**." },
      { q: "To send lidar scans 10 times per second, use…", o: ["a topic", "a service", "an action", "a parameter"], ex: "Continuous data is a **topic**." }
    ],
    mission: "Use `ros2 param list` to see your work camera node's parameters and note what you can configure."
  },
  u7l5: {
    title: "Reading an rclpy node",
    learn: [
      { h: "Skeleton of a publisher node", b: "A timer calls `tick` regularly, and `tick` publishes a message.", tip: "`10` is the **queue depth**: keep up to 10 pending messages." },
      { h: "A subscriber node", b: "Every time a message arrives, the **callback** function is called automatically.", code: "class Listener(Node):\n    def __init__(self):\n        super().__init__('listener')\n        self.sub = self.create_subscription(\n            String, 'chatter', self.on_msg, 10)\n\n    def on_msg(self, msg):\n        self.get_logger().info(f'got: {msg.data}')" },
      { h: "Running it: init → spin → shutdown", b: "`spin` means 'stay awake and handle callbacks as they come'." }
    ],
    quiz: [
      { q: "How often does `self.create_timer(0.5, self.tick)` call tick?", o: ["Every 0.5 s (2 Hz)", "Every 5 s (0.2 Hz)", "0.5 times per second", "Just once, at start-up"], ex: "A 0.5 s period = **twice a second**." },
      { q: "What's the function called that runs automatically when a message arrives at a subscriber?", o: ["Callback", "Constructor", "Main function", "spin"], ex: "'**Call me back** when it arrives.'" },
      { q: "What does `rclpy.spin(node)` do?", o: ["Keeps the node alive and handles callbacks", "Runs the node once and exits right away", "Creates the node again in a new thread", "Fires the timer exactly once"], ex: "Without spin, the node **ends immediately**." },
      { q: "Put the steps for running a node in order.", ex: "**init → create node → spin → shutdown**." },
      { q: "No message gets published. Which line is the problem?", ex: "`publish` is never **called**. It should be `self.pub.publish(msg)`." }
    ],
    mission: "Search your work code for `create_subscription` and read which topic it subscribes to and what the callback does."
  },
  u7l6: {
    title: "The ROS 2 toolbox",
    learn: [
      { h: "The ros2 CLI", b: "`ros2 node list` running nodes\n`ros2 topic list` topics\n`ros2 topic echo /t` show the content\n`ros2 topic hz /t` how many per second?\n`ros2 topic info /t` who publishes and subscribes\n`ros2 run package executable` run one node" },
      { h: "Launch and build", b: "**Launch file**: start several nodes with their parameters **all at once**.\n`ros2 launch package file.launch.py`\n**colcon**: the workspace build tool." },
      { h: "rviz2 and rosbag", b: "**rviz2**: a visualizer that shows images, point clouds and TF in 3D.\n**rosbag2**: **record topics and replay them**. Debug at your desk without the robot!", tip: "Forget `source install/setup.bash` after building and the code you just changed won't be used." }
    ],
    quiz: [
      { q: "Which command checks how many times per second a topic is published? (ros2 topic ___ /image_raw)", ex: "**hz** = hertz, times per second." },
      { q: "To start 5 nodes with their settings at once…", o: ["a launch file", "5 terminals", "rosbag", "rviz2"], ex: "`ros2 launch` is the answer." },
      { q: "Which tool records camera data in the field so you can replay it at the office?", ex: "**ros2 bag record / play**." },
      { q: "Which tool builds a ROS 2 workspace?", ex: "`colcon build`." },
      { q: "After colcon build, you need `source install/setup.bash` to use the newly built packages.", ex: "Do it every time you open a new terminal." }
    ],
    mission: "Run `ros2 node list`, `ros2 topic list` and `ros2 topic hz` on a work robot or on turtlesim (`ros2 run turtlesim turtlesim_node`)."
  }
});
