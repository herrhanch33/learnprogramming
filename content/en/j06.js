// Job prep 6 · English
LP.en({
  j6: { title: "Docker, SQL & Git in a Team", why: "Three tools the job ads name together. The goal isn't depth, it's being able to explain the commands you use every day" },
  j6l1: {
    title: "Docker: look, enter, recover",
    learn: [
      { h: "Look at the state first", b: "An **image** is the blueprint (files at rest). A **container** is a running thing started from that image.\nWhen something is wrong, look in this order.\n• `docker ps` containers running now · `docker ps -a` **including stopped ones**\n• `docker logs --tail 100 -f name` follow from the last 100 lines\n• `docker exec -it name bash` **go inside** a running container\n• `docker inspect name` the full configuration (ports, volumes, environment variables)" },
      { h: "Restart policy", b: "`--restart` says what to do when the container dies.\n• `no` (default): leave it\n• `on-failure`: start it again only if it died with an error\n• `unless-stopped`: always start it again until you stop it yourself (also after a reboot)\nSame idea as systemd's `Restart=`. **A safety net, not a fix.** If it keeps coming back, the STATUS column of `docker ps` shows `Restarting`. Then read the logs first." },
      { h: "Volumes and ports", b: "Files written inside a container **disappear when the container is removed**. Data that must stay goes on a **volume**.\n• `-v /host/data:/data` connects a host folder to `/data` in the container\n• `-p 8080:80` **host 8080** → **container 80**. The left side is the outside.", tip: "'Why use Docker?' in an interview: it runs in **the same environment** on any machine, and you can **roll back easily** by changing the version tag." }
    ],
    quiz: [
      { q: "How do you list all containers, including stopped ones?", ex: "`docker ps` shows only running ones. With `-a` you see **stopped ones too**, including the exit code of a dead container." },
      { q: "How do you open a shell inside a running container?", ex: "`exec` runs a command inside a container that is **already running**." },
      { q: "What does `-p 8080:80` mean?", o: ["Connect port 8080 on the host to port 80 in the container", "Connect 8080 in the container to 80 on the host", "Open every port from 80 to 8080", "Exit after 8080 seconds"], ex: "The order is **host:container**. From outside you come in on 8080." },
      { q: "Files written inside a container without a volume are still there after the container is removed (`docker rm`).", ex: "They go with it. Put data you need on a **volume**." },
      { q: "A container restarts every few seconds. What do you do first?", o: ["Read docker logs to see why it dies", "Change the restart policy to always", "Reboot the server", "Delete the image"], ex: "The restart is a symptom. The cause is in **the last lines of the log**." }
    ],
    mission: "On a machine with Docker, run `docker ps -a` and explain in words the STATUS and the port mapping of one container."
  },
  j6l2: {
    title: "Docker Compose",
    learn: [
      { h: "Several containers in one file", b: "Compose is a long `docker run` command **written down in a file**, usually `compose.yaml` (or `docker-compose.yml`).\nUnder `services` you describe one container each: image, ports, volumes, environment variables, restart policy." },
      { h: "Everyday commands", b: "• `docker compose up -d` start everything (`-d` means in the background)\n• `docker compose ps` status\n• `docker compose logs -f api` logs of one service\n• `docker compose up -d --build` rebuild the image and start\n• `docker compose down` remove the containers and the network. **Named volumes stay** (with `-v` the volumes are removed too. Careful!)" },
      { h: "The service name is the address", b: "Containers in the same Compose file find each other by **service name**. `api` reaches the database at `db:5432`, not at `localhost`.\n`depends_on` only sets the **start order**. It **doesn't wait until the database is ready** to accept requests. So the api has to retry when the connection fails.\nPasswords don't go in the yaml. Keep them in a `.env` file, and keep that file out of Git.", tip: "Inside a container, `localhost` is **that container itself**. It's the most common cause of 'my container can't connect to the database'." }
    ],
    quiz: [
      { q: "What does `-d` do in `docker compose up -d`?", o: ["Starts in the background", "Deletes", "Starts in debug mode", "Starts only the database"], ex: "`-d` = detached. It keeps running after you close the terminal." },
      { q: "A Compose file has the services `api` and `db`. Which host name does the `api` container use to reach the database?", ex: "The **service name** is the host name. `localhost` is the api container itself." },
      { q: "With only `depends_on`, Compose waits until the database is ready to accept requests before starting the api.", ex: "It sets **only the order**. To wait for readiness, use a healthcheck condition or let the api retry." },
      { q: "What does `docker compose down` do, with no options?", o: ["Removes the containers and network, keeps named volumes", "Removes containers, network and volumes too", "Only stops the containers and leaves them in place", "Removes the containers and the pulled images"], ex: "The data (volumes) stays. `down -v` **removes volumes too**, so be careful." },
      { q: "How do you keep following the logs of the api service?", ex: "The `-f` in `logs -f` means follow. New lines appear as they are written." }
    ],
    mission: "Open one Compose file (yours or a public example) and read out the ports, volumes and restart policy of each service."
  },
  j6l3: {
    title: "SQL: SELECT and WHERE",
    learn: [
      { h: "Taking rows out of a table", b: "A database is a set of **tables**. Horizontal lines are **rows**, vertical ones are **columns**.\n`SELECT` says which columns, `FROM` says which table, `WHERE` says which rows.\n`ORDER BY` sorts (`DESC` means largest first) and `LIMIT` keeps only a few lines.", code: "-- table events: id, robot, level, temp_c, ts\nSELECT robot, temp_c, ts\nFROM events\nWHERE level = 'ERROR'\nORDER BY ts DESC\nLIMIT 10;" },
      { h: "Conditions in WHERE", b: "• equal `=` · not equal `<>` · greater/less `>` `<` `>=` `<=`\n• several conditions: `AND`, `OR`\n• one of several values: `robot IN ('r1', 'r2')`\n• text pattern: `robot LIKE 'r1%'` (`%` is any number of any characters)\n• empty: `temp_c IS NULL`. **`= NULL` finds nothing**\nText values go in **single quotes**." },
      { h: "Be careful with queries that change data", b: "An `UPDATE` or `DELETE` **without WHERE changes or deletes the whole table**.\nA safe habit: run a **SELECT first** with the same WHERE and see how many rows it matches.\nWhen code builds a query, don't put values in with an f-string. Pass them through **placeholders** (`?` or `%s`). Otherwise an input value can change the query (SQL injection).", tip: "The SQL in these roles is mostly 'find yesterday's errors in a log table'. Start with four words: SELECT, WHERE, ORDER BY, LIMIT." }
    ],
    quiz: [
      { q: "Put the query in the order you write it.", ex: "**SELECT → FROM → WHERE → ORDER BY → LIMIT**. Any other order is a syntax error." },
      { q: "How do you find rows where `temp_c` is empty?", ex: "NULL means 'no value', so `=` can't compare it. Use **`IS NULL`**." },
      { q: "What does `ORDER BY ts DESC LIMIT 1` return?", o: ["The single most recent row", "The single oldest row", "Every row", "The number of rows"], ex: "`DESC` puts the largest (latest time) first. Then only the first line." },
      { q: "Running `DELETE FROM events;` with no WHERE deletes every row in the table.", ex: "That's why the habit of running a **SELECT first** with the same WHERE matters." },
      { q: "How do you find robots whose name starts with r1?", ex: "`LIKE` with `%` matches a text pattern. `=` would look for the literal text `r1%`." }
    ],
    mission: "Say it, then write it on paper: 'the 20 most recent ERRORs of robot r3 from yesterday' with SELECT, FROM, WHERE, ORDER BY, LIMIT."
  },
  j6l4: {
    title: "SQL: GROUP BY and JOIN",
    learn: [
      { h: "Group and count", b: "`COUNT(*)` is the number of rows, `AVG(col)` the average, `MAX(col)` the largest value.\n`GROUP BY robot` puts rows **into groups** per robot and calculates for each group.\n`WHERE` filters rows **before** grouping. `HAVING` filters the results **after** grouping." },
      { h: "JOIN: connecting two tables", b: "Information is split across tables. `events` has only a `robot_id`. The `site` of that robot is in `robots`.\n`JOIN ... ON` puts together **rows whose columns match**.\n• `JOIN` (INNER): only rows **with a partner on both sides**\n• `LEFT JOIN`: keeps **every** row of the left table. Where there's no partner, the right columns are NULL" },
      { h: "Turning a question into a query", b: "\"Which site had the most errors last week?\"\n1) Which table? → events, and the site name is in robots → **JOIN**\n2) Which rows? → last week, ERROR → **WHERE**\n3) Per what? → per site → **GROUP BY**\n4) Calculate what? → the count → **COUNT**\n5) Shown how? → most first, top one → **ORDER BY, LIMIT**", tip: "When you write a query in an interview, go through these five questions **out loud**. They watch the order of your thinking more than the syntax." }
    ],
    quiz: [
      { q: "How do you get the number of errors per robot?", o: ["GROUP BY robot with COUNT(*)", "ORDER BY robot with LIMIT", "WHERE robot = COUNT", "JOIN robot ON COUNT"], ex: "`GROUP BY` makes one group per robot and `COUNT(*)` counts the rows in each." },
      { q: "What's the difference between `WHERE` and `HAVING`?", o: ["WHERE filters rows before grouping, HAVING filters after", "HAVING filters rows before grouping, WHERE filters after", "WHERE works on numbers only, HAVING on text only", "HAVING is an old name for WHERE, with the same result"], ex: "'Only robots with 5 or more errors' is known only **after grouping and counting**, so it's `HAVING`." },
      { q: "In a `LEFT JOIN`, what happens to a left row with no partner in the right table?", o: ["It stays, and the right columns are NULL", "It's dropped, as with INNER JOIN", "It stays, and the right columns are 0", "It's paired with the first right row"], ex: "`LEFT JOIN` keeps **everything** on the left. A plain `JOIN` would drop it." },
      { q: "Which word introduces the condition that connects two tables?", ex: "`JOIN ... ON condition`. It says which columns must be equal." },
      { q: "`COUNT(*)` counts the number of rows.", ex: "True. Together with `GROUP BY` it counts per group." }
    ],
    mission: "Say it aloud: turn 'average temperature per robot, highest first' into a query by following the five questions (which table, which rows, per what, calculate what, shown how)."
  },
  j6l5: {
    title: "Git: working in a team",
    learn: [
      { h: "From a branch to a merge request", b: "In a team you don't write straight to `main`.\n1) Create a **branch**\n2) Change things and **commit**\n3) **Push** to the server\n4) Open a **merge request** (GitLab) / **pull request** (GitHub)\n5) A colleague **reviews**, and when it passes it's **merged** into `main`\nThe two names mean the same thing." },
      { h: "A conflict isn't a breakdown", b: "When two people change **the same line differently**, Git can't choose and stops. That's a **conflict**.\nMarkers appear in the file. Between `<<<<<<<` and `=======` is **your branch**. Between `=======` and `>>>>>>>` is **the incoming side**.\nTo fix it: edit to what should stay → **delete the three marker lines** → `git add` → `git commit`." },
      { h: "Looking and undoing", b: "• `git log --oneline` list of commits · `git diff` changes not yet committed · `git blame file` who changed each line and when\n• `git revert commit` makes **a new commit that undoes** that commit. Safe even on a shared branch.\n• `git reset --hard` erases history itself. Don't use it on a shared branch.", tip: "A good commit message says **what and why**. `Retry camera read 3 times before failing` helps you in six months. `fix` doesn't." }
    ],
    quiz: [
      { q: "In what order does a change go in, in a team?", lines: ["Create a branch", "Change things and commit", "Push to the server", "Open a merge request", "Get a review and merge"], ex: "**Branch → commit → push → merge request → review, then merge**." },
      { q: "In conflict markers, what is between `<<<<<<< HEAD` and `=======`?", o: ["The content of my current branch", "The content of the incoming branch", "Deleted content", "The answer Git recommends"], ex: "`HEAD` is where you are now. Below `=======` is the incoming side." },
      { q: "How do you safely undo one commit on a branch that's already shared?", o: ["git revert", "git reset --hard", "Delete the repository and clone again", "git blame"], ex: "`revert` makes **a new commit that undoes it**, so nobody else's history breaks." },
      { q: "A conflict means Git is broken.", ex: "It means two people changed the same line and **a person has to choose**. It's a normal event." },
      { q: "How do you create a new branch and move onto it?", ex: "`-c` = create. The older way is `git checkout -b`." }
    ],
    mission: "In a practice repository, make a conflict on purpose: change the same line differently on two branches, merge, then read the markers and resolve it yourself."
  }
});
