(function () {
  'use strict';
  const St = window.Store;
  const SEED = window.SEED;
  const NEW_CARDS_PER_DAY = 10;
  let state = St.defaultState();
  const ui = { dsa: { pattern: '', status: '', q: '', due: false, blind: false }, cardSession: null, cardDeck: '', jobStatus: '' };

  // ---------- helpers ----------
  function save() { St.save(state); }
  function bump(date) { const d = date || St.today(); state.activity[d] = (state.activity[d] || 0) + 1; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
  function fmtDate(iso) { if (!iso) return '—'; return St.parseISO(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); }
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  function bar(p, cls) { return '<div class="bar ' + (cls || '') + '"><span style="width:' + Math.min(100, Math.max(0, p)) + '%"></span></div>'; }
  function opts(list, sel) { return list.map(function (o) { const v = Array.isArray(o) ? o[0] : o; const l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join(''); }
  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2200); }
  function link(url, text) { const u = safeUrl(url); return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(text) + '</a>' : esc(text); }
  function addSession(date, minutes, category, note) {
    minutes = Math.round(+minutes || 0);
    if (minutes <= 0) return;
    state.sessions.push({ id: St.uid(), date: date || St.today(), minutes: minutes, category: category, note: note || '' });
    bump(date);
  }

  // ---------- derived data ----------
  function plan() {
    const s = state.settings, total = +s.planWeeks || 24;
    const days = St.diffDays(s.startDate, St.today());
    const calWeek = Math.floor(days / 7) + 1;
    const rw = Math.max(1, Math.min(24, Math.ceil(calWeek * 24 / total)));
    return { days: days, calWeek: calWeek, total: total, roadmapWeek: rw, notStarted: days < 0, finished: calWeek > total };
  }
  function roadmapWeekDates(w) {
    const total = +state.settings.planWeeks || 24;
    const c1 = Math.floor((w - 1) * total / 24) + 1, c2 = Math.max(c1, Math.floor(w * total / 24));
    return { from: St.addDays(state.settings.startDate, (c1 - 1) * 7), to: St.addDays(state.settings.startDate, c2 * 7 - 1) };
  }
  function weekProg(w) { return state.roadmap[w] || { tasks: {}, notes: '' }; }
  function weekProgMut(w) { if (!state.roadmap[w]) state.roadmap[w] = { tasks: {}, notes: '' }; return state.roadmap[w]; }
  function weekDoneCount(w) { const r = SEED.roadmap[w - 1], p = weekProg(w); return r.tasks.filter(function (_, i) { return p.tasks[i]; }).length; }
  function roadmapTotals() { let d = 0, t = 0; SEED.roadmap.forEach(function (r) { t += r.tasks.length; d += weekDoneCount(r.w); }); return { done: d, total: t }; }

  function allProblems() { return SEED.problems.concat(state.customProblems); }
  function prob(id) { return state.problems[id] || { status: 'new', attempts: [] }; }
  function probMut(id) { if (!state.problems[id]) state.problems[id] = { status: 'new', attempts: [] }; return state.problems[id]; }
  function isSolved(id) { const s = prob(id).status; return s === 'solved' || s === 'mastered'; }
  function problemsDue() { const t = St.today(); return allProblems().filter(function (p) { const g = prob(p.id); return g.nextReview && g.nextReview <= t; }); }

  function allCards() { return SEED.cards.concat(state.customCards); }
  function decks() { const s = {}; allCards().forEach(function (c) { s[c.deck] = 1; }); return Object.keys(s).sort(); }
  function cardsDue(deck) {
    const t = St.today();
    const introduced = Object.keys(state.cards).filter(function (k) { return state.cards[k].introduced === t; }).length;
    const budget = Math.max(0, NEW_CARDS_PER_DAY - introduced);
    const due = [], fresh = [];
    allCards().forEach(function (c) {
      if (deck && c.deck !== deck) return;
      const p = state.cards[c.id];
      if (p && p.due) { if (p.due <= t) due.push(c); } else fresh.push(c);
    });
    return due.concat(fresh.slice(0, budget));
  }

  const TOPIC_INDEX = {};
  Object.keys(SEED.areas).forEach(function (k) { SEED.areas[k].sections.forEach(function (s) { s.items.forEach(function (it) { TOPIC_INDEX[it.id] = { item: it, area: k }; }); }); });
  function topic(id) { return state.topics[id] || { status: 'todo', attempts: [] }; }
  function topicMut(id) { if (!state.topics[id]) state.topics[id] = { status: 'todo', attempts: [] }; if (!state.topics[id].attempts) state.topics[id].attempts = []; return state.topics[id]; }
  function topicsDue() { const t = St.today(); return Object.keys(TOPIC_INDEX).filter(function (id) { const x = topic(id); return x.nextReview && x.nextReview <= t; }); }
  function caseCount(area) { let n = 0; SEED.areas[area].sections.forEach(function (s) { s.items.forEach(function (it) { if (it.kind === 'case' && topic(it.id).attempts && topic(it.id).attempts.length) n++; }); }); return n; }
  function avgScore(a) { const v = Object.keys(a.scores || {}).map(function (k) { return +a.scores[k]; }); return v.length ? v.reduce(function (x, y) { return x + y; }, 0) / v.length : 0; }

  function minutesBetween(from, to) { return state.sessions.filter(function (x) { return x.date >= from && x.date <= to; }).reduce(function (a, x) { return a + (+x.minutes || 0); }, 0); }
  function hoursThisWeek() { const ws = St.weekStart(St.today()); return minutesBetween(ws, St.addDays(ws, 6)) / 60; }
  function streak() { let d = St.today(); if (!state.activity[d]) d = St.addDays(d, -1); let n = 0; while (state.activity[d]) { n++; d = St.addDays(d, -1); } return n; }
  function totalDue() { return problemsDue().length + topicsDue().length + cardsDue('').length; }

  // ---------- charts ----------
  function weeklySeries(n) {
    const ws = St.weekStart(St.today()), out = [];
    for (let i = n - 1; i >= 0; i--) {
      const s = St.addDays(ws, -7 * i);
      out.push({ label: fmtDate(s), value: +(minutesBetween(s, St.addDays(s, 6)) / 60).toFixed(1) });
    }
    return out;
  }
  function barChart(data, goal) {
    const W = 640, H = 170, pad = 10;
    const max = Math.max.apply(null, [goal || 0, 1].concat(data.map(function (d) { return d.value; })));
    const bw = (W - pad * 2) / data.length;
    let s = '<svg viewBox="0 0 ' + W + ' ' + (H + 40) + '" class="chart" role="img">';
    data.forEach(function (d, i) {
      const h = d.value / max * H, x = pad + i * bw + 4, w = bw - 8;
      s += '<rect x="' + x + '" y="' + (H - h + 16) + '" width="' + w + '" height="' + h + '" rx="3" class="bar-rect"><title>' + esc(d.label) + ': ' + d.value + ' h</title></rect>';
      if (d.value) s += '<text x="' + (x + w / 2) + '" y="' + (H - h + 12) + '" class="val" text-anchor="middle">' + d.value + '</text>';
      s += '<text x="' + (x + w / 2) + '" y="' + (H + 34) + '" class="axis" text-anchor="middle">' + esc(d.label) + '</text>';
    });
    if (goal) { const y = H - goal / max * H + 16; s += '<line x1="' + pad + '" x2="' + (W - pad) + '" y1="' + y + '" y2="' + y + '" class="goal"/><text x="' + (W - pad) + '" y="' + (y - 4) + '" class="axis" text-anchor="end">goal ' + goal + 'h</text>'; }
    return s + '</svg>';
  }
  function hbars(rows) {
    const max = Math.max.apply(null, [1].concat(rows.map(function (r) { return r[1]; })));
    return '<div class="hbars">' + rows.map(function (r) { return '<div class="hbar"><span class="hbar-l">' + esc(r[0]) + '</span>' + bar(r[1] * 100 / max) + '<span class="hbar-v">' + r[2] + '</span></div>'; }).join('') + '</div>';
  }
  function heatmap(weeks) {
    const t = St.today(), start = St.addDays(St.weekStart(t), -7 * (weeks - 1));
    let h = '<div class="heatmap">';
    for (let w = 0; w < weeks; w++) {
      h += '<div class="hm-col">';
      for (let d = 0; d < 7; d++) {
        const iso = St.addDays(start, w * 7 + d), v = state.activity[iso] || 0;
        const lvl = iso > t ? 'f' : v === 0 ? 0 : v < 3 ? 1 : v < 6 ? 2 : v < 10 ? 3 : 4;
        h += '<div class="hm-cell l' + lvl + '" title="' + iso + ': ' + v + ' activities"></div>';
      }
      h += '</div>';
    }
    return h + '</div><div class="muted small">Last ' + weeks + ' weeks · each square is a day (Mon at top)</div>';
  }

  // ---------- analysis ----------
  function focusCard() {
    const weakPatterns = SEED.patterns.map(function (pt) {
      let att = 0, solo = 0;
      allProblems().forEach(function (p) { if (p.pattern !== pt.id) return; prob(p.id).attempts.forEach(function (a) { att++; if (a.outcome === 'solo' || a.outcome === 'easy') solo++; }); });
      return { name: pt.name, att: att, rate: att ? solo / att : 1 };
    }).filter(function (x) { return x.att > 0 && x.rate < 0.6; }).sort(function (a, b) { return a.rate - b.rate; }).slice(0, 3);
    const weakTopics = Object.keys(TOPIC_INDEX).filter(function (id) { const t = topic(id); return t.status === 'revise' || (t.confidence && +t.confidence <= 2); }).slice(0, 6);
    const pageOf = { lld: 'lld', hld: 'hld', cs: 'cs', books: 'books', adv: 'advanced' };
    const nextSec = SECTIONS.filter(function (s) { return sectionProgress(s[0]).pct < 100 && !state.checklist['read-' + s[0]]; })[0];
    let html = '';
    if (weakPatterns.length) html += '<h3>Weak DSA patterns (solo-solve rate &lt; 60%)</h3><ul>' + weakPatterns.map(function (w) { return '<li><b>' + esc(w.name) + '</b> — ' + Math.round(w.rate * 100) + '% solo over ' + w.att + ' attempts. Re-learn the pattern, then retry due problems.</li>'; }).join('') + '</ul>';
    if (weakTopics.length) html += '<h3>Topics needing work</h3><ul>' + weakTopics.map(function (id) { const it = TOPIC_INDEX[id], t = topic(id); return '<li><a href="#/' + pageOf[it.area] + '">' + esc(it.item.title) + '</a> <span class="muted small">· ' + (t.status === 'revise' ? 'needs revision' : 'confidence ' + t.confidence + '/5') + '</span></li>'; }).join('') + '</ul>';
    if (!html) html = '<p class="muted">Not enough data yet. Log DSA attempts and rate topic confidence (1–5) to see your weak spots here.</p>';
    if (nextSec) html += '<p>📍 <b>Next in the guide:</b> <a href="#/' + nextSec[0] + '">Section ' + nextSec[1] + ' · ' + esc(nextSec[2]) + '</a></p>';
    return '<section class="card"><div class="card-head"><h2>🎯 Focus areas</h2></div>' + html + '</section>';
  }
  function guideProgressCard() {
    return '<section class="card"><div class="card-head"><h2>📖 Guide progress</h2><a href="#/guide" class="small">Contents →</a></div><div class="hbars">' +
      SECTIONS.map(function (s) { const p = sectionProgress(s[0]); return '<a class="hbar" href="#/' + s[0] + '" title="' + esc(p.label) + '"><span class="hbar-l">' + s[1] + ' · ' + esc(s[2]) + '</span>' + bar(p.pct) + '<span class="hbar-v">' + p.pct + '%</span></a>'; }).join('') + '</div></section>';
  }

  // ---------- views ----------
  const VIEWS = {};

  VIEWS.dashboard = function () {
    const p = plan(), s = state.settings, rw = SEED.roadmap[p.roadmapWeek - 1], wp = weekProg(rw.w);
    const hours = hoursThisWeek(), dsaSolved = allProblems().filter(function (x) { return isSolved(x.id); }).length;
    const dsaTarget = SEED.patterns.reduce(function (a, x) { return a + x.target; }, 0);
    const tot = roadmapTotals(), dueP = problemsDue().length, dueT = topicsDue().length, dueC = cardsDue('').length;
    const apps = state.jobs.filter(function (j) { return j.status !== 'Shortlisted'; }).length;
    const readyDone = SEED.readiness.filter(function (_, i) { return state.checklist['ready-' + i]; }).length;
    const dow = St.parseISO(St.today()).getDay();
    const backupAge = s.lastBackup ? St.diffDays(s.lastBackup, St.today()) : null;
    const d = roadmapWeekDates(rw.w);

    let status;
    if (p.notStarted) status = 'Plan starts on <b>' + fmtDate(s.startDate) + '</b> (' + (-p.days) + ' days).';
    else if (p.finished) status = 'Plan window complete 🎉 — keep revising and interviewing.';
    else status = 'Calendar week <b>' + p.calWeek + '</b> of ' + p.total + ' · Roadmap week <b>' + rw.w + '</b> of 24';

    const kpi = function (label, value, sub, p2) { return '<div class="kpi"><div class="kpi-l">' + label + '</div><div class="kpi-v">' + value + '</div>' + (p2 != null ? bar(p2) : '') + '<div class="kpi-s">' + sub + '</div></div>'; };

    return '' +
      (backupAge === null || backupAge > 7 ? '<div class="alert">💾 ' + (backupAge === null ? 'No backup yet.' : 'Last backup ' + backupAge + ' days ago.') + ' Your data lives in this browser — <a href="#" data-action="export">export a backup</a> to keep it safe.</div>' : '') +
      '<div class="page-head"><div><h1>Dashboard</h1><div class="muted">' + status + '</div></div><div class="head-actions"><a class="btn" href="#/review">🔁 Start revision (' + (dueP + dueT + dueC) + ')</a></div></div>' +
      '<div class="kpis">' +
      kpi('Hours this week', hours.toFixed(1) + ' / ' + s.weeklyGoal, 'weekly goal', pct(hours, s.weeklyGoal)) +
      kpi('Streak', streak() + ' 🔥', 'days in a row with activity') +
      kpi('Roadmap', pct(tot.done, tot.total) + '%', tot.done + ' / ' + tot.total + ' tasks', pct(tot.done, tot.total)) +
      kpi('DSA solved', dsaSolved + ' / ' + dsaTarget, 'target 120–160 reviewed problems', pct(dsaSolved, dsaTarget)) +
      kpi('HLD designs', caseCount('hld') + ' / 5+', 'scored case studies', pct(caseCount('hld'), 5)) +
      kpi('LLD designs', caseCount('lld') + ' / 4–6', 'scored case studies', pct(caseCount('lld'), 6)) +
      kpi('STAR stories', state.stories.length + ' / 8–10', 'prepared', pct(state.stories.length, 8)) +
      kpi('Applications', apps, state.jobs.length + ' tracked') +
      '</div>' +
      '<div class="grid2">' +
      '<section class="card"><div class="card-head"><h2>This week · W' + rw.w + ': ' + esc(rw.topic) + '</h2><span class="muted small">' + fmtDate(d.from) + ' – ' + fmtDate(d.to) + '</span></div>' +
      '<div class="muted small">Resource: ' + esc(rw.resource) + ' · Output: ' + esc(rw.output) + '</div>' +
      bar(pct(weekDoneCount(rw.w), rw.tasks.length)) +
      '<ul class="tasks">' + rw.tasks.map(function (t, i) { return '<li><label><input type="checkbox" data-change="task" data-w="' + rw.w + '" data-i="' + i + '"' + (wp.tasks[i] ? ' checked' : '') + '> <span>' + esc(t) + '</span></label></li>'; }).join('') + '</ul>' +
      '<div class="row"><a class="btn sm" href="#/' + rw.page + '">Open ' + esc(rw.page.toUpperCase()) + ' →</a><a class="btn sm ghost" href="#/roadmap">Full roadmap</a></div></section>' +
      '<section class="card"><div class="card-head"><h2>Today · ' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dow] + '</h2></div>' +
      '<p class="today-focus">' + esc(SEED.cadence[dow]) + '</p>' +
      '<table class="tbl compact"><tbody>' + SEED.sessionTemplate.map(function (r) { return '<tr><td class="nowrap"><b>' + r[0] + '</b></td><td>' + esc(r[1]) + '<div class="muted small">' + esc(r[2]) + '</div></td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="due-row"><a href="#/review" class="chip">🧩 ' + dueP + ' problems due</a><a href="#/review" class="chip">📌 ' + dueT + ' topics due</a><a href="#/review" class="chip">🃏 ' + dueC + ' flashcards</a></div></section>' +
      '</div>' +
      '<div class="grid2">' +
      '<section class="card"><div class="card-head"><h2>Study hours (last 10 weeks)</h2><a href="#/log" class="small">Log →</a></div>' + barChart(weeklySeries(10), +s.weeklyGoal) + '</section>' +
      '<section class="card"><div class="card-head"><h2>Activity</h2></div>' + heatmap(20) + '</section>' +
      '</div>' +
      '<div class="grid2">' + focusCard() + guideProgressCard() + '</div>' +
      '<section class="card"><div class="card-head"><h2>Final readiness checklist</h2><span class="muted small">' + readyDone + ' / ' + SEED.readiness.length + '</span></div>' + bar(pct(readyDone, SEED.readiness.length)) +
      '<ul class="tasks">' + SEED.readiness.map(function (t, i) { return '<li><label><input type="checkbox" data-change="check" data-id="ready-' + i + '"' + (state.checklist['ready-' + i] ? ' checked' : '') + '> <span>' + esc(t) + '</span></label></li>'; }).join('') + '</ul></section>';
  };

  VIEWS.roadmap = function () {
    const p = plan(), tot = roadmapTotals();
    return pageHead('roadmap') + introBlock('roadmap') + '<div class="muted tracker-intro">Your pace: ' + state.settings.planWeeks + ' calendar weeks (change in <a href="#/settings">Settings</a>). Each roadmap week shows its calendar dates.</div>' +
      '<section class="card">' + bar(pct(tot.done, tot.total)) + '<div class="muted small">' + tot.done + ' / ' + tot.total + ' tasks complete</div></section>' +
      SEED.roadmap.map(function (r) {
        const wp = weekProg(r.w), done = weekDoneCount(r.w), d = roadmapWeekDates(r.w), current = !p.notStarted && !p.finished && r.w === p.roadmapWeek;
        return '<details class="week card' + (current ? ' current' : '') + (done === r.tasks.length ? ' complete' : '') + '"' + (current ? ' open' : '') + '>' +
          '<summary><span class="wk">W' + r.w + '</span><span class="wk-title">' + esc(r.topic) + (current ? ' <span class="pill">current</span>' : '') + '</span><span class="muted small">' + fmtDate(d.from) + ' – ' + fmtDate(d.to) + '</span><span class="wk-prog">' + done + '/' + r.tasks.length + '</span></summary>' +
          '<div class="week-body"><div class="muted small"><b>Resource:</b> ' + esc(r.resource) + ' · <b>Required output:</b> ' + esc(r.output) + '</div>' +
          '<ul class="tasks">' + r.tasks.map(function (t, i) { return '<li><label><input type="checkbox" data-change="task" data-w="' + r.w + '" data-i="' + i + '"' + (wp.tasks[i] ? ' checked' : '') + '> <span>' + esc(t) + '</span></label></li>'; }).join('') + '</ul>' +
          '<label class="lbl">Notes / reflections</label><textarea rows="3" data-input="weeknote" data-w="' + r.w + '" placeholder="What clicked, what to revisit...">' + esc(wp.notes) + '</textarea>' +
          '<a class="btn sm ghost" href="#/' + r.page + '">Go to ' + esc(r.page.toUpperCase()) + ' →</a></div></details>';
      }).join('');
  };

  VIEWS.dsa = function () {
    const f = ui.dsa, t = St.today();
    const list = allProblems().filter(function (p) {
      const g = prob(p.id);
      if (f.pattern && p.pattern !== f.pattern) return false;
      if (f.status && g.status !== f.status) return false;
      if (f.due && !(g.nextReview && g.nextReview <= t)) return false;
      if (f.blind && !p.blind) return false;
      if (f.q && p.name.toLowerCase().indexOf(f.q.toLowerCase()) < 0) return false;
      return true;
    });
    const cppCount = allProblems().filter(function (p) { return prob(p.id).attempts.some(function (a) { return a.lang === 'C++'; }); }).length;
    const totalAttempts = allProblems().reduce(function (a, p) { return a + prob(p.id).attempts.length; }, 0);
    const solo = allProblems().reduce(function (a, p) { return a + prob(p.id).attempts.filter(function (x) { return x.outcome === 'solo' || x.outcome === 'easy'; }).length; }, 0);
    const blindAll = allProblems().filter(function (p) { return p.blind; });
    const blindSolved = blindAll.filter(function (p) { return isSolved(p.id); }).length;
    return pageHead('dsa', '<a class="btn ghost" href="tools/leetcode_tracker.html" target="_blank" rel="noopener">📋 LeetCode Tracker (Blind 75+)</a><button class="btn" data-action="add-problem">+ Add problem</button>') + introBlock('dsa') +
      '<div class="muted tracker-intro">Log every attempt. Retries are scheduled automatically (saw solution → 1d, hints → 3d, solo → 3/7/16/35/70d). 3 solo solves in a row = mastered.</div>' +
      '<div class="callout"><b>Blind 75 + Patterns list:</b> ' + blindAll.length + ' problems from your <a href="tools/leetcode_tracker.html" target="_blank" rel="noopener">LeetCode Tracker</a> are tagged <span class="tag-blind">Blind 75+</span> below. Use the filter to work through them here, or use the standalone tracker (it keeps its own progress and CSV export). Count a problem as interview-ready only when you can recognize the pattern, derive the approach, explain correctness and complexity, implement cleanly and handle edge cases.</div>' +
      '<div class="kpis small-kpis"><div class="kpi"><div class="kpi-l">Blind 75+ solved</div><div class="kpi-v">' + blindSolved + ' / ' + blindAll.length + '</div>' + bar(pct(blindSolved, blindAll.length)) + '</div><div class="kpi"><div class="kpi-l">Attempts</div><div class="kpi-v">' + totalAttempts + '</div></div><div class="kpi"><div class="kpi-l">Solo solve rate</div><div class="kpi-v">' + pct(solo, totalAttempts) + '%</div></div><div class="kpi"><div class="kpi-l">Solved in C++</div><div class="kpi-v">' + cppCount + '</div></div><div class="kpi"><div class="kpi-l">Due for retry</div><div class="kpi-v">' + problemsDue().length + '</div></div></div>' +
      '<section class="card"><h2>Patterns</h2><div class="patterns">' + SEED.patterns.map(function (pt) {
        const ps = allProblems().filter(function (p) { return p.pattern === pt.id; });
        const solved = ps.filter(function (p) { return isSolved(p.id); }).length;
        return '<button class="pattern' + (f.pattern === pt.id ? ' active' : '') + '" data-action="filter-pattern" data-id="' + pt.id + '"><div class="pt-name">' + esc(pt.name) + '</div>' + bar(pct(solved, pt.target)) + '<div class="muted small">' + solved + ' / ' + pt.target + ' target · ' + esc(pt.master) + '</div></button>';
      }).join('') + '</div></section>' +
      '<section class="card"><div class="filters">' +
      '<input type="search" placeholder="Search problems…" value="' + esc(f.q) + '" data-input="dsa-q">' +
      '<select data-change="dsa-pattern"><option value="">All patterns</option>' + opts(SEED.patterns.map(function (p) { return [p.id, p.name]; }), f.pattern) + '</select>' +
      '<select data-change="dsa-status"><option value="">Any status</option>' + opts([['new', 'New'], ['attempted', 'Attempted'], ['solved', 'Solved'], ['mastered', 'Mastered']], f.status) + '</select>' +
      '<label class="inline"><input type="checkbox" data-change="dsa-due"' + (f.due ? ' checked' : '') + '> Due only</label>' +
      '<label class="inline"><input type="checkbox" data-change="dsa-blind"' + (f.blind ? ' checked' : '') + '> Blind 75+ only</label>' +
      '<span class="muted small">' + list.length + ' problems</span></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Problem</th><th>Diff</th><th>Pattern</th><th>Status</th><th>Tries</th><th>Last</th><th>Next retry</th><th></th></tr></thead><tbody>' +
      list.map(function (p) {
        const g = prob(p.id), last = g.attempts[g.attempts.length - 1], due = g.nextReview && g.nextReview <= t;
        const patName = (SEED.patterns.filter(function (x) { return x.id === p.pattern; })[0] || {}).name || p.pattern;
        return '<tr><td>' + link(p.url, p.name) + (p.blind ? ' <span class="tag-blind">Blind 75+</span>' : '') + (g.insight ? '<div class="muted small">💡 ' + esc(g.insight) + '</div>' : '') + '</td>' +
          '<td><span class="diff d' + esc(p.difficulty) + '">' + esc(p.difficulty) + '</span></td><td class="small">' + esc(patName) + '</td>' +
          '<td><span class="status s-' + esc(g.status) + '">' + esc(g.status) + '</span></td><td>' + g.attempts.length + '</td>' +
          '<td class="small">' + (last ? fmtDate(last.date) + ' · ' + esc(last.lang) : '—') + '</td>' +
          '<td class="small' + (due ? ' due' : '') + '">' + fmtDate(g.nextReview) + '</td>' +
          '<td class="actions"><button class="btn sm" data-action="log-attempt" data-id="' + esc(p.id) + '">Log</button><button class="btn sm ghost" data-action="problem-notes" data-id="' + esc(p.id) + '">Notes</button></td></tr>';
      }).join('') + '</tbody></table></div></section>';
  };

  VIEWS.review = function () {
    const pd = problemsDue(), td = topicsDue(), cs = ui.cardSession;
    let cardHtml;
    if (cs) {
      if (cs.idx >= cs.queue.length) {
        cardHtml = '<div class="flash done">✅ Session complete — ' + cs.done + ' reviews. <button class="btn sm" data-action="end-cards">Close</button></div>';
      } else {
        const c = allCards().filter(function (x) { return x.id === cs.queue[cs.idx]; })[0];
        cardHtml = '<div class="flash"><div class="muted small">' + esc(c.deck) + ' · card ' + (cs.idx + 1) + ' of ' + cs.queue.length + '</div><div class="flash-q">' + esc(c.q) + '</div>' +
          (cs.revealed ? '<div class="flash-a">' + esc(c.a) + '</div><div class="row grade"><button class="btn sm bad" data-action="grade" data-g="0">Again</button><button class="btn sm" data-action="grade" data-g="1">Hard</button><button class="btn sm good" data-action="grade" data-g="2">Good</button><button class="btn sm" data-action="grade" data-g="3">Easy</button></div>'
            : '<div class="muted small">Answer out loud first, then reveal.</div><button class="btn" data-action="reveal">Reveal answer</button>') +
          '<div><button class="btn sm ghost" data-action="end-cards">End session</button></div></div>';
      }
    } else {
      const n = cardsDue(ui.cardDeck).length;
      cardHtml = '<div class="row"><select data-change="card-deck"><option value="">All decks</option>' + opts(decks(), ui.cardDeck) + '</select><button class="btn" data-action="start-cards"' + (n ? '' : ' disabled') + '>Start flashcards (' + n + ')</button><button class="btn ghost" data-action="add-card">+ Add card</button></div>' +
        '<details class="sub"><summary>Manage cards (' + allCards().length + ')</summary><div class="tbl-wrap"><table class="tbl compact"><thead><tr><th>Deck</th><th>Question</th><th>Next due</th><th></th></tr></thead><tbody>' +
        allCards().map(function (c) { const p = state.cards[c.id]; return '<tr><td>' + esc(c.deck) + '</td><td>' + esc(c.q) + '</td><td class="small">' + (p && p.due ? fmtDate(p.due) : 'new') + '</td><td>' + (c.id.indexOf('seed-') === 0 ? '' : '<button class="btn sm ghost" data-action="del-card" data-id="' + esc(c.id) + '">Delete</button>') + '</td></tr>'; }).join('') +
        '</tbody></table></div></details>';
    }
    return '<div class="page-head"><div><h1>Revision</h1><div class="muted">Spaced repetition for problems, topics and concept flashcards. Do this before new material each day.</div></div></div>' +
      '<section class="card"><h2>🃏 Flashcards</h2><div class="muted small">Max ' + NEW_CARDS_PER_DAY + ' new cards/day. Add your own cards for anything you keep forgetting.</div>' + cardHtml + '</section>' +
      '<section class="card"><h2>🧩 Problems due for retry (' + pd.length + ')</h2>' + (pd.length ? '<table class="tbl compact"><tbody>' + pd.map(function (p) { const g = prob(p.id); return '<tr><td>' + link(p.url, p.name) + (g.mistake ? '<div class="muted small">Last mistake: ' + esc(g.mistake) + '</div>' : '') + (g.insight ? '<div class="muted small">💡 ' + esc(g.insight) + '</div>' : '') + '</td><td class="small">due ' + fmtDate(g.nextReview) + '</td><td class="actions"><button class="btn sm" data-action="log-attempt" data-id="' + esc(p.id) + '">Log retry</button></td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">Nothing due. 🎉</p>') + '</section>' +
      '<section class="card"><h2>📌 Topics due for revision (' + td.length + ')</h2><div class="muted small">Explain the topic out loud without notes, then mark it.</div>' + (td.length ? '<table class="tbl compact"><tbody>' + td.map(function (id) { const it = TOPIC_INDEX[id]; return '<tr><td><b>' + esc(it.item.title) + '</b> <span class="muted small">· ' + esc(SEED.areas[it.area].title) + '</span><div class="muted small">' + esc(it.item.detail) + '</div></td><td class="actions"><button class="btn sm good" data-action="topic-review" data-id="' + id + '" data-solid="1">Solid</button><button class="btn sm bad" data-action="topic-review" data-id="' + id + '" data-solid="0">Needs work</button><button class="btn sm ghost" data-action="topic-notes" data-id="' + id + '">Notes</button></td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">Nothing due. Topics enter revision when you mark them Done or Needs revision.</p>') + '</section>';
  };

  function topicPage(key) {
    const area = SEED.areas[key];
    const all = [];
    area.sections.forEach(function (s) { s.items.forEach(function (i) { all.push(i); }); });
    const done = all.filter(function (i) { return topic(i.id).status === 'done'; }).length;
    const confs = all.map(function (i) { return +topic(i.id).confidence || 0; }).filter(Boolean);
    const avgConf = confs.length ? (confs.reduce(function (a, b) { return a + b; }, 0) / confs.length).toFixed(1) : '—';
    return pageHead(key) + introBlock(key) + '<div class="muted tracker-intro">' + esc(area.intro) + '</div>' +
      '<div class="kpis small-kpis"><div class="kpi"><div class="kpi-l">Done</div><div class="kpi-v">' + done + ' / ' + all.length + '</div>' + bar(pct(done, all.length)) + '</div><div class="kpi"><div class="kpi-l">Avg confidence</div><div class="kpi-v">' + avgConf + '</div><div class="kpi-s">1 = shaky · 5 = can teach it</div></div>' +
      (area.rubric ? '<div class="kpi"><div class="kpi-l">Case studies scored</div><div class="kpi-v">' + caseCount(key) + '</div></div>' : '') + '</div>' +
      area.sections.map(function (s, i) { return '<section class="card">' + topicTable(key, i) + '</section>'; }).join('');
  }
  VIEWS.lld = function () { return topicPage('lld'); };
  VIEWS.hld = function () { return topicPage('hld'); };
  VIEWS.cs = function () { return topicPage('cs'); };
  VIEWS.books = function () { return topicPage('books'); };

  VIEWS.log = function () {
    const byCat = {};
    state.sessions.forEach(function (x) { byCat[x.category] = (byCat[x.category] || 0) + (+x.minutes || 0); });
    const total = Object.keys(byCat).reduce(function (a, k) { return a + byCat[k]; }, 0);
    const rows = Object.keys(byCat).sort(function (a, b) { return byCat[b] - byCat[a]; }).map(function (k) { return [k, byCat[k], (byCat[k] / 60).toFixed(1) + ' h']; });
    const recent = state.sessions.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 60);
    return '<div class="page-head"><div><h1>Study log</h1><div class="muted">Use the ⏱ timer in the top bar, or add sessions manually. DSA attempts, design scores and mocks can log time automatically.</div></div><div class="head-actions"><button class="btn" data-action="add-session">+ Add session</button></div></div>' +
      '<div class="kpis small-kpis"><div class="kpi"><div class="kpi-l">Total</div><div class="kpi-v">' + (total / 60).toFixed(1) + ' h</div></div><div class="kpi"><div class="kpi-l">This week</div><div class="kpi-v">' + hoursThisWeek().toFixed(1) + ' h</div></div><div class="kpi"><div class="kpi-l">Sessions</div><div class="kpi-v">' + state.sessions.length + '</div></div></div>' +
      '<div class="grid2"><section class="card"><h2>Weekly hours (last 16 weeks)</h2>' + barChart(weeklySeries(16), +state.settings.weeklyGoal) + '</section>' +
      '<section class="card"><h2>Time by category</h2>' + (rows.length ? hbars(rows) : '<p class="muted">No sessions yet.</p>') + '</section></div>' +
      '<section class="card"><h2>Recent sessions</h2>' + (recent.length ? '<table class="tbl compact"><thead><tr><th>Date</th><th>Minutes</th><th>Category</th><th>Note</th><th></th></tr></thead><tbody>' + recent.map(function (x) { return '<tr><td>' + fmtDate(x.date) + '</td><td>' + x.minutes + '</td><td>' + esc(x.category) + '</td><td>' + esc(x.note) + '</td><td><button class="btn sm ghost" data-action="del-session" data-id="' + x.id + '">Delete</button></td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">No sessions yet.</p>') + '</section>';
  };

  VIEWS.mocks = function () {
    const byType = SEED.mockTypes.map(function (t) {
      const m = state.mocks.filter(function (x) { return x.type === t; });
      const avg = m.length ? (m.reduce(function (a, x) { return a + (+x.score || 0); }, 0) / m.length).toFixed(1) : '—';
      return '<div class="kpi"><div class="kpi-l">' + t + '</div><div class="kpi-v">' + m.length + '</div><div class="kpi-s">avg score ' + avg + ' / 5</div></div>';
    }).join('');
    const list = state.mocks.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return pageHead('mocks', '<button class="btn" data-action="add-mock">+ Log mock</button>') + introBlock('mocks') +
      '<div class="kpis small-kpis">' + byType + '</div>' +
      '<section class="card"><h2>History</h2>' + (list.length ? '<table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Topic / problem</th><th>Score</th><th>Went well</th><th>Improve</th><th></th></tr></thead><tbody>' + list.map(function (m) { return '<tr><td class="nowrap">' + fmtDate(m.date) + '</td><td>' + esc(m.type) + '<div class="muted small">' + esc(m.platform) + '</div></td><td>' + esc(m.topic) + '</td><td><b>' + esc(m.score) + '</b>/5</td><td class="small">' + esc(m.well) + '</td><td class="small">' + esc(m.improve) + '</td><td class="actions"><button class="btn sm ghost" data-action="edit-mock" data-id="' + m.id + '">Edit</button><button class="btn sm ghost" data-action="del-mock" data-id="' + m.id + '">Delete</button></td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">No mocks logged yet.</p>') + '</section>';
  };

  VIEWS.stories = function () {
    const covered = {};
    state.stories.forEach(function (s) { covered[s.theme] = (covered[s.theme] || 0) + 1; });
    return pageHead('stories', '<button class="btn" data-action="add-story">+ New story</button>') + introBlock('stories') + '<div class="muted tracker-intro">Do not disclose employer-confidential details.</div>' +
      '<section class="card"><h2>Theme coverage</h2><div class="chips">' + SEED.storyThemes.map(function (t) { return '<span class="chip' + (covered[t] ? ' ok' : '') + '">' + (covered[t] ? '✓ ' : '○ ') + esc(t) + (covered[t] > 1 ? ' ×' + covered[t] : '') + '</span>'; }).join('') + '</div></section>' +
      '<div class="stories">' + (state.stories.length ? state.stories.map(function (s) {
        return '<section class="card story"><div class="card-head"><h2>' + esc(s.title) + '</h2><span class="pill">' + esc(s.theme) + '</span></div>' +
          (s.lps ? '<div class="muted small">Also fits: ' + esc(s.lps) + '</div>' : '') +
          '<dl><dt>S</dt><dd>' + esc(s.situation) + '</dd><dt>T</dt><dd>' + esc(s.task) + '</dd><dt>A</dt><dd>' + esc(s.action) + '</dd><dt>R</dt><dd>' + esc(s.result) + '</dd></dl>' +
          '<div class="row"><span class="muted small">Last practiced: ' + fmtDate(s.practiced) + '</span><button class="btn sm" data-action="practiced-story" data-id="' + s.id + '">Practiced today</button><button class="btn sm ghost" data-action="edit-story" data-id="' + s.id + '">Edit</button><button class="btn sm ghost" data-action="del-story" data-id="' + s.id + '">Delete</button></div></section>';
      }).join('') : '<section class="card"><p class="muted">No stories yet. Good candidates: data storage redesign, performance improvement, production incident root cause, owning a service end-to-end.</p></section>') + '</div>';
  };

  function jobMatch(j) { const r = j.reqs || []; if (!r.length) return null; return pct(r.reduce(function (a, x) { return a + (+x.score || 0); }, 0), r.length * 2); }

  VIEWS.jobs = function () {
    const counts = {};
    state.jobs.forEach(function (j) { counts[j.status] = (counts[j.status] || 0) + 1; });
    const t = St.today();
    const list = state.jobs.filter(function (j) { return !ui.jobStatus || j.status === ui.jobStatus; }).sort(function (a, b) { return (a.dateApplied || a.created || '') < (b.dateApplied || b.created || '') ? 1 : -1; });
    return pageHead('jobs', '<button class="btn" data-action="add-job">+ Add application</button>') + introBlock('jobs') +
      '<section class="card"><div class="chips"><button class="chip' + (!ui.jobStatus ? ' ok' : '') + '" data-action="job-filter" data-id="">All ' + state.jobs.length + '</button>' + SEED.jobStatuses.map(function (s) { return '<button class="chip' + (ui.jobStatus === s ? ' ok' : '') + '" data-action="job-filter" data-id="' + esc(s) + '">' + esc(s) + ' ' + (counts[s] || 0) + '</button>'; }).join('') + '</div></section>' +
      '<section class="card">' + (list.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Company / role</th><th>Status</th><th>Applied</th><th>Match</th><th>Checklist</th><th>Follow-up</th><th></th></tr></thead><tbody>' + list.map(function (j) {
        const m = jobMatch(j), ck = (j.checklist || []).length + (j.ats || []).length;
        return '<tr><td><b>' + esc(j.company) + '</b> · ' + link(j.url, j.title || 'role') + '<div class="muted small">' + esc([j.level, j.location].filter(Boolean).join(' · ')) + '</div></td><td><span class="status">' + esc(j.status) + '</span></td><td class="small">' + fmtDate(j.dateApplied) + '</td><td>' + (m === null ? '—' : m + '%') + '</td><td class="small">' + ck + '/' + (SEED.applicationChecklist.length + SEED.atsChecklist.length) + '</td><td class="small' + (j.followUp && j.followUp <= t ? ' due' : '') + '">' + fmtDate(j.followUp) + '</td><td class="actions"><button class="btn sm" data-action="edit-job" data-id="' + j.id + '">Open</button><button class="btn sm ghost" data-action="del-job" data-id="' + j.id + '">Delete</button></td></tr>';
      }).join('') + '</tbody></table></div>' : '<p class="muted">No applications yet.</p>') + '</section>';
  };

  // ---------- guide sections (PDF order) ----------
  const CONTENT = window.CONTENT;
  const PDF = window.CONTENT_PDF;
  const SECTIONS = [
    ['guide', '0', 'How to use this guide', '📖'], ['resources', '1', 'Languages & resources', '🧰'], ['roadmap', '2', '24-week roadmap', '🗺️'],
    ['dsa', '3', 'DSA curriculum', '🧩'], ['lld', '4', 'Low-Level Design', '🧱'], ['hld', '5', 'HLD & distributed systems', '🌐'],
    ['books', '6', 'Book-reading plan', '📚'], ['cs', '7', 'CS fundamentals & backend', '💻'], ['project', '8', 'Practical project', '🛠️'],
    ['companies', '9', 'Company interview library', '🏢'], ['stories', '10', 'Behavioral: STAR stories', '⭐'], ['mocks', '10', 'Mock interviews', '🎤'],
    ['resume', '10', 'Resume & ATS check', '📄'], ['jobs', '10', 'Application tracker', '💼'], ['automation', '10', 'Automate job search', '🤖'],
    ['routine', '11', 'Weekly routine & readiness', '✅'], ['advanced', 'A', 'Backend, Cloud & AI agents', '☁️']
  ];
  function sectionOf(key) { return SECTIONS.filter(function (s) { return s[0] === key; })[0]; }

  function checklistHtml(id, title, list) {
    const done = list.filter(function (_, i) { return state.checklist[id + '-' + i]; }).length;
    return (title ? '<h3>' + title + ' <span class="muted small">' + done + ' / ' + list.length + '</span></h3>' : '') + bar(pct(done, list.length)) +
      '<ul class="tasks">' + list.map(function (t, i) { return '<li><label><input type="checkbox" data-change="check" data-id="' + id + '-' + i + '"' + (state.checklist[id + '-' + i] ? ' checked' : '') + '> <span>' + t + '</span></label></li>'; }).join('') + '</ul>';
  }

  function topicTable(areaKey, sectionIdx) {
    const s = SEED.areas[areaKey].sections[sectionIdx], t = St.today(), isCaseSec = s.items[0].kind === 'case';
    return '<h3>' + esc(s.title) + '</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Topic</th><th>Status</th><th>Confidence</th><th>Revise on</th>' + (isCaseSec ? '<th>Best score</th>' : '') + '<th></th></tr></thead><tbody>' +
      s.items.map(function (it) {
        const x = topic(it.id), isCase = it.kind === 'case';
        const best = isCase && x.attempts && x.attempts.length ? Math.max.apply(null, x.attempts.map(avgScore)).toFixed(1) + ' (' + x.attempts.length + '×)' : '—';
        return '<tr class="st-' + esc(x.status) + '"><td><b>' + esc(it.title) + '</b><div class="muted small">' + esc(it.detail) + '</div>' + (x.notes ? '<div class="small note-flag">📝 has notes</div>' : '') + '</td>' +
          '<td><select data-change="topic-status" data-id="' + it.id + '">' + opts([['todo', 'Not started'], ['learning', 'Learning'], ['done', 'Done'], ['revise', 'Needs revision']], x.status) + '</select></td>' +
          '<td><select data-change="topic-conf" data-id="' + it.id + '"><option value="">–</option>' + opts([1, 2, 3, 4, 5], x.confidence) + '</select></td>' +
          '<td class="small' + (x.nextReview && x.nextReview <= t ? ' due' : '') + '">' + fmtDate(x.nextReview) + '</td>' +
          (isCaseSec ? '<td class="small">' + best + '</td>' : '') +
          '<td class="actions">' + (isCase ? '<button class="btn sm" data-action="topic-score" data-id="' + it.id + '">Score attempt</button>' : '') + '<button class="btn sm ghost" data-action="topic-notes" data-id="' + it.id + '">Notes</button></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function companiesHtml() {
    const steps = SEED.companyChecklist;
    return '<div class="tbl-wrap"><table class="tbl doc-tbl"><thead><tr><th>Company</th><th>Target level / title</th><th>Preparation emphasis</th><th>Official starting point</th><th>Your prep (4 steps)</th></tr></thead><tbody>' +
      SEED.companies.map(function (c) {
        const id = 'co-' + c[0].toLowerCase();
        const done = steps.filter(function (_, i) { return state.checklist[id + '-' + i]; }).length;
        return '<tr><td><b>' + esc(c[0]) + '</b></td><td class="small">' + esc(c[1]) + '</td><td class="small">' + esc(c[2]) + '</td><td>' + link(c[3], 'Official site / resource') + '</td>' +
          '<td class="nowrap">' + steps.map(function (st, i) { return '<label class="stepbox" title="' + esc(st) + '"><input type="checkbox" data-change="check" data-id="' + id + '-' + i + '"' + (state.checklist[id + '-' + i] ? ' checked' : '') + '>' + (i + 1) + '</label>'; }).join('') + ' <span class="muted small">' + done + '/4</span></td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3>Company-specific study checklist (the 4 steps)</h3><ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(function (b) {
      switch (b.t) {
        case 'h': return '<h2 class="doc-h">' + b.text + '</h2>';
        case 'p': return '<p>' + b.html + '</p>';
        case 'callout': return '<div class="callout' + (b.warn ? ' warn' : '') + '">' + b.html + '</div>';
        case 'card': return '<h3>' + b.title + '</h3>' + b.html;
        case 'list': case 'olist': {
          const tag = b.t === 'olist' ? 'ol' : 'ul';
          return (b.title ? '<h3>' + b.title + '</h3>' : '') + '<' + tag + '>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</' + tag + '>';
        }
        case 'table': return (b.title ? '<h3>' + b.title + '</h3>' : '') + '<div class="tbl-wrap"><table class="tbl doc-tbl"><thead><tr>' + b.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
          b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
        case 'checklist': return checklistHtml(b.id, b.title, b.items);
        case 'static-list': return '<h3>' + b.title + '</h3><ul class="boxlist">' + SEED[b.items].map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
        case 'prompt': { const p = SEED.prompts[b.i]; return '<h3>' + b.title + '</h3><div class="prompt"><div class="card-head"><span class="muted small">Paste into ChatGPT with your resume + the full job description</span><button class="btn sm" data-action="copy-prompt" data-i="' + b.i + '">Copy</button></div><pre>' + esc(p.text) + '</pre></div>'; }
        case 'companies': return companiesHtml();
        case 'readiness': return checklistHtml('ready', 'Final readiness checklist', SEED.readiness.map(esc));
        case 'topics': return topicTable('adv', b.section);
        default: return '';
      }
    }).join('');
  }

  function pageHead(key, extra) {
    const s = sectionOf(key), c = CONTENT[key];
    return '<div class="page-head"><div><div class="sec-num">Section ' + s[1] + '</div><h1>' + esc(c ? c.title : s[2]) + '</h1></div><div class="head-actions">' + (extra || '') + '<a class="btn ghost" href="' + PDF + '" target="_blank" rel="noopener">📄 PDF guide</a></div></div>';
  }
  function introBlock(key) {
    const c = CONTENT[key], s = sectionOf(key);
    if (!c || !c.intro) return '';
    return '<details class="card doc" open><summary>📖 Guide · Section ' + s[1] + ' — ' + esc(c.title) + '</summary>' + renderBlocks(c.intro) + '</details>';
  }
  function sectionNav(key) {
    const i = SECTIONS.findIndex(function (s) { return s[0] === key; });
    if (i < 0) return '';
    const prev = SECTIONS[i - 1], next = SECTIONS[i + 1], rid = 'read-' + key;
    return '<nav class="sec-nav">' + (prev ? '<a class="btn ghost" href="#/' + prev[0] + '">← ' + prev[1] + ' · ' + esc(prev[2]) + '</a>' : '<span></span>') +
      '<label class="inline read-toggle"><input type="checkbox" data-change="check" data-id="' + rid + '"' + (state.checklist[rid] ? ' checked' : '') + '> I\'ve worked through this section</label>' +
      (next ? '<a class="btn" href="#/' + next[0] + '">' + next[1] + ' · ' + esc(next[2]) + ' →</a>' : '<span></span>') + '</nav>';
  }

  function checklistCount(blocks) {
    let d = 0, t = 0;
    (blocks || []).forEach(function (b) {
      if (b.t === 'checklist') { t += b.items.length; b.items.forEach(function (_, i) { if (state.checklist[b.id + '-' + i]) d++; }); }
      if (b.t === 'readiness') { t += SEED.readiness.length; SEED.readiness.forEach(function (_, i) { if (state.checklist['ready-' + i]) d++; }); }
      if (b.t === 'companies') { SEED.companies.forEach(function (c) { SEED.companyChecklist.forEach(function (_, i) { t++; if (state.checklist['co-' + c[0].toLowerCase() + '-' + i]) d++; }); }); }
      if (b.t === 'topics') { SEED.areas.adv.sections[b.section].items.forEach(function (it) { t++; if (topic(it.id).status === 'done') d++; }); }
    });
    return { d: d, t: t };
  }
  function areaDone(key) { let d = 0, t = 0; SEED.areas[key].sections.forEach(function (s) { s.items.forEach(function (it) { t++; if (topic(it.id).status === 'done') d++; }); }); return { d: d, t: t }; }

  // Progress per section for the contents grid and dashboard.
  function sectionProgress(key) {
    const read = state.checklist['read-' + key] ? 1 : 0;
    let d = 0, t = 0, label = '';
    if (key === 'roadmap') { const r = roadmapTotals(); d = r.done; t = r.total; label = d + ' / ' + t + ' tasks'; }
    else if (key === 'dsa') { t = SEED.patterns.reduce(function (a, p) { return a + p.target; }, 0); d = Math.min(t, allProblems().filter(function (p) { return isSolved(p.id); }).length); label = d + ' / ' + t + ' solved'; }
    else if (['lld', 'hld', 'cs', 'books'].indexOf(key) >= 0) { const a = areaDone(key); d = a.d; t = a.t; label = d + ' / ' + t + ' topics done'; }
    else if (key === 'stories') { t = 8; d = Math.min(8, state.stories.length); label = state.stories.length + ' / 8–10 stories'; }
    else if (key === 'mocks') { t = 10; d = Math.min(10, state.mocks.length); label = state.mocks.length + ' mocks logged'; }
    else if (key === 'jobs') { const n = state.jobs.filter(function (j) { return j.status !== 'Shortlisted'; }).length; return { pct: read ? 100 : 0, label: n + ' applied · ' + state.jobs.length + ' tracked' }; }
    else { const c = checklistCount(CONTENT[key] && CONTENT[key].blocks); d = c.d + read; t = c.t + 1; label = c.t ? c.d + ' / ' + c.t + ' checklist items' : (read ? 'Read' : 'Not read yet'); }
    return { pct: pct(d, t), label: label };
  }

  function contentPage(key) {
    const c = CONTENT[key];
    let body = pageHead(key) + '<article class="card doc">' + renderBlocks(c.blocks) + '</article>';
    if (key === 'guide') {
      body += '<section class="card"><h2>Contents — follow the sections in order</h2><div class="contents">' + SECTIONS.map(function (s) {
        const p = sectionProgress(s[0]);
        return '<a class="content-card" href="#/' + s[0] + '"><div class="cc-top"><span class="cc-ic">' + s[3] + '</span><span class="sec-num">' + s[1] + '</span></div><div class="cc-title">' + esc(s[2]) + '</div>' + bar(p.pct) + '<div class="muted small">' + esc(p.label) + '</div></a>';
      }).join('') + '</div></section>';
    }
    return body;
  }
  ['guide', 'resources', 'project', 'companies', 'resume', 'automation', 'routine', 'advanced'].forEach(function (k) { VIEWS[k] = function () { return contentPage(k); }; });
  VIEWS.settings = function () {
    const s = state.settings;
    return '<div class="page-head"><div><h1>Settings & data</h1></div></div>' +
      '<section class="card"><h2>Account</h2>' + (currentUser
        ? '<p>Signed in with Google as <b>' + esc(currentUser.email || currentUser.displayName) + '</b>. Your progress is saved to your account and syncs across devices. ' + (SYNC_LABEL[Auth.status()] || '') + '</p><button class="btn ghost" data-action="sign-out">Sign out</button>'
        : '<p>Guest mode: progress is saved in this browser only.</p>' + (Auth.available() ? '<button class="btn google" data-action="sign-in">' + GOOGLE_ICON + ' Sign in with Google</button> <span class="muted small">Your guest progress can be copied into your account on first sign-in.</span>' : '<p class="muted small">' + esc(Auth.unavailableReason()) + '</p>')) + '</section>' +
      '<section class="card"><h2>Plan</h2><form data-form="settings" class="form-grid">' +
      '<label>Plan start date (Monday recommended)<input type="date" name="startDate" value="' + esc(s.startDate) + '" required></label>' +
      '<label>Pace<select name="planWeeks">' + opts([[24, '24 weeks (12–15 h/week)'], [28, '28 weeks (~10–12 h/week)'], [32, '32 weeks (8–10 h/week)'], [40, '40 weeks (~6 h/week)']], s.planWeeks) + '</select></label>' +
      '<label>Weekly hour goal<input type="number" name="weeklyGoal" min="1" max="60" value="' + esc(s.weeklyGoal) + '"></label>' +
      '<label>Theme<select name="theme">' + opts([['dark', 'Dark'], ['light', 'Light']], s.theme) + '</select></label>' +
      '<div class="full"><button class="btn" type="submit">Save settings</button></div></form></section>' +
      '<section class="card"><h2>Backup</h2><p class="muted">' + (currentUser ? 'Your progress is saved to your Google account automatically. A JSON export is still a good extra backup.' : 'Everything is stored in this browser (localStorage). Export regularly, or sign in with Google to sync automatically.') + ' Last backup: <b>' + (s.lastBackup ? fmtDate(s.lastBackup) : 'never') + '</b>.</p>' +
      '<div class="row"><button class="btn" data-action="export">⬇ Export JSON</button><button class="btn ghost" data-action="import">⬆ Import JSON</button><input type="file" id="importFile" accept="application/json,.json" hidden></div></section>' +
      '<section class="card danger"><h2>Reset</h2><p class="muted">Deletes all progress in this browser. Export first.</p><button class="btn bad" data-action="reset">Reset all data</button></section>';
  };

  // ---------- modal ----------
  const modal = document.getElementById('modal');
  let modalSubmit = null;
  function openModal(title, body, onSubmit, submitLabel) {
    modal.innerHTML = '<form class="modal-form"><div class="modal-head"><h2>' + esc(title) + '</h2><button type="button" class="x" data-close>×</button></div><div class="modal-body">' + body + '</div><div class="modal-foot"><button type="button" class="btn ghost" data-close>Cancel</button>' + (onSubmit ? '<button type="submit" class="btn">' + esc(submitLabel || 'Save') + '</button>' : '') + '</div></form>';
    modalSubmit = onSubmit;
    modal.showModal();
    const first = modal.querySelector('input:not([type=hidden]),textarea,select');
    if (first) first.focus();
  }
  modal.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close') || e.target === modal) modal.close(); });
  modal.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!modalSubmit) return;
    const res = modalSubmit(new FormData(e.target), e.target);
    if (res === false) return;
    save(); modal.close(); render();
  });
  function field(label, html, full) { return '<label' + (full ? ' class="full"' : '') + '>' + label + html + '</label>'; }
  function input(name, value, type, extra) { return '<input name="' + name + '" type="' + (type || 'text') + '" value="' + esc(value == null ? '' : value) + '" ' + (extra || '') + '>'; }
  function textarea(name, value, rows, ph) { return '<textarea name="' + name + '" rows="' + (rows || 3) + '" placeholder="' + esc(ph || '') + '">' + esc(value || '') + '</textarea>'; }

  // ---------- actions ----------
  function findProblem(id) { return allProblems().filter(function (p) { return p.id === id; })[0]; }

  function logAttemptModal(id) {
    const p = findProblem(id), g = prob(id);
    openModal('Log attempt · ' + p.name,
      '<div class="form-grid">' + field('Date', input('date', St.today(), 'date', 'required')) + field('Minutes', input('minutes', 30, 'number', 'min="0"')) +
      field('Outcome', '<select name="outcome">' + opts([['solo', 'Solved alone'], ['easy', 'Solved alone — easy / fast'], ['hints', 'Needed hints'], ['solution', 'Saw the solution']], 'solo') + '</select>') +
      field('Language', '<select name="lang">' + opts(['Python', 'C++'], 'Python') + '</select>') +
      field('Mistake / where I got stuck', textarea('mistake', '', 2, 'e.g. off-by-one in window shrink'), true) +
      field('Key insight (pattern trigger)', textarea('insight', g.insight, 2, 'e.g. sorted + pair → two pointers'), true) +
      '<label class="inline full"><input type="checkbox" name="logTime" checked> Also add minutes to study log</label></div>',
      function (fd) {
        const x = probMut(id);
        x.attempts.push({ date: fd.get('date'), minutes: +fd.get('minutes') || 0, outcome: fd.get('outcome'), lang: fd.get('lang'), mistake: fd.get('mistake') });
        if (fd.get('mistake')) x.mistake = fd.get('mistake');
        x.insight = fd.get('insight');
        St.scheduleProblem(x, fd.get('outcome'));
        if (fd.get('logTime')) addSession(fd.get('date'), fd.get('minutes'), fd.get('lang') === 'C++' ? 'C++' : 'DSA', p.name); else bump(fd.get('date'));
        toast('Logged · next retry ' + fmtDate(x.nextReview));
      }, 'Log attempt');
  }

  function problemNotesModal(id) {
    const p = findProblem(id), g = prob(id), custom = state.customProblems.some(function (c) { return c.id === id; });
    const labels = { solo: 'Solo', easy: 'Solo (easy)', hints: 'Hints', solution: 'Saw solution' };
    openModal(p.name,
      '<p>' + link(p.url, 'Open problem ↗') + '</p><div class="form-grid">' +
      field('Key insight', textarea('insight', g.insight, 2), true) + field('Recurring mistake', textarea('mistake', g.mistake, 2), true) +
      field('Notes / approach / complexity', textarea('notes', g.notes, 5, 'Approach, edge cases, time/space...'), true) + '</div>' +
      '<h3>Attempts</h3>' + (g.attempts.length ? '<table class="tbl compact"><tbody>' + g.attempts.map(function (a) { return '<tr><td>' + fmtDate(a.date) + '</td><td>' + esc(labels[a.outcome] || a.outcome) + '</td><td>' + esc(a.lang) + '</td><td>' + a.minutes + 'm</td><td class="small">' + esc(a.mistake) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">No attempts yet.</p>') +
      '<div class="row"><button type="button" class="btn sm ghost" data-action="reset-problem" data-id="' + esc(id) + '">Reset progress</button>' + (custom ? '<button type="button" class="btn sm bad" data-action="del-problem" data-id="' + esc(id) + '">Delete problem</button>' : '') + '</div>',
      function (fd) { const x = probMut(id); x.insight = fd.get('insight'); x.mistake = fd.get('mistake'); x.notes = fd.get('notes'); });
  }

  function topicNotesModal(id) {
    const it = TOPIC_INDEX[id], x = topic(id), area = SEED.areas[it.area];
    const notes = x.notes || area.notesTemplate || '';
    let hist = '';
    if (x.attempts && x.attempts.length) {
      hist = '<h3>Scored attempts</h3><table class="tbl compact"><tbody>' + x.attempts.map(function (a) { return '<tr><td>' + fmtDate(a.date) + '</td><td><b>' + avgScore(a).toFixed(1) + '</b>/5</td><td class="small">' + Object.keys(a.scores).map(function (k) { return esc(k) + ' ' + a.scores[k]; }).join(' · ') + '</td><td class="small">' + esc(a.notes) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    openModal(it.item.title,
      '<p class="muted">' + esc(it.item.detail) + ' · ' + esc(area.title) + '</p><div class="form-grid">' +
      field('Status', '<select name="status">' + opts([['todo', 'Not started'], ['learning', 'Learning'], ['done', 'Done'], ['revise', 'Needs revision']], x.status) + '</select>') +
      field('Confidence (1–5)', '<select name="confidence"><option value="">–</option>' + opts([1, 2, 3, 4, 5], x.confidence) + '</select>') +
      field('Notes', textarea('notes', notes, 12, 'Explain it in your own words. Diagrams/links welcome.'), true) + '</div>' + hist,
      function (fd) { const t = topicMut(id); t.notes = fd.get('notes') === area.notesTemplate ? '' : fd.get('notes'); t.confidence = fd.get('confidence'); setTopicStatus(t, fd.get('status')); bump(); });
  }

  function setTopicStatus(t, status) {
    const prev = t.status;
    t.status = status;
    if (status === 'done' && prev !== 'done' && !t.nextReview) { t.interval = 7; t.nextReview = St.addDays(St.today(), 7); }
    if (status === 'revise') { t.interval = 2; t.nextReview = St.today(); }
    if (status === 'todo') { t.nextReview = null; t.interval = 0; }
  }

  function topicScoreModal(id) {
    const it = TOPIC_INDEX[id], rubric = SEED.areas[it.area].rubric;
    openModal('Score attempt · ' + it.item.title,
      '<p class="muted small">Do the design timed (45 min), then score honestly: 1 = missed, 3 = adequate, 5 = interview-strong.</p><div class="form-grid">' +
      field('Date', input('date', St.today(), 'date', 'required')) + field('Minutes', input('minutes', 45, 'number', 'min="0"')) +
      rubric.map(function (r, i) { return field(esc(r), '<select name="r' + i + '">' + opts([1, 2, 3, 4, 5], 3) + '</select>'); }).join('') +
      field('Gaps / what to improve', textarea('notes', '', 3), true) +
      '<label class="inline full"><input type="checkbox" name="logTime" checked> Also add minutes to study log</label></div>',
      function (fd) {
        const t = topicMut(id), scores = {};
        rubric.forEach(function (r, i) { scores[r] = +fd.get('r' + i); });
        t.attempts.push({ date: fd.get('date'), minutes: +fd.get('minutes') || 0, scores: scores, notes: fd.get('notes') });
        if (t.status === 'todo') t.status = 'learning';
        const avg = avgScore(t.attempts[t.attempts.length - 1]);
        if (avg >= 4) setTopicStatus(t, 'done'); else { t.interval = avg >= 3 ? 7 : 3; t.nextReview = St.addDays(St.today(), t.interval); }
        if (fd.get('logTime')) addSession(fd.get('date'), fd.get('minutes'), it.area === 'hld' ? 'HLD' : 'LLD', it.item.title); else bump(fd.get('date'));
        toast('Scored ' + avg.toFixed(1) + '/5');
      }, 'Save score');
  }

  function sessionModal() {
    openModal('Add study session', '<div class="form-grid">' + field('Date', input('date', St.today(), 'date', 'required')) + field('Minutes', input('minutes', 60, 'number', 'min="1" required')) +
      field('Category', '<select name="category">' + opts(SEED.categories, 'DSA') + '</select>') + field('Note', input('note', ''), true) + '</div>',
      function (fd) { addSession(fd.get('date'), fd.get('minutes'), fd.get('category'), fd.get('note')); });
  }

  function mockModal(id) {
    const m = id ? state.mocks.filter(function (x) { return x.id === id; })[0] : {};
    openModal(id ? 'Edit mock' : 'Log mock interview', '<div class="form-grid">' +
      field('Date', input('date', m.date || St.today(), 'date', 'required')) + field('Type', '<select name="type">' + opts(SEED.mockTypes, m.type || 'Coding') + '</select>') +
      field('Platform / partner', input('platform', m.platform, 'text', 'placeholder="Pramp, friend, interviewing.io..."')) + field('Problem / topic', input('topic', m.topic)) +
      field('Self/interviewer score (1–5)', '<select name="score">' + opts([1, 2, 3, 4, 5], m.score || 3) + '</select>') + field('Minutes', input('minutes', m.minutes || 60, 'number', 'min="0"')) +
      field('What went well', textarea('well', m.well, 2), true) + field('What to improve', textarea('improve', m.improve, 2), true) +
      (id ? '' : '<label class="inline full"><input type="checkbox" name="logTime" checked> Also add minutes to study log</label>') + '</div>',
      function (fd) {
        const rec = { id: id || St.uid(), date: fd.get('date'), type: fd.get('type'), platform: fd.get('platform'), topic: fd.get('topic'), score: +fd.get('score'), minutes: +fd.get('minutes') || 0, well: fd.get('well'), improve: fd.get('improve') };
        if (id) state.mocks = state.mocks.map(function (x) { return x.id === id ? rec : x; });
        else { state.mocks.push(rec); if (fd.get('logTime')) addSession(rec.date, rec.minutes, 'Mock', rec.type + ' mock'); else bump(rec.date); }
      });
  }

  function storyModal(id) {
    const s = id ? state.stories.filter(function (x) { return x.id === id; })[0] : {};
    openModal(id ? 'Edit story' : 'New STAR story', '<div class="form-grid">' +
      field('Title', input('title', s.title, 'text', 'required placeholder="e.g. Cut time-series query latency"')) + field('Primary theme', '<select name="theme">' + opts(SEED.storyThemes, s.theme) + '</select>') +
      field('Also fits (themes / Amazon LPs)', input('lps', s.lps, 'text', 'placeholder="Dive Deep, Ownership..."'), true) +
      field('Situation', textarea('situation', s.situation, 2), true) + field('Task', textarea('task', s.task, 2), true) +
      field('Action (most of the answer — what YOU did)', textarea('action', s.action, 5), true) + field('Result (truthful metrics + learning)', textarea('result', s.result, 3), true) + '</div>',
      function (fd) {
        const rec = { id: id || St.uid(), title: fd.get('title'), theme: fd.get('theme'), lps: fd.get('lps'), situation: fd.get('situation'), task: fd.get('task'), action: fd.get('action'), result: fd.get('result'), practiced: s.practiced || null };
        if (id) state.stories = state.stories.map(function (x) { return x.id === id ? rec : x; }); else state.stories.push(rec);
        bump();
      });
  }

  function jobModal(id) {
    const j = id ? state.jobs.filter(function (x) { return x.id === id; })[0] : {};
    const reqText = (j.reqs || []).map(function (r) { return r.text + ' | ' + r.score + ' | ' + (r.evidence || ''); }).join('\n');
    const ck = j.checklist || [];
    openModal(id ? (j.company + ' · ' + j.title) : 'Add application', '<div class="form-grid">' +
      field('Company', input('company', j.company, 'text', 'required')) + field('Title', input('title', j.title, 'text', 'required')) +
      field('Level', input('level', j.level, 'text', 'placeholder="SDE II / L4 / E4"')) + field('Location / arrangement', input('location', j.location)) +
      field('Job URL', input('url', j.url, 'url'), true) +
      field('Status', '<select name="status">' + opts(SEED.jobStatuses, j.status || 'Shortlisted') + '</select>') + field('Date applied', input('dateApplied', j.dateApplied, 'date')) +
      field('Resume version / file', input('resume', j.resume, 'text', 'placeholder="Company_Role_Resume_2026-12-15.pdf"')) + field('Salary (if disclosed)', input('salary', j.salary)) +
      field('Recruiter / contact / referral', input('contact', j.contact)) + field('Next follow-up', input('followUp', j.followUp, 'date')) +
      field('Requirement → evidence matrix (one per line: requirement | score 0–2 | evidence)', textarea('reqs', reqText, 6, 'Python backend services | 2 | Built FastAPI data services\nKafka | 1 | MQTT pub/sub; Kafka side project\nAWS | 0 | gap — prepare'), true) +
      field('Gaps to prepare', textarea('gaps', j.gaps, 2), true) + field('Interview notes', textarea('notes', j.notes, 3), true) +
      '<div class="full"><b>Per-application checklist</b><ul class="tasks">' + SEED.applicationChecklist.map(function (c, i) { return '<li><label><input type="checkbox" name="chk" value="' + i + '"' + (ck.indexOf(i) >= 0 ? ' checked' : '') + '> ' + esc(c) + '</label></li>'; }).join('') + '</ul>' +
      '<b>ATS pre-application check</b> <span class="muted small">(' + link('https://open-resume.com/', 'OpenResume') + ' · ' + link('https://www.jobscan.co/', 'Jobscan') + ' · ' + link('https://resumeworded.com/', 'Resume Worded') + ')</span><ul class="tasks">' + SEED.atsChecklist.map(function (c, i) { return '<li><label><input type="checkbox" name="ats" value="' + i + '"' + ((j.ats || []).indexOf(i) >= 0 ? ' checked' : '') + '> ' + esc(c) + '</label></li>'; }).join('') + '</ul></div></div>',
      function (fd) {
        const reqs = String(fd.get('reqs') || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
          const p = l.split('|').map(function (x) { return x.trim(); });
          return { text: p[0], score: Math.max(0, Math.min(2, parseInt(p[1], 10) || 0)), evidence: p.slice(2).join(' | ') };
        });
        const rec = { id: id || St.uid(), created: j.created || St.today() };
        ['company', 'title', 'level', 'location', 'url', 'status', 'dateApplied', 'resume', 'salary', 'contact', 'followUp', 'gaps', 'notes'].forEach(function (k) { rec[k] = fd.get(k); });
        rec.reqs = reqs;
        rec.checklist = fd.getAll('chk').map(Number);
        rec.ats = fd.getAll('ats').map(Number);
        if (id) state.jobs = state.jobs.map(function (x) { return x.id === id ? rec : x; }); else state.jobs.push(rec);
        bump();
      });
  }

  const ACTIONS = {
    'export': function (el, e) { e.preventDefault(); state.settings.lastBackup = St.today(); save(); St.exportJSON(state); render(); },
    'import': function () { document.getElementById('importFile').click(); },
    'reset': function () { if (confirm('Delete ALL progress in this browser? This cannot be undone.') && confirm('Really reset? Export a backup first if unsure.')) { state = St.defaultState(); save(); render(); toast('Reset complete'); } },
    'filter-pattern': function (el) { ui.dsa.pattern = ui.dsa.pattern === el.dataset.id ? '' : el.dataset.id; render(); },
    'log-attempt': function (el) { logAttemptModal(el.dataset.id); },
    'problem-notes': function (el) { problemNotesModal(el.dataset.id); },
    'reset-problem': function (el) { if (confirm('Reset all progress for this problem?')) { delete state.problems[el.dataset.id]; save(); modal.close(); render(); } },
    'del-problem': function (el) { if (confirm('Delete this custom problem?')) { state.customProblems = state.customProblems.filter(function (p) { return p.id !== el.dataset.id; }); delete state.problems[el.dataset.id]; save(); modal.close(); render(); } },
    'add-problem': function () {
      openModal('Add custom problem', '<div class="form-grid">' + field('Name', input('name', '', 'text', 'required')) + field('URL', input('url', '', 'url', 'placeholder="https://leetcode.com/problems/..."')) +
        field('Pattern', '<select name="pattern">' + opts(SEED.patterns.map(function (p) { return [p.id, p.name]; }), ui.dsa.pattern || 'arrays') + '</select>') + field('Difficulty', '<select name="difficulty">' + opts([['E', 'Easy'], ['M', 'Medium'], ['H', 'Hard']], 'M') + '</select>') + '</div>',
        function (fd) { state.customProblems.push({ id: 'custom-' + St.uid(), name: fd.get('name'), url: fd.get('url'), pattern: fd.get('pattern'), difficulty: fd.get('difficulty') }); });
    },
    'topic-notes': function (el) { topicNotesModal(el.dataset.id); },
    'topic-score': function (el) { topicScoreModal(el.dataset.id); },
    'topic-review': function (el) { const t = topicMut(el.dataset.id); St.scheduleTopic(t, el.dataset.solid === '1'); if (el.dataset.solid === '1' && t.status === 'revise') t.status = 'done'; bump(); save(); render(); toast('Next revision ' + fmtDate(t.nextReview)); },
    'start-cards': function () { ui.cardSession = { queue: cardsDue(ui.cardDeck).map(function (c) { return c.id; }), idx: 0, revealed: false, done: 0 }; render(); },
    'reveal': function () { ui.cardSession.revealed = true; render(); },
    'grade': function (el) {
      const cs = ui.cardSession, id = cs.queue[cs.idx], g = +el.dataset.g;
      if (!state.cards[id]) state.cards[id] = { introduced: St.today() };
      St.scheduleCard(state.cards[id], g);
      if (g === 0) cs.queue.push(id);
      cs.idx++; cs.done++; cs.revealed = false; bump(); save(); render();
    },
    'end-cards': function () { ui.cardSession = null; render(); },
    'add-card': function () {
      openModal('Add flashcard', '<div class="form-grid">' + field('Deck', '<input name="deck" list="deckList" required value="' + esc(ui.cardDeck || 'HLD') + '"><datalist id="deckList">' + decks().map(function (d) { return '<option value="' + esc(d) + '">'; }).join('') + '</datalist>') +
        field('Question', textarea('q', '', 2), true) + field('Answer', textarea('a', '', 4), true) + '</div>',
        function (fd) { if (!fd.get('q') || !fd.get('a')) { toast('Question and answer required'); return false; } state.customCards.push({ id: 'c-' + St.uid(), deck: fd.get('deck'), q: fd.get('q'), a: fd.get('a') }); });
    },
    'del-card': function (el) { if (confirm('Delete this card?')) { state.customCards = state.customCards.filter(function (c) { return c.id !== el.dataset.id; }); delete state.cards[el.dataset.id]; save(); render(); } },
    'add-session': function () { sessionModal(); },
    'del-session': function (el) { state.sessions = state.sessions.filter(function (x) { return x.id !== el.dataset.id; }); save(); render(); },
    'add-mock': function () { mockModal(); },
    'edit-mock': function (el) { mockModal(el.dataset.id); },
    'del-mock': function (el) { if (confirm('Delete this mock?')) { state.mocks = state.mocks.filter(function (x) { return x.id !== el.dataset.id; }); save(); render(); } },
    'add-story': function () { storyModal(); },
    'edit-story': function (el) { storyModal(el.dataset.id); },
    'del-story': function (el) { if (confirm('Delete this story?')) { state.stories = state.stories.filter(function (x) { return x.id !== el.dataset.id; }); save(); render(); } },
    'practiced-story': function (el) { state.stories.forEach(function (s) { if (s.id === el.dataset.id) s.practiced = St.today(); }); bump(); save(); render(); },
    'add-job': function () { jobModal(); },
    'edit-job': function (el) { jobModal(el.dataset.id); },
    'del-job': function (el) { if (confirm('Delete this application?')) { state.jobs = state.jobs.filter(function (x) { return x.id !== el.dataset.id; }); save(); render(); } },
    'job-filter': function (el) { ui.jobStatus = el.dataset.id; render(); },
    'copy-prompt': function (el) { const txt = SEED.prompts[+el.dataset.i].text; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Copied'); }, function () { toast('Copy failed — select the text manually'); }); },
    'timer-toggle': function () { const t = state.timer; if (t.running) { t.accumulated += Date.now() - t.startedAt; t.running = false; } else { t.startedAt = Date.now(); t.running = true; } save(); tick(); },
    'timer-stop': function () {
      const t = state.timer, ms = t.accumulated + (t.running ? Date.now() - t.startedAt : 0), min = Math.round(ms / 60000);
      t.running = false; t.accumulated = 0; t.startedAt = 0;
      if (min >= 1) { addSession(St.today(), min, t.category, 'Timer'); toast('Logged ' + min + ' min of ' + t.category); } else toast('Less than a minute — not logged');
      save(); tick(); render();
    },
    'nav-toggle': function () { document.body.classList.toggle('nav-open'); }
  };

  const CHANGES = {
    'task': function (el) { const w = weekProgMut(+el.dataset.w); w.tasks[el.dataset.i] = el.checked; if (el.checked) bump(); save(); render(); },
    'check': function (el) { state.checklist[el.dataset.id] = el.checked; save(); render(); },
    'dsa-pattern': function (el) { ui.dsa.pattern = el.value; render(); },
    'dsa-status': function (el) { ui.dsa.status = el.value; render(); },
    'dsa-due': function (el) { ui.dsa.due = el.checked; render(); },
    'dsa-blind': function (el) { ui.dsa.blind = el.checked; render(); },
    'topic-status': function (el) { setTopicStatus(topicMut(el.dataset.id), el.value); bump(); save(); render(); },
    'topic-conf': function (el) { topicMut(el.dataset.id).confidence = el.value; save(); render(); },
    'card-deck': function (el) { ui.cardDeck = el.value; render(); },
    'timer-cat': function (el) { state.timer.category = el.value; save(); }
  };

  let inputTimer = null;
  const INPUTS = {
    'weeknote': function (el) { weekProgMut(+el.dataset.w).notes = el.value; clearTimeout(inputTimer); inputTimer = setTimeout(save, 400); },
    'dsa-q': function (el) { ui.dsa.q = el.value; clearTimeout(inputTimer); inputTimer = setTimeout(function () { render(); const s = document.querySelector('[data-input="dsa-q"]'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } }, 250); }
  };

  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-action]');
    if (!el || !ACTIONS[el.dataset.action]) return;
    ACTIONS[el.dataset.action](el, e);
  });
  document.addEventListener('change', function (e) {
    const el = e.target.closest('[data-change]');
    if (el && CHANGES[el.dataset.change]) { CHANGES[el.dataset.change](el, e); return; }
    if (e.target.id === 'importFile' && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const data = JSON.parse(reader.result);
          if (!data || !data.settings) throw new Error('Not a tracker backup');
          if (!confirm('Replace current data with this backup?')) return;
          state = St.normalize(data); save(); render(); toast('Backup imported');
        } catch (err) { alert('Import failed: ' + err.message); }
      };
      reader.readAsText(e.target.files[0]);
      e.target.value = '';
    }
  });
  document.addEventListener('input', function (e) { const el = e.target.closest('[data-input]'); if (el && INPUTS[el.dataset.input]) INPUTS[el.dataset.input](el, e); });
  document.addEventListener('submit', function (e) {
    const f = e.target.closest('[data-form="settings"]');
    if (!f) return;
    e.preventDefault();
    const fd = new FormData(f);
    state.settings.startDate = fd.get('startDate');
    state.settings.planWeeks = +fd.get('planWeeks');
    state.settings.weeklyGoal = +fd.get('weeklyGoal') || 8;
    state.settings.theme = fd.get('theme');
    save(); render(); toast('Settings saved');
  });

  // ---------- shell ----------
  const NAV_GROUPS = [
    ['Today', [['dashboard', '🏠', 'Dashboard'], ['review', '🔁', 'Revision'], ['log', '⏱️', 'Study log']]],
    ['Guide · PDF order', SECTIONS.map(function (s) { return [s[0], s[3], s[2], s[1]]; })],
    ['Account', [['settings', '⚙️', 'Settings & data']]]
  ];
  const MODE_KEY = 'sdeTracker.mode';
  let currentUser = null;

  function route() { const r = (location.hash || '').replace(/^#\/?/, ''); return VIEWS[r] ? r : 'dashboard'; }
  function render() {
    const r = route();
    document.documentElement.setAttribute('data-theme', state.settings.theme);
    const due = totalDue();
    document.getElementById('nav').innerHTML = NAV_GROUPS.map(function (g) {
      return '<div class="nav-group">' + g[0] + '</div>' + g[1].map(function (n) {
        return '<a href="#/' + n[0] + '" class="' + (n[0] === r ? 'active' : '') + '"><span class="ic">' + n[1] + '</span>' + (n[3] ? '<span class="nav-num">' + n[3] + '</span>' : '') + '<span class="nav-label">' + esc(n[2]) + '</span>' + (n[0] === 'review' && due ? '<span class="badge">' + due + '</span>' : '') + '</a>';
      }).join('');
    }).join('');
    document.getElementById('main').innerHTML = VIEWS[r]() + sectionNav(r);
    const sec = sectionOf(r);
    document.title = (sec ? sec[2] : r.charAt(0).toUpperCase() + r.slice(1)) + ' · SDE Prep Tracker';
    document.getElementById('timerCat').value = state.timer.category;
    document.body.classList.remove('nav-open');
    renderUser();
  }

  const SYNC_LABEL = { local: '', saving: '⏳ Saving…', synced: '☁️ Synced', error: '⚠️ Sync failed — will retry' };
  function renderUser() {
    const box = document.getElementById('userBox');
    if (currentUser) {
      const photo = safeUrl(currentUser.photoURL);
      box.innerHTML = '<div class="user">' + (photo ? '<img src="' + esc(photo) + '" alt="" referrerpolicy="no-referrer">' : '<span class="avatar">' + esc((currentUser.displayName || currentUser.email || '?').charAt(0)) + '</span>') +
        '<div class="user-info"><div class="user-name">' + esc(currentUser.displayName || 'Signed in') + '</div><div class="muted small">' + esc(currentUser.email || '') + '</div><div class="small sync">' + SYNC_LABEL[Auth.status()] + '</div></div></div>' +
        '<button class="btn sm ghost" data-action="sign-out">Sign out</button>';
    } else {
      box.innerHTML = '<div class="muted small">👤 Guest — progress is saved in this browser only.</div>' + (Auth.available() ? '<button class="btn sm google" data-action="sign-in">' + GOOGLE_ICON + ' Sign in with Google</button>' : '');
    }
  }

  const GOOGLE_ICON = '<svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  function showGate(loadingMsg) {
    const g = document.getElementById('gate');
    g.hidden = false;
    if (loadingMsg) { g.innerHTML = '<div class="gate-card"><div class="spinner"></div><p>' + esc(loadingMsg) + '</p></div>'; return; }
    const reason = Auth.unavailableReason();
    g.innerHTML = '<div class="gate-card"><div class="gate-logo">🎯</div><h1>US SDE II Interview &amp; Job-Switch Tracker</h1>' +
      '<p class="muted">DSA, LLD, HLD, CS fundamentals, books, Kafka/cloud/AI agents, mocks, STAR stories and job applications, following your guide section by section.</p>' +
      (reason ? '<p class="gate-note">' + esc(reason) + '</p>' : '<button class="btn google big" data-action="sign-in">' + GOOGLE_ICON + ' Sign in with Google</button>') +
      '<button class="btn ghost big" data-action="guest">Continue without login</button>' +
      '<p class="muted small">Signed in: each Google account has its own private progress, synced across devices.<br>Guest: progress stays in this browser only.</p></div>';
  }
  function hideGate() { document.getElementById('gate').hidden = true; }

  function startGuest() {
    localStorage.setItem(MODE_KEY, 'guest');
    currentUser = null;
    St.setNamespace('');
    St.setOnSave(null);
    state = St.load();
    hideGate(); render(); tick();
  }

  // Newest copy wins between the cloud document and this device's cache.
  function startUser(u) {
    currentUser = u;
    localStorage.setItem(MODE_KEY, 'user');
    St.setNamespace(u.uid);
    St.setOnSave(null);
    showGate('Loading your progress…');
    const local = St.readRaw(St.currentKey());
    Auth.pull().then(function (cloud) {
      let s = null, fromCloud = false;
      if (cloud && (!local || (cloud.updatedAt || 0) >= (local.updatedAt || 0))) { s = cloud.state; fromCloud = true; }
      else if (local) s = local;
      else {
        const guest = St.readRaw(St.BASE_KEY);
        if (St.hasProgress(guest) && confirm('Copy the progress saved in this browser (guest mode) into your Google account?')) s = guest;
      }
      state = St.normalize(s);
      St.setOnSave(Auth.push);
      if (fromCloud) St.saveLocalOnly(state); else save();
      hideGate(); render(); tick();
      toast('Signed in as ' + (u.displayName || u.email));
    }).catch(function (err) {
      console.error(err);
      state = St.normalize(local);
      St.setOnSave(Auth.push);
      hideGate(); render(); tick();
      toast('Could not reach the cloud — using data cached on this device');
    });
  }

  ACTIONS['sign-in'] = function () { Auth.signIn().catch(function (e) { if (e && e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') toast('Sign-in failed: ' + (e.message || e)); }); };
  ACTIONS['guest'] = function () { startGuest(); };
  ACTIONS['sign-out'] = function () {
    if (!confirm('Sign out? Your progress stays saved in your Google account.')) return;
    Auth.signOut().then(function () { localStorage.removeItem(MODE_KEY); currentUser = null; St.setOnSave(null); state = St.defaultState(); showGate(); });
  };

  function tick() {
    const t = state.timer, ms = t.accumulated + (t.running ? Date.now() - t.startedAt : 0), sec = Math.floor(ms / 1000);
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    document.getElementById('timerDisplay').textContent = (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    const btn = document.getElementById('timerToggle');
    btn.textContent = t.running ? '⏸' : '▶';
    btn.title = t.running ? 'Pause' : 'Start';
    document.querySelector('.timer').classList.toggle('running', t.running);
  }

  document.getElementById('timerCat').innerHTML = opts(SEED.categories, state.timer.category);
  window.addEventListener('hashchange', function () { window.scrollTo(0, 0); render(); });
  window.addEventListener('storage', function (e) { if (e.key === St.currentKey()) { state = St.load(); render(); } });
  Auth.onStatus(function () { renderUser(); });
  setInterval(tick, 1000);

  showGate('Starting…');
  Auth.init(function (u) {
    if (u) startUser(u);
    else if (localStorage.getItem(MODE_KEY) === 'guest') startGuest();
    else { currentUser = null; showGate(); }
  });
})();