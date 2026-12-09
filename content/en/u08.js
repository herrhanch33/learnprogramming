// World 8 · English
LP.en({
  u8: { title: "AI Fundamentals", why: "The minimum concepts you need to understand vision AI" },
  u8l1: {
    title: "AI, machine learning, deep learning",
    learn: [
      { h: "Three circles", b: "**AI (artificial intelligence)**: any technique that acts smart like a person (the biggest circle)\n**ML (machine learning)**: AI that **learns from data** instead of hand-written rules\n**DL (deep learning)**: machine learning with many-layered **neural networks** (the smallest circle)" },
      { h: "Rules vs learning", b: "**Traditional programming**: people write the rules → 'red and round means apple'\n**Machine learning**: give it 10,000 apple photos + answers → **the computer finds the rules**\nML shines on problems that are hard to write rules for (faces, cats)." },
      { h: "Model = what training produces", b: "A **model** is the 'decision machine' made by training on data. It's saved as a file (`.pt`, `.onnx`).\n**Training**: making the model (slow, GPU-hungry)\n**Inference**: using the model to make real decisions (what runs live on the robot)", tip: "Robotics companies mostly run **inference** on the robot and **training** on servers." }
    ],
    quiz: [
      { q: "Which is the broadest concept?", ex: "AI ⊃ ML ⊃ DL ⊃ (specific architectures like CNNs)." },
      { q: "The core idea of machine learning?", o: ["It finds the rules from data by itself", "People write every rule by hand", "It searches the internet", "It moves robot arms"], ex: "**Learning from data**." },
      { q: "A robot applying a trained model to camera images to find people is…", o: ["inference", "training", "labeling", "calibration"], ex: "**Using** a model you already have = inference." },
      { q: "Deep learning is a kind of machine learning.", ex: "It's machine learning with neural networks stacked deep." },
      { q: "Common file extensions for trained models?", o: ["`.pt`, `.onnx`", "`.py`, `.ipynb`", "`.csv`, `.json`", "`.jpg`, `.png`"], ex: "PyTorch uses `.pt`, `.onnx` works across frameworks, and NVIDIA-optimized ones are `.engine` (TensorRT)." }
    ],
    mission: "Look for `.pt`, `.onnx` or `.engine` files in your work code or servers. Which models are in use?"
  },
  u8l2: {
    title: "Data and labels",
    learn: [
      { h: "Features and labels", b: "**Input (features)**: what the model looks at (image pixels, sensor values)\n**Label**: the correct answer ('person', 'cup inside this box')\nPeople attaching answers = **labeling (annotation)**. Half of AI quality is the data!" },
      { h: "Three ways to learn", b: "**Supervised**: learn from data with answers. Photo → 'cat'. Most vision AI.\n**Unsupervised**: group similar things without answers (clustering).\n**Reinforcement**: trial and error + rewards. Walking robots, game AI." },
      { h: "Classification vs regression", b: "**Classification**: pick one of a fixed set → 'person/car/dog'\n**Regression**: predict a number → 'distance 2.3 m', 'temperature 25.1°'", tip: "Garbage in, garbage out. Messy labels make a messy model." }
    ],
    quiz: [
      { q: "Training with an answer like 'person' or 'cup' attached to each photo is…", o: ["supervised learning", "unsupervised learning", "reinforcement learning", "traditional programming"], ex: "If there are answers (labels), it's **supervised**." },
      { q: "Learning by getting penalties for falling and rewards for walking longer is…", o: ["reinforcement learning", "supervised learning", "unsupervised learning", "regression"], ex: "Reinforcement learning learns from **rewards**." },
      { q: "Predicting the distance (m) to an object from an image is…", o: ["regression", "classification", "labeling", "clustering"], ex: "Predicting a continuous **number** = regression." },
      { q: "Choosing one of 'person/bicycle/car' is…", o: ["classification", "regression", "reinforcement learning", "normalization"], ex: "**Classification**." },
      { q: "Lots of mislabeled data makes a model worse.", ex: "**Garbage in, garbage out**." }
    ],
    mission: "Find out (or ask a coworker) how your company labels data: which tool and format (COCO, YOLO txt, etc.)."
  },
  u8l3: {
    title: "Training = shrinking the error",
    learn: [
      { h: "The loss function", b: "A single number for how wrong the model is = the **loss**.\nPredicted 3, answer 5 → error 2.\n**The goal of training = make the loss as small as possible.**" },
      { h: "Gradient descent = walking down a foggy mountain", b: "How do you find the lowest point on a mountain you can't see? **Take one step at a time in the direction that slopes down.**\nThat's **gradient descent**.\nThe model's numbers (**weights**) are nudged a little in the direction that lowers the loss." },
      { h: "Learning rate and epochs", b: "**Learning rate**: the size of each step. Too big and you jump over the valley; too small and it's painfully slow.\n**Epoch**: one full pass over all the data.\n**Batch**: the chunk of data seen at once.", code: "for epoch in range(10):\n    for images, labels in loader:     # one batch at a time\n        pred = model(images)\n        loss = loss_fn(pred, labels)\n        loss.backward()      # compute gradients\n        optimizer.step()     # update weights\n        optimizer.zero_grad()" }
    ],
    quiz: [
      { q: "The goal of training?", o: ["Minimize the loss", "Maximize the loss", "Memorize every training example", "Add more model parameters"], ex: "**Reduce** how wrong it is." },
      { q: "What happens if the learning rate is too large?", o: ["It overshoots and the loss jumps or diverges", "It learns too slowly and takes ages", "The loss gets stuck and never moves", "Overfitting disappears on its own"], ex: "The steps are so big it **jumps over the valley**." },
      { q: "What's one full pass over all the training data called?", o: ["Epoch", "Batch", "Layer", "Pixel"], ex: "10 epochs = seeing all the data **10 times**." },
      { q: "Gradient descent nudges the weights in the direction that lowers the loss.", ex: "One step **opposite to the gradient**." },
      { q: "Put one PyTorch training step in order.", ex: "**Predict → compute loss → compute gradients → update weights**." }
    ],
    mission: "If you've seen a training log or loss curve, check that the loss drops each epoch. If not, image-search 'loss curve'!"
  },
  u8l4: {
    title: "Overfitting and splitting data",
    learn: [
      { h: "Overfitting = memorizing the exam", b: "A student who **memorized only the answers** to past exams can't solve new questions.\nA model that memorizes its training data too well fails on new data. That's **overfitting**.\nNot learning enough is **underfitting**." },
      { h: "Splitting the dataset", b: "**Train**: the textbook (about 70–80%)\n**Validation**: practice exams; check progress during training and pick settings\n**Test**: the final exam; evaluate real skill **exactly once, at the end**", tip: "If similar frames from the same video end up in both train and test, the score is falsely high (**data leakage**)." },
      { h: "Signs of overfitting and what to do", b: "Sign: **train loss keeps falling while val loss rises**.\nFixes: collect more data, **data augmentation** (flips, brightness changes), stop early (early stopping), use a smaller model." }
    ],
    quiz: [
      { q: "Train accuracy 99%, test accuracy 60%. What's going on?", o: ["Overfitting", "Underfitting", "A perfect model", "No shortage of data"], ex: "It just **memorized** the training data." },
      { q: "Which data is used only for the final evaluation?", o: ["Test", "Train", "Validation", "Any"], ex: "Test is **used once at the end**. Look at it often and you start fitting to it." },
      { q: "Which is **NOT** a way to reduce overfitting?", o: ["Mixing training data into the test set", "Data augmentation (flips, brightness)", "Collecting more data", "Early stopping"], ex: "Mixing them causes **data leakage**: the score only looks better." },
      { q: "During training, train loss keeps dropping but val loss starts rising. That means…", o: ["Overfitting has started", "Training is going well", "There's no data", "The GPU is broken"], ex: "Stopping right here is **early stopping**." },
      { q: "Growing a dataset by flipping images or changing brightness is called data augmentation.", ex: "**Augmentation** makes the model robust to varied conditions." }
    ],
    mission: "Check how train / val / test are split in your company's dataset folders."
  },
  u8l5: {
    title: "Neural networks",
    learn: [
      { h: "Neuron = weighted sum + decision", b: "An artificial neuron multiplies each input by a **weight**, adds them up plus a **bias**, then an **activation function** decides what to pass on.", code: "output = activation(w1*x1 + w2*x2 + w3*x3 + b)" },
      { h: "Stack layers and you get a network", b: "**Input layer → hidden layers → output layer**.\nMore hidden layers = a 'deeper' network = **deep learning**.\nEarly layers detect simple things (lines, colors); later layers detect complex ones (eyes, faces)." },
      { h: "Activation functions", b: "**ReLU**: 0 if negative, unchanged if positive. `max(0, x)`. The most common.\n**Sigmoid**: squashes into 0–1 (like a probability).\n**Softmax**: turns several class scores into **probabilities that sum to 1**.\nWithout activation functions, any number of layers collapses into one straight-line (linear) function!", tip: "A model's 'parameter count' (e.g. 7B, 125B) is the number of weights and biases." }
    ],
    quiz: [
      { q: "What is ReLU(-3)?", ex: "ReLU = max(0, x). Negatives become **0**." },
      { q: "Which function turns several class scores into probabilities that sum to 1?", o: ["Softmax", "ReLU", "Sigmoid only", "Loss"], ex: "**Softmax**, used on classification outputs." },
      { q: "With w=[2, 1], x=[3, 4], b=1, what's the weighted sum?", ex: "2×3 + 1×4 + 1 = **11**" },
      { q: "Stacking many layers without activation functions still learns complex patterns well.", ex: "Without nonlinear activations, it's equivalent to **a single linear transformation**." },
      { q: "In a '125B-parameter model', what are the parameters?", o: ["The learned weight and bias numbers", "The number of training images and sentences", "The number of GPU cores it runs on", "The number of functions and lines in the code"], ex: "125 billion **numbers**, set by training." }
    ],
    mission: "Compute by hand the output of a ReLU neuron with w=[0.5, -1], x=[2, 3], b=0.5."
  },
  u8l6: {
    title: "CNNs: networks that see images",
    learn: [
      { h: "Sweeping with filters", b: "A **CNN (convolutional neural network)** **slides** small **filters (kernels)** (e.g. 3×3) across the image to find patterns.\nSome filters react to vertical lines, others to corners.\nThe result is a **feature map**." },
      { h: "The deeper the layer", b: "Layer 1: lines, edges\nLayers 2–3: shapes, textures\nDeep layers: 'parts' like wheels, eyes, faces\n**Pooling** shrinks the size so later layers see wider areas." },
      { h: "Famous models", b: "**ResNet**: the trick for stacking very deep (skip connections). The classic classifier.\n**YOLO**: a real-time detector that finds objects in one look. Popular on robots!\n**Pretrained + fine-tuning**: take a model trained on big data and train it a bit more on yours. Good results with little data.", tip: "Non-CNN architectures like the **Vision Transformer (ViT)** are common now too. Still, CNN concepts are the foundation." }
    ],
    quiz: [
      { q: "In a CNN, what's the small matrix that slides over the image looking for patterns?", o: ["Filter (kernel)", "Mini-batch", "Label map", "Pooling layer"], ex: "For example, a 3×3 filter." },
      { q: "What do a CNN's **early (shallow)** layers mostly detect?", o: ["Simple patterns like lines and edges", "Whole shapes such as faces", "The names and classes of objects", "The meaning of the whole scene"], ex: "They stack from simple to complex." },
      { q: "Which model family is famous for real-time object detection?", ex: "**You Only Look Once**." },
      { q: "Training a model pretrained on big data a bit more on your company's data is…", o: ["fine-tuning", "data augmentation", "labeling", "inference"], ex: "The classic form of **transfer learning**." },
      { q: "Pooling is used to shrink feature maps.", ex: "For example, 2×2 max pooling halves the width and height." }
    ],
    mission: "Find the name of the vision model your company uses (YOLOv8, RT-DETR, etc.) and sum up its architecture in one line."
  }
});
