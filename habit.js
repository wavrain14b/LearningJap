// What keeps you coming back: Keshi the eraser, the daily goal, ranks, quests, capsules,
// streak protection and reminders. Shown at the top of the Daily page and in the header.

window.makeHabit = ({ $, el, load, save, pen, CIRCLE, progress, questions, speech, explain, me, go, busy }) => {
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
  const RANKS = [[1, "新入生", "New student"], [3, "生徒", "Student"], [5, "常連", "Regular"], [8, "先輩", "Senpai"], [12, "職人", "Craftsperson"], [16, "達人", "Expert"], [20, "師匠", "Master"], [30, "伝説", "Legend"]];
  const xpFor = rank => 25 * rank * (rank - 1);      // rank 2 at 50 XP, 3 at 150, 4 at 300, 5 at 500…
  const rankAt = xp => Math.floor((1 + Math.sqrt(1 + 4 * xp / 25)) / 2);
  const titleOf = rank => RANKS.filter(r => r[0] <= rank).at(-1);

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
      el("span", { className: "stat", textContent: `Rank ${rank}` }));
    status.setAttribute("aria-label", `${said.text} Streak: ${count(n, "day")}. Today: ${xp} of ${p.goal} XP. Rank ${rank}. Open Daily.`);
  };
  status.onclick = () => go("daily");

  // ── Quests ────────────────────────────────────────────────
  // Three each day: one quick, one that takes work, one that's different.
  const QUESTS = [
    [["combo5", "Get 5 right in a row", 5, d => d.combo], ["right15", "Get 15 answers right", 15, d => d.right], ["daily1", "Finish one daily", 1, d => d.daily], ["feed10", "Go through 10 cards in Scroll", 10, d => d.feed]],
    [["combo12", "Get 12 right in a row", 12, d => d.combo], ["right40", "Get 40 answers right", 40, d => d.right], ["daily5", "Finish all five dailies", 5, d => d.daily], ["perfect", "Finish a quiz of five or more with no misses", 1, d => d.perfect], ["review10", "Bring back 10 cards that are due", 10, d => d.reviews, () => progress.due().filter(id => p.review[id].step).length >= 10]],
    [["sprint12", "Score 12 in a Sprint", 12, d => d.sprint], ["match", "Clear a round of Match", 1, d => d.match], ["draw5", "Draw 5 characters", 5, d => d.kinds?.Writing], ["text", "Read a short text and answer its questions", 1, d => d.texts], ["write", "Write a sentence of your own", 1, d => d.written], ["kanji10", "Answer 10 kanji questions", 10, d => d.kinds?.Kanji]],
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
      me.celebrate("📜", all ? "All three quests done" : "Quest done", all ? "You earned a capsule. Open it on Daily." : q.text);
      progress.give(QUEST_XP);
    }
    if (p.comeback?.day === day && !p.comeback.paid && (d.right || 0) >= 10) { p.comeback.paid = 1; me.celebrate("👋", "Welcome back", `${COMEBACK_XP} XP for returning.`); progress.give(COMEBACK_XP); }
    if ((d.xp || 0) >= p.goal && p.goalDay !== day) { p.goalDay = day; capsule(); petals(); me.celebrate("🎯", "Daily goal reached", "You earned a capsule. Open it on Daily."); }
    const n = progress.streak();
    if (progress.counts(d) && MILESTONES.includes(n) && p.milestone !== n) { p.milestone = n; capsule(); petals(); me.celebrate("🔥", `${n} days in a row`, "You earned a capsule."); }
    if (n < (p.milestone || 0)) p.milestone = 0;
    const rank = rankAt(p.xp);
    if (rank > p.rank) { p.rank = rank; capsule(); petals(); me.celebrate("⭐", `Rank ${rank}: ${titleOf(rank)[1]}`, `${titleOf(rank)[2]}. You earned a capsule.`); }
    progress.keep();
    drawStatus();
    if (hubBox?.isConnected && !hubBox.contains(document.activeElement)) fillHub();
  };
  progress.onChange(() => { queued ||= setTimeout(settle, 0); });

  // The running count of right answers in a row.
  const chip = document.body.appendChild(el("div", { id: "combo", hidden: true }));
  chip.setAttribute("aria-hidden", "true");
  let fade = 0;
  progress.onAnswer(({ right, combo }) => {
    clearTimeout(fade);
    if (!right || combo < 3) { chip.hidden = true; return; }
    chip.replaceChildren(el("b", { textContent: combo }), el("span", { textContent: "in a row" }));
    chip.hidden = false;
    chip.className = combo % 5 ? "" : "big";
    chip.style.animation = "none"; void chip.offsetWidth; chip.style.animation = "";
    fade = setTimeout(() => { chip.hidden = true; }, 5000);
  });

  // The nearest thing within reach, shown when a round ends.
  const almost = () => {
    if (busy()) return null;
    const d = today(), xp = d.xp || 0, rank = rankAt(p.xp), toRank = xpFor(rank + 1) - p.xp, near = quests().filter(q => q.now < q.goal).sort((a, b) => b.now / b.goal - a.now / a.goal)[0];
    const rest = xp >= p.goal && !p.broken, open = rest && p.capsules > 0;   // goal done: offer the capsule, not more work
    const text = open ? `You have ${count(p.capsules, "capsule")} to open.` : p.broken?.day === progress.today() ? `${Math.max(1, progress.REPAIR_XP - xp)} XP to get your ${p.broken.was}-day streak back.`
      : xp < p.goal && p.goal - xp <= 25 ? `Only ${p.goal - xp} XP to today's goal.`
      : toRank <= 25 ? `Only ${toRank} XP to rank ${rank + 1}.`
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
    return el("details", { className: "habit-settings" }, el("summary", { textContent: "Goal, reminders and Keshi" }), el("div", {},
      el("div", {}, el("h3", { textContent: "XP a day" }), goals),
      el("div", {}, el("h3", { textContent: "Remind me at" }), el("p", { className: "hint", textContent: p.times.length ? `You usually start around ${clock(usual())}, so that's the suggestion.` : "Pick a time you're usually free." }), el("div", { className: "acts" }, time, file, google, here), note),
      el("div", {}, el("h3", { textContent: "How Keshi talks to you" }), moods)));
  };

  // ── The top of the Daily page ─────────────────────────────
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
    const broken = p.broken?.day === progress.today();
    const streakBox = el("div", { className: "hub-part" }, el("h3", { textContent: n ? `🔥 ${count(n, "day")} in a row` : "🔥 Start a streak today" }), week,
      ...(broken ? [el("p", { textContent: `You missed yesterday and your ${p.broken.was}-day streak broke. Earn ${progress.REPAIR_XP} XP today and it's back.` }), meter(xp, progress.REPAIR_XP)] : [el("p", { textContent: safe ? "Today is safe." : n ? `Not safe yet. Five answers will do it, and you have about ${count(hoursLeft, "hour")}.` : "Five answers count as a day." })]),
      el("p", { className: "hint", textContent: tape }));
    const goalBox = el("div", { className: "hub-part" }, el("h3", { textContent: "🎯 Today's goal" }), el("p", { className: "big-number" }, el("b", { textContent: xp }), ` of ${p.goal} XP`), meter(xp, p.goal),
      el("p", { textContent: `Rank ${rank}, ` }, el("span", { lang: "ja", textContent: title[1] }), ` (${title[2]})`), meter(p.xp - from, to - from), el("p", { className: "hint", textContent: `${to - p.xp} XP to rank ${rank + 1}` }));
    const list = quests(), questBox = el("div", { className: "hub-part" }, el("h3", { textContent: "📜 Today's quests" }), ...list.map(q => {
      const done = q.now >= q.goal, tick = el("span", { className: "tick" });
      if (done) tick.append(pen(CIRCLE));
      return el("div", { className: "quest" + (done ? " done" : "") }, tick, el("div", {}, el("span", { textContent: q.text }), meter(q.now, q.goal), el("small", { textContent: done ? `Done, +${QUEST_XP} XP` : `${q.now} of ${q.goal}` })));
    }));
    const capsuleBox = el("div", { className: "capsule" });
    capsuleBox.append(ball(), el("div", {}, el("b", { textContent: p.capsules ? `${count(p.capsules, "capsule")} to open` : "No capsules right now" }), el("p", { textContent: p.capsules ? "There's a sticker inside, and its word to learn." : "Reach your goal, finish all three quests, or go up a rank." }),
      el("div", { className: "acts" }, ...(p.capsules ? [button("Open one", () => openCapsule(capsuleBox), "main")] : []), button(`Stickers: ${owned()} of ${stickers.length}`, () => go("play", "album"), "quiet"))));
    hubBox.replaceChildren(...(style === "off" ? [] : [el("div", { className: "hello" }, pokeBox, words)]), el("div", { className: "hub-grid" }, streakBox, goalBox, questBox), capsuleBox, settings());
  };
  const hub = () => { hubBox = el("div", { className: "hub" }); fillHub(); return hubBox; };

  drawStatus();
  queued ||= setTimeout(settle, 0);
  return { hub, almost, album, owned, petals, keshi, odds: ODDS, rank: () => rankAt(p.xp), style: () => style };
};
