// How the quiz works. To change cards, colors or the title, use edit-me.js.
{
  const $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };

  // ── Saved on this device ─────────────────────────
  const load = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem("learningjap-" + key)) ?? fallback; } catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem("learningjap-" + key, JSON.stringify(value)); } catch { /* private mode: play without saving */ }
  };

  // ── Read edit-me.js, and explain mistakes in it ───────────
  const problems = [];
  const mine = window.EDIT_ME || {};
  if (!window.EDIT_ME) problems.push("edit-me.js has a typo, so your cards and settings are not loaded. Look for a missing comma or quote near your last change.");
  const autoAdvance = mine.autoAdvance !== false;
  const weakCount = Number(mine.weakCount) > 0 ? Number(mine.weakCount) : 10;
  if (mine.title) { $("title").textContent = mine.title; document.title = mine.title; }
  for (const [name, value] of Object.entries(mine.colors || {})) {
    if (!value) continue;
    if (CSS.supports("color", value)) document.documentElement.style.setProperty(`--${name}-day`, value);
    else problems.push(`The color "${value}" for ${name} is not a real color, so the default is used.`);
  }
  const decks = (Array.isArray(mine.decks) ? mine.decks : []).filter(Boolean).map((deck, d) => {
    const cards = [];
    for (const card of (Array.isArray(deck.cards) ? deck.cards : []).filter(Boolean)) {
      const answers = [].concat(card.answers ?? []).map(String).filter(a => a.trim());
      if (!card.show || !answers.length) {
        problems.push(`A card in "${deck.name || "deck " + (d + 1)}" was skipped. It needs both show and answers.`);
        continue;
      }
      cards.push({ id: `mine:${deck.name}:${card.show}`, show: String(card.show), answers, note: String(card.note ?? "") });
    }
    return { id: "mine-" + (deck.name || d), name: deck.name || "Deck " + (d + 1), cards };
  }).filter(deck => deck.cards.length);

  // ── Read the kanji database ───────────────────────────────
  const plain = reading => reading.replace(".", "");
  const LEVELS = ["N5", "N4", "N3", "N2", "N1"];
  const kanji = Object.fromEntries(LEVELS.map(level => [level, []]));
  for (const line of (window.KANJI_DB || "").split("\n")) {
    if (!line.trim()) continue;
    const [show, level, meaning, on = "", kun = ""] = line.split("|").map(part => part.trim());
    const list = text => text.split(",").map(r => r.trim()).filter(Boolean);
    const readings = [...list(on), ...list(kun)];
    if (!kanji[level] || !readings.length) { problems.push(`This line in kanji.js was skipped: ${line}`); continue; }
    kanji[level].push({
      id: "k:" + show, show, meaning, kanji: true,
      // The most useful on and kun reading go under the kanji; every reading counts as right,
      // and so does just the part the kanji itself covers (ta for ta.beru).
      under: [list(on)[0], list(kun)[0]].filter(Boolean).map(plain),
      all: [...new Set(readings.map(plain))],
      answers: [...new Set(readings.flatMap(r => [plain(r), r.split(".")[0]]))],
    });
  }
  const kanjiRows = Object.fromEntries(LEVELS.map(level => {
    const rows = [];
    for (let i = 0; i < kanji[level].length; i += 6) rows.push({ id: `${level}-${i / 6}`, cards: kanji[level].slice(i, i + 6) });
    return [level, rows];
  }));
  if (problems.length) { $("problem").hidden = false; $("problem").append(...problems.map(p => el("p", { textContent: p }))); }

  const groups = [...KANA.hiragana, ...KANA.katakana].flatMap(s => s.groups).concat(LEVELS.flatMap(l => kanjiRows[l]), decks);
  const allCards = groups.flatMap(g => g.cards);
  const cardById = new Map(allCards.map(c => [c.id, c]));

  let tab = load("tab", "hiragana");
  if (!["hiragana", "katakana", "kanji", "mine"].includes(tab)) tab = "hiragana";
  let level = load("level", "N5");
  if (!LEVELS.includes(level)) level = "N5";
  // Earlier versions saved whole rows under "picked"; turn those into characters.
  const oldRows = load("picked", ["hiragana-0-0", "hiragana-0-1"]);
  let picked = new Set(load("chosen", groups.filter(g => oldRows.includes(g.id)).flatMap(g => g.cards.map(c => c.id))).filter(id => cardById.has(id)));
  let misses = load("misses", {});   // card id → how shaky it is
  let quiz = null;                   // [{ id, state: "" | "right" | "miss", typed }]

  // ── Picker ────────────────────────────────────────────────
  const toggle = ids => {
    const allOn = ids.every(id => picked.has(id));
    ids.forEach(id => allOn ? picked.delete(id) : picked.add(id));
    save("chosen", [...picked]);
    markPicked();
  };

  // One character: the glyph with its romaji underneath.
  const charButton = card => {
    const b = el("button", { className: "char", onclick: () => toggle([card.id]) },
      el("span", { lang: "ja", textContent: card.show }),
      ...(card.under || [card.answers[0]]).map(r => el("small", { textContent: r })));
    if (card.kanji) b.title = `${card.meaning}: ${card.all.join(", ")}`;
    b.dataset.card = card.id;
    return b;
  };

  // A row: a box that takes the whole row, then each character on its own.
  const drawRow = (group, kind = "") => {
    const ids = group.cards.map(c => c.id);
    const whole = el("button", { className: "whole", title: "Whole row", onclick: () => toggle(ids) });
    whole.setAttribute("aria-label", `Whole row: ${group.cards.map(c => c.show).join(" ")}`);
    whole.dataset.whole = ids.join("\n");
    return el("div", { className: "row " + kind }, whole, el("div", { className: "chars" }, ...group.cards.map(charButton)));
  };

  const drawSection = (title, rows, kind) => {
    const ids = rows.flatMap(g => g.cards.map(c => c.id));
    const all = el("button", { className: "quiet", onclick: () => toggle(ids) });
    all.dataset.all = ids.join("\n");
    all.dataset.name = title;
    return el("section", {},
      el("div", { className: "section-head" }, el("h2", { textContent: title }), all),
      el("div", { className: "rows " + kind }, ...rows.map(g => drawRow(g, kind))));
  };

  const drawKanji = () => {
    const box = el("div");
    const find = el("input", { type: "search", id: "find", placeholder: "Find a kanji, reading or meaning", autocomplete: "off", autocapitalize: "none", spellcheck: false });
    find.setAttribute("aria-label", find.placeholder);
    const levels = el("div", { className: "levels", role: "group" }, ...LEVELS.map(l => {
      const b = el("button", { textContent: l, onclick: () => { level = l; save("level", l); find.value = ""; fill(); } });
      b.dataset.level = l;
      return b;
    }));
    levels.setAttribute("aria-label", "JLPT level");
    const fill = () => {
      const q = clean(find.value);
      levels.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", !q && b.dataset.level === level));
      if (!q) {
        box.replaceChildren(drawSection(`${level}: ${kanji[level].length} kanji`, kanjiRows[level], "kanji"));
      } else {
        const every = LEVELS.flatMap(l => kanji[l]);
        const hits = every.filter(c => q.includes(c.show) || c.answers.some(a => a.startsWith(q)) || c.meaning.toLowerCase().split(/[^a-z]+/).some(w => w.startsWith(q)));
        // Exact matches first, so "eat" leads with 食.
        const exact = c => q.includes(c.show) || c.all.includes(q) || c.meaning.toLowerCase().split(/[^a-z]+/).includes(q);
        const best = [...hits.filter(exact), ...hits.filter(c => !exact(c))].slice(0, 48);
        box.replaceChildren(best.length ? el("div", { className: "chars found" }, ...best.map(charButton))
          : el("p", { textContent: `None of the 1,000 kanji match "${find.value.trim()}". Try one English word, or a reading in romaji.` }));
      }
      markPicked();
    };
    find.oninput = fill;
    $("groups").replaceChildren(el("div", { className: "tools" }, levels, find), box,
      el("p", { className: "credit" }, "Kanji data: ", el("a", { href: "https://www.edrdg.org/wiki/index.php/KANJIDIC_Project", textContent: "KANJIDIC2 and JMdict" }), " by EDRDG, CC BY-SA 4.0. Levels follow Jonathan Waller's JLPT lists."));
    fill();
  };

  const drawPicker = () => {
    document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === tab));
    if (tab === "kanji") return drawKanji();
    if (tab === "mine") {
      const link = el("a", { href: "https://github.com/wavrain14b/LearningJap/edit/main/edit-me.js", textContent: "edit-me.js on GitHub" });
      $("groups").replaceChildren(el("p", {}, "Add or change these cards in ", link, "."),
        ...decks.map(deck => drawSection(deck.name, [deck], "deck")));
    } else {
      $("groups").replaceChildren(...KANA[tab].map(s => drawSection(s.title, s.groups, s.title === "Combined" ? "wide" : "")));
    }
    markPicked();
  };

  const pickedCards = () => allCards.filter(c => picked.has(c.id));
  const weakCards = () => Object.keys(misses).filter(id => misses[id] > 0 && cardById.has(id))
    .sort((a, b) => misses[b] - misses[a]).slice(0, weakCount).map(id => cardById.get(id));

  const markPicked = () => {
    const state = ids => { const on = ids.filter(id => picked.has(id)).length; return !on ? "false" : on === ids.length ? "true" : "mixed"; };
    document.querySelectorAll("[data-card]").forEach(b => b.setAttribute("aria-pressed", picked.has(b.dataset.card)));
    document.querySelectorAll("[data-whole]").forEach(b => b.setAttribute("aria-pressed", state(b.dataset.whole.split("\n"))));
    document.querySelectorAll("[data-all]").forEach(b => {
      b.textContent = state(b.dataset.all.split("\n")) === "true" ? "Unselect all" : "Select all";
      b.setAttribute("aria-label", `${b.textContent}, ${b.dataset.name}`);
    });
    const n = pickedCards().length, weak = weakCards().length;
    $("count").textContent = n ? `${n} selected` : "Pick at least one character";
    $("start").disabled = !n;
    $("clear").hidden = !n;
    $("weak").hidden = !weak;
    $("weak").textContent = `Practice weak ones (${weak})`;
  };

  // ── Quiz ──────────────────────────────────────────────────
  const SVG = "http://www.w3.org/2000/svg";
  const pen = d => {
    const svg = document.createElementNS(SVG, "svg"), path = document.createElementNS(SVG, "path");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "maru");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", d);
    path.setAttribute("pathLength", "1");
    svg.append(path);
    return svg;
  };
  const CIRCLE = "M58 7C28 3 7 24 8 52C9 79 30 94 54 92C80 90 95 70 92 46C89 22 70 7 46 11";
  // The "flower circle" Japanese teachers draw on perfect work: a spiral, then petals.
  const FLOWER = (() => {
    const pts = [];
    for (let t = 0; t <= 5 * Math.PI; t += .15) pts.push([t, 3 + t * 1.75]);
    for (let t = 0; t <= 2 * Math.PI + .1; t += .05) pts.push([t + 5 * Math.PI, 33 + 13 * Math.abs(Math.sin(4 * t))]);
    return pts.map(([a, r], i) => `${i ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`).join("");
  })();

  const clean = s => s.toLowerCase().normalize("NFKC").trim().replace(/\s+/g, " ");
  // For kanji, si and shi, tu and tsu, ō and ou all count as the same spelling.
  const SAME = [["ō", "ou"], ["ū", "uu"], ["'", ""], ["shi", "si"], ["sh", "sy"], ["chi", "ti"], ["ch", "ty"], ["tsu", "tu"], ["fu", "hu"], ["ji", "zi"], ["jy", "zy"], ["j", "zy"]];
  const spell = (card, text) => card.kanji ? SAME.reduce((t, [a, b]) => t.replaceAll(a, b), clean(text)) : clean(text);
  const isRight = (card, typed) => card.answers.some(a => spell(card, a) === spell(card, typed));
  const couldGrow = (card, typed) => card.answers.some(a => spell(card, a) !== spell(card, typed) && spell(card, a).startsWith(spell(card, typed)));

  const shuffle = list => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };

  const begin = cards => {
    quiz = shuffle([...new Map(cards.map(c => [c.id, c])).values()]).map(c => ({ id: c.id, state: "", typed: "" }));
    save("quiz", quiz);
    showQuiz();
  };

  const showQuiz = () => {
    $("pick").hidden = true;
    $("quiz").hidden = false;
    $("lead").hidden = true;
    $("result").hidden = true;
    $("sheet").replaceChildren(...quiz.map(makeCell));
    scrollTo(0, 0);
    updateProgress();
    if (quiz.every(q => q.state)) showResult(); else focusNext(-1);
  };

  const showPicker = () => {
    quiz = null;
    save("quiz", null);
    $("quiz").hidden = true;
    $("pick").hidden = false;
    $("lead").hidden = false;
    drawPicker();
    scrollTo(0, 0);
  };

  const makeCell = q => {
    const card = cardById.get(q.id), size = [...card.show].length;
    const cell = el("div", { className: "cell" + (card.kanji ? " kan" : size > 5 ? " w3" : size > 2 ? " w2" : "") },
      el("div", { className: "glyph" + (size === 2 ? " two" : "") }, el("span", { lang: "ja", textContent: card.show })));
    if (q.state) { settle(cell, q, card); return cell; }

    const input = el("input", { type: "text", value: q.typed, autocomplete: "off", autocapitalize: "none", spellcheck: false, enterKeyHint: "next" });
    input.setAttribute("autocorrect", "off");
    input.setAttribute("aria-label", `Answer for ${card.show}`);
    const commit = () => {
      const typed = clean(input.value);
      if (q.state || !typed) return false;
      answer(cell, q, card, isRight(card, typed));
      return true;
    };
    input.addEventListener("input", e => {
      q.typed = input.value;
      const typed = clean(input.value);
      if (autoAdvance && !e.isComposing && isRight(card, typed) && !couldGrow(card, typed)) moveOn(cell, commit);
    });
    input.addEventListener("keydown", e => {
      if (e.isComposing) return;
      const spaceSends = e.key === " " && !card.answers.some(a => a.trim().includes(" "));
      if (e.key === "Enter" || spaceSends) { e.preventDefault(); moveOn(cell, commit); }
    });
    cell.append(input);
    return cell;
  };

  const settle = (cell, q, card) => {
    cell.querySelector("input")?.remove();
    cell.classList.add(q.state);
    const box = el("div", { className: "answer" }, el("span", { textContent: card.kanji ? card.all.join(", ") : card.answers[0] }));
    const note = card.kanji ? card.meaning : card.note;
    if (note) box.append(el("small", { textContent: note }));
    cell.append(box);
    if (q.state === "right") cell.append(pen(CIRCLE));
  };

  const answer = (cell, q, card, right) => {
    q.state = right ? "right" : "miss";
    misses[q.id] = Math.max(0, (misses[q.id] || 0) + (right ? -1 : 2));
    if (!misses[q.id]) delete misses[q.id];
    save("misses", misses);
    save("quiz", quiz);
    settle(cell, q, card);
    updateProgress();
  };

  // Move the cursor before the old input disappears, so a phone keeps its keyboard open.
  const moveOn = (cell, commit) => {
    const at = [...$("sheet").children].indexOf(cell);
    focusNext(at);
    commit();
    if (quiz.every(q => q.state)) showResult();
  };

  const focusNext = at => {
    const cells = [...$("sheet").children];
    const next = [...cells.slice(at + 1), ...cells.slice(0, Math.max(at, 0))].find(c => c.querySelector("input"));
    if (!next) return;
    next.querySelector("input").focus({ preventScroll: true });
    const box = next.getBoundingClientRect(), room = visualViewport?.height ?? innerHeight;
    if (box.top < 90 || box.bottom > room - 20) scrollBy({ top: box.top - room / 3, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const updateProgress = () => {
    const done = quiz.filter(q => q.state).length, missed = quiz.filter(q => q.state === "miss").length;
    $("progress").textContent = `${done} of ${quiz.length} done` + (missed ? `, ${missed} missed` : "");
    $("finish").hidden = $("how").hidden = done === quiz.length;
  };

  const showResult = () => {
    const right = quiz.filter(q => q.state === "right").length, missed = quiz.filter(q => q.state === "miss").map(q => cardById.get(q.id));
    const all = quiz.map(q => cardById.get(q.id)), box = $("result");
    const words = el("div", {}, el("h2", { textContent: `${right} of ${quiz.length} right` }),
      el("p", { textContent: missed.length ? "The dark squares below are the ones to look at again." : "Perfect. You earned the flower circle that teachers draw on flawless work." }));
    const acts = el("div", { className: "acts" });
    if (missed.length) acts.append(el("button", { className: "main", textContent: `Retry the ${missed.length} missed`, onclick: () => begin(missed) }));
    acts.append(el("button", { textContent: "Same quiz again", onclick: () => begin(all) }));
    box.replaceChildren(...(missed.length ? [] : [pen(FLOWER)]), words, acts);
    box.hidden = false;
    scrollTo(0, 0);
    box.focus({ preventScroll: true });
  };

  // ── Buttons ───────────────────────────────────────────────
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; save("tab", tab); drawPicker(); });
  $("start").onclick = () => begin(pickedCards());
  $("weak").onclick = () => begin(weakCards());
  $("clear").onclick = () => { picked.clear(); save("chosen", []); markPicked(); };
  $("back").onclick = showPicker;
  $("finish").onclick = () => {
    // Squares you never reached count as missed here, but not against your weak list.
    quiz.forEach(q => { if (!q.state) q.state = "miss"; });
    save("quiz", quiz);
    showQuiz();
  };

  // Pick up an unfinished quiz after a reload.
  drawPicker();
  const saved = load("quiz", null);
  if (Array.isArray(saved) && saved.length && saved.some(q => !q.state) && saved.every(q => cardById.has(q.id))) { quiz = saved; showQuiz(); }
}
