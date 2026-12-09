// World 16 · English
LP.en({
  u16: { title: "Sensors & Field Debugging", why: "Understand thermal cameras, cameras and motors from first principles, and find the real cause of field failures" },
  u16l1: {
    title: "How thermal cameras work",
    learn: [
      { h: "Thermal = a camera for invisible light (LWIR)", b: "Warm objects emit **long-wave infrared (LWIR, roughly 8–14 μm)**. A thermal sensor (a microbolometer) turns that into a value per pixel.\n**Radiometric** cameras can convert pixel values to **temperature (°C)**; non-radiometric ones only tell you brighter or darker." },
      { h: "Emissivity: the shiny-metal trap", b: "**Emissivity** (0–1) is how well a surface emits heat. Skin and paint are around 0.95; shiny metal is around 0.1–0.3.\nLow emissivity reads **colder** than reality, and hot things nearby can show up as **reflections**.", tip: "A common trick for measuring metal pipes: stick high-emissivity tape on them and measure the tape." },
      { h: "Resolution and the shutter (FFC)", b: "A 160×120 sensor captures a small distant hotspot in less than one pixel, so it gets **averaged away**. At 640×480 you see the same spot with 16× more pixels.\nThermal cameras close a shutter now and then to recalibrate (**FFC/NUC**). The image freezes briefly. That's normal, not a fault." }
    ],
    quiz: [
      { q: "Which thermal camera can convert pixel values to temperature (°C)?", o: ["Radiometric", "Non-radiometric", "Near-infrared (NIR) camera", "Depth (ToF) camera"], ex: "You need **radiometric** to log temperatures as numbers and set alarm thresholds." },
      { q: "Shiny metal has high emissivity, so thermal cameras read its temperature accurately.", ex: "Shiny metal has **low** emissivity: it reads colder than reality and reflects its surroundings." },
      { q: "Every few minutes the thermal image freezes for about 0.5 s with a 'click'. Most likely explanation?", o: ["Normal shutter calibration (FFC)", "A loose USB cable contact", "The sensor overheating and pausing", "Frames lost to a ROS QoS mismatch"], ex: "That's **FFC (Flat Field Correction)**. Do check that your processing code handles frames during the freeze." },
      { q: "Going from 160×120 to 640×480 multiplies the pixel count by…", o: ["16", "4", "2", "1"], ex: "4× wider × 4× taller = **16×**." },
      { q: "A thermal camera senses ___ (roughly 8–14 μm).", o: ["long-wave infrared (LWIR)", "ultraviolet", "visible light", "X-rays"], ex: "Body heat and machine heat come out mainly as **LWIR**." }
    ],
    mission: "Find your work thermal camera's emissivity setting and FFC interval, and write down how metal equipment is measured today."
  },
  u16l2: {
    title: "Camera calibration",
    learn: [
      { h: "Intrinsics = the lens's personality", b: "**Focal length (fx, fy)**, **principal point (cx, cy)** and **distortion coefficients** (how much the lens bends the image) are a camera's intrinsic parameters.\nYou need them to turn pixel coordinates into real directions." },
      { h: "How to calibrate", b: "Take 20–40 shots of a checkerboard at different angles, distances and positions, then compute with OpenCV `calibrateCamera` or ROS `camera_calibration`.\nThe smaller the **reprojection error** (usually under 0.5 px), the better.\nThermal cameras usually can't see a printed checkerboard, so use a **heated or cooled** board (or one with materials that differ thermally)." },
      { h: "Extrinsics = where the camera is mounted", b: "The camera's position and orientation relative to the robot body are its **extrinsic parameters**. That's exactly tf's `base_link → camera_link`.\nTo overlay RGB and thermal images you need the extrinsics between the two cameras.", tip: "Remounting a camera or a knock can change the extrinsics. Put it on your post-maintenance checklist." }
    ],
    quiz: [
      { q: "Which of these is NOT an intrinsic camera parameter?", o: ["Camera position on the robot body", "Focal length fx, fy", "Principal point cx, cy", "Lens distortion coefficients"], ex: "Position relative to the body is an **extrinsic** parameter." },
      { q: "A larger reprojection error means a better calibration.", ex: "**Smaller** is better: usually under 1 px, 0.3–0.5 when good." },
      { q: "Why doesn't a plain paper checkerboard work well for thermal calibration?", o: ["The squares are the same temperature, so they're invisible", "Thermal resolution is too low to see the squares", "Thermal lenses have no distortion", "The paper bends when it warms up"], ex: "Thermal sees **temperature (radiation)** differences. You need a heated board or contrasting materials." },
      { q: "Order the calibration steps", lines: ["Shoot 20–40 checkerboard images at varied positions and angles", "Compute K and distortion with a calibration tool", "Check the reprojection error", "Save the result and eyeball an undistorted image"], ex: "Shoot → compute → check the number → check with your eyes." },
      { q: "To overlay RGB and thermal images you need the ___ parameters between the two cameras.", o: ["extrinsic", "QoS", "training", "uncalibrated"], ex: "Relative position and orientation of two cameras = **extrinsic** parameters." }
    ],
    mission: "Open the calibration file (yaml) of one work camera, find fx, fy, cx, cy, and check whether cx, cy sit near the image center."
  },
  u16l3: {
    title: "Motors and reading current",
    learn: [
      { h: "Current ≈ force", b: "A DC motor's **torque is roughly proportional to current**.\nIf it draws 3 A on flat ground, current rises on slopes or when something drags. So the current log is a window into **how hard the machine is working**." },
      { h: "Stalls and overcurrent protection", b: "When a wheel is blocked, the motor pushes as hard as it can and draws **stall current**. Left that way, the motor and driver heat up.\nSo drivers have **overcurrent protection**: past a set current they stop or lock. If a robot stopped 'for no reason', look at the current just before." },
      { h: "Narrowing the cause with remote tests", b: "When you can't get to the site, run remote drive tests **changing one condition at a time**: forward/reverse, speed, one wheel at a time.\nIf current spikes and locks in only one direction, suspect that direction's mechanics (gears, brake, debris) or its control settings." }
    ],
    quiz: [
      { q: "A robot that used to draw 3 A on a route now draws 6 A on the same route. Most likely?", o: ["More mechanical resistance (debris, bearing, brake)", "Battery voltage went up (it was just charged)", "The motor driver firmware was updated", "The speed command was doubled by mistake"], ex: "Current ≈ torque. Something now **takes more force**." },
      { q: "When a motor is blocked and can't turn, its current drops to nearly zero.", ex: "The opposite: it draws **maximum (stall) current**. That's what makes it dangerous." },
      { q: "In these remote test results, which fact narrows the cause most?", o: ["It locks only in reverse, at any speed", "Forward current is a normal 4 A or so", "Every test ran at 0.3 m/s", "The same test was repeated four times"], ex: "A problem **only in reverse** → check that direction's mechanics or settings first." },
      { q: "A driver stopping the motor past a set current is ___ protection.", o: ["overcurrent", "undervoltage", "emissivity", "QoS"], ex: "**Overcurrent protection**. The current log just before the stop is your clue." },
      { q: "The most important rule when designing remote drive tests?", o: ["Change one condition at a time", "Change everything at once", "Don't record results", "Try only once"], ex: "Changing one thing at a time is how you tell **what the cause is**." }
    ],
    mission: "Find a robot's drive current log and make a small table comparing current on flat ground, on a slope and at rest."
  },
  u16l4: {
    title: "Root cause analysis",
    learn: [
      { h: "Symptom ≠ cause", b: "'The node died' is a **symptom**. Restarting only erases the symptom.\nTo find the cause, ask 'why?' several times (**5 Whys**):\nnode died → out of memory → image queue kept growing → processing slower than input → resolution was raised but the processing code wasn't changed" },
      { h: "Hypothesis → test → record", b: "1) What, when, where, how often (facts only)\n2) Form **several** hypotheses; check the cheapest first\n3) Change **one thing** at a time and reproduce\n4) After the fix, **run it long** (soak test) to be sure it's gone\n5) Write down what you changed and why", tip: "Turn 'sometimes' into a number: '3 times in 72 hours'. Zero in the same time after the fix gives you evidence." },
      { h: "Build a timeline", b: "Put several logs (service, kernel, network, current) on **one time axis** and the order of cause and effect appears.\nIf device clocks differ, the order can look backwards, so check **NTP time sync** first." }
    ],
    quiz: [
      { q: "A camera node died twice a day, so you added Restart=always. That is…", o: ["Symptom relief (the cause remains)", "A root-cause fix (won't crash again)", "Recording the cause (keeps a log)", "Preventive maintenance (parts swap)"], ex: "Restarting is a **safety net**. You still need to find why it dies." },
      { q: "Order the root cause analysis steps", lines: ["Gather facts (when, where, how often)", "Form several hypotheses", "Change one thing at a time and reproduce", "Run long after the fix to confirm", "Record the cause and the fix"], ex: "Facts → hypotheses → test one at a time → long confirmation → write it down." },
      { q: "When combining logs from several devices, check that their clocks agree first.", ex: "With skewed clocks, effects can appear **before** their causes. Check NTP." },
      { q: "The best evidence that a 'sometimes' problem is fixed?", o: ["Zero occurrences over longer than the old interval", "It was fine on one run right after", "The code review passed and it was merged", "The same fix went onto other robots too"], ex: "'3 in 72 hours' → after the fix, '0 in 72+ hours'. Show it **with numbers**." },
      { q: "With several hypotheses, which do you check first?", o: ["The cheapest to check", "The hardest", "Any of them", "None; fix everything at once"], ex: "Cheap, quick checks **rule things out fast**." }
    ],
    mission: "Pick a recent field problem, write out its 5 Whys, and judge whether your last 'why' is a real cause or still a symptom."
  }
});
