// World 19 · English
LP.en({
  u19: { title: "Writing Better Prompts", why: "Write requests the AI doesn't have to guess at, so you get what you need the first time" },
  u19l1: {
    title: "Task, reader, format first",
    learn: [
      { h: "The AI is a smart new hire with no context", b: "The AI knows a lot, but **nothing about your situation**. Ask vaguely and it fills the gaps with **guesses**.\nThe 'golden rule' in Anthropic's guide: imagine showing your prompt to **a colleague with no context**. If they'd be confused, the AI will be too.", tip: "The price of a vague request is an 'average' answer: not wrong, just not right for your job." },
      { h: "Three things up front", b: "1) **The task**: a **verb** like summarize, compare, debug, rewrite\n2) **Who it's for / what success looks like**: the reader, the purpose, 'done means…'\n3) **Format and length**: table, list, 3 paragraphs, 200 words, JSON…", code: "😕 Tell me about ROS 2\n\n🙂 Compare ROS 2 topics and services.\n   Reader: a new hire who knows Python but not ROS.\n   Purpose: so they can pick one for a task.\n   Format: a 2-column table (topic/service) + one line on when to use each." },
      { h: "'Suggest' and 'change' are different asks", b: "The AI takes you literally.\n• 'Can you **suggest** improvements?' → you get a list of suggestions\n• '**Change** this function to make it faster' → you get edited code\nIf you want more than the basics, **say so**: 'Go beyond the basics and include useful extra features.'" }
    ],
    quiz: [
      { q: "What does the 'colleague test' in Anthropic's guide check?", o: ["Whether someone with no context could work from your prompt alone", "Whether the AI gives a colleague the same answer to the same question", "Whether your prompt is shorter than your colleague's", "Whether you ask a colleague first and the AI second"], ex: "If a person would be confused, **so will the AI**." },
      { q: "Which opening line is best?", o: ["Turn this log into a 5-line summary for my lead: cause, impact, next step", "Could you take a look at this log? Something seems off and I'm not sure", "You are the world's best log analyst. Please do your very best work here", "Analyze this log for me. Be very detailed, thorough, and accurate, please"], ex: "It has the **task (summarize), reader (lead) and format (5 lines, three items)**." },
      { q: "If you write 'suggest improvements to this code', the AI usually edits the code and returns it.", ex: "Ask for **suggestions** and you get suggestions. If you want edited code, say 'change it'." },
      { q: "Which line of this prompt makes the AI **guess** the most?", lines: ["Explain thermal camera FFC.", "Reader: a site customer (not an engineer).", "Write it at a good length and make it nice.", "End with one thing the customer should do."], ex: "'Good length, nice' has no yardstick. Use numbers: **'2 paragraphs, under 150 words'**." },
      { q: "Order for fixing a vague request", lines: ["Write the task as a verb", "Write the reader and the purpose", "Set the format and length", "Check a colleague with no context could follow it"], ex: "**What → for whom → in what shape**, then the colleague test." }
    ],
    mission: "Pick a question you recently sent an AI and rewrite it with the task, reader and format in the first line. Compare how the answer changes."
  },
  u19l2: {
    title: "Give context and the why",
    learn: [
      { h: "Only context that changes the answer", b: "Put in: **facts that change the answer**. Environment (ROS 2 Humble, Jetson), constraints (4 GB RAM, keep 9 Hz), what you already tried, the source material.\nLeave out: greetings, backstory, background that doesn't affect the answer. Noise makes the important parts easier to miss.", code: "😕 Hi! Work has been crazy lately… if you have time,\n   could you look at my camera code? It seems slow.\n\n🙂 On a Jetson Orin with ROS 2 Humble, capture.py should run at 9 Hz\n   but drops to 6 Hz. Already tried: lower resolution (no effect).\n   Give me 3 likely bottlenecks in the code below, with evidence." },
      { h: "Give rules a reason", b: "When you say why, the AI **generalizes to similar cases**. The example from Anthropic's guide:\n😕 `NEVER use ellipses`\n🙂 `Your response will be read aloud by a text-to-speech engine, so never use ellipses, since it can't pronounce them.`\nThe second version also steers it away from **other symbols** TTS can't read." },
      { h: "Say what to do, and say it calmly", b: "• 'Write in smoothly flowing paragraphs' works better than **'don't use markdown'**.\n• Shouting like `CRITICAL! YOU MUST!! NEVER!!!` can make newer models **over-apply** the rule (Anthropic). Google likewise says to drop overly persuasive language for Gemini 3. A plain 'use X when Y' is enough.\n• **Your prompt's style rubs off on the answer.** A prompt full of bullet lists tends to get bullet lists back." }
    ],
    quiz: [
      { q: "Which context is most worth putting in a prompt?", o: ["Something you already tried that didn't help", "How you're feeling and how busy work is", "A thank-you and some praise for the AI", "Your company's founding year and office address"], ex: "Once it knows what you tried, the AI **won't suggest it again**." },
      { q: "A better way to write 'never use tables'?", o: ["This goes out as a text message and tables break, so use short sentences", "Tables are really, really NEVER allowed!!! Please obey", "No tables, and no lists either, and no bold text either", "Don't use tables. This is the most important rule. Don't forget"], ex: "**A reason plus what to do** lets the AI judge similar cases on its own." },
      { q: "On newer models, all caps and words like 'CRITICAL' or 'MUST!!' are the best way to make the AI follow an instruction.", ex: "Newer models follow instructions closely, so shouting can cause **over-triggering**. Write plainly and give a reason." },
      { q: "The main benefit of giving a rule a reason?", o: ["The AI knows the goal and applies it to similar cases too", "A longer prompt makes the AI try harder", "With a reason the AI can't ignore the rule", "The AI repeats the reason back in its answer"], ex: "As in the TTS example, knowing the goal lets it act right **in cases you didn't mention**." },
      { q: "Which line can be cut from this prompt?", lines: ["YOLOv8 inference takes 80 ms on a Jetson Orin.", "The target is under 30 ms.", "The team mood is great lately and everyone works hard.", "We can't use INT8 quantization because of accuracy."], ex: "Anything that doesn't change the answer is **noise**. The other three lines all change it." }
    ],
    mission: "Take a rule you often give an AI ('keep it short', 'answer in English'…) and rewrite it with a one-sentence reason."
  },
  u19l3: {
    title: "Structure with tags",
    learn: [
      { h: "Keep instructions and data apart", b: "When you paste logs, code or documents, the AI may not be sure **where your instructions end and the data begins**.\nAnthropic suggests **XML tags** like `<context>`, `<input>`, `<instructions>`. Pick names that say what's inside, and keep using the same names.\nOpenAI suggests Markdown headings (`#`) for sections and XML around documents; Google says to **pick one style and stay consistent**.", tip: "If the pasted material already contains HTML/XML, switch to Markdown headings or ``` as delimiters." },
      { h: "Long material on top, question at the very end", b: "With long logs or documents, put **the material first and your question and instructions last**.\nAnthropic reports that putting the query at the end improved answers by **up to 30%** in tests, especially with complex multi-document inputs. Google gives Gemini 3 the same advice (context first, question last) and suggests bridging with 'Based on the information above…'.\nFor long documents, ask it to **quote the relevant parts first**, then answer. The evidence becomes visible." },
      { h: "A 4-part blueprint to copy", b: "Use it when there's a lot of material or the format matters. Drop any part you don't need.", code: "<context>\nWho the result is for, why it matters, constraints to respect\n</context>\n\n<input>\nPaste the log / code / document here (long material goes up here)\n</input>\n\n<instructions>\n1. The task as a verb, with the reason\n2. Split into steps if needed\n</instructions>\n\n<output_format>\nTable / list / number of paragraphs / word count / JSON shape\n</output_format>" }
    ],
    quiz: [
      { q: "You paste a 500-line log and ask for the cause. Where does the question go?", o: ["Below the log, at the very end of the prompt", "Above the log, at the very start of the prompt", "In the middle of the log where it's visible", "Only in a separate follow-up message"], ex: "**Long material on top, question at the end.** Anthropic's and Google's guides agree." },
      { q: "Order of the 4-part blueprint", lines: ["<context> for whom, and why", "<input> the pasted material", "<instructions> the task", "<output_format> the shape of the result"], ex: "Context → input → instructions → format. Instructions and format sit **near the end**, where they stand out." },
      { q: "XML tag names come from a fixed list, and you may only use those names.", ex: "There's no fixed list. Names just need to be **descriptive and consistent** (`<log>`, `<customer_email>`…)." },
      { q: "The material you're pasting is an HTML file. Which delimiter is better?", o: ["Wrap it in a Markdown heading or ```", "Wrap it in one more <html> tag", "No delimiter, paste it right after the instructions", "Split it across several messages"], ex: "Use a different shape so the **delimiters don't mix with the tags in the data**." },
      { q: "Type the opening tag for instructions: `<___>` (one English word, as in this lesson's blueprint)", ex: "`<instructions>…</instructions>`. Any name works, as long as you **always use the same one**." }
    ],
    mission: "Next time you paste a log or document into an AI, use the 4-part blueprint. Check that your question is at the very end."
  },
  u19l4: {
    title: "Show examples",
    learn: [
      { h: "Examples are the strongest handle", b: "To pin down format, tone or structure, **a few examples** beat ten lines of explanation (few-shot).\n• Anthropic: one of the **most reliable** ways to steer format and tone; 3–5 recommended\n• Google: **always include** examples, but too many can make the model **overfit** to them\n• OpenAI: a handful of pairs of varied inputs and the outputs you want" },
      { h: "Three marks of good examples", b: "1) **Relevant**: they look like the real inputs\n2) **Diverse**: not just the easy ones, also ambiguous cases and exceptions\n3) **Structured**: wrap each one in `<example>`, and give every example **the same shape** (newlines and separators too)\nIf all examples share one shape, the AI copies **accidental features** too (length, first word)." },
      { h: "Example: sorting field logs", code: "Classify one field log line as HW / NET / SW.\n\n<examples>\n<example>\nLog: camera0 no frames for 5s, USB reset\nClass: HW\n</example>\n<example>\nLog: rtsp timeout, packet loss 12%\nClass: NET\n</example>\n<example>\nLog: KeyError 'temp' in parse_frame\nClass: SW\n</example>\n</examples>\n\nLog: ping ok but MQTT disconnected every 60s\nClass:", b: "Test it with an ambiguous case (ping works but MQTT drops)." }
    ],
    quiz: [
      { q: "How many examples does Anthropic's guide recommend?", o: ["3–5", "1 is enough", "10 or more", "Don't include examples"], ex: "Anthropic recommends **3–5**. Google warns that too many can cause overfitting." },
      { q: "If all your examples have the same length and start with the same word, the AI may copy those accidental features.", ex: "So make examples **diverse** in content and **identical** in shape." },
      { q: "Which set of examples is best?", o: ["2 easy cases + 1 ambiguous one, all in the same shape", "5 of the easiest cases, all with the same content", "4 examples in different shapes and lengths", "3 famous examples unrelated to the real task"], ex: "**Relevant, diverse, structured.** Ambiguous cases teach the boundaries." },
      { q: "Anthropic's guide says to wrap each example in a ___ tag.", o: ["<example>", "<sample>", "<case>", "<demo>"], ex: "Several go inside `<examples>`, each in its own `<example>`." },
      { q: "When do examples help the most?", o: ["When a report's format or tone has to match exactly", "When you quickly ask what today's date is", "When you ask for a one-word translation of a term", "When you ask the AI what its own name is"], ex: "Examples have the biggest effect on **format, tone and structure**." }
    ],
    mission: "Pick an output you get often (a service report, a commit message…) and write two good examples and one ambiguous one, all in the same shape."
  },
  u19l5: {
    title: "Questions and evidence, not guesses",
    learn: [
      { h: "Let it ask, and let it say 'I don't know'", b: "AIs tend to fill gaps with something plausible. **Giving explicit permission** reduces this.\n• 'If information is missing, ask me **up to 3 questions** before answering'\n• 'If it's not in the material, **say you don't know**. Don't guess'\n• 'If the task is infeasible or a test is wrong, **tell me instead of working around it**' (a line from Anthropic's guide)", code: "Before designing this feature, ask me at most 3 questions\nwhose answers would change the design the most. Design it after I reply." },
      { h: "Evidence first", b: "When asking about long material: 'First **quote the relevant parts word for word**, then answer using only those quotes.'\nWith quotes you can **check against the source** easily. If the quotes are off, don't trust the answer either." },
      { h: "Checking is still your job", b: "Even with a great prompt the AI can be wrong. As in World 18:\n• Check unfamiliar functions and options in the **official docs**\n• Verify 'all done' by **running it yourself**\n• Compare numbers and quotes with the **source**", tip: "A good prompt lowers the chance of mistakes; checking catches the ones that remain. You need both." }
    ],
    quiz: [
      { q: "Which line best reduces the AI inventing functions that don't exist?", o: ["If you're not sure, say so and tell me where to check", "You are a flawless top expert who never errs", "Be accurate! Mistakes are absolutely forbidden!!", "Explain it as long and detailed as you can"], ex: "**Permission to say 'I don't know'** reduces made-up answers." },
      { q: "Writing 'ask me first if information is missing' can make the result more accurate, even if it's slower than an instant answer.", ex: "Answering a few questions is **far cheaper** than fixing a wrong result." },
      { q: "Order when asking about a long manual", lines: ["Paste the manual near the top of the prompt", "Write the question at the very end", "Have the AI quote the relevant parts", "Check the quotes against the source"], ex: "Material on top → question last → **quotes** → you **verify**." },
      { q: "The AI says 'I changed things so the tests pass.' Which line should the prompt have included?", o: ["If a test looks wrong, tell me before changing anything", "Make every test pass, by whatever means it takes", "Feel free to edit the test files if you need to", "You don't need to report the test results"], ex: "Anthropic's guide: if it's infeasible or a test is wrong, **tell me rather than work around it**." },
      { q: "After writing a good prompt, is checking still needed?", o: ["Yes. A prompt only lowers the chance of mistakes", "No. A good prompt means a correct answer", "Just ask the AI once more whether it's right", "A long, detailed answer means it's correct"], ex: "The prompt is **prevention**, checking is **detection**. Do both." }
    ],
    mission: "Add 'Before answering, ask me up to 3 questions' to the end of your next big request. Write down what the AI asked."
  },
  u19l6: {
    title: "Iterate and split",
    learn: [
      { h: "The first answer is a draft", b: "A perfect prompt on the first try is rare. Treat the first answer as a **draft** and correct it briefly and precisely:\n😕 'Not good, again'\n🙂 'Rewrite only paragraph 2 for a customer, and keep the rest as is'\nSay both what to **change** and what to **keep**.", tip: "When the topic changes, **start a new chat**. In a long chat, earlier content keeps leaking in." },
      { h: "Big jobs in steps (chaining)", b: "Ask for research → plan → execution **separately**. You see the intermediate results, so a wrong direction gets caught early.\nA common pattern Anthropic describes: **draft → review against criteria → refine using the review**. Google also says to split complex tasks into **one step per prompt**.\nIn coding, 'show me the plan first' is exactly this (World 18, 'Writing good requests')." },
      { h: "Meta-prompting: write the prompt with the AI", b: "Give the AI your rough request, ask **'rewrite this as a better prompt'**, then use that prompt in a new chat. **Read** the rewritten prompt yourself and fill in missing context.", code: "Rewrite the request below as a better prompt.\nMake the task, reader, context and format clear, separated with XML tags.\nLeave any information I need to fill in as [brackets].\n\n<rough_request>\nYour rough request here\n</rough_request>" }
    ],
    quiz: [
      { q: "You don't like the first answer. The best follow-up?", o: ["Keep the table, but cut the explanation to 3 lines or fewer", "This isn't good. I don't like it, so do something else", "Do better. Really get it right this time, please", "Throw it all away and rewrite the whole thing from scratch"], ex: "Saying exactly **what to change and what to keep** preserves the good parts." },
      { q: "The self-correction chain Anthropic describes", lines: ["Have it write a draft", "Have it review the draft against criteria", "Have it refine using the review"], ex: "You **see the result of each step**, so you know where it went wrong." },
      { q: "Even when the topic changes completely, continuing the same chat is always better.", ex: "Old context from a long chat can **leak into the new question**. New topic, new chat." },
      { q: "The biggest benefit of splitting a big job into steps?", o: ["You see intermediate results and catch wrong turns early", "It always cuts your AI costs in half, whatever the task", "The AI stops making any mistakes from then on", "You get a much longer answer from a single request"], ex: "Catching a wrong turn **at the plan stage** is the cheapest." },
      { q: "You get a prompt back from meta-prompting. Now what?", o: ["Read it, fill in missing context, then use it in a new chat", "Paste it straight into the same chat without reading", "Ask it to make it even longer, since longer is better", "Save it unchanged, since the AI wrote it"], ex: "The AI **doesn't know your situation**. You fill in the [bracket] parts." }
    ],
    mission: "From a chat you had with an AI yesterday, write a one-line follow-up that says what to change and what to keep, instead of 'not good'."
  },
  u19l7: {
    title: "Tool differences and templates",
    learn: [
      { h: "90% is the same", b: "**A clear task, the context it needs, examples and a format** work in Claude, ChatGPT and Gemini alike. The differences are small and change with model versions, so check each company's **official guide** now and then.\nSmall local models generally give steadier results when instructions are split into shorter steps with clear examples." },
      { h: "What each official guide stresses", b: "• **Claude** (Anthropic): separate parts with XML tags, give rules a reason, plain words instead of shouting, long material on top\n• **ChatGPT** (OpenAI): Markdown sections in the order identity, instructions, examples, context, with documents in XML. Reasoning models do better with **just the goal**; regular GPT models with **detailed steps** (the senior vs junior coworker comparison)\n• **Gemini** (Google): short and direct, key constraints and format in the system instruction or at the start, the question at the very end after long material. For Gemini 3, keep temperature at the **default (1.0)**; lowering it can cause looping or worse results." },
      { h: "Template: asking about a bug", code: "<context>\nEnvironment: [OS / board], [language & version], [framework & version]\nAlready tried: [attempts and results]\n</context>\n\n<input>\n[the full error message]\n[the relevant code (short)]\n</input>\n\n<instructions>\nList up to 3 likely causes, most likely first, each with evidence and how to check it.\nIf you're not sure, say so. Don't change the code yet.\n</instructions>", tip: "'Don't change the code yet' is the same idea as getting the plan first." },
      { h: "Checklist before you send", b: "Ten seconds before you hit send:", code: "□ Is the task a verb in the first line?\n□ Does it say who it's for and what success looks like?\n□ Only context that changes the answer? (noise removed)\n□ Do rules have reasons? 'Do this' instead of 'don't'?\n□ Material and instructions separated? Long material on top, question last?\n□ Format and length set? Examples if needed?\n□ Allowed to ask, or to say 'I don't know'?" }
    ],
    quiz: [
      { q: "In OpenAI's comparison, which instruction suits a reasoning model better?", o: ["Give the goal and criteria, leave the method to it", "Spell out every single step for it in full detail", "Include 20 or more examples of the expected output", "Emphasize the key rules in ALL CAPITAL letters"], ex: "Reasoning models are like a **senior coworker** (give the goal); GPT models like a **junior one** (give detailed steps)." },
      { q: "Google's Gemini 3 guide recommends lowering the temperature for accurate answers.", ex: "Gemini 3 should stay at the **default of 1.0**. Lowering it can cause looping or worse results." },
      { q: "What do all three companies' guides share?", o: ["Clear instructions, needed context, examples, a set format", "A strict rule that you must only ever use XML tags", "Advice to always set the temperature to exactly 0", "Advice not to include any examples in your prompts"], ex: "**90% is the same.** The differences are small and change between versions." },
      { q: "Which line of this bug prompt needs fixing?", lines: ["Environment: Ubuntu 22.04, ROS 2 Humble, Python 3.10", "Already tried: restarting the node (same error)", "Error: something like an import error shows up", "Give me 3 likely causes with evidence."], ex: "Paste **the whole error message as is**. Summarizing it throws away the clues." },
      { q: "The checklist, from top to bottom of a prompt", lines: ["Context: for whom, environment", "Material: the pasted log or code", "Instructions: the task and the reason", "Format: shape and length"], ex: "Context → material → instructions → format. Instructions and format **at the end** stand out." }
    ],
    mission: "Copy the checklist into a notes app and run it on three requests you send an AI this week. Which box do you miss most often?"
  }
});
