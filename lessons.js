// The Lessons tab: the list of phases, each lesson's page, its practice and its test.
// The lessons themselves are in the lessons folder, one file per phase.
//
// To add a phase: copy a file in lessons/, change its first # line, and add a
// <script> line for it in index.html. Nothing in this file needs to change.

window.makeLessons = ({ $, el, load, save, play, pen, CIRCLE, FLOWER, sameSpelling, shuffle, showTop }) => {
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
        const [id, jlpt, minutes, title] = cells(line.slice(3));
        lesson = { id: Number(id), jlpt, minutes, title, phase, needs: [], review: null, learn: "", understand: "", items: [], questions: [], apply: null };
        if (!phase || !lesson.id || !title || byId.has(lesson.id)) { problems.push(`This lesson was skipped. Check that its number is new and all four parts are there: ${line}`); lesson = null; continue; }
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
        lesson.questions.push({ ask, options });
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
  const notes = load("lessons-notes", {});     // lesson number → what you wrote in Apply
  let openLesson = byId.has(load("lesson-open", null)) ? load("lesson-open", null) : null;
  let openPhases = load("phases-open", null);  // phase numbers left open
  let level = load("lessons-level", "All");
  let romajiOn = load("lessons-romaji", true) !== false;
  const nextLesson = () => all.find(l => !done.has(l.id));
  const setDone = (id, on) => { on ? done.add(id) : done.delete(id); save("lessons-done", [...done]); };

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
  const line = (ja, romaji, en, tag = "div") => el(tag, { className: "turn" },
    el("b", { lang: "ja", textContent: ja }), ...(romaji ? [el("i", { textContent: romaji })] : []), ...(en ? [el("span", { textContent: en })] : []));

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

    const levels = el("div", { className: "levels", role: "group" }, ...["All", "N5", "N4", "N3", "N2", "N1"].map(l => {
      const b = el("button", { textContent: l, onclick: () => { level = l; save("lessons-level", l); draw(root); } });
      b.setAttribute("aria-pressed", l === level);
      return b;
    }));
    levels.setAttribute("aria-label", "Show lessons for a JLPT level");

    const blocks = phases.map(phase => {
      const shown = phase.lessons.filter(l => level === "All" || l.jlpt === level);
      if (!shown.length) return null;
      const strip = el("span", { className: "strip" });
      strip.setAttribute("aria-hidden", "true");
      const tally = el("span", { className: "phase-tally" });
      refreshers.push(() => {
        strip.replaceChildren(...phase.lessons.map(l => el("span", { className: done.has(l.id) ? "on" : "" })));
        tally.textContent = `${phase.lessons.filter(l => done.has(l.id)).length} of ${phase.lessons.length}`;
      });
      const box = el("details", { className: "phase", open: level !== "All" || openPhases.includes(String(phase.number)) },
        el("summary", {}, el("span", { className: "phase-name" }, el("b", { textContent: `Phase ${phase.number}` }), el("span", { textContent: phase.title })), strip, tally),
        el("p", { textContent: `${phase.level}. ${phase.intro}` }),
        el("div", { className: "lesson-grid" }, ...shown.map(l => {
          const row = el("div", { className: "lesson" });
          const mark = () => row.classList.toggle("done", done.has(l.id));
          row.append(stamp(l, () => { mark(); refresh(); }),
            el("button", { className: "lesson-open", onclick: () => show(l.id) }, el("span", { textContent: l.title }), el("small", { textContent: l.jlpt })));
          mark();
          return row;
        })));
      box.addEventListener("toggle", () => {
        if (level !== "All") return;
        openPhases = openPhases.filter(n => n !== String(phase.number)).concat(box.open ? String(phase.number) : []);
        save("phases-open", openPhases);
      });
      return box;
    }).filter(Boolean);

    root.replaceChildren(hero, el("div", { className: "tools" }, el("div", {}, counts, el("p", { className: "hint", textContent: "Tap a number to cross that lesson off, in any order." })), levels), ...blocks);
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
  const make = {
    toEnglish: item => ({ item, label: "What does this mean?", ja: item.ja, romaji: item.romaji,
      options: [item, ...others(item, "en")].map((o, i) => ({ text: o.en, right: !i })) }),
    toJapanese: item => ({ item, label: "How do you say this in Japanese?", prompt: item.en,
      options: [item, ...others(item, "ja")].map((o, i) => ({ text: o.ja, romaji: o.romaji, right: !i, ja: true })) }),
    gap: item => ({ item, label: "Fill in the blank", ja: item.gap, prompt: item.en,
      options: item.choices.map((text, i) => ({ text, romaji: item.choicesRomaji?.[i], right: !i, ja: true })) }),
    type: item => ({ item, label: "Type this in Japanese or romaji", prompt: item.en, typed: true }),
    idea: q => ({ label: q.ask, options: q.options.map((text, i) => ({ text, right: !i })) }),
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
    return deal(earlier.length ? [...earlier, ...shuffle(lesson.items).slice(0, 3)] : lesson.items, ["toEnglish", "toJapanese", "type"], 8);
  };
  const testSet = lesson => {
    const span = covered(lesson);
    const ideas = [...lesson.questions, ...shuffle(span.flatMap(l => l.questions)).slice(0, span.length ? 4 : 0)].map(make.idea);
    const items = span.length ? [...shuffle(span.flatMap(l => l.items)).slice(0, 9), ...shuffle(lesson.items).slice(0, 2)] : lesson.items;
    return shuffle([...ideas, ...deal(items, ["toJapanese", "toEnglish", "type"], span.length ? 11 : 8)]);
  };

  // Runs a set of questions one at a time inside `box`.
  const run = (box, questions, finished) => {
    let at = 0;
    const results = [];
    const squares = el("div", { className: "steps" });
    squares.setAttribute("aria-hidden", "true");
    const stage = el("div", { className: "stage", tabIndex: -1 });
    const status = el("p", { className: "hint" });
    box.replaceChildren(el("div", { className: "steps-row" }, squares, status), stage);

    const ask = () => {
      const q = questions[at];
      squares.replaceChildren(...questions.map((_, i) => el("span", { className: results[i] === undefined ? (i === at ? "now" : "") : results[i] ? "on" : "off" })));
      status.textContent = `${at + 1} of ${questions.length}`;
      const answerArea = el("div");
      stage.replaceChildren(el("h4", { textContent: q.label }),
        ...(q.ja ? [line(q.ja, q.romaji, "")] : []), ...(q.prompt ? [el("p", { className: "prompt-en", textContent: q.prompt })] : []), answerArea);
      stage.onkeydown = null;

      const settle = (right, note, allowOverride) => {
        results[at] = right;
        play(right ? "right" : "miss");
        stage.onkeydown = null;
        squares.children[at].className = right ? "on" : "off";
        const head = el("b", { textContent: right ? "Right" : "Not quite" });
        const feedback = el("div", { className: "feedback " + (right ? "right" : "miss") }, head, ...(note ? [el("p", { textContent: note })] : []),
          ...(q.item ? [line(q.item.ja, q.item.romaji, q.item.en)] : []));
        feedback.setAttribute("role", "status");
        const go = el("button", { className: "main", textContent: at + 1 < questions.length ? "Next" : "See how you did", onclick: () => { at++; at < questions.length ? ask() : finish(); } });
        const acts = el("div", { className: "acts" }, go);
        if (allowOverride) acts.append(el("button", { className: "quiet", textContent: "My answer means the same", onclick: e => {
          results[at] = true; squares.children[at].className = "on"; head.textContent = "Counted as right"; feedback.className = "feedback right"; e.currentTarget.remove(); go.focus();
        } }));
        answerArea.after(feedback, acts);
        go.focus({ preventScroll: true });
        acts.scrollIntoView({ block: "nearest" });
      };

      if (q.typed) {
        const input = el("input", { type: "text", className: "type-in", autocomplete: "off", autocapitalize: "none", spellcheck: false, enterKeyHint: "done" });
        input.setAttribute("aria-label", "Your answer");
        const form = el("form", { onsubmit: e => {
          e.preventDefault();
          if (!input.value.trim() || input.disabled) return;
          input.disabled = true;
          form.querySelector("button").remove();
          const right = sameSpelling(input.value, q.item.romaji, q.item.ja);
          settle(right, right ? "" : `You wrote: ${input.value.trim()}`, !right);
        } }, input, el("button", { textContent: "Check" }));
        answerArea.append(form);
        input.focus({ preventScroll: true });
      } else {
        const options = shuffle(q.options);
        const buttons = options.map((o, i) => el("button", { onclick: () => {
          buttons.forEach((b, n) => { b.disabled = true; if (options[n].right) b.classList.add("was-right"); });
          if (!o.right) buttons[i].classList.add("was-wrong");
          settle(!!o.right, "");
        } }, el("small", { textContent: i + 1 }), el("span", { className: "turn" }, el(o.ja ? "b" : "span", { lang: o.ja ? "ja" : "en", textContent: o.text }), ...(o.romaji ? [el("i", { textContent: o.romaji })] : []))));
        answerArea.append(el("div", { className: "options" }, ...buttons));
        stage.onkeydown = e => {
          const b = buttons[Number(e.key) - 1];
          if (b && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); b.click(); }
        };
        stage.focus({ preventScroll: true });
      }
    };

    const finish = () => {
      squares.parentElement.remove();
      const right = results.filter(Boolean).length;
      finished(stage, { right, total: questions.length, percent: Math.round(right / questions.length * 100) });
      stage.scrollIntoView({ block: "nearest" });
    };
    ask();
    box.scrollIntoView({ block: "nearest" });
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
        el("p", { textContent: score.percent >= 80 ? "You're ready for the test." : "Another round will help. The questions change each time." }), el("div", { className: "acts" }, practiceStart("Practice again")));
    }) });
    practice.append(el("p", { textContent: "Up to eight mixed questions: choose, translate both ways and fill in blanks. Nothing here is graded." }), practiceStart("Start practice"));

    // Test
    const test = el("div", { className: "box" });
    const testIntro = () => {
      test.replaceChildren(el("p", { textContent: (lesson.review ? `This also covers lessons ${lesson.review[0]} to ${lesson.review[1]}. ` : "") + "Score 80% or more and the lesson is crossed off for you." }),
        ...(best[lesson.id] !== undefined ? [el("p", { className: "hint", textContent: `Your best so far: ${best[lesson.id]}%` })] : []), testStart(best[lesson.id] === undefined ? "Start the test" : "Take it again"));
    };
    const testStart = text => el("button", { className: "main", textContent: text, onclick: () => run(test, testSet(lesson), (stage, score) => {
      const passed = score.percent >= 80;
      best[lesson.id] = Math.max(best[lesson.id] ?? 0, score.percent);
      save("lessons-best", best);
      if (passed) { setDone(lesson.id, true); refresh(); }
      const acts = el("div", { className: "acts" });
      if (passed && after) acts.append(el("button", { className: "main", textContent: `Next: ${after.title}`, onclick: () => show(after.id) }));
      acts.append(testStart("Take it again"));
      if (passed) acts.lastChild.className = "";
      stage.replaceChildren(el("div", { className: "score" }, ...(passed ? [pen(score.percent === 100 ? FLOWER : CIRCLE)] : []),
        el("div", {}, el("h4", { textContent: `${score.right} of ${score.total} right` }),
          el("p", { textContent: passed ? "Passed. This lesson is crossed off." : "You need 80% to pass. Read Understand once more, practice, then try again." }))), acts);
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

    root.replaceChildren(
      el("div", { className: "tools" }, el("button", { className: "quiet back", textContent: "All lessons", onclick: () => show(null) }),
        toggle("Romaji", romajiOn, on => { romajiOn = on; save("lessons-romaji", on); root.classList.toggle("no-romaji", !on); })),
      el("div", { className: "lesson-head" }, head, el("div", {}, el("h2", { textContent: lesson.title }), el("p", { className: "hint", textContent: `Phase ${lesson.phase.number}, ${lesson.jlpt}, about ${lesson.minutes} minutes` }))),
      ...(missing.length ? [el("p", { className: "needs" }, "This builds on ", ...missing.flatMap((l, n) => [n ? ", " : "", el("button", { className: "quiet", textContent: `${l.id}. ${l.title}`, onclick: () => show(l.id) })]), ". You can still go ahead.")] : []),
      step("Learn", el("p", { textContent: lesson.learn }), el("div", { className: "examples" }, ...lesson.items.map(item => line(item.ja, item.romaji, item.en)))),
      step("Understand", el("p", { textContent: lesson.understand })),
      step("Practice", practice), ...apply, step("Mastery test", test),
      el("div", { className: "acts end" }, cross,
        ...(before ? [el("button", { className: "quiet", textContent: "Previous", onclick: () => show(before.id) })] : []),
        ...(after ? [el("button", { className: "quiet", textContent: `Next: ${after.title}`, onclick: () => show(after.id) })] : [])));
    root.classList.toggle("no-romaji", !romajiOn);
    refresh();
  };

  let home;
  const draw = root => {
    home = root;
    root.classList.add("lessons");
    root.classList.remove("no-romaji");
    openLesson && byId.has(openLesson) ? drawLesson(root, byId.get(openLesson)) : drawList(root);
  };
  const show = id => {
    openLesson = id;
    save("lesson-open", id);
    if (id) { const n = String(byId.get(id).phase.number); if (openPhases && !openPhases.includes(n)) { openPhases.push(n); save("phases-open", openPhases); } }
    draw(home);
    showTop();
  };
  return { draw, problems, isOpen: () => !!openLesson, close: () => show(null) };
};
