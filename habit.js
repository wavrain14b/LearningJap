// What keeps you coming back: Keshi the eraser, the daily goal, XP levels, quests, capsules,
// streak protection and reminders. Shown at the top of the Daily page and in the header.

window.makeHabit = ({ $, el, load, save, pen, CIRCLE, FLOWER, progress, runner, questions, speech, explain, me, go, busy }) => {
  const p = progress.p;
  const button = (textContent, onclick, className = "") => el("button", { textContent, onclick, className });
  const count = (n, one, many = one + "s") => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
  const meter = (now, goal) => { const m = el("span", { className: "meter" }, el("span")); m.firstChild.style.width = `${Math.min(100, now / goal * 100)}%`; m.setAttribute("aria-hidden", "true"); return m; };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const today = () => p.days[progress.today()] || {};

  // ── Numbers you can change ────────────────────────────────
  const GOALS = [[20, "Easy"], [50, "Regular"], [100, "Serious"], [200, "Intense"]];   // XP a day
  const QUEST_XP = 10, COMEBACK_XP = 20;
  const MILESTONES = [3, 7, 14, 30, 50, 100, 150, 200, 300, 365];                       // streaks that earn a capsule
  const ODDS = { special: 6, rare: 24, common: 70 };                                    // out of 100
  // Goals. Reach one and the next number becomes your goal. After the last, they keep growing by the same step.
  const DAY_XP = 5, LONG_XP = 15;                                                       // a goal for today, and an all-time one, which also earns a capsule
  const DAY_GOALS = {
    minutes: [5, 10, 20, 30, 45, 60, 90, 120, 180],
    answers: [20, 50, 100, 150, 200, 300, 400, 500],
    right: [15, 40, 80, 120, 160, 250, 350],
    accuracy: [[70, 20], [80, 30], [85, 50], [90, 75], [95, 100]],                      // percent right, over at least this many answers
  };
  const LONG_GOALS = {
    minutes: [30, 60, 180, 300, 600, 1200, 1800, 3000, 6000],
    answers: [50, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000],
    right: [50, 100, 200, 400, 800, 1500, 3000, 4500, 6500, 9000],
    accuracy: [60, 70, 80, 85, 90, 95],                                                 // over your last 100 answers
    learned: [10, 25, 50, 100, 250, 500, 1000, 1500, 2000],
    lessons: [1, 5, 10, 25, 50, 75, 100, 125, 150, 175, 200],
    stories: [1, 5, 10, 25, 50, 75, 100, 150, 200, 250],
  };
  const TITLES = [[1, "新入生", "New student"], [3, "生徒", "Student"], [5, "常連", "Regular"], [8, "先輩", "Senpai"], [12, "職人", "Craftsperson"], [16, "達人", "Expert"], [20, "師匠", "Mentor"], [30, "伝説", "Legend"]];
  const xpFor = rank => 25 * rank * (rank - 1);      // level 2 at 50 XP, 3 at 150, 4 at 300, 5 at 500…
  const rankAt = xp => Math.floor((1 + Math.sqrt(1 + 4 * xp / 25)) / 2);
  const titleOf = rank => TITLES.filter(r => r[0] <= rank).at(-1);

  p.goal ??= 50;
  p.capsules ??= 1;                                  // everyone starts with one to open
  p.stickers ??= {};                                 // Japanese → how many times you've pulled it
  p.rank ??= rankAt(p.xp);
  if ((today().xp || 0) >= p.goal) p.goalDay ??= progress.today();

  // ── Keshi ─────────────────────────────────────────────────
  let style = load("keshi", "cheeky");               // cheeky, gentle or off
  const LINES = Object.fromEntries(Object.entries(window.KESHI || {}).map(([k, text]) => [k, text.split("\n").filter(l => l.includes(" | ")).map(l => { const [when, ...rest] = l.split(" | "); return { when: when.trim(), text: rest.join(" | ").trim() }; })]));
  const FACES = {
    happy: '<circle cx="48" cy="37" r="3.6"/><circle cx="72" cy="37" r="3.6"/><path d="M50 45q10 9 20 0"/>',
    worried: '<circle cx="48" cy="38" r="3.6"/><circle cx="72" cy="38" r="3.6"/><path d="M42 30l9-3M78 30l-9-3M52 50q8-7 16 0"/>',
    sly: '<path d="M43 34h10M67 34h10"/><circle cx="50" cy="38" r="3"/><circle cx="74" cy="38" r="3"/><path d="M52 47q11 5 18-4"/>',
    sleepy: '<path d="M43 38q5 4 10 0M67 38q5 4 10 0M56 48h8"/><path d="M96 20h9l-9 10h9M108 6h6l-6 7h6" class="zz"/>',
    proud: '<path d="M43 39q5-7 10 0M67 39q5-7 10 0M48 45q12 13 24 0z"/>',
  };
  const ARMS = { happy: "M25 66Q12 60 10 46M95 66Q108 60 110 46", worried: "M25 68Q20 56 34 49M95 68Q100 56 86 49", sly: "M25 68Q12 74 14 86M95 66Q110 62 112 50", sleepy: "M25 70Q16 78 18 90M95 70Q104 78 102 90", proud: "M25 64Q8 54 14 38M95 64Q112 54 106 38" };
  // An eraser in a paper sleeve, drawn here so it needs no picture file.
  const keshi = mood => {
    const box = document.createElement("span");
    box.className = "keshi " + mood;
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<svg viewBox="0 0 120 108"><path class="arm" d="${ARMS[mood]}"/><path class="body" d="M28 26q-1-14 13-14l40 2q12 1 11 13v66q0 5-5 5H33q-5 0-5-5z"/><path class="sleeve" d="M25 58h70v38q0 6-6 6H31q-6 0-6-6z"/><text x="60" y="89" text-anchor="middle">消</text><g class="face">${FACES[mood]}</g></svg>`;
    return box;
  };

  // ── Cheers ────────────────────────────────────────────────
  const CHEERS = (window.CHEERS || "").split("\n").filter(l => l.includes(" | ")).map(l => { const [when, ja, romaji, en, note = ""] = l.split(" | ").map(s => s.trim()); return { when, ja, romaji, en, note }; });
  p.cheers ??= {};                                   // Japanese → how many times you've heard it
  let lastCheer = "";
  // Ones you haven't heard yet come first, and never the same one twice in a row.
  const praise = when => {
    const all = CHEERS.filter(c => c.when === when), other = all.filter(c => c.ja !== lastCheer), fresh = other.filter(c => !p.cheers[c.ja]), from = fresh.length ? fresh : other.length ? other : all;
    const c = from[Math.floor(Math.random() * from.length)] || { ja: "すごい！", romaji: "sugoi", en: "Amazing!" };
    lastCheer = c.ja;
    p.cheers[c.ja] = (p.cheers[c.ja] || 0) + 1;
    return c;
  };
  // Saying them out loud. The English comes along until you know the cheer.
  const ENGLISH_UNTIL = 5;                            // times heard
  let aloud = load("cheer-voice", "both");            // both, ja or off
  const sayCheer = (c, count = null) => {
    if (aloud === "off") return;
    speech.cheer([...(count ? [count.ja + "！"] : []), c.ja], aloud === "both" && (p.cheers[c.ja] || 0) <= ENGLISH_UNTIL ? `${count ? count.en + ". " : ""}${c.en}` : "");
  };
  // Numbers with their counter: 10問連続, ten questions in a row, and 3日連続, three days in a row.
  const DIGIT = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"], ODD = { 300: "さんびゃく", 600: "ろっぴゃく", 800: "はっぴゃく", 3000: "さんぜん", 8000: "はっせん" };
  const inKana = n => [1000, 100, 10, 1].map(unit => { const d = Math.floor(n / unit) % 10; return !d ? "" : ODD[d * unit] ?? (unit === 1 ? DIGIT[d] : (d === 1 ? "" : DIGIT[d]) + { 1000: "せん", 100: "ひゃく", 10: "じゅう" }[unit]); }).join("");
  const DAY_NAMES = { 2: "ふつか", 3: "みっか", 4: "よっか", 5: "いつか", 6: "むいか", 7: "なのか", 8: "ようか", 9: "ここのか", 10: "とおか", 14: "じゅうよっか", 17: "じゅうしちにち", 19: "じゅうくにち", 20: "はつか", 24: "にじゅうよっか", 27: "にじゅうしちにち", 29: "にじゅうくにち" };
  const inARow = (n, days) => days && n === 1 ? { ja: "1日目", kana: "いちにちめ", en: "Day one" } : { ja: `${n}${days ? "日" : "問"}連続`, kana: (days ? DAY_NAMES[n] ?? inKana(n) + "にち" : inKana(n) + "もん") + "れんぞく", en: `${n} ${days ? "days " : ""}in a row` };
  const counted = c => [el("span", { className: "counted", lang: "ja" }, el("ruby", {}, c.ja, el("rt", { textContent: c.kana }))), ` ${explain.roman(c.kana).replace(/renzoku$/, " renzoku")}`];

  // The words for a note. It's said out loud when the note appears, not while it waits its turn.
  const inWords = (c, count) => [...(count ? [...counted(count), ". "] : []), el("span", { className: "praise", lang: "ja", aloud: () => sayCheer(c, count) }, ...explain.ruby(c.ja)), ` ${c.romaji}, ${c.en.replace(/[.!]$/, "").toLowerCase().replace(/\bi\b/g, "I")}. `];

  const seed = text => { let h = 7; for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 2654435761) ^ (h >>> 13); return h >>> 0; };
  const line = (when, n = 0, salt = "") => {
    const all = (LINES[style] || []).filter(l => l.when === when), fits = all.filter(l => l.text.includes("{n}") ? n !== 1 : when !== "away" || n === 1);
    const from = fits.length ? fits : (LINES[style] || []).filter(l => l.when === "hello");
    return from.length ? from[seed(progress.today() + when + salt) % from.length].text.replaceAll("{n}", n) : "";
  };

  // What happened while you were away, worked out once when the app opens.
  const gone = progress.away(), mended = progress.mend();
  if (gone >= 4) p.comeback = { day: progress.today() };
  const situation = () => {
    const d = today(), n = progress.streak(), safe = progress.counts(d), hour = new Date().getHours();
    if ((d.xp || 0) >= p.goal) return ["done", "proud"];
    if (safe) return ["going", "happy", 0, String(Math.floor((d.answers || 0) / 15))];
    if (d.answers && gone >= 2) return ["back", "proud"];
    if (mended?.taped) return ["taped", "sly"];
    if (mended?.lost && gone < 8) return ["lost", "worried"];
    if (n >= 2 && hour >= 17) return ["risk", "worried", n];
    if (gone >= 8) return ["quiet", "sleepy"];
    if (gone >= 2) return ["away", "worried", gone - 1];
    return ["hello", hour < 12 ? "happy" : "sly", 0, hour < 12 ? "am" : "pm"];
  };
  const says = () => { const [when, mood, n, salt] = situation(); return { text: line(when, n, salt), mood }; };

  // ── The strip in the header ───────────────────────────────
  const status = $("status");
  const drawStatus = () => {
    const d = today(), n = progress.streak(), rank = rankAt(p.xp), safe = progress.counts(d), xp = d.xp || 0, said = says();
    status.replaceChildren(...(style === "off" ? [] : [keshi(said.mood), el("span", { className: "says", textContent: said.text })]),
      el("span", { className: "stat streak" + (safe ? " safe" : ""), title: safe ? "Today is safe" : "Not safe yet today" }, el("span", { textContent: "🔥" }), el("b", { textContent: n })),
      el("span", { className: "stat goal" }, meter(xp, p.goal), el("span", { textContent: xp >= p.goal ? `${xp} XP, goal done` : `${xp} of ${p.goal} XP` })),
      el("span", { className: "stat", textContent: `Level ${rank}` }));
    status.setAttribute("aria-label", `${said.text} Streak: ${count(n, "day")}. Today: ${xp} of ${p.goal} XP. Level ${rank}. Open Daily.`);
  };
  status.onclick = () => go("daily");

  // ── Quests ────────────────────────────────────────────────
  // Three each day: one quick, one that takes work, one that's different.
  const QUESTS = [
    [["combo5", "Get 5 right in a row", 5, d => d.combo], ["right15", "Get 15 answers right", 15, d => d.right], ["daily1", "Finish one daily", 1, d => d.daily], ["feed10", "Go through 10 cards in Scroll", 10, d => d.feed]],
    [["combo12", "Get 12 right in a row", 12, d => d.combo], ["right40", "Get 40 answers right", 40, d => d.right], ["daily5", "Finish all five dailies", 5, d => d.daily], ["perfect", "Finish a quiz of five or more with no misses", 1, d => d.perfect], ["review10", "Bring back 10 cards that are due", 10, d => d.reviews, () => progress.due().filter(id => p.review[id].step).length >= 10]],
    [["sprint12", "Score 12 in a Sprint", 12, d => d.sprint], ["match", "Clear a round of Match", 1, d => d.match], ["draw5", "Draw 5 characters", 5, d => d.kinds?.Writing], ["text", "Read a short text and answer its questions", 1, d => d.texts], ["story2", "Read 2 short stories", 2, d => d.stories], ["write", "Write a sentence of your own", 1, d => d.written], ["kanji10", "Answer 10 kanji questions", 10, d => d.kinds?.Kanji]],
  ];
  const ALL_QUESTS = new Map(QUESTS.flat().map(q => [q[0], q]));
  const quests = () => {
    if (p.quests?.day !== progress.today()) p.quests = { day: progress.today(), paid: {}, ids: QUESTS.map((tier, i) => { const open = tier.filter(q => !q[4] || q[4]()); return open[seed(progress.today() + i) % open.length][0]; }) };
    return p.quests.ids.map(id => ALL_QUESTS.get(id)).filter(Boolean).map(([id, text, goal, now]) => ({ id, text, goal, now: Math.min(goal, now(today()) || 0), paid: !!p.quests.paid[id] }));
  };

  // ── Handing out rewards ───────────────────────────────────
  const petals = () => {
    if (calm()) return;
    const box = el("div", { className: "petals" });
    box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 26; i++) { const s = el("span"); s.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * .5}s;--drift:${(Math.random() - .5) * 200}px;--turn:${360 + Math.random() * 500}deg`; box.append(s); }
    document.body.append(box);
    setTimeout(() => box.remove(), 3200);
  };
  const capsule = () => { p.capsules++; };
  let queued = 0;
  const settle = () => {
    queued = 0;
    const d = today(), day = progress.today();
    const tended = progress.tend();
    if (tended === "tape") me.celebrate("🩹", "Correction tape", "Seven more days of streak. It covers one missed day.");
    if (tended === "repaired") { petals(); me.celebrate("🔥", "Streak repaired", `You're back on ${count(progress.streak(), "day")}.`); }
    for (const q of quests()) if (q.now >= q.goal && !q.paid) {
      p.quests.paid[q.id] = 1;
      const all = quests().every(x => x.paid);
      if (all) capsule();
      me.celebrate("📜", all ? "All three quests done" : "Quest done", ...inWords(praise("goal")), all ? "You earned a capsule. Open it on Daily." : q.text);
      progress.give(QUEST_XP);
    }
    if (p.comeback?.day === day && !p.comeback.paid && (d.right || 0) >= 10) { p.comeback.paid = 1; me.celebrate("👋", "Welcome back", `${COMEBACK_XP} XP for returning.`); progress.give(COMEBACK_XP); }
    if ((d.xp || 0) >= p.goal && p.goalDay !== day) { p.goalDay = day; capsule(); petals(); me.celebrate("🎯", "Daily goal reached", ...inWords(praise("goal")), "You earned a capsule. Open it on Daily."); }
    const n = progress.streak();
    if (progress.counts(d) && p.streakDay !== day) {
      p.streakDay = day;
      if (n === 1) p.oldBest = progress.bestStreak();   // what this streak has to beat
      const next = nextDay(n), left = next - n, big = nextDay(n - 1) === n, record = p.oldBest >= 3 && n === p.oldBest + 1 ? "Your longest yet. " : "";
      if (big) { capsule(); petals(); }
      me.celebrate("🔥", n === 1 ? "Day 1. Your streak is on" : `${n} days in a row`, ...inWords(praise("streak"), inARow(n, true)), `${record}${big ? "You earned a capsule. " : ""}${left === 1 ? `Almost at ${next}: one more day.` : `Next goal: ${next} days, ${left} to go.`}`);
    }
    reachGoals();
    const rank = rankAt(p.xp);
    if (rank > p.rank) { p.rank = rank; capsule(); petals(); me.celebrate("⭐", `Level ${rank}: ${titleOf(rank)[1]}`, `${titleOf(rank)[2]}. `, ...inWords(praise("goal")), `You earned a capsule.`); }
    progress.keep();
    drawStatus();
    if (hubBox?.isConnected && !hubBox.contains(document.activeElement)) fillHub();
  };
  progress.onChange(() => { queued ||= setTimeout(settle, 0); });

  // ── Right answers in a row ────────────────────────────────
  // A small counter names the next goal. Reach it and there's a cheer, then a new goal.
  const chip = document.body.appendChild(el("div", { id: "combo", hidden: true }));
  chip.setAttribute("aria-hidden", "true");
  let fade = 0, near = { at: 0 };
  // The next goal is the next round number, or your own record when that comes first and isn't right beside one.
  const aim = (n, best) => {
    const next = progress.nextRun(n), from = progress.RUNS.filter(t => t <= n).at(-1) || 0, last = n > progress.RUNS.at(-1) ? progress.nextRun(n - 1) === n ? n : next - 50 : from;
    return best >= 5 && n <= best && best + 1 - last > 2 && next - best > 2 ? { n: best + 1, record: true, from: last } : { n: next, from: last };
  };
  const showRun = (n, best) => {
    const goal = aim(n, best), left = goal.n - n, close = left <= (goal.n >= 20 ? 3 : 2);
    if (close && near.at !== goal.n) near = { at: goal.n, cheer: praise("near") };
    chip.replaceChildren(el("div", {}, el("b", { textContent: n }), el("span", { textContent: n >= 10 ? "in a row 🔥" : "in a row" })), meter(n - goal.from, goal.n - goal.from),
      ...(close ? [el("span", { lang: "ja", className: "praise" }, ...explain.ruby(near.cheer.ja)), el("span", { textContent: goal.record ? `${near.cheer.en} ${left} more beats your best` : `Almost at ${goal.n}: ${left} left` })]
        : [el("span", { textContent: goal.record ? `Beat your best: ${goal.n}` : `Next goal: ${goal.n}` })]));
    chip.className = (n >= 20 ? "hot" : n >= 10 ? "warm" : "") + (close ? " close" : "");
    showChip(8000);
  };
  const showChip = time => {
    clearTimeout(fade);
    chip.hidden = false;
    chip.style.animation = "none"; void chip.offsetWidth; chip.style.animation = "";
    fade = setTimeout(() => { chip.hidden = true; }, time);
  };

  // The big cheer at the top of the screen. The next tap or key clears it, so it never holds you up.
  let slip = null, shownAt = 0, after = null, slipTimer = 0;
  const hideCheer = () => { clearTimeout(slipTimer); slip?.remove(); slip = null; const then = after; after = null; then?.(); };
  const cheer = (when, mark, what, then) => {
    clearTimeout(slipTimer); slip?.remove();
    const c = praise(when), quick = !!document.querySelector(".game-stage, .match"), row = mark === "" ? null : inARow(mark);
    const seal = el("div", { className: "seal" }, pen(mark === "" ? FLOWER : CIRCLE), ...(mark === "" ? [] : [el("b", { textContent: mark })]));
    slip = el("div", { className: "cheer" + (quick ? " quick" : "") }, seal, el("div", {}, el("b", { className: "praise", lang: "ja" }, ...explain.ruby(c.ja)), el("i", { textContent: c.romaji }), el("strong", { textContent: c.en }), el("p", {}, ...(row ? [...counted(row), ". "] : []), what)));
    quick ? sayCheer(c) : sayCheer(c, row);
    $("toasts").prepend(slip);
    chip.hidden = true;
    shownAt = Date.now(); after = then;
    slipTimer = setTimeout(hideCheer, quick ? 1500 : 4000);
    progress.keep();
  };
  for (const what of ["pointerdown", "keydown"]) addEventListener(what, () => { if (slip && Date.now() - shownAt > 1200) hideCheer(); }, { capture: true });

  progress.onAnswer(({ right, combo, was, best }) => {
    if (!right) {
      if (was < 5) { chip.hidden = true; return; }
      const goal = aim(was, best), close = goal.n - was <= 3, all = CHEERS.filter(c => c.when === "ended"), c = close ? all[0] : all[1 + was % Math.max(1, all.length - 1)] || all[0];
      if (c) p.cheers[c.ja] = (p.cheers[c.ja] || 0) + 1;
      chip.className = "ended";
      chip.replaceChildren(...(c ? [el("span", { lang: "ja", className: "praise" }, ...explain.ruby(c.ja)), el("span", { textContent: c.en })] : []),
        el("span", { textContent: `You got ${was} in a row${was > best ? ", your best yet" : close ? `, ${goal.n - was} short of ${goal.n}` : ""}.` }));
      return showChip(6000);
    }
    if (combo < 2) { chip.hidden = true; return; }
    const goal = aim(combo - 1, best);
    if (combo !== goal.n) return slip ? 0 : showRun(combo, best);
    const next = aim(combo, best), record = goal.record || combo > best && best >= 5;
    if (combo >= 20) petals();
    cheer(record && goal.record ? "record" : combo >= 50 ? "legend" : combo >= 20 ? "great" : combo >= 10 ? "good" : "start", combo,
      `${combo} in a row${record ? ", your best yet" : ""}. ${next.record ? `Next goal: beat your best with ${next.n}.` : `Next goal: ${next.n}.`}`, () => { if (progress.combo() >= 2) showRun(progress.combo(), best); });
  });
  progress.onFinish((right, total) => { if (total >= 5 && right === total) cheer("perfect", "", `${right} of ${total} right.`); });

  // ── Goals that move up ────────────────────────────────────
  const nextDay = n => MILESTONES.find(m => m > n) ?? (Math.floor(n / 100) + 1) * 100;
  const rung = (list, i) => list[i] ?? list.at(-1) + (i - list.length + 1) * (list.at(-1) - list.at(-2));
  const span = m => m < 60 ? `${Math.floor(m)} min` : m % 60 < 1 || m >= 600 ? count(Math.floor(m / 60), "hour") : `${Math.floor(m / 60)} h ${Math.floor(m % 60)} min`;
  const sum = i => Object.values(p.areas).reduce((n, a) => n + a[i], 0);
  const recent = () => [...p.recent].filter(x => x === "1").length;
  // name, how many so far, how to write a number, and the words for a goal that was reached
  const DAY = {
    minutes: ["Study time", d => progress.minutesOn(d), span, n => `${span(n)} of study today`],
    answers: ["Questions answered", d => d.answers || 0, String, n => `${n} questions today`],
    right: ["Right answers", d => d.right || 0, String, n => `${n} right answers today`],
  };
  const FIXED = new Set(["lessons", "stories"]);     // there is a last one, so these goals stop there
  const LONG = {
    minutes: ["Study time", () => progress.minutes(), span, n => `${span(n)} of study in all`],
    answers: ["Questions answered", () => sum(1), n => n.toLocaleString("en-US"), n => `${n.toLocaleString("en-US")} questions answered`],
    right: ["Right answers", () => sum(0), n => n.toLocaleString("en-US"), n => `${n.toLocaleString("en-US")} right answers`],
    learned: ["Cards learned", () => Object.values(p.cards).filter(c => c[2] >= progress.LEARNED_AFTER).length, n => n.toLocaleString("en-US"), n => `${n.toLocaleString("en-US")} cards learned`],
    stories: ["Stories read", () => Object.keys(p.stories || {}).length, String, n => count(n, "story", "stories") + " read"],
    lessons: ["Lessons finished", () => Object.values(p.lessons).filter(l => l.last).length, String, n => count(n, "lesson") + " finished"],
  };
  const dayAt = () => p.dayGoals?.day === progress.today() ? p.dayGoals.at : (p.dayGoals = { day: progress.today(), at: {} }).at;
  // Moves each goal up past everything you've reached, and says what that was.
  const climb = () => {
    const d = today(), at = dayAt(), long = p.longGoals ??= {}, got = [];
    const up = (box, id, list, passed, say, isDay) => {
      let i = box[id] || 0; const from = i;
      while ((typeof list[0] === "number" && id !== "accuracy" && !(FIXED.has(id) && i >= list.length) || i < list.length) && passed(id === "accuracy" ? list[i] : rung(list, i))) i++;
      if (i > from) { box[id] = i; const next = id === "accuracy" || FIXED.has(id) ? list[i] : rung(list, i); got.push({ isDay, say: say(id === "accuracy" ? list[i - 1] : rung(list, i - 1)), next, id }); }
    };
    for (const id in DAY) up(at, id, DAY_GOALS[id], n => DAY[id][1](d) >= n, DAY[id][3], true);
    up(at, "accuracy", DAY_GOALS.accuracy, ([percent, n]) => (d.answers || 0) >= n && (d.right || 0) / d.answers * 100 >= percent, ([percent, n]) => `${percent}% right over ${n} answers today`, true);
    for (const id in LONG) { const now = LONG[id][1](); up(long, id, LONG_GOALS[id], n => now >= n, LONG[id][3], false); }
    up(long, "accuracy", LONG_GOALS.accuracy, n => p.recent.length >= 100 && recent() >= n, n => `${n}% right over your last 100 answers`, false);
    return got;
  };
  const nextText = ({ id, isDay, next }) => next === undefined ? "" : id === "accuracy" ? isDay ? `Next goal: ${next[0]}% over ${next[1]} answers.` : `Next goal: ${next}%.` : `Next goal: ${(isDay ? DAY : LONG)[id][2](next)}.`;
  // What you had already done before goals existed counts as reached, without a pile of rewards.
  if (!p.longGoals) { climb(); progress.keep(); }
  p.streakDay ??= progress.counts(today()) ? progress.today() : "";
  const reachGoals = () => {
    const got = climb();
    if (!got.length) return;
    const long = got.filter(g => !g.isDay), first = long[0] || got[0], rest = got.length - 1;
    if (long.length) { capsule(); petals(); }
    me.celebrate(long.length ? "🏆" : "🎯", first.say, ...inWords(praise("goal")), `${rest ? `You reached ${rest === 1 ? "another goal" : `${rest} more goals`} too. ` : ""}${long.length ? "You earned a capsule. " : ""}${nextText(first)}`);
    progress.give(long.length * LONG_XP + (got.length - long.length) * DAY_XP);
  };

  // One line per goal: where you are, the next number, and how far it is.
  const goalRows = isDay => {
    const d = today(), at = isDay ? dayAt() : p.longGoals, set = isDay ? DAY : LONG, lists = isDay ? DAY_GOALS : LONG_GOALS;
    const rows = Object.entries(set).map(([id, [name, now, write]]) => {
      const i = at[id] || 0, have = now(d), goal = FIXED.has(id) && i >= lists[id].length ? null : rung(lists[id], i);
      return goal === null ? { name, value: write(have), now: 1, goal: 1, left: "All of them. Amazing." } : { id, name, value: `${id === "minutes" && goal < 60 ? Math.floor(have) : write(have)} of ${write(goal)}`, now: have, goal, left: `${write(id === "minutes" ? Math.ceil(goal - have) : goal - have)} to go` };
    });
    const i = at.accuracy || 0, next = lists.accuracy[i], total = isDay ? d.answers || 0 : p.recent.length, right = isDay ? d.right || 0 : recent(), percent = total ? Math.round(right / total * 100) : null, need = next && (isDay ? next[1] : 100), want = next && (isDay ? next[0] : next);
    const name = isDay ? "Accuracy" : "Accuracy, last 100 answers", value = percent === null ? "No answers yet" : `${percent}% right`;
    rows.push(!next ? { name, value, now: 1, goal: 1, left: "Every goal reached. Keep it up." }
      : total < need ? { id: "accuracy", name, value, now: total, goal: need, left: `${want}% counts after ${need - total} more answers`, slow: true }
      : { id: "accuracy", name, value, now: percent, goal: want, left: `Next goal: ${want}%` });
    if (!isDay) {
      const n = progress.streak(), to = nextDay(n), run = p.bestRun, far = progress.nextRun(run);
      rows.unshift({ name: "Day streak", value: `${n} of ${to}`, now: n, goal: to, left: `${count(to - n, "day")} to go` }, { name: "Best run of right answers", value: `${run} of ${far}`, now: run, goal: far, left: `${far - run} more in a row` });
    }
    return rows;
  };
  const isNear = r => !r.slow && r.now < r.goal && r.now / r.goal >= .8;
  const goalGrid = isDay => el("div", { className: "goals" + (isDay ? " today-goals" : "") }, ...goalRows(isDay).map(r => el("div", { className: "goal-row" + (isNear(r) ? " near" : "") },
    el("span", { textContent: r.name }), el("b", { textContent: r.value }), meter(r.now, r.goal), el("small", { textContent: isNear(r) ? `Almost! ${r.left}` : r.left }))));
  // The Goals part of the Profile page, with every cheer you've heard and what it means.
  const goals = () => {
    const heard = CHEERS.filter(c => p.cheers[c.ja]), missing = CHEERS.length - heard.length;
    return el("div", { className: "goals-page" }, el("p", { className: "hint", textContent: "Reach one and the next number becomes your goal. Each earns 15 XP and a capsule. Today's goals are on Daily." }), goalGrid(false),
      el("details", { className: "cheers" }, el("summary", { textContent: `Cheers you've heard: ${heard.length} of ${CHEERS.length}` }), el("p", { className: "hint", textContent: heard.length ? `The Japanese you see when you do well, and when people really say it.${missing ? " Longer runs bring new ones." : ""}` : "Get five right in a row to hear your first one." }),
        ...[inARow(10), inARow(3, true)].map((c, i) => el("div", {}, el("p", {}, ...counted(c), `, ${c.en}`), el("p", { className: "hint", textContent: i ? "日 counts days, and 連続 is one after another. The days have their own sounds up to ten: 2 is ふつか, 3 is みっか. That's why it isn't さんにち." : "問 counts questions, and 連続 is one after another. You hear this before a cheer, with the number you reached." }))),
        ...heard.map(c => el("div", {}, runner.line(c.ja, c.romaji, c.en), ...(c.note ? [el("p", { className: "hint", textContent: c.note })] : [])))));
  };

  // The nearest thing within reach, shown when a round ends.
  const almost = () => {
    if (busy()) return null;
    const d = today(), xp = d.xp || 0, rank = rankAt(p.xp), toRank = xpFor(rank + 1) - p.xp, near = quests().filter(q => q.now < q.goal).sort((a, b) => b.now / b.goal - a.now / a.goal)[0];
    const rest = xp >= p.goal && !p.broken, open = rest && p.capsules > 0;   // goal done: offer the capsule, not more work
    const run = progress.combo(), to = aim(run, p.run?.best || 0), close = goalRows(true).filter(isNear).sort((a, b) => b.now / b.goal - a.now / a.goal)[0];
    const text = open ? `You have ${count(p.capsules, "capsule")} to open.` : p.broken?.day === progress.today() ? `${Math.max(1, progress.REPAIR_XP - xp)} XP to get your ${p.broken.was}-day streak back.`
      : !rest && run >= 3 && to.n - run <= 5 ? `You're at ${run} in a row. ${to.n - run} more ${to.record ? "beats your best" : `makes ${to.n}`}.`
      : xp < p.goal && p.goal - xp <= 25 ? `Only ${p.goal - xp} XP to today's goal.`
      : toRank <= 25 ? `Only ${toRank} XP to level ${rank + 1}.`
      : close && !rest ? `Almost there: ${close.name.toLowerCase()}, ${close.value}.`
      : near && near.now ? `${near.text}: ${near.now} of ${near.goal}.`
      : xp >= p.goal ? `Goal done. Come back tomorrow for day ${progress.streak() + 1}.` : `${p.goal - xp} XP to today's goal.`;
    return el("div", { className: "almost" }, el("p", { textContent: text }), open ? button("Open it", () => go("daily"), "quiet") : button("One more minute", () => go("play", "sprint"), "quiet"));
  };

  // ── Capsules and stickers ─────────────────────────────────
  const stickers = questions.stickers, owned = () => stickers.filter(s => p.stickers[s.ja]).length;
  const draw = () => {
    const roll = Math.random() * 100, kind = roll < ODDS.special ? "special" : roll < ODDS.special + ODDS.rare ? "rare" : "common";
    const pool = stickers.filter(s => s.rarity === kind), fresh = pool.filter(s => !p.stickers[s.ja]), from = fresh.length && Math.random() < .75 ? fresh : pool;
    return from[Math.floor(Math.random() * from.length)] || stickers[0];
  };
  const ball = () => { const b = el("span", { className: "ball" }, el("span")); b.setAttribute("aria-hidden", "true"); return b; };
  const openCapsule = box => {
    if (!p.capsules) return;
    p.capsules--;
    const s = draw(), times = p.stickers[s.ja] = (p.stickers[s.ja] || 0) + 1;
    if (times === 1) progress.enroll([s.id]);
    progress.keep();
    const shaking = ball();
    shaking.classList.add("shake");
    box.replaceChildren(shaking, el("p", { textContent: "Opening…" }));
    setTimeout(() => {
      if (!box.isConnected) return;
      if (s.rarity !== "common") petals();
      if (times > 2) progress.give(3);
      const acts = el("div", { className: "acts" }, ...(p.capsules ? [button(`Open another (${p.capsules})`, () => openCapsule(box), "main")] : []), button("See your stickers", () => go("play", "album"), p.capsules ? "quiet" : ""));
      box.replaceChildren(el("div", { className: `sticker big ${s.rarity}` + (times > 1 ? " shiny" : "") }, el("span", { textContent: s.picture })),
        el("div", { className: "got" }, el("b", { lang: "ja" }, s.ja, speech.button(s.ja)), el("p", { textContent: `${s.romaji}, ${s.en}` }), ...(/[一-龯]/.test(s.ja) ? [explain.button(s.ja, s.romaji, s.en)] : []), el("p", { className: "hint", textContent: times === 1 ? `New ${s.rarity} sticker. Its word joins your reviews tomorrow.` : times === 2 ? "You had this one. Now it's shiny." : "Already shiny, so you get 3 XP." }), acts));
      acts.firstChild.focus({ preventScroll: true });
      if (aloud !== "off") speech.cheer([s.ja], aloud === "both" && times <= ENGLISH_UNTIL ? s.en : "");
    }, calm() ? 0 : 900);
  };
  const album = () => el("div", { className: "album" }, ...stickers.map(s => {
    const n = p.stickers[s.ja];
    return el("div", { className: `sticker ${s.rarity}` + (n ? n > 1 ? " shiny" : "" : " missing"), title: n ? `${s.en}, ${s.rarity}` : `Not found yet, ${s.rarity}` }, el("span", { textContent: n ? s.picture : "？" }), el("b", { lang: "ja" }, ...(n ? explain.ruby(s.ja) : [])), el("small", { textContent: n ? s.en : s.rarity }));
  }));

  // ── Reminders ─────────────────────────────────────────────
  // A web page can't ping you while it's closed, so reminders go through your calendar.
  const clock = minutes => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  const usual = () => { const t = [...p.times].sort((a, b) => a - b); return t.length ? Math.round(t[Math.floor(t.length / 2)] / 5) * 5 % 1440 : 19 * 60; };
  const DAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
  const calendarFile = time => {
    const hello = (LINES[style === "off" ? "gentle" : style] || []).filter(l => l.when === "hello"), stamp = progress.today().replaceAll("-", ""), hhmm = time.replace(":", ""), rows = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//LearningJap//Reminders//EN"];
    // Seven weekly events, so each day of the week has its own message.
    for (let i = 0; i < 7; i++) {
      const date = progress.plus(progress.today(), i).replaceAll("-", ""), day = DAYS[new Date(progress.plus(progress.today(), i) + "T12:00").getDay()], text = (style === "off" ? "Japanese: five cards" : `Keshi: ${hello[i % hello.length].text}`).replace(/([,;\\])/g, "\\$1");
      rows.push("BEGIN:VEVENT", `UID:learningjap-${day}@learningjap`, `DTSTAMP:${stamp}T000000Z`, `DTSTART:${date}T${hhmm}00`, "DURATION:PT10M", `RRULE:FREQ=WEEKLY;BYDAY=${day}`, `SUMMARY:${text}`, "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT0M", "DESCRIPTION:Time for Japanese", "END:VALARM", "END:VEVENT");
    }
    return [...rows, "END:VCALENDAR", ""].map(r => r.replace(/(.{70})(?=.)/g, "$1\r\n ")).join("\r\n");   // calendar files want short lines
  };
  let pinged = "";
  const ping = () => {   // only works while the app is open in a tab
    const time = load("ping", "");
    if (!time || !("Notification" in window) || Notification.permission !== "granted" || pinged === progress.today() || progress.counts(today()) || !document.hidden) return;
    const [h, m] = time.split(":").map(Number), now = new Date();
    if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
    pinged = progress.today();
    try { new Notification("Learning Japanese", { body: says().text || "Five cards keep your streak going." }); } catch { /* phones may refuse */ }
  };
  setInterval(() => { ping(); drawStatus(); }, 60e3);

  const settings = () => {
    const time = el("input", { type: "time", className: "type-in", value: load("remind-at", "") || clock(usual()), onchange: () => save("remind-at", time.value) }), note = el("p", { className: "hint" });
    note.setAttribute("role", "status");
    const file = button("Download calendar reminders", () => {
      const a = el("a", { href: URL.createObjectURL(new Blob([calendarFile(time.value || "19:00")], { type: "text/calendar" })), download: "japanese-reminders.ics" });
      document.body.append(a); a.click(); a.remove();
      note.textContent = "Open the file to add the reminders to Outlook, Apple Calendar or your phone.";
    });
    const google = el("a", { className: "as-button", target: "_blank", rel: "noopener", textContent: "Add to Google Calendar", href: "https://calendar.google.com/" });
    const link = () => { const day = progress.today().replaceAll("-", ""), at = (time.value || "19:00").replace(":", ""), end = clock(((Number(at.slice(0, 2)) * 60 + Number(at.slice(2)) + 10) % 1440)).replace(":", ""), next = end < at ? progress.plus(progress.today(), 1).replaceAll("-", "") : day;
      google.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Japanese: just five cards")}&dates=${day}T${at}00/${next}T${end}00&recur=${encodeURIComponent("RRULE:FREQ=DAILY")}`; };
    link();
    time.addEventListener("change", link);
    const here = button(load("ping", "") ? "Stop pinging from this tab" : "Also ping me from this tab", async () => {
      if (load("ping", "")) { save("ping", ""); here.textContent = "Also ping me from this tab"; note.textContent = ""; return; }
      const ok = "Notification" in window && await Promise.resolve(Notification.requestPermission()).catch(() => "denied");
      if (ok !== "granted") { note.textContent = "This browser didn't allow notifications here. The calendar reminder still works."; return; }
      save("ping", time.value || "19:00");
      here.textContent = "Stop pinging from this tab";
      note.textContent = "You'll get one ping a day at that time while the app is open in a tab and you haven't studied yet.";
    }, "quiet");
    const moods = el("div", { className: "levels", role: "group" }, ...[["cheeky", "Cheeky"], ["gentle", "Gentle"], ["off", "Off"]].map(([k, name]) => { const b = button(name, () => { style = k; save("keshi", k); drawStatus(); moods.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); }); b.setAttribute("aria-pressed", k === style); return b; }));
    moods.setAttribute("aria-label", "How Keshi talks to you");
    const goals = el("div", { className: "levels", role: "group" }, ...GOALS.map(([n, name]) => { const b = button(`${name}, ${n}`, () => { p.goal = n; if ((today().xp || 0) >= n) p.goalDay = progress.today(); progress.keep(); drawStatus(); goals.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); }); b.setAttribute("aria-pressed", n === p.goal); return b; }));
    goals.setAttribute("aria-label", "XP a day");
    const voices = el("div", { className: "levels", role: "group" }, ...[["both", "Japanese, then English"], ["ja", "Japanese only"], ["off", "Off"]].map(([k, name]) => { const b = button(name, () => { aloud = k; save("cheer-voice", k); voices.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); if (k === "off") return; const c = CHEERS.find(c => c.when === "great"); if (c) speech.cheer([c.ja], k === "both" ? c.en : ""); }); b.setAttribute("aria-pressed", k === aloud); return b; }));
    voices.setAttribute("aria-label", "Say cheers out loud");
    return el("details", { className: "habit-settings" }, el("summary", { textContent: "Goal, reminders, cheers and Keshi" }), el("div", {},
      el("div", {}, el("h3", { textContent: "XP a day" }), goals),
      el("div", {}, el("h3", { textContent: "Remind me at" }), el("p", { className: "hint", textContent: p.times.length ? `You usually start around ${clock(usual())}, so that's the suggestion.` : "Pick a time you're usually free." }), el("div", { className: "acts" }, time, file, google, here), note),
      el("div", {}, el("h3", { textContent: "Say cheers out loud" }), el("p", { className: "hint", textContent: `Tap one to hear it. The English stops once you've met a cheer ${ENGLISH_UNTIL} times. The Sound button turns cheers off too.` }), el("p", { className: "needs no-voice", textContent: NO_VOICE }), voices),
      el("div", {}, el("h3", { textContent: "How Keshi talks to you" }), moods)));
  };

  // ── The top of the Daily page ─────────────────────────────
  const NO_VOICE = "Your browser has no Japanese voice yet, so cheers stay silent. On Windows, open the app in Chrome or Edge while you're online, or add Japanese under Settings, Time and language, Speech.";
  let hubBox = null;
  const fillHub = () => {
    const d = today(), n = progress.streak(), xp = d.xp || 0, rank = rankAt(p.xp), title = titleOf(rank), [from, to] = [xpFor(rank), xpFor(rank + 1)], said = says();
    const words = el("p", { className: "bubble", textContent: said.text });
    words.setAttribute("aria-live", "polite");
    let pokes = 0;
    const pokeBox = el("button", { className: "poke", title: "Poke Keshi", onclick: () => { words.textContent = line("poke", 0, String(pokes++)); pokeBox.replaceChildren(keshi("sly")); } }, keshi(said.mood));
    pokeBox.setAttribute("aria-label", "Poke Keshi the eraser");

    const monday = progress.plus(progress.today(), -progress.weekday());
    const week = el("div", { className: "week", role: "img" }, ...["M", "T", "W", "T", "F", "S", "S"].map((name, i) => {
      const day = progress.plus(monday, i), v = p.days[day], cell = el("span", { className: (day === progress.today() ? "today " : "") + (progress.counts(v) ? "on" : v?.taped ? "taped" : ""), textContent: name });
      if (progress.counts(v)) cell.append(pen(CIRCLE));
      return cell;
    }));
    week.setAttribute("aria-label", `${Array.from({ length: 7 }, (_, i) => progress.counts(p.days[progress.plus(monday, i)])).filter(Boolean).length} days studied this week`);
    const safe = progress.counts(d), hoursLeft = 24 - new Date().getHours(), tape = `${count(p.tapes, "correction tape")} left. ${p.tapes ? "Each one covers a missed day by itself." : `You get one every ${progress.TAPE_EVERY} days of streak.`}`;
    const broken = p.broken?.day === progress.today(), toNext = nextDay(n) - n;
    const streakBox = el("div", { className: "hub-part" }, el("h3", { textContent: n ? `🔥 ${count(n, "day")} in a row` : "🔥 Start a streak today" }), week,
      ...(broken ? [el("p", { textContent: `You missed yesterday and your ${p.broken.was}-day streak broke. Earn ${progress.REPAIR_XP} XP today and it's back.` }), meter(xp, progress.REPAIR_XP)] : [el("p", { textContent: safe ? `Today is safe. ${toNext === 1 ? `Almost at ${nextDay(n)}: one more day.` : `${toNext} more days to ${nextDay(n)}.`}` : n ? `Not safe yet. Five answers will do it, and you have about ${count(hoursLeft, "hour")}.` : "Five answers count as a day." })]),
      ...(broken || !n ? [] : [meter(n, nextDay(n))]), el("p", { className: "hint", textContent: tape }));
    const goalBox = el("div", { className: "hub-part" }, el("h3", { textContent: "🎯 Today's goal" }), el("p", { className: "big-number" }, el("b", { textContent: xp }), ` of ${p.goal} XP`), meter(xp, p.goal),
      el("p", { textContent: `Level ${rank}, ` }, el("span", { lang: "ja", textContent: title[1] }), ` (${title[2]})`), meter(p.xp - from, to - from), el("p", { className: "hint", textContent: `${to - p.xp} XP to level ${rank + 1}` }));
    const list = quests(), questBox = el("div", { className: "hub-part" }, el("h3", { textContent: "📜 Today's quests" }), ...list.map(q => {
      const done = q.now >= q.goal, tick = el("span", { className: "tick" });
      if (done) tick.append(pen(CIRCLE));
      return el("div", { className: "quest" + (done ? " done" : "") }, tick, el("div", {}, el("span", { textContent: q.text }), meter(q.now, q.goal), el("small", { textContent: done ? `Done, +${QUEST_XP} XP` : `${q.now} of ${q.goal}` })));
    }));
    const capsuleBox = el("div", { className: "capsule" });
    capsuleBox.append(ball(), el("div", {}, el("b", { textContent: p.capsules ? `${count(p.capsules, "capsule")} to open` : "No capsules right now" }), el("p", { textContent: p.capsules ? "There's a sticker inside, and its word to learn." : "Reach your goal, finish all three quests, or go up a level." }),
      el("div", { className: "acts" }, ...(p.capsules ? [button("Open one", () => openCapsule(capsuleBox), "main")] : []), button(`Stickers: ${owned()} of ${stickers.length}`, () => go("play", "album"), "quiet"))));
    hubBox.replaceChildren(...(style === "off" ? [] : [el("div", { className: "hello" }, pokeBox, words)]), el("div", { className: "hub-grid" }, streakBox, goalBox, questBox),
      el("div", {}, el("div", { className: "goals-head" }, el("h3", { textContent: "Goals for today" }), button("All-time goals", () => go("profile"), "quiet")), goalGrid(true)), capsuleBox, settings());
  };
  const hub = () => { hubBox = el("div", { className: "hub" }); fillHub(); return hubBox; };

  drawStatus();
  queued ||= setTimeout(settle, 0);
  // ── Skill ranks, from rankings.js ─────────────────────────
  let emblem = () => "🏅";
  const promote = (up, xp) => {
    for (const _ of up) capsule();
    petals();
    const [skill, rank] = up.find(u => u[0] === "Overall") || up[0], others = up.filter(u => u[0] !== skill).map(u => `${u[0]} reached ${u[1].name}. `).join("");
    me.celebrate(emblem(rank.i), `${skill === "Overall" ? "Overall rank" : skill}: ${rank.name}`, ...inWords(praise("goal")), `${rank.short}. ${others}You earned ${up.length === 1 ? "a capsule" : `${up.length} capsules`}. See Rankings on Profile.`);
    progress.give(xp);
  };
  // Said once, when ranks first appear and you've already earned some.
  const welcome = rankings => {
    emblem = rankings.emblem;
    if (!rankings.first) return;
    const [skill, rank] = ["Grammar", "Vocabulary", "Kanji", "Reading", "Kana", "Writing"].map(s => [s, rankings.rankOf(s)]).sort((a, b) => b[1].i - a[1].i)[0];
    me.celebrate(emblem(rank.i), "Your skills have ranks now", `${skill} starts at ${rank.name}. See Rankings on Profile.`);
  };

  const cheered = when => { const words = inWords(praise(when)); progress.keep(); return words; };   // for achievements

  return { cheered, promote, welcome, hub, goals, almost, album, owned, petals, keshi, odds: ODDS, rank: () => rankAt(p.xp), style: () => style };
};
