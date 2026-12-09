// World 15 · English
LP.en({
  u15: { title: "Deploying Edge AI", why: "Run trained models fast and accurately on robot boards (Qualcomm and others)" },
  u15l1: {
    title: "Exporting models to ONNX",
    learn: [
      { h: "Training environment ≠ runtime environment", b: "PyTorch is great for training but heavy to run as-is on a robot board.\nSo you export the model to an **intermediate format**, most often **ONNX**. Runtimes like TensorRT, ONNX Runtime and Qualcomm QNN take the ONNX and convert it for their chip." },
      { h: "Export code", b: "`dummy` is a fake input that tells the exporter the input shape. If the input size can change, pass `dynamic_axes`.\n**opset** is the ONNX operator version. Use one your runtime supports." },
      { h: "Always compare after exporting", b: "Feed the same input to PyTorch and to ONNX Runtime and check **the outputs are nearly identical**. If they differ here, no amount of fixing on the board will help.", code: "import onnxruntime as ort, numpy as np\nsess = ort.InferenceSession(\"det.onnx\")\nout = sess.run(None, {\"images\": dummy.numpy()})[0]\nprint(np.abs(out - model(dummy).detach().numpy()).max())  # should be tiny" }
    ],
    quiz: [
      { q: "What best describes ONNX's role?", o: ["A model format many runtimes can read", "An algorithm that trains models faster", "A driver that unlocks the board's NPU", "A file format for training labels"], ex: "It's the **common language** between training tools like PyTorch and chip-specific runtimes." },
      { q: "Skipping `model.eval()` before exporting to ONNX always gives the same result.", ex: "If dropout and batch norm are exported in training mode, results differ. Call **eval()** first." },
      { q: "What should you verify right after exporting?", o: ["Compare PyTorch and ONNX outputs on the same input", "Put it on the board and try it on site", "Check that the exported file got smaller", "Retrain the model in the ONNX format"], ex: "Then if something breaks later, you know **which step** caused it." },
      { q: "If the input image size can change, pass ___ when exporting.", ex: "It tells the exporter which axes (batch, height, width) can vary." },
      { q: "The board's runtime says 'Unsupported opset'. What do you try first?", o: ["Re-export with an opset_version the runtime supports", "Remove the runtime and try running on the CPU only", "Quantize the model to INT8 and upload it again", "Rewrite the model architecture in C++ from scratch"], ex: "opset is the operator version. Match **what the runtime knows**." }
    ],
    mission: "Export a small torchvision model (e.g. mobilenet_v3_small) to ONNX and print the max difference between PyTorch and ONNX Runtime outputs."
  },
  u15l2: {
    title: "Quantization: smaller and faster",
    learn: [
      { h: "Smaller numbers, faster math", b: "Training usually uses **FP32** (32-bit floats). On the board, switching to **FP16** or **INT8** (8-bit integers) cuts memory to 1/2–1/4 and can be several times faster. NPUs are often optimized for INT8." },
      { h: "INT8 needs calibration", b: "To squeeze a float range into 256 integer steps, you need to know **where the values actually fall**.\nSo you feed **representative data** (a few hundred site images) to measure the ranges. If it's all daytime images, accuracy at night can drop sharply.", tip: "Thermal images have very different value distributions from RGB. Calibrate with **real thermal data**." },
      { h: "Measure again after quantizing", b: "After converting to INT8, re-measure mAP and recall on **the same test set**. A small drop is normal. If it drops a lot:\n1) more or more varied calibration data\n2) keep sensitive layers in FP16 (mixed precision)\n3) quantization-aware training (QAT)" }
    ],
    quiz: [
      { q: "Converting an FP32 model to INT8 makes weight memory roughly…", o: ["1/4", "1/2", "the same", "2×"], ex: "32 bits → 8 bits: **a quarter**." },
      { q: "Any internet photos work equally well as INT8 calibration data.", ex: "Calibration measures **the value distribution of real inputs**. It must resemble your site data." },
      { q: "After INT8, night recall dropped sharply. Calibration used only daytime photos. What first?", o: ["Recalibrate with data that includes night", "Switch the model to FP64 for precision", "Lower the confidence threshold to 0", "Swap to the FP32 model at night"], ex: "The calibration data **didn't represent the distribution**." },
      { q: "Keeping only accuracy-sensitive layers in FP16 and the rest in INT8 is called ___.", ex: "A **trade-off** between speed and accuracy." },
      { q: "Put the edge deployment steps in order", lines: ["Train the PyTorch model", "Export to ONNX and compare outputs", "Quantize to INT8 with representative data", "Re-measure accuracy on the same test set", "Measure latency on the board"], ex: "**Checking** at every step finds problems fast." }
    ],
    mission: "Find out whether your work model runs in FP32, FP16 or INT8, and look for accuracy records from before and after quantization."
  },
  u15l3: {
    title: "Measuring latency properly",
    learn: [
      { h: "Latency vs throughput", b: "**Latency**: time from one image in to its result out (ms)\n**Throughput**: images per second (FPS)\nBigger batches raise throughput but can raise per-image latency. Robots usually care about **latency**." },
      { h: "How to measure properly", code: "for _ in range(20):          # 1. warm up (the first runs are slow)\n    run(img)\nts = []\nfor _ in range(200):\n    t0 = time.perf_counter()\n    run(img)\n    ts.append((time.perf_counter() - t0) * 1000)\nts.sort()\nprint('p50', ts[100], 'p95', ts[190])  # 2. percentiles, not just the mean", b: "The mean hides the occasional slow frame. Look at **p95** (the slowest 5%) too." },
      { h: "Timing only the model is half the story", b: "One real frame = grab from camera + **preprocessing** (resize, normalize) + inference + **postprocessing** (NMS, coordinate conversion) + publish.\nPreprocessing in Python on the CPU often takes longer than inference. Measure **end to end**.", tip: "Boards slow their clocks when hot (thermal throttling). Measure over **30+ minutes**, not 1, to get field numbers." }
    ],
    quiz: [
      { q: "Which number matters most for a robot that must stop when it sees an obstacle?", o: ["Per-frame latency", "Throughput at batch 64", "Model file size", "Training time"], ex: "**How fast** it goes from seeing to deciding is directly about safety." },
      { q: "Timing inference from the very first run is the most accurate.", ex: "The first runs are slow from memory allocation and setup. Measure after **warm-up**." },
      { q: "The mean is 30 ms, but sometimes 120 ms shows up. What else should you look at?", o: ["Percentiles like p95 and p99", "Only the minimum and the mean", "A single measurement", "The model's FLOPs"], ex: "**Tail latency** is what's dangerous for robots." },
      { q: "Inference takes 15 ms but the whole pipeline takes 60 ms. Where do you look first?", o: ["Pre/postprocessing time (resize, NMS)", "The model's layer and parameter count", "The camera driver version", "The ROS domain ID setting"], ex: "The other 45 ms is **outside** the model. Time each stage." },
      { q: "A hot board lowering its clock speed is called thermal ___.", ex: "That's why you measure **over a long run**." }
    ],
    mission: "Time preprocessing, inference and postprocessing separately in a work (or homelab) inference pipeline and note which takes longest."
  },
  u15l4: {
    title: "Running on Qualcomm hardware",
    learn: [
      { h: "Several calculators in one chip", b: "Qualcomm chips have a **CPU**, a **GPU** (Adreno) and an **NPU** (Hexagon).\nThe NPU is specialized for neural networks (especially INT8) and is the fastest per watt, but it supports a fixed set of operations." },
      { h: "Sorting out the tool names", b: "**QNN** (Qualcomm AI Engine Direct): SDK to convert and run models on CPU/GPU/NPU\n**SNPE**: the older runtime SDK (`.dlc` files)\n**Qualcomm AI Hub**: a cloud service that converts models and measures speed on real devices\n**ONNX Runtime + the QNN execution provider**: keep using ONNX and still reach the NPU", tip: "Knowing which path your work code uses (SNPE? QNN? TFLite?) saves a lot of time when you search docs." },
      { h: "Ops the NPU can't run", b: "Unsupported operations **fall back to the CPU**. Copying data back and forth between NPU and CPU can make it slower overall.\nSearch the conversion log for 'fallback' or 'not supported', then replace that op with a supported one or move it outside the model (into postprocessing)." }
    ],
    quiz: [
      { q: "Where does an INT8 network usually run fastest for the same power?", o: ["NPU (Hexagon)", "One CPU core", "GPU (Adreno)", "An MCU without a DSP"], ex: "The NPU is built for neural nets, so it wins on **performance per watt**." },
      { q: "If the NPU doesn't support an op, conversion always fails.", ex: "Usually just that part **falls back to the CPU**, which may be slower." },
      { q: "After moving to the NPU it's slower than the CPU. What do you look for first in the conversion log?", o: ["The list of ops that fell back", "The model's input size", "The quantization scheme name", "The board's memory capacity"], ex: "**Copy costs** from bouncing between NPU and CPU are a common cause." },
      { q: "Which service measures model speed on real Qualcomm devices from the cloud?", o: ["Qualcomm AI Hub", "GitHub Pages", "Docker Hub", "rosbag"], ex: "AI Hub compiles models and profiles them on devices." },
      { q: "To keep your ONNX model and still use the Qualcomm NPU, use ONNX Runtime's ___ execution provider.", ex: "`QNNExecutionProvider`." }
    ],
    mission: "Find out whether your robot's inference code uses SNPE, QNN, TFLite or ONNX Runtime, and whether it runs on the CPU, GPU or NPU."
  }
});
