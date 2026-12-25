// Ranks for each skill, from Unranked to Fluent, and the page that explains them.
// A rank shows how much of a JLPT level's material you've learned here. The list and the numbers are safe to edit.

window.makeRankings = ({ el, load, stories, progress, questions, lessons, LEVELS, kanji, grammar, phrases, talks, FLOWER, go, promote }) => {
  const p = progress.p;

  // ── The ranks, lowest first ───────────────────────────────
  // name | Japanese | romaji | level | how much of that level you need | recent answers right, in percent | short meaning | what you can do
  const RANKS = `
Unranked | まだまだ | mada mada | | 0 | 0 | Just starting | Every right answer moves the bar toward Bronze. まだまだ means “not there yet”. People say it modestly about their own Japanese.
Bronze | 銅 | dou | N5 | 5 | 0 | First steps | You've met the basics and a few of them stick.
Silver | 銀 | gin | N5 | 25 | 60 | Building the basics | You catch familiar words and set phrases, such as greetings, numbers and simple questions.
Gold | 金 | kin | N5 | 55 | 70 | Approaching N5 | You can follow short, slow sentences about everyday things, with some help.
Platinum | プラチナ | purachina | N5 | 85 | 75 | N5 level | You can read simple sentences in kana and basic kanji, introduce yourself, shop, and ask for what you need.
Emerald | エメラルド | emerarudo | N4 | 45 | 75 | Approaching N4 | You can link ideas, talk about plans and the past, and manage simple daily conversations.
Diamond | ダイヤモンド | daiyamondo | N4 | 85 | 80 | N4 level | You understand basic Japanese on familiar topics, and slow everyday conversation.
Ruby | ルビー | rubii | N3 | 45 | 80 | Approaching N3 | You can follow the main point of everyday conversations and easy articles.
Master | マスター | masutaa | N3 | 85 | 80 | N3 level | You handle most everyday situations, and can read simple news headlines and longer messages.
Grandmaster | グランドマスター | gurando masutaa | N2 | 45 | 80 | Approaching N2 | You can follow a lot of TV and articles, and explain what you think and why.
Champion | チャンピオン | chanpion | N2 | 85 | 85 | N2 level | You read articles and follow talk at a nearly natural speed. Many jobs in Japan ask for this level.
Legend | レジェンド | rejendo | N1 | 45 | 85 | Approaching N1 | You can deal with formal, abstract and written Japanese, with a few gaps.
Mythic | 神話 | shinwa | N1 | 85 | 85 | N1 level | You understand Japanese in a wide range of situations, including essays, lectures and news.
Fluent | ペラペラ | perapera | all | 95 | 85 | Everything completed | You've learned at least 95% of every level here. ペラペラ is the everyday word for speaking a language fluently.
`.trim().split("\n").map((l, i) => { const [name, ja, romaji, level, share, accuracy, short, can] = l.split("|").map(s => s.trim()); return { i, name, ja, romaji, level, share: share / 100, accuracy: Number(accuracy), short, can }; });
  const TOP = RANKS.length - 1;
  const PROMOTION_XP = 25;                      // for each new rank, plus a capsule
  const RECENT = 20;                            // accuracy looks at your last 50 answers in a skill, once there are this many
  const TESTED = ["Grammar", "Vocabulary", "Kanji", "Reading"];   // the skills that make your overall rank
  // Roughly how many kanji and words each real test expects, counting the levels below it. Estimates: no official lists exist.
  const REAL = { N5: [100, 800], N4: [300, 1500], N3: [650, 3750], N2: [1000, 6000], N1: [2000, 10000] };

  // ── What counts toward each skill ─────────────────────────
  const inLessons = area => l => lessons.all.filter(x => x.jlpt === l && lessons.areaOf(x) === area).flatMap(x => x.items.map(i => `l:${x.id}:${i.ja}`));
  // Phrases have no JLPT level, so they're sorted by length and kanji and shared out.
  const phraseLevels = () => {
    const at = new Map(LEVELS.flatMap((l, i) => kanji[l].map(c => [c.show, i + 1])));
    const hard = c => { const k = [...c.show].filter(x => /[一-龯]/.test(x)).map(x => at.get(x) ?? 5); return (k.length ? k.reduce((a, b) => a + b, 0) / k.length : 0) + c.show.length / 12; };
    const all = [...phrases, ...talks].flatMap(t => t.cards).filter(c => !c.id.startsWith("mine:")).map(c => [hard(c), c.id]).sort((a, b) => a[0] - b[0]).map(x => x[1]), cut = [0, .3, .55, .8, .93, 1].map(x => Math.round(x * all.length));
    return Object.fromEntries(LEVELS.map((l, i) => [l, all.slice(cut[i], cut[i + 1])]));
  };
  let made;
  const pools = () => made ??= (() => {
    const by = f => Object.fromEntries(LEVELS.map(l => [l, [...new Set(f(l))]])), said = phraseLevels(), words = [...questions.glossary.values()];
    return {
      Grammar: by(l => [...grammar[l].map(c => c.id), ...inLessons("Grammar")(l)]),
      Vocabulary: by(l => [...inLessons("Vocabulary")(l), ...words.filter(w => w.text.level === l || l === "N5" && w.picture).map(w => w.id)]),
      Kanji: by(l => kanji[l].map(c => c.id)),
      Reading: by(l => [...inLessons("Reading")(l), ...said[l]]),
      Writing: by(l => [...(l === "N5" ? questions.kanaCards.filter(c => c.show.length === 1).map(c => "w:" + c.show) : []), ...kanji[l].map(c => "w:" + c.show)]),
      Kana: questions.kanaCards.map(c => c.id),
    };
  })();
  const SKILLS = ["Grammar", "Vocabulary", "Kanji", "Reading", "Kana", "Writing"];
  const UNITS = { Grammar: "grammar items", Vocabulary: "words", Kanji: "kanji", Reading: "phrases and texts", Kana: "kana", Writing: "characters" };
  const COUNTS = {
    Grammar: "Grammar points and the sentences in grammar lessons.", Vocabulary: "Words from the lessons, the short texts and your stickers.", Kanji: "Kanji you can read or give the meaning of.",
    Reading: "Phrases, conversations, reading lessons and the short texts. Phrases are sorted into levels by length and kanji. Stories from the Reading tab count as extra credit.", Writing: "Kana and kanji you've traced or drawn with the strokes right, mostly in the Draw tab.",
    Kana: "Every level needs all the kana, so up to Platinum this is how many you've learned. After that it's how long they stay with you: right again after 1, 3, 7, 14 and 30 days.",
  };
  const PLACE = { Grammar: "grammar", Vocabulary: "lessons", Kanji: "kanji", Reading: "practice", Kana: "hiragana", Writing: "draw" };

  // How well you know one card, from 0 to 1: a third for each right answer in a row.
  const known = id => Math.min(progress.LEARNED_AFTER, p.cards[id]?.[2] || 0) / progress.LEARNED_AFTER;
  // How much of one level you know, and how many things are in it. A short text counts as ten phrases.
  const TEXT = 10;
  const measure = (skill, level) => {
    if (skill === "Kana") {
      const all = pools().Kana, i = level === "all" ? LEVELS.length : LEVELS.indexOf(level);   // each level up asks for one longer wait
      return { size: all.length, share: all.reduce((n, id) => n + (i ? (p.review[id]?.step || 0) > i ? 1 : 0 : known(id)), 0) / all.length };
    }
    const ids = pools()[skill][level], read = skill === "Reading" ? load("texts-read", {}) : null, texts = read ? questions.texts.filter(t => t.level === level) : [];
    const size = ids.length + texts.length * TEXT, got = ids.reduce((n, id) => n + known(id), 0) + texts.reduce((n, t) => n + (read[t.title] || 0) / 100 * TEXT, 0) + (read ? stories.credit(level) : 0);   // stories only ever help
    return { size, share: size ? Math.min(1, got / size) : 1 };
  };
  const shareFor = (skill, rank) => {
    if (rank.level !== "all") return measure(skill, rank.level);
    if (skill === "Kana") return measure(skill, "all");
    const each = LEVELS.map(l => measure(skill, l));
    return { size: each.reduce((n, m) => n + m.size, 0), share: Math.min(...each.map(m => m.share)) };
  };
  const accuracy = skill => {
    const last = p.lately?.[skill] || "", [right, total] = p.areas[skill] || [0, 0];
    return last.length >= RECENT ? Math.round([...last].filter(x => x === "1").length / last.length * 100) : total ? Math.round(right / total * 100) : 0;
  };

  // ── Working out the ranks ─────────────────────────────────
  const first = !p.ranks;
  p.ranks ??= {};
  const rankOf = skill => RANKS[Math.min(TOP, p.ranks[skill] || 0)];
  const passes = (skill, rank) => shareFor(skill, rank).share >= rank.share - 1e-9 && accuracy(skill) >= rank.accuracy;
  // The rank all four tested skills average out to, held back until you pass that level's promotion test.
  const overall = () => {
    const sum = TESTED.reduce((n, s) => n + rankOf(s).i, 0), full = Math.floor(sum / TESTED.length), gate = RANKS.find(r => r.i <= full && /^N\d level$/.test(r.short) && !questions.passed(r.level));
    return { rank: RANKS[gate ? gate.i - 1 : full], test: gate?.level, sum };
  };
  // Moves ranks up. They never go down: a miss only moves the bar.
  const climb = () => {
    const up = [];
    for (const skill of SKILLS) {
      const from = rankOf(skill).i;
      let at = from;
      while (at < TOP && passes(skill, RANKS[at + 1])) at++;
      if (at > from) { p.ranks[skill] = at; up.push([skill, RANKS[at]]); }
    }
    const now = overall().rank;
    if (now.i > (p.ranks.Overall || 0)) { p.ranks.Overall = now.i; up.push(["Overall", now]); }
    return up;
  };
  let queued = 0;
  const check = () => { queued = 0; const up = climb(); if (up.length) promote(up, up.length * PROMOTION_XP); };

  // Where you stand: how far the next rank is, and what gets you there.
  const standing = skill => {
    const rank = rankOf(skill), next = RANKS[rank.i + 1];
    if (!next) return { rank, part: 1, text: "Every rank reached." };
    const { size, share } = shareFor(skill, next), from = rank.level === next.level ? rank.share : 0, part = Math.max(0, Math.min(1, (share - from) / (next.share - from))), left = Math.max(1, Math.ceil((next.share - share) * size));
    if (share >= next.share) return { rank, next, part: .99, text: `You know enough. Get ${next.accuracy}% of recent answers right to reach ${next.name}. You're at ${accuracy(skill)}%.` };
    const i = LEVELS.indexOf(next.level), late = skill === "Kana" && i !== 0, what = `${skill === "Kana" || next.level === "all" ? "" : next.level + " "}${UNITS[skill]}`;
    return { rank, next, part, text: `${late ? "Remember" : skill === "Writing" ? "Learn to draw" : "Learn"} about ${left} more ${left === 1 ? what.replace(/(words|items|characters)/, w => w.slice(0, -1)) : what}${late ? ` after ${[0, 1, 3, 7, 14][i] ?? 30} ${i === 1 ? "day" : "days"}` : ""} to reach ${next.name}.` };
  };

  // ── Emblems, drawn here ───────────────────────────────────
  const star = (x, y, r) => `<path class="mark" d="${Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, d = k % 2 ? r * .45 : r; return `${k ? "L" : "M"}${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`; }).join("")}z"/>`;
  const medal = kanji => `<path class="tail" d="M21 36l-7 23 9-4 9 7V40zM43 36l7 23-9-4-9 7V40z"/><circle class="fill" cx="32" cy="26" r="21"/><circle class="cut" cx="32" cy="26" r="16.5"/><text x="32" y="33.5" text-anchor="middle">${kanji}</text>`;
  const gem = (shape, cuts) => `<path class="fill" d="${shape}"/><path class="cut" d="${cuts}"/>`;
  const shield = (stars, crown) => `${crown ? '<path class="fill" d="M16 15l-2-12 9 6 9-8 9 8 9-6-2 12z"/>' : ""}<path class="fill" d="M32 ${crown ? 17 : 6}l22 ${crown ? 5 : 7}v17c0 13-9 20-22 24C19 ${crown ? 59 : 54} 10 ${crown ? 52 : 47} 10 ${crown ? 39 : 30}V${crown ? 22 : 13}z"/>${{ 1: star(32, crown ? 40 : 30, 13), 2: star(23, crown ? 39 : 29, 9) + star(41, crown ? 39 : 29, 9), 3: star(32, crown ? 31 : 21, 8) + star(22.5, crown ? 45 : 36, 8) + star(41.5, crown ? 45 : 36, 8) }[stars]}`;
  const ART = [
    '<circle class="empty" cx="32" cy="32" r="25"/><path class="cut" d="M24 32h16"/>', medal("銅"), medal("銀"), medal("金"),
    gem("M32 4l24 14v28L32 60 8 46V18z", "M32 16l14 8v16l-14 8-14-8V24zM32 4v12M56 18l-10 6M56 46l-10-6M32 60V48M8 46l10-6M8 18l10 6"),
    gem("M20 5h24l11 11v32L44 59H20L9 48V16z", "M25 16h14l5 5v22l-5 5H25l-5-5V21zM20 5l5 11M44 5l-5 11M55 16l-11 5M55 48l-11-5M44 59l-5-11M20 59l5-11M9 48l11-5M9 16l11 5"),
    gem("M17 10h30l12 15-27 32L5 25z", "M5 25h54M17 10l6 15 9 32 9-32 6-15M23 25l9-15 9 15"),
    gem("M32 4c15 0 25 11 25 27S46 60 32 60 7 47 7 31 17 4 32 4z", "M32 15l14 7 4 14-10 13H24L14 36l4-14zM32 4v11M46 22l8-6M50 36l7 3M40 49l4 7M24 49l-4 7M14 36l-7 3M18 22l-8-6"),
    shield(1), shield(2), shield(3), shield(1, true), shield(3, true),
    `<circle class="fill" cx="32" cy="32" r="29"/><path class="flower" transform="translate(4 4) scale(.56)" d="${FLOWER}"/>`,
  ];
  const emblem = i => {
    const box = document.createElement("span");
    box.className = `emblem r${i}`;
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<svg viewBox="0 0 64 64">${ART[i] || ART[0]}</svg>`;
    return box;
  };

  // ── On the Profile page ───────────────────────────────────
  const bar = part => { const m = el("span", { className: "meter" }, el("span")); m.firstChild.style.width = `${Math.round(part * 100)}%`; m.setAttribute("aria-hidden", "true"); return m; };
  const button = (textContent, onclick, className = "") => el("button", { textContent, onclick, className });
  const section = (explain, test) => {
    const { rank, test: gate, sum } = overall(), need = (rank.i + 1) * TESTED.length - sum;
    const top = el("div", { className: "rank-top" }, emblem(rank.i), el("div", {}, el("p", { textContent: "Overall rank" }), el("h4", { textContent: rank.name }), ...(rank.i ? [el("p", { textContent: rank.short })] : []),
      ...(gate ? [el("p", {}, `Your skills are ready for the next rank. Pass the ${gate} promotion test to get it.`)] : rank.i < TOP ? [el("p", { className: "hint", textContent: `${need} more ${need === 1 ? "rank" : "ranks"} across Grammar, Vocabulary, Kanji and Reading to reach ${RANKS[rank.i + 1].name}.` })] : []),
      el("div", { className: "acts" }, ...(gate ? [button(`Take the ${gate} promotion test`, () => test(gate), "main")] : []), button("Rankings explained", explain, "quiet"))));
    const rows = SKILLS.map(skill => {
      const [right, total] = p.areas[skill] || [0, 0], s = standing(skill);
      return el("div", { className: "rank-row" }, emblem(s.rank.i), el("div", { className: "rank-main" }, el("b", { textContent: skill }), el("span", { className: "rank-name", textContent: s.rank.i ? `${s.rank.name}: ${s.rank.short.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase())}` : "Unranked" }), bar(s.part), el("small", { textContent: s.text })),
        el("div", { className: "rank-score" }, ...(total ? [el("span", {}, el("b", { textContent: `${Math.round(right / total * 100)}%` }), " right"), el("span", { textContent: `${total.toLocaleString("en-US")} ${total === 1 ? "answer" : "answers"}` })] : [el("span", { className: "hint", textContent: "No answers yet" })])), (() => { const b = button("Practice", () => go(PLACE[skill]), "quiet"); b.setAttribute("aria-label", `Practice ${skill.toLowerCase()}`); return b; })());
    });
    return el("div", { className: "ranks" }, top, ...rows);
  };

  // ── Rankings explained ────────────────────────────────────
  const page = back => {
    const mine = overall().rank.i, part = (title, ...nodes) => el("section", {}, el("h3", { textContent: title }), ...nodes), text = (t, className = "") => el("p", { textContent: t, className });
    const ladder = el("ol", { className: "ladder" }, ...RANKS.map(r => {
      const here = SKILLS.filter(s => rankOf(s).i === r.i);
      return el("li", { className: r.i === mine ? "mine" : "" }, emblem(r.i), el("div", {}, el("h4", { textContent: r.name }), el("p", { className: "rank-ja" }, el("b", { lang: "ja", textContent: r.ja }), ` ${r.romaji}`), el("p", {}, el("b", { textContent: r.short })), text(r.can),
        ...(r.i ? [text(`Needs ${Math.round(r.share * 100)}% of ${r.level === "all" ? "every level" : `the ${r.level} material`}${r.accuracy ? ` and ${r.accuracy}% of recent answers right` : ""}.`, "hint")] : []),
        ...(r.i === mine || here.length ? [el("p", { className: "here", textContent: `You're here: ${[...(r.i === mine ? ["Overall"] : []), ...here].join(", ")}` })] : [])));
    }));
    const sizes = (skill, l) => LEVELS.slice(0, LEVELS.indexOf(l) + 1).reduce((n, x) => n + pools()[skill][x].length, 0), num = n => n.toLocaleString("en-US");
    const table = el("table", { className: "stats" }, el("thead", {}, el("tr", {}, ...["Level", "Kanji here", "Kanji on the test", "Words here", "Words on the test"].map(t => el("th", { textContent: t, scope: "col" })))),
      el("tbody", {}, ...LEVELS.map(l => el("tr", {}, el("th", { textContent: l, scope: "row" }), ...[num(sizes("Kanji", l)), `about ${num(REAL[l][0])}`, num(sizes("Vocabulary", l)), `about ${num(REAL[l][1])}`].map(t => el("td", { textContent: t }))))));
    return el("div", { className: "ranks-page" }, el("div", { className: "tools" }, button("Profile", back, "quiet back")), el("h2", { textContent: "Rankings explained" }),
      text("Each skill has its own rank, so you can be Gold in Kana and still Unranked in Reading. The ranks follow the JLPT, the main Japanese test: N5 is the first level and N1 is the hardest."),
      part("How to rank up", el("ul", {}, ...[
        `A rank needs a share of that level's material. Something counts in full after ${progress.LEARNED_AFTER} right answers in a row. One or two in a row count in part.`,
        `From Silver up, your last 50 answers in that skill also have to be accurate enough, so guessing won't get you there. With fewer than ${RECENT}, all your answers count.`,
        `You go in order: finish N5 before N4 material can raise your rank.`,
        `Ranks never go down. If you miss something you knew, only the bar to the next rank drops.`,
        `Each new rank earns ${PROMOTION_XP} XP and a capsule.`,
      ].map(t => el("li", { textContent: t })))),
      part("The ranks", ladder),
      part("Your overall rank", text("It's the average of Grammar, Vocabulary, Kanji and Reading, rounded down. Kana and Writing have ranks of their own but don't change it, because the JLPT has no handwriting and simply expects you to know kana."),
        text("To enter Platinum, Diamond, Master, Champion and Mythic you also pass a promotion test: the 30-question assessment for that level, with 80% right. You can retake it as often as you like.")),
      part("What counts in each skill", el("dl", {}, ...SKILLS.flatMap(s => [el("dt", { textContent: s }), el("dd", { textContent: COUNTS[s] })]))),
      part("How close is this to the real test?", text("A rank says how much of this app's material you know at that level. It's a good guide, not a promise that you'd pass. The real test also has listening, which has no rank here, and there are no official lists of what it covers."),
        text("The lower ranks are the closest match. Higher up, the app has fewer words than the test expects, and very few N1 kanji, so the top Vocabulary, Kanji and Writing ranks mean you finished what's here. You'd need books, shows and conversations for the rest."), el("div", { className: "wide-table" }, table),
        text("Counts include the levels below. The test numbers are common estimates.", "hint")),
      part("What about levels?", text("The level next to your streak, such as Level 3, comes from XP. It shows how much you've studied. Ranks show how much you know.")));
  };

  // Ranks you already deserve when this first opens are given without a fuss.
  if (first) { climb(); progress.keep(); }
  progress.onChange(() => { queued ||= setTimeout(check, 0); });
  return { section, page, emblem, rankOf, overall, standing, RANKS, first: first && SKILLS.some(s => rankOf(s).i), measure };
};
