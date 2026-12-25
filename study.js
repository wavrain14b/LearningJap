// Studying by the clock (the Study page) and using the language (the Practice tab:
// mixed quiz, reading, listening, writing and speaking).

window.makeStudy = ({ el, load, save, pen, CIRCLE, shuffle, showTop, progress, runner: { run, line }, explain, lessons, questions, speech, writing, LEVELS, me, go }) => {
  const { texts, currentLevel, dealer, mixed, sentences, using, hearIt } = questions;
  const button = (textContent, onclick, className = "") => el("button", { textContent, onclick, className });
  const head = (title, ...rest) => el("div", { className: "section-head" }, el("h2", { textContent: title }), ...rest);
  const time = minutes => minutes < 60 ? `${minutes} min` : `${minutes / 60} ${minutes === 60 ? "hour" : "hours"}`;

  // ── The sessions ──────────────────────────────────────────
  // Every step is [kind, minutes, title, what you do, why it helps]. Change the minutes or the order here.
  const REST = ["rest", 10, "Break", "Stand up, drink some water, look at something far away.", "Your attention comes back."];
  const SESSIONS = {
    5: { title: "5 minutes", about: "Keep what you know. Nothing new.", steps: [
      ["recall", 3, "Recall", "Cards you're about to forget, oldest first.", "Pulling something out of memory strengthens it."],
      ["challenge", 2, "Quick challenge", "Type it, order it or say it, with no options to pick from.", "Producing a word is harder than recognizing it, and keeps it longer."]] },
    10: { title: "10 minutes", about: "Words, grammar, a little input and a challenge.", steps: [
      ["vocab", 3, "Vocabulary recall", "Words and kanji you've met before.", "Pulling something out of memory strengthens it."],
      ["grammar", 3, "Grammar", "Patterns you've met, mixed together.", "Mixing them makes you tell them apart."],
      ["sentences", 2, "Read or listen", "Short sentences at your level.", "Meeting words in sentences ties them to a situation."],
      ["challenge", 2, "Quick challenge", "Make it yourself, with no options to pick from.", "Producing a word keeps it longer than recognizing it."]] },
    30: { title: "30 minutes", about: "One new lesson, from first look to a test.", steps: [
      ["recall", 5, "Warm up", "Older words, kanji and grammar that are due.", "Reviewing just before you forget is when it helps most."],
      ["new", 8, "Something new", "Your next lesson: read Learn and Understand.", "Aim to understand it. Remembering comes later."],
      ["active", 7, "Use it", "Questions on the new lesson, mixed with older ones.", "Using it right away shows what you missed."],
      ["input", 5, "Read", "A short text at your level.", "You see how the language works when you mostly understand it."],
      ["today", 5, "Final recall", "Today's material, from memory.", "Finishing a lesson isn't the same as knowing it."]] },
    60: { title: "1 hour", about: "Review, learn, use, read, then test yourself.", steps: [
      ["recall", 10, "Spaced review", "Older words, kanji and grammar that are due.", "Reviewing just before you forget is when it helps most."],
      ["new", 15, "New material", "Your next lesson: Learn, Understand and the first practice.", "Aim to understand it. Remembering comes later."],
      ["active", 15, "Active practice", "The new lesson and older ones, without hints.", "Trying first and checking after beats reading the answer."],
      ["input", 10, "Read and listen", "A text at your level, then questions about it.", "You see how the language works when you mostly understand it."],
      ["today", 10, "Final test", "Today's material, from memory.", "It shows what will need another look tomorrow."]] },
    120: { title: "2 hours", about: "Four blocks with two breaks.", steps: [
      ["recall", 10, "Spaced review", "Older words, kanji and grammar that are due.", "Reviewing just before you forget is when it helps most."],
      ["new", 20, "New material", "Your next lesson, start to finish.", "New things go in best while you're fresh."],
      REST,
      ["active", 25, "Application", "The new lesson and older ones, mixed.", "Mixing subjects makes you choose the right tool each time."],
      REST,
      ["input", 20, "Immersion", "Texts at your level, then listening.", "Lots of language you mostly understand is how it starts to feel natural."],
      ["write", 10, "Write", "Your own sentences with grammar you know.", "What you make yourself is easier to remember."],
      ["today", 15, "Consolidation", "Today's material and older cards.", "Another round of recall fixes the day in place."]] },
    180: { title: "3 hours", about: "Five blocks with three breaks.", steps: [
      ["recall", 10, "Spaced review", "Older words, kanji and grammar that are due.", "Reviewing just before you forget is when it helps most."],
      ["new", 25, "New material", "Your next lesson, start to finish. Start another if there's time.", "New things go in best while you're fresh."],
      REST,
      ["active", 35, "Application", "The new lesson and older ones, mixed.", "Mixing subjects makes you choose the right tool each time."],
      REST,
      ["input", 35, "Immersion", "Texts and conversations here, or a show with Japanese subtitles.", "Lots of language you mostly understand is how it starts to feel natural."],
      REST,
      ["write", 13, "Write", "Your own sentences with grammar you know.", "What you make yourself is easier to remember."],
      ["speak", 12, "Speak", "Say each sentence before you see it.", "Speaking is a separate skill from reading."],
      ["today", 20, "Consolidation", "Today's material and older cards.", "Another round of recall fixes the day in place."]] },
    // Small sessions spread over a day
    morning: { title: "Morning", about: "5 min of vocabulary", steps: [["vocab", 5, "Morning vocabulary", "Words and kanji, from memory.", "Several short sessions beat one long one."]] },
    afternoon: { title: "Afternoon", about: "5 min of grammar", steps: [["grammar", 5, "Afternoon grammar", "Patterns you've met, mixed together.", "Several short sessions beat one long one."]] },
    evening: { title: "Evening", about: "10 min of listening and recall", steps: [["sentences", 5, "Read or listen", "Short sentences at your level.", "Meeting words in sentences ties them to a situation."], ["recall", 5, "Recall", "Cards you're about to forget.", "Pulling something out of memory strengthens it."]] },
    bed: { title: "Before bed", about: "5 min of today's hardest things", steps: [["today", 5, "Before bed", "What gave you trouble today, one more time.", "Sleep helps settle what you learned, so end the day with it."]] },
  };
  const minutesOf = s => s.steps.reduce((n, x) => n + x[1], 0);

  // ── Keeping time ──────────────────────────────────────────
  // The running session is saved, so a reload carries on where you were.
  let s = load("session", null), rushed = false;   // { plan, at, ends, paused, lesson, spent, right, total }
  if (!s || !SESSIONS[s.plan] || !SESSIONS[s.plan].steps[s.at]) s = null;
  if (s && !s.paused && Date.now() - s.ends > 30 * 60e3) s = null;   // left behind long ago
  const strip = document.getElementById("session");
  const step = () => SESSIONS[s.plan].steps[s.at];
  const left = () => s.paused ?? s.ends - Date.now();
  const keep = () => save("session", s);
  const clock = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };

  let watch = 0;
  const drawStrip = () => {
    clearInterval(watch);
    strip.hidden = !s;
    if (!s) return;
    const plan = SESSIONS[s.plan], [kind, , title] = step(), timer = el("span", { className: "clock" }), words = el("span", { textContent: plan.steps.length > 1 ? `Step ${s.at + 1} of ${plan.steps.length}: ${title}` : title });
    const next = button(s.at + 1 < plan.steps.length ? `Next: ${plan.steps[s.at + 1][2]}` : "Finish", () => move(1));
    const pause = button(s.paused != null ? "Resume" : "Pause", () => { s.paused != null ? (s.ends = Date.now() + s.paused, s.paused = null) : (s.paused = Math.max(0, left())); keep(); drawStrip(); }, "quiet");
    strip.replaceChildren(el("div", {}, words, timer), next, ...(kind === "rest" ? [] : [pause]), button("End", () => end(), "quiet"));
    const tick = () => {
      const ms = left();
      timer.textContent = ms > 0 ? `${clock(ms)} left` : "Time's up";
      if (ms <= 0 && !rushed) { rushed = true; next.classList.add("ready"); me().toast(kind === "rest" ? "Break's over" : "Time's up. Finish what you're on, then move to the next step."); }
      if (ms <= 0) clearInterval(watch);
    };
    tick();
    if (s.paused == null) watch = setInterval(tick, 500);
  };
  // How long you really spent on a step, never more than a bit over its length.
  const bank = () => { const [kind, minutes] = step(); if (kind !== "rest") s.spent += Math.min(minutes + 3, Math.max(0, minutes - left() / 60e3)); };
  const move = by => {
    bank();
    if (s.at + by >= SESSIONS[s.plan].steps.length) return end(true);
    enter(s.at + by);
  };
  const enter = at => {
    s.at = at;
    rushed = false;
    const [kind, minutes] = step();
    Object.assign(s, { ends: Date.now() + minutes * 60e3, paused: null });
    if (kind === "new") s.lesson = (lessons.next() || lessons.all.at(-1)).id;
    keep();
    drawStrip();
    if (kind === "new") { lessons.openAt(s.lesson); go("lessons"); }
    else if (kind === "input") { view = { name: "read", text: pickText() }; go("practice"); }
    else if (kind === "write") { view = { name: "write" }; go("practice"); }
    else go("study");
  };
  const begin = plan => {
    s = { plan, at: 0, spent: 0, lesson: null, answers: progress.p.days[progress.today()]?.answers || 0, areas: Object.values(progress.p.areas).reduce((n, a) => [n[0] + a[0], n[1] + a[1]], [0, 0]), ends: 0, paused: null };
    finished = null;
    enter(0);
  };
  let finished = null;   // the summary of the session that just ended
  const end = complete => {
    if (!complete) bank();
    const now = Object.values(progress.p.areas).reduce((n, a) => [n[0] + a[0], n[1] + a[1]], [0, 0]), minutes = Math.round(s.spent), total = now[1] - s.areas[1], right = now[0] - s.areas[0];
    finished = { plan: s.plan, complete, minutes, right, total };
    if (complete) progress.markToday(s.plan);
    if (minutes) { progress.addMinutes(minutes); if (total) progress.give(Math.round(minutes * right / total)); }   // a minute of accurate study is worth 1 XP
    s = null;
    keep();
    speech.stop();
    drawStrip();
    go("study");
  };

  // ── The Study page ────────────────────────────────────────
  let choice = load("session-length", "10");
  if (!SESSIONS[choice]) choice = "10";
  const planList = plan => el("ol", { className: "plan" }, ...SESSIONS[plan].steps.map(([kind, minutes, title, what, why]) =>
    el("li", { className: kind === "rest" ? "rest" : "" }, el("span", { className: "plan-time", textContent: `${minutes} min` }), el("div", {}, el("b", { textContent: title }), el("p", { textContent: what }), ...(kind === "rest" ? [] : [el("p", { className: "hint", textContent: why })])))));

  const drawStudy = root => {
    if (s) return drawStep(root);
    const hour = new Date().getHours(), done = progress.p.days[progress.today()]?.sessions || {}, minutes = Math.floor(progress.minutesOn(progress.p.days[progress.today()]));
    const now = hour < 12 ? "morning" : hour < 18 ? "afternoon" : hour < 21 ? "evening" : "bed";
    const detail = el("div", { className: "plan-box" });
    const lengths = el("div", { className: "lengths", role: "group" });
    lengths.setAttribute("aria-label", "How long do you have?");
    const show = () => {
      lengths.replaceChildren(...["5", "10", "30", "60", "120", "180"].map(k => {
        const b = button(time(Number(k)), () => { choice = k; save("session-length", k); show(); lengths.querySelector("[aria-pressed=true]").focus(); });
        b.setAttribute("aria-pressed", k === choice);
        return b;
      }));
      detail.replaceChildren(el("p", { textContent: SESSIONS[choice].about }), planList(choice), button(`Start ${SESSIONS[choice].title}`, () => begin(choice), "main"));
    };
    show();
    const summary = finished && el("div", { className: "score" }, ...(finished.complete ? [pen(CIRCLE)] : []), el("div", {}, el("h2", { textContent: finished.complete ? "Session done" : "Session ended early" }),
      el("p", { textContent: `${finished.minutes} min` + (finished.total ? `, ${finished.right} of ${finished.total} right. ` : ". ") + (finished.right < finished.total ? "What you missed comes back in Review." : "") })));
    root.replaceChildren(...(summary ? [summary] : []),
      el("section", { className: "study-pick" }, el("h2", { className: "page-title", textContent: "How long do you have?" }), lengths, detail),
      el("section", {}, head("Or spread it over the day", ...(minutes ? [el("p", { className: "hint", textContent: `${minutes} min studied today` })] : [])),
        el("div", { className: "spread" }, ...["morning", "afternoon", "evening", "bed"].map(k => {
          const b = el("button", { className: "spread-one" + (k === now ? " now" : ""), onclick: () => begin(k) }, el("b", { textContent: SESSIONS[k].title }), el("span", { textContent: SESSIONS[k].about }), el("small", { textContent: done[k] ? "Done today" : k === now ? "Good time for this" : "" }));
          if (done[k]) b.append(pen(CIRCLE));
          return b;
        })), el("p", { className: "hint", textContent: hour >= 23 || hour < 4 ? "It's late. Do the five minutes before bed and then sleep. An extra hour now costs more than it gives." : "Several short sessions work well next to a longer one a few times a week. They don't replace it." })));
  };

  // The page for the step you're on. Steps with their own page (lesson, reading, writing) link to it.
  const drawStep = root => {
    const [kind, , title, what, why] = step(), at = s.at;
    if (["new", "input", "write"].includes(kind)) {
      const open = () => { if (kind === "new") { lessons.openAt(s.lesson); go("lessons"); } else { view = kind === "input" ? view?.name === "read" ? view : { name: "read", text: pickText() } : { name: "write" }; go("practice"); } };
      return root.replaceChildren(el("div", { className: "next" }, el("div", {}, el("h2", { textContent: title }), el("p", { textContent: what }), el("p", { textContent: why })), button("Back to it", open, "main")));
    }
    if (kind === "rest") return root.replaceChildren(el("div", { className: "break" }, el("b", { lang: "ja", textContent: "休" }), el("div", {}, el("h2", { textContent: "Take a break" }), el("p", { textContent: what }), el("p", { textContent: `${why} Next up: ${SESSIONS[s.plan].steps[s.at + 1][2].toLowerCase()}.` }))));
    const box = el("div", { className: "box" }), more = dealer(kind, s.lesson && lessons.byId.get(s.lesson));
    root.replaceChildren(el("div", {}, el("h2", { className: "page-title", textContent: title }), el("p", { textContent: `${what} ${why}` })), box);
    const first = more();
    if (left() <= 0) return box.append(el("p", { textContent: "Time's up for this step. Move on with the button at the top." }));
    // If the step changed meanwhile, an old run must not go on asking.
    run(box, first, (stage, score) => {
      stage.replaceChildren(me().scoreCard(score, `${score.right} of ${score.total} right first time`, score.right < score.total ? "What you missed is waiting in Review." : "Everything waits longer before it comes back."),
        el("div", { className: "acts" }, ...(s && s.at === at ? [button(s.at + 1 < SESSIONS[s.plan].steps.length ? `Next: ${SESSIONS[s.plan].steps[s.at + 1][2]}` : "Finish", () => move(1), "main")] : [])));
    }, { retry: true, left: () => s && s.at === at ? left() : 0, more });
  };

  // ── Practice: using the language ──────────────────────────
  const read = load("texts-read", {});   // title → best percent
  let view = null;                       // { name: "mixed" | "read" | "listen" | "write" | "speak", text, prompt }
  const near = () => { const i = LEVELS.indexOf(currentLevel()); return texts.filter(t => LEVELS.indexOf(t.level) <= i + 1); };
  const pickText = () => near().find(t => read[t.title] === undefined) || shuffle(near())[0];
  const back = () => button("All practice", () => { view = null; speech.stop(); go("practice"); }, "quiet back");
  const top = (title, text, ...rest) => [el("div", { className: "tools" }, back()), el("div", {}, el("h2", { className: "page-title", textContent: title }), ...(text ? [el("p", { textContent: text })] : [])), ...rest];
  const noVoice = () => el("p", { className: "needs", textContent: "This needs a Japanese voice, and your browser doesn't have one yet. On Windows, add Japanese under Settings, Time and language, Speech. Or open the app in Chrome or Edge while you're online." });

  const quiz = (root, title, text, make, again) => {
    const box = el("div", { className: "box" });
    root.replaceChildren(...top(title, text, box));
    run(box, make(), (stage, score) => stage.replaceChildren(me().scoreCard(score, `${score.right} of ${score.total} right`, score.right < score.total ? "What you missed is saved in your Review." : "Flawless."),
      el("div", { className: "acts" }, button(again, () => quiz(root, title, text, make, again), "main"), button("All practice", () => { view = null; go("practice"); }, "quiet"))), { retry: true });
  };

  // One sentence at a time: tap it to see how it's read and what it means.
  const drawText = (root, text) => {
    const rows = text.lines.map(l => {
      const node = el("button", { className: "sentence-row", onclick: () => { node.setAttribute("aria-expanded", node.classList.toggle("open")); } }, el("b", { lang: "ja" }, ...explain.ruby(l.ja)), el("i", { textContent: l.romaji }), el("span", { textContent: l.en }));
      node.setAttribute("aria-expanded", false);
      return el("div", { className: "sentence-line" }, node, el("div", { className: "sentence-acts" }, speech.button(l.ja), explain.button(l.ja, l.romaji, l.en)));
    });
    const box = el("div", { className: "box" }), all = button("Show every meaning", () => { const open = !rows.every(r => r.firstChild.classList.contains("open")); rows.forEach(r => { r.firstChild.classList.toggle("open", open); r.firstChild.setAttribute("aria-expanded", open); }); all.textContent = open ? "Hide every meaning" : "Show every meaning"; }, "quiet");
    const whole = text.lines.map(l => l.ja).join("");
    const ask = again => button(again ? "Try again" : "Answer the questions", () => run(box, text.questions.map(q => ({ ...q })), (stage, score) => {
      read[text.title] = Math.max(read[text.title] ?? 0, score.percent);
      save("texts-read", read);
      progress.note("texts");
      progress.enroll(text.words.map(w => w.id));
      stage.replaceChildren(me().scoreCard(score, `${score.right} of ${score.total} right`, `The ${text.words.length} new words start coming back in Review tomorrow.`), el("div", { className: "acts" },
        button("Write about it", () => { view = { name: "write", prompt: text.write }; go("practice"); }, "main"), button("Another text", () => { view = { name: "read", text: pickText() }; go("practice"); }), ask(true)));
    }), "main");
    box.append(el("p", { textContent: `${text.questions.length} questions about what you read.` }), ask());
    root.replaceChildren(el("div", { className: "tools" }, button("All texts", () => { view = { name: "read" }; speech.stop(); go("practice"); }, "quiet back"), back()),
      el("div", {}, el("h2", { className: "page-title", textContent: text.title }), el("p", { textContent: `${text.level}. Read it through once for the main idea. You don't need every word. Tap a sentence only when you're stuck, or Explain to take it apart.` })),
      el("div", { className: "acts" }, all, explain.furiganaButton(), el("button", { className: "quiet needs-voice", textContent: "Listen to all of it", onclick: () => speech.say(whole) }), el("button", { className: "quiet needs-voice", textContent: "Stop", onclick: speech.stop })),
      el("div", { className: "reader" }, ...rows),
      el("section", { className: "new-words" }, head("Words that may be new"), el("div", { className: "examples" }, ...text.words.map(w => line(w.ja, w.romaji, w.en)))),
      el("section", {}, head("Did you get it?"), box));
  };
  const drawTexts = root => root.replaceChildren(...top("Read", "Pick something you can mostly follow. If almost every sentence has unknown words, go down a level."),
    ...LEVELS.map(level => el("section", {}, head(level, ...(level === currentLevel() ? [el("p", { className: "hint", textContent: "Your level" })] : [])), el("div", { className: "text-list" }, ...texts.filter(t => t.level === level).map(t => {
      const b = el("button", { className: "text-one", onclick: () => { view = { name: "read", text: t }; go("practice"); } }, el("span", { textContent: t.title }), el("small", { textContent: read[t.title] === undefined ? `${t.lines.length} sentences` : `${read[t.title]}%` }));
      if (read[t.title] !== undefined) b.append(pen(CIRCLE));
      return b;
    })))));

  // Writing your own sentences. The app can check that you used the pattern, not that every word is right.
  const kept = load("sentences", []);    // [{ day, prompt, text }]
  const prompts = (writing || "").split("\n").filter(l => l.includes(" | ")).map(l => { const [level, ...text] = l.split(" | "); return { level: level.trim(), text: text.join(" | ").trim() }; });
  const wanted = text => (text.match(/[ぁ-ゖァ-ヶー一-龯々]+/g) || []);
  const newPrompt = not => { const list = prompts.filter(x => x.level === currentLevel() && x.text !== not); return shuffle(list)[0]?.text || "Write three sentences about your day."; };
  const drawWrite = root => {
    const prompt = view.prompt ||= newPrompt(), need = wanted(prompt), box = el("textarea", { rows: 4, lang: "ja", value: load("draft", {})[prompt] || "", spellcheck: false });
    box.setAttribute("aria-label", "Your sentences");
    box.oninput = () => save("draft", box.value.trim() ? { [prompt]: box.value } : {});
    const out = el("div", { className: "stage" });
    const check = () => {
      const text = box.value.trim();
      if (!text) { box.focus(); return; }
      const romaji = !/[ぁ-ゖァ-ヶ一-龯]/.test(text), flat = text.replace(/\s/g, "");
      // Endings change, so a pattern counts if most of it is there.
      const missing = romaji ? [] : need.filter(n => !flat.includes(n) && !(n.length > 2 && flat.includes(n.slice(0, -1))));
      const lines = need.flatMap(n => using(n, []).slice(0, 2)).slice(0, 3), models = lines.length ? lines : [];
      out.replaceChildren(el("div", { className: "feedback" },
        ...(need.length ? [el("p", { textContent: romaji ? "Next time, try it in kana. Romaji hides mistakes in spelling." : missing.length ? `I can't find ${missing.join(" or ")} in it.` : `You used ${need.join(" and ")}.` })] : []),
        el("p", { textContent: "This app can't grade your grammar. Read it out loud and check three things:" }),
        el("ul", {}, ...["Is the tense right? ました for the past, ます for now and later.", "Is each particle right? は, が, を, に, で.", "Is the whole thing polite, or the whole thing casual?"].map(t => el("li", { textContent: t })))),
        ...(models.length ? [el("p", { textContent: "Compare it with these:" }), el("div", { className: "examples" }, ...models.map(i => line(i.ja, i.romaji, i.en)))] : []),
        el("div", { className: "acts" }, button("Keep it", () => {
          kept.unshift({ day: progress.today(), prompt, text });
          save("sentences", kept.slice(0, 300));
          save("draft", {});
          const today = progress.p.days[progress.today()] ??= { answers: 0, xp: 0, daily: 0 };
          if ((today.written = (today.written || 0) + 1) <= 5) progress.give(3); else progress.keep();
          view = { name: "write", prompt: newPrompt(prompt) };
          go("practice");
        }, "main"), button("Fix it first", () => { out.replaceChildren(); box.focus(); }, "quiet")));
      out.scrollIntoView({ block: "nearest" });
    };
    const list = el("div", {}, ...kept.slice(0, 20).map((k, i) => el("div", { className: "review-row" }, el("div", {}, el("b", { lang: "ja", textContent: k.text }), el("small", { textContent: `${k.day}. ${k.prompt}` })), button("Delete", () => { kept.splice(i, 1); save("sentences", kept); go("practice"); }, "quiet"))));
    root.replaceChildren(...top("Write", "Making your own sentence sticks better than copying one."),
      el("section", { className: "step" }, el("p", { className: "prompt-en", textContent: prompt }), box, el("div", { className: "acts" }, button("Check it", check, "main"), button("Another prompt", () => { view.prompt = newPrompt(prompt); go("practice"); }, "quiet")), out),
      el("section", {}, head("What you've written"), kept.length ? list : el("p", { className: "hint", textContent: "Sentences you keep are listed here. Rereading old ones shows how far you've come." })));
  };

  const MODES = [
    ["mixed", "混", "Mixed quiz", "15 questions across all your lessons, about a quarter of them older."],
    ["read", "読", "Read", `${texts.length} short texts from N5 to N1. Tap a sentence for help.`],
    ["listen", "聞", "Listen", "Hear a sentence, then pick what it means."],
    ["write", "書", "Write", "Your own sentences, from a prompt."],
    ["speak", "話", "Speak", "Say it out loud before you see the answer."],
  ];
  const drawPractice = root => {
    if (view?.name === "mixed") return quiz(root, "Mixed quiz", "Words, kanji, grammar and sentences together. The better you know something, the harder it's asked.", () => mixed(15), "Another mix");
    if (view?.name === "speak") return quiz(root, "Speak", "Say it first, then check. Be strict with yourself.", () => dealer("speak")(10), "Ten more");
    if (view?.name === "listen") return speech.can() ? quiz(root, "Listen", "Play it as often as you like. The text appears after you answer.", () => {
      const max = 26 + LEVELS.indexOf(currentLevel()) * 12;
      return shuffle(sentences.filter(c => c.romaji.length <= max)).slice(0, 8).map(c => { const q = questions.meanIt(c); return hearIt({ id: q.id, area: q.area, item: q.item }, q.options); });
    }, "Eight more") : root.replaceChildren(...top("Listen", ""), noVoice());
    if (view?.name === "write") return drawWrite(root);
    if (view?.name === "read") return view.text ? drawText(root, view.text) : drawTexts(root);
    root.replaceChildren(el("div", { className: "modes" }, ...MODES.map(([name, glyph, title, what]) => el("button", { className: "mode", onclick: () => { view = { name }; go("practice"); } },
      el("b", { lang: "ja", textContent: glyph }), el("span", {}, el("strong", { textContent: title }), el("span", { textContent: what }))))));
  };

  const draw = (page, root) => { root.classList.add("lessons"); page === "study" ? drawStudy(root) : drawPractice(root); };
  drawStrip();
  return { draw, textsRead: () => read, openText: text => { view = { name: "read", text }; go("practice"); }, home: () => { view = null; speech.stop(); finished = null; }, running: () => !!s };
};
