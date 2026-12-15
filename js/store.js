// Persistence (localStorage + JSON backup) and date / spaced-repetition helpers.
window.Store = (function () {
  const KEY = 'sdeTracker.v1';

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toISO(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseISO(s) { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function today() { return toISO(new Date()); }
  function addDays(iso, n) { const d = parseISO(iso); d.setDate(d.getDate() + n); return toISO(d); }
  function diffDays(a, b) { return Math.round((parseISO(b) - parseISO(a)) / 86400000); }
  function weekStart(iso) { const d = parseISO(iso); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow); return toISO(d); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function defaultState() {
    return {
      version: 1,
      settings: { startDate: weekStart(today()), planWeeks: 32, weeklyGoal: 8, theme: 'dark', lastBackup: null },
      roadmap: {},      // week -> { tasks: {idx: bool}, notes }
      problems: {},     // id -> progress { status, attempts[], insight, mistake, streak, interval, nextReview, notes }
      customProblems: [],
      cards: {},        // id -> { ease, interval, due, reps }
      customCards: [],
      topics: {},       // id -> { status, confidence, notes, nextReview, interval, attempts[] }
      sessions: [], mocks: [], stories: [], jobs: [],
      checklist: {}, activity: {},
      timer: { running: false, startedAt: 0, accumulated: 0, category: 'DSA' }
    };
  }

  function load() {
    let s;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    const d = defaultState();
    if (!s || typeof s !== 'object') return d;
    Object.keys(d).forEach(function (k) { if (s[k] === undefined) s[k] = d[k]; });
    Object.keys(d.settings).forEach(function (k) { if (s.settings[k] === undefined) s.settings[k] = d.settings[k]; });
    return s;
  }

  function save(state) { localStorage.setItem(KEY, JSON.stringify(state)); }

  function exportJSON(state) {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sde-tracker-backup-' + today() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  // Problem review ladder: saw solution → 1d, needed hints → 3d, solved alone → 3/7/16/35/70d.
  function scheduleProblem(p, outcome) {
    const ladder = [3, 7, 16, 35, 70];
    let next;
    if (outcome === 'solution') { p.streak = 0; next = 1; }
    else if (outcome === 'hints') { p.streak = 0; next = 3; }
    else {
      p.streak = (p.streak || 0) + 1;
      next = ladder[Math.min(p.streak - 1 + (outcome === 'easy' ? 1 : 0), ladder.length - 1)];
    }
    p.interval = next;
    p.nextReview = addDays(today(), next);
    p.status = p.streak >= 3 ? 'mastered' : (outcome === 'solo' || outcome === 'easy') ? 'solved' : 'attempted';
  }

  // Simplified SM-2 for flashcards. grade: 0 again, 1 hard, 2 good, 3 easy.
  function scheduleCard(c, grade) {
    c.ease = c.ease || 2.5; c.interval = c.interval || 0; c.reps = (c.reps || 0) + 1;
    if (grade === 0) { c.interval = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = today(); }
    else {
      if (grade === 1) { c.interval = Math.max(1, Math.round(c.interval * 1.2)); c.ease = Math.max(1.3, c.ease - 0.15); }
      else if (grade === 2) { c.interval = c.interval === 0 ? 1 : c.interval === 1 ? 3 : Math.round(c.interval * c.ease); }
      else { c.interval = c.interval === 0 ? 4 : Math.round(c.interval * c.ease * 1.3); c.ease += 0.15; }
      c.due = addDays(today(), c.interval);
    }
  }

  // Topic revision: solid → interval doubles (min 7d); needs work → 2d.
  function scheduleTopic(t, solid) {
    if (solid) { t.interval = Math.max(7, (t.interval || 3) * 2); }
    else { t.interval = 2; t.status = 'revise'; }
    t.nextReview = addDays(today(), t.interval);
  }

  return {
    load: load, save: save, exportJSON: exportJSON, defaultState: defaultState,
    today: today, addDays: addDays, diffDays: diffDays, weekStart: weekStart, parseISO: parseISO, toISO: toISO, uid: uid,
    scheduleProblem: scheduleProblem, scheduleCard: scheduleCard, scheduleTopic: scheduleTopic
  };
})();
