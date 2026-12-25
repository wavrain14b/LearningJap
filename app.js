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
  // ── Read the phrases, conversations and grammar ───────────
  // Two speakers in a conversation are separated by // in the file.
  const turns = text => text.split("//");
  const readTopics = (text, prefix, file) => {
    const topics = [];
    for (const line of (text || "").split("\n")) {
      if (!line.trim()) continue;
      if (line.startsWith("# ")) { topics.push({ id: prefix + topics.length, title: line.slice(2).trim(), cards: [] }); continue; }
      const [show, romaji, meaning] = line.split("|").map(part => part.trim());
      if (!show || !romaji || !meaning || !topics.length) { problems.push(`This line in ${file} was skipped: ${line}`); continue; }
      topics.at(-1).cards.push({ id: prefix + show, kind: "sentence", show, romaji, meaning, answers: [romaji] });
    }
    return topics;
  };
  const phrases = readTopics(window.PHRASES, "p:", "phrases.js");
  const talks = readTopics(window.CONVERSATIONS, "t:", "phrases.js");

  const grammar = Object.fromEntries(LEVELS.map(l => [l, []]));
  if (!window.GRAMMAR) problems.push("grammar.js has a typo, so the grammar is not loaded. Look for a missing comma or quote near your last change.");
  for (const g of window.GRAMMAR || []) {
    if (!grammar[g.level] || !g.pattern || !g.meaning) { problems.push(`A point in grammar.js was skipped: ${g.pattern || "no pattern"}`); continue; }
    grammar[g.level].push({ ...g, id: `g:${g.level}:${g.pattern}`, kind: "grammar", show: g.pattern, answers: [g.romaji || ""], examples: g.examples || [] });
  }
  if (problems.length) { $("problem").hidden = false; $("problem").append(...problems.map(p => el("p", { textContent: p }))); }

  const groups = [...KANA.hiragana, ...KANA.katakana].flatMap(s => s.groups).concat(LEVELS.flatMap(l => kanjiRows[l]), phrases, talks, LEVELS.map(l => ({ id: "grammar-" + l, cards: grammar[l] })), decks);
  const allCards = groups.flatMap(g => g.cards);
  const cardById = new Map(allCards.map(c => [c.id, c]));

  let tab = load("open-tab", "lessons");
  const CARD_TABS = ["hiragana", "katakana", "kanji", "grammar", "mine"], PAGES = ["daily", "review", "profile"], STUDY = ["study", "practice"];   // Play has its own file too
  if (!["lessons", "draw", "play", "reading", ...CARD_TABS, ...PAGES, ...STUDY].includes(tab)) tab = "lessons";
  const progress = makeProgress({ load, save });
  let level = load("level", "N5");
  if (!LEVELS.includes(level)) level = "N5";
  let shelf = load("shelf", "phrases");       // which part of My cards is open
  if (!["phrases", "talks", "own"].includes(shelf)) shelf = "phrases";
  let topic = load("topic", {});              // open topic for phrases and for talks
  let ask = load("ask", "meaning");           // quiz phrases by "meaning" or "reading"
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

  // With "Tap to explain" on, a tap opens the breakdown instead of picking the card.
  let explaining = false;
  const tap = card => explaining && (card.kanji || explain.worth(card.show)) ? explain.show(card.show, card.romaji || "", card.meaning) : toggle([card.id]);
  const explainSwitch = () => {
    const b = el("button", { className: "quiet loop", textContent: "Tap to explain", title: "Tap a card to read about it instead of picking it", onclick: () => { explaining = !explaining; b.setAttribute("aria-pressed", explaining); } });
    explaining = false;
    b.setAttribute("aria-pressed", false);
    return b;
  };

  // One character: the glyph with its romaji underneath.
  const charButton = card => {
    const b = el("button", { className: "char", onclick: () => card.kanji ? tap(card) : toggle([card.id]) },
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

  // ── How to remember the kana ──────────────────────────────
  const cues = new Map((window.MEMORY || "").split("\n").map(line => line.split("|").map(part => part.trim()))
    .filter(parts => parts.length === 3).map(([kana, picture, cue]) => [kana, { picture, cue }]));
  const readings = new Map([...KANA.hiragana, ...KANA.katakana].flatMap(s => s.groups).flatMap(g => g.cards).map(c => [c.show, c.answers[0]]));
  const SMALL = { "ゃ": "や", "ゅ": "ゆ", "ょ": "よ", "ャ": "ヤ", "ュ": "ユ", "ョ": "ヨ" };
  const RULES = {
    "With marks": "You already know these. Two small marks make the sound heavier: k becomes g, s becomes z, t becomes d and h becomes b. A small circle turns h into p.",
    "Combined": "Two kana squeezed into one sound. The second one is written small, and the first one drops its i.",
  };
  const cueFor = card => {
    const [first, second] = card.show, sound = card.answers[0];
    if (cues.has(card.show)) return cues.get(card.show);
    const [base, mark] = first.normalize("NFD");
    if (second) {
      const y = SMALL[second];
      return { picture: cues.get(base)?.picture, cue: `${first} + small ${second}: ${readings.get(first)} + ${readings.get(y)} becomes *${sound}*.` };
    }
    if (!mark) return { cue: "" };
    const rare = "ぢヂづヅ".includes(first) ? ` It's rare: ${{ "ぢ": "じ", "ヂ": "ジ", "づ": "ず", "ヅ": "ズ" }[first]} is the usual way to write this sound.` : "";
    return { picture: cues.get(base)?.picture, cue: `${base} with ${mark === "\u309A" ? "a small circle" : "two marks"}: ${readings.get(base)} becomes *${sound}*.${rare}` };
  };
  // Text between *stars* is highlighted.
  const starred = text => text.split("*").map((part, i) => i % 2 ? el("mark", { textContent: part }) : part);
  const tipCard = card => {
    const { picture, cue } = cueFor(card);
    const b = el("button", { className: "tip", onclick: () => toggle([card.id]) },
      el("span", { className: "tip-kana", lang: "ja", textContent: card.show }),
      el("span", { className: "tip-picture", textContent: picture || "" }),
      el("span", { className: "tip-words" }, el("b", { textContent: card.answers[0] }), el("span", {}, ...starred(cue))));
    b.querySelector(".tip-picture").setAttribute("aria-hidden", "true");
    b.dataset.card = card.id;
    return b;
  };
  const tipsOpen = new Set();   // sections showing their cues, such as "hiragana Basic"

  const drawKanaSection = (section, kind) => {
    const name = `${tab} ${section.title}`, node = drawSection(section.title, section.groups, kind);
    const rows = node.querySelector(".rows"), all = node.querySelector(".section-head button");
    const tips = el("div", { className: "tips" });
    const button = el("button", { className: "quiet", onclick: () => { tipsOpen.has(name) ? tipsOpen.delete(name) : tipsOpen.add(name); show(); markPicked(); } });
    const show = () => {
      const open = tipsOpen.has(name);
      if (open && !tips.childElementCount) tips.append(...(RULES[section.title] ? [el("p", { textContent: RULES[section.title] })] : []),
        el("div", { className: "tip-grid" + (section.title === "Combined" ? " wide-kana" : "") }, ...section.groups.flatMap(g => g.cards).map(tipCard)));
      button.textContent = open ? "Back to the chart" : "How to remember";
      button.setAttribute("aria-label", `${button.textContent}, ${section.title}`);
      tips.hidden = !open;
      rows.hidden = open;
    };
    all.before(button);
    rows.before(tips);
    show();
    return node;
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

  // Level buttons and a search box, shared by kanji and grammar.
  const words = text => text.toLowerCase().split(/[^a-z']+/);
  const drawLevels = ({ all, noun, placeholder, show, hits, found, credit }) => {
    const box = el("div");
    const find = el("input", { type: "search", id: "find", placeholder, autocomplete: "off", autocapitalize: "none", spellcheck: false });
    find.setAttribute("aria-label", placeholder);
    const levels = el("div", { className: "levels", role: "group" }, ...LEVELS.map(l => {
      const b = el("button", { textContent: l, onclick: () => { level = l; save("level", l); find.value = ""; fill(); } });
      b.dataset.level = l;
      return b;
    }));
    levels.setAttribute("aria-label", "JLPT level");
    const fill = () => {
      const q = clean(find.value);
      levels.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", !q && b.dataset.level === level));
      if (!q) box.replaceChildren(show(`${level}: ${all[level].length} ${noun}`, level));
      else {
        // Exact matches first, so "eat" leads with 食.
        const ranked = LEVELS.flatMap(l => all[l]).map(c => [hits(c, q), c]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 48).map(x => x[1]);
        box.replaceChildren(ranked.length ? found(ranked) : el("p", { textContent: `No ${noun} match "${find.value.trim()}". Try one English word, or the romaji.` }));
      }
      markPicked();
    };
    find.oninput = fill;
    $("groups").replaceChildren(el("div", { className: "tools" }, levels, explainSwitch(), find), box, el("p", { className: "credit" }, ...credit));
    fill();
  };

  const drawKanji = () => drawLevels({
    all: kanji, noun: "kanji", placeholder: "Find a kanji, reading or meaning",
    show: (title, l) => drawSection(title, kanjiRows[l], "kanji"),
    hits: (c, q) => q.includes(c.show) || c.all.includes(q) || words(c.meaning).includes(q) ? 2
      : c.answers.some(a => a.startsWith(q)) || words(c.meaning).some(w => w.startsWith(q)) ? 1 : 0,
    found: list => el("div", { className: "chars found" }, ...list.map(charButton)),
    credit: ["Kanji data: ", el("a", { href: "https://www.edrdg.org/wiki/index.php/KANJIDIC_Project", textContent: "KANJIDIC2 and JMdict" }), " by EDRDG, CC BY-SA 4.0. Levels follow Jonathan Waller's JLPT lists."],
  });

  // Text in Japanese, romaji and English, one block per speaker.
  const lines = (card, parts) => turns(card.show).map((ja, i) => el("span", { className: "turn" },
    ...parts.map(part => part === "show" ? el("b", { lang: "ja" }, ...(parts.includes("romaji") ? explain.ruby(ja) : [ja]))
      : el(part === "romaji" ? "i" : "span", { textContent: turns(card[part])[i] ?? "" }))));

  // A phrase, conversation or grammar point: the button picks it.
  const lineButton = card => {
    const b = el("button", { className: "line", onclick: () => tap(card) }, ...lines(card, ["show", "romaji", "meaning"]));
    b.dataset.card = card.id;
    return b;
  };
  const grammarCard = card => {
    const more = el("details", {}, el("summary", { textContent: "How to use it" }));
    more.addEventListener("toggle", () => {
      if (more.childElementCount > 1) return;
      more.append(el("p", { textContent: card.how }), ...card.examples.map(([ja, romaji, en]) =>
        runner.line(ja, romaji, en)));
    });
    return el("div", { className: "point" }, lineButton(card), more);
  };
  const drawList = (title, cards, draw) => {
    const all = el("button", { className: "quiet", onclick: () => toggle(cards.map(c => c.id)) });
    all.dataset.all = cards.map(c => c.id).join("\n");
    all.dataset.name = title;
    return el("section", {}, el("div", { className: "section-head" }, el("h2", { textContent: title }), all),
      el("div", { className: "lines" }, ...cards.map(draw)));
  };

  const drawGrammar = () => drawLevels({
    all: grammar, noun: "grammar points", placeholder: "Find a pattern or meaning",
    show: (title, l) => drawList(title, grammar[l], grammarCard),
    hits: (c, q) => {
      const flat = t => t.replace(/[\s~～〜]/g, "");
      if (flat(c.show).includes(flat(q)) || flat(c.romaji) === flat(q)) return 3;
      return words(c.meaning).includes(q) || c.meaning.toLowerCase().includes(q) ? 2 : flat(c.romaji).includes(flat(q)) ? 1 : 0;
    },
    found: list => el("div", { className: "lines" }, ...list.map(grammarCard)),
    credit: ["Grammar adapted from ", el("a", { href: "https://hanabira.org", textContent: "Hanabira" }), ", CC BY 4.0, with corrections and additions."],
  });

  // A row of buttons where one is on.
  const switcher = (label, options, now, pick) => {
    const box = el("div", { className: "levels", role: "group" }, ...options.map(([value, text]) => {
      const b = el("button", { textContent: text, onclick: () => pick(value) });
      b.setAttribute("aria-pressed", value === now);
      return b;
    }));
    box.setAttribute("aria-label", label);
    return box;
  };

  const drawMine = () => {
    const count = topics => topics.reduce((n, t) => n + t.cards.length, 0);
    const shelves = switcher("Kind of card", [["phrases", `Phrases (${count(phrases)})`], ["talks", `Conversations (${count(talks)})`], ["own", "My own"]], shelf,
      v => { shelf = v; save("shelf", v); drawPicker(); });
    if (shelf === "own") {
      const link = el("a", { href: "https://github.com/wavrain14b/LearningJap/edit/main/edit-me.js", textContent: "edit-me.js on GitHub" });
      $("groups").replaceChildren(el("div", { className: "tools" }, shelves), el("p", {}, "Add or change these cards in ", link, "."),
        ...decks.map(deck => drawSection(deck.name, [deck], "deck")));
      return;
    }
    const topics = shelf === "phrases" ? phrases : talks;
    const now = topics.find(t => t.id === topic[shelf]) || topics[0];
    const menu = el("select", { id: "topic", onchange: () => { topic[shelf] = menu.value; save("topic", topic); drawPicker(); $("topic").focus(); } },
      ...topics.map(t => el("option", { value: t.id, textContent: `${t.title} (${t.cards.length})`, selected: t === now })));
    menu.setAttribute("aria-label", "Topic");
    $("groups").replaceChildren(el("div", { className: "tools" }, shelves, menu, explainSwitch()),
      el("div", { className: "tools ask" }, el("p", { textContent: "In the quiz, I want to" }),
        switcher("How to quiz sentences", [["meaning", "Pick the meaning"], ["reading", "Type the romaji"]], ask, v => { ask = v; save("ask", v); drawPicker(); })),
      drawList(now.title, now.cards, lineButton));
  };

  const LEADS = {
    lessons: "One small lesson at a time, from counting to full conversations.",
    draw: "Draw with a finger, a pen or the mouse. Every stroke is checked as you go.",
    study: "Pick a length and follow the steps. Each one is there for a reason.",
    play: "Quick rounds, a feed that teaches, and someone to beat.",
    reading: "Read without pressure. The meaning is under every sentence.",
    practice: "Put it to use: mix, read, listen, write and speak.",
    daily: "Five small things a day, about 5 to 10 minutes for all of them.",
    review: "What you've learned, brought back just before you'd forget it.",
    profile: "How far you've come.",
  };
  const drawPicker = () => {
    document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === tab));
    const strip = document.querySelector(".tabs"), here = strip.querySelector("[aria-pressed=true]");   // on a phone, scroll to the open tab
    if (here && (here.offsetLeft < strip.offsetLeft + strip.scrollLeft || here.offsetLeft + here.offsetWidth > strip.offsetLeft + strip.scrollLeft + strip.clientWidth)) strip.scrollLeft = here.offsetLeft - strip.offsetLeft - 24;
    // Only the card tabs use the quiz bar; the other pages have their own buttons.
    document.querySelector("#pick .bar").hidden = !CARD_TABS.includes(tab);
    $("lead").textContent = LEADS[tab] || "Tap anything you want to practice, then start the quiz. The box beside a row takes the whole row.";
    $("groups").classList.remove("lessons", "reading", "no-romaji", "no-english");
    if (tab === "lessons") return lessons.draw($("groups"));
    if (tab === "draw") { $("groups").classList.add("lessons"); return drawing.draw($("groups")); }
    if (tab === "play") return games.draw($("groups"));
    if (tab === "reading") return reader.draw($("groups"));
    if (STUDY.includes(tab)) return study.draw(tab, $("groups"));
    if (PAGES.includes(tab)) return me.draw(tab, $("groups"));
    if (tab === "kanji") return drawKanji();
    if (tab === "grammar") return drawGrammar();
    if (tab === "mine") {
      drawMine();
    } else {
      $("groups").replaceChildren(...KANA[tab].map(s => drawKanaSection(s, s.title === "Combined" ? "wide" : "")));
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
    $("count").textContent = n ? `${n} selected` : "Pick at least one card";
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
  // For sentences, spaces and punctuation don't matter either, and を can be o or wo.
  const spell = (card, text) => card.kind === "sentence" ? SAME.reduce((t, [a, b]) => t.replaceAll(a, b), clean(text)).replace(/[^a-z]/g, "").replaceAll("wo", "o") : card.kanji ? SAME.reduce((t, [a, b]) => t.replaceAll(a, b), clean(text)) : clean(text);
  const isRight = (card, typed) => card.answers.some(a => spell(card, a) === spell(card, typed));
  const couldGrow = (card, typed) => card.answers.some(a => spell(card, a) !== spell(card, typed) && spell(card, a).startsWith(spell(card, typed)));

  const shuffle = list => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };

  // Three wrong meanings from the same kind of card. Anything that shares a main word with
  // the right meaning is left out, so two options are never both right.
  const LITTLE = new Set("that this with have from your what when will just than then they them does about there their here please even only not can't don't it's i'm".split(" "));
  const key = text => new Set(words(text).filter(w => w.length > 3 && !LITTLE.has(w)));
  const optionsFor = card => {
    const pool = card.kind === "grammar" ? grammar[card.level] : (card.id.startsWith("t:") ? talks : phrases).flatMap(t => t.cards);
    const taken = [card];
    for (const strict of [true, false]) {
      for (const other of shuffle(pool)) {
        if (taken.length === 4) break;
        if (taken.some(t => t.id === other.id || t.meaning === other.meaning)) continue;
        if (strict && (Math.abs(other.meaning.length - card.meaning.length) > 25 || [...key(other.meaning)].some(w => key(card.meaning).has(w)))) continue;
        taken.push(other);
      }
    }
    return shuffle(taken).map(c => c.id);
  };

  // ── Loop mode ─────────────────────────────────────────────
  // With Loop on, a finished quiz pauses briefly, reshuffles and starts again.
  const LOOP_PAUSE = 2500;   // milliseconds, long enough to see the last answer
  let loop = load("loop", false) === true;
  let round = Number(load("round", 1)) || 1;
  let loopTimer = 0;
  const stopTimer = () => { clearTimeout(loopTimer); loopTimer = 0; };
  const markLoop = () => document.querySelectorAll("[data-loop]").forEach(b => b.setAttribute("aria-pressed", loop));
  const setLoop = on => {
    loop = on;
    save("loop", loop);
    markLoop();
    if (!quiz) return;
    if (!loop && loopTimer) { stopTimer(); updateProgress(); showResult(); }   // switched off between rounds
    else if (!loopTimer) updateProgress();
  };
  // XP for a finished quiz, worked out in progress.js. Accuracy matters more than the number of answers.
  let earned = 0;
  const award = () => { earned = progress.finish(quiz.filter(q => q.state === "right").length, quiz.length); };
  const endRound = () => {
    award();
    if (!loop) return showResult();
    const right = quiz.filter(q => q.state === "right").length, cards = quiz.map(q => cardById.get(q.id));
    $("progress").textContent = `Round ${round}: ${right} of ${quiz.length} right. Starting again…`;
    stopTimer();
    loopTimer = setTimeout(() => begin(cards, round + 1), LOOP_PAUSE);
  };

  const begin = (cards, nextRound = 1) => {
    stopTimer();
    progress.start();
    round = nextRound;
    save("round", round);
    quiz = shuffle([...new Map(cards.map(c => [c.id, c])).values()]).map(c => {
      const q = { id: c.id, state: "", typed: "" };
      if (c.kind === "grammar" || (c.kind === "sentence" && ask === "meaning")) q.options = optionsFor(c);
      return q;
    });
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
    stopTimer();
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
    let cell;
    if (card.kind) {
      const prompt = el("div", { className: "prompt" }, ...lines(card, q.options ? ["show", "romaji"] : ["show"]));
      if (card.kind === "grammar" && card.examples[0]) prompt.append(el("span", { className: "turn example" },
        el("span", { lang: "ja" }, ...explain.ruby(card.examples[0][0])), el("i", { textContent: card.examples[0][1] })));
      cell = el("div", { className: "cell sentence" }, prompt);
    } else {
      cell = el("div", { className: "cell" + (card.kanji ? " kan" : size > 5 ? " w3" : size > 2 ? " w2" : "") },
        el("div", { className: "glyph" + (size === 2 ? " two" : "") }, el("span", { lang: "ja", textContent: card.show })));
    }
    if (q.state) { settle(cell, q, card); return cell; }

    if (q.options) {
      const choose = id => moveOn(cell, () => { q.chose = id; answer(cell, q, card, id === card.id); });
      cell.append(el("div", { className: "options" }, ...q.options.map((id, n) => {
        const b = el("button", { className: "entry", onclick: () => choose(id) }, el("small", { textContent: n + 1 }),
          el("span", {}, ...turns(cardById.get(id).meaning).map(t => el("span", { className: "turn", textContent: t }))));
        return b;
      })));
      cell.addEventListener("keydown", e => {
        const id = q.options[Number(e.key) - 1];
        if (id && !q.state && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); choose(id); }
      });
      return cell;
    }

    const input = el("input", { className: "entry", type: "text", value: q.typed, autocomplete: "off", autocapitalize: "none", spellcheck: false, enterKeyHint: "next" });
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
      const spaceSends = e.key === " " && !card.kind && !card.answers.some(a => a.trim().includes(" "));
      if (e.key === "Enter" || spaceSends) { e.preventDefault(); moveOn(cell, commit); }
    });
    cell.append(input);
    return cell;
  };

  const settle = (cell, q, card) => {
    cell.querySelector("input, .options")?.remove();
    cell.classList.add(q.state);
    if (card.kind) {
      const box = el("div", { className: "answer" }, ...turns(card.meaning).map((t, i) => el("span", { className: "turn" },
        ...(q.options ? [] : [el("i", { textContent: turns(card.romaji)[i] ?? "" })]), el("span", { textContent: t }))));
      if (q.state === "miss" && q.chose && cardById.has(q.chose)) box.append(el("small", { textContent: `You picked: ${cardById.get(q.chose).meaning.replaceAll("//", " ")}` }));
      if (explain.worth(card.show)) box.append(explain.button(card.show, card.romaji, card.meaning));
      cell.append(box);
      // The question hid how it's read. Now that it's answered, the kana can go above the kanji.
      cell.querySelectorAll(".prompt > .turn > b").forEach((b, i) => b.replaceChildren(...explain.ruby(turns(card.show)[i] ?? "")));
      if (q.state === "right") cell.append(pen(CIRCLE));
      return;
    }
    const box = el("div", { className: "answer" }, el("span", { textContent: card.kanji ? card.all.join(", ") : card.answers[0] }));
    const note = card.kanji ? card.meaning : card.note;
    if (note) box.append(el("small", { textContent: note }));
    if (card.kanji || explain.worth(card.show)) box.append(explain.button(card.show, card.answers[0], card.kanji ? card.meaning : card.note));
    cell.append(box);
    if (q.state === "right") cell.append(pen(CIRCLE));
  };

  // ── Sounds ────────────────────────────────────────────────
  let sound = load("sound", true) !== false;
  const volume = Number.isFinite(mine.soundVolume) ? Math.min(1, Math.max(0, mine.soundVolume)) : 0.5;
  const clip = file => Object.assign(new Audio(file), { preload: "auto", volume });
  const clips = { right: clip("sounds/right.mp3"), miss: clip("sounds/wrong.mp3") };
  const play = name => {
    if (!sound || !volume) return;
    Object.values(clips).forEach(c => c.pause());   // quick answers cut the last sound short instead of piling up
    clips[name].currentTime = 0;
    clips[name].preservesPitch = false;
    clips[name].playbackRate = name === "right" ? 1 + Math.min(progress.combo(), 10) * .04 : 1;   // rises as you get more right in a row
    clips[name].play().catch(() => { /* blocked or missing: the quiz carries on silently */ });
  };
  const setSound = on => { sound = on; save("sound", on); $("sound").setAttribute("aria-pressed", on); };

  const answer = (cell, q, card, right) => {
    q.state = right ? "right" : "miss";
    play(q.state);
    misses[q.id] = Math.max(0, (misses[q.id] || 0) + (right ? -1 : 2));
    if (!misses[q.id]) delete misses[q.id];
    save("misses", misses);
    progress.answer({ id: q.id, area: questions.areaOf(card), right });
    save("quiz", quiz);
    settle(cell, q, card);
    updateProgress();
  };

  // Move the cursor before the old input disappears, so a phone keeps its keyboard open.
  const moveOn = (cell, commit) => {
    const at = [...$("sheet").children].indexOf(cell);
    focusNext(at);
    commit();
    if (quiz.every(q => q.state)) endRound();
  };

  const focusNext = at => {
    const cells = [...$("sheet").children];
    const next = [...cells.slice(at + 1), ...cells.slice(0, Math.max(at, 0))].find(c => c.querySelector(".entry"));
    if (!next) return;
    next.querySelector(".entry").focus({ preventScroll: true });
    const box = next.getBoundingClientRect(), room = visualViewport?.height ?? innerHeight;
    if (box.top < 90 || box.bottom > room - 20) scrollBy({ top: box.top - room / 3, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const updateProgress = () => {
    const done = quiz.filter(q => q.state).length, missed = quiz.filter(q => q.state === "miss").length;
    $("progress").textContent = (loop ? `Round ${round}: ` : "") + `${done} of ${quiz.length} done` + (missed ? `, ${missed} missed` : "");
    $("finish").hidden = $("how").hidden = done === quiz.length;
    const picks = quiz.filter(q => q.options).length;
    $("how").textContent = picks === quiz.length ? "Pick the right meaning. On a keyboard, press 1 to 4."
      : (picks ? "Pick the meaning, or type the reading and press Enter." : "Type, then press Enter. Leave a square empty to come back to it.");
  };

  const showResult = () => {
    const right = quiz.filter(q => q.state === "right").length, missed = quiz.filter(q => q.state === "miss").map(q => cardById.get(q.id));
    const all = quiz.map(q => cardById.get(q.id)), box = $("result");
    const words = el("div", {}, el("h2", { textContent: `${right} of ${quiz.length} right` }),
      el("p", { textContent: missed.length ? "The dark squares below are the ones to look at again. Those you got wrong are saved in your Review." : "Perfect. You earned the flower circle that teachers draw on flawless work." }),
      el("p", { className: "hint", textContent: earned ? `+${earned} XP` : missed.length > right ? "No XP this time. Getting more right is what earns it." : "No new XP: each card earns it once a day." }));
    const acts = el("div", { className: "acts" });
    if (missed.length) acts.append(el("button", { className: "main", textContent: `Retry the ${missed.length} missed`, onclick: () => begin(missed) }));
    acts.append(el("button", { textContent: "Same quiz again", onclick: () => begin(all) }));
    const hint = progress.almost?.();
    box.replaceChildren(...(missed.length ? [] : [pen(FLOWER)]), words, acts, ...(hint ? [hint] : []));
    box.hidden = false;
    scrollTo(0, 0);
    box.focus({ preventScroll: true });
  };

  // ── The other pages: lessons.js, draw.js and me.js ────────
  const letters = text => text.normalize("NFKC").replace(/[^\p{L}\p{N}ー]/gu, "").toLowerCase();
  // A typed answer can be romaji or Japanese; spaces and punctuation don't matter.
  const sameSpelling = (typed, romaji, ja) => letters(typed) === letters(ja) || (/[a-z]/i.test(typed) && spell({ kind: "sentence" }, typed) === spell({ kind: "sentence" }, romaji));
  const showTop = () => scrollTo(0, 0);
  const openTab = name => { tab = name; save("open-tab", tab); drawPicker(); };
  const drawing = makeDrawing({ el, load, save, play, pen, CIRCLE, shuffle, progress, kana: KANA, kanji, LEVELS, cueFor, starred, switcher });
  const speech = makeSpeech({ el, volume: () => sound ? Math.min(1, volume * 1.6) : 0 });   // a voice is quieter than the answer sounds
  const explain = makeExplain({
    el, load, save, kana: KANA, speech, grammar: () => LEVELS.flatMap(l => grammar[l]), lessons: () => lessons.all,
    topics: () => [...phrases, ...talks.map(t => ({ ...t, talk: true }))],
  });
  const runner = makeRunner({ el, play, shuffle, sameSpelling, progress, drawing, speech, explain });
  const lessons = makeLessons({ el, load, save, pen, CIRCLE, FLOWER, shuffle, showTop, progress, runner });
  const questions = makeQuestions({
    shuffle, progress, lessons, speech, LEVELS, kana: KANA, kanji, grammar, phrases, talks, cardById, optionsFor, isRight,
    similar: (a, b) => [...key(a)].some(w => key(b).has(w)), reading: window.READING, pairs: window.PAIRS, stickerText: window.STICKERS,
  });
  const goTo = (name, page) => {
    if (page) games.open(page); quiz ? (tab = name, save("open-tab", tab), showPicker()) : openTab(name);
    showTop();
  };
  const me = makeMe({
    el, load, save, pen, CIRCLE, FLOWER, shuffle, showTop, progress, runner, explain, lessons, questions, LEVELS, kanji, grammar, cardById, go: goTo,
    headerChanged: due => { $("due").textContent = due > 99 ? "99+" : due || ""; $("due").hidden = !due; }, hub: () => habit.hub(), goals: () => habit.goals(), cheered: () => habit.cheered("goal"), ranks: () => rankings,
  });
  const study = makeStudy({ el, load, save, pen, CIRCLE, shuffle, showTop, progress, runner, explain, lessons, questions, speech, writing: window.WRITING, LEVELS, me: () => me, go: goTo });
  const reader = makeReader({ el, load, save, pen, CIRCLE, shuffle, showTop, progress, runner, explain, speech, study, questions, LEVELS, switcher, me: () => me,
    go: name => openTab(name), openTalks: () => { shelf = "talks"; save("shelf", shelf); goTo("mine"); } });
  const habit = makeHabit({ $, el, load, save, pen, CIRCLE, FLOWER, progress, runner, questions, speech, explain, me, go: goTo, busy: study.running });
  const rankings = makeRankings({ el, load, stories: reader, progress, questions, lessons, LEVELS, kanji, grammar, phrases, talks, FLOWER, go: goTo, promote: habit.promote });
  habit.welcome(rankings);
  const games = makePlay({ el, load, save, pen, CIRCLE, shuffle, showTop, progress, runner, explain, questions, speech, play, kanji, LEVELS, me, habit, go: goTo });
  progress.almost = habit.almost;
  const wrong = [...lessons.problems, ...reader.problems];
  if (wrong.length) { $("problem").hidden = false; $("problem").append(...wrong.map(p => el("p", { textContent: p }))); }

  // ── Buttons ───────────────────────────────────────────────
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
    if (tab === "lessons" && b.dataset.tab === "lessons" && lessons.isOpen()) return lessons.close();   // tapping Lessons again goes back to the list
    drawing.close();
    study.home();
    reader.home();
    games.home();
    if (quiz) { tab = b.dataset.tab; save("open-tab", tab); return showPicker(); }                   // from inside a quiz
    openTab(b.dataset.tab);
  });
  $("start").onclick = () => begin(pickedCards());
  $("weak").onclick = () => begin(weakCards());
  $("clear").onclick = () => { picked.clear(); save("chosen", []); markPicked(); };
  $("back").onclick = showPicker;
  document.querySelectorAll("[data-loop]").forEach(b => b.onclick = () => setLoop(!loop));
  markLoop();
  $("sound").onclick = () => setSound(!sound);
  setSound(sound);
  $("finish").onclick = () => {
    // Squares you never reached count as missed here, but not against your weak list.
    quiz.forEach(q => { if (!q.state) q.state = "miss"; });
    save("quiz", quiz);
    award();
    showQuiz();
  };

  // Pick up an unfinished quiz after a reload.
  drawPicker();
  const saved = load("quiz", null);
  if (Array.isArray(saved) && saved.length && saved.some(q => !q.state) && saved.every(q => cardById.has(q.id) && (q.options || []).every(id => cardById.has(id)))) { quiz = saved; showQuiz(); }
  games.fromLink();   // a challenge from a friend
}
