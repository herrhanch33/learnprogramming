/* 학습 허브 · 화면 글자 (한국어 / English)
 * t('key', {n: 3}) → 글자. {n} 자리에 값이 들어가요.
 */
'use strict';
const I18N = {
  ko: {
    // 3차: 실행기, 떠올리기, 노트, 약점 연습, 찾기, 연속 기록 얼음
    dow: ['월', '화', '수', '목', '금', '토', '일'], weekAria: '이번 주에 공부한 날 {n}일',
    fzHave: '얼음 {n}개', fzInfo: '{n}일 더 공부하면 얼음 1개 (최대 2개). 얼음은 하루 쉬어도 연속 기록을 지켜줘요.',
    fzUsedToast: '❄️ 쉰 날을 얼음이 메워서 연속 기록을 지켰어요! 🔥 {s}일', fzEarnToast: '❄️ 얼음 1개를 얻었어요! 하루 쉬어도 연속 기록이 이어져요',
    weakCta: '약한 부분 연습', weakCtaSub: '자주 틀린 {n}문제를 다시 풀어요', weakT: '약한 부분 연습', doneWeak: '연습 끝', weakDone: '약한 부분 연습 끝!',
    coverT: '보기를 보기 전에 답을 먼저 떠올려보세요. 스스로 떠올리면 더 오래 기억돼요. (맞히면 +1 XP)', coverBtn: '떠올렸어요, 보기 보기',
    notesBtn: '📖 레슨 노트', notesStart: '이 레슨 시작하기', notesRedo: '이 레슨 다시 하기',
    findPh: '🔍 배운 내용 찾기 (예: QoS, 딕셔너리)', findNone: '찾는 내용이 없어요. 다른 낱말이나 영어 용어로 찾아보세요.', findMore: '{n}개 더 있어요. 낱말을 더 넣어 좁혀보세요.',
    teachBtn: '🗣️ 내 말로 설명해보기 (AI 확인)', teachT: '내 말로 설명해보기',
    runTry: '▶ 직접 실행해보기', runT: '파이썬 실행', runD: '코드를 고쳐서 실행해보세요. 숫자를 바꾸거나 일부러 틀리게 해서 무슨 일이 생기는지 보는 게 가장 빨리 느는 길이에요.',
    runGo: '실행', runTab: '들여쓰기', runReset: '처음 코드로', runIn: 'input()에 넣을 값 (쉼표로 구분)',
    runLoad: '파이썬을 불러오는 중이에요… (처음 한 번만 약 13MB, 그 뒤로는 바로 돼요)', runRun: '실행 중…', runEmpty: '(출력 없음. print()로 값을 찍어보세요)',
    runSlow: '⏱ 6초가 넘어서 멈췄어요. 끝나지 않는 반복문(무한 루프)이 있는지 보세요.', runFail: '파이썬을 불러오지 못했어요. 인터넷에 연결하고 다시 눌러주세요.',
    runNo: '이 브라우저에서는 파이썬 실행을 쓸 수 없어요.',
    playT: '파이썬 놀이터', playSub: '아무 코드나 써서 바로 실행해봐요',
    playCode: '# 아무 코드나 써보세요\nfor i in range(3):\n    print("로봇", i)\n',
    appName: '학습 허브', tabHome: '오늘', tabLearn: '배우기', tabDe: '독일어', tabBible: '말씀', tabMe: '나',
    back: '뒤로', close: '닫기', cancel: '취소', next: '다음', prev: '이전', check: '확인', results: '결과 보기',
    streakDays: '{n}일', streakTitle: '연속 학습',
    lv: 'Lv.{n}', xp: '{n} XP', toNext: '다음 레벨까지 {n} XP', maxLevel: '최고 레벨!',
    statStreak: '연속 일수', statToday: '오늘 XP', statLessons: '완료 레슨',
    goalLeft: '🎯 오늘 목표까지 {n} XP', goalDone: '🎯 오늘 목표 달성!',
    startDaily: '오늘의 학습 시작', dailySubReview: '복습 {n}문제', dailySubNew: '새 레슨: {t}',
    reviewOnly: '복습만 하기', reviewOnlySub: '오늘 다시 볼 문제 {n}개',
    allDone: '🎉 준비된 레슨을 모두 끝냈어요! 복습이 생기면 여기에 나타나요.',
    checkCta: '실력 진단부터 해요', checkCtaSub: '약 10분 · 아는 것은 건너뛰고 모르는 것부터',
    checkAgain: '실력 진단 다시 하기', checkAgainSub: '지난 진단: {d}',
    todayTodo: '오늘 할 일', todoEng: '엔지니어링 레슨 1개', todoEngNext: '다음: {u} · {t}', todoEngDone: '모두 완료!',
    todoDe: '독일어 5분', todoDeOpen: '독일어 놀이터 열기', todoBible: '말씀 한 구절', todoBibleOpen: '말씀암송 놀이터 열기',
    sibStat: '{x} XP · 🔥 {s}일',
    nowWorld: '지금 배우는 월드', backupNudge: '💾 마지막 백업이 {n}일 전이에요. 나 탭에서 백업 파일을 저장해두세요.',
    backupNudgeNever: '💾 아직 백업한 적이 없어요. 나 탭에서 백업 파일을 저장해두면 폰을 바꿔도 안전해요.',
    welcomeT: '👋 처음 오셨네요!',
    welcomeB: '먼저 **실력 진단**으로 이미 아는 것과 모르는 것을 확인해요. 그다음부터는 매일 **오늘의 학습** 버튼 하나면 돼요. 어려우면 **🤖 AI에게 물어보기**. 오른쪽 위 **EN** 버튼으로 영어로도 볼 수 있어요.',
    gotIt: '알겠어요',
    learnTitle: '배우기', trackEng: '엔지니어링', trackEngSub: '프로그래밍 · AI · 로봇', trackThink: '수학·생각', trackThinkSub: '선형대수 · 공학 수학 · 논리 · 논문',
    tier1: '1단계 · 기초 다지기', tier1d: '개념을 처음부터 쉽게. 이미 아는 월드는 실력 진단으로 건너뛰어요.',
    tier2: '2단계 · 실무 실력', tier2d: '로봇 회사 현장에서 바로 쓰는 깊이. 1단계를 다 안 끝내도 열려 있어요.',
    thinkSoonT: '📐 수학·생각 트랙은 다음 업데이트에서 열려요',
    thinkSoonList: ['선형대수 (벡터, 행렬, 고유값, 좌표 변환)', '공학 수학 (미분·적분, 최적화)', '확률·통계 (분포, 베이즈, 칼만 필터의 직관)', '논리적 사고 (문제 쪼개기, 가설과 검증)', '논문 읽기·쓰기 (구조, 3단계 읽기, 기술 영어)'],
    thinkSoonB: '그동안 1단계 「로봇을 위한 쉬운 수학」에서 기초를 다질 수 있어요.',
    lessonsN: '레슨 {d}/{n}', starsN: '별 {s}/{n}', skipped: '건너뜀', unskip: '다시 배우기 목록에 넣기', skipWorld: '이 월드 건너뛰기',
    start: '시작!', boss: '보스전', bossSub: '월드 전체에서 10문제 · 80% 이상이면 배지', bossLocked: '모든 레슨을 끝내면 열려요',
    lockedLesson: '🔒 앞 레슨을 먼저 끝내요', lockedBoss: '🔒 모든 레슨을 끝내면 열려요',
    concept: '개념 {i} / {n}', startQuiz: '퀴즈 시작 ✏️', easier: '🤖 더 쉽게 설명해줘',
    qMc: '고르기', qFill: '빈칸 채우기', qTf: 'O / X', qOrder: '순서 맞추기', qBug: '버그 찾기', qType: '직접 입력', qCode: '코드 읽기',
    orderEmpty: '아래에서 순서대로 눌러 쌓아요', typeHere: '답 입력', idk: '모르겠어요',
    right: '정답!', rightXp: '정답! +{n} XP', wrong: '아쉬워요', answerIs: '정답: {a}', lineN: '{n}번 줄', again: '이 문제는 끝에서 한 번 더 나와요.',
    correctOrder: '정답 순서', askAi: '🤖 AI에게 물어보기', retry: '다시 도전', combo: '🔥 콤보 {n}',
    review: '🔁 복습', bossT: '👾 보스전 · {u}', checkT: '🧭 실력 진단',
    doneLesson: '레슨 완료', doneReview: '복습 완료', doneBoss: '보스전 결과', doneCheck: '실력 진단 결과',
    lessonDone: '{t} 완료!', mistakes: '실수', gainedXp: '얻은 XP',
    mission: '🛠️ 오늘의 미션', missionDo: '해봤어요! (+5 XP)', missionDone: '미션 완료 ✓', missionToast: '🛠️ 미션 완료! +5 XP',
    nextLesson: '다음 레슨: {t}', nextIn: '다음: {u} · {t}', bossGo: '👾 보스전 도전!', toHome: '오늘 화면으로',
    reviewDone: '복습 끝!', reviewStat: '{n}문제 중 {r}문제 한 번에 정답', continueNew: '이어서 새 레슨: {t}',
    bossWin: '보스 격파!', bossLose: '아깝다!', bossStat: '{r}/{n} 정답 ({p}%)', bossBadge: '「{u}」 배지를 얻었어요.', bossTry: '80% 이상이면 배지! 틀린 문제는 복습 상자에 넣어뒀어요.',
    checkIntro: '분야마다 2문제씩 나와요. 모르면 찍지 말고 **모르겠어요**를 눌러주세요. 그래야 진짜 실력 지도가 나와요.',
    checkStart: '진단 시작', checkMapT: '나의 실력 지도', known: '알아요', shaky: '헷갈려요', unknown: '처음이에요', notChecked: '아직 안 봄',
    checkSkip: '「알아요」 월드 {n}개 건너뛰기', checkSkipDone: '건너뛰었어요. 모르는 것부터 시작해요!',
    checkRec: '추천 시작점: {u}',
    meTitle: '나의 기록', bestStreak: '최고 연속 {n}일', missionsDone: '완료 미션', badges: '보스 배지',
    language: '언어 · Language', goal: '하루 목표', goalEasy: '가볍게', goalMid: '보통', goalHard: '열심히',
    boxes: '복습 상자', boxesD: '맞힐 때마다 다음 상자로 가요. 상자가 높을수록 오래 기억하는 문제예요.', boxN: '{b}상자 {n}', boxTotal: '전체 {n}문제 · 오늘 복습 {d}문제',
    aiT: '🤖 AI 튜터에게 내 실력 알려주기', aiD: '내가 어디까지 배웠고 무엇을 자주 틀리는지 정리한 **학습 프로필**이에요. Claude, Gemini, 홈랩 AI에게 주면 내 수준에 맞춰 설명하고 다음 공부를 추천해줘요.', aiBtn: '학습 프로필 만들기',
    saveT: '💾 진도 저장', saveD: '진도는 이 폰의 브라우저에 **자동 저장**돼요. 폰을 바꾸거나 브라우저 데이터를 지우면 사라지니까, 가끔 **백업 파일**을 저장해두세요 (Google Drive, 카카오톡 나에게 보내기 등).',
    saveFile: '백업 파일 저장', loadFile: '백업 파일 불러오기', copyCode: '백업 글로 복사', pasteCode: '백업 글 붙여넣기',
    lastBackup: '마지막 백업: {d}', neverBackup: '아직 백업 안 함',
    syncT: '☁️ 계정으로 자동 동기화', syncD: '독일어·말씀 앱처럼 이름 + PIN으로 로그인하면 폰과 PC가 같은 진도를 써요.',
    syncLogin: '로그인 / 계정 만들기', syncAs: '{n}(으)로 연결됨', syncLast: '마지막 동기화: {d}', syncNow: '지금 동기화', syncOut: '연결 끊기',
    syncName: '이름 (2~10자)', syncPin: 'PIN (숫자 4~6자리)', syncNew: '새로 만들기', syncIn: '로그인',
    syncNoServer: '동기화 서버에 아직 학습 허브 자리가 없어요. 그동안은 백업 파일을 써주세요.', syncFail: '서버에 연결하지 못했어요.', syncOk: '✅ 동기화했어요',
    syncNoAcct: '그런 이름의 계정이 없어요. 처음이면 "새로 만들기"를 눌러요.', syncWrongPin: 'PIN이 맞지 않아요.', syncTaken: '이미 있는 이름이에요. 내 계정이면 "로그인"을 눌러요.',
    syncSlow: '너무 여러 번 했어요. 10분 뒤에 다시 해 주세요.', syncBad: '이름이나 PIN을 다시 확인해 주세요.',
    syncNote: '독일어·말씀 앱 계정과는 따로예요. 서버 준비가 끝나기 전에는 연결이 안 될 수 있어요.',
    otherApps: '다른 앱', openNew: '{a} 새 창으로 열기 ↗', planLink: '학습 플랜 보기', reset: '진도 초기화',
    askSheetT: '🤖 AI에게 물어보기', askCardT: '🤖 더 쉽게 설명해줘', profileT: '🤖 내 학습 프로필',
    askD: '질문을 만들어 뒀어요. 고쳐도 돼요. Claude는 질문이 바로 들어가고, 다른 AI는 복사해서 붙여넣어요.',
    toClaude: 'Claude에게 물어보기', toGemini: '복사하고 Gemini 열기', copyOnly: '복사만 하기 (홈랩 AI 등)', homelabSoon: '홈랩 AI 바로 연결은 동기화 서버와 함께 추가할게요.',
    copied: '📋 복사했어요', copiedGemini: '📋 복사했어요. Gemini에 붙여넣으세요', copyFail: '복사가 안 됐어요. 글을 길게 눌러 복사해주세요',
    exportT: '백업 글', exportD: '아래 글 전체를 복사해서 안전한 곳에 붙여두세요. 다른 기기에서 "백업 글 붙여넣기"로 되살려요.',
    importT: '백업 되살리기', importD: '백업 글을 붙여넣으세요. 지금 기기의 진도와 합쳐져요 (더 많이 한 쪽이 남아요).', importBtn: '되살리기',
    imported: '✅ 진도를 되살렸어요', importBad: '백업 형식이 맞지 않아요', saved: '💾 백업 파일을 저장했어요',
    resetT: '진도 초기화', resetD: '정말 이 기기의 학습 허브 진도를 모두 지울까요? 독일어·말씀 앱 진도는 그대로예요.', resetBtn: '모두 지우기', resetDone: '진도를 지웠어요',
    streakToast: '🔥 {n}일 연속 학습!', goalToast: '🎯 오늘 목표 달성!', lvToast: '⬆️ 레벨 업! {t}',
    levels: ['🔩 나사 하나', '🔌 전선 한 가닥', '🔋 배터리 충전', '🧩 회로 기판', '👀 센서 눈뜸', '🛞 첫 바퀴', '🚶 걸음마 로봇', '🗺️ 길 찾는 로봇',
      '🦾 팔 달린 로봇', '🧠 생각하는 로봇', '👁️ 보는 로봇', '🤝 협동 로봇', '🚀 자율주행 로봇', '🛰️ 로봇 군단 지휘관', '🏆 로봇 엔지니어', '👑 로봇 마스터']
  },
  en: {
    dow: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], weekAria: 'Studied {n} days this week',
    fzHave: 'freezes: {n}', fzInfo: 'Study days until your next freeze: {n} (you can hold 2). A freeze keeps your streak when you miss a day.',
    fzUsedToast: '❄️ Your streak freeze covered the days you missed. 🔥 {s} days', fzEarnToast: '❄️ You earned a streak freeze! Miss a day and the streak survives',
    weakCta: 'Practice my weak spots', weakCtaSub: 'Retry the {n} questions you miss most', weakT: 'Weak-spot practice', doneWeak: 'Practice done', weakDone: 'Weak-spot practice done!',
    coverT: 'Think of the answer before you look at the choices. Recalling it yourself makes it stick longer. (+1 XP if right)', coverBtn: 'Got it, show choices',
    notesBtn: '📖 Lesson notes', notesStart: 'Start this lesson', notesRedo: 'Redo this lesson',
    findPh: '🔍 Search what you learned (e.g. QoS, dictionary)', findNone: 'Nothing found. Try another word.', findMore: '{n} more. Add a word to narrow it down.',
    teachBtn: '🗣️ Explain it in my own words (AI checks)', teachT: 'Explain it in my own words',
    runTry: '▶ Run it yourself', runT: 'Run Python', runD: 'Change the code and run it. Changing a number or breaking it on purpose to see what happens is the fastest way to learn.',
    runGo: 'Run', runTab: 'Indent', runReset: 'Reset code', runIn: 'Values for input() (comma-separated)',
    runLoad: 'Loading Python… (about 13 MB the first time only, instant after that)', runRun: 'Running…', runEmpty: '(No output. Use print() to show a value)',
    runSlow: '⏱ Stopped after 6 seconds. Check for a loop that never ends.', runFail: "Couldn't load Python. Connect to the internet and tap again.",
    runNo: "This browser can't run Python here.",
    playT: 'Python playground', playSub: 'Write any code and run it right away',
    playCode: '# write any code here\nfor i in range(3):\n    print("robot", i)\n',
    appName: 'Learning Hub', tabHome: 'Today', tabLearn: 'Learn', tabDe: 'German', tabBible: 'Bible', tabMe: 'Me',
    back: 'Back', close: 'Close', cancel: 'Cancel', next: 'Next', prev: 'Back', check: 'Check', results: 'See results',
    streakDays: '{n}d', streakTitle: 'Streak',
    lv: 'Lv.{n}', xp: '{n} XP', toNext: '{n} XP to next level', maxLevel: 'Max level!',
    statStreak: 'Day streak', statToday: "Today's XP", statLessons: 'Lessons',
    goalLeft: "🎯 {n} XP to today's goal", goalDone: "🎯 Today's goal reached!",
    startDaily: "Start today's session", dailySubReview: 'Review {n}', dailySubNew: 'New: {t}',
    reviewOnly: 'Review only', reviewOnlySub: '{n} questions due today',
    allDone: "🎉 You've finished every lesson so far! Reviews will show up here.",
    checkCta: 'Take the skill check first', checkCtaSub: '~10 min · skip what you know, start where you are',
    checkAgain: 'Retake the skill check', checkAgainSub: 'Last check: {d}',
    todayTodo: 'Today', todoEng: 'One engineering lesson', todoEngNext: 'Next: {u} · {t}', todoEngDone: 'All done!',
    todoDe: 'German, 5 min', todoDeOpen: 'Open the German app', todoBible: 'One Bible verse', todoBibleOpen: 'Open the verse app',
    sibStat: '{x} XP · 🔥 {s}d',
    nowWorld: 'Current world', backupNudge: '💾 Your last backup was {n} days ago. Save a backup file from the Me tab.',
    backupNudgeNever: "💾 You haven't backed up yet. Save a backup file from the Me tab so a new phone doesn't lose your progress.",
    welcomeT: '👋 Welcome!',
    welcomeB: 'Start with the **skill check** to see what you already know. After that, just tap **Start today\'s session** every day. Stuck? Tap **🤖 Ask AI**. Use the **한** button at the top right for Korean.',
    gotIt: 'Got it',
    learnTitle: 'Learn', trackEng: 'Engineering', trackEngSub: 'Programming · AI · Robotics', trackThink: 'Math & Thinking', trackThinkSub: 'Linear algebra · engineering math · logic · papers',
    tier1: 'Stage 1 · Foundations', tier1d: 'Concepts from scratch, made easy. Skip worlds you already know with the skill check.',
    tier2: 'Stage 2 · On-the-job skills', tier2d: 'The depth you need in the field at a robotics company. Open even before Stage 1 is done.',
    thinkSoonT: '📐 The Math & Thinking track opens in the next update',
    thinkSoonList: ['Linear algebra (vectors, matrices, eigenvalues, transforms)', 'Engineering math (calculus, optimization)', 'Probability & statistics (distributions, Bayes, Kalman intuition)', 'Logical thinking (breaking down problems, hypotheses and tests)', 'Reading & writing papers (structure, three-pass reading, technical writing)'],
    thinkSoonB: 'Meanwhile, Stage 1 "Easy Math for Robots" covers the basics.',
    lessonsN: '{d}/{n} lessons', starsN: '{s}/{n} stars', skipped: 'Skipped', unskip: 'Put back in my path', skipWorld: 'Skip this world',
    start: 'Start!', boss: 'Boss battle', bossSub: '10 questions from the whole world · 80%+ earns a badge', bossLocked: 'Finish every lesson to unlock',
    lockedLesson: '🔒 Finish the previous lesson first', lockedBoss: '🔒 Finish every lesson to unlock',
    concept: 'Concept {i} / {n}', startQuiz: 'Start quiz ✏️', easier: '🤖 Explain it more simply',
    qMc: 'Multiple choice', qFill: 'Fill the blank', qTf: 'True / False', qOrder: 'Put in order', qBug: 'Find the bug', qType: 'Type the answer', qCode: 'Read the code',
    orderEmpty: 'Tap the lines below in the right order', typeHere: 'Your answer', idk: "I don't know",
    right: 'Correct!', rightXp: 'Correct! +{n} XP', wrong: 'Not quite', answerIs: 'Answer: {a}', lineN: 'Line {n}', again: "You'll see this one again at the end.",
    correctOrder: 'Correct order', askAi: '🤖 Ask AI', retry: 'Retry', combo: '🔥 Combo {n}',
    review: '🔁 Review', bossT: '👾 Boss · {u}', checkT: '🧭 Skill check',
    doneLesson: 'Lesson complete', doneReview: 'Review complete', doneBoss: 'Boss result', doneCheck: 'Skill check result',
    lessonDone: '{t} complete!', mistakes: 'Mistakes', gainedXp: 'XP earned',
    mission: "🛠️ Today's mission", missionDo: 'I did it! (+5 XP)', missionDone: 'Mission done ✓', missionToast: '🛠️ Mission done! +5 XP',
    nextLesson: 'Next lesson: {t}', nextIn: 'Next: {u} · {t}', bossGo: '👾 Fight the boss!', toHome: 'Back to Today',
    reviewDone: 'Review done!', reviewStat: '{r} of {n} right on the first try', continueNew: 'Continue with: {t}',
    bossWin: 'Boss defeated!', bossLose: 'So close!', bossStat: '{r}/{n} correct ({p}%)', bossBadge: 'You earned the "{u}" badge.', bossTry: '80% earns the badge. Missed questions went into your review box.',
    checkIntro: "Two questions per area. If you don't know, don't guess: tap **I don't know**. That gives you an honest skill map.",
    checkStart: 'Start the check', checkMapT: 'My skill map', known: 'Know it', shaky: 'Shaky', unknown: 'New to me', notChecked: 'Not checked',
    checkSkip: 'Skip the {n} worlds I know', checkSkipDone: 'Skipped. Start with what you don\'t know!',
    checkRec: 'Suggested start: {u}',
    meTitle: 'My progress', bestStreak: 'Best streak {n} days', missionsDone: 'Missions', badges: 'Boss badges',
    language: '언어 · Language', goal: 'Daily goal', goalEasy: 'Light', goalMid: 'Regular', goalHard: 'Serious',
    boxes: 'Review boxes', boxesD: 'Each right answer moves a question up a box. Higher boxes are things you remember longer.', boxN: 'Box {b}: {n}', boxTotal: '{n} questions · {d} due today',
    aiT: '🤖 Tell your AI tutor where you are', aiD: 'Your **learning profile** sums up what you have learned and what you keep missing. Give it to Claude, Gemini or your homelab AI and it will explain at your level and suggest what to study next.', aiBtn: 'Build my learning profile',
    saveT: '💾 Saving progress', saveD: 'Progress **saves automatically** in this phone\'s browser. A new phone or clearing browser data loses it, so save a **backup file** now and then (Google Drive, email to yourself, etc.).',
    saveFile: 'Save backup file', loadFile: 'Load backup file', copyCode: 'Copy backup as text', pasteCode: 'Paste backup text',
    lastBackup: 'Last backup: {d}', neverBackup: 'Never backed up',
    syncT: '☁️ Sync with an account', syncD: 'Like the German and Bible apps: log in with a name + PIN and your phone and PC share the same progress.',
    syncLogin: 'Log in / create account', syncAs: 'Connected as {n}', syncLast: 'Last sync: {d}', syncNow: 'Sync now', syncOut: 'Disconnect',
    syncName: 'Name (2–10 characters)', syncPin: 'PIN (4–6 digits)', syncNew: 'Create', syncIn: 'Log in',
    syncNoServer: "The sync server doesn't have a spot for the Learning Hub yet. Use backup files until then.", syncFail: "Couldn't reach the server.", syncOk: '✅ Synced',
    syncNoAcct: 'No account with that name. New here? Tap "Create".', syncWrongPin: 'Wrong PIN.', syncTaken: 'That name is taken. If it\'s yours, tap "Log in".',
    syncSlow: 'Too many tries. Please wait 10 minutes.', syncBad: 'Check your name and PIN.',
    syncNote: 'Separate from your German and Bible app accounts. Until the server is set up, connecting may fail.',
    otherApps: 'Other apps', openNew: 'Open {a} in a new window ↗', planLink: 'Learning plan', reset: 'Reset progress',
    askSheetT: '🤖 Ask AI', askCardT: '🤖 Explain it more simply', profileT: '🤖 My learning profile',
    askD: 'Here is a ready-made question; edit it if you like. Claude opens with it filled in; for other AIs, copy and paste.',
    toClaude: 'Ask Claude', toGemini: 'Copy and open Gemini', copyOnly: 'Copy only (homelab AI, etc.)', homelabSoon: 'Direct homelab AI hookup comes with the sync server.',
    copied: '📋 Copied', copiedGemini: '📋 Copied. Paste it into Gemini', copyFail: "Couldn't copy. Long-press the text to copy it",
    exportT: 'Backup text', exportD: 'Copy all of this and keep it somewhere safe. On another device, use "Paste backup text" to restore it.',
    importT: 'Restore a backup', importD: "Paste your backup text. It's merged with this device's progress (whichever has more wins).", importBtn: 'Restore',
    imported: '✅ Progress restored', importBad: "That doesn't look like a backup", saved: '💾 Backup file saved',
    resetT: 'Reset progress', resetD: 'Really erase all Learning Hub progress on this device? German and Bible app progress stays.', resetBtn: 'Erase everything', resetDone: 'Progress erased',
    streakToast: '🔥 {n}-day streak!', goalToast: "🎯 Today's goal reached!", lvToast: '⬆️ Level up! {t}',
    levels: ['🔩 Loose Bolt', '🔌 Single Wire', '🔋 Charged Battery', '🧩 Circuit Board', '👀 Sensors Online', '🛞 First Wheel', '🚶 Toddler Bot', '🗺️ Pathfinder Bot',
      '🦾 Armed Bot', '🧠 Thinking Bot', '👁️ Seeing Bot', '🤝 Cobot', '🚀 Autonomous Bot', '🛰️ Fleet Commander', '🏆 Robot Engineer', '👑 Robot Master']
  }
};
let LANG = (() => { try { const l = localStorage.getItem('learnhub-lang'); if (l === 'ko' || l === 'en') return l; } catch (e) { } return 'ko'; })();
function t(k, vars) {
  let s = (I18N[LANG] && I18N[LANG][k] != null) ? I18N[LANG][k] : I18N.ko[k];
  if (s == null) return k;
  if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (m, v) => vars[v] != null ? vars[v] : m);
  return s;
}

/* ---------- 콘텐츠 영어판 입히기 ----------
 * LP.tr[id] 에 있는 영어 글로 바꿔요. 없는 칸은 한국어가 그대로 남아요.
 * 원래 한국어 제목은 .alt 에 두고 부제로 보여줘요 (두 언어를 같이 익히도록). */
function applyLang() {
  if (LANG !== 'en') { LP.units.forEach(u => { u.alt = u.en; u.lessons.forEach(l => { l.alt = l.en; }); }); return; }
  const pick = (o, tr, keys) => keys.forEach(k => { if (tr && tr[k] != null) o[k] = tr[k]; });
  LP.units.forEach(u => {
    const tu = LP.tr[u.id];
    u.alt = u.title;
    if (tu) { u.title = tu.title || u.en || u.title; u.why = tu.why || u.why; } else u.title = u.en || u.title;
    u.lessons.forEach(l => {
      const tl = LP.tr[l.id];
      l.alt = l.title;
      l.title = (tl && tl.title) || l.en || l.title;
      if (!tl) return;
      pick(l, tl, ['mission']);
      (tl.learn || []).forEach((c, i) => { if (l.learn[i] && c) pick(l.learn[i], c, ['h', 'b', 'tip', 'code']); });
      (tl.quiz || []).forEach((q, i) => {
        const Q = l.quiz[i]; if (!Q || !q) return;
        pick(Q, q, ['q', 'o', 'ex', 'code', 'lines']);
        if (Q.t === 'type' && Array.isArray(q.a)) Q.a = q.a;
      });
    });
  });
}
