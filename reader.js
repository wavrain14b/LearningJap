// The Reading tab: short stories, manga (not made yet) and other things to read.
// The stories themselves are in the stories folder, one file per level.

window.makeReader = ({ el, load, save, pen, CIRCLE, shuffle, showTop, progress, runner, explain, speech, study, questions, LEVELS, switcher, me, go, openTalks }) => {
  // XP for finishing a story the first time. Change these if you like.
  const STORY_XP = { "Pre-N5": 3, N5: 4, N4: 6, N3: 8, N2: 10, N1: 12 };
  const CHECK = 5;        // questions in "Check yourself"
  const DIRECTIONS = [["vertical", "Vertical (tategaki)"], ["horizontal", "Horizontal (yokogaki)"]];

  const button = (textContent, onclick, className = "") => el("button", { type: "button", textContent, onclick, className });
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  // ── The stories ───────────────────────────────────────────
  const problems = [], levels = ["Pre-N5", ...LEVELS];
  const stories = Object.fromEntries(levels.map(level => {
    const list = [];
    let unit = "";
    for (const raw of (window.STORIES?.[level] || "").split("\n")) {
      const row = raw.trim(), [ja, en] = row.replace(/^#+\s*/, "").split(" | ").map(t => t.trim());
      if (!row) continue;
      if (row.startsWith("## ")) unit = ja;
      else if (!en) problems.push(`This line in the ${level} stories was skipped: ${row}`);
      else if (row.startsWith("# ")) list.push({ level, unit, ja, en, key: `${level}:${ja}`, lines: [] });
      else if (list.length) list.at(-1).lines.push({ ja, en });
    }
    if (!window.STORIES?.[level]) problems.push(`The ${level} stories didn't load. Look for a missing backtick in stories/${level.toLowerCase()}.js.`);
    return [level, list.filter(s => s.lines.length)];
  }));

  const done = progress.p.stories ??= {};   // story → [day you finished it, best check in percent or null]
  let part = load("reading-part", "stories"), level = load("story-level", "Pre-N5"), direction = load("story-direction", "horizontal"), open = null;
  if (!["stories", "manga", "other"].includes(part)) part = "stories";
  if (!levels.includes(level)) level = "Pre-N5";
  if (!DIRECTIONS.some(d => d[0] === direction)) direction = "horizontal";
  const shown = { en: load("story-english", true) !== false, romaji: load("story-romaji", false) === true };

  // ── Reading out loud, one sentence at a time ──────────────
  let playing = 0;
  const quiet = () => { playing = 0; speech.stop(); };

  const redraw = () => { go("reading"); showTop(); };
  const openStory = story => { quiet(); open = story; redraw(); };

  // ── The list ──────────────────────────────────────────────
  const drawStories = () => {
    const list = stories[level], read = list.filter(s => done[s.key]).length, next = list.find(s => !done[s.key]);
    const one = s => {
      const b = el("button", { type: "button", className: "text-one story-one", onclick: () => openStory(s) },
        el("span", {}, el("b", { lang: "ja" }, ...explain.ruby(s.ja)), el("span", { textContent: s.en })), el("small", { textContent: count(s.lines.length, "line", "lines") }));
      if (done[s.key]) { b.append(pen(CIRCLE)); b.setAttribute("aria-label", `${s.ja}, ${s.en}. Read.`); }
      return b;
    };
    const units = [...new Set(list.map(s => s.unit))];
    return [
      el("div", { className: "tools" }, switcher("Story level", levels.map(l => [l, l]), level, v => { level = v; save("story-level", v); go("reading"); }), explain.furiganaButton()),
      el("div", { className: "story-next" }, el("p", {}, el("b", { textContent: `${read} of ${list.length} read.` }), next ? ` Next up: ${next.en}` : " You've read every story at this level."),
        ...(next ? [button(read ? "Read the next one" : "Start reading", () => openStory(next), "main")] : [])),
      ...units.map(u => el("section", {}, ...(u ? [el("h2", { textContent: u })] : []), el("div", { className: "text-list" }, ...list.filter(s => s.unit === u).map(one)))),
    ];
  };

  const drawManga = () => [el("section", { className: "manga-soon" },
    el("div", { className: "manga-page", ariaHidden: "true" }, el("i"), el("i"), el("i"), el("i")),
    el("div", {}, el("h2", { textContent: "Manga: coming soon" }),
      el("p", {}, "In Japanese that's ", el("b", { lang: "ja" }, "近日公開"), " (kinjitsu koukai), “opening in a few days”. You'll see it on movie posters."),
      el("p", { textContent: "Manga pages read from right to left, and the speech runs top to bottom. Reading stories in vertical is good practice for that." }),
      button("Read a story", () => { part = "stories"; save("reading-part", part); redraw(); }, "main")))];

  const drawOther = () => [
    el("section", {}, el("div", { className: "section-head" }, el("h2", { textContent: "Short texts with questions" })),
      el("p", { className: "hint", textContent: "Messages, notices, opinions and articles. Each one ends with a few questions." }),
      ...LEVELS.map(l => el("div", {}, el("h3", { textContent: l }), el("div", { className: "text-list" }, ...questions.texts.filter(t => t.level === l).map(t => {
        const score = study.textsRead()[t.title], b = el("button", { type: "button", className: "text-one", onclick: () => study.openText(t) }, el("span", { textContent: t.title }), el("small", { textContent: score === undefined ? count(t.lines.length, "line", "lines") : `${score}%` }));
        if (score !== undefined) b.append(pen(CIRCLE));
        return b;
      }))))),
    el("section", {}, el("div", { className: "section-head" }, el("h2", { textContent: "Conversations" })),
      el("p", { className: "hint", textContent: "250 short exchanges between two people, sorted by topic, in My cards." }), button("Open the conversations", openTalks)),
  ];

  // ── One story ─────────────────────────────────────────────
  const drawStory = story => {
    const list = stories[story.level], at = list.indexOf(story), next = list[at + 1] || stories[levels[levels.indexOf(story.level) + 1]]?.[0];
    const text = el("div", { className: "story", lang: "en" });
    const rows = story.lines.map(l => {
      const romaji = explain.romaji(l.ja);
      const box = el("div", { className: "story-line" }, el("p", { className: "story-ja", lang: "ja" }, ...explain.ruby(l.ja)),
        el("div", { className: "story-under" }, el("p", { className: "story-romaji", textContent: romaji }), el("p", { className: "story-en", textContent: l.en }),
          el("div", { className: "sentence-acts" }, speech.button(l.ja), explain.button(l.ja, romaji, l.en))));
      return box;
    });
    text.append(...rows);

    const ways = el("div", { className: "directions", role: "group" }, ...DIRECTIONS.map(([id, name]) => {
      const b = button(name, () => { direction = id; save("story-direction", id); dress(); });
      b.dataset.way = id;
      return b;
    }));
    ways.setAttribute("aria-label", "Reading direction");
    const order = el("p", { className: "hint story-order", textContent: "Start at the top right. Read down, then take the next column to the left." });
    const toggle = (name, key, store) => {
      const b = button(name, () => { shown[key] = !shown[key]; save(store, shown[key]); dress(); }, "quiet loop");
      b.dataset.shows = key;
      return b;
    };
    const english = toggle("English", "en", "story-english"), roman = toggle("Romaji", "romaji", "story-romaji");
    const dress = () => {
      const down = direction === "vertical";
      text.classList.toggle("tategaki", down);
      text.classList.toggle("no-en", !shown.en);
      text.classList.toggle("no-ro", !shown.romaji);
      order.hidden = !down;
      ways.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.way === direction));
      english.setAttribute("aria-pressed", shown.en);
      roman.setAttribute("aria-pressed", shown.romaji);
    };
    dress();

    const listen = button("Listen to the story", async () => {
      if (playing) return quiet();
      const mine = playing = Date.now();
      listen.textContent = "Stop";
      for (const [i, l] of story.lines.entries()) {
        rows[i].classList.add("now");
        rows[i].scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        await speech.say(l.ja);
        rows[i].classList.remove("now");
        if (playing !== mine || !listen.isConnected) break;
        await new Promise(r => setTimeout(r, 350));
        if (playing !== mine || !listen.isConnected) break;
      }
      if (playing === mine) playing = 0;
      listen.textContent = "Listen to the story";
    }, "quiet needs-voice");

    // The end: mark it as read, then move on or answer a few questions.
    const end = el("div", { className: "box story-end", tabIndex: -1 });
    const onward = () => el("div", { className: "acts" }, ...(next ? [button(`Next: ${next.en}`, () => openStory(next), "main")] : []), button("Check yourself", check), button("All stories", () => openStory(null), "quiet"));
    const finish = () => {
      if (done[story.key]) return 0;
      done[story.key] = [progress.today(), null];
      progress.note("stories");
      return progress.give(STORY_XP[story.level]);
    };
    const check = () => {
      quiet();
      finish();
      const pool = [...new Map(story.lines.map((l, i) => [l.en, { ...l, i }])).values()];
      const others = l => shuffle([...pool, ...list.filter(s => s !== story).slice(0, 3).flatMap(s => s.lines)].filter(o => o.en !== l.en && o.ja !== l.ja)).slice(0, 3);
      runner.run(end, shuffle(pool).slice(0, CHECK).map(l => ({ id: `s:${story.key}:${l.i}`, once: true, area: "Reading", item: { ja: l.ja, romaji: explain.romaji(l.ja), en: l.en }, label: "What does this mean?", ja: l.ja, romaji: explain.romaji(l.ja),
        options: [{ text: l.en, right: true }, ...others(l).map(o => ({ text: o.en, right: false }))] })), (stage, score) => {
        done[story.key][1] = Math.max(done[story.key][1] ?? 0, score.percent);
        progress.keep();
        stage.replaceChildren(me().scoreCard(score, `${score.right} of ${score.total} right`, score.percent >= 80 ? "You followed that story well." : "Read it once more with the English on. It gets easier the second time."), onward());
      });
    };
    const drawEnd = xp => end.replaceChildren(...(done[story.key]
      ? [el("div", { className: "score" }, pen(CIRCLE), el("div", {}, el("h4", { textContent: xp ? `Finished, +${xp} XP` : "You've read this one" }), el("p", { textContent: next ? "Read the next one, or check how much you caught." : "That was the last story." }))), onward()]
      : [el("p", { textContent: "Reached the end? No quiz needed. Reading is enough." }), el("div", { className: "acts" }, button("I've read it", () => { quiet(); drawEnd(finish()); end.focus({ preventScroll: true }); }, "main"), button("Check yourself", check))]));
    drawEnd(0);

    return [
      el("div", { className: "tools" }, button("All stories", () => openStory(null), "quiet back"), el("span", { className: "hint", textContent: `${story.level}, story ${at + 1} of ${list.length}` })),
      el("div", { className: "story-title" }, el("h2", { className: "page-title", lang: "ja" }, ...explain.ruby(story.ja)), el("p", { textContent: story.en })),
      el("div", { className: "story-set" }, ways, el("div", { className: "acts" }, english, roman, explain.furiganaButton(), listen)),
      order, text, end,
    ];
  };

  const draw = root => {
    root.classList.add("lessons", "reading");
    if (open) return root.replaceChildren(...drawStory(open));
    root.replaceChildren(switcher("What to read", [["stories", "Short stories"], ["manga", "Manga"], ["other", "Other reading"]], part, v => { part = v; save("reading-part", v); go("reading"); }),
      ...(part === "manga" ? drawManga() : part === "other" ? drawOther() : drawStories()));
  };

  // For the Reading rank: a story you've read is worth 1 phrase, and 5 once you've passed its check.
  const credit = lvl => (lvl === "N5" ? ["Pre-N5", "N5"] : [lvl]).flatMap(l => stories[l]).reduce((n, s) => n + (done[s.key] ? done[s.key][1] >= 80 ? 5 : 1 : 0), 0);
  return { draw, problems, stories, credit, home: () => { open = null; quiet(); } };
};
