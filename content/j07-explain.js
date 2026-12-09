// 취업 준비 7 · 내 일 설명하기
LP.unit({
  id: "j7", track: "job", tier: 2, icon: "🗣️", title: "내 일 설명하기", en: "Explaining Your Work",
  why: "지원·필드 직무는 고치는 것만큼 설명하는 일이 많아요. 설명은 재능이 아니라 틀이 있는 기술이에요",
  lessons: [
    {
      id: "j7l1", title: "고장을 쉬운 말로 설명하기", en: "Explaining a Fault in Plain Words",
      learn: [
        { h: "듣는 사람이 알고 싶은 네 가지", b: "고객은 기술 설명보다 이 네 가지를 **이 순서로** 알고 싶어해요.\n1) **무슨 일이 있었나** (무엇이 멈췄고 무엇에 영향이 있었나)\n2) **지금은 어떤가** (돌아가고 있나)\n3) **왜 그랬나** (아는 만큼만)\n4) **다음에 무엇을 하나** (누가, 언제)\n결론부터 말해요. 과정은 물어보면 그때.", code: "The robot stopped at 14:10 because it lost its network connection.\nIt has been running again since 14:40.\nThe cause was a loose antenna cable.\nWe replaced it, and we will check the other robots this week.", wrap: true },
        { h: "전문 용어를 풀어서", b: "듣는 사람이 모르는 낱말 하나가 설명 전체를 막아요.\n• \"The watchdog restarted the service\" → \"The robot noticed that the program had frozen and restarted it by itself\"\n• \"12% packet loss\" → \"about one in eight messages was lost\"\n• \"The uplink was saturated\" → \"the robot tried to send more video than the connection can carry\"\n숫자는 **듣는 사람의 단위**로 바꿔요: 몇 분 멈췄나, 몇 번 일어났나.", tip: "연습법: 같은 고장을 동료에게, 그다음 가족에게 설명해 보세요. 가족이 이해하면 고객도 이해해요." },
        { h: "아는 것과 모르는 것을 나누기", b: "원인을 아직 모르면 **모른다고 말하고, 언제 알게 되는지**를 말해요. 추측을 사실처럼 말하면 나중에 신뢰를 잃어요.\n• \"What we know so far is ...\"\n• \"We haven't confirmed the cause yet. We'll have the log analysis by tomorrow noon.\"\n• \"To prevent this, we will ...\"\n그리고 **사람을 탓하지 않아요**. '작업자가 잘못 눌렀다'가 아니라 '그 버튼이 확인 없이 눌리게 돼 있었다. 확인 단계를 넣겠다'." }
      ],
      quiz: [
        { t: "order", q: "고객에게 고장을 설명하는 순서는?", lines: ["무슨 일이 있었고 무엇에 영향이 있었나", "지금 상태는 어떤가", "왜 그랬나 (아는 만큼)", "다음에 무엇을 하나"], ex: "**무슨 일 → 지금 → 왜 → 다음**. 고객이 가장 궁금한 것부터예요." },
        { t: "mc", q: "고객에게 가장 좋은 설명은?", o: ["로봇이 프로그램이 멈춘 걸 스스로 알아채고 다시 시작했습니다. 2분 뒤 정상으로 돌아왔습니다.", "워치독이 응답 없는 systemd 유닛에 SIGKILL을 보내고 Restart=always 설정으로 재기동했습니다.", "소프트웨어 쪽 문제로 잠깐 멈췄지만 지금은 괜찮습니다. 더 자세한 건 저희가 보겠습니다.", "카메라 프로세스의 메모리 누수 때문으로 보이며 다음 릴리스에서 패치될 예정입니다."], a: 0, ex: "**쉬운 말 + 영향(2분) + 지금 상태**가 다 있어요. 너무 짧은 답은 숨기는 것처럼 들려요." },
        { t: "mc", q: "원인을 아직 모를 때 가장 좋은 말은?", o: ["아직 원인을 확인하지 못했습니다. 내일 오전까지 로그를 분석해 알려드리겠습니다.", "아마 현장 네트워크 문제일 겁니다. 통신사에 한번 문의해 보시는 게 좋겠습니다.", "로그를 보니 저희 소프트웨어 문제는 아닌 것 같습니다. 다른 쪽을 확인해 주세요.", "재시작으로 해결했으니 다시는 이런 일이 일어나지 않을 겁니다."], a: 0, ex: "**모르는 것 + 언제 알게 되는지**. 추측을 사실처럼 말하지 않아요." },
        { t: "tf", q: "전문 용어를 많이 쓸수록 고객이 더 신뢰한다.", a: false, ex: "이해하지 못한 설명은 신뢰를 주지 않아요. **쉬운 말로 정확하게**가 실력이에요." },
        { t: "mc", q: "사람을 탓하지 않는 설명은?", o: ["그 버튼이 확인 없이 눌리게 돼 있었습니다. 확인 단계를 추가하겠습니다.", "작업자분이 교육 때와 다른 버튼을 누르셔서 멈춘 것으로 확인됐습니다.", "다음부터는 작업자분들이 설명서를 한 번 더 읽고 쓰시면 좋겠습니다.", "어느 작업자가 눌렀는지 로그로 확인해서 따로 알려드리겠습니다."], a: 0, ex: "사람이 아니라 **실수가 가능했던 구조**를 말하고, 무엇을 바꿀지 말해요." }
      ],
      mission: "최근에 본 고장 하나를 영어 네 문장으로 써보세요: what happened, current state, cause, next step. 그리고 소리 내어 읽어보세요."
    },
    {
      id: "j7l2", title: "서비스 리포트 쓰기", en: "Writing a Service Report",
      learn: [
        { h: "리포트의 여섯 칸", b: "현장 작업 뒤에는 기록을 남겨요. 칸이 정해져 있으면 쓰기도 읽기도 쉬워요.\n1) **요약**: 무슨 일, 원인, 지금 상태 (두 줄)\n2) **증상**: 언제, 무엇을 봤나\n3) **확인한 것**: 측정값, 로그\n4) **조치**: 무엇을 바꿨나, 어떤 부품\n5) **결과**: 지금 상태와 그걸 어떻게 확인했나\n6) **남은 일**: 누가, 언제까지" },
        { h: "사실과 추측을 나누고, 숫자로", b: "• \"The network was very slow\" → \"Uplink was 0.8 Mbit/s at 14:20 (normal: about 6)\"\n• \"It works now\" → \"Video was stable during a 30-minute test\"\n• 추측에는 표시를 해요: \"Probable cause: ...\", \"Not confirmed: ...\"\n**시각, 값, 단위**를 적어요. 사진과 로그 몇 줄을 붙이면 더 좋아요.\n주어를 분명히: \"I replaced the cable\" 가 \"The cable was replaced\" 보다 읽기 쉬워요." },
        { h: "짧은 예", b: "아래 정도면 충분해요. 길 필요가 없어요.", code: "Summary: Robot stopped sending video on 3 Dec. Cause: damaged antenna cable. Replaced and tested. Running normally.\n\nSymptom: Video froze at 14:10. The robot still answered ping.\n\nFindings: Uplink 0.8 Mbit/s (normal: about 6). Signal dropped whenever the mast moved.\n\nAction: Replaced the antenna cable.\n\nResult: Uplink 6.2 Mbit/s over a 30-minute test. Video stable.\n\nOpen: Inspect the cables on the other units at the next visit (me, by 20 Dec).", wrap: true, tip: "리포트는 **다음에 같은 고장을 만날 사람**을 위한 거예요. 그 사람이 10분 만에 원인을 찾을 수 있게 쓰세요. 그 사람이 6개월 뒤의 나일 때가 많아요." }
      ],
      quiz: [
        { t: "mc", q: "리포트 맨 위에 무엇을 쓰나요?", o: ["요약: 무슨 일, 원인, 지금 상태", "작업한 순서대로 시각과 명령 전부", "현장에 간 사람과 쓴 도구 목록", "고객 정보와 장비 일련번호"], a: 0, ex: "바쁜 사람은 **맨 위 두 줄**만 읽어요. 결론을 거기에 둬요." },
        { t: "mc", q: "더 좋은 문장은?", o: ["Uplink was 0.8 Mbit/s at 14:20 (normal: about 6).", "The network was very slow.", "The network had some problems.", "Something was wrong with the connection."], a: 0, ex: "**시각, 값, 단위, 평소 값**이 있어요. 읽는 사람이 얼마나 나빴는지 바로 알아요." },
        { t: "tf", q: "원인이 확실하지 않아도 리포트에는 확실한 것처럼 적는 것이 좋다.", a: false, ex: "\"Probable cause\" 처럼 **추측임을 표시**해요. 다음 사람이 틀린 길로 가지 않게요." },
        { t: "order", q: "리포트의 칸을 순서대로 놓으세요.", lines: ["요약", "증상: 언제 무엇을 봤나", "확인한 것: 측정값과 로그", "조치: 무엇을 바꿨나", "결과: 지금 상태", "남은 일: 누가 언제까지"], ex: "**요약 → 증상 → 확인 → 조치 → 결과 → 남은 일**." },
        { t: "mc", q: "'남은 일' 칸에 꼭 있어야 하는 것은?", o: ["누가, 언제까지", "미안하다는 말", "회사 소개", "날씨"], a: 0, ex: "주인과 날짜가 없는 일은 아무도 하지 않아요." }
      ],
      mission: "지난달에 한 작업 하나를 골라 여섯 칸 리포트를 영어로 써보세요. 고객 이름이나 장비 번호는 빼고, 숫자는 넣어서."
    },
    {
      id: "j7l3", title: "사용자 교육하기", en: "Training a User",
      learn: [
        { h: "말하고, 보여주고, 시켜보기", b: "사람은 **직접 해봐야** 기억해요. 순서는 셋이에요.\n1) **말한다**: 무엇을, 왜 하는지 한 문장\n2) **보여준다**: 내가 천천히 한 번\n3) **시켜본다**: 사용자가 직접, 나는 옆에서 본다\n한 번에 **한 가지**만. 기능을 다 보여주려 하면 아무것도 남지 않아요." },
        { h: "안전 먼저, 그리고 확인", b: "가장 먼저 다루는 것은 **안전**이에요: 비상 정지 버튼이 어디 있나, 로봇이 움직일 때 어디에 서면 안 되나, 하면 안 되는 일 세 가지.\n\"이해하셨어요?\" 라고 물으면 모두 \"네\" 라고 해요. 대신 **해보게** 해요.\n• \"Could you show me how you would restart it?\"\n• \"What would you do if this light turns red?\"", tip: "사용자가 틀리면 그건 내 설명이 부족했다는 정보예요. 고쳐주지 말고 한 번 더 보여주세요." },
        { h: "한 장 요약을 남겨요", b: "교육은 일주일 뒤면 반은 잊혀요. **한 장**을 남겨요.\n• 가장 흔한 상황 세 가지와 할 일 (사진과 함께)\n• 하면 안 되는 일\n• 문제가 있을 때 연락할 곳\n그리고 기록해요: 누구에게, 언제, 무엇을 가르쳤나. 인수 문서의 한 부분이 돼요." }
      ],
      quiz: [
        { t: "order", q: "교육의 순서는?", lines: ["무엇을 왜 하는지 말한다", "내가 천천히 보여준다", "사용자가 직접 해본다", "한 장 요약을 남긴다"], ex: "**말하기 → 보여주기 → 시켜보기 → 요약 남기기**." },
        { t: "mc", q: "사용자가 이해했는지 확인하는 가장 좋은 방법은?", o: ["직접 한 번 다시 시작해 보시겠어요? 라고 한다", "제가 설명한 것 이해되셨죠? 하고 확인한다", "중요한 부분을 천천히 한 번 더 설명한다", "질문 있으면 언제든 연락하라고 한다"], a: 0, ex: "'네' 라는 대답은 확인이 아니에요. **해보는 것**이 확인이에요." },
        { t: "mc", q: "교육에서 가장 먼저 다루는 것은?", o: ["안전: 비상 정지 위치와 하면 안 되는 일", "매일 쓰는 기본 화면과 시작·멈춤 버튼", "가장 자주 생기는 에러와 그 대처법", "로봇이 할 수 있는 기능 전체 둘러보기"], a: 0, ex: "다른 건 잊어도 되지만 **안전**은 안 돼요. 맨 처음에, 그리고 끝에 한 번 더." },
        { t: "tf", q: "가능한 한 많은 기능을 한 번에 보여주는 것이 좋은 교육이다.", a: false, ex: "**한 번에 한 가지**. 매일 쓰는 것부터, 나머지는 한 장 요약으로." },
        { t: "mc", q: "한 장 요약에 들어갈 것은?", o: ["가장 흔한 상황 세 가지와 할 일, 연락할 곳", "모든 에러 코드와 그 뜻을 정리한 표", "로봇의 구조도와 부품 이름", "설정 화면마다 바꿀 수 있는 값 목록"], a: 0, ex: "현장에서 급할 때 **10초 안에** 찾을 수 있어야 해요." }
      ],
      mission: "내가 잘 아는 작업 하나(예: 로봇 다시 시작하기)를 다섯 단계로 적고, 누군가에게 '말하고, 보여주고, 시켜보기'로 가르쳐보세요."
    },
    {
      id: "j7l4", title: "1분 프로젝트 이야기", en: "A One-Minute Project Story",
      learn: [
        { h: "STAR: 네 덩어리", b: "\"Tell me about a project\" 에는 틀이 있어요.\n• **S**ituation 상황: 한 문장\n• **T**ask 맡은 일: 내가 풀어야 했던 것\n• **A**ction 내가 한 일: **가장 길게**, 구체적으로\n• **R**esult 결과: 숫자와, 배운 것 하나\n영어로 1분은 약 130~150 낱말이에요. 써서 세어보면 길이가 잡혀요." },
        { h: "\"I\" 로 말하고, AI에 대해 솔직하게", b: "팀 이야기여도 **내가 한 일은 \"I\"** 로 말해요. 면접관은 팀이 아니라 나를 뽑아요.\nAI가 코드를 대부분 썼다면 그대로 말하고, **내 몫**을 구체적으로 말해요.\n\"An AI agent wrote most of the code. I defined the requirements, reviewed every diff, wrote the test plan and ran the tests on the device.\"\n모르는 것을 물으면: \"I haven't used that yet. The closest thing I've done is ..., and this is how I would learn it.\"", tip: "모르는 것이 있는 건 정상이에요. 면접관은 다 아는 사람을 찾지 않아요. **모르는 것을 어떻게 다루는지**를 봐요." },
        { h: "예: 한 이야기", b: "네 덩어리가 어디인지 보면서 읽어보세요.", code: "S: Our robots sent video over a private LTE network, and the video sometimes froze.\n\nT: I had to find out whether the network or the robot was the cause.\n\nA: I measured throughput and packet loss with iperf3 at several points on the site and compared the numbers with the video bitrate. At the far end, the uplink was lower than the bitrate.\n\nR: We lowered the bitrate and the freezes stopped. I wrote down the measurement steps so that others can repeat them.", wrap: true }
      ],
      quiz: [
        { t: "order", q: "STAR의 순서는?", lines: ["Situation: 상황", "Task: 맡은 일", "Action: 내가 한 일", "Result: 결과"], ex: "**상황 → 맡은 일 → 내가 한 일 → 결과**." },
        { t: "mc", q: "네 덩어리 중 가장 길게 말할 부분은?", o: ["Action: 내가 한 일", "Situation: 상황", "Task: 맡은 일", "넷 다 똑같이"], a: 0, ex: "상황 설명이 길어지는 게 가장 흔한 실수예요. 면접관이 듣고 싶은 건 **내가 한 일**이에요." },
        { t: "mc", q: "써보지 않은 기술을 물으면?", o: ["써보지 않았다고 말하고, 가장 가까운 경험과 어떻게 배울지 말한다", "튜토리얼에서 본 내용을 바탕으로 써본 것처럼 자신 있게 답한다", "그 기술보다 내가 잘하는 다른 기술 이야기로 넘어간다", "입사하면 금방 배울 수 있다고만 짧게 답한다"], a: 0, ex: "솔직함 + 가까운 경험 + 배우는 방법. 이 셋이면 좋은 답이에요." },
        { t: "tf", q: "팀 프로젝트는 처음부터 끝까지 \"we\" 로만 말하는 것이 좋다.", a: false, ex: "배경은 \"we\", **내가 한 일은 \"I\"**. 안 그러면 내 몫이 안 보여요." },
        { t: "mc", q: "AI가 코드를 대부분 썼다면 면접에서 어떻게 말하나요?", o: ["그 사실을 말하고, 요구 사항·리뷰·시험처럼 내가 한 일을 구체적으로 말한다", "AI 이야기는 꺼내지 않고, 프로젝트의 결과와 성과 숫자만 강조해서 말한다", "AI가 썼어도 내가 검토하고 고쳤으니 전부 내가 썼다고 말한다", "AI가 거의 다 했다고 겸손하게 말하고 다음 질문으로 넘어간다"], a: 0, ex: "숨기면 다음 질문에서 드러나요. **내 몫을 정확히** 말하는 것이 실력이에요." }
      ],
      mission: "내 프로젝트 하나를 STAR로 영어 130낱말 안에 쓰고, 시간을 재며 소리 내어 말해보세요. 고객 이름은 빼고요."
    }
  ]
});
