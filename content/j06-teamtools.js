// 취업 준비 6 · 팀에서 쓰는 Docker, SQL, Git
LP.unit({
  id: "j6", track: "job", icon: "🐳", title: "팀에서 쓰는 Docker · SQL · Git", en: "Docker, SQL & Git in a Team",
  why: "지원 직무 공고에 함께 나오는 세 도구예요. 깊이보다 '매일 쓰는 명령을 설명할 수 있다'가 목표예요",
  lessons: [
    {
      id: "j6l1", title: "Docker: 보고, 들어가고, 되살리기", en: "Docker: Look, Enter, Recover",
      learn: [
        { h: "먼저 상태를 봐요", b: "**이미지**는 설계도(멈춰 있는 파일), **컨테이너**는 그 이미지로 띄운 실행 중인 것이에요.\n문제가 생기면 이 순서로 봐요.\n• `docker ps` 지금 도는 컨테이너 · `docker ps -a` **멈춘 것까지**\n• `docker logs --tail 100 -f 이름` 마지막 100줄부터 계속 보기\n• `docker exec -it 이름 bash` 도는 컨테이너 **안으로 들어가기**\n• `docker inspect 이름` 설정 전체 (포트, 볼륨, 환경 변수)", code: "docker ps -a\ndocker logs --tail 100 -f camera\ndocker exec -it camera bash" },
        { h: "재시작 정책", b: "`--restart` 는 컨테이너가 죽었을 때 어떻게 할지예요.\n• `no` (기본): 그대로 둔다\n• `on-failure`: 에러로 죽었을 때만 다시 띄운다\n• `unless-stopped`: 내가 멈추기 전에는 항상 다시 띄운다 (재부팅 뒤에도)\nsystemd의 `Restart=` 와 같은 생각이에요. **안전망이지 해결책이 아니에요.** 계속 다시 뜨고 있다면 `docker ps` 의 STATUS에 `Restarting` 이 보여요. 그때는 로그부터 봐요." },
        { h: "볼륨과 포트", b: "컨테이너 안에 쓴 파일은 컨테이너를 **지우면 같이 사라져요**. 남겨야 하는 데이터는 **볼륨**에 둬요.\n• `-v /host/data:/data` 호스트 폴더를 컨테이너의 `/data` 로 연결\n• `-p 8080:80` **호스트 8080** → **컨테이너 80**. 왼쪽이 바깥이에요.", code: "docker run -d --name api \\\n  --restart unless-stopped \\\n  -p 8080:80 \\\n  -v /srv/api/data:/data \\\n  my-api:1.4", tip: "면접에서 'Docker를 왜 쓰나요?': 어느 기계에서나 **같은 환경**으로 돌고, 버전을 태그로 바꿔 **되돌리기 쉬워서**예요." }
      ],
      quiz: [
        { t: "mc", q: "멈춘 컨테이너까지 모두 보려면?", o: ["docker ps -a", "docker ps", "docker images", "docker logs"], a: 0, ex: "`docker ps` 는 도는 것만. `-a` 를 붙이면 **멈춘 것까지** 보여요. 죽은 컨테이너의 종료 코드도 여기 있어요." },
        { t: "fill", q: "실행 중인 컨테이너 안에서 셸을 열려면?", code: "docker ___ -it camera bash", o: ["exec", "logs", "inspect", "pull"], a: 0, ex: "`exec` 는 **이미 도는** 컨테이너 안에서 명령을 실행해요." },
        { t: "mc", q: "`-p 8080:80` 의 뜻은?", o: ["호스트의 8080 포트를 컨테이너의 80 포트로 연결", "컨테이너의 8080 을 호스트의 80 으로 연결", "포트 80 부터 8080 까지 모두 열기", "8080 초 뒤에 종료"], a: 0, ex: "**호스트:컨테이너** 순서예요. 바깥에서는 8080 으로 들어와요." },
        { t: "tf", q: "볼륨 없이 컨테이너 안에 쓴 파일은 컨테이너를 지워도(`docker rm`) 남는다.", a: false, ex: "같이 사라져요. 남길 데이터는 **볼륨**에 둬요." },
        { t: "mc", q: "컨테이너가 몇 초마다 계속 다시 시작해요. 가장 먼저 할 일은?", o: ["docker logs 로 왜 죽는지 본다", "재시작 정책을 always 로 바꾼다", "서버를 재부팅한다", "이미지를 지운다"], a: 0, ex: "재시작은 증상이에요. **로그의 마지막 줄들**에 원인이 있어요." }
      ],
      mission: "Docker가 있는 기계에서 `docker ps -a` 를 실행하고, 컨테이너 하나의 STATUS와 포트 연결을 말로 설명해보세요."
    },
    {
      id: "j6l2", title: "Docker Compose", en: "Docker Compose",
      learn: [
        { h: "여러 컨테이너를 파일 하나로", b: "긴 `docker run` 명령을 **파일에 적어둔 것**이 Compose예요. 보통 `compose.yaml` (또는 `docker-compose.yml`).\n`services` 아래에 컨테이너 하나씩을 적어요: 이미지, 포트, 볼륨, 환경 변수, 재시작 정책.", code: "services:\n  api:\n    build: .\n    ports:\n      - \"8080:8000\"\n    environment:\n      - DB_HOST=db\n    depends_on:\n      - db\n    restart: unless-stopped\n  db:\n    image: postgres:16\n    volumes:\n      - dbdata:/var/lib/postgresql/data\nvolumes:\n  dbdata:" },
        { h: "매일 쓰는 명령", b: "• `docker compose up -d` 전부 띄우기 (`-d` 는 백그라운드)\n• `docker compose ps` 상태\n• `docker compose logs -f api` 한 서비스의 로그\n• `docker compose up -d --build` 이미지를 다시 만들어 띄우기\n• `docker compose down` 컨테이너와 네트워크를 지우기. **이름 붙은 볼륨은 남아요** (`-v` 를 붙이면 볼륨도 지워요. 조심!)" },
        { h: "서비스 이름이 주소예요", b: "같은 Compose 안의 컨테이너는 **서비스 이름**으로 서로를 찾아요. `api` 는 DB에 `db:5432` 로 접속해요. `localhost` 가 아니에요.\n`depends_on` 은 **띄우는 순서**만 정해요. DB가 요청을 받을 **준비가 됐는지는 기다려주지 않아요**. 그래서 api는 접속 실패 때 다시 시도해야 해요.\n비밀번호는 yaml에 적지 않고 `.env` 파일에 두고, 그 파일은 Git에 올리지 않아요.", tip: "컨테이너 안에서 `localhost` 는 **그 컨테이너 자신**이에요. '컨테이너에서 DB에 연결이 안 돼요'의 가장 흔한 원인이에요." }
      ],
      quiz: [
        { t: "mc", q: "`docker compose up -d` 에서 `-d` 는?", o: ["백그라운드로 띄운다", "삭제한다", "디버그 모드로 띄운다", "데이터베이스만 띄운다"], a: 0, ex: "`-d` = detached. 터미널을 닫아도 계속 돌아요." },
        { t: "mc", q: "Compose 파일에 서비스 `api` 와 `db` 가 있어요. `api` 컨테이너가 DB에 접속할 때 쓰는 호스트 이름은?", o: ["db", "localhost", "postgres:16", "dbdata"], a: 0, ex: "**서비스 이름**이 호스트 이름이에요. `localhost` 는 api 컨테이너 자신이에요." },
        { t: "tf", q: "`depends_on` 만 적으면, DB가 요청을 받을 준비가 될 때까지 기다렸다가 api를 띄운다.", a: false, ex: "**순서만** 정해요. 준비됐는지 보려면 healthcheck 조건을 쓰거나, api가 다시 시도해야 해요." },
        { t: "mc", q: "옵션 없이 `docker compose down` 을 하면?", o: ["컨테이너와 네트워크는 지워지고, 이름 붙은 볼륨은 남는다", "컨테이너, 네트워크, 이름 붙은 볼륨까지 모두 지워진다", "컨테이너는 멈추기만 하고 지워지지 않고 그대로 남는다", "컨테이너와 네트워크, 받아 둔 이미지까지 함께 지워진다"], a: 0, ex: "데이터(볼륨)는 남아요. `down -v` 는 **볼륨도 지우니** 조심해요." },
        { t: "fill", q: "api 서비스의 로그를 계속 따라 보려면?", code: "docker compose ___ -f api", o: ["logs", "ps", "up", "exec"], a: 0, ex: "`logs -f` 의 `-f` 는 follow. 새 줄이 나오는 대로 보여줘요." }
      ],
      mission: "Compose 파일 하나(내 것이나 공개 예시)를 열어서 서비스마다 포트, 볼륨, 재시작 정책을 찾아 읽어보세요."
    },
    {
      id: "j6l3", title: "SQL: SELECT 와 WHERE", en: "SQL: SELECT and WHERE",
      learn: [
        { h: "표에서 꺼내기", b: "데이터베이스는 **표**(table)들이에요. 가로줄이 **행**(row), 세로줄이 **열**(column).\n`SELECT` 는 '어느 열을', `FROM` 은 '어느 표에서', `WHERE` 는 '어떤 행만'.\n`ORDER BY` 로 줄 세우고(`DESC` 는 큰 것부터), `LIMIT` 로 몇 줄만 봐요.", code: "-- events 표: id, robot, level, temp_c, ts\nSELECT robot, temp_c, ts\nFROM events\nWHERE level = 'ERROR'\nORDER BY ts DESC\nLIMIT 10;" },
        { h: "WHERE 의 조건들", b: "• 같다 `=` · 다르다 `<>` · 크다/작다 `>` `<` `>=` `<=`\n• 여러 조건: `AND`, `OR`\n• 여러 값 중 하나: `robot IN ('r1', 'r2')`\n• 글자 무늬: `robot LIKE 'r1%'` (`%` 는 아무 글자나 여러 개)\n• 비어 있음: `temp_c IS NULL`. **`= NULL` 은 아무것도 못 찾아요**\n글자 값은 **작은따옴표**로 감싸요.", code: "SELECT * FROM events\nWHERE level IN ('WARN', 'ERROR')\n  AND temp_c >= 80\n  AND ts >= '2026-12-01';" },
        { h: "바꾸는 쿼리는 조심해서", b: "`UPDATE` 와 `DELETE` 에 **WHERE 가 없으면 표 전체**가 바뀌거나 지워져요.\n안전한 습관: 같은 WHERE 로 **SELECT 를 먼저** 돌려서 몇 줄이 걸리는지 봐요.\n코드에서 쿼리를 만들 때는 값을 f-string 으로 넣지 않고 **자리 표시자**(`?` 또는 `%s`)로 넘겨요. 안 그러면 입력값이 쿼리를 바꿔버려요 (SQL 주입).", code: "cur.execute(\"SELECT * FROM events WHERE robot = ?\", (robot_name,))", tip: "지원 직무의 SQL은 대부분 '로그 표에서 어제 에러만 찾기' 수준이에요. SELECT, WHERE, ORDER BY, LIMIT 네 개로 시작해요." }
      ],
      quiz: [
        { t: "order", q: "쿼리를 쓰는 순서대로 놓으세요.", lines: ["SELECT robot, temp_c", "FROM events", "WHERE level = 'ERROR'", "ORDER BY ts DESC", "LIMIT 10;"], ex: "**SELECT → FROM → WHERE → ORDER BY → LIMIT**. 순서가 바뀌면 문법 에러예요." },
        { t: "mc", q: "`temp_c` 값이 비어 있는 행을 찾으려면?", o: ["WHERE temp_c IS NULL", "WHERE temp_c = NULL", "WHERE temp_c = ''", "WHERE temp_c = 0"], a: 0, ex: "NULL 은 '값이 없음'이라 `=` 로 비교가 안 돼요. **`IS NULL`** 을 써요." },
        { t: "mc", q: "`ORDER BY ts DESC LIMIT 1` 은 무엇을 돌려주나요?", o: ["가장 최근 행 하나", "가장 오래된 행 하나", "모든 행", "행의 개수"], a: 0, ex: "`DESC` 는 큰 것(늦은 시각)부터. 그중 첫 줄만." },
        { t: "tf", q: "`DELETE FROM events;` 처럼 WHERE 없이 실행하면 표의 모든 행이 지워진다.", a: true, ex: "그래서 같은 WHERE 로 **SELECT 를 먼저** 돌려보는 습관이 중요해요." },
        { t: "fill", q: "이름이 r1 로 시작하는 로봇을 찾으려면?", code: "SELECT * FROM events WHERE robot ___ 'r1%';", o: ["LIKE", "=", "IN", "IS"], a: 0, ex: "`LIKE` 와 `%` 로 글자 무늬를 찾아요. `=` 는 `r1%` 라는 글자 그대로만 찾아요." }
      ],
      mission: "말로 해보세요: '어제 r3 로봇의 ERROR 를 최근 것부터 20개'를 SELECT, FROM, WHERE, ORDER BY, LIMIT 로 종이에 써보기."
    },
    {
      id: "j6l4", title: "SQL: GROUP BY 와 JOIN", en: "SQL: GROUP BY and JOIN",
      learn: [
        { h: "묶어서 세기", b: "`COUNT(*)` 는 행의 개수, `AVG(열)` 은 평균, `MAX(열)` 은 최댓값이에요.\n`GROUP BY robot` 은 로봇별로 **묶어서** 각각 계산해요.\n`WHERE` 는 묶기 **전**에 행을 거르고, `HAVING` 은 묶은 **뒤**에 결과를 걸러요.", code: "SELECT robot, COUNT(*) AS n\nFROM events\nWHERE level = 'ERROR'\nGROUP BY robot\nHAVING COUNT(*) >= 5\nORDER BY n DESC;" },
        { h: "JOIN: 두 표를 잇기", b: "정보는 여러 표에 나뉘어 있어요. `events` 에는 `robot_id` 만, `robots` 에는 그 로봇의 `site` 가 있어요.\n`JOIN ... ON` 은 **두 표의 열이 같은 행끼리** 이어 붙여요.\n• `JOIN` (INNER): **양쪽에 짝이 있는** 행만\n• `LEFT JOIN`: 왼쪽 표의 행은 **모두** 남기고, 짝이 없으면 오른쪽 열은 NULL", code: "SELECT e.ts, e.level, r.site\nFROM events e\nJOIN robots r ON e.robot_id = r.id\nWHERE e.level = 'ERROR';" },
        { h: "질문을 쿼리로 바꾸기", b: "\"지난주에 에러가 가장 많았던 현장은?\"\n1) 어느 표? → events, 현장 이름은 robots 에 → **JOIN**\n2) 어떤 행? → 지난주, ERROR → **WHERE**\n3) 무엇별로? → 현장별 → **GROUP BY**\n4) 무엇을 계산? → 개수 → **COUNT**\n5) 어떻게 보기? → 많은 순서, 맨 위 하나 → **ORDER BY, LIMIT**", code: "SELECT r.site, COUNT(*) AS n\nFROM events e\nJOIN robots r ON e.robot_id = r.id\nWHERE e.level = 'ERROR' AND e.ts >= '2026-11-24'\nGROUP BY r.site\nORDER BY n DESC\nLIMIT 1;", tip: "면접에서 쿼리를 쓸 때는 이 다섯 질문을 **소리 내어** 따라가세요. 문법보다 생각하는 순서를 봐요." }
      ],
      quiz: [
        { t: "mc", q: "로봇별 에러 개수를 구하려면?", o: ["GROUP BY robot 과 COUNT(*)", "ORDER BY robot 과 LIMIT", "WHERE robot = COUNT", "JOIN robot ON COUNT"], a: 0, ex: "`GROUP BY` 로 로봇별로 묶고 `COUNT(*)` 로 각 묶음의 행을 세요." },
        { t: "mc", q: "`WHERE` 와 `HAVING` 의 차이는?", o: ["WHERE 는 묶기 전의 행을, HAVING 은 묶은 뒤의 결과를 거른다", "HAVING 은 묶기 전의 행을, WHERE 는 묶은 뒤의 결과를 거른다", "WHERE 는 숫자 열에만, HAVING 은 글자 열에만 쓴다", "HAVING 은 WHERE 의 옛날 이름이라 결과가 같다"], a: 0, ex: "'에러가 5개 이상인 로봇만'은 **묶어서 센 뒤**에야 알 수 있으니 `HAVING` 이에요." },
        { t: "mc", q: "`LEFT JOIN` 에서 오른쪽 표에 짝이 없는 왼쪽 행은?", o: ["남고, 오른쪽 열은 NULL 이 된다", "결과에서 빠진다 (INNER 처럼)", "남고, 오른쪽 열은 0 이 된다", "오른쪽 첫 행과 짝지어진다"], a: 0, ex: "`LEFT JOIN` 은 왼쪽을 **모두** 남겨요. 그냥 `JOIN` 이면 빠져요." },
        { t: "fill", q: "두 표를 잇는 조건을 적는 낱말은?", code: "FROM events e JOIN robots r ___ e.robot_id = r.id", o: ["ON", "BY", "WITH", "AS"], a: 0, ex: "`JOIN ... ON 조건`. 어떤 열이 같을 때 잇는지 적어요." },
        { t: "tf", q: "`COUNT(*)` 는 행의 개수를 센다.", a: true, ex: "맞아요. `GROUP BY` 와 함께 쓰면 묶음마다 세요." }
      ],
      mission: "말로 해보세요: '로봇별 평균 온도를 높은 순서로'를 다섯 질문(어느 표, 어떤 행, 무엇별로, 무엇을 계산, 어떻게 보기)에 따라 쿼리로 써보기."
    },
    {
      id: "j6l5", title: "Git: 팀에서 쓰기", en: "Git: Working in a Team",
      learn: [
        { h: "브랜치에서 merge request 까지", b: "팀에서는 `main` 에 바로 쓰지 않아요.\n1) **브랜치**를 만든다\n2) 고치고 **커밋**한다\n3) 서버로 **push** 한다\n4) **merge request**(GitLab) / **pull request**(GitHub)를 연다\n5) 동료가 **리뷰**하고, 통과하면 `main` 에 **merge**\n이름만 다르고 둘은 같은 거예요.", code: "git switch -c fix/cam-timeout\ngit add camera.py\ngit commit -m \"Retry camera read 3 times before failing\"\ngit push -u origin fix/cam-timeout" },
        { h: "충돌은 고장이 아니에요", b: "두 사람이 **같은 줄을 다르게** 고치면 Git이 고르지 못하고 멈춰요. 이게 **충돌**(conflict)이에요.\n파일에 표시가 생겨요. `<<<<<<<` 와 `=======` 사이가 **내 브랜치**, `=======` 와 `>>>>>>>` 사이가 **가져오는 쪽**이에요.\n고치는 법: 남길 내용으로 고치고 → **표시 세 줄을 지우고** → `git add` → `git commit`.", code: "<<<<<<< HEAD\nTIMEOUT_S = 2.0\n=======\nTIMEOUT_S = 5.0\n>>>>>>> main" },
        { h: "보기와 되돌리기", b: "• `git log --oneline` 커밋 목록 · `git diff` 아직 커밋 안 한 변경 · `git blame 파일` 줄마다 누가 언제\n• `git revert 커밋` 그 커밋을 **취소하는 새 커밋**을 만들어요. 이미 공유된 브랜치에서도 안전해요.\n• `git reset --hard` 는 기록 자체를 지워요. 공유된 브랜치에서는 쓰지 않아요.", tip: "좋은 커밋 메시지는 **무엇을, 왜**예요. `fix` 보다 `Retry camera read 3 times before failing` 이 6개월 뒤의 나를 도와요." }
      ],
      quiz: [
        { t: "order", q: "팀에서 변경을 넣는 순서는?", lines: ["브랜치를 만든다", "고치고 커밋한다", "서버로 push 한다", "merge request 를 연다", "리뷰를 받고 merge 한다"], ex: "**브랜치 → 커밋 → push → merge request → 리뷰 후 merge**." },
        { t: "mc", q: "충돌 표시에서 `<<<<<<< HEAD` 와 `=======` 사이의 내용은?", o: ["지금 내 브랜치의 내용", "가져오는 브랜치의 내용", "지워진 내용", "Git이 추천하는 정답"], a: 0, ex: "`HEAD` 는 지금 내가 있는 곳이에요. `=======` 아래가 가져오는 쪽." },
        { t: "mc", q: "이미 공유된 브랜치의 커밋 하나를 안전하게 되돌리려면?", o: ["git revert", "git reset --hard", "저장소를 지우고 다시 받는다", "git blame"], a: 0, ex: "`revert` 는 **취소하는 새 커밋**을 만들어서 다른 사람의 기록을 깨지 않아요." },
        { t: "tf", q: "충돌이 났다는 것은 Git이 고장 났다는 뜻이다.", a: false, ex: "같은 줄을 둘이 고쳐서 **사람이 골라야 한다**는 뜻이에요. 정상적인 일이에요." },
        { t: "fill", q: "새 브랜치를 만들면서 그리로 옮겨 가려면?", code: "git switch ___ fix/cam-timeout", o: ["-c", "-d", "-m", "-f"], a: 0, ex: "`-c` = create. 예전 방식은 `git checkout -b`." }
      ],
      mission: "연습용 저장소에서 일부러 충돌을 만들어보세요: 두 브랜치에서 같은 줄을 다르게 고치고 merge 한 뒤, 표시를 읽고 직접 풀어보기."
    }
  ]
});
