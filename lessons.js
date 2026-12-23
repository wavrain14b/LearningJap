// The Lessons tab: the list of phases, each lesson's page, its practice and its test.
// The lessons themselves are in the lessons folder, one file per phase.
//
// To add a phase: copy a file in lessons/, change its first # line, and add a
// <script> line for it in index.html. Nothing in this file needs to change.

window.makeLessons = ({ el, load, save, pen, CIRCLE, FLOWER, shuffle, showTop, progress, runner: { run, line } }) => {
  // ── Read the lesson files ─────────────────────────────────
  const problems = [], phases = [], byId = new Map();
  const cells = text => text.split("|").map(part => part.trim());
  const BRACES = /\{([^}]*)\}/;
  {
    let phase, lesson;
    for (const raw of (window.LESSONS || "").split("\n")) {
      const line = raw.trim();
      const after = name => line.slice(name.length).trim();
      if (!line) continue;
      if (line.startsWith("## ")) {
        const [id, jlpt, minutes, title, category = "Grammar"] = cells(line.slice(3));
        lesson = { id: Number(id), jlpt, minutes, title, category, phase, needs: [], review: null, learn: "", understand: "", items: [], questions: [], apply: null };
        if (!phase || !lesson.id || !title || byId.has(lesson.id)) { problems.push(`This lesson was skipped. Check that its number is new and its level, minutes and title are there: ${line}`); lesson = null; continue; }
        phase.lessons.push(lesson);
        byId.set(lesson.id, lesson);
      } else if (line.startsWith("# ")) {
        const [number, level, title, intro] = cells(line.slice(2));
        phase = { number, level, title, intro, lessons: [] };
        phases.push(phase);
      } else if (!lesson) continue;
      else if (line.startsWith("needs:")) lesson.needs = after("needs:").split(",").map(Number).filter(Boolean);
      else if (line.startsWith("review:")) lesson.review = after("review:").split("-").map(Number);
      else if (line.startsWith("learn:")) lesson.learn = after("learn:");
      else if (line.startsWith("understand:")) lesson.understand = after("understand:");
      else if (line.startsWith("- ")) {
        const [ja, romaji, en] = cells(line.slice(2));
        if (!ja || !en) { problems.push(`This example in lesson ${lesson.id} was skipped: ${line}`); continue; }
        const choices = ja.match(BRACES)?.[1].split("/"), choicesRomaji = romaji.match(BRACES)?.[1].split("/");
        lesson.items.push({
          lesson, en, choices, choicesRomaji: choicesRomaji?.length === choices?.length ? choicesRomaji : undefined,
          ja: ja.replace(BRACES, (_, inside) => inside.split("/")[0]),
          gap: ja.replace(BRACES, "＿＿"),
          romaji: romaji.replace(BRACES, "").trim(),
        });
      } else if (line.startsWith("? ")) {
        const [ask, ...options] = cells(line.slice(2));
        if (options.length < 2) { problems.push(`This question in lesson ${lesson.id} was skipped: ${line}`); continue; }
        lesson.questions.push({ ask, options, lesson });
      } else if (line.startsWith("apply:")) {
        const [task, ja, romaji, en] = cells(after("apply:"));
        lesson.apply = { task, ja, romaji, en };
      }
    }
  }
  const all = phases.flatMap(p => p.lessons);

  // ── What you've done, saved on this device ────────────────
  const done = new Set(load("lessons-done", []));
  const best = load("lessons-best", {});       // lesson number → best test score, in percent
  for (const id of done) if (!progress.p.lessons[id]?.last) progress.touchLesson(id);   // so its refresh date can be worked out
  const notes = load("lessons-notes", {});     // lesson number → what you wrote in Apply
  let openLesson = byId.has(load("lesson-open", null)) ? load("lesson-open", null) : null;
  let openPhases = load("phases-open", null);  // phase numbers left open
  const filters = { level: load("lessons-level", "All"), category: load("lessons-category", "All"), state: load("lessons-state", "All"), find: "" };
  let romajiOn = load("lessons-romaji", true) !== false;
  let englishOn = load("lessons-english", true) !== false;
  const nextLesson = () => all.find(l => !done.has(l.id));
  const setDone = (id, on) => { on ? done.add(id) : done.delete(id); save("lessons-done", [...done]); if (on) progress.touchLesson(id); else progress.touchLesson(id, false, true); };
  // Which kind of accuracy a lesson counts toward on your profile.
  const AREA = { Counting: "Vocabulary", "Dates and time": "Vocabulary", Vocabulary: "Vocabulary", Adjectives: "Vocabulary", Verbs: "Vocabulary", Conversation: "Reading", Reading: "Reading" };
  const areaOf = lesson => AREA[lesson.category] || "Grammar";

  // ── Small pieces ──────────────────────────────────────────
  // The numbered square. Tapping it crosses the lesson off with a red circle.
  const stamp = (lesson, changed) => {
    const b = el("button", { className: "stamp" }, el("span", { textContent: lesson.id }));
    const draw = () => {
      const on = done.has(lesson.id);
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", `${on ? "Crossed off" : "Cross off"} lesson ${lesson.id}, ${lesson.title}`);
      b.title = on ? "Tap to undo" : "Tap to cross off";
      b.querySelector("svg")?.remove();
      if (on) b.append(pen(CIRCLE));
    };
    b.onclick = () => { setDone(lesson.id, !done.has(lesson.id)); draw(); changed?.(); };
    b.refresh = draw;
    draw();
    return b;
  };

  // ── The list of phases ────────────────────────────────────
  const drawList = root => {
    const next = nextLesson();
    openPhases ??= [String((next || all[0]).phase.number)];
    const counts = el("p", { className: "tally" }), refreshers = [];
    const refresh = () => { counts.textContent = `${done.size ? all.filter(l => done.has(l.id)).length : 0} of ${all.length} crossed off`; refreshers.forEach(f => f()); };

    const hero = el("div", { className: "next" });
    refreshers.push(() => {
      const up = nextLesson();
      hero.replaceChildren(...(up ? [
        el("div", {}, el("p", { textContent: done.size ? "Next up" : "Start here" }), el("h2", { textContent: `${up.id}. ${up.title}` }), el("p", { textContent: `${up.jlpt}, about ${up.minutes} minutes` })),
        el("button", { className: "main", textContent: "Open lesson", onclick: () => show(up.id) }),
      ] : [el("div", {}, el("h2", { textContent: "Every lesson is crossed off" }), el("p", { textContent: "Retake lesson 200 now and then. The questions change every time." }))]));
    });

    // Filters. Typing redraws only the lessons, so the cursor stays in the box.
    const kinds = [...new Set(all.map(l => l.category))], menu = (label, key, options) => {
      if (!options.some(o => o[0] === filters[key])) filters[key] = "All";
      const box = el("select", { onchange: () => { filters[key] = box.value; save("lessons-" + key, box.value); fill(); } },
        ...options.map(([value, text]) => el("option", { value, textContent: text, selected: value === filters[key] })));
      return { box, node: el("label", {}, el("span", { textContent: label }), box) };
    };
    const find = el("input", { type: "search", id: "find", value: filters.find, placeholder: "Try a word, a topic or a number", autocomplete: "off", autocapitalize: "none", spellcheck: false, oninput: () => { filters.find = find.value; fill(); } });
    const menus = [menu("JLPT level", "level", [["All", "All"], ...["N5", "N4", "N3", "N2", "N1"].filter(l => all.some(x => x.jlpt === l)).map(l => [l, `${l} (${all.filter(x => x.jlpt === l).length})`])]),
      menu("Category", "category", [["All", "All"], ...kinds.map(k => [k, `${k} (${all.filter(x => x.category === k).length})`])]),
      menu("Completion", "state", [["All", "All"], ["open", "Not crossed off"], ["done", "Crossed off"], ["again", "Due for a refresh"]])];
    const heading = el("h2"), clear = el("button", { className: "quiet", textContent: "Clear filters", onclick: () => {
      Object.assign(filters, { level: "All", category: "All", state: "All", find: "" });
      ["level", "category", "state"].forEach(k => save("lessons-" + k, "All"));
      find.value = ""; menus.forEach(m => m.box.selectedIndex = 0); fill(); find.focus();
    } });
    const matches = l => {
      if (filters.level !== "All" && l.jlpt !== filters.level) return false;
      if (filters.category !== "All" && l.category !== filters.category) return false;
      if (filters.state === "open" && done.has(l.id) || filters.state === "done" && !done.has(l.id) || filters.state === "again" && !(done.has(l.id) && progress.lessonDueIn(l.id) <= 0)) return false;
      const q = filters.find.normalize("NFKC").trim().toLowerCase().replace(/^lesson\s+/, "");
      return !q || (/^\d+$/.test(q) ? l.id === Number(q) : [l.title, l.category, l.learn, ...l.items.flatMap(i => [i.ja, i.en, i.romaji])].some(t => t.toLowerCase().includes(q)));
    };
    const hint = el("p", { className: "hint", textContent: "Tap a number to cross that lesson off, in any order. XP comes from passing its test." });
    const list = el("div", { className: "phases" });

    let phaseMarks = [];
    const fill = () => {
      const filtered = filters.level !== "All" || filters.category !== "All" || filters.state !== "All" || !!filters.find.trim();
      const found = all.filter(matches);
      heading.textContent = filtered ? `Showing ${found.length} of ${all.length}` : "All lessons";
      clear.hidden = !filtered;
      phaseMarks = [];
      list.replaceChildren(...phases.map(phase => {
        const shown = phase.lessons.filter(l => found.includes(l));
        if (!shown.length) return null;
        const strip = el("span", { className: "strip" });
        strip.setAttribute("aria-hidden", "true");
        const tally = el("span", { className: "phase-tally" });
        phaseMarks.push(() => {
          strip.replaceChildren(...phase.lessons.map(l => el("span", { className: done.has(l.id) ? "on" : "" })));
          tally.textContent = `${phase.lessons.filter(l => done.has(l.id)).length} of ${phase.lessons.length}`;
        });
        const box = el("details", { className: "phase", open: filtered || openPhases.includes(String(phase.number)) },
          el("summary", {}, el("span", { className: "phase-name" }, el("b", { textContent: `Phase ${phase.number}` }), el("span", { textContent: phase.title })), strip, tally),
          ...(filtered ? [] : [el("p", { textContent: `${phase.level}. ${phase.intro}` })]),
          el("div", { className: "lesson-grid" }, ...shown.map(l => {
            const row = el("div", { className: "lesson" });
            const mark = () => row.classList.toggle("done", done.has(l.id));
            row.append(stamp(l, () => { mark(); refresh(); }),
              el("button", { className: "lesson-open", onclick: () => show(l.id) }, el("span", { textContent: l.title }), el("small", { textContent: l.jlpt })));
            mark();
            return row;
          })));
        box.addEventListener("toggle", () => {
          if (filtered) return;
          openPhases = openPhases.filter(n => n !== String(phase.number)).concat(box.open ? String(phase.number) : []);
          save("phases-open", openPhases);
        });
        return box;
      }).filter(Boolean));
      if (!found.length) list.append(el("p", { textContent: filters.state === "again" ? "No crossed-off lesson is due for a refresh yet. The first one comes a week after you finish it." : "No lesson matches. Try fewer filters, or an English word like “food”." }));
      phaseMarks.forEach(f => f());
    };
    refreshers.push(() => phaseMarks.forEach(f => f()));

    root.replaceChildren(hero, el("section", { className: "finder" }, el("h2", { textContent: "Find a lesson" }), el("div", { className: "filters" }, el("label", { className: "wide-field" }, el("span", { textContent: "Search" }), find), ...menus.map(m => m.node))),
      el("section", {}, el("div", { className: "section-head" }, heading, clear, counts), hint, list));
    fill();
    refresh();
  };

  // ── Questions ─────────────────────────────────────────────
  // Wrong options come from the same lesson, close in length so the right one doesn't stand out.
  const others = (item, field) => {
    const seen = new Set([item[field]]), near = [], add = list => {
      for (const o of list) if (o.en !== item.en && o.ja !== item.ja && !seen.has(o[field])) { seen.add(o[field]); near.push(o); }
    };
    add(item.lesson.items);
    if (near.length < 3) add(item.lesson.phase.lessons.flatMap(l => l.items));
    return shuffle(near.sort((a, b) => Math.abs(a[field].length - item[field].length) - Math.abs(b[field].length - item[field].length)).slice(0, 5)).slice(0, 3);
  };
  const about = item => ({ why: item.lesson.understand, item, id: `l:${item.lesson.id}:${item.ja}`, area: areaOf(item.lesson), lesson: item.lesson.id });
  const make = {
    toEnglish: item => ({ ...about(item), label: "What does this mean?", ja: item.ja, romaji: item.romaji,
      options: [item, ...others(item, "en")].map((o, i) => ({ text: o.en, right: !i })) }),
    toJapanese: item => ({ ...about(item), label: "How do you say this in Japanese?", prompt: item.en,
      options: [item, ...others(item, "ja")].map((o, i) => ({ text: o.ja, romaji: o.romaji, right: !i, ja: true })) }),
    gap: item => ({ ...about(item), label: "Fill in the blank", ja: item.gap, prompt: item.en,
      options: item.choices.map((text, i) => ({ text, romaji: item.choicesRomaji?.[i], right: !i, ja: true })) }),
    type: item => ({ ...about(item), label: "Type this in Japanese or romaji", prompt: item.en, typed: true }),
    idea: q => ({ id: `i:${q.lesson.id}:${q.ask}`, area: areaOf(q.lesson), lesson: q.lesson.id, label: q.ask, options: q.options.map((text, i) => ({ text, right: !i })) }),
  };
  const canType = item => item.romaji && item.romaji.length <= 26 && /^[a-z' ,.?!-]+$/i.test(item.romaji);

  // Deal out question kinds in turn, using every example once before repeating any.
  const deal = (items, kinds, count) => {
    const out = [], left = shuffle(items);
    let k = 0;
    while (out.length < count && left.length) {
      const item = left.shift(), wanted = [...kinds.slice(k % kinds.length), ...kinds.slice(0, k % kinds.length)];
      const kind = item.choices ? "gap" : wanted.find(name => name !== "type" || canType(item));
      out.push(make[kind](item));
      k++;
    }
    return out;
  };
  const covered = lesson => lesson.review ? all.filter(l => l.id >= lesson.review[0] && l.id <= lesson.review[1] && l !== lesson) : [];
  const practiceSet = lesson => {
    const earlier = shuffle(covered(lesson).flatMap(l => l.items)).slice(0, 5);
    // About a quarter comes from lessons you finished before, so old material stays alive.
    if (!earlier.length) {
      const old = shuffle(all.filter(l => l !== lesson && done.has(l.id)).flatMap(l => l.items)).slice(0, 2);
      return shuffle([...deal(lesson.items, ["toEnglish", "toJapanese", "type"], 8 - old.length), ...deal(old, ["toJapanese", "type"], 2)]);
    }
    return deal([...earlier, ...shuffle(lesson.items).slice(0, 3)], ["toEnglish", "toJapanese", "type"], 8);
  };
  const testSet = lesson => {
    const span = covered(lesson);
    const ideas = [...lesson.questions, ...shuffle(span.flatMap(l => l.questions)).slice(0, span.length ? 4 : 0)].map(make.idea);
    const items = span.length ? [...shuffle(span.flatMap(l => l.items)).slice(0, 9), ...shuffle(lesson.items).slice(0, 2)] : lesson.items;
    return shuffle([...ideas, ...deal(items, ["toJapanese", "toEnglish", "type"], span.length ? 11 : 8)]);
  };

  // ── One lesson's page ─────────────────────────────────────
  const drawLesson = (root, lesson) => {
    const i = all.indexOf(lesson), after = all[i + 1], before = all[i - 1];
    const toggle = (text, on, change) => {
      const b = el("button", { className: "quiet loop", textContent: text });
      b.setAttribute("aria-pressed", on);
      b.onclick = () => { on = !on; b.setAttribute("aria-pressed", on); change(on); };
      return b;
    };
    const cross = el("button", { className: "main" });
    const head = stamp(lesson, () => refresh());
    const refresh = () => { head.refresh(); cross.textContent = done.has(lesson.id) ? "Undo cross off" : "Cross off this lesson"; cross.className = done.has(lesson.id) ? "" : "main"; };
    cross.onclick = () => { setDone(lesson.id, !done.has(lesson.id)); refresh(); };

    const missing = lesson.needs.map(id => byId.get(id)).filter(l => l && !done.has(l.id));
    const step = (title, ...kids) => el("section", { className: "step" }, el("h3", { textContent: title }), ...kids);

    // Practice
    const practice = el("div", { className: "box" });
    const practiceStart = text => el("button", { className: "main", textContent: text, onclick: () => run(practice, practiceSet(lesson), (stage, score) => {
      stage.replaceChildren(el("h4", { textContent: `${score.right} of ${score.total} right` }),
        el("p", { textContent: score.percent >= 80 ? "You're ready for the test." : "Another round will help. The questions change each time." }), ...(score.right < score.total ? [el("p", { className: "hint", textContent: "What you missed is saved in your Review." })] : []), el("div", { className: "acts" }, practiceStart("Practice again")));
    }, { retry: true }) });
    practice.append(el("p", { textContent: "Up to eight mixed questions, some from lessons you finished earlier. What you miss is asked once more at the end." }), practiceStart("Start practice"));

    // Test
    const test = el("div", { className: "box" });
    const testIntro = () => {
      test.replaceChildren(el("p", { textContent: (lesson.review ? `This also covers lessons ${lesson.review[0]} to ${lesson.review[1]}. ` : "") + "Score 80% or more and the lesson is crossed off for you. Passing earns 40 XP, and 100% earns 60." }),
        ...(best[lesson.id] !== undefined ? [el("p", { className: "hint", textContent: `Your best so far: ${best[lesson.id]}%` })] : []), testStart(best[lesson.id] === undefined ? "Start the test" : "Take it again"));
    };
    const testStart = text => el("button", { className: "main", textContent: text, onclick: () => run(test, testSet(lesson), (stage, score) => {
      const passed = score.percent >= 80;
      best[lesson.id] = Math.max(best[lesson.id] ?? 0, score.percent);
      save("lessons-best", best);
      if (passed) { progress.enroll(lesson.items.map(i => `l:${lesson.id}:${i.ja}`)); progress.touchLesson(lesson.id, true); setDone(lesson.id, true); refresh(); }
      progress.passLesson(lesson.id, score.percent);
      const acts = el("div", { className: "acts" });
      if (passed && after) acts.append(el("button", { className: "main", textContent: `Next: ${after.title}`, onclick: () => show(after.id) }));
      acts.append(testStart("Take it again"));
      if (passed) acts.lastChild.className = "";
      stage.replaceChildren(el("div", { className: "score" }, ...(passed ? [pen(score.percent === 100 ? FLOWER : CIRCLE)] : []),
        el("div", {}, el("h4", { textContent: `${score.right} of ${score.total} right` }),
          el("p", { textContent: passed ? "Passed. This lesson is crossed off, and its words start coming back in Review tomorrow." : "You need 80% to pass. Read Understand once more, practice, then try again." }))), acts);
    }) });
    testIntro();

    // Apply
    const apply = [];
    if (lesson.apply) {
      const own = el("textarea", { id: "apply-" + lesson.id, rows: 3, value: notes[lesson.id] || "", spellcheck: false });
      own.setAttribute("aria-label", "Your sentence");
      own.oninput = () => { own.value.trim() ? notes[lesson.id] = own.value : delete notes[lesson.id]; save("lessons-notes", notes); };
      const model = el("div", { hidden: true, className: "feedback" }, line(lesson.apply.ja, lesson.apply.romaji, lesson.apply.en));
      const reveal = el("button", { textContent: "Show an example answer", onclick: () => { model.hidden = !model.hidden; reveal.textContent = model.hidden ? "Show an example answer" : "Hide the example"; } });
      apply.push(step("Apply", el("p", { textContent: lesson.apply.task }), own, reveal, model));
    }

    // Explaining something yourself shows what you haven't understood yet.
    const idea = el("p", { textContent: lesson.understand }), key = "own-" + lesson.id;
    const mine = el("textarea", { rows: 3, value: notes[key] || "", spellcheck: false, placeholder: "For example: you use this when…" });
    mine.setAttribute("aria-label", "Your explanation");
    mine.oninput = () => { mine.value.trim() ? notes[key] = mine.value : delete notes[key]; save("lessons-notes", notes); };
    const compare = el("button", { textContent: "Compare with the explanation", onclick: () => { idea.hidden = false; compare.hidden = true; } });
    const explain = el("button", { textContent: "Hide it and explain it yourself", onclick: () => { idea.hidden = true; mine.hidden = compare.hidden = false; explain.hidden = true; mine.focus(); } });
    mine.hidden = !notes[key];
    compare.hidden = true;

    const english = toggle("English", englishOn, on => { englishOn = on; save("lessons-english", on); root.classList.toggle("no-english", !on); });
    english.title = "Turn this off to guess each meaning first. Tap a line to see it.";
    root.replaceChildren(
      el("div", { className: "tools" }, el("button", { className: "quiet back", textContent: "All lessons", onclick: () => show(null) }),
        el("div", {}, toggle("Romaji", romajiOn, on => { romajiOn = on; save("lessons-romaji", on); root.classList.toggle("no-romaji", !on); }), english)),
      el("div", { className: "lesson-head" }, head, el("div", {}, el("h2", { textContent: lesson.title }), el("p", { className: "hint", textContent: `Phase ${lesson.phase.number}, ${lesson.jlpt}, ${lesson.category.toLowerCase()}, about ${lesson.minutes} minutes` }))),
      ...(missing.length ? [el("p", { className: "needs" }, "This builds on ", ...missing.flatMap((l, n) => [n ? ", " : "", el("button", { className: "quiet", textContent: `${l.id}. ${l.title}`, onclick: () => show(l.id) })]), ". You can still go ahead.")] : []),
      step("Learn", el("p", { textContent: lesson.learn }), el("div", { className: "examples" }, ...lesson.items.map(item => { const l = line(item.ja, item.romaji, item.en); l.addEventListener("click", () => l.classList.toggle("seen")); return l; }))),
      step("Understand", idea, explain, mine, compare),
      step("Practice", practice), ...apply, step("Mastery test", test),
      el("div", { className: "acts end" }, cross,
        ...(before ? [el("button", { className: "quiet", textContent: "Previous", onclick: () => show(before.id) })] : []),
        ...(after ? [el("button", { className: "quiet", textContent: `Next: ${after.title}`, onclick: () => show(after.id) })] : [])));
    root.classList.toggle("no-romaji", !romajiOn);
    root.classList.toggle("no-english", !englishOn);
    refresh();
  };

  let home;
  const draw = root => {
    home = root;
    root.classList.add("lessons");
    root.classList.remove("no-romaji", "no-english");
    openLesson && byId.has(openLesson) ? drawLesson(root, byId.get(openLesson)) : drawList(root);
  };
  const show = id => {
    openLesson = id;
    save("lesson-open", id);
    if (id) { const n = String(byId.get(id).phase.number); if (openPhases && !openPhases.includes(n)) { openPhases.push(n); save("phases-open", openPhases); } }
    draw(home);
    showTop();
  };
  
  // Finds a lesson question again from the id it was remembered under.
  const find = id => {
    const [, kind, number, text] = id.match(/^([li]):(\d+):(.*)$/s) || [], lesson = byId.get(Number(number));
    const item = lesson && (kind === "l" ? lesson.items.find(i => i.ja === text) : lesson.questions.find(q => q.ask === text));
    if (!item) return null;
    return { lesson, item, make: () => kind === "i" ? make.idea(item) : deal([item], shuffle(["toEnglish", "toJapanese", "type"]), 1)[0] };
  };
  return { draw, problems, isOpen: () => !!openLesson, close: () => show(null), openAt: id => { openLesson = id; save("lesson-open", id); }, all, byId, done, next: nextLesson, areaOf, find, make, deal, practiceSet };
};
