/* Saving, rewards, backup and small helpers. Progress stays on this device. */
(function (root) {
  'use strict';
  var KEY = 'wonderfarm:progress';
  var WF = root.WF = root.WF || {};

  WF.fresh = function () {
    return { v: 1, name: '', seeds: 0, earned: 0, owned: [], days: {}, stories: {}, books: [], skills: {}, facts: {}, checks: [],
      code: 0, library: false, wonder: {}, puzzles: {}, words: {}, myWords: [], eco: [], missions: {}, calm: false, lastBackup: '',
      yearBand: 3, theme: '', maker: true, vocab: {}, wordMastery: {}, customPacks: [], star: null };
  };
  var isObj = function (x) { return x && typeof x === 'object' && !Array.isArray(x); };
  var text = function (x, n) { return typeof x === 'string' ? x.slice(0, n) : ''; };
  var num = function (x) { return typeof x === 'number' && isFinite(x) && x >= 0 ? Math.floor(x) : 0; };
  WF.YEARS = [3, 4, 5, 6];
  /* A world that exists, or the farm. */
  var known = function (id) {
    if (typeof id !== 'string' || !/^[a-z0-9-]{1,30}$/.test(id)) return 'farm';
    return !WF.themes || WF.themes.some(function (t) { return t.id === id; }) ? id : 'farm';
  };

  /* Copies only known fields with the expected types, so a damaged backup cannot break the app.
     Older saves have no yearBand, theme, maker, vocab, wordMastery, customPacks or star. They get Year 3, the farm, empty lists and a dark sky. */
  WF.clean = function (src) {
    var p = WF.fresh();
    if (!isObj(src)) return p;
    p.name = text(src.name, 20);
    p.seeds = num(src.seeds); p.earned = num(src.earned);
    p.calm = src.calm === true; p.code = num(src.code); p.library = src.library === true; p.lastBackup = /^\d{4}-\d\d-\d\d$/.test(src.lastBackup) ? src.lastBackup : '';
    p.yearBand = WF.YEARS.indexOf(src.yearBand) > -1 ? src.yearBand : 3;
    p.maker = src.maker !== false;
    p.theme = known(src.theme);
    /* If js/packs.js did not load, packs are kept as they are, so nothing is lost at the next save. */
    p.customPacks = WF.packs ? WF.packs.clean(src.customPacks) : Array.isArray(src.customPacks) ? src.customPacks : [];
    /* The same goes for Star Keeper (js/star-rules.js): if a file is missing, its record is left alone. */
    try { p.star = WF.star.clean(src.star); } catch (e) { p.star = isObj(src.star) ? src.star : null; }
    ['days', 'stories', 'skills', 'facts', 'wonder', 'puzzles', 'words', 'missions', 'vocab', 'wordMastery'].forEach(function (k) {
      if (!isObj(src[k])) return;
      Object.keys(src[k]).slice(0, 2000).forEach(function (id) {
        if (id === '__proto__' || id === 'constructor') return;
        var v = src[k][id];
        if (k === 'days') { if (Array.isArray(v)) p.days[id] = v.filter(function (a) { return typeof a === 'string'; }).slice(0, 40); }
        else if (k === 'skills' && isObj(v)) p.skills[id] = { level: Math.min(3, Math.max(1, num(v.level))), right: num(v.right), total: num(v.total) };
        else if (k === 'facts' && isObj(v)) p.facts[id] = { box: Math.min(4, num(v.box)), right: num(v.right), wrong: num(v.wrong), ms: num(v.ms) };
        else if (k === 'puzzles' && isObj(v)) p.puzzles[id] = { right: num(v.right), total: num(v.total) };
        else if (k === 'vocab' || k === 'wordMastery') { if (isObj(v)) p[k][id] = { box: Math.min(4, num(v.box)), right: num(v.right), wrong: num(v.wrong), ms: num(v.ms), due: /^\d{4}-\d\d-\d\d$/.test(v.due) ? v.due : '' }; }
        else if (k !== 'skills' && k !== 'facts' && k !== 'puzzles' && (typeof v === 'string' || typeof v === 'number')) p[k][id] = v;
      });
    });
    var list = function (a, fn) { return Array.isArray(a) ? a.slice(0, 500).filter(isObj).map(fn) : []; };
    p.owned = Array.isArray(src.owned) ? src.owned.filter(function (x) { return typeof x === 'string'; }).slice(0, 100) : [];
    p.books = list(src.books, function (b) { return { title: text(b.title, 80), date: text(b.date, 10), note: text(b.note, 300) }; });
    p.myWords = list(src.myWords, function (w) { return { en: text(w.en, 60), other: text(w.other, 60), lang: w.lang === 'fr' ? 'fr' : 'ar' }; });
    p.eco = list(src.eco, function (e) { return { date: text(e.date, 10), seen: text(e.seen, 300), idea: text(e.idea, 300), helps: text(e.helps, 300), step: text(e.step, 300) }; });
    p.checks = list(src.checks, function (c) { return { date: text(c.date, 10), score: num(c.score) }; });
    return p;
  };

  WF.today = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var memory = null;
  WF.load = function () {
    try { var s = root.localStorage.getItem(KEY); if (s) return WF.clean(JSON.parse(s)); } catch (e) { /* storage blocked or damaged */ }
    return memory ? WF.clean(JSON.parse(memory)) : WF.fresh();
  };
  /* After a failed save, WF.saveProblem says why: 'full' (no space left) or 'blocked' (private tab or settings). */
  WF.saveProblem = '';
  WF.save = function (p) {
    var s = JSON.stringify(p); memory = s; WF.saveProblem = '';
    try { root.localStorage.setItem(KEY, s); return true; } catch (e) {
      WF.saveProblem = e && (/quota/i.test(e.name) || e.code === 22) ? 'full' : 'blocked'; return false;
    }
  };
  WF.backup = function (p) { return JSON.stringify({ app: 'wonder-farm', format: 1, date: WF.today(), progress: p }, null, 1); };
  WF.restore = function (s) {
    try { var o = JSON.parse(s); if (o && o.app === 'wonder-farm' && isObj(o.progress)) return WF.clean(o.progress); } catch (e) { /* not JSON */ }
    return null;
  };

  /* Records an activity for today and adds seeds. A third different area in one day earns a golden egg bonus. */
  WF.reward = function (p, area, seeds, day) {
    day = day || WF.today();
    var done = p.days[day] = p.days[day] || [], bonus = 0;
    if (done.indexOf(area) === -1) { done.push(area); if (done.length === 3) bonus = 15; }
    p.seeds += seeds + bonus; p.earned += seeds + bonus;
    return bonus;
  };

  /* Spaced practice, in the Leitner style. Each word has a record like the ones in p.facts, plus the day it is next due.
     Box 0 is new or just missed and box 4 is well known. The higher the box, the longer the wait before it comes back. */
  WF.srs = {
    WAIT: [0, 1, 3, 7, 14],
    day: function (day, n) { var d = new Date(day + 'T12:00'); d.setDate(d.getDate() + n); return WF.today(d); },
    /* Quick and right: up one box. Slow but right: same box. Wrong: box 0 and due straight away.
       Getting a word right again before it is due changes nothing, because the gap is what makes it stick. */
    mark: function (bucket, id, ok, ms, slow, day) {
      var r = bucket[id] = bucket[id] || { box: 0, right: 0, wrong: 0, ms: 0, due: '' };
      day = day || WF.today(); r.ms = Math.round(ms) || 0;
      if (!ok) { r.wrong++; r.box = 0; r.due = day; return r; }
      r.right++;
      if (r.due > day) return r;
      if (ms < (slow || 8000)) r.box = Math.min(4, r.box + 1);
      r.due = WF.srs.day(day, Math.max(1, WF.srs.WAIT[r.box]));
      return r;
    },
    isDue: function (r, day) { return !!r && r.due <= (day || WF.today()); },
    /* Most needed first: missed or due words, then new ones, then words that can wait. A little chance keeps it fresh. */
    order: function (bucket, ids, day) {
      return ids.map(function (id) {
        var r = bucket[id];
        return { id: id, need: Math.random() + (!r ? 3 : WF.srs.isDue(r, day) ? 4 - r.box + 2 * Math.min(2, r.wrong) : -1 - r.box) };
      }).sort(function (a, b) { return b.need - a.need; }).map(function (x) { return x.id; });
    }
  };

  WF.rand = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  WF.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  WF.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  WF.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
})(typeof window !== 'undefined' ? window : globalThis);
