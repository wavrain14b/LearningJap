// Takes a line of Japanese apart: each word, how its kanji are read there and why, and when people say it.
// The data is in breakdown.js. The notes you can edit are in background.js.

window.makeExplain = ({ el, load, save, kana, speech, topics, grammar, lessons }) => {
  const KANJI = /[一-龯々]/, MARKS = /[\s。、．，・？！?!「」『』（）()…―—"“”：:~～〜→\/]/;

  // ── Romaji for a bit of kana ──────────────────────────────
  const sound = new Map([...kana.hiragana, ...kana.katakana].flatMap(s => s.groups).flatMap(g => g.cards).map(c => [c.show, c.answers[0]]));
  const extra = { "ゔ": "vu", "ヴ": "vu", "ぁ": "a", "ぃ": "i", "ぅ": "u", "ぇ": "e", "ぉ": "o", "ァ": "a", "ィ": "i", "ゥ": "u", "ェ": "e", "ォ": "o", "ゎ": "wa", "ゐ": "i", "ゑ": "e", "を": "o" };
  const small = { "ァ": "a", "ィ": "i", "ゥ": "u", "ェ": "e", "ォ": "o", "ぁ": "a", "ぃ": "i", "ぅ": "u", "ぇ": "e", "ぉ": "o" };
  const roman = text => {
    let out = "", twice = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === "っ" || c === "ッ") { twice = true; continue; }
      if (c === "ー") { out += out.at(-1) ?? ""; continue; }
      let r = sound.get(c + (text[i + 1] ?? "")) ?? { "ぢゃ": "ja", "ぢゅ": "ju", "ぢょ": "jo" }[c + text[i + 1]];
      if (r) i++;
      else {
        r = sound.get(c) ?? extra[c] ?? c;
        const v = small[text[i + 1]];
        if (v && !small[c]) { r = (({ "フ": "f", "ヴ": "v", "シ": "sh", "チ": "ch", "ジ": "j", "ウ": "w", "ツ": "ts" })[c] ?? r.slice(0, -1)) + v; i++; }
      }
      out += twice ? (r.startsWith("ch") ? "t" : r[0]) + r : r;
      twice = false;
    }
    return out;
  };

  // ── The data, read the first time it's needed ─────────────
  let D;
  const rows = (text, by = "|") => (text || "").trim().split("\n").filter(Boolean).map(l => l.split(by).map(s => s.trim()));
  const data = () => {
    if (D) return D;
    const B = window.BREAKDOWN || {};
    const words = rows(B.words).map(([base, reading, gloss]) => ({ base, reading: reading || base, gloss }));
    const particles = rows(B.particles).map(([key, short, long]) => ({ key: key.split("/")[0], short, long }));
    const endings = rows(B.endings).map(([key, short, long]) => ({ key, short, long }));
    const forms = rows(B.forms).map(([shape, about, ends]) => {
      const segs = shape.split(",").map(s => { const [text, reading, kind] = s.split(":"); return kind ? { text, reading, kind: kind[0], change: kind[1] || "" } : { text }; });
      const text = segs.map(s => s.text).join(""), reading = segs.map(s => s.reading ?? s.text).join("");
      return { segs, text, reading, word: about[0] === "f" ? null : words[about], particle: about[0] === "f" ? particles[about.slice(1)] : null, ends: ends ? ends.split(".").map(n => endings[n]) : [] };
    });
    const sentences = new Map((B.sentences || "").trim().split("\n").map(l => { const list = l.split(" ").map(n => forms[parseInt(n, 36)]); return [list.map(f => f.text).join(""), list]; }));
    const first = new Map(), used = new Map();
    for (const f of forms) if (!first.has(f.text)) first.set(f.text, f);
    // Which words use each reading of a kanji, commonest forms first.
    for (const f of forms) if (f.word && f.word.base === f.text) for (const s of f.segs) if (s.kind && s.kind !== "n" && s.text.length === 1) {
      const by = used.get(s.text) ?? used.set(s.text, new Map()).get(s.text), key = s.reading + s.kind;
      by.has(key) || by.set(key, { reading: s.reading, kind: s.kind, change: s.change, words: [] });
      by.get(key).words.push(f);
    }
    const kanji = new Map(rows(B.kanji).map(([k, on, kun, en]) => [k, { on, kun, en }]));
    const patterns = rows(B.patterns).map(parts => { const [name, text] = parts.splice(-2); return { find: new RegExp(parts.join("|")), name, text }; });
    const notes = rows(window.READING_NOTES, " | ").map(([text, reading, note]) => ({ text, reading, note }));
    const background = new Map(rows(window.BACKGROUND, " | ").map(([ja, note]) => [bare(ja), note]));
    for (const [, ja, , , note] of rows(window.CHEERS)) if (note) background.set(bare(ja), note);
    const settings = new Map(rows(window.SETTINGS, " | "));
    return D = { words, forms, sentences, first, used, kanji, patterns, notes, background, settings, longest: Math.max(...[...first.keys()].map(k => k.length)) };
  };
  const bare = text => [...text].filter(c => !MARKS.test(c)).join("").replace(/[０-９]/g, d => "０１２３４５６７８９".indexOf(d));

  // A line you wrote yourself isn't in the data, so match the longest known words from left to right.
  const guess = text => {
    const { first, kanji, longest } = data(), out = [];
    for (let i = 0; i < text.length;) {
      let f = null;
      for (let n = Math.min(longest, text.length - i); n > 0 && !f; n--) f = first.get(text.slice(i, i + n));
      if (!f) { const c = text[i], k = kanji.get(c); f = { segs: [{ text: c }], text: c, reading: c, word: k ? { base: c, reading: k.kun || k.on, gloss: k.en } : null, particle: null, ends: [], unsure: true }; }
      out.push(f);
      i += f.text.length;
    }
    // Letters that belong to nothing known read better as one piece.
    return out.reduce((list, f) => { const last = list.at(-1); if (f.unsure && !f.word && last?.unsure && !last.word) { last.text += f.text; last.segs[0].text += f.text; last.reading += f.reading; } else list.push(f.unsure ? { ...f, segs: [{ ...f.segs[0] }] } : f); return list; }, []);
  };
  const cache = new Map();
  const read = text => {
    if (cache.has(text)) return cache.get(text);
    const key = bare(text), list = !key ? [] : data().sentences.get(key) || (text.match(/[^。！？!?]+/g)?.length > 1 ? text.match(/[^。！？!?]+/g).flatMap(t => read(t)) : guess(key));
    cache.set(text, list);
    return list;
  };

  // ── Kana above kanji ──────────────────────────────────────
  let shown = load("furigana", true) !== false;
  const setShown = on => { shown = on; save("furigana", on); document.documentElement.classList.toggle("no-furigana", !on); document.querySelectorAll("[data-furigana]").forEach(b => b.setAttribute("aria-pressed", on)); };
  setShown(shown);
  const above = s => el("ruby", {}, s.text, el("rt", { textContent: s.reading }));
  // To cut one piece out of a longer line, give the piece and where it starts, counted without punctuation.
  const ruby = (text, from = 0, piece = text) => {
    if (!KANJI.test(piece)) return [piece.replaceAll("//", "\n")];
    const marks = [];   // each letter of the line, with the kanji part that starts there
    for (const f of text.split("//").flatMap(t => read(t))) for (const s of f.segs) [...s.text].forEach((c, i) => marks.push(s.kind && s.kind !== "n" ? i ? null : s : { text: c }));
    const out = [], add = t => typeof out.at(-1) === "string" ? out[out.length - 1] += t : out.push(t);
    let at = from;
    for (const c of piece.replaceAll("//", "\n")) {
      if (MARKS.test(c)) { add(c); continue; }
      const s = marks[at++];
      if (s === null) continue;
      s?.kind ? out.push(above(s)) : add(c);
    }
    return out;
  };

  // A line with a blank in it, read from the full sentence so the kanji around the blank still get their kana.
  const gap = (ja, full) => {
    const [first, last, more] = ja.split(/＿+/), before = bare(first), after = bare(last || ""), whole = bare(full || "");
    if (last === undefined || more !== undefined || !whole.startsWith(before) || !whole.endsWith(after)) return [ja.replaceAll("//", "\n")];
    return [...ruby(full, 0, first), "＿＿", ...ruby(full, whole.length - after.length, last)];
  };

  // ── Why a kanji is read the way it is ─────────────────────
  const names = { o: "Chinese-style reading", k: "Japanese reading" };
  const list = words => words.map((f, i) => el("span", { className: "eg" }, el("b", { lang: "ja" }, ...f.segs.map(s => s.kind && s.kind !== "n" ? above(s) : s.text)), ` (${f.word.gloss.split(/[,;]/)[0]})`));
  const short = gloss => gloss.split(/[,;]/)[0];
  const noteFor = (f, i) => {
    const s = f.segs[i];
    return data().notes.find(n => n.text.length === 1
      ? n.text === s.text && n.reading === s.reading && (n.text !== "人" || i === f.segs.length - 1 && i > 0) && (n.text !== "行" || /^っ/.test(f.segs[i + 1]?.text || ""))
      : f.text.includes(n.text) && f.reading.includes(n.reading) && n.text.includes(s.text))?.note;
  };
  const why = (f, i) => {
    const s = f.segs[i], next = f.segs[i + 1], prev = f.segs[i - 1], out = [], joined = (next?.kind && next.kind !== "j") || (prev?.kind && prev.kind !== "j");
    const note = noteFor(f, i);
    if (note) out.push(note);
    else if (s.kind === "j") out.push(`${s.reading} belongs to the whole word ${s.text}, not to one kanji at a time. Japanese already had this word, and these kanji were picked for their meaning. Learn it as one piece.`);
    else if (s.kind === "k") out.push(next && !next.kind ? `${s.reading} is its Japanese reading. The ${next.text} right after it is the clue: kana after a kanji usually means the Japanese reading.`
      : joined ? `${s.reading} is its Japanese reading. Joined kanji usually take the Chinese-style one, but this word is an old Japanese one, so it keeps the Japanese sound.`
      : `${s.reading} is its Japanese reading. A kanji standing on its own usually takes that one.`);
    else if (s.kind === "o") out.push(joined ? `${s.reading} is its Chinese-style reading. Two or more kanji side by side usually take that one.` : `${s.reading} is its Chinese-style reading. This word uses it even on its own.`);
    if (s.change === "r") out.push("The first sound got softer or changed, because it's easier to say in the middle of a word.");
    if (s.change === "s") out.push("The end is cut short to a small っ, because it runs into the next sound.");
    // The reading you may already know, and where it's used.
    if (s.text.length === 1 && s.kind !== "j") {
      const others = [...(data().used.get(s.text)?.values() || [])].filter(o => o.reading !== s.reading && o.kind !== s.kind && !o.change && o.kind !== "j").sort((a, b) => b.words.length - a.words.length)[0];
      if (others) return [...out.map(t => el("p", { textContent: t })), el("p", {}, `The same kanji is also read ${others.reading} (${roman(others.reading)}), as in `, ...list(others.words.slice(0, 2)).flatMap((n, k) => k ? [" and ", n] : [n]), ".")];
      const k = data().kanji.get(s.text), other = s.kind === "k" ? k?.on : k?.kun;
      if (other && !note) out.push(`Its other reading is ${other.split("、")[0].replace(/[()]/g, "")}, which you'll meet in other words.`);
    }
    return out.map(t => el("p", { textContent: t }));
  };
  // `ends` come after the word: 行き + たい + です.
  const wordRow = (f, open) => {
    const has = f.segs.some(s => s.kind && s.kind !== "n"), spoken = said(f);
    const row = el("div", { className: "word" + (f.particle ? " particle" : "") },
      el("div", { className: "word-ja" }, el("b", { lang: "ja" }, ...f.segs.map(s => s.kind && s.kind !== "n" ? above(s) : s.text)), el("i", { textContent: spoken })),
      el("div", { className: "word-en" }, el("p", { textContent: f.particle ? f.particle.short : f.word?.gloss || "A name, or a word that isn't in the dictionary here." })));
    const about = row.lastChild;
    if (f.particle) about.append(el("p", { className: "hint", textContent: f.particle.long }));
    const from = f.word && f.word.base !== f.text && (f.ends.length || f.word.reading !== f.reading) && KANJI.test(f.word.base) === has;
    if (from || f.ends.length) about.append(el("p", { className: "hint" }, ...(from ? ["From ", el("b", { lang: "ja", textContent: f.word.base }), ` (${roman(f.word.reading)}). `] : []),
      f.ends.map(e => /^(命令|う|ない|無い)$/.test(e.key) && e.key !== "ない" ? e.long : `${e.key}: ${e.short}.`).join(" ")));
    if (has) {
      about.append(el("p", { className: "hint" }, "Written in kana it's just ", el("b", { lang: "ja", textContent: f.reading }), ". Same word, same sound."));
      f.segs.forEach((s, i) => {
        if (!s.kind || s.kind === "n") return;
        const box = el("details", { className: "kan-why", open }, el("summary", {}, el("span", {}, "Why is ", el("b", { lang: "ja", textContent: s.text }), " read ", el("b", { lang: "ja", textContent: s.reading }), "?")));
        const means = [...s.text].filter(c => data().kanji.has(c)).map(c => s.text.length > 1 ? `${c} means ${data().kanji.get(c).en.split(",").slice(0, 2).join(",")}.` : `The kanji means ${data().kanji.get(c).en.replace(/\s*\(no\.\d+\)/g, "").replace(/, one radical/, "")}.`);
        box.append(el("p", { textContent: means.join(" ") }), ...why(f, i));
        row.append(box);
      });
    }
    return row;
  };

  // ── When you'd say it ─────────────────────────────────────
  let origins;
  const origin = text => {
    if (!origins) {
      origins = new Map();
      const put = (ja, o) => { const k = bare(ja); if (k && !origins.has(k)) origins.set(k, o); };
      for (const { title, cards, talk } of topics()) for (const c of cards) { put(c.show, { title, talk }); if (talk) c.show.split("//").forEach(t => put(t, { title, talk, card: c })); }
      for (const g of grammar()) for (const [ja] of g.examples) put(ja, { point: g });
      for (const l of lessons()) for (const i of l.items) put(i.ja, { lesson: l });
    }
    return origins.get(bare(text));
  };
  const tone = text => {
    const t = text.split("//")[0].trim();
    if (!/[。？！?!]$/.test(t)) return "";
    const end = bare(t).replace(/[かねよわ]+$/, "");
    if (/(ございます|ございません|いたします|おります|くださいませ|申し上げます)$/.test(end)) return "Very polite. You'll hear it from staff and use it in formal moments.";
    if (/(です|ます|ました|ません|でした|ください|ましょう|でしょう)$/.test(end)) return "Polite. It's safe with anyone: strangers, staff, teachers, coworkers.";
    return /(だ|る|た|ない|い|よう|こう|って|の|う|く|む|す|ぶ|ぐ|つ|ぬ)$/.test(end) && read(t).length > 1 ? "Casual. Use it with friends and family, not with strangers or at work." : "";
  };
  const about = text => {
    const out = [], o = origin(text), own = data().background.get(bare(text)), polite = tone(text);
    if (own) out.push(own);
    else if (o?.point) out.push(`This example shows ${o.point.show}: ${o.point.meaning.replace(/\.$/, "")}. ${o.point.how || ""}`.trim());
    else if (o?.title && data().settings.get(o.title)) out.push(`${o.title}: ${data().settings.get(o.title)}`);
    if (o?.talk) out.push(`It's from a short conversation under “${o.title}”${o.card ? ", so it makes most sense next to the other person's line." : "."}`);
    if (o?.lesson) out.push(`Lesson ${o.lesson.id}, “${o.lesson.title}”, teaches this.`);
    if (polite && !/(casual|polite|formal|friends|slang)/i.test(out.join(" "))) out.push(polite);
    return out;
  };

  // ── The breakdown itself ──────────────────────────────────
  const primer = () => el("details", { className: "primer" }, el("summary", {}, el("span", { textContent: "Why does one kanji have more than one sound?" })),
    el("p", { textContent: "Japanese people already had words like ひとつ before kanji arrived from China. They used the kanji 一 to write the word they had (ひと), and they also borrowed the Chinese word for it (いち). So most kanji have two kinds of reading." }),
    el("p", { textContent: "Two clues work most of the time. A kanji on its own, or with kana right after it, usually takes the Japanese reading. Two or more kanji side by side usually take the Chinese-style one." }),
    el("p", { textContent: "Don't learn lists of readings. Learn whole words, and the readings come with them." }),
    el("p", { className: "credit" }, "Word meanings: ", el("a", { href: "https://www.edrdg.org/", textContent: "JMdict and KANJIDIC2" }), " by EDRDG, CC BY-SA 4.0."));
  const furiganaButton = () => {
    const b = el("button", { type: "button", className: "quiet loop", textContent: "Kana above kanji", onclick: () => setShown(!shown) });
    b.dataset.furigana = "";
    b.setAttribute("aria-pressed", shown);
    return b;
  };
  const turn = (ja, romaji, en, open) => {
    const forms = read(ja), hits = [...new Map(data().patterns.filter(p => p.find.test(ja)).map(p => [p.name, p])).values()].filter((p, _, all) => !all.some(o => o !== p && o.name.length > p.name.length && o.name.includes(p.name.replace(/^〜/, "")))).slice(0, 3);
    const kinds = forms.reduce((n, f) => n + f.segs.filter(s => s.kind && s.kind !== "n").length, 0);
    return [el("div", { className: "turn whole-line" }, el("b", { lang: "ja" }, ...ruby(ja), speech.button(ja)), ...(romaji ? [el("i", { textContent: romaji })] : []), ...(en ? [el("span", { textContent: en })] : [])),
      ...(forms.length ? [el("div", { className: "words" }, ...forms.map(f => wordRow(f, open || kinds < 4)))] : []),
      ...(hits.length ? [el("div", { className: "how" }, el("h5", { textContent: "How it's put together" }), ...hits.map(p => el("p", {}, el("b", { textContent: p.name }), `: ${p.text}`)))] : [])];
  };
  const view = (ja, romaji = "", en = "", { open = false } = {}) => {
    const split = t => t.split("//").map(s => s.trim()), [a, b, c] = [ja, romaji, en].map(split), when = about(ja);
    return el("div", { className: "breakdown" }, ...a.flatMap((t, i) => turn(t, b[i] || "", c[i] || "", open)),
      ...(when.length ? [el("div", { className: "how" }, el("h5", { textContent: when.length === 1 && /^Lesson \d/.test(when[0]) ? "Where it's taught" : "When you'd say it" }), ...when.map(t => el("p", { textContent: t })))] : []),
      ...(KANJI.test(ja) ? [primer()] : []));
  };

  // One kanji: every reading the app uses, and what each is for.
  const kanjiView = (char, en) => {
    const alone = f => f.text === char, k = data().kanji.get(char), groups = [...(data().used.get(char)?.values() || [])].filter(g => !g.change).sort((a, b) => b.words.some(alone) - a.words.some(alone) || b.words.length - a.words.length);
    const changed = [...(data().used.get(char)?.values() || [])].filter(g => g.change);
    const box = (title, text, kind, all) => {
      const own = groups.filter(g => g.kind === kind).slice(0, 4);
      if (!own.length && !all) return null;
      return el("div", { className: "how" }, el("h5", { textContent: title }), el("p", { className: "hint", textContent: text }),
        ...(own.length ? own.map(g => el("div", { className: "word" }, el("div", { className: "word-ja" }, el("b", { lang: "ja", textContent: g.reading }), el("i", { textContent: roman(g.reading) })), el("div", { className: "word-en egs" }, ...list([...g.words].sort((a, b) => a.text.length - b.text.length).slice(0, 3))))) : [el("p", { textContent: `${all}. None of the app's sentences use it yet.` })]));
    };
    const whole = data().forms.filter(f => f.word?.base === f.text && f.segs.some(s => s.kind === "j" && s.text.includes(char))).slice(0, 3);
    return el("div", { className: "breakdown" }, ...(en ? [el("p", { textContent: `It means ${en}.` })] : []),
      ...[box("Japanese reading", "Used when the kanji is on its own or has kana after it.", "k", k?.kun), box("Chinese-style reading", "Used when it's joined to other kanji in one word.", "o", k?.on)].filter(Boolean),
      ...(changed.length ? [el("div", { className: "how" }, el("h5", { textContent: "Changed a little" }), el("p", { className: "hint", textContent: "The sound shifts when it runs into the next one." }), el("p", { className: "egs" }, ...list([...new Set(changed.flatMap(g => g.words))].slice(0, 3))))] : []),
      ...(whole.length ? [el("div", { className: "how" }, el("h5", { textContent: "Words with their own sound" }), el("p", { className: "hint", textContent: "Here the reading belongs to the whole word." }), el("p", { className: "egs" }, ...list(whole)))] : []), primer());
  };

  // Two small questions about the parts of a line: what a word means, and how a kanji is read here.
  const checks = (ja, shuffle) => {
    const forms = read(ja), out = [], wordy = forms.filter(f => f.word?.gloss), distinct = [...new Set(forms.map(f => f.text))];
    const target = wordy.find(f => f.segs.some(s => s.kind)) || wordy.sort((a, b) => b.text.length - a.text.length)[0];
    if (target && distinct.length > 2) out.push({ label: `Which part means “${short(target.word.gloss)}”?`,
      options: [target.text, ...shuffle(distinct.filter(t => t !== target.text)).slice(0, 3)].map((text, i) => ({ text, ja: true, right: !i, ruby: text === target.text ? target.segs : forms.find(f => f.text === text).segs })) });
    const f = forms.find(f => f.segs.some(s => s.kind && s.kind !== "n")), s = f?.segs.find(s => s.kind && s.kind !== "n");
    if (s) {
      const clean = t => t.replace(/[()]/g, ""), chars = [...s.text], split = c => { const k = data().kanji.get(c); return k ? [k.on, k.kun].map(t => t.split("、").filter(Boolean).map(r => r.replace(/\(.*/, ""))) : [[], []]; };
      const wrong = chars.length > 1 ? [0, 1].map(n => chars.map(c => split(c)[n][0] || split(c)[1 - n][0] || "").join("")) : split(chars[0]).flat();
      const spare = shuffle([...data().kanji.values()].slice(0, 80)).flatMap(k => k.kun.split("、").map(r => r.replace(/\(.*/, "")).filter(Boolean));
      const options = [...new Set([s.reading, ...wrong.map(clean), ...spare])].filter(Boolean).slice(0, 4);
      out.push({ label: `In ${f.text}, how do you say ${s.text}?`, why: noteFor(f, f.segs.indexOf(s)) || "", options: options.map((text, i) => ({ text, romaji: roman(text), ja: true, plain: true, right: !i })) });
    }
    return out;
  };

  // ── The sheet, and the button that opens it ───────────────
  let sheet;
  const open = (node, after) => {
    sheet?.remove();
    const back = document.activeElement, close = el("button", { type: "button", className: "main", textContent: "Close", onclick: () => sheet.close() });
    sheet = el("dialog", { className: "explain", onclick: e => { if (e.target === sheet) sheet.close(); }, onclose: () => { speech.stop(); sheet.remove(); back?.isConnected && back.focus({ preventScroll: true }); after?.(); } },
      el("div", { className: "explain-body" }, node), el("div", { className: "explain-bar" }, furiganaButton(), close));
    sheet.setAttribute("aria-label", "Explanation");
    sheet.addEventListener("keydown", e => e.stopPropagation());   // number keys belong to the question behind it
    document.body.append(sheet);
    sheet.showModal();
    sheet.firstChild.scrollTop = 0;
    close.focus({ preventScroll: true });
  };
  // A grammar pattern: how to build it, then its first sentences taken apart.
  let points;
  const point = (ja, en) => { points ??= grammar(); return /[~～〜]/.test(ja) || points.some(g => g.show === ja) ? points.find(g => g.show === ja && g.meaning === en) || points.find(g => g.show === ja) : null; };
  const pointView = g => el("div", { className: "breakdown" }, el("div", { className: "turn whole-line" }, el("b", { lang: "ja", textContent: g.show }), el("i", { textContent: g.romaji }), el("span", { textContent: g.meaning })),
    el("div", { className: "how" }, el("h5", { textContent: "How to build it" }), el("p", { textContent: g.how })), ...(g.examples.length ? [el("h5", { textContent: "In a sentence, piece by piece" }), view(...g.examples[0])] : []));

  // Worth a breakdown: it has kanji, more than one word, or a note about when to say it.
  const worth = ja => !!ja && !!point(ja) || !!ja && !/[~～〜＿]/.test(ja) && (KANJI.test(ja) || data().background.has(bare(ja)) || (bare(ja).length > 3 && ja.split("//").some(t => read(t).length > 1)));
  const show = (ja, romaji, en, after) => open(point(ja, en) ? pointView(point(ja, en)) : [...ja].length === 1 && KANJI.test(ja) ? el("div", {}, el("div", { className: "study-top" }, el("b", { className: "genkou", lang: "ja", textContent: ja })), kanjiView(ja, en)) : view(ja, romaji, en), after);
  const button = (ja, romaji, en, text = "Explain") => {
    const b = el("button", { type: "button", className: "quiet explain-it", textContent: text, onclick: e => { e.stopPropagation(); show(ja, romaji, en); } });
    b.setAttribute("aria-label", `${text}: ${ja.replaceAll("//", " ")}`);
    return b;
  };
  const unknown = (ja, knows) => new Set([...ja].filter(c => KANJI.test(c) && !knows(c))).size;
  // A whole line in romaji, one word at a time.
  const said = f => f.particle && { "は": "wa", "へ": "e", "を": "o" }[f.text] || roman(f.reading.replace(/[んン](?=[あいうえおやゆよアイウエオヤユヨ])/g, "$&'")).replace(/^(konnichi|konban|arui)ha$/, "$1wa").replace(/deha$/, "dewa");
  const romaji = text => read(text).map(said).join(" ");
  return { romaji, ruby, gap, checks, above, view, kanjiView, button, show, worth, unknown, furiganaButton, read, roman };
};
