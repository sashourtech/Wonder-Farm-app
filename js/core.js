/* Saving, rewards, backup and small helpers. Progress stays on this device. */
(function (root) {
  'use strict';
  var KEY = 'wonderfarm:progress';
  var WF = root.WF = root.WF || {};

  WF.fresh = function () {
    return { v: 1, name: '', seeds: 0, earned: 0, owned: [], days: {}, stories: {}, books: [], skills: {}, facts: {}, checks: [],
      code: 0, library: false, wonder: {}, puzzles: {}, words: {}, myWords: [], eco: [], missions: {}, calm: false, lastBackup: '' };
  };
  var isObj = function (x) { return x && typeof x === 'object' && !Array.isArray(x); };
  var text = function (x, n) { return typeof x === 'string' ? x.slice(0, n) : ''; };
  var num = function (x) { return typeof x === 'number' && isFinite(x) && x >= 0 ? Math.floor(x) : 0; };

  /* Copies only known fields with the expected types, so a damaged backup cannot break the app. */
  WF.clean = function (src) {
    var p = WF.fresh();
    if (!isObj(src)) return p;
    p.name = text(src.name, 20);
    p.seeds = num(src.seeds); p.earned = num(src.earned);
    p.calm = src.calm === true; p.code = num(src.code); p.library = src.library === true; p.lastBackup = text(src.lastBackup, 10);
    ['days', 'stories', 'skills', 'facts', 'wonder', 'puzzles', 'words', 'missions'].forEach(function (k) {
      if (!isObj(src[k])) return;
      Object.keys(src[k]).slice(0, 2000).forEach(function (id) {
        if (id === '__proto__' || id === 'constructor') return;
        var v = src[k][id];
        if (k === 'days') { if (Array.isArray(v)) p.days[id] = v.filter(function (a) { return typeof a === 'string'; }).slice(0, 40); }
        else if (k === 'skills' && isObj(v)) p.skills[id] = { level: Math.min(3, Math.max(1, num(v.level))), right: num(v.right), total: num(v.total) };
        else if (k === 'facts' && isObj(v)) p.facts[id] = { box: Math.min(4, num(v.box)), right: num(v.right), wrong: num(v.wrong), ms: num(v.ms) };
        else if (k === 'puzzles' && isObj(v)) p.puzzles[id] = { right: num(v.right), total: num(v.total) };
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
  WF.save = function (p) {
    var s = JSON.stringify(p); memory = s;
    try { root.localStorage.setItem(KEY, s); return true; } catch (e) { return false; }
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

  WF.rand = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  WF.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  WF.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  WF.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
})(typeof window !== 'undefined' ? window : globalThis);
