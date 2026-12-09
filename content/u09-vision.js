// 월드 9 · 로봇 비전 실전
LP.unit({
  id: "u9", icon: "👁️", title: "로봇 비전 실전", en: "Robot Vision in Practice",
  why: "카메라 코드에서 실제로 마주치는 NumPy, OpenCV, 탐지, 평가",
  lessons: [
    {
      id: "u9l1", title: "이미지는 숫자 배열", en: "Images as NumPy Arrays",
      learn: [
        { h: "이미지 = 3차원 배열", b: "컬러 이미지는 NumPy 배열이고 모양(**shape**)은 **(높이 H, 너비 W, 채널 C)**예요.\n640×480 컬러 → `shape = (480, 640, 3)`\n**높이가 먼저!** 자주 헷갈리는 부분이에요.", code: "import numpy as np\nimg = np.zeros((480, 640, 3), dtype=np.uint8)\nprint(img.shape)   # (480, 640, 3)\nprint(img.dtype)   # uint8 (0~255)" },
        { h: "픽셀 꺼내기와 자르기", b: "`img[y, x]` → **행(y) 먼저, 열(x) 나중**.\n자르기(crop)는 리스트 슬라이싱과 같아요.", code: "pixel = img[100, 200]        # y=100, x=200의 [B, G, R]\ncrop = img[50:150, 200:400]  # 세로 50~149, 가로 200~399\nprint(crop.shape)            # (100, 200, 3)" },
        { h: "uint8 함정", b: "`uint8`은 0~255만 담아요. **255 + 10 = 9** (넘치면 한 바퀴 돌아요, overflow)!\n계산 전에 `img.astype(np.float32)`로 바꾸거나 OpenCV 함수(`cv2.add`)를 쓰세요.\nAI 모델 입력은 보통 **0~1 float**로 정규화(÷255)해요.", tip: "Depth 이미지는 보통 `uint16`(mm 단위)이나 `float32`(m 단위)예요. 단위를 꼭 확인!" }
      ],
      quiz: [
        { t: "mc", q: "1280×720 컬러 이미지의 NumPy shape은?", o: ["(720, 1280, 3)", "(1280, 720, 3)", "(3, 1280, 720)", "(1280, 720)"], a: 0, ex: "**(높이, 너비, 채널)**. 높이가 먼저!" },
        { t: "mc", q: "x=10, y=20 위치의 픽셀을 꺼내는 코드는?", o: ["`img[20, 10]`", "`img[10, 20]`", "`img(10, 20)`", "`img.get(10, 20)`"], a: 0, ex: "**행(y) 먼저**: `img[y, x]`." },
        { t: "mc", q: "uint8 배열에서 `np.uint8(250) + np.uint8(10)`의 결과는?", o: ["4", "260", "255", "에러"], a: 0, ex: "260 - 256 = **4**. 한 바퀴 돌아요 (overflow)." },
        { t: "mc", q: "`img[100:200, 0:50]`의 shape은? (컬러 이미지)", o: ["(100, 50, 3)", "(50, 100, 3)", "(200, 50, 3)", "(100, 200, 3)"], a: 0, ex: "세로 100칸, 가로 50칸, 채널 3." },
        { t: "tf", q: "AI 모델 입력으로 넣기 전에 픽셀 값을 255로 나눠 0~1로 바꾸는 경우가 많다.", a: true, ex: "**정규화(normalization)**." }
      ],
      mission: "Python에서 `np.zeros((480, 640, 3), np.uint8)`를 만들고 `img[:, :, 2] = 255`를 한 뒤 저장해보세요. 무슨 색일까요? (힌트: 다음 레슨 BGR)"
    },
    {
      id: "u9l2", title: "OpenCV 기초", en: "OpenCV Basics",
      learn: [
        { h: "읽고, 보여주고, 저장하기", b: "", code: "import cv2\nimg = cv2.imread(\"photo.jpg\")       # 파일 없으면 None!\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\nsmall = cv2.resize(img, (320, 240))  # (너비, 높이) 순서!\ncv2.imwrite(\"out.jpg\", small)", tip: "`cv2.imread`는 파일이 없어도 에러 대신 **None**을 돌려줘요. 그 다음 줄에서 이상한 에러가 나면 경로부터 의심!" },
        { h: "OpenCV는 BGR!", b: "OpenCV는 색 순서가 **B, G, R** (파랑, 초록, 빨강)이에요.\n대부분의 다른 도구(matplotlib, PIL, AI 모델)는 **RGB**.\n사람 얼굴이 파랗게 나오면 BGR/RGB가 뒤바뀐 거예요.", code: "rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)" },
        { h: "그리기", b: "탐지 결과를 화면에 그릴 때 써요. 좌표는 **(x, y)** 순서예요.", code: "cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)  # 초록 박스\ncv2.putText(img, \"person 0.92\", (x1, y1 - 5),\n            cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 0), 2)" }
      ],
      quiz: [
        { t: "mc", q: "OpenCV에서 `(0, 0, 255)`는 무슨 색?", o: ["빨강", "파랑", "초록", "검정"], a: 0, ex: "BGR이라 마지막 255가 **R(빨강)**." },
        { t: "mc", q: "AI 모델에 넣었더니 결과가 이상하다. 모델은 RGB로 학습됐다. 의심할 것은?", o: ["BGR→RGB 변환을 안 했다", "이미지 크기를 안 줄였다", "픽셀 값을 255로 안 나눴다", "흑백으로 바꾸지 않았다"], a: 0, ex: "`cv2.cvtColor(img, cv2.COLOR_BGR2RGB)`를 빼먹는 실수가 아주 흔해요." },
        { t: "mc", q: "`cv2.resize(img, (320, 240))`의 결과 shape은?", o: ["(240, 320, 3)", "(320, 240, 3)", "(320, 240)", "(240, 320)"], a: 0, ex: "resize는 **(너비, 높이)**로 받지만, shape은 **(높이, 너비, 채널)**." },
        { t: "bug", q: "`AttributeError: 'NoneType' object has no attribute 'shape'`. 원인이 된 줄은?", lines: ["img = cv2.imread(\"imgs/cat.jpg\")", "print(img.shape)"], a: 0, ex: "경로가 틀려서 imread가 **None**을 돌려줬어요. 에러는 2번째 줄에서 났지만 **원인은 1번째 줄**!" },
        { t: "tf", q: "`cv2.rectangle`의 좌표는 (x, y) 순서다.", a: true, ex: "그리기 함수는 **(x, y)**, 배열 인덱싱은 **[y, x]**. 헷갈리지 마세요!" }
      ],
      mission: "사진 한 장을 OpenCV로 읽어 흑백으로 바꾸고 사각형을 그려 저장해보세요."
    },
    {
      id: "u9l3", title: "이미지 처리 기본기", en: "Filtering · Threshold · Edges",
      learn: [
        { h: "블러: 노이즈 지우기", b: "주변 픽셀과 평균을 내서 부드럽게.\n**GaussianBlur**: 일반 노이즈\n**medianBlur**: 소금-후추 같은 점 노이즈", code: "blur = cv2.GaussianBlur(img, (5, 5), 0)" },
        { h: "Threshold: 흑과 백으로", b: "기준값보다 밝으면 255(흰색), 어두우면 0(검정). 물체와 배경을 나눌 때.", code: "_, mask = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)\n# 자동으로 기준 찾기\n_, mask = cv2.threshold(gray, 0, 255,\n                        cv2.THRESH_BINARY + cv2.THRESH_OTSU)" },
        { h: "엣지와 윤곽선", b: "**Canny**: 밝기가 급하게 변하는 곳 = 모서리(edge)를 찾아요.\n**findContours**: 흰 영역의 **외곽선**을 찾아서 물체 개수, 크기, 위치를 구해요.", code: "edges = cv2.Canny(gray, 50, 150)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL,\n                               cv2.CHAIN_APPROX_SIMPLE)", tip: "보통 순서: **흑백 → 블러 → threshold 또는 Canny → contours**. 블러를 먼저 하면 노이즈 엣지가 줄어요." }
      ],
      quiz: [
        { t: "mc", q: "이미지의 모서리(밝기가 급변하는 곳)를 찾는 대표 알고리즘은?", o: ["Canny", "resize", "imwrite", "cvtColor"], a: 0, ex: "**Canny edge detector**." },
        { t: "mc", q: "흰 점, 검은 점이 소금·후추처럼 튀는 노이즈에 특히 좋은 필터는?", o: ["medianBlur", "Canny", "threshold", "resize"], a: 0, ex: "중간값(median)이라 튀는 값에 강해요." },
        { t: "mc", q: "threshold 127일 때 밝기 200인 픽셀은 (THRESH_BINARY)?", o: ["255", "0", "127", "200"], a: 0, ex: "기준보다 밝으면 **255**." },
        { t: "order", q: "일반적인 전처리 순서를 맞춰보세요.", lines: ["흑백 변환 (cvtColor)", "블러 (GaussianBlur)", "엣지 검출 (Canny)", "윤곽선 찾기 (findContours)"], ex: "노이즈를 먼저 줄여야 엣지가 깔끔해요." },
        { t: "tf", q: "블러를 하면 노이즈 때문에 생기는 가짜 엣지가 줄어든다.", a: true, ex: "그래서 Canny 전에 블러를 많이 해요." }
      ],
      mission: "책상 위 물건 사진에 Canny를 적용해보세요. 두 기준값(50, 150)을 바꾸면 어떻게 달라지나요?"
    },
    {
      id: "u9l4", title: "객체 탐지", en: "Object Detection",
      learn: [
        { h: "분류 vs 탐지 vs 분할", b: "**분류(classification)**: 이 사진은 '고양이'\n**탐지(detection)**: 고양이가 **어디에** 있나 → 박스(bounding box)\n**분할(segmentation)**: 고양이에 해당하는 **픽셀 하나하나**" },
        { h: "탐지 결과 읽기", b: "각 탐지는 **박스 + 클래스 + 신뢰도(confidence)**.\n박스 형식이 여러 가지라 조심해요:\n`(x1, y1, x2, y2)` 좌상단·우하단\n`(x, y, w, h)` 좌상단 + 크기\n`(cx, cy, w, h)` 중심 + 크기 (YOLO, 보통 0~1로 정규화)" },
        { h: "IoU와 NMS", b: "**IoU(Intersection over Union)**: 두 박스가 얼마나 겹치나 = 겹친 넓이 ÷ 합친 넓이. 0~1.\n**NMS(Non-Maximum Suppression)**: 같은 물체에 박스가 여러 개 나오면, 가장 점수 높은 것만 남기고 많이 겹치는(IoU 큰) 나머지는 지워요.\n**confidence threshold**: 이 점수 미만은 버림.", tip: "threshold를 낮추면 더 많이 찾지만 **오탐(false positive)**이 늘어요. 높이면 반대로 **놓침(false negative)**이 늘어요." }
      ],
      quiz: [
        { t: "mc", q: "물체가 '어디에' 있는지 박스로 알려주는 작업은?", o: ["객체 탐지", "이미지 분류", "캘리브레이션", "압축"], a: 0, ex: "**Detection** = 무엇 + 어디." },
        { t: "mc", q: "두 박스가 완전히 같은 위치·크기면 IoU는?", o: ["1", "0", "0.5", "2"], a: 0, ex: "겹친 넓이 = 합친 넓이 → **1**." },
        { t: "mc", q: "같은 사람에게 박스 3개가 겹쳐 나왔다. 하나만 남기는 과정은?", o: ["NMS", "IoU", "Augmentation", "Fine-tuning"], a: 0, ex: "**Non-Maximum Suppression**." },
        { t: "mc", q: "넓이 100인 두 박스가 50만큼 겹친다. IoU는?", o: ["1/3 (약 0.33)", "1/2 (0.5)", "1/4 (0.25)", "1 (완전히 같음)"], a: 0, ex: "합친 넓이 = 100 + 100 - 50 = 150. 50 / 150 = **1/3**." },
        { t: "mc", q: "confidence threshold를 0.5에서 0.2로 낮추면?", o: ["더 많이 찾지만 오탐이 늘어난다", "더 적게 찾고 오탐도 줄어든다", "찾는 수는 같고 점수만 낮아진다", "박스 위치가 더 정확해진다"], a: 0, ex: "기준이 느슨해져서 **애매한 것도 통과**해요." }
      ],
      mission: "회사 탐지 코드에서 박스 형식이 (x1,y1,x2,y2)인지 (cx,cy,w,h)인지, threshold는 몇인지 찾아보세요."
    },
    {
      id: "u9l5", title: "성능 평가", en: "Precision · Recall · Speed",
      learn: [
        { h: "네 가지 경우", b: "**TP**(진짜 양성): 사람을 사람이라고 함 ✅\n**FP**(가짜 양성, 오탐): 기둥을 사람이라고 함 ❌\n**FN**(가짜 음성, 놓침): 사람을 못 찾음 ❌\n**TN**: 없는 걸 없다고 함" },
        { h: "정밀도와 재현율", b: "**정밀도(Precision)** = TP ÷ (TP + FP): '찾았다고 한 것 중 진짜 비율'\n**재현율(Recall)** = TP ÷ (TP + FN): '진짜 중에 찾아낸 비율'\n**mAP**: 여러 threshold·클래스에 걸친 평균 정밀도. 탐지 모델 성적표.", tip: "안전 로봇은 **Recall**이 중요해요. 사람을 놓치면(FN) 위험하니까요!" },
        { h: "속도도 성능이다", b: "**지연 시간(latency)**: 한 장 처리에 걸리는 시간 (ms)\n**처리량(throughput, FPS)**: 초당 처리 장수\n카메라가 30 FPS인데 모델이 50ms 걸리면? 1000/50 = **20 FPS**밖에 못 따라가요.\n가속: 작은 모델, 입력 크기 줄이기, **TensorRT**, FP16/INT8 양자화(quantization)." }
      ],
      quiz: [
        { t: "mc", q: "사람 10명 중 8명을 찾았고, 엉뚱한 것 2개도 사람이라고 했다. Recall은?", o: ["0.8", "1.0", "0.2", "0.5"], a: 0, ex: "TP=8, FN=2 → 8 / 10 = **0.8**" },
        { t: "mc", q: "같은 상황(TP=8, FP=2)에서 Precision은?", o: ["0.8", "0.2", "1.0", "0.6"], a: 0, ex: "8 / (8 + 2) = **0.8**" },
        { t: "mc", q: "사람과 충돌하면 안 되는 안전 로봇에서 특히 중요한 지표는?", o: ["Recall (놓치지 않기)", "Precision (틀리게 안 찾기)", "FPS (초당 처리 수)", "mAP (평균 정밀도)"], a: 0, ex: "놓침(FN)이 가장 위험해요." },
        { t: "mc", q: "모델 추론에 한 장당 40ms 걸린다면 최대 FPS는?", o: ["25", "40", "30", "4"], a: 0, ex: "1000ms / 40ms = **25 FPS**" },
        { t: "mc", q: "모델 숫자를 FP32에서 INT8로 줄여 속도를 높이는 기법은?", o: ["양자화(quantization)", "증강(augmentation)", "캘리브레이션만", "라벨링"], a: 0, ex: "**Quantization**. 약간의 정확도와 큰 속도를 바꿔요." }
      ],
      mission: "회사 탐지 노드의 처리 속도를 `ros2 topic hz`로 재보고, 카메라 FPS와 비교해보세요."
    },
    {
      id: "u9l6", title: "ROS 이미지와 OpenCV 잇기", en: "cv_bridge",
      learn: [
        { h: "두 세계 사이의 다리", b: "ROS는 이미지를 `sensor_msgs/msg/Image` 메시지로, OpenCV는 **NumPy 배열**로 다뤄요.\n**cv_bridge**가 둘을 바꿔줘요." },
        { h: "코드 패턴", b: "", code: "from cv_bridge import CvBridge\nbridge = CvBridge()\n\ndef on_image(self, msg):\n    img = bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')\n    result = self.detect(img)          # OpenCV/AI 처리\n    out = bridge.cv2_to_imgmsg(result, encoding='bgr8')\n    out.header = msg.header             # 시간·frame 유지!\n    self.pub.publish(out)" },
        { h: "encoding과 header", b: "**encoding**: `bgr8`, `rgb8`, `mono8`(흑백), `16UC1`(depth mm), `32FC1`(depth m)\n결과 메시지에 **원본 header를 복사**해야 시간과 frame이 맞아요.\n압축 이미지는 `sensor_msgs/msg/CompressedImage`, 네트워크로 보낼 때 유용.", tip: "콜백이 너무 오래 걸리면 이미지가 밀려요. 무거운 처리는 큐 크기 1 + 최신 이미지만 처리하는 패턴을 써요." }
      ],
      quiz: [
        { t: "mc", q: "ROS Image 메시지를 OpenCV 배열로 바꾸는 함수는?", o: ["`imgmsg_to_cv2`", "`cv2_to_imgmsg`", "`cv2.imread`", "`np.array`"], a: 0, ex: "**img**msg **to cv2**." },
        { t: "mc", q: "depth 이미지(mm 단위, 16비트)의 encoding은?", o: ["16UC1", "bgr8", "rgb8", "mono8"], a: 0, ex: "16비트 Unsigned, Channel 1." },
        { t: "mc", q: "처리 결과 이미지를 publish할 때 원본 header를 복사하는 이유는?", o: ["촬영 시간과 좌표계(frame_id)를 유지하려고", "메시지 크기를 줄여서 빨리 보내려고", "받는 쪽이 이미지 색 형식을 알게 하려고", "토픽 이름을 자동으로 맞추려고"], a: 0, ex: "다른 노드가 **언제, 어느 기준** 데이터인지 알아야 해요." },
        { t: "tf", q: "OpenCV로 처리할 이미지는 encoding을 bgr8로 받는 것이 자연스럽다.", a: true, ex: "OpenCV 기본이 **BGR**이니까요." },
        { t: "mc", q: "탐지 콜백이 느려서 이미지가 계속 밀린다. 좋은 대처는?", o: ["큐를 작게 하고 최신 이미지만 처리", "큐를 10000으로 늘려 하나도 안 버리기", "카메라 FPS를 그대로 두고 기다리기", "콜백마다 로그를 더 많이 찍기"], a: 0, ex: "로봇에게는 **지금** 이미지가 중요해요. 오래된 프레임은 버려도 돼요." }
      ],
      mission: "회사 카메라 코드에서 `CvBridge` 또는 `imgmsg_to_cv2`를 검색하고, encoding을 무엇으로 쓰는지 확인해보세요."
    }
  ]
});
