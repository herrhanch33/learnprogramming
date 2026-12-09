// 월드 13 · ROS 2 깊이 보기 (2단계)
LP.unit({
  id: "u13", tier: 2, icon: "🛰️", title: "ROS 2 깊이 보기", en: "ROS 2 in Depth",
  why: "ROS 2를 '쓰는 사람'에서 '왜 안 되는지 아는 사람'으로",
  lessons: [
    {
      id: "u13l1", title: "QoS: 메시지가 안 오는 진짜 이유", en: "Quality of Service (QoS)",
      learn: [
        { h: "QoS = 배달 약속", b: "토픽마다 '어떻게 배달할지' 약속이 있어요.\n**Reliability**: `RELIABLE`(꼭 전달, 재전송) vs `BEST_EFFORT`(빠르게, 잃어도 OK)\n**History/Depth**: 몇 개까지 쌓아둘지\n**Durability**: `VOLATILE`(지금부터) vs `TRANSIENT_LOCAL`(늦게 온 구독자에게 마지막 값도 줌)" },
        { h: "약속이 안 맞으면 연결이 안 돼요", b: "발행자가 `BEST_EFFORT`인데 구독자가 `RELIABLE`을 요구하면 **둘은 연결되지 않아요**. 에러도 크게 안 나서, '토픽은 있는데 메시지가 안 와요'가 돼요.\n카메라·라이다 드라이버는 보통 `BEST_EFFORT`(sensor data 프로필)를 써요.", code: "ros2 topic info /thermal/image -v   # 양쪽 QoS 확인" },
        { h: "코드에서 맞추기", code: "from rclpy.qos import qos_profile_sensor_data\nself.sub = self.create_subscription(\n    Image, '/thermal/image', self.cb,\n    qos_profile_sensor_data)", b: "센서 토픽을 구독할 땐 **sensor data 프로필**로 맞추는 게 안전해요.\n지도(`/map`)처럼 한 번만 나오는 토픽은 `TRANSIENT_LOCAL`이라, 늦게 켠 노드도 받을 수 있어요." }
      ],
      quiz: [
        { t: "mc", q: "`ros2 topic list`에는 카메라 토픽이 보이는데 내 노드엔 메시지가 하나도 안 와요. 가장 먼저 의심할 것은?", o: ["QoS 불일치 (BEST_EFFORT vs RELIABLE)", "토픽 이름 오타 (대소문자 차이)", "노드의 CPU가 너무 바빠서 못 받음", "ROS_DOMAIN_ID가 서로 다름"], a: 0, ex: "토픽이 보이면 이름은 맞을 가능성이 커요. `ros2 topic info -v`로 **QoS**를 비교해봐요." },
        { t: "tf", q: "발행자 BEST_EFFORT, 구독자 RELIABLE이면 연결된다.", a: false, ex: "구독자가 더 강한 약속을 요구하면 **연결이 안 돼요**. 반대(발행자 RELIABLE, 구독자 BEST_EFFORT)는 돼요." },
        { t: "mc", q: "늦게 켜진 노드도 마지막 지도를 받게 하려면 Durability는?", o: ["TRANSIENT_LOCAL", "VOLATILE", "BEST_EFFORT", "KEEP_LAST(1)"], a: 0, ex: "TRANSIENT_LOCAL은 발행자가 **마지막 값을 보관**했다가 새 구독자에게 줘요." },
        { t: "fill", q: "센서 토픽 구독에 알맞은 rclpy 프로필: `qos_profile_sensor___`", o: ["data", "map", "default", "reliable"], a: 0, ex: "`qos_profile_sensor_data`: BEST_EFFORT, 작은 depth." },
        { t: "type", q: "토픽의 발행자·구독자 QoS까지 보는 명령: `ros2 topic info /cam -___`", a: ["v", "-verbose"], ex: "`-v`(--verbose)를 붙이면 QoS가 나와요." }
      ],
      mission: "회사 로봇에서 카메라 토픽 하나를 골라 `ros2 topic info -v`로 QoS를 보고, Reliability와 Depth를 적어보세요."
    },
    {
      id: "u13l2", title: "tf2: 좌표계 나무", en: "tf2 & Coordinate Frames",
      learn: [
        { h: "모든 센서는 자기 좌표계가 있어요", b: "카메라가 본 '앞 2m'는 로봇 몸통 기준으로는 다른 곳이에요.\n**tf2**는 좌표계(frame)들의 관계를 나무로 관리해요.\n보통: `map` → `odom` → `base_link` → `camera_link`", tip: "ROS 약속(REP 103): x 앞, y 왼쪽, z 위. 카메라 **optical** 프레임은 z 앞, x 오른쪽, y 아래예요." },
        { h: "고정된 관계는 static", b: "카메라가 몸통에 볼트로 붙어 있으면 관계가 **변하지 않아요**: static transform.\n움직이는 관계(바퀴 오도메트리 → `odom`→`base_link`)는 계속 발행돼요.", code: "ros2 run tf2_ros static_transform_publisher \\\n  --x 0.2 --z 0.5 --frame-id base_link --child-frame-id camera_link" },
        { h: "tf 디버깅 명령", code: "ros2 run tf2_ros tf2_echo base_link camera_link\nros2 run tf2_tools view_frames   # 나무를 PDF로", b: "'Could not transform' 에러는 나무가 **끊겼거나**, 타임스탬프가 맞지 않거나(오래된 tf), 프레임 이름 오타인 경우가 대부분이에요." }
      ],
      quiz: [
        { t: "mc", q: "카메라가 로봇 몸통에 고정돼 있어요. 둘 사이 변환은?", o: ["static transform", "매 프레임 계산하는 오도메트리", "QoS 프로필", "launch 파라미터"], a: 0, ex: "관계가 안 변하면 **static**으로 한 번만 알려줘요." },
        { t: "order", q: "일반적인 tf 나무를 위에서 아래로", lines: ["map", "odom", "base_link", "camera_link"], ex: "세상 → 오도메트리 → 로봇 몸통 → 센서." },
        { t: "tf", q: "ROS의 카메라 optical 프레임에서 z축은 카메라가 보는 앞쪽이다.", a: true, ex: "optical 프레임은 z 앞, x 오른쪽, y 아래예요. 그래서 `camera_link`와 `camera_optical_frame`이 따로 있어요." },
        { t: "mc", q: "'Lookup would require extrapolation into the future' 에러의 흔한 원인은?", o: ["tf 타임스탬프와 데이터 시각이 안 맞음", "tf 트리에 프레임 하나가 빠져 있음", "QoS를 RELIABLE로 설정함", "두 노드의 ROS 버전이 다름"], a: 0, ex: "요청한 시각의 tf가 아직 없어요. 시계 동기화, `use_sim_time`, 지연을 확인해요." },
        { t: "type", q: "두 프레임 사이 변환을 실시간으로 찍어보는 도구: `ros2 run tf2_ros ___ base_link camera_link`", a: ["tf2_echo"], ex: "`tf2_echo`는 위치(translation)와 회전(rotation)을 계속 보여줘요." }
      ],
      mission: "`view_frames`로 회사 로봇의 tf 나무를 뽑아보고, 센서 프레임이 몇 개인지 세어보세요."
    },
    {
      id: "u13l3", title: "launch와 파라미터", en: "Launch Files & Parameters",
      learn: [
        { h: "launch = 노드 여러 개를 한 번에", b: "로봇 하나에 노드가 수십 개예요. **launch 파일**은 어떤 노드를, 어떤 설정으로, 어떤 이름으로 켤지 적은 대본이에요.", code: "from launch import LaunchDescription\nfrom launch_ros.actions import Node\n\ndef generate_launch_description():\n    return LaunchDescription([\n        Node(package='capture', executable='thermal_node',\n             parameters=['config/thermal.yaml'],\n             remappings=[('image', '/thermal/image')]),\n    ])" },
        { h: "파라미터 = 다시 빌드 안 하고 바꾸는 설정", b: "fps, 노출, 임계값 같은 건 코드에 박지 말고 **파라미터**로 빼요.", code: "# thermal.yaml\nthermal_node:\n  ros__parameters:\n    fps: 9\n    emissivity: 0.95", tip: "노드 안에서 `declare_parameter('fps', 9)`로 먼저 선언해야 읽을 수 있어요." },
        { h: "실행 중에 보고 바꾸기", code: "ros2 param list /thermal_node\nros2 param get /thermal_node fps\nros2 param set /thermal_node fps 5\nros2 param dump /thermal_node > now.yaml", b: "현장에서 바꾼 값은 재시작하면 사라져요. 좋았던 값은 `dump`로 저장해서 YAML에 반영해요." }
      ],
      quiz: [
        { t: "mc", q: "임계 온도 값을 바꿀 때마다 다시 빌드하고 있어요. 더 나은 방법은?", o: ["ROS 파라미터로 빼서 YAML로 관리", "값을 상수 파일로 옮겨 다시 빌드", "환경 변수를 매번 export", "값마다 노드를 따로 만들기"], a: 0, ex: "**파라미터**는 빌드 없이 바꾸고, 실행 중에도 `ros2 param set`으로 바꿀 수 있어요." },
        { t: "tf", q: "`ros2 param set`으로 바꾼 값은 노드를 재시작해도 그대로 남는다.", a: false, ex: "메모리에만 바뀌어요. 남기려면 `param dump`로 저장해서 YAML에 반영해요." },
        { t: "fill", q: "노드 안 토픽 이름 `image`를 `/thermal/image`로 바꿔 연결하는 건 launch의 ___ 예요.", o: ["remappings", "parameters", "namespace", "arguments"], a: 0, ex: "코드는 그대로 두고 **연결만** 바꿔요." },
        { t: "bug", q: "이 YAML을 줬는데 노드가 fps를 못 읽어요. 문제의 줄은?", lines: ["thermal_node:", "  parameters:", "    fps: 9", "    emissivity: 0.95"], a: 1, ex: "ROS 2 파라미터 YAML은 `ros__parameters:`(밑줄 **두 개**)여야 해요." },
        { t: "type", q: "실행 중인 노드의 파라미터를 파일로 저장하는 명령: `ros2 param ___ /thermal_node`", a: ["dump"], ex: "`dump` 결과를 YAML로 저장해 다음 실행에 써요." }
      ],
      mission: "회사 launch 파일 하나를 열어 노드 이름, 파라미터 파일, remapping을 표로 정리해보세요."
    },
    {
      id: "u13l4", title: "rosbag2와 디버깅 도구", en: "rosbag2 & Debugging Tools",
      learn: [
        { h: "rosbag = 블랙박스", b: "토픽을 그대로 녹화했다가 나중에 **똑같이 다시 틀어요**. 현장 문제를 사무실에서 재현하는 가장 강력한 도구예요.", code: "ros2 bag record -o run_1201 /thermal/image /odom /tf /tf_static\nros2 bag info run_1201\nros2 bag play run_1201 --rate 0.5 --clock" },
        { h: "토픽 건강 검진", code: "ros2 topic hz /thermal/image     # 실제 몇 Hz?\nros2 topic echo /odom --once     # 값 한 번 보기\nros2 topic bw /camera/image_raw  # 대역폭\nros2 doctor                      # 환경 점검", b: "'카메라가 느려요'는 `hz`로 **숫자**를 먼저 확인해요. 9Hz여야 할 열화상이 4Hz라면 어디서 막히는지 찾기 시작해요." },
        { h: "녹화본을 다시 틀 때 시간", b: "bag을 틀면 데이터 시각은 **과거**예요. 노드들이 지금 시계를 쓰면 tf가 안 맞아요.\n그래서 `--clock`으로 시계를 내보내고 노드는 `use_sim_time:=true`로 그 시계를 따라가게 해요.", tip: "`/tf_static`을 같이 녹화하지 않으면 다시 틀 때 센서 좌표가 사라져요." }
      ],
      quiz: [
        { t: "mc", q: "현장에서만 생기는 인식 오류를 사무실에서 반복해서 보고 싶어요. 가장 좋은 방법은?", o: ["현장에서 rosbag으로 녹화해 와서 다시 틀기", "현장 화면을 스크린샷으로 모아 와서 보기", "현장 로그 파일을 복사해 와서 읽기", "원격 접속해서 현장에서 직접 고치기"], a: 0, ex: "bag은 **같은 입력**을 몇 번이고 다시 줘요." },
        { t: "type", q: "토픽이 실제로 몇 Hz로 나오는지 재는 명령: `ros2 topic ___ /thermal/image`", a: ["hz"], ex: "`hz`는 평균 주기와 흔들림(std dev)도 보여줘요." },
        { t: "tf", q: "bag을 다시 틀 때 노드에 use_sim_time:=true를 주면 bag의 시각을 따라간다 (bag을 --clock으로 틀 때).", a: true, ex: "`/clock` 토픽을 따라가서 tf와 데이터 시각이 맞아요." },
        { t: "bug", q: "이 녹화본을 다시 틀었더니 카메라 위치를 변환할 수 없다는 에러가 나요. 녹화 명령에서 빠진 것과 관련된 줄은?", lines: ["ros2 bag record -o run1 \\", "  /thermal/image \\", "  /odom \\", "  /tf"], a: 3, ex: "`/tf_static`이 빠졌어요. 몸통↔카메라 같은 **고정 변환**이 거기 있어요." },
        { t: "mc", q: "`ros2 bag info`로 알 수 있는 것은?", o: ["녹화 시간, 토픽별 메시지 수와 타입", "녹화할 때 노드별 CPU 사용량", "메시지가 늦게 온 이유와 QoS", "카메라 보정값과 tf 트리"], a: 0, ex: "bag을 열기 전에 **무엇이 얼마나** 들어 있는지 보여줘요." }
      ],
      mission: "다음 현장 작업 때 1분짜리 bag을 녹화해 와서 `ros2 bag info`로 토픽별 메시지 수를 확인하고, 카메라 Hz를 계산해보세요."
    }
  ]
});
