// World 14 · English
LP.en({
  u14: { title: "Data & ML in Practice", why: "Good models come from good data: specs, splits, metrics and the training loop, done properly" },
  u14l1: {
    title: "Dataset specs and coverage",
    learn: [
      { h: "A dataset spec = what, under which conditions, how many", b: "For a model to work in the field, **the situations it will meet there** must be in the data.\nA spec lists them: classes (what) × conditions (day/night, dust, distance, temperature range) × minimum count." },
      { h: "Coverage = how many spec cells are filled", b: "Big isn't the same as good. Even with 380 GB, if most of it is 'clear day, normal state', many cells stay empty.\n**Coverage** = spec items with enough samples ÷ all spec items." },
      { h: "Ways to fill the gaps", b: "1) **Search again** in existing data (by metadata: time, place, temperature)\n2) **Targeted collection** in the field (nights, dusty days)\n3) For truly rare cases (faults, fires): **augmentation, synthesis** or reproducing them on test rigs\nRecording which cells are empty and why is part of the job.", tip: "With per-frame metadata in MongoDB or OpenSearch, you can instantly answer questions like 'dust + night + over 50 m'." }
    ],
    quiz: [
      { q: "You have 380 GB of data, but the model is weak at night on site. Most likely reason?", o: ["Too few night samples versus the spec", "So much data that it overfits", "The learning rate is too high", "The image resolution is too high"], ex: "**Coverage** matters, not size. The night cells are probably empty." },
      { q: "Coverage is most accurately measured by total data size (GB).", ex: "Coverage is **how many spec items are filled**." },
      { q: "50 of 184 spec items have their minimum count. Coverage is about…", ex: "50 ÷ 184 ≈ 0.27." },
      { q: "Put the steps for raising coverage in a sensible order", lines: ["Count what you have per spec item", "Search existing data by metadata for the empty cells", "Collect what's still missing on site, on purpose", "Fill truly rare cells by augmentation or reproduction, and document it"], ex: "Count → search → targeted collection → reproduce the rare ones. Cheapest methods first." },
      { q: "Storing ___ like time, place and temperature per frame lets you find gaps fast.", o: ["metadata", "weights", "loss values", "hyperparameters"], ex: "You need searchable **metadata** to find what you need in 380 GB." }
    ],
    mission: "Pick the 3 emptiest cells in the dataset spec you work with, and write one line each on how you'd fill them (search / collect / reproduce)."
  },
  u14l2: {
    title: "Splits and data leakage",
    learn: [
      { h: "Train / validation / test", b: "**Train**: what the model learns from\n**Validation (val)**: for choosing settings and when to stop training\n**Test**: measures skill **exactly once**, at the end\nIf you pick settings while looking at the test set, it's no longer a test." },
      { h: "Leakage = the exam questions leak in advance", b: "If you split video frames at random, neighboring frames (nearly identical images) land in both train and test. Scores look great but **drop on a new site**.\nFix: split by **video (session)**, or by date or site.", code: "# bad: random by frame\ntrain, test = random_split(frames)\n# good: by recording session\nsessions = sorted(set(f.session for f in frames))\ntest_sessions = set(sessions[-3:])" },
      { h: "Measuring generalization to new sites", b: "If the real question is 'does it work on a site it has never seen?', put **sites not in training** in the test set.\nA big gap between same-site and new-site scores means the model memorized the background.", tip: "This is called leave-one-site-out validation." }
    ],
    quiz: [
      { q: "You split frames from the same videos randomly into train/test and get 99% test accuracy. What should you suspect?", o: ["Leakage: similar frames ended up on both sides", "The model fits this particular video perfectly", "The learning rate is too low to have learned", "Far too much data went into the test set"], ex: "Neighboring frames are nearly the same picture, so **it saw the answers**." },
      { q: "It's fine to tune hyperparameters many times while watching the test score.", ex: "Then you're fitting the test set. Choose with the **validation set**; test once at the end." },
      { q: "Which test set best answers 'will it work at a new steelworks?'", o: ["Data from sites not used in training", "A random 10% of the training data", "All the training data", "Internet photos"], ex: "Measure on **unseen sites** to see generalization." },
      { q: "To prevent leakage, split video data by ___ rather than by frame.", o: ["session (recording)", "pixel", "batch", "epoch"], ex: "Frames from the same recording must be on **one side only**." },
      { q: "The main job of the validation set?", o: ["Choosing settings and when to stop", "Reporting the final performance", "Training the weights some more", "Having people check the labels"], ex: "Validation is for **choosing**; test is for **measuring**." }
    ],
    mission: "Check how your work or personal project splits its data, and write down whether it's by frame or by session/site."
  },
  u14l3: {
    title: "Reading evaluation metrics",
    learn: [
      { h: "Precision and recall", b: "**Precision**: of everything the model called 'defect', the share that really is. Low precision = **false alarms**.\n**Recall**: of all real defects, the share the model found. Low recall = **misses**.\n**F1**: the harmonic mean of the two." },
      { h: "The site decides which matters more", b: "For fire or overheating detection, a miss is costly, so **recall** matters more. But too many false alarms and operators start ignoring them.\nRaising the threshold: precision ↑, recall ↓. Lowering it does the opposite." },
      { h: "Detection metrics: IoU and mAP", b: "**IoU**: how much the predicted box overlaps the true box (intersection ÷ union).\nIoU ≥ 0.5 usually counts as a hit.\n**mAP**: the area under the precision-recall curve (AP) per class, averaged. Always state the IoU threshold, like `mAP@0.5` or `mAP@0.5:0.95`.", tip: "Look at the **confusion matrix** and per-class scores, not just one overall number, to see where it's weak." }
    ],
    quiz: [
      { q: "An overheating detector found only 6 of 10 real cases. What's low?", o: ["Recall", "Precision", "IoU", "Learning rate"], ex: "Found out of the real ones = 6/10 = **60% recall**." },
      { q: "With TP=8 and FP=2, what's the precision? (as a decimal)", ex: "8 / (8 + 2) = 0.8." },
      { q: "Raising the detection threshold usually increases precision and lowers recall.", ex: "Only confident cases alarm, so fewer false alarms, but borderline real cases get missed." },
      { q: "Which value measures how much a predicted box overlaps the true box?", ex: "**I**ntersection **o**ver **U**nion." },
      { q: "Operators say 'it alarms so often we stopped looking'. Which metric should improve?", o: ["Precision (fewer false alarms)", "Recall (miss nothing)", "mAP@0.5:0.95 (mean precision)", "FPS (frames per second)"], ex: "Many false positives = low **precision**. Watch that recall doesn't drop too far." }
    ],
    mission: "Find per-class precision/recall in your work model's results (or a YOLO example), pick the weakest class and guess why."
  },
  u14l4: {
    title: "The PyTorch training loop",
    learn: [
      { h: "The five-line training loop", b: "Every PyTorch training run is this loop.", code: "for x, y in train_loader:\n    pred = model(x)            # 1. predict (forward)\n    loss = loss_fn(pred, y)    # 2. how wrong?\n    optimizer.zero_grad()      # 3. clear old gradients\n    loss.backward()            # 4. compute gradients\n    optimizer.step()           # 5. nudge the weights" },
      { h: "Switch modes when evaluating", b: "`model.eval()`: dropout and batch norm in evaluation mode\n`torch.no_grad()`: turns off gradient tracking to save memory and time\nAfter evaluating, call `model.train()` again." },
      { h: "Spotting overfitting", b: "If training loss keeps falling but **validation loss starts rising**, that's overfitting: the model has begun memorizing the training data.\nFixes: more varied data, augmentation, early stopping, a smaller model.", tip: "Plotting both losses on the same chart is the best debugging habit there is." }
    ],
    quiz: [
      { q: "Order the training steps for one batch", ex: "Predict → loss → clear gradients → compute gradients → update. `zero_grad` just has to come before backward." },
      { q: "The loss blows up strangely. Which line relates to what's missing?", ex: "Without `optimizer.zero_grad()`, gradients **keep adding up** across batches. Clear them before backward." },
      { q: "Why use `torch.no_grad()` during validation?", o: ["To skip gradient tracking and save memory and time", "To lock the weights so validation can't change them", "To switch off dropout and raise accuracy", "To stop the validation data from being shuffled"], ex: "Evaluation doesn't change weights, so **no gradients are needed**." },
      { q: "Training loss falls, but validation loss rises from epoch 10. What's happening?", o: ["Overfitting", "Underfitting", "Leakage got fixed", "Learning rate is 0"], ex: "It **started memorizing** the training data. Stopping around epoch 10 is a good idea." },
      { q: "After evaluating, you must call `model.train()` before training again.", ex: "It puts dropout and batch norm back in **training mode**." }
    ],
    mission: "Run the FashionMNIST example from the official PyTorch tutorial in your homelab and plot training and validation loss on the same chart."
  }
});
