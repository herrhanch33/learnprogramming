// 월드 12 · 로봇을 위한 리눅스·네트워크 (2단계)
LP.unit({
  id: "u12", tier: 2, icon: "🐧", title: "로봇을 위한 리눅스·네트워크", en: "Linux & Networking for Robots",
  why: "현장에서 매일 만지는 systemd, 로그, 네트워크를 '감'이 아니라 원리로 이해하기",
  lessons: [
    {
      id: "u12l1", title: "systemd 서비스", en: "systemd Services",
      learn: [
        { h: "서비스 = 부팅하면 알아서 도는 프로그램", b: "로봇이 켜지면 카메라 수집, 통신, ROS 노드가 **알아서** 시작되죠. 그걸 관리하는 게 **systemd**예요.\n각 서비스는 **unit 파일**(`.service`) 하나로 정의해요.", code: "[Unit]\nDescription=Thermal capture\nAfter=network-online.target\n\n[Service]\nExecStart=/opt/robot/capture --fps 9\nRestart=on-failure\nRestartSec=3\nUser=robot\n\n[Install]\nWantedBy=multi-user.target" },
        { h: "자주 쓰는 명령 5개", b: "`systemctl status 이름`: 지금 상태와 최근 로그\n`systemctl restart 이름`: 다시 시작\n`systemctl enable 이름`: 부팅 때 자동 시작\n`systemctl daemon-reload`: unit 파일을 고친 뒤 꼭!\n`systemctl list-units --failed`: 실패한 서비스 목록", tip: "unit 파일을 고치고 `daemon-reload`를 안 하면, systemd는 **예전 내용**으로 계속 돌려요." },
        { h: "Restart= 는 안전망이지 해결책이 아니에요", b: "`Restart=on-failure`는 죽으면 다시 살려요. 하지만 계속 죽었다 살아나면 진짜 원인은 그대로예요.\n`systemctl status`의 **재시작 횟수**와 로그를 보고 원인을 찾아야 해요. 66시간 연속 시험(soak test)에서 '재시작 0번'이 의미 있는 이유예요." }
      ],
      quiz: [
        { t: "mc", q: "`.service` 파일을 고친 뒤 가장 먼저 해야 할 명령은?", o: ["systemctl daemon-reload", "systemctl restart capture", "systemctl enable capture", "journalctl -u capture"], a: 0, ex: "systemd가 바뀐 unit 파일을 **다시 읽게** 해야 해요. 그다음 restart." },
        { t: "fill", q: "부팅할 때 자동으로 시작되게 하려면 `systemctl ___ capture`.", o: ["enable", "start", "status", "mask"], a: 0, ex: "`start`는 지금 한 번, `enable`은 **부팅 때마다**. 둘 다 하려면 `enable --now`." },
        { t: "tf", q: "`Restart=on-failure`가 있으면 서비스가 자주 죽어도 문제를 찾을 필요가 없다.", a: false, ex: "재시작은 증상을 가릴 뿐이에요. 재시작 횟수가 늘면 **원인**을 찾아야 해요." },
        { t: "type", q: "실패한(failed) 서비스만 보는 명령의 마지막 옵션은? `systemctl list-units ___`", a: ["--failed"], ex: "`systemctl --failed`라고 줄여도 돼요." },
        { t: "mc", q: "unit 파일의 `After=network-online.target`의 뜻은?", o: ["네트워크가 준비된 뒤에 시작해요", "네트워크를 끈 뒤에 시작해요", "네트워크 서비스를 대신해요", "인터넷이 없으면 지워져요"], a: 0, ex: "**순서**를 정해요. 네트워크가 필요한 프로그램에 써요 (보통 `Wants=`와 함께)." }
      ],
      mission: "회사 로봇(또는 홈랩)에서 `systemctl list-units --type=service --state=running`을 실행하고, 이름만 보고 무슨 일을 하는지 3개를 설명해보세요."
    },
    {
      id: "u12l2", title: "journalctl로 로그 읽기", en: "Reading Logs with journalctl",
      learn: [
        { h: "systemd의 로그 = journal", b: "서비스가 화면에 찍는 글(stdout/stderr)은 전부 **journal**에 모여요.\n`journalctl -u capture`: 이 서비스 로그만\n`-f`: 실시간으로 따라보기\n`-b`: 이번 부팅 이후만 (`-b -1`은 지난 부팅)" },
        { h: "시간으로 좁히기", b: "문제가 난 시각을 알면 그 앞뒤만 봐요. 로그 읽기의 절반은 **범위 좁히기**예요.", code: "journalctl -u capture --since \"2026-12-01 09:00\" --until \"09:30\"\njournalctl -p err -b        # 이번 부팅의 에러만\njournalctl -k | grep -i usb  # 커널 메시지에서 USB" },
        { h: "로그를 읽는 순서", b: "1) **처음** 나온 에러를 찾아요. 뒤의 에러는 대부분 첫 에러의 결과예요.\n2) 그 직전 몇 줄에서 무엇이 바뀌었는지 봐요.\n3) 다른 로그(커널, 네트워크)의 **같은 시각**과 맞춰봐요.", tip: "카메라가 끊겼다면 같은 시각 커널 로그에 'USB disconnect'가 있는지부터 봐요." }
      ],
      quiz: [
        { t: "mc", q: "`capture` 서비스 로그를 실시간으로 따라보는 명령은?", o: ["journalctl -u capture -f", "journalctl -b -1", "systemctl restart capture", "tail capture"], a: 0, ex: "`-u`는 unit, `-f`는 follow." },
        { t: "mc", q: "로봇이 밤에 재부팅됐어요. 재부팅 **전**의 로그를 보려면?", o: ["journalctl -b -1", "journalctl -b", "journalctl -f", "dmesg -w"], a: 0, ex: "`-b -1`은 **직전 부팅**. 단, journal이 디스크에 저장되게(persistent) 설정돼 있어야 남아요." },
        { t: "tf", q: "에러가 여러 개면 가장 마지막 에러부터 고치는 게 보통 빠르다.", a: false, ex: "보통은 **첫 에러**가 원인이고 뒤의 에러는 그 결과예요." },
        { t: "fill", q: "이번 부팅의 에러 이상만 보기: `journalctl -p ___ -b`", o: ["err", "info", "debug", "all"], a: 0, ex: "`-p`는 priority. err 이상(crit, alert, emerg)이 나와요." },
        { t: "order", q: "카메라가 갑자기 끊긴 문제를 로그로 추적하는 순서", lines: ["끊긴 시각을 정확히 알아낸다", "그 시각 앞뒤의 서비스 로그를 본다", "같은 시각의 커널 로그(USB, 전원)를 맞춰본다", "가설을 세우고 다시 재현해본다"], ex: "시각 → 서비스 → 커널 → 가설·재현. **범위 좁히기**가 핵심이에요." }
      ],
      mission: "`journalctl -p err -b`를 실행해서 나온 에러 하나를 골라, 무슨 뜻인지 AI에게 물어보고 한 줄로 정리해보세요."
    },
    {
      id: "u12l3", title: "프로세스와 자원", en: "Processes & Resources",
      learn: [
        { h: "프로세스 = 실행 중인 프로그램", b: "모든 프로세스는 번호(**PID**)가 있어요.\n`ps aux | grep capture`: 찾기\n`top` 또는 `htop`: CPU·메모리를 많이 쓰는 순서\n`kill PID`: 끝내 달라고 부탁(SIGTERM), `kill -9 PID`: 강제 종료(SIGKILL)", tip: "`kill -9`는 정리할 기회를 안 줘요. 파일이 반쯤 써질 수 있으니 마지막 수단으로." },
        { h: "디스크와 메모리", b: "로봇이 이상하면 **디스크가 꽉 찼는지**부터 봐요. 녹화, 로그, rosbag이 디스크를 채워요.", code: "df -h          # 디스크 남은 공간\ndu -sh /data/* # 폴더별 크기\nfree -h        # 메모리" },
        { h: "권한", b: "`ls -l`의 `rwxr-x---`는 주인/그룹/나머지의 읽기·쓰기·실행 권한이에요.\n장치 파일(`/dev/video0`, `/dev/ttyUSB0`)을 못 열면 권한 문제가 많아요. 사용자를 `video`, `dialout` 그룹에 넣어서 풀어요.\n`sudo`로 다 해결하는 습관은 위험해요." }
      ],
      quiz: [
        { t: "mc", q: "녹화가 갑자기 멈췄어요. 가장 먼저 확인하기 좋은 것은?", o: ["df -h 로 디스크 공간", "ping 8.8.8.8 로 인터넷", "uname -a 로 커널 버전", "history 로 지난 명령"], a: 0, ex: "녹화·로그·bag 파일이 디스크를 채우는 일이 아주 흔해요." },
        { t: "tf", q: "`kill -9`는 프로그램에게 정리(파일 닫기 등)할 기회를 준다.", a: false, ex: "SIGKILL은 **즉시** 끝내요. 정리할 기회를 주는 건 기본 `kill`(SIGTERM)이에요." },
        { t: "mc", q: "`/dev/ttyUSB0`(시리얼 장치)를 열 때 Permission denied가 나요. 알맞은 해결은?", o: ["사용자를 dialout 그룹에 넣는다", "앞으로 모든 명령을 sudo로 실행한다", "장치 파일을 chmod 777 한다", "USB를 다른 포트에 꽂고 재부팅한다"], a: 0, ex: "시리얼 장치는 보통 `dialout` 그룹 권한이에요. `sudo usermod -aG dialout 사용자` 후 다시 로그인." },
        { t: "type", q: "폴더별 디스크 사용량을 사람이 읽기 쉽게 보는 명령: `___ -sh /data/*`", a: ["du"], ex: "**d**isk **u**sage. `df`는 디스크 전체 남은 공간이에요." },
        { t: "mc", q: "`-rwxr-x---` 에서 '그룹'의 권한은?", o: ["읽기 + 실행", "읽기 + 쓰기 + 실행", "권한 없음", "쓰기만"], a: 0, ex: "rwx(주인) r-x(그룹) ---(나머지)." }
      ],
      mission: "로봇 한 대에서 `df -h`와 `du -sh /var/log/*`를 보고, 가장 큰 폴더가 무엇인지, 얼마나 빨리 차는지 적어보세요."
    },
    {
      id: "u12l4", title: "네트워크: IP, 포트, NAT, 방화벽", en: "Networking: IP, Ports, NAT, Firewalls",
      learn: [
        { h: "IP는 집 주소, 포트는 방 번호", b: "**IP 주소**로 장비를 찾고, **포트**로 그 장비의 어떤 프로그램인지 찾아요.\nSSH는 22, HTTP는 80, HTTPS는 443이 기본이에요.\n`ip a`: 내 IP 보기, `ss -tlnp`: 내가 열어둔(listen) 포트 보기" },
        { h: "NAT = 공유기 뒤에 숨은 사설 IP", b: "로봇은 보통 LTE/5G 라우터 뒤 **사설 IP**(192.168.x.x, 10.x.x.x)를 써요.\n밖에서 바로 들어올 수 없어서 **포트 포워딩**, **VPN**(예: Tailscale, WireGuard)을 써요.\nLTE 통신사 망은 또 한 번 NAT(CGNAT)를 하는 경우가 많아서 포트 포워딩도 안 될 때가 있어요." },
        { h: "연결이 안 될 때 확인 순서", b: "아래 층부터 하나씩 올라가요.", code: "ip a                    # 1. 내 IP가 있나?\nping 192.168.1.1        # 2. 게이트웨이까지 가나?\nping 8.8.8.8            # 3. 인터넷까지 가나?\nping google.com         # 4. DNS가 되나?\nnc -zv 10.0.0.5 22      # 5. 그 포트가 열려 있나?", tip: "IP로는 되는데 이름으로 안 되면 **DNS** 문제예요." }
      ],
      quiz: [
        { t: "mc", q: "`ping 8.8.8.8`은 되는데 `ping google.com`이 안 돼요. 의심할 것은?", o: ["DNS", "랜선", "CPU", "디스크"], a: 0, ex: "IP로는 가는데 **이름을 IP로 바꾸는 것(DNS)**이 안 되는 거예요." },
        { t: "fill", q: "내 장비에서 열려 있는(listen) TCP 포트와 프로그램 보기: `___ -tlnp`", o: ["ss", "ip", "df", "ps"], a: 0, ex: "`ss`(예전 `netstat`). -t TCP, -l listen, -n 숫자, -p 프로세스." },
        { t: "tf", q: "LTE 라우터 뒤에 있는 로봇은 사무실에서 사설 IP로 바로 접속할 수 있다.", a: false, ex: "사설 IP는 그 망 안에서만 보여요. **VPN**이나 포트 포워딩이 필요해요." },
        { t: "order", q: "'로봇에 SSH가 안 돼요' 확인 순서 (아래 층부터)", lines: ["로봇에 IP가 있는지 (ip a)", "같은 망 게이트웨이로 ping", "로봇 IP로 ping", "22번 포트가 열려 있는지 (nc -zv)"], ex: "아래 층(주소) → 경로 → 상대 → 포트 순서로 올라가요." },
        { t: "mc", q: "방화벽(ufw/iptables)이 막고 있을 때 흔히 보이는 증상은?", o: ["ping은 되는데 특정 포트 연결만 시간 초과", "ping부터 전혀 안 되고 IP도 없음", "DNS 이름만 안 풀리고 IP로는 됨", "연결은 되는데 속도가 절반으로 떨어짐"], a: 0, ex: "장비는 살아 있는데 **그 포트만** 막힌 모습이에요." }
      ],
      mission: "현장 로봇의 네트워크 구조(로봇 → 라우터 → LTE → 서버)를 그림으로 그리고, 각 칸에 IP 대역과 NAT 위치를 적어보세요."
    },
    {
      id: "u12l5", title: "Docker 컨테이너", en: "Docker Containers",
      learn: [
        { h: "컨테이너 = 필요한 걸 다 담은 도시락", b: "'내 PC에선 되는데 로봇에선 안 돼요'를 줄이려고, 프로그램과 라이브러리를 **이미지** 하나에 담아요.\n이미지를 실행한 것이 **컨테이너**예요. 가상머신보다 가볍고 커널은 호스트와 같이 써요." },
        { h: "Dockerfile과 기본 명령", code: "FROM ros:humble\nCOPY . /ws/src/capture\nRUN cd /ws && colcon build\nCMD [\"ros2\", \"run\", \"capture\", \"node\"]", b: "`docker build -t capture .`: 이미지 만들기\n`docker run --rm -it capture`: 실행\n`docker ps`: 실행 중인 것\n`docker logs -f 이름`: 로그" },
        { h: "로봇에서 주의할 3가지", b: "1) **장치**: 카메라는 `--device /dev/video0`로 넘겨요.\n2) **네트워크**: ROS 2 통신은 보통 `--network host`가 편해요.\n3) **데이터**: 컨테이너 안 파일은 지우면 사라져요. 녹화·로그는 `-v /data:/data`로 밖에 저장해요.", tip: "Jetson·Qualcomm 같은 ARM 보드는 **arm64** 이미지가 필요해요. PC(amd64)에서 만든 이미지는 그대로 안 돌아요." }
      ],
      quiz: [
        { t: "mc", q: "이미지와 컨테이너의 관계로 맞는 것은?", o: ["이미지는 설계도, 컨테이너는 그걸 실행한 것", "컨테이너가 설계도, 이미지는 그걸 실행한 것", "둘은 이름만 다른 같은 것", "이미지는 컨테이너들을 묶은 폴더"], a: 0, ex: "클래스와 객체의 관계와 비슷해요." },
        { t: "tf", q: "컨테이너 안에 저장한 녹화 파일은 컨테이너를 지워도 남는다.", a: false, ex: "볼륨(`-v`)으로 밖에 저장하지 않으면 **같이 사라져요**." },
        { t: "fill", q: "컨테이너에 USB 카메라를 넘기기: `docker run --___ /dev/video0 capture`", o: ["device", "volume", "env", "name"], a: 0, ex: "`--device`로 장치 파일을 넘겨요." },
        { t: "mc", q: "PC(amd64)에서 만든 이미지가 Qualcomm 보드에서 'exec format error'로 안 돌아요. 원인은?", o: ["CPU 아키텍처가 달라서 (arm64 필요)", "보드 메모리가 부족해서 (OOM)", "이미지를 받다가 네트워크가 끊겨서", "실행 파일에 실행 권한(x)이 없어서"], a: 0, ex: "`docker buildx`로 **arm64** 이미지를 만들어야 해요." },
        { t: "type", q: "실행 중인 컨테이너 목록을 보는 명령은?", a: ["docker ps"], ex: "멈춘 것까지 보려면 `docker ps -a`." }
      ],
      mission: "홈랩에서 아무 이미지(`hello-world`나 `python:3.12`)를 받아 실행하고, `-v`로 폴더를 연결해 파일이 밖에 남는지 확인해보세요."
    }
  ]
});
