// Makes every question the app asks outside the card quizzes, and decides how hard to ask it.
//
// The better you know a card, the more you have to do yourself: first you recognize it,
// then you choose it, then you produce it (type, order, say or draw) or meet it in a new sentence.

window.makeQuestions = ({ shuffle, progress, lessons, speech, LEVELS, kana, kanji, grammar, phrases, talks, cardById, optionsFor, isRight, similar, reading, pairs, stickerText }) => {
  const p = progress.p;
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
    label: c.kanji ? "Type one reading of this kanji" : "Type how you read this" });
  const meanIt = c => ({ id: c.id, area: areaOf(c), item: asItem(c), ja: c.show, romaji: c.kanji ? "" : c.romaji, why: c.how, label: c.kind === "grammar" ? "What does this pattern mean?" : "What does this mean?",
    options: c.kanji ? choose(c, kanji[levelOf(c)], "meaning") : optionsFor(c).map(id => ({ text: cardById.get(id).meaning, right: id === c.id })) });
  const levelOf = c => LEVELS.find(l => kanji[l].includes(c));
  const drawIt = (char, mode = "memory") => {
    const c = cardById.get("k:" + char) || kanaCards.find(k => k.show === char);
    if (!c) return null;
    const script = c.kanji ? "" : kana.katakana.some(s => s.groups.some(g => g.cards.includes(c))) ? "katakana" : "hiragana";
    return { id: "w:" + char, area: "Writing", draw: char, mode, item: asItem(c), label: mode === "trace" ? "Trace it, one stroke at a time" : c.kanji ? "Draw this kanji from memory" : `Draw this in ${script}`, prompt: mode === "trace" ? "" : c.kanji ? `${c.meaning} (${c.under.join(", ")})` : c.answers[0] };
  };
  // What to show for it in a list.
  const describe = id => {
    if (id.startsWith("w:")) { const q = drawIt(id.slice(2)); return q && { ja: q.item.ja, romaji: q.item.romaji, en: q.item.en || q.item.romaji, from: "Drawing" }; }
    const found = /^[li]:\d/.test(id) && lessons.find(id);
    if (found) return { ja: found.item.ja || "", romaji: found.item.romaji || "", en: found.item.en || found.item.ask, lesson: found.lesson, from: `Lesson ${found.lesson.id}: ${found.lesson.title}` };
    if (id.startsWith("v:")) { const w = glossary.get(id); return w && { ja: w.ja, romaji: w.romaji, en: w.en, from: w.picture ? "Sticker" : `Word from “${w.text.title}”` }; }
    const c = cardById.get(id);
    return c ? { ...asItem(c), en: asItem(c).en || c.answers[0], from: { Kana: "Kana", Kanji: "Kanji", Grammar: "Grammar", Reading: "Phrases", Vocabulary: "My cards" }[areaOf(c)] } : null;
  };

  // ── Short texts from reading.js ───────────────────────────
  const texts = [], glossary = new Map();
  for (const raw of (reading || "").split("\n")) {
    const row = raw.trim(), cells = text => text.split("|").map(t => t.trim()), text = texts.at(-1);
    if (row.startsWith("# ")) { const [level, title] = cells(row.slice(2)); texts.push({ level, title, lines: [], words: [], questions: [], write: "" }); }
    else if (!row || !text) continue;
    else if (row.startsWith("* ")) { const [ja, romaji, en] = cells(row.slice(2)), w = { id: "v:" + ja, ja, romaji, en, meaning: en, text }; text.words.push(w); glossary.set(w.id, w); }
    else if (row.startsWith("? ")) { const [ask, ...options] = cells(row.slice(2)); text.questions.push({ area: "Reading", once: true, id: `r:${text.title}:${ask}`, label: ask, options: options.map((o, i) => ({ text: o, right: !i })) }); }
    else if (row.startsWith("write:")) text.write = row.slice(6).trim();
    else { const [ja, romaji, en] = cells(row); if (en) text.lines.push({ ja, romaji, en }); }
  }

  // Stickers from rewards.js. Their words are asked about like the ones from the texts.
  const stickers = (stickerText || "").split("\n").filter(l => l.includes(" | ")).map(l => {
    const [picture, ja, romaji, en, rarity = "common"] = l.split("|").map(t => t.trim()), w = { id: "v:" + ja, picture, ja, romaji, en, meaning: en, rarity, text: { title: "Stickers", level: "Stickers" } };
    if (!glossary.has(w.id)) glossary.set(w.id, w);
    return w;
  });

  // ── Words and sentences ───────────────────────────────────
  const flat = s => { let h = 7; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 2654435761); h ^= h >>> 15; return Math.imul(h, 2246822519) >>> 0; };   // a fixed "random" order
  // Cuts a Japanese sentence into words by lining it up with its romaji, which has spaces.
  // Kana must match their sound; a kanji can take a few letters. Returns [] if they don't line up.
  const sounds = new Map([...kanaCards.map(c => [c.show, [c.answers[0]]]), ["は", ["ha", "wa"]], ["へ", ["he", "e"]], ["を", ["o", "wo"]], ["ヲ", ["o", "wo"]], ["ん", ["n'", "n", "m"]], ["ン", ["n'", "n", "m"]],
    ..."ティti ディdi チェche ジェje シェshe ファfa フィfi フェfe フォfo ウェwe ウィwi ウォwo".split(" ").map(t => [t.slice(0, 2), [t.slice(2)]])]);
  const heard = new Map(LEVELS.flatMap(l => kanji[l]).map(c => [c.show, new Set(c.answers)]));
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
      else for (let n = 1; n <= 7 && ro[j + n - 1] && ro[j + n - 1] !== " "; n++) step(1, n, heard.get(ja[i])?.has(ro.slice(j, j + n)) ? 0 : 1 + Math.abs(n - 2.6));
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
  const EVERY = [...lessons.all.flatMap(l => l.items.filter(i => !i.choices)), ...phrases.flatMap(t => t.cards.map(c => ({ ja: c.show, romaji: c.romaji, en: c.meaning }))),
    ...texts.flatMap(t => t.lines), ...LEVELS.flatMap(l => grammar[l]).flatMap(g => g.examples.map(([ja, romaji, en]) => ({ ja, romaji, en })))];
  const using = (text, not) => { const seen = new Set(not); return EVERY.filter(i => i.ja.includes(text) && !seen.has(i.ja) && seen.add(i.ja)).sort((a, b) => a.ja.length - b.ja.length); };

  // Words that belong together: verb and adjective forms, the opposite, and words sharing a kanji.
  const U = { う: ["い", "わ", "って"], つ: ["ち", "た", "って"], る: ["り", "ら", "って"], む: ["み", "ま", "んで"], ぶ: ["び", "ば", "んで"], ぬ: ["に", "な", "んで"], く: ["き", "か", "いて"], ぐ: ["ぎ", "が", "いで"], す: ["し", "さ", "して"] };
  const UR = { u: ["i", "wa", "tte"], tsu: ["chi", "ta", "tte"], ru: ["ri", "ra", "tte"], mu: ["mi", "ma", "nde"], bu: ["bi", "ba", "nde"], nu: ["ni", "na", "nde"], ku: ["ki", "ka", "ite"], gu: ["gi", "ga", "ide"], su: ["shi", "sa", "shite"] };
  const GODAN_RU = /(帰る|入る|走る|知る|切る|要る|減る|滑る|限る|握る|参る|散る|照る|かえる|はいる|はしる|しる|きる|いる)$/;
  const forms = (ja, romaji) => {
    let stem, no, te, sr, nr, tr;
    if (/(来る|くる)$/.test(ja) && romaji.endsWith("kuru")) { const j = ja.slice(0, -2), h = ja.endsWith("来る") ? "来" : ""; [stem, no, te] = h ? [j + "来", j + "来", j + "来て"] : [j + "き", j + "こ", j + "きて"]; const b = romaji.slice(0, -4); [sr, nr, tr] = [b + "ki", b + "ko", b + "kite"]; }
    else if (ja.endsWith("する") && romaji.endsWith("suru")) { const j = ja.slice(0, -2), b = romaji.slice(0, -4); [stem, no, te, sr, nr, tr] = [j + "し", j + "し", j + "して", b + "shi", b + "shi", b + "shite"]; }
    else if (ja.endsWith("る") && /[ie]ru$/.test(romaji) && !GODAN_RU.test(ja)) { const j = ja.slice(0, -1), b = romaji.slice(0, -2); [stem, no, te, sr, nr, tr] = [j, j, j + "て", b, b, b + "te"]; }
    else {
      const end = ja.at(-1), er = Object.keys(UR).filter(k => romaji.endsWith(k)).sort((a, b) => b.length - a.length)[0];
      if (!U[end] || !er) return [];
      const j = ja.slice(0, -1), b = romaji.slice(0, -er.length), go = /(行く|いく)$/.test(ja);
      [stem, no, te] = [j + U[end][0], j + U[end][1], j + (go ? "って" : U[end][2])];
      [sr, nr, tr] = [b + UR[er][0], b + UR[er][1], b + (go ? "tte" : UR[er][2])];
      if (ja === "ある") [no, nr] = ["", ""];
    }
    return [[stem + "ます", sr + "masu", "polite"], [stem + "ました", sr + "mashita", "past"], [stem + "たい", sr + "tai", "want to"], [te, tr, "て form"], [no + "ない", nr + "nai", "negative"]];
  };
  const PAIRED = (pairs || "").split("\n").filter(l => l.includes(" = ")).map(l => l.split(" = ").map(half => { const [ja, romaji, ...en] = half.split(", "); return { ja: ja.trim(), romaji, en: en.join(", ").trim() }; }));
  const family = word => {
    const out = [], { ja, romaji, en, lesson } = word;
    const pair = PAIRED.find(two => two.some(w => w.ja === ja && similar(w.en, en))) || PAIRED.find(two => two.some(w => w.ja === ja));
    if (pair) out.push(["Opposite", [pair.find(w => w.ja !== ja)]]);
    if (en.startsWith("to ") && lesson?.category === "Verbs") out.push(["Its forms", forms(ja, romaji).map(([ja, romaji, en]) => ({ ja, romaji, en }))]);
    else if (lesson?.category === "Adjectives" && ja.endsWith("い") && romaji.endsWith("i") && !["きれい", "嫌い", "いい"].includes(ja)) {
      const j = ja.slice(0, -1), b = romaji.slice(0, -1);
      out.push(["Its forms", [[j + "くない", b + "kunai", "negative"], [j + "かった", b + "katta", "past"], [j + "くて", b + "kute", "and…"]].map(([ja, romaji, en]) => ({ ja, romaji, en }))]);
    }
    const marks = [...ja].filter(c => /[一-龯]/.test(c)), cousins = [...words, ...glossary.values()].filter(w => w.ja !== ja && marks.some(c => w.ja.includes(c)) && !out.some(([, list]) => list.some(o => o.ja === w.ja)));
    if (cousins.length) out.push(["Shares a kanji", [...new Map(cousins.map(w => [w.ja, w])).values()].slice(0, 4)]);
    return out.filter(([, list]) => list.length);
  };

  // ── Harder ways to ask ────────────────────────────────────
  const any = list => list[Math.floor(Math.random() * list.length)];
  const japanese = (text, o) => ({ text, romaji: o.romaji, ja: true });
  const short = item => item.romaji && item.romaji.length <= 26 && /^[a-z' ,.?!-]+$/i.test(item.romaji);
  // Each takes { id, area, item, lesson, why } and returns a question, or null if it doesn't suit the item.
  const typeIt = q => short(q.item) ? { ...q, label: "Type this in Japanese or romaji", prompt: q.item.en, typed: true } : null;
  const sayIt = q => q.item.ja.length <= 40 && !q.item.ja.includes("//") ? { ...q, label: "Say this in Japanese, out loud", prompt: q.item.en, say: true } : null;
  const orderIt = q => { const tiles = /[→\/]/.test(q.item.ja) ? [] : pieces(q.item.ja, q.item.romaji); return tiles.length >= 3 && tiles.length <= 8 ? { ...q, label: "Put it in order", prompt: q.item.en, tiles } : null; };
  const hearIt = (q, options) => speech.can() ? { ...q, label: "Listen. What does it mean?", listen: q.item.ja, options } : null;
  const SMALL = lessons.all.flatMap(l => l.items.filter(i => !i.choices && [...i.ja].length <= 8 && i.en.length <= 28 && !/[。？！?、～〜]/.test(i.ja)));
  // The word blanked out of a sentence it wasn't taught in.
  const inContext = q => {
    const word = q.item.ja;
    if ([...word].length > 8 || /[。、？?]/.test(word)) return null;
    for (const s of shuffle(EVERY.filter(s => s.ja.length <= 32 && !/ \/ |[～〜]/.test(s.ja) && s.ja.length > word.length + 2 && s.ja.split(word).length === 2)).slice(0, 8)) {
      const cut = pieces(s.ja, s.romaji);
      if (!cut.some((_, i) => cut.some((_, j) => j >= i && cut.slice(i, j + 1).join("") === word))) continue;
      // Wrong options are the same sort of word: verb forms with the same ending, numbers with numbers.
      const taught = q.item.lesson?.category, end = /[ぁ-ゖ]{2}$/.test(word) ? word.slice(-2) : "";
      const sort = w => w.en.startsWith("to ") ? "verb" : /[一二三四五六七八九十]/.test(w.ja) ? "number" : w.lesson?.category;
      const fits = SMALL.filter(w => !s.ja.includes(w.ja) && w.ja !== word);
      const near = taught === "Vocabulary" || taught === "Adjectives" || !taught || sort(q.item) === "number" || sort(q.item) === "verb" ? fits.filter(w => sort(w) === (taught ? sort(q.item) : "Vocabulary")) : end ? fits.filter(w => w.ja.endsWith(end) && w.lesson.category === taught) : [];
      if (near.length < 5) return null;
      const options = choose({ ...q.item, meaning: q.item.en }, near.map(w => ({ ...w, meaning: w.en })), "ja", japanese);
      return { ...q, label: "Which word fits?", ja: s.ja.replace(word, "＿＿"), prompt: s.en, item: s, options };
    }
    return null;
  };
  const core = c => c.show.split(/[・／/]/)[0].replace(/[～〜A-Za-z\s\-():（）]/g, "");
  // A whole sentence: which pattern is in it? The other choices look alike but don't appear in the sentence.
  const spotIt = c => {
    const mine = core(c), found = shuffle(c.examples).find(([ja]) => mine.length > 1 && ja.includes(mine));
    if (!found) return null;
    const alike = o => [...core(o)].filter(x => mine.includes(x)).length;
    const pool = grammar[c.level].filter(o => o !== c && core(o).length > 1 && !found[0].includes(core(o)) && !similar(o.meaning, c.meaning) && !core(o).includes(mine) && !mine.includes(core(o)));
    const others = shuffle(pool).sort((a, b) => alike(b) - alike(a)).slice(0, 3);
    if (others.length < 3) return null;
    return { id: c.id, area: "Grammar", why: c.how, item: { ja: found[0], romaji: found[1], en: `${found[2]} (${c.show}: ${c.meaning})` }, label: "Which pattern is this sentence using?", ja: found[0], prompt: found[2],
      options: [c, ...others].map((o, i) => ({ text: o.show, romaji: o.romaji, right: !i, ja: true })) };
  };

  // ── One question for any remembered card ──────────────────
  // `step` is how well you know it: 0 recognize, 1 choose, 2 produce, 3 anything, in new sentences.
  const first = makers => { for (const m of makers) { const q = m(); if (q) return q; } return null; };
  const build = (id, step) => {
    if (id.startsWith("w:")) return drawIt(id.slice(2));
    if (/^[li]:\d/.test(id)) {
      const found = lessons.find(id);
      if (!found) return null;
      const { item, lesson } = found, make = lessons.make, q = { id, area: lessons.areaOf(lesson), lesson: lesson.id, item, why: lesson.understand };
      if (id.startsWith("i:")) return make.idea(item);
      if (item.choices) return step >= 2 ? any([orderIt(q), make.gap(item)]) || make.gap(item) : make.gap(item);
      const recognize = () => make.toEnglish(item), pick = () => make.toJapanese(item);
      return [recognize, () => first(shuffle([() => inContext(q), pick])), () => first([() => orderIt(q), () => typeIt(q), pick]),
        () => first(shuffle([() => inContext(q), () => typeIt(q), () => orderIt(q), () => sayIt(q), () => hearIt(q, recognize().options)])) || pick()][step]();
    }
    if (id.startsWith("v:")) {
      const w = glossary.get(id);
      if (!w) return null;
      const q = { id, area: "Vocabulary", item: w }, pool = [...glossary.values()].filter(o => o.text.level === w.text.level), recognize = () => ({ ...q, label: "What does this mean?", ja: w.ja, romaji: w.romaji, options: choose(w, pool, "en") });
      const pick = () => ({ ...q, label: "How do you say this in Japanese?", prompt: w.en, options: choose(w, pool, "ja", japanese) });
      return [recognize, pick, () => typeIt(q) || pick(), () => first(shuffle([() => inContext(q), () => typeIt(q), () => hearIt(q, recognize().options)])) || pick()][step]();
    }
    const c = cardById.get(id);
    if (!c) return null;
    const q = { id, area: areaOf(c), item: asItem(c), why: c.how };
    if (c.kanji) {
      const pool = kanji[levelOf(c)], pick = () => ({ ...q, label: "Which kanji means this?", prompt: c.meaning, options: choose(c, pool, "show", text => ({ text, ja: true })) });
      const inWord = () => {
        const w = any(words.filter(w => w.ja.includes(c.show) && w.ja !== c.show && w.romaji));
        return w ? { ...q, item: w, label: "How do you read this word?", ja: w.ja, options: choose({ ...w, meaning: w.en }, words.map(o => ({ ...o, meaning: o.en })), "romaji") } : null;
      };
      return [() => meanIt(c), () => readIt(c), pick, () => first(shuffle([inWord, () => readIt(c), pick]))][step]();
    }
    if (c.kind === "grammar") {
      const pick = () => ({ ...q, label: "Which pattern means this?", prompt: c.meaning, options: choose(c, grammar[c.level], "show", japanese) });
      const e = any(c.examples), ex = e && { ...q, item: { ja: e[0], romaji: e[1], en: e[2] } };
      return [() => meanIt(c), () => spotIt(c) || pick(), () => first([() => ex && orderIt(ex), () => spotIt(c), pick]), () => first(shuffle([() => spotIt(c), () => ex && orderIt(ex), () => ex && sayIt(ex), pick]))][step]();
    }
    if (c.kind) {
      const talk = id.startsWith("t:"), mean = () => meanIt(c), hear = () => hearIt(q, mean().options);
      if (talk) return step >= 2 ? hear() || mean() : mean();
      const pick = () => ({ ...q, label: "How do you say this in Japanese?", prompt: c.meaning, options: choose(c, phrases.flatMap(t => t.cards), "show", japanese) });
      return [mean, pick, () => orderIt(q) || typeIt(q) || pick(), () => first(shuffle([hear, () => orderIt(q), () => typeIt(q), () => sayIt(q)])) || pick()][step]();
    }
    if (areaOf(c) === "Kana" && step >= 2 && Math.random() < .5) {
      const set = kanaCards.filter(k => (k.show >= "ァ") === (c.show >= "ァ") && k.answers[0] !== c.answers[0]);
      return { ...q, label: `Which one is “${c.answers[0]}”?`, options: [c, ...shuffle(set).sort((a, b) => Math.abs(a.show.length - c.show.length) - Math.abs(b.show.length - c.show.length)).slice(0, 3)].map((o, i) => ({ text: o.show, right: !i, ja: true })) };
    }
    return readIt(c);
  };
  // Any remembered question, made fresh. Null if the card was since edited away.
  const question = (id, { harder = 0 } = {}) => {
    const step = Math.min(3, (p.cards[id]?.[2] || 0) + harder), q = build(id, step);
    return q && { another: () => build(id, step ? step - 1 : 1), ...q };
  };

  // ── Choosing what to ask ──────────────────────────────────
  const share = id => { const [right, total] = p.cards[id]; return right / total; };
  const weakest = (test, below = .75) => Object.keys(p.cards).filter(id => test(id) && p.cards[id][1] >= 2 && share(id) < below && !progress.learned(id) && describe(id)).sort((a, b) => share(a) - share(b) || p.cards[b][1] - p.cards[a][1]);
  const kindOf = id => id.startsWith("w:") ? "Writing" : /^[li]:\d/.test(id) ? lessons.areaOf(lessons.find(id)?.lesson || {}) : id.startsWith("v:") ? "Vocabulary" : cardById.has(id) ? areaOf(cardById.get(id)) : "";
  const idsOf = lesson => [...lesson.items.map(i => `l:${lesson.id}:${i.ja}`), ...lesson.questions.map(q => `i:${lesson.id}:${q.ask}`)];

  // Mixes subjects so the same kind never comes twice in a row if it can be helped.
  const interleave = list => {
    const groups = new Map(), out = [];
    for (const q of list) groups.has(q.area) ? groups.get(q.area).push(q) : groups.set(q.area, [q]);
    while (out.length < list.length) {
      const next = [...groups.values()].filter(g => g.length).sort((a, b) => b.length - a.length);
      out.push((next.find(g => g[0].area !== out.at(-1)?.area) || next[0]).shift());
    }
    return out;
  };

  const finished = () => lessons.all.filter(l => lessons.done.has(l.id));
  const daysSince = id => p.cards[id]?.[3] ? -progress.until(p.cards[id][3]) : 99;
  // Something sensible for a beginner with no history yet.
  const starter = () => {
    const next = lessons.all.findIndex(l => !lessons.done.has(l.id)), near = lessons.all.slice(Math.max(0, next - 3), next + 1), level = currentLevel();
    return shuffle([...near.flatMap(idsOf), ...shuffle(kanaCards.filter(c => !progress.learned(c.id))).slice(0, 12).map(c => c.id), ...kanji[level].slice(0, 20).map(c => c.id), ...sentences.filter(c => c.romaji.length <= 26).slice(0, 20).map(c => c.id), ...grammar[level].slice(0, 12).map(c => c.id)]);
  };
  // A quiz across lessons: what's due, what's recent, and about a quarter from older material.
  const mixedIds = count => {
    const known = Object.keys(p.cards).filter(id => !id.startsWith("w:") && describe(id)), latest = finished().slice(-3), older = finished().slice(0, -3);
    const old = shuffle([...older.flatMap(idsOf), ...known.filter(id => daysSince(id) >= 7)]), recent = shuffle([...latest.flatMap(idsOf), ...known.filter(id => daysSince(id) < 7)]);
    const due = progress.due().filter(id => !id.startsWith("w:") && describe(id)).slice(0, Math.round(count * .35)), quarter = Math.round(count * .25);
    return [...new Set([...due, ...old.slice(0, quarter), ...recent, ...starter()])].slice(0, count);
  };
  const mixed = count => interleave(mixedIds(count).map(id => question(id)).filter(Boolean));

  // Deals questions for one step of a study session. `used` remembers what was already asked.
  const dealer = (kind, lesson) => {
    const used = new Set(), known = () => Object.keys(p.cards).filter(id => describe(id)).sort((a, b) => daysSince(b) - daysSince(a));
    const only = areas => id => areas.includes(kindOf(id)), latest = lesson || finished().at(-1) || lessons.all[0];
    const recall = () => [...progress.due(), ...weakest(() => true), ...known()];
    const level = currentLevel(), i = LEVELS.indexOf(level), lines = texts.filter(t => LEVELS.indexOf(t.level) <= i).flatMap(t => t.lines);
    const lists = {
      recall: () => [...recall(), ...starter()],
      vocab: () => [...recall(), ...starter(), ...words.slice(0, 60).map(w => `l:${w.lesson.id}:${w.ja}`)].filter(only(["Vocabulary", "Kanji", "Kana"])),
      grammar: () => [...recall(), ...starter(), ...grammar[level].map(c => c.id)].filter(only(["Grammar"])),
      sentences: () => shuffle([...recall().filter(only(["Reading"])), ...sentences.filter(c => c.romaji.length <= 30 + i * 12).slice(0, 60).map(c => c.id)]),
      active: () => [...shuffle(idsOf(latest)), ...mixedIds(30)],
      challenge: () => shuffle([...known().filter(id => (p.cards[id][2] || 0) > 0).slice(0, 30), ...starter()]),
      speak: () => shuffle([...known().filter(only(["Vocabulary", "Reading", "Grammar"])).slice(0, 40), ...sentences.slice(0, 40).map(c => c.id)]),
      today: () => [...weakest(id => daysSince(id) === 0), ...shuffle(progress.seenToday()), ...(lesson ? shuffle(idsOf(lesson)) : []), ...recall(), ...starter()],
    };
    const produce = id => { const q = question(id, { harder: 2 }); return q; };
    const aloud = id => { const d = build(id, 2), item = d?.item; return (item && !d.draw && item.romaji && sayIt({ id, area: d.area, lesson: d.lesson, item, why: d.why })) || null; };
    return (count = 6) => {
      let ids = [...new Set(lists[kind]())].filter(id => !used.has(id));
      if (ids.length < 3) { used.clear(); ids = [...new Set(lists[kind]())]; }
      const out = [];
      for (const id of ids) {
        if (out.length >= count) break;
        used.add(id);
        const q = kind === "speak" ? aloud(id) : ["challenge", "today"].includes(kind) ? produce(id) : kind === "active" ? question(id, { harder: 1 }) : question(id);
        if (q) out.push(q);
      }
      return interleave(out);
    };
  };

  return { kanaCards, PASS, passed, currentLevel, choose, asItem, areaOf, readIt, meanIt, drawIt, describe, flat, pieces, words, sentences, texts, using, family, question, hearIt, sayIt, orderIt, share, weakest, interleave, mixed, dealer, idsOf, stickers, glossary, core };
};
