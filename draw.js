// Writing by hand: the drawing square, the stroke checker and the Draw tab.
// Stroke order comes from strokes.js, which is only loaded the first time you draw.

window.makeDrawing = ({ $, el, load, save, play, pen, CIRCLE, shuffle, progress, kana, kanji, LEVELS, cueFor, starred, switcher }) => {
  const SVG = "http://www.w3.org/2000/svg";
  const svg = (tag, attrs) => { const n = document.createElementNS(SVG, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Stroke data, loaded on demand ─────────────────────────
  let strokes, loading;
  const loadStrokes = () => loading ??= new Promise((done, fail) => {
    const s = document.createElement("script");
    s.src = "strokes.js";
    s.onload = () => {
      strokes = new Map((window.STROKES || "").split("\n").filter(l => l.includes("|")).map(l => { const [c, d] = l.split("|"); return [c, d.split(";")]; }));
      strokes.size ? done(strokes) : fail();
    };
    s.onerror = () => { loading = null; fail(); };
    document.head.append(s);
  });

  // ── Comparing a drawn stroke with the right one ───────────
  const POINTS = 24;
  const along = path => { const n = path.getTotalLength(); return { n, at: Array.from({ length: POINTS }, (_, i) => { const p = path.getPointAtLength(n * i / (POINTS - 1)); return [p.x, p.y]; }) }; };
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const even = drawn => {
    const far = [0];
    for (let i = 1; i < drawn.length; i++) far.push(far[i - 1] + gap(drawn[i], drawn[i - 1]));
    const n = far.at(-1), out = [];
    for (let k = 0, i = 1; k < POINTS; k++) {
      const want = n * k / (POINTS - 1);
      while (i < far.length - 1 && far[i] < want) i++;
      const a = drawn[i - 1], b = drawn[i], t = far[i] === far[i - 1] ? 0 : (want - far[i - 1]) / (far[i] - far[i - 1]);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return { n, at: out };
  };
  const apart = (a, b) => a.at.reduce((sum, p, i) => sum + gap(p, b.at[i]), 0) / POINTS;
  // Short strokes are held to a tighter distance than long ones.
  const fits = (mine, right) => {
    const near = Math.min(20, 10 + right.n * .12), ends = Math.min(30, 16 + right.n * .15);
    return apart(mine, right) <= near && gap(mine.at[0], right.at[0]) <= ends && gap(mine.at.at(-1), right.at.at(-1)) <= ends;
  };

  // ── The square you draw in ────────────────────────────────
  // mode "trace" shows the character faintly; "memory" shows a stroke only after two misses.
  const makePad = (char, mode, finished) => {
    const paths = strokes.get(char);
    const board = svg("svg", { viewBox: "0 0 109 109", class: "pad", role: "img", "aria-label": `Square for drawing ${char}` });
    board.append(svg("path", { d: "M54.5 0V109M0 54.5H109", class: "pad-guide" }));
    const ghosts = svg("g", { class: "pad-ghost" }), hint = svg("g", { class: "pad-hint" }), inked = svg("g", { class: "pad-ink" }), live = svg("polyline", { class: "pad-live" });
    board.append(ghosts, hint, inked, live);
    const say = el("p", { className: "hint pad-say" });
    say.setAttribute("aria-live", "polite");
    const node = el("div", { className: "pad-box" }, board, say);
    const models = paths.map(d => { const p = svg("path", { d }); return p; });
    models.forEach(m => { const g = svg("g", { visibility: "hidden" }); g.append(m); board.append(g); });
    let shapes, at = 0, misses = 0, tries = 0, drawing = null, over = false, timers = [];

    const showHint = () => {
      hint.replaceChildren();
      if (over || (mode === "memory" && tries < 2)) return;
      const start = models[at].getPointAtLength(0);
      hint.append(svg("path", { d: paths[at] }), svg("circle", { cx: start.x, cy: start.y, r: 3.4 }));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      at = misses = tries = 0; over = false; drawing = null;
      inked.replaceChildren(); live.setAttribute("points", "");
      ghosts.replaceChildren(...(mode === "trace" ? paths.map(d => svg("path", { d })) : []));
      say.textContent = `${paths.length} ${paths.length === 1 ? "stroke" : "strokes"}. ${mode === "trace" ? "Start at the dot." : "Draw it from memory."}`;
      requestAnimationFrame(() => { if (board.isConnected) showHint(); });
    };
    // Plays the strokes in order, then clears the square again.
    const demo = () => {
      reset();
      over = true;
      hint.replaceChildren();
      const step = calm() ? 0 : 520;
      paths.forEach((d, i) => timers.push(setTimeout(() => {
        const start = models[i].getPointAtLength(0), number = svg("text", { x: start.x - 5, y: start.y - 2, class: "pad-number" });
        number.textContent = i + 1;
        inked.append(svg("path", { d, pathLength: 1, class: "pad-play" }), number);
        say.textContent = `Stroke ${i + 1} of ${paths.length}`;
      }, step * i)));
      timers.push(setTimeout(reset, step * paths.length + 1800));
    };

    const spot = e => { const r = board.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 109, (e.clientY - r.top) / r.height * 109]; };
    board.addEventListener("pointerdown", e => {
      if (over || e.button > 0) return;
      e.preventDefault();
      try { board.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
      drawing = [spot(e)];
    });
    board.addEventListener("pointermove", e => {
      if (!drawing) return;
      for (const m of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) drawing.push(spot(m));
      live.setAttribute("points", drawing.map(q => q.map(v => v.toFixed(1)).join(",")).join(" "));
    });
    const lift = () => {
      if (!drawing) return;
      const drawn = drawing;
      drawing = null;
      live.setAttribute("points", "");
      if (drawn.length < 2) return;
      const mine = even(drawn);
      if (mine.n < 3) return;
      shapes ??= models.map(along);
      // Close enough isn't enough if it's plainly a later stroke, or this one drawn backwards.
      const flipped = { n: mine.n, at: [...mine.at].reverse() }, off = apart(mine, shapes[at]);
      const better = other => off > 4 && apart(...other) < off * .5;
      const backwards = fits(flipped, shapes[at]) && better([flipped, shapes[at]]);
      const later = shapes.findIndex((s, i) => i > at && fits(mine, s) && better([mine, s]));
      if (!backwards && later < 0 && fits(mine, shapes[at])) {
        inked.append(svg("path", { d: paths[at] }));
        at++; tries = 0;
        if (at === paths.length) {
          over = true;
          hint.replaceChildren(); ghosts.replaceChildren();
          say.textContent = misses ? `Done, with ${misses} ${misses === 1 ? "miss" : "misses"}.` : "Perfect strokes.";
          board.classList.add("pad-done");
          return finished?.({ misses, strokes: paths.length, right: misses <= Math.max(1, Math.floor(paths.length / 5)) });
        }
        say.textContent = `Good. Stroke ${at + 1} of ${paths.length}.`;
      } else {
        misses++; tries++;
        say.textContent = backwards ? "Right line, but drawn from the other end." : later > 0 ? `That one is stroke ${later + 1}. Stroke ${at + 1} comes first.` : tries >= 2 ? "Follow the dark line, starting at the dot." : "Not that one. Try the stroke again.";
      }
      showHint();
    };
    board.addEventListener("pointerup", lift);
    board.addEventListener("pointercancel", () => { drawing = null; live.setAttribute("points", ""); });
    reset();
    return { node, reset: () => { board.classList.remove("pad-done"); reset(); }, demo: () => { board.classList.remove("pad-done"); demo(); } };
  };

  // ── The Draw tab ──────────────────────────────────────────
  const single = script => kana[script].flatMap(s => s.groups).flatMap(g => g.cards).filter(c => [...c.show].length === 1);
  const SETS = { hiragana: () => single("hiragana"), katakana: () => single("katakana"), ...Object.fromEntries(LEVELS.map(l => [l, () => kanji[l]])) };
  let set = load("draw-set", "hiragana"), mode = load("draw-mode", "trace");
  if (!SETS[set]) set = "hiragana";
  if (mode !== "memory") mode = "trace";
  let open = null;   // { queue: [cards], at, results }

  const failed = root => root.replaceChildren(el("p", { textContent: "The stroke data didn't load. Check that strokes.js is in the same folder as index.html, then reload." }));

  const about = card => el("div", { className: "turn draw-about" }, el("b", { lang: "ja", textContent: card.show }),
    el("i", { textContent: card.kanji ? card.all.join(", ") : card.answers[0] }),
    ...(card.kanji ? [el("span", { textContent: card.meaning })] : [el("span", {}, ...starred(cueFor(card).cue || ""))]));

  const drawOne = root => {
    const card = open.queue[open.at], many = open.queue.length > 1;
    const side = el("div", { className: "draw-side" }), acts = el("div", { className: "acts" });
    let counted = false;
    const pad = makePad(card.show, mode, result => {
      play(result.right ? "right" : "miss");
      if (!counted) {
        counted = true;
        progress.answer({ id: "w:" + card.show, area: "Writing", right: result.right });
        open.results.push(result.right);
      }
      const last = open.at === open.queue.length - 1;
      const next = el("button", { className: "main", textContent: last ? (many ? "See how you did" : "Done") : "Next", onclick: () => { last ? end(root) : (open.at++, draw(root)); } });
      acts.replaceChildren(next, el("button", { textContent: "Draw it again", onclick: () => { pad.reset(); buttons(); } }));
      side.querySelector(".draw-score")?.remove();
      side.prepend(el("div", { className: "score draw-score" }, ...(result.right ? [pen(CIRCLE)] : []), el("div", {}, el("h3", { textContent: result.misses ? `${result.misses} ${result.misses === 1 ? "miss" : "misses"}` : "Perfect strokes" }),
        el("p", { textContent: result.right ? "That counts as right." : "Watch the stroke order, then draw it again." }))));
      next.focus({ preventScroll: true });
    });
    const buttons = () => acts.replaceChildren(el("button", { textContent: "Show me the order", onclick: pad.demo }), el("button", { className: "quiet", textContent: "Start over", onclick: pad.reset }),
      ...(open.at < open.queue.length - 1 ? [el("button", { className: "quiet", textContent: "Skip", onclick: () => { open.at++; draw(root); } })] : []));
    buttons();
    side.append(...(mode === "memory" ? [el("div", { className: "turn" }, el("span", { className: "prompt-en", textContent: card.kanji ? card.meaning : card.answers[0] }), ...(card.kanji ? [el("i", { textContent: card.under.join(", ") })] : [el("i", { textContent: set })]))] : [about(card)]), acts);
    root.replaceChildren(el("div", { className: "tools" }, el("button", { className: "quiet back", textContent: "All characters", onclick: () => { open = null; draw(root); } }),
      el("p", { className: "hint", textContent: many ? `${open.at + 1} of ${open.queue.length}` : "" })), el("div", { className: "draw-page" }, pad.node, side));
  };

  const end = root => {
    const right = open.results.filter(Boolean).length, total = open.results.length;
    const xp = progress.finish(right, total), many = open.queue.length > 1, queue = open.queue;
    if (!many) { open = null; return draw(root); }
    root.replaceChildren(el("div", { className: "score" }, ...(total && right === total ? [pen(CIRCLE)] : []), el("div", {}, el("h2", { textContent: `${right} of ${total} drawn well` }), el("p", { textContent: xp ? `+${xp} XP` : "Characters earn XP once a day." }))),
      el("div", { className: "acts" }, el("button", { className: "main", textContent: "Draw ten more", onclick: () => begin(root, pickTen()) }), el("button", { textContent: "Same ones again", onclick: () => begin(root, queue) }), el("button", { className: "quiet", textContent: "All characters", onclick: () => { open = null; draw(root); } })));
  };

  const begin = (root, queue) => { progress.start(); open = { queue, at: 0, results: [] }; draw(root); };
  // Ten to draw: ones you've missed, then ones you haven't learned, in order.
  const pickTen = () => {
    const cards = SETS[set]().filter(c => strokes.has(c.show)), id = c => "w:" + c.show;
    const shaky = cards.filter(c => progress.p.review[id(c)]), rest = cards.filter(c => !progress.p.review[id(c)] && !progress.learned(id(c)));
    return shuffle([...shaky, ...rest, ...shuffle(cards)].filter((c, i, all) => all.indexOf(c) === i).slice(0, 10));
  };

  const drawChart = root => {
    const cards = SETS[set]().filter(c => strokes.has(c.show));
    const sets = switcher("Characters to draw", [["hiragana", "Hiragana"], ["katakana", "Katakana"], ...LEVELS.map(l => [l, l])], set, v => { set = v; save("draw-set", v); draw(root); });
    sets.classList.add("draw-sets");
    root.replaceChildren(
      el("div", { className: "tools" }, sets,
        switcher("How to draw", [["trace", "Trace"], ["memory", "From memory"]], mode, v => { mode = v; save("draw-mode", v); draw(root); })),
      el("div", { className: "next" }, el("div", {}, el("h2", { textContent: "Draw ten characters" }), el("p", { textContent: "The app checks each stroke's shape, direction and order." })), el("button", { className: "main", textContent: "Start drawing", onclick: () => begin(root, pickTen()) })),
      el("section", {}, el("div", { className: "section-head" }, el("h2", { textContent: "Or pick one" }), el("p", { className: "hint", textContent: `${cards.filter(c => progress.learned("w:" + c.show)).length} of ${cards.length} learned` })),
        el("div", { className: "chars found" }, ...cards.map(c => {
          const b = el("button", { className: "char", onclick: () => begin(root, [c]) }, el("span", { lang: "ja", textContent: c.show }), el("small", { textContent: c.kanji ? c.under[0] : c.answers[0] }));
          if (progress.learned("w:" + c.show)) { b.classList.add("learned"); b.append(pen(CIRCLE)); }
          return b;
        }))),
      el("p", { className: "hint" }, "A few characters look different by hand. In print, the last strokes of ", el("b", { lang: "ja", textContent: "さ" }), " (sa) and ", el("b", { lang: "ja", textContent: "き" }), " (ki) join up. When you write them, lift the pen and leave a gap before the bottom curve. It's still the same character."),
      el("p", { className: "credit" }, "Stroke order: ", el("a", { href: "https://kanjivg.tagaini.net", textContent: "KanjiVG" }), " by Ulrich Apel, CC BY-SA 3.0."));
  };

  const draw = root => {
    if (strokes) return open ? drawOne(root) : drawChart(root);
    root.replaceChildren(el("p", { textContent: "Getting the stroke order…" }));
    const here = () => root.firstChild?.textContent.startsWith("Getting");
    loadStrokes().then(() => here() && draw(root), () => here() && failed(root));
  };
  return { draw, close: () => { open = null; }, isOpen: () => !!open, makePad, loadStrokes, has: c => strokes?.has(c) };
};
