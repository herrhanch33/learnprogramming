// 취업 준비 1 · 셸과 원격 접속
LP.unit({
  id: "j1", track: "job", icon: "🐚", title: "셸과 원격 접속", en: "Shell & Remote Access",
  why: "로그를 빨리 걸러 보고, 스크립트를 읽고, 멀리 있는 로봇에 안전하게 붙고, 혼자서도 살아 있게 만들기",
  lessons: [
    {
      id: "j1l1", title: "파이프, grep, 리다이렉트", en: "Pipes, grep & Redirects",
      learn: [
        { h: "파이프 | : 작은 명령을 이어 붙이기", b: "`|` 는 앞 명령의 **출력**을 뒤 명령의 **입력**으로 넘겨요.\n로그 수만 줄에서 필요한 줄만 남기는 가장 빠른 방법이에요.\n아래는 '카메라 서비스 로그 → error가 든 줄만 → 마지막 20줄'.", code: "journalctl -u capture | grep -i error | tail -n 20" },
        { h: "grep 옵션 5개와 세기", b: "`-i` 대소문자 무시 · `-v` 그 낱말이 **없는** 줄 · `-n` 줄 번호 · `-r` 폴더 안 전부 · `-c` 줄 수만\n`wc -l` 은 줄 수를 세요.\n`sort | uniq -c | sort -nr` 은 **같은 줄이 몇 번 나왔는지** 많은 순서로 보여줘요.", code: "grep -c \"timeout\" app.log          # timeout 이 든 줄 수\ngrep \"ERROR\" app.log | sort | uniq -c | sort -nr | head -5" },
        { h: "리다이렉트: 출력을 파일로", b: "`>` 는 **덮어쓰기**, `>>` 는 **끝에 덧붙이기**.\n출력에는 두 길이 있어요: 정상 출력(1번, stdout)과 에러 출력(2번, stderr).\n`2>` 는 에러만, `2>&1` 은 에러를 정상 출력과 **같은 곳으로** 보내요.", code: "./test.sh > result.txt 2>&1    # 결과와 에러를 한 파일에\n./test.sh >> history.txt       # 기존 내용 뒤에 덧붙이기", tip: "현장에서 `>` 로 로그 파일을 덮어써서 증거를 지우는 실수가 흔해요. 확실하지 않으면 `>>` 를 쓰세요." }
      ],
      quiz: [
        { t: "mc", q: "`cat app.log | grep ERROR | wc -l` 의 결과는?", o: ["ERROR가 든 줄의 수", "ERROR라는 낱말의 글자 수", "app.log 전체 줄 수", "ERROR가 없는 줄의 수"], a: 0, ex: "grep이 ERROR가 든 줄만 남기고, `wc -l` 이 그 **줄 수**를 세요." },
        { t: "fill", q: "대소문자를 가리지 않고 timeout을 찾으려면?", code: "grep ___ timeout app.log", o: ["-i", "-v", "-c", "-r"], a: 0, ex: "`-i` = ignore case. Timeout, TIMEOUT도 잡혀요." },
        { t: "tf", q: "`>` 는 파일의 기존 내용 뒤에 덧붙인다.", a: false, ex: "`>` 는 **덮어써요**. 덧붙이기는 `>>`." },
        { t: "type", q: "에러 출력(stderr)의 번호는?", a: ["2"], ex: "0 = 입력(stdin), 1 = 정상 출력(stdout), **2** = 에러 출력(stderr). 그래서 `2>` 예요." },
        { t: "mc", q: "`grep ERROR app.log | sort | uniq -c | sort -nr | head -5` 가 보여주는 것은?", o: ["가장 자주 나온 에러 줄 5개와 횟수", "가장 최근에 나온 에러 5줄", "에러가 아닌 줄 중 처음 5개", "알파벳 순으로 정렬한 에러 5줄"], a: 0, ex: "`uniq -c` 가 같은 줄을 세고, `sort -nr` 이 **많은 순서**로 줄 세워요. 어떤 에러가 제일 흔한지 한눈에 보여요." }
      ],
      mission: "로봇이나 홈서버의 로그 하나를 골라 `grep -i error | sort | uniq -c | sort -nr | head` 로 가장 흔한 에러 3개를 찾아보세요."
    },
    {
      id: "j1l2", title: "셸 스크립트 읽기", en: "Reading Shell Scripts",
      learn: [
        { h: "스크립트 = 명령을 파일에 적은 것", b: "첫 줄 `#!/usr/bin/env bash` (shebang)은 '이 파일은 bash로 실행'이라는 뜻이에요.\n변수는 `이름=값`. **= 양옆에 공백이 없어야** 해요. 쓸 때는 `\"$이름\"` 처럼 따옴표로 감싸요.\n`chmod +x 파일` 로 실행 권한을 줘요.", code: "#!/usr/bin/env bash\nHOST=10.0.0.21\necho \"checking $HOST\"\nping -c 1 \"$HOST\"" },
        { h: "종료 코드: 0이면 성공", b: "모든 명령은 끝날 때 숫자를 남겨요. **0 = 성공, 0이 아니면 실패**.\n`$?` 로 바로 앞 명령의 종료 코드를 봐요.\n`A && B` 는 A가 **성공하면** B를, `A || B` 는 A가 **실패하면** B를 실행해요.", code: "ping -c 1 10.0.0.21 && echo \"up\" || echo \"down\"\n\nif systemctl is-active --quiet capture; then\n  echo \"capture is running\"\nfi" },
        { h: "안전한 첫 줄: set -euo pipefail", b: "`set -e` 명령이 실패하면 **거기서 멈춤**\n`set -u` 정의 안 된 변수를 쓰면 **에러**\n`set -o pipefail` 파이프 중간에서 실패해도 실패로 봄\n이게 없으면 스크립트는 실패한 줄을 지나쳐 **끝까지 달려요**.", tip: "`rm -rf \"$DIR/\"` 에서 DIR이 비어 있으면 `/` 를 지우려 해요. `set -u` 와 따옴표가 이런 사고를 막아요. AI가 쓴 스크립트를 볼 때 제일 먼저 확인할 줄이에요." }
      ],
      quiz: [
        { t: "mc", q: "명령의 종료 코드가 0이면?", o: ["성공", "실패", "아직 실행 중", "권한 없음"], a: 0, ex: "**0 = 성공**. 0이 아닌 값은 실패이고, 숫자가 실패 이유를 나타내기도 해요." },
        { t: "bug", q: "이 스크립트에서 에러가 나는 줄은?", lines: ["#!/usr/bin/env bash", "HOST = 10.0.0.21", "ping -c 1 \"$HOST\"", "echo \"done\""], a: 1, ex: "변수 대입은 **= 양옆에 공백이 없어야** 해요: `HOST=10.0.0.21`. 공백이 있으면 bash는 `HOST` 라는 명령을 찾아요." },
        { t: "fill", q: "앞 명령이 성공했을 때만 뒤 명령을 실행하려면?", code: "mkdir build ___ cd build", o: ["&&", "||", "|", ";"], a: 0, ex: "`&&` = 그리고(성공하면). `;` 은 성공 여부와 상관없이 다음을 실행해요." },
        { t: "tf", q: "`set -e` 를 쓰면 명령이 실패해도 스크립트가 끝까지 진행된다.", a: false, ex: "반대예요. `set -e` 는 실패한 줄에서 **멈춰요**." },
        { t: "mc", q: "정의하지 않은 변수를 쓰면 에러로 멈추게 하는 것은?", o: ["set -u", "set -x", "chmod +x", "set +e"], a: 0, ex: "`set -u` (unset). `set -x` 는 실행하는 명령을 화면에 보여주는 **디버깅용**이에요." }
      ],
      mission: "회사나 집의 셸 스크립트 하나를 열어 첫 줄(shebang)과 `set -e` 가 있는지 보고, 변수에 따옴표가 빠진 곳을 찾아보세요."
    },
    {
      id: "j1l3", title: "SSH: 키, 설정, 터널", en: "SSH: Keys, Config & Tunnels",
      learn: [
        { h: "SSH 키: 비밀번호 대신 열쇠 한 쌍", b: "`ssh-keygen -t ed25519` 는 열쇠 두 개를 만들어요.\n• **개인 키**(private): 내 PC에만. 절대 공유하지 않아요.\n• **공개 키**(public, `.pub`): 원격 장비의 `~/.ssh/authorized_keys` 에 넣어요.\n`ssh-copy-id user@host` 가 공개 키를 대신 넣어줘요.", tip: "로봇 여러 대에 **같은 비밀번호**를 쓰는 것보다, 사람마다 키를 쓰고 비밀번호 로그인을 끄는 쪽이 안전해요. 누가 나가면 그 사람의 공개 키만 지우면 돼요." },
        { h: "~/.ssh/config 로 짧게", b: "접속 정보를 적어 두면 `ssh robot1` 한 마디로 붙어요.\n`ProxyJump` 는 **중간 서버를 거쳐서** 들어가게 해요.\n파일 복사는 `scp`, 끊겨도 이어받으려면 `rsync -av --partial`.", code: "Host robot1\n  HostName 10.0.0.21\n  User robot\n  ProxyJump gateway\n\n# 사용\nssh robot1\nscp capture.log robot1:/tmp/" },
        { h: "터널: 포트를 SSH 안으로 통과시키기", b: "`ssh -L 8080:localhost:80 robot1`\n= **내 PC의 8080** 으로 들어온 것을 **로봇의 80** 으로 보내요. 로봇의 웹 화면을 내 브라우저에서 `localhost:8080` 으로 볼 수 있어요.\n로봇이 NAT 뒤(사설 LTE 등)에 있으면 밖에서 먼저 들어갈 수 없어요. **로봇이 먼저 밖으로 연결을 여는** 역방향 터널(`-R`)이나 VPN을 써요." }
      ],
      quiz: [
        { t: "mc", q: "원격 장비의 `authorized_keys` 에 넣는 것은?", o: ["공개 키", "개인 키", "비밀번호", "IP 주소"], a: 0, ex: "**공개 키**만 넣어요. 개인 키는 내 PC를 떠나지 않아요." },
        { t: "tf", q: "개인 키(private key)는 팀원과 공유해도 괜찮다.", a: false, ex: "개인 키를 가진 사람은 **나로 로그인**할 수 있어요. 사람마다 자기 키를 써요." },
        { t: "fill", q: "내 PC의 8080 포트를 로봇의 80 포트로 연결하려면?", code: "ssh ___ 8080:localhost:80 robot1", o: ["-L", "-p", "-v", "-i"], a: 0, ex: "`-L` = Local forward. `-R` 은 반대 방향(원격의 포트를 내 쪽으로)." },
        { t: "mc", q: "로봇이 NAT 뒤에 있어서 밖에서 직접 접속할 수 없어요. 가장 알맞은 방법은?", o: ["로봇이 먼저 밖으로 연결을 여는 역방향 터널이나 VPN", "공유기에서 22번 포트를 열어 로봇으로 넘기기", "로봇에 고정 공인 IP를 받아서 직접 접속하기", "로봇의 ssh 포트를 22에서 2222로 바꾸기"], a: 0, ex: "NAT는 **안에서 밖으로** 나가는 연결만 받아줘요. 그래서 로봇이 먼저 연결을 열어야 해요." },
        { t: "type", q: "ssh config에서 중간 서버를 거쳐 접속하게 하는 옵션 이름은?", a: ["ProxyJump"], ex: "`ProxyJump gateway` = gateway를 거쳐서 들어가요. 명령줄에서는 `ssh -J gateway robot1`." }
      ],
      mission: "`~/.ssh/config` 에 자주 붙는 장비 하나를 `Host` 로 등록하고, 짧은 이름으로 접속되는지 확인해보세요."
    },
    {
      id: "j1l4", title: "혼자서도 살아 있는 로봇", en: "Robots That Stay Up Alone",
      learn: [
        { h: "죽은 것과 멈춘 것은 달라요", b: "프로그램이 **죽으면**(crash) `Restart=on-failure` 가 다시 살려요.\n하지만 살아는 있는데 **멈춰서**(hang) 일을 안 하면 systemd는 몰라요.\n**워치독**: 프로그램이 주기적으로 '나 살아 있어' 신호를 보내고, `WatchdogSec` 안에 신호가 없으면 systemd가 죽이고 다시 시작해요.", code: "[Service]\nType=notify\nExecStart=/opt/robot/capture\nWatchdogSec=30\nRestart=on-failure" },
        { h: "재시작 폭주 막기", b: "설정이 틀려 시작하자마자 죽는 서비스는 무한히 재시작하며 로그와 CPU를 태워요.\nsystemd는 기본으로 **10초 안에 5번** 시작에 실패하면 재시작을 **그만둬요**.\n`RestartSec=3` 으로 사이를 띄우고, `systemctl status` 에서 재시작 횟수를 확인해요.", tip: "'재시작해서 지금은 돌아요'는 보고의 끝이 아니에요. **왜 죽었는지**와 **몇 번 죽었는지**가 보고예요." },
        { h: "밖에서 확인하기: 하트비트", b: "현장 로봇은 사람이 보고 있지 않아요. 로봇이 **주기적으로 신호(하트비트)**를 보내고, 서버는 **일정 시간 신호가 없으면** 알람을 울려요.\n에러가 났을 때 알리는 방식은 로봇이 통째로 꺼지면 아무것도 못 보내요. **소식이 없는 것**을 감지해야 해요.\n주기적인 점검(디스크 남은 공간, 시간 동기화)은 systemd timer나 cron으로 돌려요." }
      ],
      quiz: [
        { t: "mc", q: "프로세스가 살아는 있지만 멈춰서 일을 안 해요. 이걸 잡아내는 것은?", o: ["워치독 (WatchdogSec)", "Restart=on-failure 만", "chmod +x", "ssh-keygen"], a: 0, ex: "멈춘 프로그램은 '실패'하지 않아서 Restart가 못 봐요. **신호가 끊긴 것**을 보는 워치독이 필요해요." },
        { t: "tf", q: "`Restart=on-failure` 만 있으면 멈춘(hang) 프로그램도 다시 시작된다.", a: false, ex: "죽지 않았으니 systemd가 보기엔 **정상**이에요. 워치독이 있어야 해요." },
        { t: "mc", q: "하트비트 감시는 언제 알람을 울리나요?", o: ["일정 시간 동안 신호가 오지 않을 때", "신호가 평소보다 자주 올 때", "로봇이 에러 메시지를 보낼 때만", "하루에 한 번 정해진 시각에"], a: 0, ex: "로봇이 꺼지면 에러도 못 보내요. **소식이 없는 것**이 신호예요." },
        { t: "fill", q: "30초 안에 '살아 있음' 신호가 없으면 다시 시작하게 하려면?", code: "[Service]\n___=30", o: ["WatchdogSec", "RestartSec", "TimeoutSec", "SleepSec"], a: 0, ex: "`RestartSec` 은 재시작 **사이의 대기 시간**이에요." },
        { t: "mc", q: "서비스가 시작하자마자 계속 죽어요. systemd는 기본으로 어떻게 하나요?", o: ["짧은 시간에 여러 번 실패하면 재시작을 그만둔다", "Restart가 없어도 성공할 때까지 계속 재시작한다", "세 번 실패하면 장비 전체를 재부팅한다", "실패한 서비스를 비활성화(disable)한다"], a: 0, ex: "기본은 **10초 안에 5번**. 그 뒤에는 failed 상태로 두고 사람이 원인을 보게 해요." }
      ],
      mission: "내가 돌리는 서비스 하나를 골라 '죽으면 / 멈추면 / 장비가 통째로 꺼지면' 각각 누가 어떻게 알아채는지 세 줄로 적어보세요."
    },
    {
      id: "j1l5", title: "원격 디버깅 실전: 죽은 서비스 찾기", en: "Remote Debugging: Finding a Dead Service",
      learn: [
        { h: "먼저 보고, 나중에 고쳐요", b: "'로봇이 영상을 안 보내요.' 접속해서 **재시작부터 하면 단서가 사라져요**.\n1) `systemctl status 이름`: 지금 상태, 언제부터, 몇 번 재시작했나, 마지막 로그 몇 줄\n2) `journalctl -u 이름 -n 50`: **죽기 직전**의 로그\n읽을 때는 맨 아래의 마지막 에러에서 위로 올라가요.", code: "ssh robot1\nsystemctl status capture\njournalctl -u capture -n 50 --no-pager" },
        { h: "흔한 범인 네 가지", b: "서비스 로그가 애매하면 장비 상태를 봐요.\n• **디스크**: `df -h` 가득 차면 로그도 파일도 못 써요\n• **메모리**: `free -h`, 그리고 커널이 프로세스를 죽였는지(out of memory)\n• **포트와 프로세스**: `ss -tlnp` 누가 어느 포트를 듣고 있나\n• **시간**: `timedatectl` 시계가 틀리면 인증서 확인이 실패하고 로그 순서가 섞여요", code: "df -h\nfree -h\njournalctl -k | grep -i \"out of memory\"\nss -tlnp\ntimedatectl" },
        { h: "고친 뒤: 확인하고 적기", b: "고쳤으면 **한동안 지켜봐요**: `journalctl -u 이름 -f` 는 새 로그를 실시간으로 보여줘요.\n그리고 네 줄을 적어요.\n1) 증상: 무엇이 안 됐나\n2) 원인: 무엇 때문이었나\n3) 조치: 무엇을 바꿨나\n4) 확인: 어떻게 확인했고, 다시 안 나게 무엇을 했나", tip: "이 네 줄이 그대로 **서비스 보고서**이고, 면접에서 말할 **이야기**예요. 고친 날 적어 두면 석 달 뒤에도 말할 수 있어요." }
      ],
      quiz: [
        { t: "order", q: "멀리 있는 로봇의 서비스가 죽었어요. 순서는?", lines: ["ssh로 접속한다", "systemctl status 로 상태와 재시작 횟수를 본다", "journalctl 로 죽기 직전 로그를 읽는다", "원인을 고치고 서비스를 다시 시작한다", "한동안 로그를 지켜보며 확인한다"], ex: "**보고 → 읽고 → 고치고 → 확인**. 재시작을 먼저 하면 단서가 사라져요." },
        { t: "mc", q: "접속하자마자 재시작부터 하면 좋지 않은 이유는?", o: ["죽은 순간의 상태와 단서가 사라질 수 있다", "재시작하면 설정 파일이 초기화된다", "재시작 중에 ssh 연결이 끊겨 다시 못 들어온다", "재시작은 고객의 허락이 있어야만 할 수 있다"], a: 0, ex: "'재시작하니 돌아요'는 **원인을 모르는 상태**예요. 같은 고장이 다시 와요." },
        { t: "fill", q: "디스크에 남은 공간을 보려면?", code: "___ -h", o: ["df", "ss", "cd", "ps"], a: 0, ex: "`df -h` = disk free. `-h` 는 사람이 읽기 쉬운 단위(GB)." },
        { t: "mc", q: "로그의 마지막 줄이 `No space left on device` 예요. 무슨 뜻인가요?", o: ["디스크가 가득 찼다", "메모리가 부족하다", "네트워크가 끊겼다", "CPU가 과열됐다"], a: 0, ex: "**디스크**가 가득 찬 거예요. 오래된 로그나 기록 파일이 범인일 때가 많아요." },
        { t: "fill", q: "서비스의 새 로그를 실시간으로 따라 보려면?", code: "journalctl -u capture ___", o: ["-f", "-n", "-k", "-b"], a: 0, ex: "`-f` = follow. `-n 50` 은 마지막 50줄, `-k` 는 커널 로그, `-b` 는 이번 부팅." }
      ],
      mission: "최근에 고친 고장 하나를 '증상 / 원인 / 조치 / 확인' 네 줄로 적어보세요."
    }
  ]
});
