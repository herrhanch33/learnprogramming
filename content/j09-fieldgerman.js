// 취업 준비 9 · 현장 독일어 낱말
LP.unit({
  id: "j9", track: "job", tier: 2, icon: "📒", title: "현장 독일어 낱말", en: "Field German Words",
  why: "면접은 영어여도 공고, 현장의 표지와 문서, 동료의 말에는 이 낱말들이 나와요. 한 번에 여섯 개씩만",
  lessons: [
    {
      id: "j9l1", title: "설치와 인수", en: "Commissioning and Acceptance",
      learn: [
        { h: "켜고, 확인받기", b: "**die Inbetriebnahme** 시운전. 설치한 설비를 처음 켜고 맞추는 일\n예: Die Inbetriebnahme der Anlage beginnt am Montag. (설비 시운전은 월요일에 시작해요.)\n\n**die Abnahme** 인수 (검사). 고객이 '받겠습니다' 하고 확인하는 일\n예: Die Abnahme war erfolgreich. (인수 검사를 통과했어요.)\n\n**die Werksabnahme** 공장 인수 시험 (FAT). 보내기 전에 만든 곳에서 하는 인수\n(고객 현장에서 하는 인수는 SAT 라고 해요.)" },
        { h: "설비와 그 안의 것", b: "**die Anlage** 설비, 시스템 전체\n예: Die Anlage läuft wieder. (설비가 다시 돌아가요.)\n\n**der Schaltschrank** 제어반 (전기 부품이 든 캐비닛)\n\n**der Schaltplan** 회로도\n예: Der Schaltplan liegt im Schaltschrank. (회로도는 제어반 안에 있어요.)" },
        { h: "긴 낱말은 쪼개요", b: "독일어의 긴 낱말은 짧은 낱말을 붙인 거예요. **뒤에서부터** 읽으면 돼요.\n• In-betrieb-nahme = in Betrieb nehmen(운전 상태로 만들다) → 시운전\n• Werk-s-abnahme = Werk(공장) + Abnahme(인수)\n• Schalt-schrank = schalten(스위치를 넣다) + Schrank(장) → 제어반\n• Schalt-plan = schalten + Plan(도면) → 회로도\n공고의 한 줄: \"Inbetriebnahme und Abnahme von Anlagen beim Kunden\" = 고객 현장에서 설비의 시운전과 인수", tip: "외우려 하지 말고 복습 상자에 맡기세요. 오늘은 한 번 읽고 문제만 풀면 돼요." }
      ],
      quiz: [
        { t: "mc", q: "**Inbetriebnahme** 의 뜻은?", o: ["시운전", "정비", "고장", "출장"], a: 0, ex: "in Betrieb nehmen = 운전 상태로 만들다. 그래서 **시운전**(commissioning)." },
        { t: "mc", q: "'회로도'는 독일어로?", o: ["der Schaltplan", "der Schaltschrank", "die Anlage", "die Abnahme"], a: 0, ex: "Plan = 도면. **Schaltplan** 은 회로도, Schaltschrank 는 제어반(Schrank = 장)." },
        { t: "mc", q: "**Abnahme** 는 무엇인가요?", o: ["고객이 확인하고 받는 인수 검사", "처음으로 켜서 맞추는 시운전", "정기적으로 하는 점검과 정비", "고장 난 부품을 떼어내는 일"], a: 0, ex: "**인수**(acceptance). 공장에서 하면 Werksabnahme(FAT)예요." },
        { t: "mc", q: "\"Die Anlage läuft wieder.\" 의 뜻은?", o: ["설비가 다시 돌아가요", "설비가 고장 났어요", "설비를 주문했어요", "설비가 너무 느려요"], a: 0, ex: "Anlage = 설비, läuft = 돌아간다, wieder = 다시." },
        { t: "tf", q: "**Werksabnahme** 는 고객 현장에 설치한 뒤에 하는 시험이다.", a: false, ex: "Werk = 공장. **보내기 전에 만든 곳에서** 하는 인수 시험(FAT)이에요." }
      ],
      mission: "채용 공고나 제품 설명서 하나에서 오늘의 낱말 여섯 개 중 몇 개가 보이는지 찾아보세요."
    },
    {
      id: "j9l2", title: "제어와 전기", en: "Control and Electrics",
      learn: [
        { h: "제어하는 것들", b: "**die Steuerung** 제어 장치, 제어 시스템\n예: Die Steuerung meldet eine Störung. (제어 장치가 고장을 알려요.)\n\n**die SPS** PLC. speicherprogrammierbare Steuerung 의 줄임말\n\n**die Schnittstelle** 인터페이스 (두 시스템이 만나는 곳)\n예: Wir prüfen die Schnittstelle zwischen Roboter und SPS. (로봇과 PLC 사이의 인터페이스를 확인해요.)\n\n**das Netzwerk** 네트워크" },
        { h: "전기와 움직임", b: "**die Spannung** 전압\n예: Die Spannung beträgt 24 Volt. (전압은 24볼트예요.)\n\n**der Strom** 전류 (일상에서는 '전기'라는 뜻으로도 써요)\n\n**der Antrieb** 구동 장치 (모터와 드라이버)\n예: Der Antrieb zieht zu viel Strom. (구동 장치가 전류를 너무 많이 써요.)" },
        { h: "헷갈리기 쉬운 것", b: "• **Spannung** 은 전압, **Strom** 은 전류예요. 영어 stream(흐름)을 떠올리면 Strom = 흐르는 것\n• **Steuerung** 은 steuern(조종하다)에서 왔어요. 자동차의 Steuer 는 핸들\n• **Schnittstelle** = Schnitt(자른 면) + Stelle(자리). 두 쪽이 맞닿는 자리\n공고의 한 줄: \"Kenntnisse in SPS-Programmierung von Vorteil\" = PLC 프로그래밍 지식이 있으면 좋음", tip: "'von Vorteil' 은 '있으면 좋음'이에요. 꼭 있어야 하는 조건이 아니니, 이 줄 때문에 지원을 망설이지 않아도 돼요." }
      ],
      quiz: [
        { t: "mc", q: "**Spannung** 의 뜻은?", o: ["전압", "전류", "저항", "전력"], a: 0, ex: "**Spannung = 전압**. 전류는 Strom." },
        { t: "mc", q: "**SPS** 는 영어로 무엇인가요?", o: ["PLC", "GPS", "SSH", "USB"], a: 0, ex: "speicherprogrammierbare Steuerung = programmable logic controller." },
        { t: "mc", q: "'인터페이스'는 독일어로?", o: ["die Schnittstelle", "die Steuerung", "die Verbindung", "das Netzwerk"], a: 0, ex: "Schnitt + Stelle = 두 쪽이 **맞닿는 자리**." },
        { t: "mc", q: "\"Der Antrieb zieht zu viel Strom.\" 의 뜻은?", o: ["구동 장치가 전류를 너무 많이 써요", "구동 장치의 전압이 너무 낮아요", "구동 장치가 너무 느려요", "구동 장치를 바꿨어요"], a: 0, ex: "Antrieb = 구동 장치, zu viel = 너무 많이, Strom = 전류." },
        { t: "tf", q: "공고의 \"von Vorteil\" 은 '반드시 필요함'이라는 뜻이다.", a: false, ex: "**'있으면 좋음'**이에요. 꼭 필요한 조건은 보통 \"erforderlich\" 나 \"vorausgesetzt\" 로 써요." }
      ],
      mission: "오늘 배운 일곱 낱말 중 셋을 골라, 내가 하는 일을 설명하는 영어 문장에 독일어 낱말만 바꿔 넣어 말해보세요."
    },
    {
      id: "j9l3", title: "고장과 정비", en: "Faults and Maintenance",
      learn: [
        { h: "고장과 찾기", b: "**die Störung** 고장, 장애\n예: Wir haben eine Störung an Roboter 3. (3번 로봇에 고장이 있어요.)\n\n**die Fehlersuche** 고장 찾기 (troubleshooting). Fehler(오류) + Suche(찾기)\n예: Die Fehlersuche hat zwei Stunden gedauert. (원인을 찾는 데 두 시간이 걸렸어요.)" },
        { h: "정비와 부품", b: "**die Wartung** 정비, 유지 보수\n\n**die Fernwartung** 원격 정비. fern(먼) + Wartung\n예: Per Fernwartung können wir die Logs sofort lesen. (원격 정비로 로그를 바로 읽을 수 있어요.)\n\n**das Ersatzteil** 예비 부품. Ersatz(대신하는 것) + Teil(부품)\n예: Das Ersatzteil kommt morgen. (예비 부품은 내일 와요.)" },
        { h: "안전", b: "**der Not-Aus** 비상 정지. Not(비상) + aus(꺼짐). 표지에는 Not-Halt 라고도 써요\n예: Bitte zuerst den Not-Aus drücken. (먼저 비상 정지를 눌러 주세요.)\n\n**die Sicherheit** 안전\n예: Sicherheit geht vor. (안전이 먼저예요.)\n공고의 한 줄: \"Wartung, Fehlersuche und Störungsbeseitigung\" = 정비, 고장 찾기, 고장 해결", tip: "현장에서 가장 먼저 눈에 익혀야 할 낱말은 **Not-Aus** 예요. 처음 가는 곳에서는 그 버튼이 어디 있는지부터 찾으세요." }
      ],
      quiz: [
        { t: "mc", q: "**Störung** 의 뜻은?", o: ["고장, 장애", "정비, 유지보수", "안전, 보호", "예비 부품"], a: 0, ex: "stören = 방해하다. **Störung** 은 고장, 장애." },
        { t: "mc", q: "'원격 정비'는 독일어로?", o: ["die Fernwartung", "die Fehlersuche", "das Ersatzteil", "die Sicherheit"], a: 0, ex: "**fern**(먼) + Wartung(정비). Fernseher(텔레비전)의 fern 과 같아요." },
        { t: "mc", q: "**Ersatzteil** 은 무엇인가요?", o: ["예비 부품", "비상 정지", "작업 지시서", "회로도"], a: 0, ex: "Ersatz(대신하는 것) + Teil(부품)." },
        { t: "mc", q: "현장에서 **Not-Aus** 라고 적힌 빨간 버튼은?", o: ["비상 정지", "주 전원 켜기", "안전문 열기", "작업 조명"], a: 0, ex: "Not = 비상, aus = 꺼짐. Not-Halt 라고도 적혀 있어요." },
        { t: "mc", q: "**Fehlersuche** 를 두 낱말로 쪼개면?", o: ["Fehler(오류) + Suche(찾기)", "Fehl(없음) + Ersuche(부탁)", "Fern(먼) + Suche(찾기)", "Feld(현장) + Sache(일)"], a: 0, ex: "오류를 찾는 일 = **고장 찾기**(troubleshooting)." }
      ],
      mission: "\"Wir haben eine Störung an ...\" 문장에 내가 아는 장치 이름을 넣어 세 번 소리 내어 말해보세요."
    },
    {
      id: "j9l4", title: "시험과 창고 설비", en: "Testing and Warehouse Equipment",
      learn: [
        { h: "시험하고 적기", b: "**die Prüfung** 시험, 검사. prüfen = 확인하다\n\n**der Dauertest** 장시간 시험. Dauer(지속) + Test\n예: Der Dauertest läuft seit 72 Stunden. (장시간 시험이 72시간째 돌고 있어요.)\n\n**der Bericht** 보고서\n예: Ich schreibe den Bericht heute Abend. (보고서는 오늘 저녁에 쓸게요.)" },
        { h: "창고의 기계들", b: "**das Lager** 창고 (기계에서는 '베어링'이라는 뜻도 있어요. 문맥으로 구별해요)\n예: Der Roboter fährt durch das Lager. (로봇이 창고를 지나가요.)\n\n**das Förderband** 컨베이어 벨트. fördern(나르다) + Band(띠)\n\n**der Greifer** 그리퍼. greifen = 잡다\n예: Der Greifer nimmt das Paket vom Förderband. (그리퍼가 컨베이어에서 상자를 집어요.)" },
        { h: "문서에서 보이는 모습", b: "• **Prüfprotokoll** 시험 기록 · **Prüfbericht** 시험 보고서\n• **Dauerlauf** 도 장시간 시험이라는 뜻으로 써요\n• **Lagerlogistik** 창고 물류 · **Hochregallager** 높은 선반 창고\n공고의 한 줄: \"Durchführung von Tests und Erstellung von Berichten\" = 시험을 하고 보고서를 쓰는 일", tip: "Lager 가 '창고'인지 '베어링'인지는 옆 낱말을 보세요. Kugellager(볼 베어링)면 부품, Lagerhalle(창고 건물)면 장소예요." }
      ],
      quiz: [
        { t: "mc", q: "**Dauertest** 의 뜻은?", o: ["장시간 시험", "빠른 시험", "최종 보고", "안전 교육"], a: 0, ex: "Dauer = 지속. 오래 돌려서 보는 **장시간 시험**(endurance test)." },
        { t: "mc", q: "'보고서'는 독일어로?", o: ["der Bericht", "die Prüfung", "das Lager", "der Greifer"], a: 0, ex: "berichten = 보고하다. **Bericht** = 보고서." },
        { t: "mc", q: "**Förderband** 는 무엇인가요?", o: ["컨베이어 벨트", "그리퍼", "제어반", "예비 부품"], a: 0, ex: "fördern(나르다) + Band(띠)." },
        { t: "mc", q: "\"Der Greifer nimmt das Paket vom Förderband.\" 의 뜻은?", o: ["그리퍼가 컨베이어에서 상자를 집어요", "그리퍼가 상자를 컨베이어에 놓아요", "컨베이어가 상자를 창고로 날라요", "상자가 컨베이어에서 떨어졌어요"], a: 0, ex: "Greifer = 그리퍼, nimmt = 집는다, Paket = 상자, vom Förderband = 컨베이어에서." },
        { t: "tf", q: "**Lager** 는 문맥에 따라 '창고'도 되고 '베어링'도 된다.", a: true, ex: "맞아요. Lagerhalle 는 창고 건물, Kugellager 는 볼 베어링이에요." }
      ],
      mission: "내가 한 시험 하나를 떠올리고 \"Der Dauertest läuft seit ... Stunden.\" 에 숫자를 넣어 말해보세요."
    },
    {
      id: "j9l5", title: "일과 출장", en: "Work and Travel",
      learn: [
        { h: "누구와, 어디서", b: "**der Außendienst** 현장 근무, 필드 서비스. außen(바깥) + Dienst(근무)\n예: Ich arbeite im Außendienst. (저는 현장 근무를 해요.)\n\n**der Kunde** 고객 (여성형 die Kundin)\n예: Der Kunde wartet auf den Bericht. (고객이 보고서를 기다려요.)\n\n**die Dienstreise** 출장. Dienst(근무) + Reise(여행)\n예: Nächste Woche bin ich auf Dienstreise. (다음 주에 출장이에요.)" },
        { h: "조건으로 나오는 낱말", b: "**der Führerschein** 운전면허\n예: Für die Stelle braucht man einen Führerschein der Klasse B. (그 자리에는 B종 운전면허가 필요해요.)\n\n**die Schicht** 교대 근무의 한 조\n예: Die Frühschicht beginnt um sechs Uhr. (아침 조는 6시에 시작해요.)\n• Frühschicht 아침 조 · Spätschicht 오후 조 · Nachtschicht 밤 조" },
        { h: "공고의 조건 읽기", b: "• \"Reisebereitschaft\" = 출장을 갈 준비가 돼 있음. 옆에 \"bis zu 50 %\" 처럼 비율이 붙어요\n• \"Führerschein Klasse B\" = 승용차 면허\n• \"Bereitschaft zur Schichtarbeit\" = 교대 근무 가능\n• \"Einsätze beim Kunden vor Ort\" = 고객 현장에서 하는 작업\n**vor Ort** 는 '현장에서'라는 뜻으로 아주 자주 나와요.", tip: "여기까지 서른한 낱말이에요. 문장을 만들 수 없어도 괜찮아요. 공고와 표지에서 **알아보는 것**이 지금의 목표예요." }
      ],
      quiz: [
        { t: "mc", q: "**Außendienst** 의 뜻은?", o: ["현장 근무, 필드 서비스", "사무실 안 근무, 내근", "교대 근무, 야간 근무", "출장 비용, 여비"], a: 0, ex: "außen(바깥) + Dienst(근무). 사무실 안에서 하는 일은 Innendienst." },
        { t: "mc", q: "'출장'은 독일어로?", o: ["die Dienstreise", "die Schicht", "der Kunde", "der Führerschein"], a: 0, ex: "Dienst(근무) + Reise(여행)." },
        { t: "mc", q: "공고의 \"Führerschein Klasse B\" 는?", o: ["승용차 운전면허가 필요하다", "B 등급 보안 인가가 필요하다", "독일어 B 수준이 필요하다", "B 조 교대 근무다"], a: 0, ex: "**Führerschein = 운전면허**. 필드 직무에는 거의 항상 있어요." },
        { t: "mc", q: "**Nachtschicht** 는?", o: ["밤 조 근무", "아침 조 근무", "점심 시간", "주말 근무"], a: 0, ex: "Nacht(밤) + Schicht(교대 조)." },
        { t: "mc", q: "\"Einsätze beim Kunden vor Ort\" 에서 **vor Ort** 의 뜻은?", o: ["현장에서", "원격으로", "미리", "가끔"], a: 0, ex: "Ort = 장소. **vor Ort** = 그 장소에서, 현장에서." }
      ],
      mission: "관심 있는 공고 하나를 열어 Reisebereitschaft, Führerschein, Schicht 가 있는지 찾아보고, 조건이 무엇인지 한 줄로 적어보세요."
    }
  ]
});
