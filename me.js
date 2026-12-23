// Your own pages: Daily, Review and Profile, plus the achievements.

window.makeMe = ({ el, load, save, pen, CIRCLE, FLOWER, shuffle, showTop, progress, runner: { run, line }, lessons, drawing, LEVELS, kana, kanji, grammar, phrases, cardById, optionsFor, isRight, similar, go, headerChanged }) => {
  const p = progress.p;
  const button = (textContent, onclick, className = "") => el("button", { textContent, onclick, className });
  const count = (n, one, many = one + "s") => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
  const head = (title, ...rest) => el("div", { className: "section-head" }, el("h2", { textContent: title }), ...rest);
  const kanaCards = [...kana.hiragana, ...kana.katakana].flatMap(s => s.groups).flatMap(g => g.cards);
  const PASS = 80;
  const passed = l => (p.levels[l] || 0) >= PASS;
  const currentLevel = () => LEVELS.find(l => !passed(l)) || "N1";

  // ── Making questions ──────────────────────────────────────
  // Three wrong options from `pool`, close in length and without sharing a main word.
  const choose = (card, pool, field, as = text => ({ text })) => {
    const taken = [card], near = shuffle(pool).sort((a, b) => Math.abs(a[field].length - card[field].length) - Math.abs(b[field].length - card[field].length));
    for (const strict of [true, false]) for (const o of shuffle(near.slice(0, 24)).concat(near.slice(24))) {
      if (taken.length === 4) break;
      if (taken.some(t => t[field] === o[field]) || (strict && similar(o.meaning, card.meaning))) continue;
      taken.push(o);
    }
    return taken.map((o, i) => ({ ...as(o[field], o), right: !i }));
  };
  const asItem = c => c.kanji ? { ja: c.show, romaji: c.all.join(", "), en: c.meaning } : c.kind ? { ja: c.show, romaji: c.romaji, en: c.meaning } : { ja: c.show, romaji: c.answers[0], en: c.note || "" };
  const areaOf = c => c.kanji ? "Kanji" : c.kind === "grammar" ? "Grammar" : c.kind ? "Reading" : c.id.startsWith("mine:") ? "Vocabulary" : "Kana";
  const readIt = c => ({ id: c.id, area: areaOf(c), item: asItem(c), typed: true, check: text => isRight(c, text), ja: c.show,
    label: c.kanji ? "Type one reading of this kanji" : c.kind ? "Type how you read this" : "Type how you read this" });
  const meanIt = c => ({ id: c.id, area: areaOf(c), item: asItem(c), ja: c.show, romaji: c.kanji ? "" : c.romaji, label: c.kind === "grammar" ? "What does this pattern mean?" : "What does this mean?",
    options: c.kanji ? choose(c, kanji[levelOf(c)], "meaning") : optionsFor(c).map(id => ({ text: cardById.get(id).meaning, right: id === c.id })) });
  const levelOf = c => LEVELS.find(l => kanji[l].includes(c));
  const drawIt = (char, mode = "memory") => {
    const c = cardById.get("k:" + char) || kanaCards.find(k => k.show === char);
    if (!c) return null;
    const script = c.kanji ? "" : kana.katakana.some(s => s.groups.some(g => g.cards.includes(c))) ? "katakana" : "hiragana";
    return { id: "w:" + char, area: "Writing", draw: char, mode, item: asItem(c), label: mode === "trace" ? "Trace it, one stroke at a time" : c.kanji ? "Draw this kanji from memory" : `Draw this in ${script}`, prompt: mode === "trace" ? "" : c.kanji ? `${c.meaning} (${c.under.join(", ")})` : c.answers[0] };
  };
  // Any remembered question, made fresh. Null if the card was since edited away.
  const question = id => {
    if (id.startsWith("w:")) return drawIt(id.slice(2));
    if (/^[li]:\d/.test(id)) return lessons.find(id)?.make() ?? null;
    const c = cardById.get(id);
    if (!c) return null;
    if (c.kanji) return Math.random() < .5 ? readIt(c) : meanIt(c);
    return c.kind ? meanIt(c) : readIt(c);
  };
  // What to show for it in a list.
  const describe = id => {
    if (id.startsWith("w:")) { const q = drawIt(id.slice(2)); return q && { ja: q.item.ja, en: q.item.en || q.item.romaji, from: "Drawing" }; }
    const found = /^[li]:\d/.test(id) && lessons.find(id);
    if (found) return { ja: found.item.ja || "", en: found.item.en || found.item.ask, lesson: found.lesson, from: `Lesson ${found.lesson.id}: ${found.lesson.title}` };
    const c = cardById.get(id);
    return c ? { ...asItem(c), en: asItem(c).en || c.answers[0], from: { Kana: "Kana", Kanji: "Kanji", Grammar: "Grammar", Reading: "Phrases", Vocabulary: "My cards" }[areaOf(c)] } : null;
  };

  // The page a set of questions runs on. `done(stage, score, again)` fills in the ending.
  const session = (root, title, questions, back, done, options) => {
    const box = el("div", { className: "box" });
    root.replaceChildren(el("div", { className: "tools" }, button(back.text, back.go, "quiet back")), el("h2", { className: "page-title", textContent: title }), box);
    showTop();
    run(box, questions, done, options);
  };
  const scoreCard = (score, title, text) => el("div", { className: "score" }, ...(score.percent >= PASS ? [pen(score.percent === 100 ? FLOWER : CIRCLE)] : []),
    el("div", {}, el("h4", { textContent: title }), el("p", { textContent: text })));

  // ── Daily ─────────────────────────────────────────────────
  // The five together take about 5 to 10 minutes.
  const DAILIES = [["kanji", "Kanji of the day", 2], ["word", "Word of the day", 1], ["sentence", "Sentence of the day", 1], ["grammar", "Grammar of the day", 2], ["challenge", "Daily challenge", 3]];
  const DAILY_XP = 15, ALL_FIVE_XP = 25;

  const flat = s => { let h = 7; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 2654435761); h ^= h >>> 15; return Math.imul(h, 2246822519) >>> 0; };   // a fixed "random" order
  // Cuts a Japanese sentence into words by lining it up with its romaji, which has spaces.
  // Kana must match their sound; a kanji can take a few letters. Returns [] if they don't line up.
  const sounds = new Map([...kanaCards.map(c => [c.show, [c.answers[0]]]), ["は", ["ha", "wa"]], ["へ", ["he", "e"]], ["を", ["o", "wo"]], ["ヲ", ["o", "wo"]], ["ん", ["n'", "n", "m"]], ["ン", ["n'", "n", "m"]],
    ..."ティti ディdi チェche ジェje シェshe ファfa フィfi フェfe フォfo ウェwe ウィwi ウォwo".split(" ").map(t => [t.slice(0, 2), [t.slice(2)]])]);
  const pieces = (japanese, romaji) => {
    const ja = [...japanese.replace(/[。、．，？！?!「」『』…\s]/g, "")], ro = romaji.toLowerCase().replace(/[^a-z0-9' -]/g, "").trim().replace(/\s+/g, " "), known = new Map();
    const walk = (i, j) => {   // best way to match ja from i with ro from j: [cost, cuts]
      if (i === ja.length) return j === ro.length ? [0, []] : null;
      if (j >= ro.length) return null;
      const at = i * 1000 + j;
      if (known.has(at)) return known.get(at);
      let best = null;
      const step = (chars, letters, cost) => {
        let to = j + letters, cut = false;
        if (ro[to] === " ") { to++; cut = true; }
        const rest = walk(i + chars, to);
        if (rest && (!best || rest[0] + cost < best[0])) best = [rest[0] + cost, cut ? [i + chars, ...rest[1]] : rest[1]];
      };
      const pair = ja[i] + (ja[i + 1] ?? "");
      if (sounds.has(pair) && ja[i + 1]) for (const r of sounds.get(pair)) if (ro.startsWith(r, j)) step(2, r.length, 0);
      if (sounds.has(ja[i])) for (const r of sounds.get(ja[i])) { if (ro.startsWith(r, j)) step(1, r.length, 0); }
      else if ("っッ".includes(ja[i])) { if (ro[j] === ro[j + 1] || ro.startsWith("tch", j)) step(1, 1, 0); }
      else if (ja[i] === "ー") { if (/[aeiou-]/.test(ro[j])) step(1, 1, 0); step(1, 0, 1); }
      else for (let n = 1; n <= 7 && ro[j + n - 1] && ro[j + n - 1] !== " "; n++) step(1, n, (n - 2.6) ** 2);
      known.set(at, best);
      return best;
    };
    const found = walk(0, 0);
    return found ? [0, ...found[1]].map((from, n, all) => ja.slice(from, all[n + 1] ?? ja.length).join("")) : [];
  };
  const words = (() => {
    const seen = new Set();
    return lessons.all.filter(l => ["Dates and time", "Vocabulary", "Adjectives", "Verbs"].includes(l.category)).flatMap(l => l.items.filter(i =>
      !i.choices && [...i.ja].length <= 8 && i.en.length <= 28 && !/[。？?、～〜]/.test(i.ja) && (l.category !== "Verbs" || i.en.startsWith("to ")) && !seen.has(i.ja) && seen.add(i.ja)))
      .sort((a, b) => LEVELS.indexOf(a.lesson.jlpt) - LEVELS.indexOf(b.lesson.jlpt) || flat(a.ja) - flat(b.ja));   // by level, topics mixed
  })();
  const sentences = phrases.flatMap(t => t.cards).filter(c => !/。./.test(c.show) && !/[～〜]/.test(c.show)).filter(c => { const n = pieces(c.show, c.romaji).length; return n >= 3 && n <= 7; }).sort((a, b) => flat(a.id) - flat(b.id));
  // Easier material first: the level you're on, then the ones above it.
  const upward = make => LEVELS.slice(LEVELS.indexOf(currentLevel())).flatMap(make);
  const POOLS = {
    kanji: () => { const all = upward(l => kanji[l]); return [...all.filter(c => !progress.learned(c.id)), ...all].map(c => c.id); },
    word: () => words.map(w => `l:${w.lesson.id}:${w.ja}`),
    sentence: () => { const max = 26 + LEVELS.indexOf(currentLevel()) * 12; return [...sentences.filter(c => c.romaji.length <= max), ...sentences].map(c => c.id); },
    grammar: () => upward(l => grammar[l]).filter(g => g.examples.length).map(c => c.id),
  };
  const real = { kanji: id => cardById.get(id), word: id => lessons.find(id)?.item, sentence: id => cardById.get(id), grammar: id => cardById.get(id) };
  const daily = () => {
    if (p.daily.day !== progress.today()) p.daily = { day: progress.today(), picks: {}, done: {} };
    for (const kind of Object.keys(POOLS)) if (!p.daily.picks[kind] || !real[kind](p.daily.picks[kind])) {
      const pool = POOLS[kind]();
      if (!pool.some(id => !(p.seen[kind] || []).includes(id))) p.seen[kind] = [];
      p.daily.picks[kind] = pool.find(id => !(p.seen[kind] || []).includes(id));
    }
    progress.keep();
    return p.daily;
  };

  const EVERY = [...lessons.all.flatMap(l => l.items.filter(i => !i.choices)), ...phrases.flatMap(t => t.cards.map(c => ({ ja: c.show, romaji: c.romaji, en: c.meaning })))];
  const using = (text, not) => { const seen = new Set(not); return EVERY.filter(i => i.ja.includes(text) && !seen.has(i.ja) && seen.add(i.ja)).sort((a, b) => a.ja.length - b.ja.length); };
  const study = (label, ...kids) => ({ label, study: el("div", { className: "study" }, ...kids.filter(Boolean)) });
  const examples = list => list.length ? el("div", { className: "examples" }, ...list.map(i => line(i.ja, i.romaji, i.en))) : null;
  const wide = (ja, ...rest) => el("div", { className: "study-top" }, el("b", { className: [...ja].length === 1 ? "genkou" : "", lang: "ja", textContent: ja }), el("div", {}, ...rest));

  const plan = {
    kanji: id => {
      const c = cardById.get(id);
      return [study("Today's kanji", wide(c.show, el("p", { className: "prompt-en", textContent: c.meaning }), el("p", { textContent: `Read as ${c.all.join(", ")}` })), examples(using(c.show, [c.show]).slice(0, 3))),
        drawIt(c.show, "trace"), drawIt(c.show), meanIt(c), readIt(c)];
    },
    word: id => {
      const { item } = lessons.find(id), key = item.ja.replace(/[うくぐすつぬぶむるい]$/, "");
      const card = { ...item, meaning: item.en }, pool = words.map(w => ({ ...w, meaning: w.en })), about = { id, area: "Vocabulary", item };
      return [study("Today's word", wide(item.ja, el("p", { className: "prompt-en", textContent: item.en }), el("p", { textContent: item.romaji })), examples(using([...key].length ? key : item.ja, [item.ja]).filter(i => [...i.ja].length > 4).slice(0, 2))),
        { ...about, label: "What does this mean?", ja: item.ja, options: choose(card, pool, "en") },
        { ...about, label: "How do you say this in Japanese?", prompt: item.en, options: choose(card, pool, "ja", (text, o) => ({ text, romaji: o.romaji, ja: true })) },
        { ...about, label: "Now type it in Japanese or romaji", prompt: item.en, typed: true }];
    },
    sentence: id => {
      const c = cardById.get(id), item = asItem(c), about = { id, area: "Reading", item };
      return [study("Today's sentence", line(c.show, c.romaji, c.meaning), el("p", { className: "hint", textContent: "Say it out loud twice before you go on." })),
        { ...about, label: "Put it in order", prompt: c.meaning, tiles: pieces(c.show, c.romaji) }, { ...readIt(c), label: "Type how you read it" }, meanIt({ ...c, romaji: "" })];
    },
    grammar: id => {
      const c = cardById.get(id), pool = grammar[c.level], about = { id, area: "Grammar" };
      const shown = pool.flatMap(g => g.examples.map(([ja, romaji, en]) => ({ ja, romaji, en, meaning: en }))), own = c.examples.slice(0, 2).map(([ja, romaji, en]) => ({ ja, romaji, en, meaning: en }));
      const tiles = pieces(own[0].ja, own[0].romaji);
      return [study("Today's grammar", line(c.show, c.romaji, c.meaning), el("p", { textContent: `How to build it: ${c.how}` }), examples(c.examples.slice(0, 3).map(([ja, romaji, en]) => ({ ja, romaji, en })))),
        { ...about, item: asItem(c), label: "Which pattern means this?", prompt: c.meaning, options: choose(c, pool, "show", (text, o) => ({ text, romaji: o.romaji, ja: true })) },
        ...own.map(e => ({ ...about, item: e, label: "What does this mean?", ja: e.ja, romaji: e.romaji, options: choose(e, shown, "en") })),
        ...(tiles.length > 2 && tiles.length < 9 ? [{ ...about, item: own[0], label: "Put it in order", prompt: own[0].en, tiles }] : [])];
    },
    challenge: () => {
      const level = currentLevel(), finished = lessons.all.filter(l => lessons.done.has(l.id)), upTo = finished.length ? finished : lessons.all.slice(0, 5);
      const some = (list, n) => shuffle(list).slice(0, n), starter = kanji[level].slice(0, Math.max(20, Object.keys(p.cards).filter(id => id.startsWith("k:")).length + 10));
      const kanaLeft = kanaCards.filter(c => !progress.learned(c.id));
      const list = [...some(progress.due().filter(id => !id.startsWith("w:")), 2).map(question), ...some(kanaLeft, 2).map(readIt), ...some(starter, 2).map(meanIt), ...some(upTo.flatMap(l => l.questions), 1).map(lessons.make.idea),
        ...lessons.deal(some(upTo.flatMap(l => l.items), 6), ["toJapanese", "toEnglish", "type"], 6), ...some(sentences.filter(c => c.romaji.length < 32), 3).map(meanIt)].filter(Boolean);
      const once = list.filter((q, i) => list.findIndex(o => o.id === q.id) === i).slice(0, 10);
      return shuffle(once);
    },
  };

  const startDaily = (root, kind) => {
    const today = daily(), [, title] = DAILIES.find(d => d[0] === kind), id = today.picks[kind];
    session(root, title, plan[kind](id).filter(Boolean), { text: "All dailies", go: () => draw("daily", root) }, (stage, score) => {
      const first = today.done[kind] === undefined && p.daily === today;
      let text = "You've already had today's XP for this one.";
      if (first) {
        today.done[kind] = score.percent;
        if (id) (p.seen[kind] ??= []).push(id);
        (p.days[progress.today()] ??= { answers: 0, xp: 0, daily: 0 }).daily++;
        const all = DAILIES.every(d => today.done[d[0]] !== undefined), bonus = Math.round(DAILY_XP * (1 + 2 * score.percent / 100) / 3) + (all ? ALL_FIVE_XP : 0);
        progress.give(bonus);
        text = all ? `All five done today. That adds ${ALL_FIVE_XP} XP on top.` : score.percent === 100 ? "Full marks earns the most XP." : "The more you get right, the more XP you earn.";
      }
      const next = DAILIES.find(d => today.done[d[0]] === undefined);
      stage.replaceChildren(scoreCard(score, `${score.right} of ${score.total} right`, text), el("div", { className: "acts" },
        next ? button(`Next: ${next[1]}`, () => startDaily(root, next[0]), "main") : button("Back to dailies", () => draw("daily", root), "main"), button("Do it again", () => startDaily(root, kind), "quiet")));
    });
  };

  const drawDaily = root => {
    const today = daily(), left = DAILIES.filter(d => today.done[d[0]] === undefined), minutes = left.reduce((n, d) => n + d[2], 0);
    const c = cardById.get(today.picks.kanji), w = lessons.find(today.picks.word).item, s = cardById.get(today.picks.sentence), g = cardById.get(today.picks.grammar);
    const face = { kanji: [c.show, c.meaning], word: [w.ja, w.en], sentence: [s.show, s.meaning], grammar: [g.show, g.meaning], challenge: ["十問", "Ten mixed questions from what you've studied"] };
    const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    root.replaceChildren(
      el("div", { className: "next" }, el("div", {}, el("p", { textContent: date }), el("h2", { textContent: left.length ? `${left.length === 5 ? "Five" : count(left.length, "thing", "things")} to do, about ${minutes} minutes` : "All five are done" }),
        el("p", { textContent: left.length ? "Finish at least one to keep your streak." : "A new set is ready after midnight." })),
        left.length ? button(left.length === 5 ? "Start" : "Carry on", () => startDaily(root, left[0][0]), "main") : pen(FLOWER)),
      el("div", { className: "dailies" }, ...DAILIES.map(([kind, title, mins]) => {
        const score = today.done[kind], b = el("button", { className: "daily", onclick: () => startDaily(root, kind) },
          el("span", { className: "daily-name" }, el("span", { textContent: title }), el("small", { textContent: score === undefined ? `${mins} min` : `${score}%` }, ...(score === undefined ? [] : [pen(CIRCLE)]))),
          el("b", { lang: "ja", textContent: face[kind][0], className: "size-" + Math.min(4, Math.ceil([...face[kind][0]].length / 3)) }), el("span", { className: "daily-meaning", textContent: face[kind][1] }));
        if (score !== undefined) { b.classList.add("done"); b.setAttribute("aria-label", `${title}, done, ${score}%`); }
        return b;
      })));
  };

  // ── Review ────────────────────────────────────────────────
  const share = id => { const [right, total] = p.cards[id]; return right / total; };
  const weakest = (test, below = .75) => Object.keys(p.cards).filter(id => test(id) && p.cards[id][1] >= 2 && share(id) < below && !progress.learned(id) && describe(id)).sort((a, b) => share(a) - share(b) || p.cards[b][1] - p.cards[a][1]);
  const stale = () => lessons.all.filter(l => lessons.done.has(l.id) && progress.lessonDueIn(l.id) <= 0).sort((a, b) => progress.lessonDueIn(a.id) - progress.lessonDueIn(b.id));
  const dueNow = () => progress.due().filter(id => describe(id));
  // Today's session: what's due, topped up from your weak spots and older lessons.
  const buildReview = () => {
    const ids = [...new Set([...dueNow().slice(0, 20), ...(dueNow().length < 10 ? weakest(() => true).slice(0, 10) : [])])].slice(0, 20);
    const list = ids.map(question).filter(Boolean);
    if (list.length < 10) for (const l of stale().slice(0, 3)) list.push(...lessons.deal(l.items, ["toEnglish", "toJapanese"], 3));
    return shuffle(list.filter((q, i) => list.findIndex(o => o.id === q.id) === i)).slice(0, 20);
  };
  const backToReview = root => ({ text: "Review Center", go: () => draw("review", root) });
  const review = (root, title, questions, after) => session(root, title, questions, backToReview(root), (stage, score) => {
    after?.(score);
    const missed = score.total - score.right, more = dueNow().length;
    stage.replaceChildren(scoreCard(score, `${score.right} of ${score.total} right first time`, missed ? "What you missed comes back soon. The rest waits longer." : "Everything moves to a longer gap."),
      el("div", { className: "acts" }, more ? button(`Keep going, ${more} left`, () => review(root, title, buildReview()), "main") : "", button("Back to Review", () => draw("review", root), more ? "quiet" : "main")));
  }, { retry: true });

  const when = days => days <= 0 ? "Due now" : days === 1 ? "Tomorrow" : `In ${days} days`;
  let showAll = false;
  const drawReview = root => {
    const due = dueNow(), queue = buildReview(), waiting = Object.keys(p.review).filter(id => describe(id)).sort((a, b) => p.review[a].due.localeCompare(p.review[b].due));
    const old = stale(), kan = weakest(id => /^k:|^w:/.test(id)).slice(0, 12), voc = weakest(id => p.cards[id] && (/^[pt]:|^mine:/.test(id) || (id.startsWith("l:") && lessons.areaOf(lessons.find(id)?.lesson || {}) !== "Grammar"))).slice(0, 8), kn = weakest(id => cardById.has(id) && areaOf(cardById.get(id)) === "Kana").slice(0, 12);
    const shaky = lessons.all.filter(l => lessons.areaOf(l) === "Grammar" && p.lessons[l.id]?.total >= 4 && p.lessons[l.id].right / p.lessons[l.id].total < .8).map(l => ({ title: `${l.id}. ${l.title}`, percent: progress.accuracy([p.lessons[l.id].right, p.lessons[l.id].total]), lesson: l }));
    const points = weakest(id => id.startsWith("g:")).map(id => ({ title: `${cardById.get(id).show}: ${cardById.get(id).meaning}`, percent: Math.round(share(id) * 100), id }));
    const concepts = [...shaky, ...points].sort((a, b) => a.percent - b.percent).slice(0, 10);
    const row = (kids, ...acts) => el("div", { className: "review-row" }, el("div", {}, ...kids), ...acts);
    const openLesson = l => button("Open lesson", () => { lessons.openAt(l.id); go("lessons"); }, "quiet");
    const empty = text => el("p", { className: "hint", textContent: text });
    const chips = (ids, title) => el("div", { className: "weak-group" }, head(title, button("Practice these", () => review(root, title, shuffle(ids.map(question).filter(Boolean))), "quiet")),
      el("div", { className: "chips" }, ...ids.map(id => { const d = describe(id); return el("div", { className: "chip" }, el("b", { lang: "ja", textContent: d.ja.replaceAll("//", " ") }), el("span", { textContent: d.en.replaceAll("//", " ") }), el("small", { textContent: `${Math.round(share(id) * 100)}% right` + (id.startsWith("w:") ? ", drawing" : "") })); })));

    const nextDay = waiting.find(id => !due.includes(id));
    root.replaceChildren(
      el("div", { className: "next" }, el("div", {}, el("h2", { textContent: due.length ? `${count(due.length, "question")} due today` : queue.length ? "Nothing is due, but these are shaky" : "Nothing to review yet" }),
        el("p", { textContent: queue.length ? `Today's review has ${count(queue.length, "question")} from what you missed and your weak spots, about ${count(Math.max(1, Math.round(queue.length / 4)), "minute")}.` : nextDay ? `The next one comes back ${when(progress.until(p.review[nextDay].due)).toLowerCase()}.` : "Miss a question anywhere in the app and it shows up here." })),
        ...(queue.length ? [button("Start today's review", () => review(root, "Today's review", buildReview()), "main")] : [])),
      el("section", {}, head("Questions you missed", ...(waiting.length > 8 ? [button(showAll ? "Show fewer" : `Show all ${waiting.length}`, () => { showAll = !showAll; draw("review", root); }, "quiet")] : [])),
        ...(waiting.length ? waiting.slice(0, showAll ? 200 : 8).map(id => { const d = describe(id); return row([...(d.ja ? [el("b", { lang: "ja", textContent: d.ja.replaceAll("//", " ") })] : []), el("span", { textContent: d.en.replaceAll("//", " ") }), el("small", { textContent: `${d.from}. ${when(progress.until(p.review[id].due))}` })], ...(d.lesson ? [openLesson(d.lesson)] : [])); }) : [empty("Nothing waiting. Get one wrong and it lands here.")]),
        empty(`Each time you get one right it waits longer: ${progress.REVIEW_DAYS.slice(0, -1).join(", ")}, then ${progress.REVIEW_DAYS.at(-1)} days. A miss starts it over.`)),
      el("section", {}, head("Lessons to refresh"), ...(old.length ? old.slice(0, 6).map(l => row([el("span", { textContent: `${l.id}. ${l.title}` }), el("small", { textContent: `Last seen ${count(Math.abs(progress.until(p.lessons[l.id].last)), "day")} ago` })],
        button("Refresh", () => review(root, `Refresh: ${l.title}`, lessons.practiceSet(l), score => { if (score.percent >= PASS) progress.touchLesson(l.id, true); })))) : [empty(lessons.done.size ? "None yet. A crossed-off lesson shows up here after a week, then after longer gaps." : "Cross off a lesson and it comes back here after a week.")])),
      el("section", {}, head("What you struggle with"), ...(kn.length ? [chips(kn, "Kana")] : []), ...(kan.length ? [chips(kan, "Kanji")] : []), ...(voc.length ? [chips(voc, "Vocabulary and phrases")] : []),
        ...(kan.length || voc.length || kn.length ? [] : [empty("Nothing stands out yet. Anything you get wrong again and again is listed here.")])),
      el("section", {}, head("Grammar under 80%"), ...(concepts.length ? concepts.map(c => row([el("span", { textContent: c.title }), el("small", { textContent: `${c.percent}% right` })], c.lesson ? openLesson(c.lesson) : button("Practice", () => review(root, "Grammar practice", [question(c.id)]), "quiet"))) : [empty("No weak grammar so far.")])));
  };

  // ── Achievements ──────────────────────────────────────────
  const learnedKanji = () => Object.keys(p.cards).filter(id => id.startsWith("k:") && progress.learned(id)).length;
  const inCategory = c => lessons.all.filter(l => l.category === c);
  const badges = () => {
    const counting = inCategory("Counting"), done = lessons.all.filter(l => lessons.done.has(l.id)).length;
    return [
      { id: "first", icon: "一", name: "First step", what: "Finish your first lesson", now: done, goal: 1 },
      { id: "week", icon: "🌱", name: "One week", what: "Reach a 7-day learning streak", now: progress.bestStreak(), goal: 7 },
      { id: "numbers", icon: "🔢", name: "Number Master", what: "Complete all counting lessons", now: counting.filter(l => lessons.done.has(l.id)).length, goal: counting.length },
      { id: "kana", icon: "あ", name: "Kana Master", what: "Master hiragana and katakana", now: kanaCards.filter(c => progress.learned(c.id)).length, goal: kanaCards.length },
      { id: "kanji", icon: "漢", name: "Kanji Collector", what: "Learn 100 kanji", now: learnedKanji(), goal: 100 },
      { id: "streak", icon: "🔥", name: "Consistency", what: "Reach a 30-day learning streak", now: progress.bestStreak(), goal: 30 },
      ...LEVELS.map(l => ({ id: l, icon: "🏆", name: `${l} Graduate`, what: `Complete the ${l} assessment`, now: p.levels[l] || 0, goal: PASS, percent: true })),
      { id: "all", icon: "🌸", name: "百パーセント", what: `Complete all ${lessons.all.length} lessons`, now: done, goal: lessons.all.length },
    ];
  };

  // Small notes in the corner for XP and achievements.
  const toasts = document.body.appendChild(el("div", { id: "toasts" }));
  toasts.setAttribute("role", "status");
  const toast = (node, time, after) => { toasts.append(node); setTimeout(() => { node.remove(); after?.(); }, time); };
  const waiting = [];   // achievements earned together are shown one after another
  const celebrate = node => { if (node) waiting.push(node); if (waiting.length && !toasts.querySelector(".badge-toast")) toast(waiting.shift(), 3500, celebrate); };
  let gained = 0, timer = 0;
  progress.onGain(amount => {
    gained += amount;
    clearTimeout(timer);
    timer = setTimeout(() => { toasts.querySelector(".xp")?.remove(); toast(el("p", { className: "toast xp", textContent: `+${gained} XP` }), 2600); gained = 0; }, 60);
  });
  let checking = 0;
  const check = () => {
    checking ||= setTimeout(() => {
      checking = 0;
      for (const b of badges()) if (b.now >= b.goal && !p.badges[b.id]) {
        p.badges[b.id] = progress.today();
        progress.keep();
        celebrate(el("div", { className: "toast badge-toast" }, el("span", { className: "badge-icon", lang: "ja", textContent: b.icon }), el("div", {}, el("b", { textContent: b.name }), el("p", { textContent: b.what })), pen(CIRCLE)));
      }
      headerChanged(dueNow().length);
    }, 0);
  };
  progress.onChange(check);

  // ── Level assessments ─────────────────────────────────────
  const assess = (root, level) => {
    const some = (list, n) => shuffle(list).slice(0, n), here = lessons.all.filter(l => l.jlpt === level && l.category !== "Review");
    const pick = [...some(kanji[level], 10).map((c, i) => i < 5 ? meanIt(c) : { ...readIt(c), typed: false, label: "How do you read this kanji?", options: choose({ ...c, reading: c.under.join(", ") }, kanji[level].map(k => ({ ...k, reading: k.under.join(", ") })), "reading") }),
      ...some(grammar[level], 8).map(meanIt), ...some(here.flatMap(l => l.questions), 5).map(lessons.make.idea)];
    pick.push(...lessons.deal(some(here.flatMap(l => l.items), 30), ["toJapanese", "toEnglish"], 30 - pick.length));
    session(root, `${level} assessment`, shuffle(pick), { text: "Profile", go: () => draw("profile", root) }, (stage, score) => {
      const before = p.levels[level] || 0, won = score.percent >= PASS;
      p.levels[level] = Math.max(before, score.percent);
      progress.keep();
      if (won && before < PASS) progress.give(150);
      check();
      stage.replaceChildren(scoreCard(score, `${score.right} of ${score.total} right, ${score.percent}%`, won ? `You passed the ${level} assessment.` : `You need ${PASS}% to pass. What you missed is in your Review.`),
        el("div", { className: "acts" }, button("Back to profile", () => draw("profile", root), "main"), button("Take it again", () => assess(root, level), "quiet")));
    });
  };

  // ── Profile ───────────────────────────────────────────────
  const meter = (now, goal) => { const m = el("span", { className: "meter" }, el("span")); m.firstChild.style.width = `${Math.min(100, now / goal * 100)}%`; m.setAttribute("aria-hidden", "true"); return m; };
  const drawProfile = root => {
    const level = currentLevel(), since = new Date(p.since + "T12:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const name = el("div", { className: "who" }), showName = () => name.replaceChildren(el("h2", { textContent: p.name || "Japanese Learner" }), button("Edit name", editName, "quiet"));
    const editName = () => {
      const input = el("input", { type: "text", className: "type-in", maxLength: 40, value: p.name, placeholder: "Japanese Learner", autocomplete: "off" });
      input.setAttribute("aria-label", "Your name");
      name.replaceChildren(el("form", { onsubmit: e => { e.preventDefault(); p.name = input.value.trim(); progress.keep(); showName(); name.querySelector("button").focus(); } }, input, el("button", { textContent: "Save name" })));
      input.focus();
    };
    showName();
    const figure = (n, text) => el("div", {}, el("b", { textContent: n.toLocaleString("en-US") }), el("span", { textContent: text })), doneCount = lessons.all.filter(l => lessons.done.has(l.id)).length;
    const passedAll = LEVELS.every(passed);

    const stats = el("table", { className: "stats" }, el("thead", {}, el("tr", {}, ...["Category", "Accuracy", "Answers"].map(t => el("th", { textContent: t, scope: "col" })))),
      el("tbody", {}, ...["Grammar", "Vocabulary", "Kanji", "Reading", "Kana", "Writing"].map(area => {
        const [right, total] = p.areas[area] || [0, 0], percent = progress.accuracy([right, total]);
        return el("tr", {}, el("th", { textContent: area, scope: "row" }), el("td", {}, percent === null ? el("span", { className: "hint", textContent: "No answers yet" }) : el("span", { className: "bar-cell" }, el("span", { textContent: `${percent}%` }), meter(percent, 100))), el("td", { textContent: total.toLocaleString("en-US") }));
      })));

    // The last twelve weeks, one square per day, Monday at the top.
    const today = progress.today(), weekday = (new Date(today + "T12:00").getDay() + 6) % 7, cells = [];
    for (let i = -(11 * 7 + weekday); i <= 0; i++) cells.push(progress.plus(today, i));
    const active = cells.filter(d => progress.counts(p.days[d])).length;
    const calendar = el("div", { className: "calendar" }, ...cells.map(d => { const v = p.days[d], s = el("span", { className: progress.counts(v) ? "on" : "", title: `${d}: ${v ? count(v.answers, "answer") : "nothing"}` }); if (d === today) s.classList.add("today"); return s; }));
    calendar.setAttribute("role", "img");
    calendar.setAttribute("aria-label", `${active} active days in the last 12 weeks`);

    root.replaceChildren(
      el("div", { className: "profile-head" }, el("b", { className: "genkou", lang: "ja", textContent: "日" }), el("div", {}, name, el("p", { textContent: `HyakuPacento member since ${since}` }), el("p", { textContent: passedAll ? "All five levels passed" : `${level} in progress` }))),
      el("div", { className: "figures" }, figure(doneCount, doneCount === 1 ? "Lesson" : "Lessons"), figure(p.xp, "XP"), figure(progress.streak(), "Day streak")),
      el("section", {}, head("Learning statistics"), stats, el("p", { className: "hint", textContent: "XP shows how much you did. Accuracy shows how well it stuck." })),
      el("section", {}, head("Last 12 weeks"), calendar, el("p", { className: "hint", textContent: `${count(active, "active day")}. Best streak: ${count(progress.bestStreak(), "day")}. A day counts after five answers or one daily.` })),
      el("section", {}, head("Achievements"), el("div", { className: "badges" }, ...badges().map(b => {
        const won = p.badges[b.id], icon = el("span", { className: "badge-icon", lang: "ja", textContent: b.icon });
        if (won) icon.append(pen(CIRCLE));
        return el("div", { className: "badge" + (won ? " won" : "") }, icon, el("div", {}, el("b", { textContent: b.name, lang: b.id === "all" ? "ja" : "en" }), el("span", { textContent: b.what }),
          won ? el("small", { textContent: `Earned ${new Date(won + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}` }) : el("small", {}, meter(b.now, b.goal), b.percent ? (b.now ? `Best: ${b.now}%` : `Needs ${b.goal}%`) : `${Math.min(b.now, b.goal)} of ${b.goal}`)));
      })), el("p", { className: "hint", textContent: "A kana or kanji counts as learned after three right answers in a row." })),
      el("section", {}, head("Level assessments"), el("p", { className: "hint", textContent: `30 questions from that level's kanji, grammar and lessons. ${PASS}% passes. They're this app's own tests, not the official JLPT.` }),
        ...LEVELS.map(l => el("div", { className: "review-row" }, el("div", {}, el("span", { textContent: `${l} assessment` }), el("small", { textContent: passed(l) ? `Passed with ${p.levels[l]}%` : p.levels[l] ? `Best so far: ${p.levels[l]}%` : "Not taken yet" })), button(p.levels[l] ? "Take it again" : `Start ${l}`, () => assess(root, l), l === level ? "main" : "")))));
  };

  const pages = { daily: drawDaily, review: drawReview, profile: drawProfile };
  const draw = (page, root) => { root.classList.add("lessons"); pages[page](root); showTop(); };
  check();
  return { draw, areaOf, pieces };
};
