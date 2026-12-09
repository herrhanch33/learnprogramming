// Job prep 8 · English
LP.en({
  j8: { title: "Electrical, Safety, CAN & PLC Basics", why: "Field-role ads mention each of these in one line. You don't need to be an expert. Knowing the words and making the first check is enough" },
  j8l1: {
    title: "Voltage, current, resistance and the multimeter",
    learn: [
      { h: "Three quantities and Ohm's law", b: "• **Voltage** V (volts): the push\n• **Current** I (amperes): how much flows\n• **Resistance** R (ohms, Ω): how much it's held back\n**Ohm's law**: `V = I × R`. So `I = V / R`.\n**Power**: `P = V × I` (watts).\nControl power on industrial sites is mostly **24 V DC**.", code: "V = 24.0      # volts\nR = 120.0     # ohms\nI = V / R\nP = V * I\nprint(I, \"A\")\nprint(round(P, 2), \"W\")" },
      { h: "Three things a multimeter measures", b: "• **Voltage**: touch **the two points** you want to compare (in parallel), with the power **on**. DC is `V⎓`, AC is `V~`\n• **Resistance and continuity**: with the power **off**. In continuity mode it beeps when the wire is connected through\n• **Current**: break the circuit and put the meter **in between** (in series). You have to move the probe to the current socket, and a mistake blows the fuse. On site people prefer a **clamp meter**, which doesn't need the wire cut", tip: "**Say the value you expect before you measure.** 'There should be 24 V here.' You only learn something when the reading differs from what you expected." },
      { h: "The first question: is there power?", b: "When a device won't turn on, look at **power** before software.\n• 0 V where there should be 24 V → fuse, breaker, loose connector, broken wire\n• 21 V where there should be 24 V → **voltage drop**. The cable is long or thin, or the supply is too small\n• The board restarts only when a motor starts → the voltage dips for a moment (brownout). In the logs it looks like a 'reboot for no reason'" }
    ],
    quiz: [
      { q: "A 12 Ω resistor is connected to a 24 V supply. What's the current?", ex: "`I = V / R = 24 / 12 = 2 A`." },
      { q: "How do you measure voltage?", o: ["Touch the probes to the two points, power on", "Break the circuit and put the meter in between", "Touch the two points with the power off", "Clamp around one wire, power on"], ex: "Voltage is **the difference between two points**, so you touch two points (in parallel). Breaking the circuit is for current." },
      { q: "Resistance and continuity are measured on a circuit with the power on.", ex: "Measure with the **power off**. With power on the reading is wrong and the meter can be damaged." },
      { q: "A 24 V device shows 21 V at the end of its cable, and the board restarts when the motor runs. What's the most likely cause?", o: ["Voltage drop: the cable is long or thin, or the supply is too small", "A firmware bug reboots the board on motor commands", "Radio noise from the motor drops the network", "24 V is too high and the board's protection cuts out"], ex: "When a large current flows, voltage is lost in the cable and the supply. Check whether **the reboot times match the motor start times**." },
      { q: "A device draws 0.5 A at 24 V. What's its power in W? (number only)", ex: "`P = V × I = 24 × 0.5 = 12 W`." }
    ],
    mission: "Find the voltage and current on the rating label of one device at home or at work and calculate its power."
  },
  j8l2: {
    title: "Safety: emergency stop and lockout",
    learn: [
      { h: "An emergency stop that stops even when a wire breaks", b: "The **emergency stop** (E-stop, in German Not-Aus) is the red mushroom button on a yellow background.\nIts contacts are **normally closed** (NC). Pressing opens them and the machine stops. So **a broken or unplugged wire also leads to a stop** (fail-safe).\nIt usually has **two channels** for redundancy, watched by a safety relay.\nWhen you twist the button to release it, the machine **must not start again by itself**. A separate reset is needed." },
      { h: "Lockout and tagout (LOTO)", b: "Before working inside a machine, cut the energy and **lock it**. Lockout/Tagout.\n1) Tell the people around and **stop** the machine\n2) **Isolate the energy source** (main switch)\n3) Put on **your own lock and name tag**. You keep the key\n4) **Release stored energy**: capacitors, compressed air, springs, a raised axis\n5) **Verify by measuring that there's no voltage**\nDon't trust that the switch is off. **Measure and confirm.**", tip: "Germany has 'five safety rules' (fünf Sicherheitsregeln) for electrical work: disconnect, secure against switching on again, verify there's no voltage, earth and short-circuit, cover nearby live parts." },
      { h: "Things you don't do", b: "• You **don't bypass** safety devices. No jumper wire on a door switch, no covering a sensor\n• **Electrical work that needs a qualification** is done by a qualified person. If you aren't sure, stop and ask\n• 24 V has a low shock risk, but **a short circuit drives a large current**. Batteries even more so\n• The more hurried you are, the more you follow the order. 'It'll only take a second' is how accidents start" }
    ],
    quiz: [
      { q: "Why does an emergency stop circuit use normally closed (NC) contacts?", o: ["So a broken or unplugged wire also leads to a stop", "So current always flows and the contacts don't corrode", "So pressing it can break a larger current", "So it switches back on by itself at reset"], ex: "**Fail to the safe side** (fail-safe). With normally open contacts, a broken wire would mean the button does nothing." },
      { q: "What's the order of a lockout (LOTO)?", lines: ["Tell people and stop the machine", "Isolate the energy source", "Put on your own lock and tag", "Release stored energy", "Verify by measuring that there's no voltage"], ex: "**Stop → isolate → lock → release → verify.** Never skip the final check." },
      { q: "When the emergency stop button is released, the machine should start moving again right away.", ex: "Releasing alone **must not start it**. A person has to reset it separately." },
      { q: "A safety sensor keeps tripping and slows the work down. What's the right thing to do?", o: ["Don't bypass it; find why it trips and tell the person responsible", "Bridge it with a jumper wire just until the job is done", "Turn the sensor's sensitivity down so it trips less", "Press reset every time it trips and keep working"], ex: "Frequent tripping is a **fault signal** too. You don't bypass, for any reason." },
      { q: "After switching off the breaker, what must you do before starting work?", o: ["Verify with a meter that there's no voltage", "Check that the breaker's lamp is off", "Ask a colleague whether they saw the breaker", "Check that the machine's screen went dark"], ex: "It could be the wrong breaker, or there could be stored energy. **Measure and confirm.**" }
    ],
    mission: "On one machine where you work, find the emergency stop button and check how the machine is started again after releasing it."
  },
  j8l3: {
    title: "The CAN bus",
    learn: [
      { h: "Two wires and termination", b: "With CAN, motor drivers, batteries and sensors all hang on **the same two wires** (CAN_H, CAN_L) and talk there.\nThe signal is the **voltage difference** between the two wires, which makes it robust against noise.\nThere must be a **120 Ω** terminating resistor at **each end** of the bus.\nTo check: with the **power off**, measure the resistance between CAN_H and CAN_L.\n• about **60 Ω** → fine (two 120 Ω side by side)\n• 120 Ω → one is missing · 40 Ω → there are three" },
      { h: "IDs, priority and speed", b: "A message (frame) is **an ID + data**. In classic CAN the data is at most **8 bytes** (CAN FD: 64 bytes).\nThe ID isn't the address of a receiver. It's **the kind of message**. Everyone listens and picks the IDs it needs.\nWhen two devices send at the same moment, **the lower ID wins**. Urgent messages get low IDs.\nEvery device must use **the same speed (bitrate)**, for example 250k, 500k or 1M. If just one differs, error frames flood the bus." },
      { h: "Looking at it from Linux", b: "Linux treats CAN like a network device (SocketCAN).\n`candump` shows every frame on the bus and `cansend` sends one.\nWhen errors pile up, a device takes itself off the bus (**bus-off**).\nThe order when it doesn't work: **wires and termination (60 Ω) → speed → IDs**. From the bottom up.", tip: "If you see no frames at all, take out the multimeter before you suspect software. Most CAN problems are wires, connectors and termination." }
    ],
    quiz: [
      { q: "With the power off, about how many ohms do you measure between CAN_H and CAN_L when all is well?", ex: "The two 120 Ω resistors at the ends are side by side, so **60 Ω**. 120 Ω means one end is missing." },
      { q: "What happens when two devices send a message at the same moment?", o: ["The message with the lower ID goes first", "The message with the higher ID goes first", "Both are lost", "The device that was powered on first wins"], ex: "**Lower ID = higher priority.** The loser sends again a moment later." },
      { q: "If just one device on the bus has a different speed (bitrate), communication still works fine.", ex: "That device sees other frames as errors and disturbs the bus. **All must use the same speed.**" },
      { q: "How do you see every frame on the bus on screen?", ex: "`candump` is for watching, `cansend` for sending." },
      { q: "You measure 120 Ω between CAN_H and CAN_L. What does that mean?", o: ["There's a terminating resistor at one end only", "Both ends are terminated (normal)", "There are three terminating resistors", "CAN_H and CAN_L are shorted"], ex: "Normal is 60 Ω. 120 Ω means **one termination is missing or the wire to it is broken**." }
    ],
    mission: "Explain out loud: 'three things to check, in order, when no frames at all appear on a CAN bus.'"
  },
  j8l4: {
    title: "The PLC and its scan cycle",
    learn: [
      { h: "A PLC repeats the same thing forever", b: "A **PLC** (in German SPS) is a rugged computer that controls factory machines.\nIts program doesn't run once from top to bottom. It repeats a **scan cycle** without end.\n1) **Read the inputs** (sensors, buttons)\n2) **Run the program**\n3) **Write the outputs** (motors, valves)\nOne round usually takes a few ms. **A signal shorter than the cycle can be missed.**" },
      { h: "Inputs, outputs and languages", b: "• **Digital**: on/off. Usually on when 24 V arrives\n• **Analog**: a continuous value. `4–20 mA` or `0–10 V`. With 4–20 mA, **0 mA means 'the wire is broken'**, so a fault is visible\nThe languages are standardised (IEC 61131-3): Ladder diagrams, the text language **Structured Text**, and function block diagrams (FBD).\nIf you can read Python, you can read Structured Text." },
      { h: "The names, and the first check", b: "• **TwinCAT**: Beckhoff's PC-based PLC software. Its fieldbus is **EtherCAT**\n• **TIA Portal**: the Siemens tool. Its fieldbus is PROFINET\n• When a program on a PC or robot talks to a PLC: OPC UA, Modbus TCP, and (for Beckhoff) ADS\nWhen something doesn't work, start in the PLC's **online view** and see whether that input bit changes. If it doesn't, go down to the sensor's LED → the wiring.\n**Safety functions** such as the emergency stop are normally handled by a **safety relay or safety PLC**, not by an IF statement in the program.", tip: "If you haven't used a PLC, in an interview: 'I haven't programmed one, but I understand the scan cycle and I/O, and I know how to follow a signal in the online view.' That's honest, and it's enough." }
    ],
    quiz: [
      { q: "What's the order of the scan cycle?", lines: ["Read the inputs", "Run the program", "Write the outputs"], ex: "**Inputs → program → outputs**, and then from the start again." },
      { q: "A 4–20 mA sensor reads 0 mA. What does that mean?", o: ["The wire is broken or the sensor has failed", "The reading is at the bottom of the range", "The reading is at the top of the range", "The sensor has entered calibration mode"], ex: "The smallest normal value is 4 mA. **0 mA means there's no signal at all.**" },
      { q: "A short 2 ms signal arrives at a PLC whose cycle time is 10 ms. What happens?", o: ["It can be missed", "It's always caught exactly", "The PLC stops", "The output is written twice"], ex: "Inputs are read **once** per cycle. A signal that comes and goes in between isn't seen." },
      { q: "What is TwinCAT?", o: ["Beckhoff's PC-based PLC software", "Siemens' PLC programming tool", "A tool for analysing the CAN bus", "An industrial Linux distribution"], ex: "It's software that turns a PC into a PLC. It uses EtherCAT as its fieldbus." },
      { q: "For a safety function such as the emergency stop, an IF statement in the normal PLC program is enough.", ex: "Safety functions belong to a **safety relay or safety PLC**. A normal program can hang or have bugs." }
    ],
    mission: "Explain the six lines of Structured Text above, one line at a time. What happens when StartButton is pressed while Fault is on?"
  }
});
