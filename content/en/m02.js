// Math & Thinking 2 · English
LP.en({
  m2: { title: "Probability & Statistics", why: "Mean, 3-sigma, Bayes and the idea behind the Kalman filter: judging sensors and alarms with numbers" },
  m2l1: {
    title: "Mean, variance, standard deviation",
    learn: [
      { h: "Mean and median", b: "**Mean**: add everything up and divide by the count.\n**Median**: the middle value when sorted by size.\nA single outlier swings the mean a lot, but the median holds steady." },
      { h: "Variance and standard deviation = how spread out", b: "**Variance**: the average of the 'squared distance from the mean'.\n**Standard deviation (σ)**: the square root of the variance. It's back in the **original unit** (℃, m), so it's easier to read.\nSmall σ = values cluster together = a quiet sensor.", code: "import statistics\na = [20, 20, 21, 19, 20]\nb = [10, 30, 20, 35, 5]\nprint(statistics.pstdev(a))   # about 0.63\nprint(statistics.pstdev(b))   # about 11.4" },
      { h: "More measurements make the mean more trustworthy", b: "One measurement is shaken by noise. Averaging N independent measurements cuts the shake by **√N** (average 100 → 10 times quieter).\nThat's why sensor values get an averaging filter. The cost is a **slower response**: a longer averaging window is quieter but later.", tip: "A model accuracy of '92%' is a sample too. 92% on 50 test images and 92% on 5,000 deserve very different levels of trust." }
    ],
    quiz: [
      { q: "What is the mean of [2, 4, 6, 8]?", ex: "(2 + 4 + 6 + 8) ÷ 4 = **5**." },
      { q: "For [1, 2, 3, 4, 100], which summary is less affected by the outlier?", o: ["The median", "The mean", "The sum", "The maximum"], ex: "The median is 3, the mean is 22. The **median** shows the 'typical value' better." },
      { q: "Why is the standard deviation easier to interpret than the variance?", o: ["It has the same unit as the data", "It is always larger than the variance", "It doesn't need the mean", "It can be negative"], ex: "Variance is in ℃²; standard deviation is in **℃**." },
      { q: "Averaging 100 independent measurements cuts the noise (standard deviation) by about how much?", o: ["10 times", "100 times", "2 times", "Not at all"], ex: "√100 = **10** times." },
      { q: "A longer moving-average window makes values quieter but slower to react to change.", ex: "It's a **noise vs. lag trade-off**, and it comes up every time you pick a filter." }
    ],
    mission: "Take 20 sensor values from a work log and compute mean, median and pstdev in the Python playground."
  },
  m2l2: {
    title: "The normal distribution and 3-sigma",
    learn: [
      { h: "The bell curve", b: "When many small errors add up, values pile up near the mean and get rarer farther away. That bell shape is the **normal (Gaussian) distribution**.\nTwo numbers fix its shape: the mean **μ** and the standard deviation **σ**.\nSensor noise is usually assumed to be normal." },
      { h: "The 68 – 95 – 99.7 rule", b: "In a normal distribution\n• about **68%** falls within μ ± 1σ\n• about **95%** within μ ± 2σ\n• about **99.7%** within μ ± 3σ\nA value outside 3σ happens about 3 times in 1,000. That's why 'outside 3σ = something is off' is a common rule." },
      { h: "z-score: how many sigmas away", b: "**z = (value − mean) ÷ standard deviation**.\nIt lets you compare 'how unusual is this value' on one scale, even across different units.", code: "mean, std = 40.0, 2.0     # usual motor temperature (℃)\nx = 47.0\nz = (x - mean) / std\nprint(z)                  # 3.5 → outside 3σ, abnormal!", tip: "Not all data is normal. For long-tailed data such as latency, use **percentiles (p95, p99)** instead of mean ± 3σ." }
    ],
    quiz: [
      { q: "In a normal distribution, about what share falls within mean ± 2σ?", ex: "1σ 68%, **2σ 95%**, 3σ 99.7%." },
      { q: "Mean 50, standard deviation 5. What is the z-score of the value 65?", ex: "(65 − 50) ÷ 5 = **3**." },
      { q: "Vibration normally has mean 1.0 and σ 0.1. Today's value is 1.05. That is…", o: ["in the normal range (0.5σ)", "an outlier beyond 3σ", "a clear failure beyond 5σ", "impossible to judge"], ex: "z = (1.05 − 1.0) ÷ 0.1 = **0.5**. A very ordinary value." },
      { q: "If you alarm at 3σ, about how often does the alarm fire on perfectly normal data?", ex: "99.7% is inside → **0.3%** is outside. At 10 samples per second that's a false alarm about every 30 seconds, which is why people add an 'N times in a row' condition." },
      { q: "Long-tailed data such as latency is better described with percentiles like p95 and p99.", ex: "With a long tail, the mean and σ don't describe the **occasional large values** well." }
    ],
    mission: "Pick one number from your robot or service (temperature, latency), compute its mean and σ, and write down where the 3σ line is."
  },
  m2l3: {
    title: "Conditional probability and Bayes",
    learn: [
      { h: "Conditional probability P(A|B)", b: "**P(A|B)** = 'the probability of A given that B happened'.\nP(rain | dark clouds) is bigger than P(rain).\nCareful: **P(A|B) ≠ P(B|A)**. 'The chance the alarm fires when there is a fault' and 'the chance there is a fault when the alarm fires' are different numbers." },
      { h: "Don't forget the base rate", b: "Overheating happens 1 time in 1,000 (0.1%). The detector catches 99% of overheats and false-alarms on 1% of normal cases.\nWhen the alarm fires, what's the chance it's a real overheat?\nOut of 100,000 cases: 100 overheats → 99 alarms. 99,900 normal → 999 false alarms.\n99 ÷ (99 + 999) ≈ **9%**. Ten out of eleven alarms are false!", code: "p_hot = 0.001            # probability of overheating (base rate)\np_alarm_hot = 0.99       # alarm fires when overheating\np_alarm_ok = 0.01        # false alarm when normal\np_alarm = p_hot * p_alarm_hot + (1 - p_hot) * p_alarm_ok\nprint(p_hot * p_alarm_hot / p_alarm)   # about 0.09" },
      { h: "Bayes: updating belief with evidence", b: "**Prior** → evidence → **posterior**.\nP(A|B) = P(B|A) × P(A) ÷ P(B).\nWhen more evidence arrives, the posterior you just got becomes the new prior.\nRobot localization, Kalman filters and spam filters are all this 'update what you believe' loop.", tip: "A detector for rare events can be 99% accurate and still produce mostly false alarms. That's why people add conditions like **twice in a row** or **confirm with another sensor**." }
    ],
    quiz: [
      { q: "P(alarm | fault) and P(fault | alarm) are…", o: ["possibly different values", "the same value written two ways", "always adding up to 1", "both equal to the base rate"], ex: "**Swapping** condition and outcome gives a different question." },
      { q: "1% of people have a disease. A test flags 90% of patients as positive, and also 9% of healthy people. Given a positive result, the chance of really being a patient is closest to…", o: ["about 9%", "about 90%", "about 50%", "about 1%"], ex: "Of 1,000 people: 10 patients → 9 positive. 990 healthy → about 89 positive. 9 ÷ (9 + 89) ≈ **9%**." },
      { q: "What is the main reason the probability above comes out so low?", o: ["The disease is rare, so false positives outnumber true ones", "The test's sensitivity is only 90 percent", "The test was run once, so it was just bad luck", "The cut-off for a positive result is too strict"], ex: "With a low **base rate**, false alarms outnumber real ones." },
      { q: "Put the Bayesian update in order.", lines: ["Set a prior probability", "Get new evidence (a measurement)", "Update the probability with the evidence (posterior)", "Use the posterior as the next prior"], ex: "**Belief → evidence → updated belief**, over and over." },
      { q: "What's a good way to reduce false alarms for a rare fault?", o: ["Confirm with another sensor or require it several times in a row", "Send a person to check in person every time it goes off", "Lower the threshold so faults are reported even earlier", "Replace the sensor with a more expensive, precise one"], ex: "One more piece of **independent evidence** raises the posterior a lot." }
    ],
    mission: "Pick one robot alarm and count what share of last month's alarms were real. The rarer the event, the lower it comes out."
  },
  m2l4: {
    title: "Sensor fusion and the Kalman idea",
    learn: [
      { h: "Mixing two measurements: weight by trust", b: "Two sensors measured the same distance: A = 10.0 m (σ = 1.0), B = 12.0 m (σ = 0.5).\nBetter than a plain average (11.0): give **more weight to the more accurate one**. The weight is 1 ÷ σ².\nA : B = 1 : 4 → (10×1 + 12×4) ÷ 5 = **11.6 m**.\nThe fused value is **more certain** than either sensor alone." },
      { h: "Kalman filter = predict, correct, repeat", b: "1) **Predict**: use a model to guess the next state ('1 m/s for 0.1 s → 0.1 m forward'). Uncertainty **grows**.\n2) **Update**: mix the sensor measurement with the prediction according to trust. Uncertainty **shrinks**.\nA Kalman filter repeats this at every step." },
      { h: "Kalman gain K: who do you trust more?", b: "New estimate = prediction + **K** × (measurement − prediction).\nK = prediction variance ÷ (prediction variance + measurement variance). It lies between 0 and 1.\nA noisy sensor (large R) makes K small, so you trust the **prediction**. An inaccurate model (large Q) makes K large, so you trust the **sensor**.", code: "pred, var_pred = 5.0, 4.0     # prediction and its variance\nmeas, var_meas = 6.0, 1.0     # measurement and its variance\nK = var_pred / (var_pred + var_meas)\nest = pred + K * (meas - pred)\nprint(K, est)   # 0.8 5.8", tip: "'The filter follows too slowly' → measurement noise R is set too large (or Q too small). 'It jitters too much' → R is too small." }
    ],
    quiz: [
      { q: "When fusing sensor A (σ = 1) and sensor B (σ = 0.5), which is right?", o: ["Give B more weight", "Give A more weight", "Always average them equally", "Pick the larger value"], ex: "Smaller σ means more accurate. The weight is **1 ÷ σ²**." },
      { q: "Prediction variance is 1 and measurement variance is 1. What is the Kalman gain K?", ex: "1 ÷ (1 + 1) = **0.5**. Both are trusted equally." },
      { q: "After a Kalman filter's predict step, the uncertainty…", o: ["grows", "shrinks", "becomes 0", "stays the same"], ex: "You guessed without measuring, so you're **less sure**. The update step shrinks it again." },
      { q: "The filter output follows the real motion too slowly. Which setting do you suspect first?", o: ["Measurement noise R is set too large", "Measurement noise R is set too small", "The sensor rate is too fast", "The initial value is 0"], ex: "A large R makes K small, so the filter **barely trusts the sensor** → slow response." },
      { q: "A well-fused estimate is less uncertain than using one sensor alone.", ex: "Adding information reduces variance: 1 ÷ (1/σ₁² + 1/σ₂²)." }
    ],
    mission: "In the Python playground, change var_meas in the Kalman gain code to 0.1, 1 and 10 and watch how K and est change."
  }
});
