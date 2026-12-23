// Asks questions one at a time. Lessons, dailies, reviews and level assessments all use this.
//
// A question is one of these, plus an id and an area so the answer can be remembered:
//   options: [{ text, romaji, right, ja }]   pick one
//   typed: true                              type it (check(text) decides, or the item's own spelling)
//   tiles: ["私", "は", …]                    put the pieces in order
//   draw: "字", mode: "trace" | "memory"     draw it
//   study: node                              something to read first, never scored

window.makeRunner = ({ el, play, shuffle, sameSpelling, progress, drawing }) => {
  const line = (ja, romaji, en, tag = "div") => el(tag, { className: "turn" },
    el("b", { lang: "ja", textContent: ja.replaceAll("//", "\n") }), ...(romaji ? [el("i", { textContent: romaji.replaceAll("//", "\n") })] : []), ...(en ? [el("span", { textContent: en.replaceAll("//", "\n") })] : []));

  // `retry` asks missed questions once more at the end. Only first tries count toward the score.
  const run = async (box, list, finished, { retry = false } = {}) => {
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

    const ask = () => {
      const q = questions[at];
      squares.replaceChildren(...questions.map((_, i) => el("span", { className: results[i] === undefined ? (i === at ? "now" : "") : results[i] ? "on" : "off" })));
      status.textContent = `${at + 1} of ${questions.length}`;
      const area = el("div");
      stage.replaceChildren(el("h4", { textContent: q.again ? `Once more. ${q.label}` : q.label }),
        ...(q.ja ? [line(q.ja, q.romaji, "")] : []), ...(q.prompt ? [el("p", { className: "prompt-en", textContent: q.prompt })] : []), area);
      stage.onkeydown = null;
      const next = () => { at++; at < questions.length ? ask() : finish(); };

      if (q.study) {
        const go = el("button", { className: "main", textContent: "Got it, test me", onclick: () => { results[at] = true; next(); } });
        area.append(q.study);
        area.after(el("div", { className: "acts" }, go));
        return go.focus({ preventScroll: true });
      }

      const settle = (right, note, allowOverride) => {
        results[at] = right;
        play(right ? "right" : "miss");
        const forgive = q.id ? progress.answer({ id: q.id, area: q.area, lesson: q.lesson, right }) : null;
        stage.onkeydown = null;
        squares.children[at].className = right ? "on" : "off";
        const repeat = !right && retry && !q.again ? { ...q, again: true } : null;
        if (repeat) { questions.push(repeat); squares.append(el("span")); status.textContent = `${at + 1} of ${questions.length}`; }
        const head = el("b", { textContent: right ? "Right" : "Not quite" });
        const feedback = el("div", { className: "feedback " + (right ? "right" : "miss") }, head, ...(note ? [el("p", { textContent: note })] : []),
          ...(q.item ? [line(q.item.ja, q.item.romaji, q.item.en)] : []));
        feedback.setAttribute("role", "status");
        const go = el("button", { className: "main", textContent: at + 1 < questions.length ? "Next" : "See how you did", onclick: next });
        const acts = el("div", { className: "acts" }, go);
        if (allowOverride) acts.append(el("button", { className: "quiet", textContent: "My answer means the same", onclick: e => {
          forgive?.();
          if (repeat) { questions.splice(questions.indexOf(repeat), 1); squares.lastChild.remove(); status.textContent = `${at + 1} of ${questions.length}`; if (at + 1 === questions.length) go.textContent = "See how you did"; }
          results[at] = true; squares.children[at].className = "on"; head.textContent = "Counted as right"; feedback.className = "feedback right"; e.currentTarget.remove(); go.focus();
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
          settle(right, "", !right);
        };
        area.className = "build";
        area.append(slot, bank, check);
        tiles[0].focus({ preventScroll: true });
      } else if (q.typed) {
        const input = el("input", { type: "text", className: "type-in", autocomplete: "off", autocapitalize: "none", spellcheck: false, enterKeyHint: "done" });
        input.setAttribute("aria-label", "Your answer");
        const form = el("form", { onsubmit: e => {
          e.preventDefault();
          if (!input.value.trim() || input.disabled) return;
          input.disabled = true;
          form.querySelector("button").remove();
          const right = q.check ? q.check(input.value) : sameSpelling(input.value, q.item.romaji, q.item.ja);
          settle(right, right ? "" : `You wrote: ${input.value.trim()}`, !right && !q.check);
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
      const scored = results.filter((_, i) => !questions[i].study && !questions[i].again), right = scored.filter(Boolean).length;
      const xp = progress.finish(right, scored.length);
      finished(stage, { right, total: scored.length, percent: scored.length ? Math.round(right / scored.length * 100) : 100, xp });
      stage.scrollIntoView({ block: "nearest" });
    };
    ask();
    box.scrollIntoView({ block: "nearest" });
  };
  return { run, line };
};
