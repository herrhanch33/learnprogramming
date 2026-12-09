// World 12 · English
LP.en({
  u12: { title: "Linux & Networking for Robots", why: "Understand the systemd, logs and networks you touch every day in the field, by principle instead of by feel" },
  u12l1: {
    title: "systemd services",
    learn: [
      { h: "A service = a program that starts by itself at boot", b: "When a robot powers on, camera capture, comms and ROS nodes start **on their own**. **systemd** manages that.\nEach service is defined by one **unit file** (`.service`)." },
      { h: "Five commands you'll use all the time", b: "`systemctl status name`: current state and recent log lines\n`systemctl restart name`: restart it\n`systemctl enable name`: start automatically at boot\n`systemctl daemon-reload`: always after editing a unit file!\n`systemctl list-units --failed`: list failed services", tip: "If you edit a unit file and skip `daemon-reload`, systemd keeps running **the old version**." },
      { h: "Restart= is a safety net, not a fix", b: "`Restart=on-failure` brings a crashed service back. But if it keeps dying and coming back, the real cause is still there.\nCheck the **restart count** in `systemctl status` and the logs to find the cause. That's why 'zero restarts' in a 66-hour soak test means something." }
    ],
    quiz: [
      { q: "After editing a `.service` file, what should you run first?", ex: "systemd has to **re-read** the changed unit file. Then restart." },
      { q: "To start it automatically at every boot: `systemctl ___ capture`.", ex: "`start` runs it once now; `enable` runs it **at every boot**. `enable --now` does both." },
      { q: "With `Restart=on-failure`, you don't need to investigate a service that crashes often.", ex: "Restarting only hides the symptom. A rising restart count means you need to find **the cause**." },
      { q: "What's the last option in the command that lists only failed services? `systemctl list-units ___`", ex: "`systemctl --failed` is the short form." },
      { q: "What does `After=network-online.target` in a unit file mean?", o: ["Start after the network is up", "Start after the network is turned off", "Replace the network service", "Delete itself if there's no internet"], ex: "It sets **ordering**. Use it for programs that need the network (usually together with `Wants=`)." }
    ],
    mission: "On a work robot (or your homelab), run `systemctl list-units --type=service --state=running` and explain what 3 of them do just from their names."
  },
  u12l2: {
    title: "Reading logs with journalctl",
    learn: [
      { h: "systemd's log = the journal", b: "Everything a service prints (stdout/stderr) goes into the **journal**.\n`journalctl -u capture`: only this service\n`-f`: follow live\n`-b`: since this boot (`-b -1` is the previous boot)" },
      { h: "Narrow it down by time", b: "If you know when it broke, look just before and after. Half of reading logs is **narrowing the range**.", code: "journalctl -u capture --since \"2026-12-01 09:00\" --until \"09:30\"\njournalctl -p err -b        # errors from this boot only\njournalctl -k | grep -i usb  # USB in kernel messages" },
      { h: "How to read logs", b: "1) Find the **first** error. Later errors are usually consequences of the first one.\n2) Look at the few lines right before it: what changed?\n3) Line it up with **the same time** in other logs (kernel, network).", tip: "If a camera dropped, first check the kernel log at that moment for 'USB disconnect'." }
    ],
    quiz: [
      { q: "Which command follows the `capture` service log live?", ex: "`-u` is the unit, `-f` is follow." },
      { q: "The robot rebooted overnight. How do you see the logs from **before** the reboot?", ex: "`-b -1` is **the previous boot**. It only survives if the journal is set to persistent storage." },
      { q: "When there are many errors, it's usually fastest to fix the last one first.", ex: "Usually **the first error** is the cause and the rest are consequences." },
      { q: "Show only errors and worse from this boot: `journalctl -p ___ -b`", ex: "`-p` is priority. You get err and above (crit, alert, emerg)." },
      { q: "Order the steps to track down a camera that suddenly dropped", lines: ["Find the exact time it dropped", "Read the service log around that time", "Match the kernel log (USB, power) at the same time", "Form a hypothesis and try to reproduce it"], ex: "Time → service → kernel → hypothesis and reproduction. **Narrowing the range** is the key." }
    ],
    mission: "Run `journalctl -p err -b`, pick one error, ask an AI what it means and summarize it in one line."
  },
  u12l3: {
    title: "Processes and resources",
    learn: [
      { h: "A process = a running program", b: "Every process has a number (**PID**).\n`ps aux | grep capture`: find it\n`top` or `htop`: sorted by CPU and memory use\n`kill PID`: ask it to stop (SIGTERM); `kill -9 PID`: force it (SIGKILL)", tip: "`kill -9` gives no chance to clean up and can leave half-written files. Use it as a last resort." },
      { h: "Disk and memory", b: "When a robot acts strange, first check **whether the disk is full**. Recordings, logs and rosbags fill disks.", code: "df -h          # free disk space\ndu -sh /data/* # size per folder\nfree -h        # memory" },
      { h: "Permissions", b: "`rwxr-x---` in `ls -l` is read/write/execute for owner/group/others.\nIf you can't open a device file (`/dev/video0`, `/dev/ttyUSB0`), it's often permissions. Add the user to the `video` or `dialout` group.\nFixing everything with `sudo` is a risky habit." }
    ],
    quiz: [
      { q: "Recording suddenly stopped. What's best to check first?", o: ["Disk space with df -h", "Internet with ping 8.8.8.8", "Kernel version with uname -a", "Past commands with history"], ex: "Recordings, logs and bag files filling the disk is very common." },
      { q: "`kill -9` gives the program a chance to clean up (close files, etc.).", ex: "SIGKILL ends it **immediately**. The plain `kill` (SIGTERM) is the one that allows cleanup." },
      { q: "Opening `/dev/ttyUSB0` (a serial device) gives Permission denied. The right fix?", o: ["Add the user to the dialout group", "Run every command with sudo from now on", "chmod 777 the device file", "Move the USB to another port and reboot"], ex: "Serial devices usually belong to the `dialout` group. `sudo usermod -aG dialout user`, then log in again." },
      { q: "Human-readable disk usage per folder: `___ -sh /data/*`", ex: "**d**isk **u**sage. `df` shows free space for the whole disk." },
      { q: "In `-rwxr-x---`, what can the group do?", o: ["Read + execute", "Read + write + execute", "Nothing", "Write only"], ex: "rwx (owner) r-x (group) --- (others)." }
    ],
    mission: "On one robot, run `df -h` and `du -sh /var/log/*`. Write down the biggest folder and how fast it fills up."
  },
  u12l4: {
    title: "Networking: IP, ports, NAT, firewalls",
    learn: [
      { h: "IP is the street address, port is the room number", b: "An **IP address** finds the device; a **port** finds which program on it.\nDefaults: SSH 22, HTTP 80, HTTPS 443.\n`ip a`: show my IPs. `ss -tlnp`: show ports I'm listening on." },
      { h: "NAT = private IPs hiding behind a router", b: "Robots usually sit behind an LTE/5G router with **private IPs** (192.168.x.x, 10.x.x.x).\nYou can't reach them directly from outside, so you use **port forwarding** or a **VPN** (e.g. Tailscale, WireGuard).\nMobile carriers often add another NAT layer (CGNAT), so even port forwarding may not work." },
      { h: "When you can't connect: check in this order", b: "Work up from the bottom layer, one step at a time.", code: "ip a                    # 1. Do I have an IP?\nping 192.168.1.1        # 2. Can I reach the gateway?\nping 8.8.8.8            # 3. Can I reach the internet?\nping google.com         # 4. Does DNS work?\nnc -zv 10.0.0.5 22      # 5. Is that port open?", tip: "If an IP works but a name doesn't, it's a **DNS** problem." }
    ],
    quiz: [
      { q: "`ping 8.8.8.8` works but `ping google.com` doesn't. What do you suspect?", o: ["DNS", "The cable", "CPU", "Disk"], ex: "Traffic gets through by IP, but **turning names into IPs (DNS)** fails." },
      { q: "Show listening TCP ports and their programs: `___ -tlnp`", ex: "`ss` (formerly `netstat`). -t TCP, -l listening, -n numeric, -p process." },
      { q: "From the office, you can connect straight to a robot's private IP behind an LTE router.", ex: "Private IPs are only visible inside that network. You need a **VPN** or port forwarding." },
      { q: "'I can't SSH into the robot': check in order, from the bottom layer up", lines: ["Does the robot have an IP (ip a)", "Ping the gateway on the same network", "Ping the robot's IP", "Is port 22 open (nc -zv)"], ex: "Address → route → the other end → the port." },
      { q: "What's a typical symptom of a firewall (ufw/iptables) blocking you?", o: ["Ping works but one port times out", "Nothing pings and there's no IP", "Names don't resolve but IPs work", "It connects, but at half the speed"], ex: "The device is alive, but **just that port** is blocked." }
    ],
    mission: "Draw your site's network (robot → router → LTE → server) and label each box with its IP range and where NAT happens."
  },
  u12l5: {
    title: "Docker containers",
    learn: [
      { h: "A container = a lunchbox with everything inside", b: "To stop 'it works on my PC but not on the robot', you pack the program and its libraries into one **image**.\nA running image is a **container**. Lighter than a VM: it shares the host's kernel." },
      { h: "Dockerfile and basic commands", b: "`docker build -t capture .`: build an image\n`docker run --rm -it capture`: run it\n`docker ps`: what's running\n`docker logs -f name`: logs" },
      { h: "Three things to watch on robots", b: "1) **Devices**: pass cameras with `--device /dev/video0`.\n2) **Networking**: for ROS 2, `--network host` is usually easiest.\n3) **Data**: files inside a container vanish when it's removed. Save recordings and logs outside with `-v /data:/data`.", tip: "ARM boards like Jetson or Qualcomm need **arm64** images. An image built on a PC (amd64) won't run as-is." }
    ],
    quiz: [
      { q: "Which describes images and containers correctly?", o: ["An image is the blueprint; a container is it running", "A container is the blueprint; an image is it running", "They're two names for the same thing", "An image is a folder that groups containers"], ex: "Like a class and an object." },
      { q: "Recordings saved inside a container survive when the container is deleted.", ex: "Unless you store them outside with a volume (`-v`), **they go with it**." },
      { q: "Pass a USB camera into a container: `docker run --___ /dev/video0 capture`", ex: "`--device` passes a device file through." },
      { q: "An image built on a PC (amd64) fails on a Qualcomm board with 'exec format error'. Why?", o: ["Different CPU architecture (needs arm64)", "The board ran out of memory (OOM)", "The network dropped while pulling", "The binary has no execute permission"], ex: "Build an **arm64** image, for example with `docker buildx`." },
      { q: "Which command lists running containers?", ex: "Add `-a` to include stopped ones." }
    ],
    mission: "In your homelab, run any image (`hello-world` or `python:3.12`), mount a folder with `-v`, and check that files survive outside."
  }
});
