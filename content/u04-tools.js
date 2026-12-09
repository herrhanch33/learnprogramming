// 월드 4 · 개발자의 도구상자
LP.unit({
  id: "u4", icon: "🧰", title: "개발자의 도구상자", en: "Developer Tools",
  why: "회사에서 매일 쓰는 터미널, Git, 패키지 관리",
  lessons: [
    {
      id: "u4l1", title: "터미널과 친해지기", en: "Terminal Basics",
      learn: [
        { h: "터미널 = 글자로 컴퓨터 조종", b: "마우스 대신 **명령어(command)**를 입력해요.\n로봇 PC는 화면이 없는 경우가 많아서, 원격 접속(ssh) 후 터미널로 다 해요." },
        { h: "기본 명령어 5개", b: "`pwd` 지금 어디 있지? (print working directory)\n`ls` 여기 뭐가 있지? (`ls -la`는 숨김 파일까지 자세히)\n`cd 폴더` 폴더로 이동 (`cd ..` 위로)\n`mkdir 이름` 폴더 만들기\n`cat 파일` 파일 내용 보기" },
        { h: "알아두면 편한 것", b: "**Tab**: 자동 완성 (오타 방지 최고!)\n**↑**: 이전 명령어 다시\n**Ctrl+C**: 실행 중인 프로그램 멈추기\n`clear`: 화면 정리\n`man ls` 또는 `ls --help`: 사용법 보기", tip: "`rm`은 휴지통 없이 바로 삭제돼요. 특히 `rm -rf`는 조심!" }
      ],
      quiz: [
        { t: "type", q: "현재 위치(폴더 경로)를 보여주는 명령어는?", a: ["pwd"], ex: "**p**rint **w**orking **d**irectory." },
        { t: "type", q: "한 단계 위 폴더로 이동하는 명령어는?", a: ["cd ..", "cd ../"], ex: "`..`은 **상위 폴더**를 뜻해요." },
        { t: "mc", q: "실행 중인 프로그램(예: ROS 노드)을 멈추는 키는?", o: ["Ctrl + C", "Ctrl + V", "Ctrl + Z", "Esc"], a: 0, ex: "**Ctrl+C**는 터미널에서 '중단' 신호예요. (복사가 아니에요!)" },
        { t: "mc", q: "숨김 파일까지 자세히 목록을 보는 명령어는?", o: ["`ls -la`", "`ls`", "`pwd -a`", "`cat -la`"], a: 0, ex: "`-l` 자세히, `-a` 숨김 파일(.으로 시작) 포함." },
        { t: "tf", q: "터미널에서 `rm`으로 지운 파일은 휴지통에서 되살릴 수 있다.", a: false, ex: "`rm`은 **바로 삭제**예요. 신중하게!" }
      ],
      mission: "터미널을 열고 `pwd` → `ls -la` → `mkdir test_ws` → `cd test_ws` → `pwd` 순서로 해보세요."
    },
    {
      id: "u4l2", title: "파일 경로", en: "File Paths",
      learn: [
        { h: "경로 = 파일의 주소", b: "Linux는 모든 것이 **`/`(루트)**에서 시작하는 나무 구조예요.\n`/home/me/ros2_ws/src/camera/main.py`", tip: "Windows는 `\\`, Linux/Mac은 `/`를 써요." },
        { h: "절대 경로 vs 상대 경로", b: "**절대 경로(absolute)**: `/`부터 전부 쓴 주소. 어디서든 같은 곳.\n**상대 경로(relative)**: 지금 위치 기준. `src/main.py`\n`.` 현재 폴더, `..` 상위 폴더, `~` 내 홈 폴더" },
        { h: "경로 때문에 생기는 에러", b: "`FileNotFoundError`의 대부분은 **실행한 위치**가 달라서 상대 경로가 어긋난 거예요.\n코드에서 모델 파일, 캘리브레이션 파일을 읽을 때 자주 만나요.", code: "# 실행 위치에 따라 결과가 달라질 수 있음\nopen(\"config/camera.yaml\")\n\n# 확인하는 법\nimport os\nprint(os.getcwd())   # 지금 위치" }
      ],
      quiz: [
        { t: "mc", q: "다음 중 **절대 경로**는?", o: ["`/home/me/data.txt`", "`../me/data.txt`", "`./home/me/data.txt`", "`~me/../data.txt`"], a: 0, ex: "**`/`로 시작**하면 절대 경로예요." },
        { t: "mc", q: "`~`가 뜻하는 것은?", o: ["내 홈 폴더", "루트 폴더", "현재 폴더", "휴지통"], a: 0, ex: "`~` = `/home/사용자이름`." },
        { t: "mc", q: "`/home/me/ws/src`에서 `cd ../..` 하면 어디로 갈까요?", o: ["`/home/me`", "`/home`", "`/home/me/ws`", "`/`"], a: 0, ex: "src → ws → me. 두 단계 위." },
        { t: "mc", q: "같은 코드가 어떤 폴더에서 실행하면 되고, 다른 폴더에선 `FileNotFoundError`. 가장 큰 원인은?", o: ["상대 경로가 실행 위치 기준이라서", "폴더마다 Python 버전이 달라서", "파일 권한이 읽기 전용이라서", "파일 이름에 공백이 있어서"], a: 0, ex: "상대 경로는 **현재 작업 폴더** 기준이에요." },
        { t: "tf", q: "`.`은 현재 폴더, `..`은 상위 폴더를 뜻한다.", a: true, ex: "`./run.sh`는 '현재 폴더의 run.sh 실행'이에요." }
      ],
      mission: "회사 코드에서 파일을 여는 부분(`open(`, `imread(`, `.yaml`)을 찾아 절대 경로인지 상대 경로인지 확인해보세요."
    },
    {
      id: "u4l3", title: "Git: 코드의 타임머신", en: "Git Basics",
      learn: [
        { h: "Git = 저장 포인트", b: "게임의 세이브 포인트처럼, 코드의 상태를 **커밋(commit)**으로 저장해요.\n언제든 예전 상태를 보거나 되돌릴 수 있어요." },
        { h: "기본 흐름", b: "1) 파일 수정\n2) `git add 파일` 저장할 것 고르기 (staging)\n3) `git commit -m \"메시지\"` 세이브!\n4) `git push` GitHub 같은 원격 저장소로 올리기\n`git pull` 남이 올린 것 받아오기\n`git status` 지금 상태 보기 (가장 자주 씀!)" },
        { h: "브랜치 = 평행 세계", b: "**브랜치(branch)**에서 새 기능을 만들고, 완성되면 **Pull Request(PR)**로 리뷰받아 main에 합쳐요(merge).\n`git checkout -b fix-camera` 새 브랜치 만들고 이동", tip: "커밋 메시지는 '무엇을, 왜'를 짧게: `카메라 FPS 설정값 30→60 변경`." }
      ],
      quiz: [
        { t: "order", q: "수정한 코드를 GitHub에 올리는 순서는?", lines: ["git add main.py", "git commit -m \"FPS 수정\"", "git push"], ex: "**add → commit → push**." },
        { t: "type", q: "지금 무엇이 바뀌었는지 상태를 보는 git 명령어는? (git ___)", a: ["git status", "status"], ex: "`git status`는 아무리 자주 써도 괜찮아요." },
        { t: "mc", q: "다른 사람이 올린 최신 코드를 받아오는 명령어는?", o: ["`git pull`", "`git push`", "`git commit`", "`git add`"], a: 0, ex: "pull = 당겨오기, push = 밀어 올리기." },
        { t: "mc", q: "브랜치(branch)를 쓰는 가장 큰 이유는?", o: ["main을 건드리지 않고 따로 작업하려고", "저장소의 전체 파일 크기를 줄이려고", "커밋을 서버에 더 빨리 올리려고", "인터넷 없이도 커밋할 수 있으려고"], a: 0, ex: "실험은 브랜치에서, 검증 후 PR로 합쳐요." },
        { t: "tf", q: "`git commit`만 하면 GitHub에도 자동으로 올라간다.", a: false, ex: "commit은 **내 컴퓨터에만** 저장. 올리려면 `git push`." }
      ],
      mission: "회사 저장소에서 `git log --oneline -10`으로 최근 커밋 10개를 읽어보세요. 팀이 어떤 작업을 하는지 보여요."
    },
    {
      id: "u4l4", title: "패키지와 가상환경", en: "pip & venv",
      learn: [
        { h: "패키지 = 남이 만든 도구 상자", b: "직접 다 만들 필요 없어요. `import`로 가져다 써요.\n**numpy**(숫자 계산), **opencv-python**(이미지), **torch**(AI) 등.", code: "pip install numpy\n\n# 코드에서\nimport numpy as np" },
        { h: "가상환경 = 프로젝트별 방", b: "프로젝트마다 필요한 버전이 달라요. **가상환경(venv)**은 프로젝트마다 패키지를 따로 담는 방이에요.", code: "python3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt" },
        { h: "requirements.txt", b: "필요한 패키지 목록 파일. 다른 사람(또는 로봇 PC)이 **같은 환경**을 만들 수 있어요.\n`pip freeze > requirements.txt`로 만들 수 있어요.", tip: "ROS 2는 시스템 Python을 쓰는 경우가 많아요. 가상환경과 섞을 땐 팀 규칙을 확인하세요." }
      ],
      quiz: [
        { t: "mc", q: "패키지를 설치하는 명령어는?", o: ["`pip install 이름`", "`import 이름`", "`git install 이름`", "`cd 이름`"], a: 0, ex: "설치는 **터미널에서 pip**, 사용은 **코드에서 import**." },
        { t: "mc", q: "`import numpy as np`에서 `as np`의 의미는?", o: ["numpy를 np라는 짧은 이름으로 부르겠다", "numpy 대신 np 패키지를 설치한다", "numpy의 np 버전을 골라 쓴다", "numpy 안의 np 함수만 가져온다"], a: 0, ex: "별명(alias). 다들 `np`, `cv2`, `plt`처럼 써요." },
        { t: "mc", q: "가상환경(venv)을 쓰는 이유는?", o: ["프로젝트마다 패키지와 버전을 분리하려고", "같은 코드를 더 빠르게 실행하려고", "GPU 드라이버를 자동으로 설치하려고", "인터넷 없이도 pip을 쓸 수 있으려고"], a: 0, ex: "A 프로젝트는 numpy 1.x, B는 2.x... 충돌 방지!" },
        { t: "type", q: "requirements.txt에 적힌 패키지를 한 번에 설치하는 명령어는? (pip install -r ___)", a: ["pip install -r requirements.txt", "requirements.txt"], ex: "`-r`은 '파일에서 읽기(read)'." },
        { t: "tf", q: "`ModuleNotFoundError`는 가상환경을 활성화하지 않아서 생길 수도 있다.", a: true, ex: "패키지는 가상환경 안에 설치했는데, 밖에서 실행하면 못 찾아요." }
      ],
      mission: "`pip list`로 지금 설치된 패키지를 보고, numpy와 opencv 버전을 확인해보세요."
    }
  ]
});
