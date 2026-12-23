// The Play tab: an endless feed to scroll, two quick games, this week's race and friend challenges.

window.makePlay = ({ el, load, save, pen, CIRCLE, shuffle, showTop, progress, runner: { run, line }, explain, questions, speech, play, kanji, LEVELS, me, habit, go }) => {
  const p = progress.p, { kanaCards, words, sentences, currentLevel, choose, question, describe, dealer, stickers } = questions;
  const button = (textContent, onclick, className = "") => el("button", { textContent, onclick, className });
  const head = (title, ...rest) => el("div", { className: "section-head" }, el("h2", { textContent: title }), ...rest);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const best = load("play-best", {});              // game:set → best score
  let view = null;                                 // { name, set, seed, rival }
  const show = next => { view = next; speech.stop(); go("play"); };
  const top = (title, text) => [el("div", { className: "tools" }, button("All games", () => show(null), "quiet back")), el("div", {}, el("h2", { className: "page-title", textContent: title }), ...(text ? [el("p", { textContent: text })] : []))];

  // ── What the games ask ────────────────────────────────────
  // The same seed gives the same questions in the same order, which is what makes a challenge fair.
  const random = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const SETS = {
    hiragana: ["Hiragana", () => kanaCards.filter(c => c.show < "ァ").map(c => ({ id: c.id, area: "Kana", ja: c.show, right: c.answers[0] }))],
    katakana: ["Katakana", () => kanaCards.filter(c => c.show >= "ァ").map(c => ({ id: c.id, area: "Kana", ja: c.show, right: c.answers[0] }))],
    words: ["Words", () => words.slice(0, 150).map(w => ({ id: `l:${w.lesson.id}:${w.ja}`, area: "Vocabulary", ja: w.ja, romaji: w.romaji, right: w.en }))],
    ...Object.fromEntries(LEVELS.map(l => [l, [`${l} kanji`, () => kanji[l].map(c => ({ id: c.id, area: "Kanji", ja: c.show, right: c.meaning }))]])),
  };
  const setButtons = (now, pick) => {
    const box = el("div", { className: "levels", role: "group" }, ...Object.entries(SETS).map(([k, [name]]) => { const b = button(name, () => pick(k)); b.setAttribute("aria-pressed", k === now); return b; }));
    box.setAttribute("aria-label", "What to play with");
    return box;
  };
  const favorite = key => { const s = load(key, "hiragana"); return SETS[s] ? s : "hiragana"; };

  // ── Codes to send to a friend ─────────────────────────────
  // Everything is inside the code itself, so no account or server is needed.
  const pack = data => "LJ." + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data)))).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  const unpack = text => {
    try {
      const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.match(/LJ\.([\w-]+)/)[1].replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0))));
      const whole = (n, max) => Number.isInteger(n) && n >= 0 && n <= max, name = String(d.n || "A friend").slice(0, 24);
      if (d.k === "sprint" && SETS[d.s] && whole(d.e, 2 ** 31) && whole(d.r, 300)) return { kind: "sprint", name, set: d.s, seed: d.e, score: d.r };
      if (d.k === "week" && /^\d{4}-\d\d-\d\d$/.test(d.w) && whole(d.x, 1e6)) return { kind: "week", name, week: d.w, xp: d.x };
    } catch { /* not a code */ }
    return null;
  };
  const online = () => /^https?:$/.test(location.protocol) && !/claude/.test(location.hostname);
  const share = (words, data) => {
    const code = pack(data), text = `${words} ${online() ? `${location.href.split("#")[0]}#code=${code}` : code}`;
    const field = el("textarea", { rows: 3, readOnly: true, value: text }), note = el("p", { className: "hint", textContent: online() ? "Your friend opens the link." : "Your friend pastes this into “A friend's code” on their Play page." });
    field.setAttribute("aria-label", "Message to send");
    const copy = button("Copy it", async () => { try { await navigator.clipboard.writeText(text); } catch { field.select(); try { document.execCommand("copy"); } catch { /* they can copy by hand */ } } copy.textContent = "Copied"; }, "main");
    return el("div", { className: "share" }, field, el("div", { className: "acts" }, copy), note);
  };
  const me_ = () => p.name || "A friend";

  // ── Sprint: 60 seconds ────────────────────────────────────
  const SECONDS = 60, MISS = 2, BONUS = 2;         // a miss costs 2 seconds; every 5 in a row gives 2 back
  const sprint = root => {
    const set = view.set ||= favorite("sprint-set"), rival = view.rival, name = SETS[set][0], key = "sprint:" + set;
    const box = el("div", { className: "game" }), go_ = button(rival ? "Take the challenge" : "Start", () => start(), "main");
    root.replaceChildren(...top("Sprint", `${SECONDS} seconds. Get as many right as you can. A miss costs ${MISS} seconds, and every 5 in a row gives you ${BONUS} back.`),
      rival ? el("div", { className: "next" }, el("div", {}, el("h2", { textContent: `${rival.name} got ${rival.score}` }), el("p", { textContent: `Same questions, same order: ${name}.` })), go_) : setButtons(set, k => { save("sprint-set", k); show({ name: "sprint", set: k }); }), box);
    if (!rival) box.append(el("p", { textContent: best[key] ? `Your best in ${name} is ${best[key]}.` : `No score in ${name} yet.` }), go_);
    const start = () => {
      const seed = view.seed ?? Math.floor(Math.random() * 2 ** 31), next = random(seed), pool = SETS[set][1]();
      let ends = Date.now() + SECONDS * 1000, right = 0, asked = 0, row = 0, last = "", timer = 0, locked = false;
      const missed = new Map(), clock = el("b", { className: "game-clock" }), score = el("b"), bar = el("span", { className: "meter" }, el("span")), stage = el("div", { className: "game-stage", tabIndex: -1 });
      progress.start();
      go_.parentElement === box || go_.remove();
      box.replaceChildren(el("div", { className: "game-top" }, el("span", {}, clock, " seconds"), el("span", {}, score, " right")), bar, stage);
      const tick = () => {
        if (!box.isConnected) return clearInterval(timer);
        const ms = Math.max(0, ends - Date.now());
        clock.textContent = Math.ceil(ms / 1000);
        bar.firstChild.style.width = `${Math.min(100, ms / SECONDS / 10)}%`;
        bar.classList.toggle("low", ms < 10000);
        if (!ms) { clearInterval(timer); finish(); }
      };
      const ask = () => {
        locked = false;
        let q; do q = pool[Math.floor(next() * pool.length)]; while (q.id === last);
        last = q.id;
        const options = [q.right];
        for (let i = 0; options.length < 4 && i < 200; i++) { const o = pool[Math.floor(next() * pool.length)].right; if (!options.includes(o)) options.push(o); }
        for (let i = options.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [options[i], options[j]] = [options[j], options[i]]; }
        score.textContent = right;
        const buttons = options.map((o, i) => el("button", { onclick: () => {
          if (locked) return;
          locked = true; asked++;
          const ok = o === q.right;
          play(ok ? "right" : "miss");
          progress.answer({ id: q.id, area: q.area, right: ok, once: true });
          if (ok) { right++; if (++row % 5 === 0) ends += BONUS * 1000; } else { row = 0; ends -= MISS * 1000; missed.set(q.id, q); }
          buttons[options.indexOf(q.right)].classList.add("was-right");
          if (!ok) buttons[i].classList.add("was-wrong");
          setTimeout(() => box.isConnected && ends > Date.now() && ask(), ok ? 160 : 900);
        } }, el("small", { textContent: i + 1 }), el("span", { textContent: o })));
        stage.replaceChildren(el("p", { className: "game-ask", lang: "ja", textContent: q.ja }), ...(q.romaji ? [el("p", { className: "hint", textContent: q.romaji })] : []), el("div", { className: "options" }, ...buttons));
        stage.onkeydown = e => { const b = buttons[Number(e.key) - 1]; if (b) { e.preventDefault(); b.click(); } };
        stage.focus({ preventScroll: true });
      };
      const finish = () => {
        const record = right > (best[key] || 0) && right > 0, old = best[key];
        if (record) { best[key] = right; save("play-best", best); if (old) habit.petals(); }
        progress.enroll([...missed.keys()]);
        progress.noteBest("sprint", right);
        progress.finish(right, asked);
        const won = rival && right > rival.score, title = rival ? won ? `You beat ${rival.name}, ${right} to ${rival.score}` : right === rival.score ? `A tie with ${rival.name} at ${right}` : `${rival.name} keeps it, ${rival.score} to ${right}` : `${right} right`;
        const sharing = el("div");
        const challenge = button("Challenge a friend", () => { challenge.hidden = true; sharing.replaceChildren(share(`I got ${right} in a ${SECONDS}-second ${name} sprint. Beat me:`, { k: "sprint", n: me_(), s: set, e: seed, r: right })); });
        const again = button(rival && !won ? "Try again" : "Again", () => { if (rival) start(); else { view.seed = undefined; start(); } }, "main");
        const hint = habit.almost();
        box.replaceChildren(el("div", { className: "score" }, ...(record || won ? [pen(CIRCLE)] : []), el("div", {}, el("h4", { textContent: title }), el("p", { textContent: record && old ? `New best. The old one was ${old}.` : record ? "That's your first score to beat." : `Your best is ${best[key] || 0}.` }))),
          el("div", { className: "acts" }, again, ...(right ? [challenge] : []), button("All games", () => show(null), "quiet")), sharing,
          ...(missed.size ? [el("div", {}, el("p", { textContent: "You missed these. They come back in Review tomorrow." }), el("div", { className: "examples" }, ...[...missed.values()].slice(0, 9).map(q => line(q.ja, q.romaji || "", q.right))))] : []), ...(hint ? [hint] : []));
        again.focus({ preventScroll: true });
      };
      timer = setInterval(tick, 100);
      ask(); tick();
      box.scrollIntoView({ block: "nearest" });
    };
  };

  // ── Match: clear the board ────────────────────────────────
  const BOARDS = 3, PAIRS = 6;
  const match = root => {
    const set = view.set ||= favorite("match-set"), name = SETS[set][0], key = "match:" + set, box = el("div", { className: "game" }), time = ms => `${(ms / 1000).toFixed(1)} seconds`;
    root.replaceChildren(...top("Match", `Tap a Japanese tile, then its partner. ${BOARDS} boards, as fast as you can. A wrong pair adds 2 seconds.`), setButtons(set, k => { save("match-set", k); show({ name: "match", set: k }); }), box);
    const start = () => {
      const pool = shuffle(SETS[set][1]()), rounds = [];
      while (rounds.length < BOARDS) { const board = []; for (const q of pool) if (board.length < PAIRS && !board.some(o => o.right === q.right || o.ja === q.ja) && !rounds.flat().includes(q)) board.push(q); rounds.push(board); }
      const began = Date.now(); let extra = 0, round = 0, right = 0, tries = 0, timer = 0;
      const clock = el("b", { className: "game-clock" }), where = el("span"), stage = el("div", { className: "match" });
      progress.start();
      box.replaceChildren(el("div", { className: "game-top" }, el("span", {}, clock, " seconds"), where), stage);
      const deal = () => {
        where.textContent = `Board ${round + 1} of ${BOARDS}`;
        let chosen = null, left = rounds[round].length;
        const tile = (q, text, ja) => {
          const b = el("button", { textContent: text, onclick: () => {
            if (chosen?.b === b) { b.setAttribute("aria-pressed", false); chosen = null; return; }
            if (!chosen || chosen.ja === ja) { chosen?.b.setAttribute("aria-pressed", false); chosen = { b, q, ja }; b.setAttribute("aria-pressed", true); return; }
            const ok = chosen.q === q, other = chosen.b;
            tries++;
            play(ok ? "right" : "miss");
            progress.answer({ id: (ja ? q : chosen.q).id, area: q.area, right: ok, once: true });
            other.setAttribute("aria-pressed", false);
            chosen = null;
            if (!ok) { extra += 2000; [b, other].forEach(x => { x.classList.remove("shake"); void x.offsetWidth; x.classList.add("shake"); }); return; }
            right++;
            [b, other].forEach(x => { x.disabled = true; x.classList.add("gone"); });
            if (!--left) { round++; round < BOARDS ? setTimeout(() => box.isConnected && deal(), 350) : finish(); }
          } });
          b.lang = ja ? "ja" : "en";
          b.setAttribute("aria-pressed", false);
          return b;
        };
        stage.replaceChildren(el("div", {}, ...shuffle(rounds[round]).map(q => tile(q, q.ja, true))), el("div", {}, ...shuffle(rounds[round]).map(q => tile(q, q.right, false))));
      };
      const finish = () => {
        clearInterval(timer);
        const ms = Date.now() - began + extra, old = best[key], record = !old || ms < old;
        if (record) { best[key] = ms; save("play-best", best); if (old) habit.petals(); }
        progress.note("match");
        progress.finish(right, tries);
        const again = button("Again", start, "main"), hint = habit.almost();
        box.replaceChildren(el("div", { className: "score" }, ...(record ? [pen(CIRCLE)] : []), el("div", {}, el("h4", { textContent: time(ms) }), el("p", { textContent: record && old ? `New best. The old one was ${time(old)}.` : record ? "That's your first time to beat." : `Your best is ${time(old)}.` }))),
          el("div", { className: "acts" }, again, button("All games", () => show(null), "quiet")), ...(hint ? [hint] : []));
        again.focus({ preventScroll: true });
      };
      timer = setInterval(() => { if (!box.isConnected) return clearInterval(timer); clock.textContent = Math.floor((Date.now() - began + extra) / 1000); }, 200);
      clock.textContent = 0;
      deal();
      box.scrollIntoView({ block: "nearest" });
    };
    box.append(el("p", { textContent: best[key] ? `Your best in ${name} is ${time(best[key])}.` : `No time in ${name} yet.` }), button("Start", start, "main"));
  };

  // ── Scroll: a feed that teaches ───────────────────────────
  const STOP_EVERY = 20;                           // a natural place to stop, every this many cards
  const facts = (window.FACTS || "").split("\n").filter(l => l.includes(" | ")).map(l => { const [ja, romaji, ...text] = l.split(" | "); return { ja, romaji, text: text.join(" | ") }; });
  const saved = () => p.saved ??= {};
  const feed = root => {
    const list = el("div", { className: "feed", tabIndex: 0 }), deal = dealer("recall"), factDeck = shuffle(facts), hearts = shuffle(sentences.filter(c => c.romaji.length <= 26 + LEVELS.indexOf(currentLevel()) * 12)), seen = new WeakSet();
    list.setAttribute("aria-label", "Feed. Use the up and down arrows.");
    let made = 0, right = 0, asked = 0, total = 0, stock = [];
    progress.start();
    const bank = () => { if (asked) progress.finish(right, asked); right = asked = 0; };
    const move = by => { const cards = [...list.children], at = cards.findIndex(c => c.offsetTop - list.offsetTop >= list.scrollTop - 10); cards[Math.max(0, at + by)]?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }); };
    const ask = () => {
      for (let i = 0; i < 12; i++) {
        if (!stock.length) stock = deal(8);
        const q = stock.shift();
        if (q?.options && !q.draw && !q.study) return q;
      }
      const w = shuffle(words.slice(0, 60))[0];
      return { id: `l:${w.lesson.id}:${w.ja}`, area: "Vocabulary", label: "What does this mean?", ja: w.ja, romaji: w.romaji, item: w, options: choose({ ...w, meaning: w.en }, words.map(o => ({ ...o, meaning: o.en })), "en") };
    };
    const heart = id => {
      const b = el("button", { className: "heart", textContent: saved()[id] ? "Saved" : "Save", onclick: () => { if (saved()[id]) delete saved()[id]; else { saved()[id] = 1; progress.enroll([id]); } progress.keep(); b.textContent = saved()[id] ? "Saved" : "Save"; b.setAttribute("aria-pressed", !!saved()[id]); } });
      b.setAttribute("aria-pressed", !!saved()[id]);
      return b;
    };
    const card = (kind, ...kids) => el("article", { className: "feed-card " + kind }, ...kids);
    // Kana above the kanji, unless you know the card by now or the reading is the question.
    const above = q => /＿/.test(q.ja) ? explain.gap(q.ja, q.item?.ja) : progress.learned(q.id) || /\bread/.test(q.label) || [...q.ja].length < 2 ? [q.ja.replaceAll("//", "\n")] : explain.ruby(q.ja);
    const quizCard = () => {
      const q = ask(), foot = el("div", { className: "feed-foot" });
      let done = false, looked = false;
      const helper = q.item && explain.worth(q.item.ja) ? button("Explain it first", () => explain.show(q.item.ja, q.item.romaji, q.item.en, () => { looked = true; }), "quiet help-first") : null;
      const buttons = shuffle(q.options).map(o => { const b = el("button", { onclick: () => {
        if (done) return;
        done = true;
        node.classList.toggle("answered", !!q.item && q.item.ja === q.ja);   // the answer below repeats the line
        // Read about it first and it isn't scored. It comes back in Review instead.
        if (looked) progress.enroll([q.id]); else asked++;
        play(o.right ? "right" : "miss");
        if (!looked) { progress.answer({ id: q.id, area: q.area, lesson: q.lesson, once: q.once, right: !!o.right }); if (o.right) right++; }
        buttons.forEach(x => { x.disabled = true; if (x.right) x.classList.add("was-right"); });
        if (!o.right) b.classList.add("was-wrong");
        foot.replaceChildren(...(q.item ? [line(q.item.ja, q.item.romaji, q.item.en)] : []), el("div", { className: "acts" }, button("Next", () => move(1), "main"), heart(q.id)));
        if (asked >= 10) bank();
        if (o.right) setTimeout(() => node.isConnected && Math.abs(node.offsetTop - list.offsetTop - list.scrollTop) < 40 && move(1), 1100);
      } }, el("span", { className: "turn" }, el(o.ja ? "b" : "span", { lang: o.ja ? "ja" : "en", }, ...(o.ja && o.romaji ? explain.ruby(o.text) : [o.text.replaceAll("//", "\n")])))); b.right = !!o.right; return b; });
      if (helper) foot.append(helper);
      const node = card("ask", el("p", { className: "hint", textContent: q.label }), ...(q.listen ? [button("Play it", () => speech.say(q.listen))] : []), ...(q.ja && !q.listen ? [el("p", { className: "feed-ja" + ([...q.ja].length > 6 ? " long" : ""), lang: "ja" }, ...above(q)), ...(q.romaji && !progress.learned(q.id) ? [el("p", { className: "hint", textContent: q.romaji.replaceAll("//", "\n") })] : [])] : []), ...(q.prompt ? [el("p", { className: "prompt-en", textContent: q.prompt })] : []), el("div", { className: "options" }, ...buttons), foot);
      return node;
    };
    const revealCard = () => {
      const c = hearts[made % hearts.length], back = el("div", { hidden: true }, el("p", { textContent: c.romaji }), el("p", { className: "prompt-en", textContent: c.meaning }), explain.button(c.show, c.romaji, c.meaning));
      const show_ = button("What does it say?", () => { back.hidden = false; show_.hidden = true; }, "main");
      return card("say", el("p", { className: "hint", textContent: "Read it out loud" }), el("p", { className: "feed-ja long", lang: "ja" }, c.show, speech.button(c.show)), show_, back, el("div", { className: "acts" }, heart(c.id)));
    };
    const factCard = () => { const f = factDeck[Math.floor(made / 8) % factDeck.length]; return card("fact", ...(habit.style() === "off" ? [] : [habit.keshi("sly")]), el("p", { className: "feed-ja" + ([...f.ja].length > 5 ? " long" : ""), lang: "ja" }, f.ja, speech.button(f.ja)), el("p", { className: "hint", textContent: f.romaji }), el("p", { textContent: f.text })); };
    const stopCard = () => {
      const say = el("p"), node = card("stop", ...(habit.style() === "off" ? [] : [habit.keshi("proud")]), el("h2", { textContent: `That's ${STOP_EVERY} cards` }), say, el("div", { className: "acts" }, button("Keep going", () => move(1), "main"), button("Stop here", () => show(null))));
      node.arrive = () => { bank(); say.textContent = (progress.p.days[progress.today()]?.xp || 0) >= p.goal ? "Your goal is done, so this is a good place to stop." : `${p.goal - (progress.p.days[progress.today()]?.xp || 0)} XP to today's goal.`; };
      return node;
    };
    const watch = new IntersectionObserver(found => found.forEach(({ isIntersecting, target }) => { if (!isIntersecting || seen.has(target)) return; seen.add(target); total++; target.arrive?.(); if (!target.arrive) progress.note("feed"); }), { root: list, threshold: .6 });
    const more = (n = 5) => { for (let i = 0; i < n; i++) { made++; const node = made % (STOP_EVERY + 1) === 0 ? stopCard() : made % 8 === 0 && factDeck.length ? factCard() : made % 5 === 0 && hearts.length ? revealCard() : quizCard(); list.append(node); watch.observe(node); } };
    list.onscroll = () => { if (list.scrollHeight - list.scrollTop < list.clientHeight * 3.5) more(); };
    list.onkeydown = e => { const by = { ArrowDown: 1, j: 1, ArrowUp: -1, k: -1 }[e.key]; if (by) { e.preventDefault(); move(by); } };
    root.replaceChildren(el("div", { className: "tools" }, button("All games", () => { bank(); show(null); }, "quiet back"), el("div", {}, button("Up", () => move(-1), "quiet"), button("Down", () => move(1), "quiet"))), list);
    more(6);
    list.focus({ preventScroll: true });
    requestAnimationFrame(() => list.scrollIntoView({ block: "center" }));
  };

  const savedPage = root => {
    const ids = Object.keys(saved()).filter(id => describe(id)), box = el("div", { className: "box" });
    root.replaceChildren(...top("Saved", ids.length ? `${ids.length} saved from the feed.` : "Tap Save on a card in Scroll and it's kept here."),
      ...(ids.length ? [box, el("div", {}, ...ids.map(id => { const d = describe(id); return el("div", { className: "review-row" }, el("div", {}, el("b", { lang: "ja", textContent: d.ja.replaceAll("//", " ") }), el("span", { textContent: d.en.replaceAll("//", " ") })), ...(explain.worth(d.ja) ? [explain.button(d.ja, d.romaji, d.en)] : []), button("Remove", () => { delete saved()[id]; progress.keep(); go("play"); }, "quiet")); }))] : []));
    if (ids.length) box.append(button("Practice these", () => run(box, shuffle(ids).slice(0, 15).map(id => question(id)).filter(Boolean), (stage, score) => stage.replaceChildren(me.scoreCard(score, `${score.right} of ${score.total} right`, "Saved cards also come back in Review.")), { retry: true }), "main"));
  };

  // ── This week's race ──────────────────────────────────────
  const monday = () => progress.plus(progress.today(), -progress.weekday());
  const week = () => {
    const friends = load("friends", []), days = progress.weekday() + 1, mine = progress.weekXp(0, days), past = Array.from({ length: 12 }, (_, i) => progress.weekXp(i + 1)), top_ = Math.max(...past);
    const rows = [{ name: "You", xp: mine, me: true }];
    if (past[0]) rows.push({ name: "Last week's you", note: "at this point in the week", xp: progress.weekXp(1, days) });
    if (top_ && top_ !== past[0]) rows.push({ name: "Your best week", note: "all seven days", xp: top_ });
    for (const f of friends) if (f.week === monday()) rows.push({ name: f.name, note: "from their last code", xp: f.xp, friend: f });
    rows.sort((a, b) => b.xp - a.xp || (b.me ? 1 : -1));
    const ahead = rows[rows.findIndex(r => r.me) - 1], sharing = el("div");
    const field = el("input", { type: "text", className: "type-in", autocomplete: "off", spellcheck: false, placeholder: "Paste it here" }), note = el("p", { className: "hint" });
    field.setAttribute("aria-label", "A friend's code");
    note.setAttribute("role", "status");
    const form = el("form", { onsubmit: e => { e.preventDefault(); const d = unpack(field.value); if (!d) { note.textContent = "That isn't a code from this app. Copy the whole message and try again."; return; } take(d); } }, field, el("button", { textContent: "Use code" }));
    const send = button("Send my week to a friend", () => { send.hidden = true; sharing.replaceChildren(share(`I have ${mine} XP of Japanese this week. Catch me:`, { k: "week", n: me_(), w: monday(), x: mine })); });
    return [el("section", {}, head("This week's race"), el("p", { textContent: ahead ? `${ahead.xp - mine + 1} XP puts you ahead of ${ahead.name === "Last week's you" ? "last week's you" : ahead.name === "Your best week" ? "your best week" : ahead.name}.` : rows.length > 1 ? "You're in front." : "Next week you can race this week's you. Or bring a friend in now." }),
      el("ol", { className: "race" }, ...rows.map((r, i) => el("li", { className: r.me ? "me" : "" }, el("b", { textContent: i + 1 }), el("span", {}, r.name, ...(r.note ? [el("small", { textContent: r.note })] : [])), el("span", { textContent: `${r.xp.toLocaleString("en-US")} XP` }), ...(r.friend ? [button("Remove", () => { save("friends", friends.filter(f => f !== r.friend)); go("play"); }, "quiet")] : [])))),
      el("div", { className: "acts" }, send), sharing),
      el("section", {}, head("A friend's code"), el("p", { textContent: "Paste a sprint challenge or a week from a friend. Everyone here is a real person or an older you." }), form, note)];
  };
  // Uses a code that was pasted or opened from a link.
  const take = d => {
    if (d.kind === "sprint") return show({ name: "sprint", set: d.set, seed: d.seed, rival: { name: d.name, score: d.score } });
    save("friends", [...load("friends", []).filter(f => f.name !== d.name), { name: d.name, week: d.week, xp: d.xp }].slice(-20));
    me.toast(d.week === monday() ? `${d.name} joined this week's race` : `${d.name}'s code is from another week. Ask for a new one.`);
    show(null);
  };

  const drawPlay = root => {
    const pages = { feed, sprint, match, saved: savedPage };
    if (view?.name === "album") return root.replaceChildren(...top("Stickers", `${habit.owned()} of ${stickers.length} found. Out of 100 capsules, about ${habit.odds.common} are common, ${habit.odds.rare} rare and ${habit.odds.special} special. A second copy turns shiny.`), habit.album());
    if (view) return pages[view.name](root);
    const n = Object.keys(saved()).length, count = k => Object.entries(best).filter(([key]) => key.startsWith(k)).map(([, v]) => v);
    const modes = [["feed", "流", "Scroll", "Swipe through cards like a feed. It stops to check in every 20."], ["sprint", "速", "Sprint", `60 seconds, one question after another.${count("sprint").length ? ` Best: ${Math.max(...count("sprint"))}.` : ""}`], ["match", "組", "Match", `Pair the tiles against the clock.${count("match").length ? ` Best: ${(Math.min(...count("match")) / 1000).toFixed(1)} seconds.` : ""}`], ["album", "札", "Stickers", `${habit.owned()} of ${stickers.length} found. They come in capsules.`], ...(n ? [["saved", "心", "Saved", `${n} from the feed.`]] : [])];
    root.replaceChildren(el("div", { className: "modes" }, ...modes.map(([name, glyph, title, what]) => el("button", { className: "mode", onclick: () => show({ name }) }, el("b", { lang: "ja", textContent: glyph }), el("span", {}, el("strong", { textContent: title }), el("span", { textContent: what }))))), ...week());
  };

  return { draw: root => { root.classList.add("lessons"); drawPlay(root); }, home: () => { view = null; }, open: name => { view = name ? { name } : null; },
    fromLink: () => { const d = location.hash.startsWith("#code=") && unpack(decodeURIComponent(location.hash)); if (!d) return false; try { history.replaceState(null, "", location.pathname + location.search); } catch { /* keep the address */ } take(d); return true; } };
};
