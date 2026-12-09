// World 9 · English
LP.en({
  u9: { title: "Robot Vision in Practice", why: "The NumPy, OpenCV, detection and evaluation you actually meet in camera code" },
  u9l1: {
    title: "Images are arrays of numbers",
    learn: [
      { h: "Image = 3D array", b: "A color image is a NumPy array whose **shape** is **(height H, width W, channels C)**.\n640×480 color → `shape = (480, 640, 3)`\n**Height comes first!** This trips people up all the time.", code: "import numpy as np\nimg = np.zeros((480, 640, 3), dtype=np.uint8)\nprint(img.shape)   # (480, 640, 3)\nprint(img.dtype)   # uint8 (0~255)" },
      { h: "Reading pixels and cropping", b: "`img[y, x]` → **row (y) first, column (x) second**.\nCropping works just like list slicing.", code: "pixel = img[100, 200]        # [B, G, R] at y=100, x=200\ncrop = img[50:150, 200:400]  # rows 50~149, cols 200~399\nprint(crop.shape)            # (100, 200, 3)" },
      { h: "The uint8 trap", b: "`uint8` only holds 0~255. **255 + 10 = 9** (it wraps around: overflow)!\nConvert with `img.astype(np.float32)` before doing math, or use OpenCV functions (`cv2.add`).\nAI model inputs are usually normalized to **0~1 float** (÷255).", tip: "Depth images are usually `uint16` (in mm) or `float32` (in m). Always check the unit!" }
    ],
    quiz: [
      { q: "The NumPy shape of a 1280×720 color image?", ex: "**(height, width, channels)**. Height first!" },
      { q: "Which code reads the pixel at x=10, y=20?", ex: "**Row (y) first**: `img[y, x]`." },
      { q: "In a uint8 array, what is `np.uint8(250) + np.uint8(10)`?", o: ["4", "260", "255", "error"], ex: "260 - 256 = **4**. It wraps around (overflow)." },
      { q: "Shape of `img[100:200, 0:50]` (color image)?", ex: "100 rows, 50 columns, 3 channels." },
      { q: "Pixel values are often divided by 255 to get 0~1 before going into an AI model.", ex: "**Normalization**." }
    ],
    mission: "In Python, make `np.zeros((480, 640, 3), np.uint8)`, run `img[:, :, 2] = 255`, and save it. What color is it? (Hint: BGR, next lesson)"
  },
  u9l2: {
    title: "OpenCV basics",
    learn: [
      { h: "Read, show, save", b: "The four calls you'll use every day: read a file, change color, resize, write a file.", code: "import cv2\nimg = cv2.imread(\"photo.jpg\")       # None if the file is missing!\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\nsmall = cv2.resize(img, (320, 240))  # (width, height) order!\ncv2.imwrite(\"out.jpg\", small)", tip: "`cv2.imread` returns **None** instead of raising an error when the file is missing. If the next line throws something strange, suspect the path first!" },
      { h: "OpenCV is BGR!", b: "OpenCV stores colors as **B, G, R** (blue, green, red).\nMost other tools (matplotlib, PIL, AI models) use **RGB**.\nIf faces come out blue, BGR and RGB got swapped.", code: "rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)" },
      { h: "Drawing", b: "Used to draw detection results on screen. Coordinates are **(x, y)**.", code: "cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)  # green box\ncv2.putText(img, \"person 0.92\", (x1, y1 - 5),\n            cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 0), 2)" }
    ],
    quiz: [
      { q: "In OpenCV, what color is `(0, 0, 255)`?", o: ["red", "blue", "green", "black"], ex: "It's BGR, so the last 255 is **R (red)**." },
      { q: "Model results look wrong. The model was trained on RGB. What should you suspect?", o: ["The BGR→RGB conversion is missing", "The image wasn't resized", "Pixels weren't divided by 255", "It wasn't converted to grayscale"], ex: "Forgetting `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)` is a very common mistake." },
      { q: "Result shape of `cv2.resize(img, (320, 240))`?", ex: "resize takes **(width, height)**, but shape is **(height, width, channels)**." },
      { q: "`AttributeError: 'NoneType' object has no attribute 'shape'`. Which line caused it?", ex: "The path was wrong, so imread returned **None**. The error showed up on line 2, but **the cause is line 1**!" },
      { q: "`cv2.rectangle` takes coordinates in (x, y) order.", ex: "Drawing functions use **(x, y)**, array indexing uses **[y, x]**. Don't mix them up!" }
    ],
    mission: "Read a photo with OpenCV, convert it to grayscale, draw a rectangle on it and save it."
  },
  u9l3: {
    title: "Image processing basics",
    learn: [
      { h: "Blur: wiping out noise", b: "Averages each pixel with its neighbors to smooth things out.\n**GaussianBlur**: general noise\n**medianBlur**: speckle noise like salt and pepper", code: "blur = cv2.GaussianBlur(img, (5, 5), 0)" },
      { h: "Threshold: black and white", b: "Brighter than the cutoff → 255 (white), darker → 0 (black). Used to separate objects from the background.", code: "_, mask = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)\n# let it find the cutoff automatically\n_, mask = cv2.threshold(gray, 0, 255,\n                        cv2.THRESH_BINARY + cv2.THRESH_OTSU)" },
      { h: "Edges and contours", b: "**Canny**: finds places where brightness changes sharply = edges.\n**findContours**: finds the **outlines** of white regions so you can count objects and get their size and position.", code: "edges = cv2.Canny(gray, 50, 150)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL,\n                               cv2.CHAIN_APPROX_SIMPLE)", tip: "The usual order: **grayscale → blur → threshold or Canny → contours**. Blurring first cuts down noisy edges." }
    ],
    quiz: [
      { q: "The classic algorithm for finding edges (where brightness changes sharply)?", ex: "The **Canny edge detector**." },
      { q: "Which filter is especially good for salt-and-pepper noise (stray white and black dots)?", ex: "It takes the middle value (median), so outliers don't pull it around." },
      { q: "With threshold 127 (THRESH_BINARY), a pixel of brightness 200 becomes?", ex: "Brighter than the cutoff → **255**." },
      { q: "Put the usual preprocessing steps in order.", lines: ["Convert to grayscale (cvtColor)", "Blur (GaussianBlur)", "Detect edges (Canny)", "Find contours (findContours)"], ex: "Reduce noise first and the edges come out clean." },
      { q: "Blurring reduces fake edges caused by noise.", ex: "That's why people often blur before Canny." }
    ],
    mission: "Run Canny on a photo of things on your desk. What changes when you move the two thresholds (50, 150)?"
  },
  u9l4: {
    title: "Object detection",
    learn: [
      { h: "Classification vs detection vs segmentation", b: "**Classification**: this photo is a 'cat'\n**Detection**: **where** is the cat → a bounding box\n**Segmentation**: **every single pixel** that belongs to the cat" },
      { h: "Reading detection results", b: "Each detection is **box + class + confidence**.\nBox formats vary, so be careful:\n`(x1, y1, x2, y2)` top-left and bottom-right\n`(x, y, w, h)` top-left + size\n`(cx, cy, w, h)` center + size (YOLO, usually normalized to 0~1)" },
      { h: "IoU and NMS", b: "**IoU (Intersection over Union)**: how much two boxes overlap = overlap area ÷ combined area. 0~1.\n**NMS (Non-Maximum Suppression)**: when one object gets several boxes, keep the highest-scoring one and drop the others that overlap it a lot (high IoU).\n**Confidence threshold**: anything scoring below it is thrown away.", tip: "Lower the threshold and you find more, but **false positives** go up. Raise it and **false negatives** (misses) go up instead." }
    ],
    quiz: [
      { q: "The task that tells you 'where' an object is, with a box?", o: ["Object detection", "Image classification", "Calibration", "Compression"], ex: "**Detection** = what + where." },
      { q: "If two boxes have exactly the same position and size, the IoU is?", ex: "Overlap area = combined area → **1**." },
      { q: "Three overlapping boxes came out for the same person. The step that keeps just one?", ex: "**Non-Maximum Suppression**." },
      { q: "Two boxes of area 100 overlap by 50. IoU?", o: ["1/3 (about 0.33)", "1/2 (0.5)", "1/4 (0.25)", "1 (identical)"], ex: "Combined area = 100 + 100 - 50 = 150. 50 / 150 = **1/3**." },
      { q: "Lowering the confidence threshold from 0.5 to 0.2?", o: ["Finds more, but false positives go up", "Finds less, and false positives go down", "Same detections, only lower scores", "The boxes become more accurate"], ex: "The bar is looser, so **borderline detections get through** too." }
    ],
    mission: "In your company's detection code, find out whether boxes are (x1,y1,x2,y2) or (cx,cy,w,h), and what the threshold is."
  },
  u9l5: {
    title: "Measuring performance",
    learn: [
      { h: "Four cases", b: "**TP** (true positive): calls a person a person ✅\n**FP** (false positive): calls a pillar a person ❌\n**FN** (false negative, a miss): fails to find a person ❌\n**TN**: says nothing is there when nothing is there" },
      { h: "Precision and recall", b: "**Precision** = TP ÷ (TP + FP): 'of what it said it found, how much was real'\n**Recall** = TP ÷ (TP + FN): 'of what was really there, how much it found'\n**mAP**: average precision across thresholds and classes. A detection model's report card.", tip: "Safety robots care about **recall**. Missing a person (FN) is dangerous!" },
      { h: "Speed is performance too", b: "**Latency**: time to process one image (ms)\n**Throughput (FPS)**: images processed per second\nCamera at 30 FPS, model takes 50 ms? 1000/50 = it can only keep up with **20 FPS**.\nSpeed-ups: smaller model, smaller input, **TensorRT**, FP16/INT8 quantization." }
    ],
    quiz: [
      { q: "It found 8 of 10 people, and also called 2 wrong things people. Recall?", ex: "TP=8, FN=2 → 8 / 10 = **0.8**" },
      { q: "Same situation (TP=8, FP=2). Precision?", ex: "8 / (8 + 2) = **0.8**" },
      { q: "For a safety robot that must never hit a person, the metric that matters most?", o: ["Recall (don't miss anyone)", "Precision (no false alarms)", "FPS (frames per second)", "mAP (mean precision)"], ex: "Misses (FN) are the most dangerous." },
      { q: "If inference takes 40 ms per image, the max FPS is?", ex: "1000 ms / 40 ms = **25 FPS**" },
      { q: "Shrinking a model's numbers from FP32 to INT8 to make it faster is called?", o: ["quantization", "augmentation", "calibration only", "labeling"], ex: "**Quantization**. It trades a little accuracy for a lot of speed." }
    ],
    mission: "Measure your company's detection node with `ros2 topic hz` and compare it with the camera FPS."
  },
  u9l6: {
    title: "Connecting ROS images and OpenCV",
    learn: [
      { h: "A bridge between two worlds", b: "ROS handles images as `sensor_msgs/msg/Image` messages; OpenCV handles them as **NumPy arrays**.\n**cv_bridge** converts between them." },
      { h: "The code pattern", b: "Convert in, process, convert out, and keep the original header.", code: "from cv_bridge import CvBridge\nbridge = CvBridge()\n\ndef on_image(self, msg):\n    img = bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')\n    result = self.detect(img)          # OpenCV/AI processing\n    out = bridge.cv2_to_imgmsg(result, encoding='bgr8')\n    out.header = msg.header             # keep time and frame!\n    self.pub.publish(out)" },
      { h: "Encoding and header", b: "**encoding**: `bgr8`, `rgb8`, `mono8` (grayscale), `16UC1` (depth in mm), `32FC1` (depth in m)\n**Copy the original header** onto the result message so the time and frame stay correct.\nCompressed images use `sensor_msgs/msg/CompressedImage`, handy for sending over a network.", tip: "If the callback takes too long, images pile up. For heavy processing, use a queue size of 1 and only process the newest image." }
    ],
    quiz: [
      { q: "The function that turns a ROS Image message into an OpenCV array?", ex: "**img**msg **to cv2**." },
      { q: "The encoding for a depth image (mm, 16-bit)?", ex: "16-bit Unsigned, Channel 1." },
      { q: "Why copy the original header when publishing the processed image?", o: ["To keep the capture time and coordinate frame", "To make the message smaller and faster", "So the receiver knows the colour format", "To match the topic name automatically"], ex: "Other nodes need to know **when and in which frame** the data is." },
      { q: "Receiving images as bgr8 is natural when you'll process them with OpenCV.", ex: "OpenCV's default is **BGR**." },
      { q: "The detection callback is slow and images keep piling up. A good fix?", o: ["Keep the queue small and process only the newest image", "Raise the queue to 10000 so nothing is dropped", "Leave the camera FPS as it is and wait", "Add more logging in every callback"], ex: "A robot cares about the image **right now**. It's fine to drop old frames." }
    ],
    mission: "Search your company's camera code for `CvBridge` or `imgmsg_to_cv2` and check which encoding it uses."
  }
});
