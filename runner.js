// Asks questions one at a time. Lessons, dailies, reviews and level assessments all use this.
//
// A question is one of these, plus an id and an area so the answer can be remembered:
//   options: [{ text, romaji, right, ja }]   pick one
//   typed: true                              type it (check(text) decides, or the item's own spelling)
//   tiles: ["私", "は", …]                    put the pieces in order
//   draw: "字", mode: "trace" | "memory"     draw it
//   say: true                                say it out loud, then judge yourself
//   study: node                              something to read first, never scored
//
// It can also have:
//   listen: "…"        Japanese to hear instead of read
//   why: "…"           an explanation offered after a miss
//   another: () => q   a fresh question on the same thing, used when a miss is asked again

window.makeRunner = ({ el, play, shuffle, sameSpelling, progress, drawing, speech }) => {
  const line = (ja, romaji, en, tag = "div") => el(tag, { className: "turn" },
    el("b", { lang: "ja" }, ja.replaceAll("//", "\n"), ...(/[＿]/.test(ja) ? [] : [speech.button(ja)])), ...(romaji ? [el("i", { textContent: romaji.replaceAll("//", "\n") })] : []), ...(en ? [el("span", { textContent: en.replaceAll("//", "\n") })] : []));

  // Finds what differs between a typed answer and the right one, so a miss teaches something.
  const compare = (typed, item) => {
    const romaji = /[a-z]/i.test(typed), cut = t => romaji ? t.toLowerCase().replace(/[^a-z' ]/g, "").trim().split(/\s+/) : [...t.replace(/[\s。、！？!?]/g, "")];
    const mine = cut(typed), right = cut(romaji ? item.romaji.split(", ")[0] : item.ja), n = mine.length, m = right.length;
    const same = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));   // longest common run of words
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) same[i][j] = mine[i] === right[j] ? same[i + 1][j + 1] + 1 : Math.max(same[i + 1][j], same[i][j + 1]);
    const marked = [], extra = [], missing = [];
    for (let i = 0, j = 0; i < n || j < m;) {
      if (i < n && j < m && mine[i] === right[j]) { marked.push([right[j], true]); i++; j++; }
      else if (j < m && (i >= n || same[i][j + 1] >= same[i + 1][j])) { marked.push([right[j], false]); missing.push(right[j]); j++; }
      else extra.push(mine[i++]);
    }
    const a = mine.join(""), b = right.join(""), particle = w => /^(wa|ga|o|wo|ni|de|e|no|to|mo|kara|made|は|が|を|に|で|へ|の|と|も)$/.test(w);
    const past = /(mashita|deshita|katta|ました|でした|かった)/, negative = /(masen|nai|ません|ない)/, asks = romaji ? /ka$/ : /か$/;
    let tip = "";
    if (past.test(b) && !past.test(a)) tip = "This one is in the past.";
    else if (!past.test(b) && past.test(a)) tip = "This one isn't in the past.";
    else if (negative.test(b) && !negative.test(a)) tip = "This one is negative.";
    else if (!negative.test(b) && negative.test(a)) tip = "This one isn't negative.";
    else if (missing.length === 1 && extra.length === 1 && particle(missing[0]) && particle(extra[0])) tip = `The particle is ${missing[0]} here, not ${extra[0]}.`;
    else if (missing.length === 1 && !extra.length && particle(missing[0])) tip = `The particle ${missing[0]} is missing.`;
    else if (asks.test(b) && !asks.test(a)) tip = "It's a question, so it ends in ka.";
    else if (extra.length && [...extra].sort().join() === [...missing].sort().join()) tip = "Right words, different order.";
    else if (n === m && missing.length === 1) tip = "Only one part is different.";
    // Show the marks only when enough of it matched to be worth comparing.
    return { tip, marked: romaji ? (same[0][0] ? marked.map(([w, ok]) => [w + " ", ok]) : []) : same[0][0] * 2 >= m ? marked : [] };
  };

  // `retry` asks missed questions once more at the end. Only first tries count toward the score.
  const run = async (box, list, finished, { retry = false, left, more } = {}) => {
    // In a timed run, `left()` gives the milliseconds remaining and `more()` deals more questions.
    let questions = [...list], at = 0;
    if (questions.some(q => q.draw)) {
      box.replaceChildren(el("p", { textContent: "Getting the stroke order…" }));
      try { await drawing.loadStrokes(); } catch { questions = questions.filter(q => !q.draw); }
      questions = questions.filter(q => !q.draw || drawing.has(q.draw));
      if (!box.isConnected) return;
    }
    if (!questions.length) return box.replaceChildren(el("p", { textContent: "The stroke data didn't load. Check that strokes.js is next to index.html, then reload." }));
    progress.start();
    const results = [];
    const squares = el("div", { className: "steps" });
    squares.setAttribute("aria-hidden", "true");
    const stage = el("div", { className: "stage", tabIndex: -1 });
    const status = el("p", { className: "hint" });
    box.replaceChildren(el("div", { className: "steps-row" }, squares, status), stage);
    if (more) squares.hidden = true;
    const showStatus = () => { status.textContent = more ? `${results.filter(Boolean).length} right so far` : `${at + 1} of ${questions.length}`; };
    const last = () => more ? left() <= 0 : at + 1 >= questions.length;

    const ask = () => {
      const q = questions[at];
      speech.stop();
      squares.replaceChildren(...questions.map((_, i) => el("span", { className: results[i] === undefined ? (i === at ? "now" : "") : results[i] ? "on" : "off" })));
      showStatus();
      const area = el("div");
      stage.replaceChildren(el("h4", { textContent: q.again ? `Once more. ${q.label}` : q.label }),
        ...(q.ja && !q.listen ? [line(q.ja, q.romaji, "")] : []), ...(q.prompt ? [el("p", { className: "prompt-en", textContent: q.prompt })] : []), area);
      if (/\bread(ing)?\b/.test(q.label)) stage.querySelector(".hear")?.remove();   // hearing it would give the answer away
      stage.onkeydown = null;
      const next = () => {
        const stop = last();
        at++;
        if (more && !stop && at >= questions.length) questions.push(...more());
        !stop && at < questions.length ? ask() : finish();
      };
      // Once you know a card well, its romaji waits behind a button.
      if (q.ja && q.romaji && q.id && !q.study && progress.learned(q.id)) {
        const i = stage.querySelector(".turn i");
        i.hidden = true;
        i.after(el("button", { className: "quiet show-romaji", type: "button", textContent: "Show romaji", onclick: e => { i.hidden = false; e.currentTarget.remove(); } }));
      }
      if (q.listen) {
        const row = el("div", { className: "acts" }, el("button", { textContent: "Play it", onclick: () => speech.say(q.listen) }), el("button", { className: "quiet", textContent: "Slowly", onclick: () => speech.say(q.listen, { slow: true }) }));
        area.before(row);
        speech.say(q.listen);
      }

      if (q.study) {
        const go = el("button", { className: "main", textContent: "Got it, test me", onclick: () => { results[at] = true; next(); } });
        area.append(q.study);
        area.after(el("div", { className: "acts" }, go));
        return go.focus({ preventScroll: true });
      }

      const settle = (right, note, allowOverride, typed) => {
        results[at] = right;
        play(right ? "right" : "miss");
        const forgive = q.id ? progress.answer({ id: q.id, area: q.area, lesson: q.lesson, once: q.once, right }) : null;
        stage.onkeydown = null;
        squares.children[at].className = right ? "on" : "off";
        const repeat = !right && retry && !q.again ? { ...(q.another?.() || q), again: true } : null;
        if (repeat) { questions.splice(more ? Math.min(at + 4, questions.length) : questions.length, 0, repeat); squares.append(el("span")); }
        showStatus();
        const diff = !right && typed && q.item?.romaji ? compare(typed, q.item) : null;
        const head = el("b", { textContent: right ? "Right" : "Not quite" });
        const feedback = el("div", { className: "feedback " + (right ? "right" : "miss") }, head, ...(note ? [el("p", { textContent: note })] : []),
          ...(diff?.tip ? [el("p", { textContent: diff.tip })] : []),
          ...(q.item ? [line(q.item.ja, q.item.romaji, q.item.en)] : []),
          ...(diff?.marked.some(([, ok]) => !ok) && diff.marked.length ? [el("p", { className: "diff" }, "Look at: ", ...diff.marked.map(([w, ok]) => ok ? w : el("mark", { textContent: w })))] : []),
          ...(!right && q.why ? [el("details", {}, el("summary", { textContent: "Why?" }), el("p", { textContent: q.why }))] : []));
        feedback.setAttribute("role", "status");
        const go = el("button", { className: "main", textContent: last() ? "See how you did" : "Next", onclick: next });
        const acts = el("div", { className: "acts" }, go);
        if (allowOverride) acts.append(el("button", { className: "quiet", textContent: "My answer means the same", onclick: e => {
          forgive?.();
          if (repeat) { questions.splice(questions.indexOf(repeat), 1); squares.lastChild.remove(); if (last()) go.textContent = "See how you did"; }
          results[at] = true; showStatus(); squares.children[at].className = "on"; head.textContent = "Counted as right"; feedback.className = "feedback right"; e.currentTarget.remove(); go.focus();
        } }));
        area.after(feedback, acts);
        go.focus({ preventScroll: true });
        acts.scrollIntoView({ block: "nearest" });
      };

      if (q.draw) {
        let counted = false;
        const pad = drawing.makePad(q.draw, q.mode || "memory", result => {
          help.remove();
          if (!counted) { counted = true; settle(result.right, result.misses ? `${result.misses} ${result.misses === 1 ? "miss" : "misses"} in ${result.strokes} ${result.strokes === 1 ? "stroke" : "strokes"}` : "Perfect strokes"); }
        });
        const help = el("div", { className: "acts" }, el("button", { textContent: "Show me the order", onclick: pad.demo }), el("button", { className: "quiet", textContent: "Start over", onclick: pad.reset }));
        area.append(pad.node, help);
        stage.focus({ preventScroll: true });
      } else if (q.tiles) {
        const target = q.tiles.join(""), slot = el("div", { className: "tiles built", lang: "ja" }), bank = el("div", { className: "tiles", lang: "ja" });
        slot.setAttribute("aria-label", "Your sentence");
        const check = el("button", { className: "main", textContent: "Check", disabled: true });
        let mixed = shuffle(q.tiles);
        for (let i = 0; i < 5 && mixed.join("") === target; i++) mixed = shuffle(q.tiles);
        const tiles = mixed.map(text => {
          const b = el("button", { textContent: text, onclick: () => { (b.parentElement === bank ? slot : bank).append(b); check.disabled = !!bank.childElementCount; } });
          return b;
        });
        bank.append(...tiles);
        check.onclick = () => {
          const said = [...slot.children].map(b => b.textContent).join(""), right = said === target;
          tiles.forEach(b => b.disabled = true);
          check.remove(); bank.remove();
          settle(right, right ? "" : `You wrote: ${said}`, !right, said);
        };
        area.className = "build";
        area.append(slot, bank, check);
        tiles[0].focus({ preventScroll: true });
      } else if (q.say) {
        const reveal = el("button", { className: "main", textContent: "I said it. Show the answer", onclick: () => {
          speech.say(q.item.ja);
          const judge = right => { acts.remove(); shown.remove(); settle(right, ""); };
          const shown = line(q.item.ja, q.item.romaji, ""), acts = el("div", { className: "acts" }, el("button", { className: "main", textContent: "I said that", onclick: () => judge(true) }), el("button", { textContent: "Not quite", onclick: () => judge(false) }));
          reveal.replaceWith(shown, acts);
          acts.firstChild.focus({ preventScroll: true });
        } });
        area.append(reveal);
        reveal.focus({ preventScroll: true });
      } else if (q.typed) {
        const input = el("input", { type: "text", className: "type-in", autocomplete: "off", autocapitalize: "none", spellcheck: false, enterKeyHint: "done" });
        input.setAttribute("aria-label", "Your answer");
        const form = el("form", { onsubmit: e => {
          e.preventDefault();
          if (!input.value.trim() || input.disabled) return;
          input.disabled = true;
          form.querySelector("button").remove();
          const right = q.check ? q.check(input.value) : sameSpelling(input.value, q.item.romaji, q.item.ja);
          settle(right, right ? "" : `You wrote: ${input.value.trim()}`, !right && !q.check, input.value.trim());
        } }, input, el("button", { textContent: "Check" }));
        area.append(form);
        input.focus({ preventScroll: true });
      } else {
        const options = shuffle(q.options);
        const buttons = options.map((o, i) => el("button", { onclick: () => {
          buttons.forEach((b, n) => { b.disabled = true; if (options[n].right) b.classList.add("was-right"); });
          if (!o.right) buttons[i].classList.add("was-wrong");
          settle(!!o.right, "");
        } }, el("small", { textContent: i + 1 }), el("span", { className: "turn" }, el(o.ja ? "b" : "span", { lang: o.ja ? "ja" : "en", textContent: o.text.replaceAll("//", "\n") }), ...(o.romaji ? [el("i", { textContent: o.romaji })] : []))));
        area.append(el("div", { className: "options" }, ...buttons));
        stage.onkeydown = e => {
          const b = buttons[Number(e.key) - 1];
          if (b && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); b.click(); }
        };
        stage.focus({ preventScroll: true });
      }
    };

    const finish = () => {
      squares.parentElement.remove();
      speech.stop();
      const scored = results.filter((_, i) => questions[i] && !questions[i].study && !questions[i].again), right = scored.filter(Boolean).length;
      const xp = progress.finish(right, scored.length);
      finished(stage, { right, total: scored.length, percent: scored.length ? Math.round(right / scored.length * 100) : 100, xp });
      const hint = progress.almost?.();   // the nearest reward, from habit.js
      if (hint) stage.append(hint);
      stage.scrollIntoView({ block: "nearest" });
    };
    ask();
    box.scrollIntoView({ block: "nearest" });
  };
  return { run, line, compare };
};
