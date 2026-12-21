// How the quiz works. To change cards, colors or the title, use edit-me.js.
{
  const $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };

  // ── Saved on this device ──────────────────────────────────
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
  if (mine.title) { $("title").textContent = mine.title; document.title = mine.title + " kana quiz"; }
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
  if (problems.length) { $("problem").hidden = false; $("problem").append(...problems.map(p => el("p", { textContent: p }))); }

  const groups = [...KANA.hiragana, ...KANA.katakana].flatMap(s => s.groups).concat(decks);
  const cardById = new Map(groups.flatMap(g => g.cards).map(c => [c.id, c]));

  let tab = load("tab", "hiragana");
  if (!["hiragana", "katakana", "mine"].includes(tab)) tab = "hiragana";
  let picked = new Set(load("picked", ["hiragana-0-0", "hiragana-0-1"]).filter(id => groups.some(g => g.id === id)));
  let misses = load("misses", {});   // card id → how shaky it is
  let quiz = null;                   // [{ id, state: "" | "right" | "miss", typed }]

  // ── Picker ────────────────────────────────────────────────
  const toggle = ids => {
    const allOn = ids.every(id => picked.has(id));
    ids.forEach(id => allOn ? picked.delete(id) : picked.add(id));
    save("picked", [...picked]);
    markPicked();
  };

  const drawPicker = () => {
    document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === tab));
    if (tab === "mine") {
      const link = el("a", { href: "https://github.com/wavrain14b/LearningJap/edit/main/edit-me.js", textContent: "edit-me.js on GitHub" });
      $("groups").replaceChildren(
        el("p", {}, "Add or change these cards in ", link, "."),
        el("div", { className: "rows" }, ...decks.map(deck => {
          const b = el("button", { className: "deck", onclick: () => toggle([deck.id]) },
            el("b", { textContent: deck.name }), el("i", { lang: "ja", textContent: deck.cards.map(c => c.show).join("、") }));
          b.dataset.group = deck.id;
          return b;
        })));
    } else {
      $("groups").replaceChildren(...KANA[tab].map(section => {
        const ids = section.groups.map(g => g.id);
        const all = el("button", { className: "quiet", onclick: () => toggle(ids) });
        all.dataset.all = ids.join(" ");
        all.dataset.name = section.title.toLowerCase();
        return el("section", {},
          el("div", { className: "section-head" }, el("h2", { textContent: section.title }), all),
          el("div", { className: "rows" }, ...section.groups.map(g => {
            const b = el("button", { className: "row" + (section.title === "Combined" ? " wide" : ""), onclick: () => toggle([g.id]) },
              ...g.cards.map(c => el("span", { lang: "ja", textContent: c.show })));
            b.dataset.group = g.id;
            b.setAttribute("aria-label", `${tab} row ${g.cards.map(c => c.answers[0]).join(", ")}`);
            return b;
          })));
      }));
    }
    markPicked();
  };

  const pickedCards = () => groups.filter(g => picked.has(g.id)).flatMap(g => g.cards);
  const weakCards = () => Object.keys(misses).filter(id => misses[id] > 0 && cardById.has(id))
    .sort((a, b) => misses[b] - misses[a]).slice(0, weakCount).map(id => cardById.get(id));

  const markPicked = () => {
    document.querySelectorAll("[data-group]").forEach(b => b.setAttribute("aria-pressed", picked.has(b.dataset.group)));
    document.querySelectorAll("[data-all]").forEach(b => {
      const on = b.dataset.all.split(" ").every(id => picked.has(id));
      b.textContent = on ? "Unselect all" : "Select all";
      b.setAttribute("aria-label", `${b.textContent} ${b.dataset.name}`);
    });
    const n = pickedCards().length, weak = weakCards().length;
    $("count").textContent = n ? `${n} selected` : "Pick at least one row";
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
  const isRight = (card, typed) => card.answers.some(a => clean(a) === typed);
  const couldGrow = (card, typed) => card.answers.some(a => clean(a) !== typed && clean(a).startsWith(typed));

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
    const cell = el("div", { className: "cell" + (size > 5 ? " w3" : size > 2 ? " w2" : "") },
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
    const box = el("div", { className: "answer" }, el("span", { textContent: card.answers[0] }));
    if (card.note) box.append(el("small", { textContent: card.note }));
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
  $("clear").onclick = () => { picked.clear(); save("picked", []); markPicked(); };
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
