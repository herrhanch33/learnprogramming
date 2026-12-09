// 월드 15 · 엣지 AI 배포 (2단계)
LP.unit({
  id: "u15", tier: 2, icon: "⚡", title: "엣지 AI 배포", en: "Deploying Edge AI",
  why: "학습한 모델을 로봇 보드(Qualcomm 등)에서 빠르고 정확하게 돌리기",
  lessons: [
    {
      id: "u15l1", title: "모델 내보내기: ONNX", en: "Exporting Models to ONNX",
      learn: [
        { h: "학습 환경 ≠ 실행 환경", b: "PyTorch는 학습하기 좋지만 로봇 보드에서 그대로 돌리기엔 무거워요.\n그래서 모델을 **중간 형식**으로 내보내요. 가장 흔한 게 **ONNX**예요. ONNX를 받아서 TensorRT, ONNX Runtime, Qualcomm QNN 같은 실행기가 각 칩에 맞게 바꿔요." },
        { h: "내보내기 코드", code: "model.eval()\ndummy = torch.randn(1, 3, 640, 640)\ntorch.onnx.export(model, dummy, \"det.onnx\",\n                  input_names=[\"images\"], output_names=[\"out\"],\n                  opset_version=17)", b: "`dummy`는 입력 모양을 알려주는 가짜 입력이에요. 입력 크기가 바뀔 수 있으면 `dynamic_axes`를 줘요.\n**opset**은 ONNX 연산 버전이에요. 실행기가 지원하는 버전을 써야 해요." },
        { h: "내보낸 뒤 꼭 비교하기", b: "같은 입력을 PyTorch와 ONNX Runtime에 넣고 **출력이 거의 같은지** 확인해요. 여기서 다르면 보드에서 아무리 고쳐도 안 맞아요.", code: "import onnxruntime as ort, numpy as np\nsess = ort.InferenceSession(\"det.onnx\")\nout = sess.run(None, {\"images\": dummy.numpy()})[0]\nprint(np.abs(out - model(dummy).detach().numpy()).max())  # 아주 작아야 해요" }
      ],
      quiz: [
        { t: "mc", q: "ONNX의 역할로 가장 알맞은 것은?", o: ["여러 실행기가 읽을 수 있는 중간 모델 형식", "모델을 더 빠르게 학습시키는 알고리즘", "보드의 NPU를 쓰게 하는 드라이버", "학습 데이터의 라벨을 적는 형식"], a: 0, ex: "PyTorch 같은 학습 도구와 칩별 실행기 사이의 **공통 언어**예요." },
        { t: "tf", q: "ONNX로 내보내기 전에 `model.eval()`을 호출하지 않아도 결과는 항상 같다.", a: false, ex: "드롭아웃·배치정규화가 학습 모드로 내보내지면 결과가 달라져요. **eval()** 먼저." },
        { t: "mc", q: "내보낸 직후 가장 먼저 할 검증은?", o: ["같은 입력에 PyTorch와 ONNX 출력이 같은지 비교", "보드에 바로 올려서 현장에서 시험해 보기", "내보낸 파일 크기가 줄었는지 확인하기", "ONNX 형식으로 모델을 다시 학습하기"], a: 0, ex: "문제가 생겨도 **어느 단계**에서 생겼는지 바로 알 수 있어요." },
        { t: "fill", q: "입력 이미지 크기가 바뀔 수 있으면 export에 ___ 를 지정해요.", o: ["dynamic_axes", "opset_version", "output_names", "verbose"], a: 0, ex: "어떤 축(배치, 높이, 너비)이 변할 수 있는지 알려줘요." },
        { t: "mc", q: "보드의 실행기가 'Unsupported opset'이라고 해요. 먼저 해볼 것은?", o: ["실행기가 지원하는 opset_version으로 다시 내보내기", "보드의 실행기를 지우고 CPU로만 돌려 보기", "모델을 INT8로 양자화해서 다시 올려 보기", "모델 구조를 C++로 처음부터 다시 쓰기"], a: 0, ex: "opset은 연산 버전이에요. **실행기가 아는 버전**으로 맞춰요." }
      ],
      mission: "torchvision의 작은 모델(예: mobilenet_v3_small)을 ONNX로 내보내고, PyTorch와 ONNX Runtime 출력 차이의 최댓값을 출력해보세요."
    },
    {
      id: "u15l2", title: "양자화: 작고 빠르게", en: "Quantization",
      learn: [
        { h: "숫자를 줄이면 빨라져요", b: "학습은 보통 **FP32**(32비트 실수)로 해요. 보드에서는 **FP16**이나 **INT8**(8비트 정수)로 바꾸면 메모리는 1/2~1/4, 속도는 몇 배 빨라질 수 있어요. 특히 NPU는 INT8에 최적화된 경우가 많아요." },
        { h: "INT8에는 보정(calibration)이 필요해요", b: "실수 범위를 정수 256칸에 나눠 담으려면 **값이 실제로 어디에 분포하는지** 알아야 해요.\n그래서 **대표 데이터**(현장 이미지 수백 장)를 넣어 범위를 재요. 대표 데이터가 낮 사진뿐이면 밤에 정확도가 크게 떨어질 수 있어요.", tip: "열화상은 값 분포가 RGB와 아주 달라요. 보정 데이터도 **열화상 실제 데이터**로 해야 해요." },
        { h: "양자화 후 꼭 다시 재요", b: "INT8로 바꾼 뒤 **같은 테스트셋**으로 mAP·재현율을 다시 재요. 보통 약간 떨어지는데, 너무 많이 떨어지면:\n1) 보정 데이터를 늘리거나 다양하게\n2) 민감한 층만 FP16으로 남기기 (mixed precision)\n3) 양자화 인식 학습(QAT)" }
      ],
      quiz: [
        { t: "mc", q: "FP32 모델을 INT8로 바꾸면 가중치 메모리는 대략?", o: ["1/4", "1/2", "같음", "2배"], a: 0, ex: "32비트 → 8비트. **4분의 1**이에요." },
        { t: "tf", q: "INT8 보정 데이터는 아무 인터넷 사진이나 써도 결과가 같다.", a: false, ex: "보정은 **실제 입력의 값 분포**를 재는 거예요. 현장 데이터와 비슷해야 해요." },
        { t: "mc", q: "INT8로 바꿨더니 야간 재현율이 크게 떨어졌어요. 보정 데이터가 낮 사진뿐이었어요. 먼저 할 일은?", o: ["야간을 포함한 대표 데이터로 다시 보정", "모델을 FP64로 바꿔 정밀도를 높이기", "신뢰도 임계값을 0으로 낮추기", "야간에는 FP32 모델로 바꿔 쓰기"], a: 0, ex: "보정 데이터가 **분포를 대표**하지 못했어요." },
        { t: "fill", q: "정확도에 민감한 층만 FP16으로 두고 나머지를 INT8로 하는 걸 ___ 라고 해요.", o: ["mixed precision", "early stopping", "data leakage", "dropout"], a: 0, ex: "속도와 정확도 사이의 **타협**이에요." },
        { t: "order", q: "엣지 배포 순서로 알맞은 것", lines: ["PyTorch 모델 학습", "ONNX로 내보내고 출력 비교", "대표 데이터로 INT8 양자화", "같은 테스트셋으로 정확도 다시 측정", "보드에서 지연시간 측정"], ex: "단계마다 **확인**하고 넘어가야 문제를 빨리 찾아요." }
      ],
      mission: "회사 모델이 FP32/FP16/INT8 중 무엇으로 돌고 있는지 확인하고, 양자화 전후 정확도 기록이 있는지 찾아보세요."
    },
    {
      id: "u15l3", title: "지연시간 제대로 재기", en: "Measuring Latency Properly",
      learn: [
        { h: "지연시간 vs 처리량", b: "**지연시간(latency)**: 한 장이 들어가서 결과가 나올 때까지 (ms)\n**처리량(throughput)**: 1초에 몇 장 (FPS)\n배치를 키우면 처리량은 늘지만 한 장의 지연시간은 늘 수 있어요. 로봇은 보통 **지연시간**이 중요해요." },
        { h: "제대로 재는 법", code: "for _ in range(20):          # 1. 워밍업 (첫 몇 번은 느려요)\n    run(img)\nts = []\nfor _ in range(200):\n    t0 = time.perf_counter()\n    run(img)\n    ts.append((time.perf_counter() - t0) * 1000)\nts.sort()\nprint('p50', ts[100], 'p95', ts[190])  # 2. 평균보다 백분위수", b: "평균만 보면 가끔 튀는 느린 프레임을 놓쳐요. **p95**(느린 쪽 5%)를 같이 봐요." },
        { h: "모델만 재면 반만 잰 거예요", b: "실제 한 프레임 = 카메라에서 받기 + **전처리**(크기 조절, 정규화) + 추론 + **후처리**(NMS, 좌표 변환) + 발행.\n전처리를 CPU에서 파이썬으로 하면 추론보다 오래 걸리는 일이 흔해요. **끝에서 끝까지(end-to-end)** 재요.", tip: "보드가 뜨거워지면 클럭이 내려가요(thermal throttling). 1분이 아니라 **30분 이상** 돌리면서 재야 현장 숫자가 나와요." }
      ],
      quiz: [
        { t: "mc", q: "로봇이 장애물을 보고 멈추는 데 가장 중요한 숫자는?", o: ["한 프레임의 지연시간", "배치 64의 처리량", "모델 파일 크기", "학습 시간"], a: 0, ex: "보고 → 판단까지 **얼마나 빨리**인지가 안전과 직결돼요." },
        { t: "tf", q: "추론 시간을 잴 때 첫 실행부터 바로 재는 것이 가장 정확하다.", a: false, ex: "첫 몇 번은 메모리 할당·초기화로 느려요. **워밍업** 후에 재요." },
        { t: "mc", q: "평균 30ms인데 가끔 120ms가 나와요. 무엇을 같이 봐야 할까요?", o: ["p95, p99 같은 백분위수", "최솟값과 평균값만", "한 번만 잰 측정값", "모델의 연산량 FLOPs"], a: 0, ex: "**꼬리 지연(tail latency)**이 로봇에겐 위험해요." },
        { t: "mc", q: "추론은 15ms인데 전체 파이프라인이 60ms예요. 먼저 확인할 곳은?", o: ["전처리·후처리 시간 (리사이즈, NMS)", "모델의 레이어 수와 파라미터 수", "카메라 드라이버의 버전", "ROS 도메인 ID 설정"], a: 0, ex: "남은 45ms는 모델 **밖**에 있어요. 단계별로 시간을 찍어봐요." },
        { t: "fill", q: "보드가 뜨거워져서 클럭이 내려가는 현상을 thermal ___ 이라고 해요.", o: ["throttling", "calibration", "quantization", "leakage"], a: 0, ex: "그래서 **오래 돌리면서** 재야 해요." }
      ],
      mission: "회사(또는 홈랩) 추론 파이프라인에서 전처리/추론/후처리 시간을 따로 찍어, 어디가 가장 오래 걸리는지 적어보세요."
    },
    {
      id: "u15l4", title: "Qualcomm 보드에서 돌리기", en: "Running on Qualcomm Hardware",
      learn: [
        { h: "한 칩 안의 여러 계산기", b: "Qualcomm 칩에는 **CPU**, **GPU**(Adreno), **NPU**(Hexagon)가 같이 있어요.\nNPU는 신경망 계산(특히 INT8)에 특화돼서 전력 대비 가장 빨라요. 대신 지원하는 연산이 정해져 있어요." },
        { h: "도구 이름 정리", b: "**QNN** (Qualcomm AI Engine Direct): 모델을 CPU/GPU/NPU용으로 변환·실행하는 SDK\n**SNPE**: 예전부터 쓰던 실행 SDK (`.dlc` 파일)\n**Qualcomm AI Hub**: 클라우드에서 모델을 변환하고 실제 기기에서 속도를 재주는 서비스\n**ONNX Runtime + QNN 실행 제공자**: ONNX를 그대로 쓰면서 NPU를 쓰는 길", tip: "회사 코드가 어느 길을 쓰는지(SNPE? QNN? TFLite?) 먼저 알아두면 문서를 찾을 때 헤매지 않아요." },
        { h: "NPU에서 안 도는 연산", b: "지원 안 되는 연산이 있으면 그 부분만 **CPU로 떨어져요(fallback)**. NPU↔CPU를 오가며 데이터를 복사하느라 오히려 느려질 수 있어요.\n변환 로그에서 'fallback', 'not supported'를 찾고, 그 연산을 지원되는 것으로 바꾸거나 모델 밖(후처리)으로 빼요." }
      ],
      quiz: [
        { t: "mc", q: "같은 전력으로 INT8 신경망을 가장 빠르게 돌리는 곳은 보통?", o: ["NPU (Hexagon)", "CPU 한 코어", "GPU (Adreno)", "DSP 없는 MCU"], a: 0, ex: "NPU는 신경망 계산 전용이라 **전력 대비 성능**이 좋아요." },
        { t: "tf", q: "NPU가 지원하지 않는 연산이 있으면 변환이 반드시 실패한다.", a: false, ex: "보통 그 부분만 **CPU로 fallback**해서 돌아요. 대신 느려질 수 있어요." },
        { t: "mc", q: "NPU로 바꿨는데 오히려 CPU보다 느려요. 변환 로그에서 먼저 찾을 것은?", o: ["fallback된 연산 목록", "모델의 입력 크기", "양자화 방식 이름", "보드의 메모리 용량"], a: 0, ex: "NPU↔CPU를 오가는 **복사 비용**이 원인인 경우가 많아요." },
        { t: "mc", q: "실제 Qualcomm 기기에서 모델 속도를 클라우드로 재볼 수 있는 서비스는?", o: ["Qualcomm AI Hub", "GitHub Pages", "Docker Hub", "rosbag"], a: 0, ex: "AI Hub는 변환(compile)과 기기 프로파일링을 해줘요." },
        { t: "fill", q: "ONNX 모델을 그대로 쓰면서 Qualcomm NPU를 쓰려면 ONNX Runtime의 ___ 실행 제공자를 써요.", o: ["QNN", "CUDA", "ROS", "NMS"], a: 0, ex: "`QNNExecutionProvider`." }
      ],
      mission: "회사 로봇의 추론 코드가 SNPE/QNN/TFLite/ONNX Runtime 중 무엇을 쓰는지, 그리고 CPU/GPU/NPU 중 어디서 도는지 확인해 적어보세요."
    }
  ]
});
