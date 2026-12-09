// 월드 7 · ROS 2 입문
LP.unit({
  id: "u7", icon: "🛰️", title: "ROS 2 입문", en: "ROS 2 Basics",
  why: "로봇 소프트웨어의 공용어. 회사 코드를 읽기 위한 열쇠",
  lessons: [
    {
      id: "u7l1", title: "ROS 2가 뭐야?", en: "What is ROS 2",
      learn: [
        { h: "로봇 프로그램들의 단체 대화방", b: "**ROS(Robot Operating System)**는 OS가 아니라, 로봇 프로그램들이 **서로 데이터를 주고받게 해주는 도구 모음(middleware)**이에요.\n카메라 프로그램, 탐지 프로그램, 모터 프로그램이 따로 돌면서 대화해요." },
        { h: "노드 = 한 가지 일을 하는 프로그램", b: "**노드(node)**: 한 가지 역할을 하는 작은 프로그램.\n예: `camera_driver`, `person_detector`, `motor_controller`\n작게 나누면 고치기 쉽고, 다른 로봇에 재사용하기도 쉬워요." },
        { h: "ROS 2의 특징", b: "ROS 1의 다음 버전. 통신에 **DDS**를 써서 마스터 없이 서로 찾아요.\n배포판(distro) 이름이 있어요: Humble, Jazzy 등 (알파벳 순).\n**워크스페이스(workspace)**: `ros2_ws/src/` 안에 패키지들을 넣고 빌드해요.", tip: "터미널마다 `source /opt/ros/<distro>/setup.bash`를 해야 ros2 명령어가 동작해요. 'ros2: command not found'의 범인!" }
      ],
      quiz: [
        { t: "mc", q: "ROS의 정체로 가장 알맞은 것은?", o: ["로봇 프로그램끼리 통신하게 해주는 미들웨어와 도구", "Windows나 Ubuntu 같은 로봇 전용 운영체제", "로봇 팔과 바퀴를 만드는 하드웨어 브랜드", "로봇을 위해 새로 만든 프로그래밍 언어"], a: 0, ex: "이름은 OS지만 실제로는 **middleware + tools**." },
        { t: "mc", q: "ROS에서 '한 가지 역할을 하는 프로그램' 단위는?", o: ["노드(node)", "토픽(topic)", "패키지(package)", "런치(launch)"], a: 0, ex: "**node**가 실행 단위예요." },
        { t: "mc", q: "`ros2: command not found`가 나오면 가장 먼저 할 일은?", o: ["ROS 환경 setup.bash를 source 하기", "ROS를 처음부터 다시 설치하기", "Python을 최신 버전으로 올리기", "sudo를 붙여서 한 번 더 실행하기"], a: 0, ex: "`source /opt/ros/humble/setup.bash` 같은 명령으로 환경을 불러와요." },
        { t: "tf", q: "ROS 2 노드는 기능을 잘게 나눌수록 재사용과 디버깅이 쉬워진다.", a: true, ex: "카메라 노드는 그대로 두고 탐지 노드만 바꿔 끼울 수 있어요." },
        { t: "mc", q: "ROS 2 패키지들을 넣고 빌드하는 폴더 구조는?", o: ["워크스페이스 (ros2_ws/src)", "홈 폴더 (~/ 바로 아래)", "시스템 폴더 (/opt/ros)", "임시 폴더 (/tmp)"], a: 0, ex: "보통 `~/ros2_ws/src/패키지들`." }
      ],
      mission: "회사 ROS 워크스페이스 폴더를 찾아 `src/` 안에 어떤 패키지들이 있는지 이름을 적어보세요."
    },
    {
      id: "u7l2", title: "토픽: 라디오 방송", en: "Topics · Pub/Sub",
      learn: [
        { h: "토픽 = 라디오 채널", b: "**토픽(topic)**은 이름 붙은 데이터 채널이에요. 예: `/camera/image_raw`\n**Publisher(발행자)**: 방송하는 쪽\n**Subscriber(구독자)**: 듣는 쪽\n방송국은 누가 듣는지 몰라도 되고, 청취자는 여러 명일 수 있어요." },
        { h: "흐름 예시", b: "", code: "[camera_driver] --/image_raw--> [detector] --/detections--> [planner]\n                       \\\n                        --> [rviz2 화면]", tip: "한 토픽에 publisher도 subscriber도 **여러 개** 있을 수 있어요." },
        { h: "계속 흘러가는 데이터", b: "토픽은 **연속 데이터**에 딱이에요: 카메라 이미지, LiDAR 스캔, 속도 명령.\n'보내고 끝'이라 **답장은 없어요**. 답장이 필요하면 서비스(다다음 레슨)를 써요.\n**QoS**: 통신 품질 설정. 이미지는 '최신 것만 중요'(best effort), 명령은 '꼭 전달'(reliable)." }
      ],
      quiz: [
        { t: "mc", q: "토픽에 데이터를 **보내는** 쪽은?", o: ["Publisher", "Subscriber", "Server", "Launcher"], a: 0, ex: "**publish** = 발행하다." },
        { t: "tf", q: "하나의 토픽은 subscriber를 한 개만 가질 수 있다.", a: false, ex: "여러 노드가 같은 토픽을 **동시에** 구독할 수 있어요." },
        { t: "mc", q: "카메라 이미지처럼 계속 흘러가는 데이터에 적합한 통신은?", o: ["토픽", "서비스", "파라미터", "이메일"], a: 0, ex: "연속 스트림 = **토픽**." },
        { t: "mc", q: "토픽 통신의 특징은?", o: ["보내고 끝, 답장 없음", "요청하면 꼭 답장", "한 번만 보낼 수 있음", "파일로만 저장"], a: 0, ex: "**단방향(one-way)**." },
        { t: "mc", q: "카메라 노드가 `/image_raw`를 발행하지만 탐지 노드가 아무것도 못 받는다. 확인할 것으로 가장 적절한 것은?", o: ["토픽 이름이 정확히 같은지, QoS가 맞는지", "카메라 해상도가 너무 높은지", "탐지 노드의 Python 버전이 맞는지", "두 노드가 같은 폴더에 있는지"], a: 0, ex: "이름 오타, 네임스페이스, **QoS 불일치**가 3대 원인이에요." }
      ],
      mission: "`ros2 topic list`로 실행 중인 토픽 목록을 보세요. 이미지 토픽이 있다면 `ros2 topic hz <토픽>`으로 FPS 확인!"
    },
    {
      id: "u7l3", title: "메시지 타입", en: "Messages",
      learn: [
        { h: "메시지 = 정해진 양식", b: "토픽으로 보내는 데이터는 **정해진 양식(message type)**을 따라요.\n보내는 쪽과 받는 쪽이 **같은 타입**을 써야 해요." },
        { h: "자주 보는 메시지", b: "`sensor_msgs/msg/Image` 카메라 이미지\n`sensor_msgs/msg/CameraInfo` 카메라 내부 파라미터\n`sensor_msgs/msg/PointCloud2` 3D 점들\n`geometry_msgs/msg/Twist` 속도 명령 (linear, angular)\n`geometry_msgs/msg/PoseStamped` 위치+자세+시간\n`std_msgs/msg/String` 간단한 글자" },
        { h: "Header: 언제, 어느 기준", b: "센서 메시지에는 대부분 **header**가 있어요.\n`stamp`: 언제 찍었나 (타임스탬프)\n`frame_id`: 어느 좌표계 기준인가 (예: `camera_optical_frame`)", code: "ros2 interface show geometry_msgs/msg/Twist\n# Vector3 linear   (x: 앞뒤 속도)\n# Vector3 angular  (z: 회전 속도)", tip: "모바일 로봇을 움직이는 표준 토픽은 `/cmd_vel` (Twist 타입)이에요." }
      ],
      quiz: [
        { t: "mc", q: "카메라 이미지를 담는 표준 메시지 타입은?", o: ["sensor_msgs/msg/Image", "std_msgs/msg/String", "geometry_msgs/msg/Twist", "nav_msgs/msg/Path"], a: 0, ex: "**sensor_msgs**에 센서 관련 메시지들이 있어요." },
        { t: "mc", q: "로봇에게 '앞으로 0.5m/s, 회전 0.2rad/s' 명령을 보낼 때 쓰는 타입은?", o: ["Twist", "Image", "CameraInfo", "String"], a: 0, ex: "**Twist** = linear + angular 속도." },
        { t: "mc", q: "메시지 header의 `frame_id`가 알려주는 것은?", o: ["데이터가 어느 좌표계 기준인지", "메시지를 보낸 노드의 이름", "메시지가 만들어진 순서 번호", "메시지가 가는 토픽 이름"], a: 0, ex: "TF와 연결되는 핵심 정보예요." },
        { t: "type", q: "메시지 타입의 구조를 보는 명령어는? (ros2 interface ___ 타입이름)", a: ["show", "ros2 interface show"], ex: "`ros2 interface show sensor_msgs/msg/Image`." },
        { t: "tf", q: "publisher와 subscriber의 메시지 타입이 달라도 자동으로 변환되어 통신된다.", a: false, ex: "타입이 다르면 **연결되지 않아요**." }
      ],
      mission: "`ros2 interface show sensor_msgs/msg/Image`를 실행하고 height, width, encoding, data 필드를 찾아보세요."
    },
    {
      id: "u7l4", title: "서비스와 액션", en: "Services · Actions · Params",
      learn: [
        { h: "서비스 = 전화", b: "**서비스(service)**: 요청(request)하면 응답(response)이 와요.\n짧게 끝나는 일에 써요. 예: '카메라 설정 바꿔줘' → '완료'", code: "ros2 service list\nros2 service call /reset std_srvs/srv/Empty" },
        { h: "액션 = 택배 배송 추적", b: "**액션(action)**: 오래 걸리는 일. **목표(goal)** → 중간 **피드백(feedback)** → **결과(result)**. 중간에 **취소**도 가능.\n예: '저기까지 이동해' → '50% 왔어요' → '도착!'\nNav2의 `navigate_to_pose`가 대표 예." },
        { h: "파라미터 = 설정값", b: "**파라미터(parameter)**: 노드의 설정값. 코드 수정 없이 바꿀 수 있어요.\n예: 카메라 FPS, 탐지 threshold", code: "ros2 param list\nros2 param get /camera fps\nros2 param set /camera fps 15", tip: "정리: 계속 흐르는 데이터 → 토픽 / 짧은 요청·응답 → 서비스 / 오래 걸리는 목표 → 액션 / 설정 → 파라미터" }
      ],
      quiz: [
        { t: "mc", q: "로봇에게 '주방까지 가'라고 시키고 진행 상황도 받고 싶다면?", o: ["액션", "토픽", "서비스", "파라미터"], a: 0, ex: "오래 걸리고 피드백·취소가 필요 = **액션**." },
        { t: "mc", q: "'현재 배터리 잔량 알려줘'처럼 한 번 묻고 답을 받는 통신은?", o: ["서비스", "액션", "토픽", "launch"], a: 0, ex: "짧은 요청-응답 = **서비스**." },
        { t: "mc", q: "코드를 고치지 않고 탐지 threshold를 바꾸려면?", o: ["파라미터", "토픽", "새 노드 작성", "재컴파일"], a: 0, ex: "**파라미터**는 실행 중에도 바꿀 수 있어요." },
        { t: "mc", q: "액션에만 있는 특징은?", o: ["중간 피드백과 취소", "답장이 없음", "한 번에 여러 publisher", "이미지 전송 전용"], a: 0, ex: "goal → **feedback** → result, 그리고 **cancel**." },
        { t: "mc", q: "LiDAR 스캔 데이터를 초당 10번 보내려면?", o: ["토픽", "서비스", "액션", "파라미터"], a: 0, ex: "계속 흐르는 데이터는 **토픽**." }
      ],
      mission: "`ros2 param list`로 회사 카메라 노드의 파라미터를 보고, 무엇을 설정할 수 있는지 적어보세요."
    },
    {
      id: "u7l5", title: "rclpy 노드 코드 읽기", en: "Reading an rclpy Node",
      learn: [
        { h: "Publisher 노드의 뼈대", b: "", code: "import rclpy\nfrom rclpy.node import Node\nfrom std_msgs.msg import String\n\nclass Talker(Node):\n    def __init__(self):\n        super().__init__('talker')\n        self.pub = self.create_publisher(String, 'chatter', 10)\n        self.timer = self.create_timer(0.5, self.tick)\n\n    def tick(self):\n        msg = String()\n        msg.data = 'hello'\n        self.pub.publish(msg)", tip: "`10`은 **큐 크기(queue depth)**: 밀린 메시지를 최대 10개까지 보관." },
        { h: "Subscriber 노드", b: "메시지가 올 때마다 **콜백(callback)** 함수가 자동으로 불려요.", code: "class Listener(Node):\n    def __init__(self):\n        super().__init__('listener')\n        self.sub = self.create_subscription(\n            String, 'chatter', self.on_msg, 10)\n\n    def on_msg(self, msg):\n        self.get_logger().info(f'받음: {msg.data}')" },
        { h: "실행: init → spin → shutdown", b: "`spin`은 '계속 깨어 있으면서 콜백이 오면 처리해'라는 뜻이에요.", code: "def main():\n    rclpy.init()\n    node = Listener()\n    rclpy.spin(node)\n    node.destroy_node()\n    rclpy.shutdown()" }
      ],
      quiz: [
        { t: "mc", q: "`self.create_timer(0.5, self.tick)`는 tick을 얼마나 자주 부를까요?", o: ["0.5초마다 (2Hz)", "5초마다 (0.2Hz)", "1초에 0.5번 (2초마다)", "시작할 때 딱 한 번"], a: 0, ex: "주기 0.5초 = **초당 2번**." },
        { t: "mc", q: "subscriber에서 메시지가 도착할 때 자동으로 불리는 함수를 뭐라고 할까요?", o: ["콜백(callback)", "생성자", "메인 함수", "spin"], a: 0, ex: "'오면 **불러줘(call back)**'." },
        { t: "mc", q: "`rclpy.spin(node)`의 역할은?", o: ["노드를 계속 살려두고 콜백을 처리", "노드를 한 번 실행하고 바로 끝냄", "새 스레드에서 노드를 다시 만듦", "타이머를 한 번만 실행시킴"], a: 0, ex: "spin이 없으면 노드가 **바로 끝나버려요**." },
        { t: "order", q: "노드 실행 순서를 맞춰보세요.", lines: ["rclpy.init()", "node = Listener()", "rclpy.spin(node)", "rclpy.shutdown()"], ex: "**init → 노드 생성 → spin → shutdown**." },
        { t: "bug", q: "메시지가 publish되지 않아요. 문제의 줄은?", lines: ["def tick(self):", "    msg = String()", "    msg.data = 'hello'", "    self.pub.publish"], a: 3, ex: "`publish`를 **호출**하지 않았어요. `self.pub.publish(msg)`여야 해요." }
      ],
      mission: "회사 코드에서 `create_subscription`을 검색해서 어떤 토픽을 구독하고 콜백에서 무엇을 하는지 읽어보세요."
    },
    {
      id: "u7l6", title: "ROS 2 도구 상자", en: "CLI · launch · rviz · bag",
      learn: [
        { h: "ros2 CLI", b: "`ros2 node list` 실행 중인 노드\n`ros2 topic list` 토픽 목록\n`ros2 topic echo /t` 내용 보기\n`ros2 topic hz /t` 초당 몇 번?\n`ros2 topic info /t` 누가 보내고 받나\n`ros2 run 패키지 실행파일` 노드 하나 실행" },
        { h: "launch와 빌드", b: "**launch 파일**: 노드 여러 개를 파라미터와 함께 **한 번에** 실행.\n`ros2 launch 패키지 파일.launch.py`\n**colcon**: 워크스페이스 빌드 도구.", code: "cd ~/ros2_ws\ncolcon build --packages-select my_camera\nsource install/setup.bash" },
        { h: "rviz2와 rosbag", b: "**rviz2**: 이미지, 포인트 클라우드, TF를 3D로 보는 시각화 도구.\n**rosbag2**: 토픽을 **녹화했다가 재생**. 로봇 없이 책상에서 디버깅할 수 있어요!", code: "ros2 bag record /image_raw /camera_info\nros2 bag play rosbag2_2026_12_02/", tip: "빌드 후 `source install/setup.bash`를 잊으면 방금 고친 코드가 반영 안 돼요." }
      ],
      quiz: [
        { t: "type", q: "토픽이 초당 몇 번 발행되는지 확인하는 명령어는? (ros2 topic ___ /image_raw)", a: ["hz", "ros2 topic hz /image_raw", "ros2 topic hz"], ex: "**hz** = 헤르츠, 초당 횟수." },
        { t: "mc", q: "노드 5개를 설정과 함께 한 번에 실행하려면?", o: ["launch 파일", "터미널 5개", "rosbag", "rviz2"], a: 0, ex: "`ros2 launch`가 정답." },
        { t: "mc", q: "현장에서 카메라 데이터를 녹화해서 사무실에서 다시 재생하는 도구는?", o: ["rosbag2", "rviz2", "colcon", "tf2"], a: 0, ex: "**ros2 bag record / play**." },
        { t: "mc", q: "ROS 2 워크스페이스를 빌드하는 도구는?", o: ["colcon", "pip", "git", "rviz2"], a: 0, ex: "`colcon build`." },
        { t: "tf", q: "colcon build 후 `source install/setup.bash`를 해야 새로 빌드한 패키지를 쓸 수 있다.", a: true, ex: "새 터미널을 열 때마다 해줘야 해요." }
      ],
      mission: "`ros2 node list`, `ros2 topic list`, `ros2 topic hz`를 회사 로봇이나 turtlesim(`ros2 run turtlesim turtlesim_node`)에서 실행해보세요."
    }
  ]
});
