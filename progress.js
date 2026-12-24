// Everything the app remembers about your learning: answers, XP, streak and the review schedule.
// It is saved in this browser only.

window.makeProgress = ({ load, save }) => {
  // ── Numbers you can change ────────────────────────────────
  const REVIEW_DAYS = [1, 3, 7, 14, 30, 60];   // everything you answer comes back after these many days
  const LATER_DAYS = 120;                      // and then this often, so old material never disappears
  const EASY = 1.4, HARD = 0.6;                // waits get longer for cards you never miss, shorter for ones you often miss
  const REVIEWS_A_DAY = 40;                    // most cards that come back in one day, not counting ones you missed
  const COMBO_XP = { 5: 2, 10: 5, 15: 5, 20: 10, 30: 10, 40: 10, 50: 20, 75: 30, 100: 50 };   // goals for right answers in a row and their bonus, each once a day
  const COMBO_LATER = 50;                      // after the last one, there's a goal every this many answers, worth as much as the last
  const IDLE_AFTER = 90;                       // seconds without a tap or key before study time stops counting
  const TAPES = 2;                             // most correction tapes you can hold; each covers one missed day
  const TAPE_EVERY = 7;                        // you get one for every this many days of streak
  const REPAIR_XP = 40;                        // XP in one day that repairs a streak you broke the day before
  const RECALL_GAPS = [1, 7, 14, 30];          // the profile shows how much you remember after these many days
  const LESSON_DAYS = [7, 14, 30, 60];         // a finished lesson is due for a refresh after these
  const XP_PER_ANSWER = 2;                     // for each new right answer, before accuracy is counted
  const XP_PERFECT = 10;                       // extra for a perfect quiz of five or more new answers
  const XP_LESSON = 40, XP_LESSON_PERFECT = 60;
  const DAY_COUNTS_FROM = 5;                   // answers needed for a day to count toward your streak
  const LEARNED_AFTER = 3;                     // right answers in a row before something counts as learned

  // ── Dates, always in your own time zone ───────────────────
  const stamp = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => stamp(new Date());
  const plus = (day, n) => { const [y, m, d] = day.split("-").map(Number); return stamp(new Date(y, m - 1, d + n)); };
  const until = day => { const at = t => { const [y, m, d] = t.split("-").map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((at(day) - at(today())) / 864e5); };

  const fresh = () => ({
    since: today(), name: "", xp: 0,
    pending: 0,    // new right answers in the quiz you are on
    days: {},      // date → { answers, xp, daily }
    areas: {},     // Grammar, Kanji… → [right, total]
    cards: {},     // question → [right, total, right in a row, day of the last answer, 1 or 0: remembered after a day or more]
    recall: {},    // days since you last saw it (1, 7, 14, 30) → [right, total]
    review: {},    // question → { step, due }
    lessons: {},   // lesson number → { right, total, last, step }
    lessonXp: {},  // lesson number → XP already given
    paid: { day: "", ids: {} },   // questions that already earned XP today
    levels: {},    // JLPT level → best assessment score
    daily: { day: "", picks: {}, done: {} }, seen: {},
    badges: {},    // achievement → date earned
    version: 0,
    tapes: 1, tapeAt: 0,   // correction tapes, and the streak that last earned one
    broken: null,  // { day, gap, was }: a streak that can still be repaired today
    lately: {},    // Grammar, Kanji… → your last 50 answers there
    ranks: null,   // Grammar, Kanji… → the highest rank you've reached, from rankings.js
    recent: "",    // your last 100 answers, 1 for right and 0 for a miss
    run: null, bestRun: 0,   // right answers in a row: today's { day, n, best } and the longest ever
    times: [],     // when you started on recent days, in minutes after midnight
  });
  const saved = load("progress", null);
  const p = { ...fresh(), ...(saved && typeof saved === "object" ? saved : {}) };
  const keep = () => save("progress", p);
  const day = () => p.days[today()] ??= { answers: 0, xp: 0, daily: 0 };

  // Bring over what earlier versions saved.
  if (!saved) {
    for (const id of load("lessons-done", [])) p.lessons[id] = { right: 0, total: 0, last: today(), step: 0 };
    for (const [id, best] of Object.entries(load("lessons-best", {}))) if (best >= 80) { p.lessonXp[id] = best === 100 ? XP_LESSON_PERFECT : XP_LESSON; p.xp += p.lessonXp[id]; }
    for (const id of Object.keys(load("misses", {})).slice(0, 40)) p.review[id] = { step: 0, due: today() };
    keep();
  }

  // Version 2 brings back everything you've learned, not only misses. Spread the old cards over two weeks.
  if (p.version < 2) {
    p.version = 2;
    Object.keys(p.cards).filter(id => p.cards[id][2] > 0 && !p.review[id]).forEach((id, i) => { p.review[id] = { step: 2, due: plus(today(), 1 + i % 14) }; });
    keep();
  }

  // Your longest run so far, from before it was kept on its own.
  p.bestRun ||= Math.max(0, ...Object.values(p.days).map(d => d.combo || 0));

  // ── Answers ───────────────────────────────────────────────
  const listeners = [], gains = [], heard = [], ends = [];
  let combo = p.run?.day === today() ? p.run.n : 0;   // right answers in a row, kept when the page reloads
  let bestBefore = p.run?.day === today() ? p.run.best : p.bestRun;   // the record this run has to beat
  const RUNS = Object.keys(COMBO_XP).map(Number).sort((a, b) => a - b);
  const nextRun = n => RUNS.find(t => t > n) ?? (Math.floor(n / COMBO_LATER) + 1) * COMBO_LATER;
  const changed = () => listeners.forEach(f => f());

  // Call when a quiz begins, so XP from an abandoned one doesn't carry over.
  const start = () => { p.pending = 0; };

  // How long a card waits next, given how it has gone so far.
  const wait = (step, [right, total]) => {
    const days = REVIEW_DAYS[step] ?? LATER_DAYS;
    return Math.max(1, Math.round(days * (total >= 3 && right === total ? EASY : total >= 4 && right / total < .6 ? HARD : 1)));
  };

  // Records one answer and returns a function that turns a miss into a right answer.
  // `once` is for questions that make no sense on their own later, such as ones about a text.
  const answer = ({ id, area, right, lesson, once }) => {
    const before = JSON.stringify([p.areas[area], p.cards[id], p.review[id], lesson && p.lessons[lesson], p.recall]);
    const comboBefore = combo, recordBefore = bestBefore, recentBefore = p.recent, latelyBefore = p.lately[area];
    const count = ok => {
      if (ok && !combo) bestBefore = p.bestRun;
      combo = ok ? combo + 1 : 0;
      p.bestRun = Math.max(p.bestRun, combo);
      p.run = { day: today(), n: combo, best: bestBefore };
      p.recent = (p.recent + (ok ? 1 : 0)).slice(-100);
      p.lately[area] = ((p.lately[area] || "") + (ok ? 1 : 0)).slice(-50);
      const d = day();
      if (ok) d.right = (d.right || 0) + 1;
      d.combo = Math.max(d.combo || 0, combo);
      const a = p.areas[area] ??= [0, 0]; a[1]++; if (ok) a[0]++;
      if (lesson) { const l = p.lessons[lesson] ??= { right: 0, total: 0, last: "", step: 0 }; l.total++; if (ok) l.right++; }
      if (!once) {
        const c = p.cards[id] ??= [0, 0, 0, ""], gap = c[3] ? -until(c[3]) : 0;
        if (gap >= 1) {
          const r = p.recall[RECALL_GAPS.filter(g => g <= gap).at(-1)] ??= [0, 0];
          r[1]++; if (ok) r[0]++;
          c[4] = ok ? 1 : 0;
        }
        c[1]++; if (ok) { c[0]++; c[2]++; } else c[2] = 0;
        c[3] = today();
        const due = p.review[id];
        if (!ok) p.review[id] = { step: 0, due: today() };
        else if (!due) p.review[id] = { step: 1, due: plus(today(), wait(0, c)) };
        else if (due.due <= today()) {
          if (due.step) day().reviews = (day().reviews || 0) + 1;
          p.review[id] = { step: Math.min(due.step + 1, REVIEW_DAYS.length), due: plus(today(), wait(due.step, c)) };
        }
      }
      if (ok) {
        if (p.paid.day !== today()) p.paid = { day: today(), ids: {} };
        if (!p.paid.ids[id]) { p.paid.ids[id] = 1; p.pending++; }
      }
    };
    const d = day();
    if (!d.answers++) p.times = [...p.times, new Date().getHours() * 60 + new Date().getMinutes()].slice(-14);
    (d.kinds ??= {})[area] = (d.kinds[area] || 0) + 1;
    count(right);
    keep();
    changed();
    heard.forEach(f => f({ right, combo, area, was: comboBefore, best: bestBefore }));
    if (right) payCombo();
    return () => {
      const [a, c, r, l, recall] = JSON.parse(before);
      const put = (box, k, v) => { v ? box[k] = v : delete box[k]; };
      put(p.areas, area, a); put(p.cards, id, c); put(p.review, id, r); if (lesson) put(p.lessons, lesson, l);
      p.recall = recall;
      combo = comboBefore; bestBefore = recordBefore; p.recent = recentBefore; p.lately[area] = latelyBefore || "";
      count(true); keep(); changed();
      heard.forEach(f => f({ right: true, combo, area, was: comboBefore, best: bestBefore }));
      payCombo();
    };
  };

  // Puts new material on the review schedule, about ten cards a day starting tomorrow.
  const enroll = ids => {
    ids.filter(id => !p.review[id]).forEach((id, i) => { p.review[id] = { step: 1, due: plus(today(), 1 + Math.floor(i / 10)) }; });
    keep(); changed();
  };

  // What's due today: misses first, then the most overdue, up to the daily limit.
  const due = () => {
    const now = Object.keys(p.review).filter(id => p.review[id].due <= today()).sort((a, b) => p.review[a].due.localeCompare(p.review[b].due) || p.review[a].step - p.review[b].step);
    return [...now.filter(id => !p.review[id].step), ...now.filter(id => p.review[id].step).slice(0, Math.max(0, REVIEWS_A_DAY - (p.days[today()]?.reviews || 0)))];
  };

  // Of the cards that came back after a day or more, how many you still knew the last time.
  const retention = () => {
    const back = Object.values(p.cards).filter(c => c[4] === 0 || c[4] === 1);
    return [back.filter(c => c[4]).length, back.length];
  };

  const give = amount => {
    if (amount <= 0) return 0;
    p.xp += amount; day().xp += amount;
    keep(); changed();
    gains.forEach(f => f(amount));
    return amount;
  };

  const payCombo = () => {
    const worth = COMBO_XP[combo] ?? (combo > RUNS.at(-1) && combo % COMBO_LATER === 0 ? COMBO_XP[RUNS.at(-1)] : 0), paid = day().comboPaid ??= {};
    if (worth && !paid[combo]) { paid[combo] = 1; give(worth); }
  };

  // XP for a finished quiz. Accuracy counts twice: half right earns a quarter, so guessing barely pays.
  const finish = (right, total) => {
    const newRight = p.pending, accuracy = total ? right / total : 0, bonus = accuracy === 1 && newRight >= 5 ? XP_PERFECT : 0;
    const xp = Math.round(newRight * XP_PER_ANSWER * accuracy * accuracy) + bonus;
    p.pending = 0;
    if (total >= 5 && right === total) day().perfect = (day().perfect || 0) + 1;
    keep();
    changed();
    ends.forEach(f => f(right, total));
    return give(xp);
  };

  // XP for passing a lesson's test: once per lesson, with the rest paid if you later get 100%.
  const passLesson = (id, percent) => {
    const worth = percent === 100 ? XP_LESSON_PERFECT : percent >= 80 ? XP_LESSON : 0, had = p.lessonXp[id] || 0;
    if (worth <= had) return 0;
    p.lessonXp[id] = worth;
    return give(worth - had);
  };

  // ── Lessons to refresh ────────────────────────────────────
  // Call when a lesson is finished. `reviewed` means it was tested again; `undo` means it was un-crossed.
  const touchLesson = (id, reviewed, undo) => {
    const l = p.lessons[id] ??= { right: 0, total: 0, last: "", step: 0 };
    if (reviewed && l.last && until(plus(l.last, LESSON_DAYS[l.step])) <= 0) l.step = Math.min(l.step + 1, LESSON_DAYS.length - 1);
    l.last = undo ? "" : today();
    keep(); changed();
  };
  const lessonDueIn = id => { const l = p.lessons[id]; return l?.last ? until(plus(l.last, LESSON_DAYS[l.step || 0])) : 0; };

  // ── Streak ────────────────────────────────────────────────
  const counts = d => !!d && (d.answers >= DAY_COUNTS_FROM || d.daily > 0);
  // A taped day holds the streak together without adding to it.
  const holds = d => counts(d) || !!d?.taped;
  const streakTo = at => {
    let n = 0;
    while (holds(p.days[at])) { if (counts(p.days[at])) n++; at = plus(at, -1); }
    return n;
  };
  const streak = () => streakTo(holds(p.days[today()]) ? today() : plus(today(), -1));   // today isn't over yet
  const bestStreak = () => {
    let best = 0, run = 0, last = "";
    for (const d of Object.keys(p.days).filter(d => holds(p.days[d])).sort()) { run = (last && plus(last, 1) === d ? run : 0) + (counts(p.days[d]) ? 1 : 0); best = Math.max(best, run); last = d; }
    return best;
  };
  // Days since you last studied: 0 today, 1 yesterday, and so on. Null if you never have.
  const away = () => { const last = Object.keys(p.days).filter(d => counts(p.days[d])).sort().at(-1); return last ? -until(last) : null; };

  // Runs when the app opens. Covers missed days with tape, or offers a repair if you have none left.
  const mend = () => {
    const last = Object.keys(p.days).filter(d => holds(p.days[d])).sort().at(-1), gap = last ? -until(last) - 1 : 0;
    if (p.broken && p.broken.day !== today()) p.broken = null;
    if (gap < 1 || p.broken) return null;
    const was = streakTo(last);
    if (was < 2) return null;
    if (gap <= p.tapes) {
      for (let i = 1; i <= gap; i++) (p.days[plus(last, i)] ??= { answers: 0, xp: 0, daily: 0 }).taped = 1;
      p.tapes -= gap;
      keep(); changed();
      return { taped: gap, was };
    }
    if (gap === 1) { p.broken = { day: today(), gap: plus(last, 1), was }; keep(); return { broken: true, was }; }
    return { lost: true, was };
  };
  // Runs after every change. Repairs a broken streak once you've earned enough, and hands out tape.
  const tend = () => {
    if (p.broken?.day === today() && day().xp >= REPAIR_XP) {
      (p.days[p.broken.gap] ??= { answers: 0, xp: 0, daily: 0 }).taped = 1;
      p.broken = null;
      keep();
      return "repaired";
    }
    const n = streak();
    if (n < p.tapeAt) p.tapeAt = 0;
    if (counts(p.days[today()]) && n && n % TAPE_EVERY === 0 && p.tapeAt !== n) {
      p.tapeAt = n;
      const got = p.tapes < TAPES;
      if (got) p.tapes++;
      keep();
      return got ? "tape" : "";
    }
    return "";
  };

  // XP from Monday of the week `back` weeks ago, up to `days` days in.
  const weekXp = (back = 0, days = 7) => {
    const weekday = (new Date(today() + "T12:00").getDay() + 6) % 7, monday = plus(today(), -weekday - back * 7);
    return Array.from({ length: days }, (_, i) => p.days[plus(monday, i)]?.xp || 0).reduce((a, b) => a + b, 0);
  };
  const weekday = () => (new Date(today() + "T12:00").getDay() + 6) % 7;

  // ── Study time ────────────────────────────────────────────
  // Counts the time between taps and keys while the app is open. A long pause isn't counted.
  let lastTouch = 0, savedAt = 0, unsaved = false;
  const touch = () => {
    const now = Date.now(), gap = (now - lastTouch) / 1000;
    if (lastTouch && gap < IDLE_AFTER) {
      if (gap < 1) return;
      const d = day(), before = Math.floor((d.seconds || 0) / 60);
      d.seconds = (d.seconds || 0) + gap;
      unsaved = true;
      if (Math.floor(d.seconds / 60) !== before) { keep(); changed(); savedAt = now; unsaved = false; }
      else if (now - savedAt > 15e3) { keep(); savedAt = now; unsaved = false; }
    }
    lastTouch = now;
  };
  for (const what of ["pointerdown", "keydown", "wheel", "touchmove"]) addEventListener(what, touch, { passive: true, capture: true });
  addEventListener("pagehide", () => { if (unsaved) keep(); });   // only if something is waiting, so an old tab can't overwrite a newer one
  // Study sessions time themselves, so a day counts whichever is longer.
  const minutesOn = d => Math.max(d?.minutes || 0, (d?.seconds || 0) / 60);
  const minutes = () => Object.values(p.days).reduce((n, d) => n + minutesOn(d), 0);

  return {
    minutes, minutesOn, nextRun, RUNS, onFinish: f => ends.push(f),
    p, keep, today, plus, until, start, answer, finish, give, passLesson, touchLesson, lessonDueIn, streak, bestStreak, counts,
    REVIEW_DAYS, LEARNED_AFTER,
    learned: id => (p.cards[id]?.[2] || 0) >= LEARNED_AFTER,
    accuracy: ([right, total] = [0, 0]) => total ? Math.round(right / total * 100) : null,
    due, enroll, retention, RECALL_GAPS,
    addMinutes: n => { day().minutes = (day().minutes || 0) + n; keep(); changed(); },
    mend, tend, away, weekXp, weekday, holds, day, TAPES, TAPE_EVERY, REPAIR_XP,
    combo: () => combo, onAnswer: f => heard.push(f),
    note: (what, n = 1) => { day()[what] = (day()[what] || 0) + n; keep(); changed(); },     // counts something for today's quests
    noteBest: (what, n) => { day()[what] = Math.max(day()[what] || 0, n); keep(); changed(); },
    markToday: name => { (day().sessions ??= {})[name] = 1; keep(); },
    seenToday: () => Object.keys(p.cards).filter(id => p.cards[id][3] === today()),
    onChange: f => listeners.push(f), onGain: f => gains.push(f),
  };
};
