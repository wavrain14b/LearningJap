// Everything the app remembers about your learning: answers, XP, streak and the review schedule.
// It is saved in this browser only.

window.makeProgress = ({ load, save }) => {
  // ── Numbers you can change ────────────────────────────────
  const REVIEW_DAYS = [1, 3, 7, 14, 30, 60];   // everything you answer comes back after these many days
  const LATER_DAYS = 120;                      // and then this often, so old material never disappears
  const EASY = 1.4, HARD = 0.6;                // waits get longer for cards you never miss, shorter for ones you often miss
  const REVIEWS_A_DAY = 40;                    // most cards that come back in one day, not counting ones you missed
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

  // ── Answers ───────────────────────────────────────────────
  const listeners = [], gains = [];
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
    const count = ok => {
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
    day().answers++;
    count(right);
    keep();
    changed();
    return () => {
      const [a, c, r, l, recall] = JSON.parse(before);
      const put = (box, k, v) => { v ? box[k] = v : delete box[k]; };
      put(p.areas, area, a); put(p.cards, id, c); put(p.review, id, r); if (lesson) put(p.lessons, lesson, l);
      p.recall = recall;
      count(true); keep(); changed();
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

  // XP for a finished quiz. Accuracy counts twice: half right earns a quarter, so guessing barely pays.
  const finish = (right, total) => {
    const newRight = p.pending, accuracy = total ? right / total : 0, bonus = accuracy === 1 && newRight >= 5 ? XP_PERFECT : 0;
    const xp = Math.round(newRight * XP_PER_ANSWER * accuracy * accuracy) + bonus;
    p.pending = 0;
    keep();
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
  const streak = () => {
    let at = today(), n = 0;
    if (!counts(p.days[at])) at = plus(at, -1);   // today isn't over yet
    while (counts(p.days[at])) { n++; at = plus(at, -1); }
    return n;
  };
  const bestStreak = () => {
    let best = 0, run = 0, last = "";
    for (const d of Object.keys(p.days).filter(d => counts(p.days[d])).sort()) { run = last && plus(last, 1) === d ? run + 1 : 1; best = Math.max(best, run); last = d; }
    return best;
  };

  return {
    p, keep, today, plus, until, start, answer, finish, give, passLesson, touchLesson, lessonDueIn, streak, bestStreak, counts,
    REVIEW_DAYS, LEARNED_AFTER,
    learned: id => (p.cards[id]?.[2] || 0) >= LEARNED_AFTER,
    accuracy: ([right, total] = [0, 0]) => total ? Math.round(right / total * 100) : null,
    due, enroll, retention, RECALL_GAPS,
    addMinutes: n => { day().minutes = (day().minutes || 0) + n; keep(); changed(); },
    markToday: name => { (day().sessions ??= {})[name] = 1; keep(); },
    seenToday: () => Object.keys(p.cards).filter(id => p.cards[id][3] === today()),
    onChange: f => listeners.push(f), onGain: f => gains.push(f),
  };
};
