// 월드 6 · 로봇의 몸과 감각
LP.unit({
  id: "u6", icon: "🦾", title: "로봇의 몸과 감각", en: "Robot Fundamentals",
  why: "센서, 카메라, 좌표 변환, 제어: 회사 제품의 큰 그림",
  lessons: [
    {
      id: "u6l1", title: "로봇은 무엇으로 이루어질까", en: "Sensors · Brain · Actuators",
      learn: [
        { h: "세 가지 부품", b: "**센서(sensor)**: 세상을 느끼는 감각 (눈, 귀)\n**컴퓨터(brain)**: 판단하는 두뇌\n**액추에이터(actuator)**: 움직이는 근육 (모터, 그리퍼)" },
        { h: "다시 보는 Sense-Plan-Act", b: "**Sense**: 카메라·LiDAR로 주변 인식 (perception)\n**Plan**: 경로 계획, 행동 결정 (planning)\n**Act**: 모터에 명령 (control)\n회사에서 '인식팀', '제어팀'처럼 이 단계로 팀이 나뉘기도 해요." },
        { h: "자유도 (DOF)", b: "**자유도(Degree of Freedom)**: 독립적으로 움직일 수 있는 방향의 수.\n공중에 뜬 물체: 6 DOF (x, y, z 이동 + roll, pitch, yaw 회전)\n6축 로봇팔: 관절 6개 = 6 DOF", tip: "모터가 몇 바퀴 돌았는지 재는 센서를 **엔코더(encoder)**라고 해요. 모터 옆에 붙어 있어요." }
      ],
      quiz: [
        { t: "mc", q: "다음 중 **액추에이터**는?", o: ["바퀴 모터", "카메라", "IMU", "LiDAR"], a: 0, ex: "움직임을 만드는 부품 = 액추에이터. 나머지는 센서예요." },
        { t: "mc", q: "카메라 영상에서 사람을 찾는 단계는?", o: ["Perception (인식, Sense)", "Control (제어, Act)", "Planning (계획, Plan)", "Localization (위치, Map)"], a: 0, ex: "보고 이해하는 단계가 **인식(perception)**이에요." },
        { t: "mc", q: "공중에서 자유롭게 움직이는 드론의 자유도는?", o: ["6", "3", "2", "12"], a: 0, ex: "이동 3 (x, y, z) + 회전 3 (roll, pitch, yaw) = **6**." },
        { t: "mc", q: "모터가 얼마나 돌았는지 재는 센서는?", o: ["엔코더(encoder)", "라이다(LiDAR)", "IMU(관성 센서)", "GPS 수신기"], a: 0, ex: "바퀴 엔코더로 **얼마나 이동했는지** 추정해요." },
        { t: "tf", q: "로봇 소프트웨어는 Sense, Plan, Act 단계로 나눠서 생각할 수 있다.", a: true, ex: "ROS 2에서도 이 단계마다 노드가 나뉘는 경우가 많아요." }
      ],
      mission: "회사 로봇(또는 제품)의 센서와 액추에이터를 각각 모두 적어보세요."
    },
    {
      id: "u6l2", title: "센서 친구들", en: "Sensor Types",
      learn: [
        { h: "보는 센서", b: "**카메라(RGB)**: 색과 모양. 싸고 정보 많음, 거리는 모름.\n**깊이 카메라(depth)**: 픽셀마다 거리. 스테레오, ToF, 구조광 방식.\n**LiDAR**: 레이저로 주변 거리 측정. 정확하지만 비쌈. 결과는 **포인트 클라우드(point cloud)**." },
        { h: "느끼는 센서", b: "**IMU**: 가속도계 + 자이로스코프. 기울기, 회전 속도. 휴대폰 화면 회전도 IMU!\n**엔코더**: 바퀴·관절 회전량\n**초음파·적외선**: 가까운 장애물 거리 (로봇 청소기)" },
        { h: "센서 퓨전", b: "센서마다 장단점이 있어요. 여러 센서를 합쳐 약점을 서로 메우는 것을 **센서 퓨전(sensor fusion)**이라고 해요.\n예: 엔코더(짧은 시간 정확) + IMU(회전 정확) + 카메라(위치 보정)", tip: "센서 데이터에는 **타임스탬프(timestamp)**가 중요해요. 시간이 안 맞으면 합칠 수 없어요." }
      ],
      quiz: [
        { t: "mc", q: "픽셀마다 **거리 값**을 주는 센서는?", o: ["깊이(depth) 카메라", "일반 RGB 카메라", "IMU (관성 센서)", "바퀴 엔코더"], a: 0, ex: "RGB는 색만, depth 카메라는 **거리**까지." },
        { t: "mc", q: "LiDAR의 결과물은 주로?", o: ["포인트 클라우드", "컬러 사진", "소리 파일", "텍스트"], a: 0, ex: "점(x, y, z)들의 모임 = **point cloud**." },
        { t: "mc", q: "로봇이 기울어졌는지, 얼마나 빨리 회전하는지 아는 센서는?", o: ["IMU", "카메라", "LiDAR", "엔코더"], a: 0, ex: "**IMU** = 가속도계 + 자이로." },
        { t: "mc", q: "여러 센서를 합쳐 더 정확하게 추정하는 것은?", o: ["센서 퓨전", "센서 캘리브레이션", "센서 리셋", "센서 압축"], a: 0, ex: "**Sensor fusion**. 칼만 필터가 대표 도구예요." },
        { t: "tf", q: "일반 RGB 카메라 한 대만으로는 물체까지의 정확한 거리를 바로 알기 어렵다.", a: true, ex: "그래서 스테레오, depth 카메라, 또는 AI 깊이 추정을 써요." }
      ],
      mission: "회사 카메라(TE-EV1 등)의 사양서에서 해상도, FPS, 깊이 측정 방식을 찾아보세요."
    },
    {
      id: "u6l3", title: "카메라 기초", en: "Camera Basics",
      learn: [
        { h: "해상도, FPS, 채널", b: "**해상도(resolution)**: 픽셀 수. 1920×1080 = 가로 1920, 세로 1080.\n**FPS**: 초당 프레임 수. 30 FPS = 1초에 30장.\n**채널(channel)**: 컬러는 3채널 (R, G, B), 흑백은 1채널." },
        { h: "핀홀 카메라 모델", b: "카메라는 3D 세상을 2D 이미지로 **투영(projection)**해요.\n**초점 거리(focal length, fx, fy)**: 얼마나 확대되나\n**주점(principal point, cx, cy)**: 이미지 중심\n이 값들을 모은 3×3 행렬이 **내부 파라미터(intrinsics, K)**예요." },
        { h: "캘리브레이션", b: "렌즈는 이미지를 휘게 만들어요 (**왜곡 distortion**, 특히 광각).\n체커보드를 여러 각도로 찍어서 intrinsics와 왜곡 계수를 구하는 걸 **캘리브레이션(calibration)**이라고 해요.\n카메라가 로봇 어디에 붙었는지(위치·방향)는 **외부 파라미터(extrinsics)**.", tip: "ROS에서는 `camera_info` 토픽에 K, 왜곡 계수 등이 담겨 와요." }
      ],
      quiz: [
        { t: "mc", q: "30 FPS 카메라는 1초에 몇 장을 찍나요?", o: ["30장", "1장", "3장", "300장"], a: 0, ex: "**Frames Per Second**." },
        { t: "mc", q: "640×480 컬러(3채널) 이미지의 숫자 개수는?", o: ["921,600", "307,200", "1,920", "640"], a: 0, ex: "640 × 480 × 3 = **921,600**. 각 1 byte면 약 0.9MB!" },
        { t: "mc", q: "카메라의 초점 거리와 이미지 중심을 담은 행렬은?", o: ["내부 파라미터 K (intrinsics)", "외부 파라미터 (extrinsics)", "회전 행렬", "단위 행렬"], a: 0, ex: "**K = [[fx,0,cx],[0,fy,cy],[0,0,1]]**." },
        { t: "mc", q: "카메라가 로봇의 어디에 어떤 방향으로 달렸는지는?", o: ["외부 파라미터 (extrinsics)", "내부 파라미터 (intrinsics)", "FPS", "해상도"], a: 0, ex: "**Extrinsics** = 카메라의 위치와 자세." },
        { t: "tf", q: "체커보드 패턴은 카메라 캘리브레이션에 자주 쓰인다.", a: true, ex: "모서리 위치를 정확히 알 수 있어서 계산에 딱이에요." }
      ],
      mission: "회사 카메라 코드에서 `camera_info`, `intrinsic`, `fx`, `distortion` 같은 단어를 검색해보세요."
    },
    {
      id: "u6l4", title: "TF: 좌표 변환", en: "Transforms (TF)",
      learn: [
        { h: "왜 좌표 변환이 필요할까", b: "카메라는 '내 앞 1m에 컵'이라고 해요 (**camera frame**).\n로봇 팔은 '내 어깨 기준 어디?'를 알아야 해요 (**base frame**).\n같은 컵의 좌표를 기준을 바꿔 다시 표현하는 게 **변환(transform)**이에요." },
        { h: "ROS의 대표 frame들", b: "**map**: 지도 기준 (고정, 전체 세계)\n**odom**: 출발점 기준 (부드럽지만 조금씩 틀어짐)\n**base_link**: 로봇 몸 중심\n**camera_link**: 카메라 위치\n이들이 **나무(tree)** 모양으로 연결돼요: map → odom → base_link → camera_link" },
        { h: "TF2 라이브러리", b: "ROS 2의 **tf2**가 frame들의 관계를 시간별로 관리해요.\n'camera_link에서 본 점을 map 기준으로 바꿔줘'라고 요청하면 계산해줘요.", code: "ros2 run tf2_ros tf2_echo base_link camera_link\nros2 run tf2_tools view_frames   # TF 나무를 PDF로", tip: "TF 에러 'Could not transform... frame does not exist'는 대부분 frame 이름 오타나 발행(publish)이 안 되는 문제예요." }
      ],
      quiz: [
        { t: "mc", q: "로봇 몸의 중심 frame 이름으로 ROS에서 흔히 쓰는 것은?", o: ["base_link", "map", "world_camera", "root"], a: 0, ex: "**base_link** = 로봇 몸 기준." },
        { t: "order", q: "TF 나무를 큰 것(고정된 세계)부터 순서대로 놓아보세요.", lines: ["map", "odom", "base_link", "camera_link"], ex: "세계 → 주행 기록 → 로봇 몸 → 센서." },
        { t: "mc", q: "카메라가 찾은 물체 위치를 로봇 팔이 쓰려면?", o: ["camera frame → base frame으로 변환", "이미지를 확대해서 물체를 다시 찾기", "FPS를 높여서 물체를 더 자주 찾기", "카메라 좌표를 팔 좌표로 그대로 쓰기"], a: 0, ex: "기준이 다르니 **변환**이 꼭 필요해요." },
        { t: "tf", q: "odom frame은 시간이 지나면 조금씩 오차가 쌓일 수 있다.", a: true, ex: "바퀴 미끄러짐 등으로 **드리프트(drift)**가 생겨요. map이 이를 보정해요." },
        { t: "mc", q: "ROS 2에서 frame 간 변환을 관리하는 라이브러리는?", o: ["tf2", "numpy", "rclpy.math", "opencv"], a: 0, ex: "**tf2** (transform 2)." }
      ],
      mission: "회사 로봇의 URDF나 launch 파일에서 frame 이름들(`_link`, `_frame`)을 찾아 TF 나무를 그려보세요."
    },
    {
      id: "u6l5", title: "제어: PID, 그리고 내 위치 찾기", en: "PID · Odometry · SLAM",
      learn: [
        { h: "PID = 샤워 온도 맞추기", b: "목표 온도와 현재 온도의 차이 = **오차(error)**.\n**P (비례)**: 차이가 크면 크게 돌린다\n**I (적분)**: 오래 모자라면 조금씩 더 돌린다 (남은 오차 제거)\n**D (미분)**: 너무 빨리 변하면 브레이크 (출렁임 방지)" },
        { h: "PID 코드", b: "", code: "error = target - current\nintegral += error * dt\nderivative = (error - prev_error) / dt\noutput = Kp*error + Ki*integral + Kd*derivative\nprev_error = error", tip: "Kp가 너무 크면 **출렁거리고(oscillation)**, 너무 작으면 **느려요**. 값 맞추기를 **튜닝(tuning)**이라고 해요." },
        { h: "오도메트리와 SLAM", b: "**오도메트리(odometry)**: 바퀴가 얼마나 돌았는지로 '이만큼 왔겠지' 추정. 오차가 쌓여요.\n**SLAM**: Simultaneous Localization And Mapping. **지도를 만들면서 동시에 그 안에서 내 위치를 찾기**. 카메라를 쓰면 Visual SLAM." }
      ],
      quiz: [
        { t: "mc", q: "PID에서 **오차(error)**는?", o: ["목표값 - 현재값", "현재값 × 2", "목표값 + 현재값", "속도 / 시간"], a: 0, ex: "얼마나 **모자란가/넘쳤나**." },
        { t: "mc", q: "로봇이 목표 근처에서 계속 출렁거린다. 가장 먼저 의심할 것은?", o: ["Kp가 너무 크다", "Kp가 너무 작다", "카메라 해상도", "배터리 색깔"], a: 0, ex: "P가 크면 **과하게 반응**해서 넘쳤다 모자랐다를 반복해요. D를 높이는 것도 방법." },
        { t: "mc", q: "PID에서 '변화가 너무 빠르면 브레이크' 역할은?", o: ["D (미분)", "P (비례)", "I (적분)", "없음"], a: 0, ex: "**D**는 변화율에 반응해요." },
        { t: "mc", q: "SLAM이 동시에 하는 두 가지는?", o: ["지도 만들기와 내 위치 찾기", "장애물 피하기와 속도 조절", "사진 찍기와 물체 인식", "경로 계획과 모터 제어"], a: 0, ex: "**Localization + Mapping**." },
        { t: "tf", q: "바퀴 오도메트리만으로 오래 달리면 오차가 점점 쌓인다.", a: true, ex: "미끄러짐 등 작은 오차가 **누적(drift)**돼요. 그래서 카메라·LiDAR로 보정해요." }
      ],
      mission: "회사 코드에서 `Kp`, `pid`, `odom`을 검색해보세요. 어디에 쓰이고 있나요?"
    }
  ]
});
