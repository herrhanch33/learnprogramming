// Job prep 2 · English
LP.en({
  j2: { title: "Measuring Field Networks", why: "Turn 'it's slow' into numbers, and measure to find which segment is the limit" },
  j2l1: {
    title: "Throughput, latency, jitter, loss",
    learn: [
      { h: "'Slow' is four numbers", b: "• **Throughput** (Mbps): how much you send per second\n• **Latency** (ms): how long one packet takes to get there\n• **Jitter** (ms): how much the latency **varies**\n• **Loss** (%): the share of packets that never arrive\nThe time `ping` shows is the **round-trip time** (RTT), there and back." },
      { h: "Bits and bytes: divide by 8", b: "Link speed is in **Mbps** (mega**bits**), file size in **MB** (mega**bytes**).\n1 byte = 8 bits, so **Mbps ÷ 8 = MB/s**.\nA 100 Mbps link sends 12.5 MB per second.", code: "mbps = 100\nprint(mbps / 8, \"MB/s\")                 # 12.5\nsize_mb = 4000                          # a 4 GB log\nprint(size_mb * 8 / mbps, \"seconds\")    # 320.0" },
      { h: "Different jobs care about different numbers", b: "• File and log transfer → **throughput**\n• Remote control → **latency**\n• Live video and voice → **jitter and loss**\nAnd there's a direction. A robot **sending** video to a server uses the **uplink** (upload). On LTE the uplink is usually much smaller than the downlink.", tip: "'The speed test app said 100 Mbps' is usually the **download** number. For a robot, upload is often what matters." }
    ],
    quiz: [
      { q: "How many MB/s is 80 Mbps?", ex: "80 ÷ 8 = **10** MB/s." },
      { q: "Which number matters most when you drive a robot remotely?", o: ["Latency", "Throughput", "File size", "The length of the IP address"], ex: "Control data is small. What matters is **how late the command arrives**." },
      { q: "What is the time that `ping` shows?", o: ["The round trip, there and back", "The one-way time only", "The amount of data sent per second", "The number of lost packets"], ex: "**RTT** (round-trip time). One-way latency is roughly half of it." },
      { q: "When a robot sends video to a server, download speed is what matters.", ex: "The robot is **sending**, so **upload** (uplink) speed matters." },
      { q: "What is jitter?", o: ["How much the latency varies", "The amount of data sent per second", "The share of lost packets", "The maximum speed of the link"], ex: "Even with low average latency, high jitter makes video and voice **stutter**." }
    ],
    mission: "Measure the upload and download speed of your work or home connection separately, and calculate how long a 4 GB upload would take."
  },
  j2l2: {
    title: "Reading ping and iperf3",
    learn: [
      { h: "ping: loss and latency in one go", b: "`ping -c 20 address` sends 20 packets and prints a summary.\nLook at three things: **packet loss**, **avg** (average latency), and **max and mdev** (how much it varies).\nIf max is far above avg, it spikes now and then." },
      { h: "iperf3: measuring throughput", b: "Run `iperf3 -s` (server) on one side and `iperf3 -c server-address` (client) on the other.\nBy default **the client sends to the server**. `-R` reverses it.\nIn the result, **Bitrate** is the throughput and **Retr** is how many times TCP **had to resend**. A high Retr signals loss or congestion.", code: "iperf3 -s                      # on the server side\niperf3 -c 10.0.0.5 -t 30       # client → server, 30 seconds\niperf3 -c 10.0.0.5 -t 30 -R    # server → client" },
      { h: "A UDP test: seeing loss and jitter directly", b: "A TCP test resends what was lost, so loss only shows up as **lower speed**.\n`-u -b 20M` pushes 20 Mbps over UDP and reports **Jitter** and **Lost/Total** (the loss rate).\n'Can this link carry 10 Mbps of video?' is a question for a UDP test.", tip: "One measurement is **one sample**. Measure several times at different times of day, and write down both the average and the worst value." }
    ],
    quiz: [
      { q: "What is the default direction of `iperf3 -c server`?", o: ["The client sends to the server", "The server sends to the client", "Both send at once", "There is no direction"], ex: "The default is **client → server**. Run on the robot, it measures the robot's **upload**." },
      { q: "How do you measure the other direction (server → client)?", ex: "`-R` = reverse. `-u` is UDP, `-s` is server mode." },
      { q: "`rtt min/avg/max/mdev = 12/15/250/40 ms`. What should you notice?", o: ["max and mdev are large, so latency spikes a lot", "avg is 15 ms, so nothing is wrong", "min is 12 ms, so the link is too slow", "mdev is 40, so loss is 40%"], ex: "The average looks fine, but it spikes to **250 ms now and then**. For live video or remote control, that's the problem." },
      { q: "In an iperf3 TCP test, a high Retr value signals loss or congestion.", ex: "Retr = retransmits: how many times TCP **had to send again**." },
      { q: "How do you see the loss rate and jitter directly as numbers?", o: ["An iperf3 UDP test (-u)", "An iperf3 TCP test (-R)", "ping 100 times (-c 100)", "A traceroute of the path"], ex: "UDP doesn't resend, so **whatever was lost shows as lost**." }
    ],
    mission: "Run iperf3 in both directions between two PCs at home (or a PC and your home server) and write down Bitrate and Retr."
  },
  j2l3: {
    title: "Finding the bottleneck",
    learn: [
      { h: "The slowest segment is the speed of the whole path", b: "From robot to server is a **chain**: robot → modem → cell tower → carrier network → server.\nEnd-to-end speed is set by **the slowest segment**.\nMaking the other segments faster changes nothing while that one stays the same." },
      { h: "Measure segment by segment", b: "One end-to-end test only tells you 'it's slow'. Measuring **each segment** tells you where.\n1) Robot ↔ modem (the wired part)\n2) Modem ↔ a nearby server\n3) End to end\nChange **one thing at a time** (plan, antenna, position), and measure before and after the same way.", tip: "'A bigger plan will make it faster' is **a hypothesis until you measure**. If the limit was the shared cell tower and not the plan, you just pay more." },
      { h: "Two LTE signal numbers", b: "• **RSRP** (dBm): signal strength. It's negative, and **closer to 0 is stronger**. Roughly, -80 is good and below -110 is weak.\n• **SINR** (dB): how far the signal stands above interference and noise. Roughly, 20 or more is excellent and below 0 is poor.\nA strong signal (good RSRP) is still slow when interference is high (bad SINR). And a cell tower is **shared**, so it changes with the time of day." }
    ],
    quiz: [
      { q: "Robot→modem 900 Mbps, modem→cell tower 20 Mbps, cell tower→server 500 Mbps. About what is the maximum end-to-end speed?", ex: "**The slowest segment** sets the whole path." },
      { q: "What's the best way to find which segment is slow?", o: ["Split the path and measure each part", "Only measure end to end, many times", "Replace the most expensive device first", "Decide from experience without measuring"], ex: "Measuring in parts shows **where**. It's the same idea as bisecting a bug." },
      { q: "RSRP is good at -75 dBm, but the speed is slow. What do you suspect first?", o: ["Interference or congestion (SINR, cell load)", "The signal is too weak (low RSRP)", "The modem firmware is old", "The data plan's speed cap kicked in"], ex: "Signal **strength** is fine. Look at signal **quality** (SINR) and the other users sharing the cell." },
      { q: "An RSRP of -115 dBm is a stronger signal than -80 dBm.", ex: "They're negative, so **-80, closer to 0, is stronger**. -115 is a very weak signal." },
      { q: "In the same spot it's slow by day and fast before dawn. The most likely reason?", o: ["The cell tower is shared with other users", "Radio waves travel faster before dawn", "The robot's CPU slows down by day", "The MTU gets bigger at night"], ex: "Cell capacity is **shared**. That's why you measure several times at different hours." }
    ],
    mission: "Find RSRP and SINR on your modem or phone, write them down, and see how they change when you move."
  },
  j2l4: {
    title: "Video over a weak link",
    learn: [
      { h: "Keep the bitrate under the uplink, with room to spare", b: "If the video **bitrate** (data produced per second) is larger than the uplink, the data that can't leave **queues up**. Delay keeps growing, then it breaks up.\nThe uplink keeps fluctuating, so a common rule of thumb is to stay **within 70%** of what you measured." },
      { h: "TCP and UDP: everything, late, or only what's current", b: "• **TCP**: resends what was lost. The picture stays clean but **delay builds up**.\n• **UDP** (RTP, WebRTC): doesn't resend. It may glitch briefly, but it shows **the current scene**.\nIf it must be watched live, use the UDP family. For recordings to analyze later, TCP or file transfer fits.\n**RTSP** is the control protocol for play and pause; the video itself usually travels as RTP." },
      { h: "MTU: when small things work and only big ones fail", b: "**MTU** is the largest packet that can be sent in one piece. On Ethernet it's **1500 bytes**.\nGoing through a VPN or tunnel adds headers, so the usable size shrinks.\nWhen oversized packets are dropped on the way, the symptom is that `ping` and `ssh` work but **large transfers stall**.", code: "ping -M do -s 1472 10.0.0.5    # 1472 + 28 bytes of headers = 1500. Send without fragmenting", tip: "When the symptom is 'small works, big doesn't', think MTU. It's a field problem that comes up often in interviews." }
    ],
    quiz: [
      { q: "The uplink is 5 Mbps and you send 6 Mbps of video. What happens?", o: ["Delay keeps growing, then it breaks up", "The picture quality improves automatically", "Nothing happens", "Downloads get faster"], ex: "When more is produced than can leave, **the queue keeps growing**." },
      { q: "Why use the UDP family for live video?", o: ["It doesn't wait for lost packets, so delay doesn't pile up", "It resends lost packets automatically", "It compresses better than TCP, so it always looks better", "It skips the firewall, so it's easier to connect"], ex: "It's for when seeing it **now** matters more than a brief glitch." },
      { q: "What is the default Ethernet MTU in bytes?", ex: "**1500** bytes. Through a tunnel it gets smaller." },
      { q: "`ping` and `ssh` work, but large file transfers stall. What do you suspect?", o: ["MTU", "The password", "The screen brightness", "The keyboard layout"], ex: "Small packets pass and **only large ones are dropped**: the classic MTU symptom." },
      { q: "Sending video over TCP, loss shows up as growing delay instead of a broken picture.", ex: "TCP fills the gaps by **sending again**. That time is how late you get." }
    ],
    mission: "Write the bitrate of a video stream you send next to the upload speed of its link, and check it's within 70%."
  }
});
