/* Star Keeper: the rules. They choose each day's 16 questions, mark them, move the levels and keep the record.
   Nothing here touches the page, so test.html can play a thousand days in a few seconds. The screens are in js/star.js.

   One star = four stops of four questions: words, numbers, shapes, and one that takes turns (letters, sentences or reading).
   That is half words, a quarter numbers and a quarter shapes, the same balance as the Buckinghamshire test.

   The record, kept in progress as "star":
   lit: stars lit   figs: constellations in the order chosen   day, n: the last day played, and stars lit that day   per: stars allowed a day
   lean: -1 easier, 0 usual, 1 harder   clock: show times   begun: first day   words: a digit from 0 to 3 for each star word met
   used: questions taken from the bank, by type and level   type: [level, points, seen, right first time, right second time]
   back: missed questions as [type, level, number, star when due, times missed]   read: passages as [number, visits, right first time]
   log: one line a star, [days since begun, right first time, right second time, seconds]   comets: shooting stars caught   now: the star being played */
(function (root) {
  'use strict';
  var WF = root.WF, S = WF.star, sky = S.sky;
  S.TOTAL = sky.reduce(function (n, f) { return n + f.stars.length; }, 0);
  S.EACH = 16;
  S.fresh = function () { return { v: 1, lit: 0, figs: [], day: '', n: 0, per: 1, lean: 0, clock: false, begun: '', words: '', used: {}, type: {}, back: [], read: [], log: [], comets: 0, now: null }; };

  /* ---------- names, for the screens and the grown-ups' report ---------- */
  S.stops = { words: 'Words', numbers: 'Numbers', shapes: 'Shapes', letters: 'Letters', sentences: 'Sentences', reading: 'Reading' };
  S.names = { odd2: 'Two that do not belong', both: 'One word, two meanings', link: 'Word links', near2: 'Nearly the same', opp2: 'Opposites',
    join: 'Two words make one', hide: 'Hidden words', three: 'Three missing letters', fit: 'A letter to end and start', move: 'Move a letter', make: 'Words made from words', trim: 'Change a word by a rule',
    ncode: 'Number codes', lcode: 'Letter codes', lser: 'Letter patterns', llink: 'Letter pairs', lsum: 'Letters for numbers', bal: 'Balance the sum', nser: 'Number patterns', nrel: 'Number families', clue: 'Read the clues',
    spell: 'Spelling', punc: 'Punctuation', gram: 'The word that fits', verbs: 'Past and present', sound: 'Sounds the same', 'class': 'Kinds of word', build: 'Word building',
    's-next': 'What comes next', 's-like': 'Which one belongs', 's-odd': 'Odd one out', 's-pair': 'Picture links', 's-code': 'Shape codes', 's-grid': 'Finish the grid', 's-find': 'Find the hidden shape', 's-fold': 'Fold and punch', 's-turn': 'Turning', 's-mirror': 'Reflections', 's-cube': 'Cubes', 's-block': 'Blocks' };
  S.nameOf = function (id) { return S.names[id] || (/^word-/.test(id) ? 'Star words' : id === 'read' ? 'Reading' : S.types[id] ? S.areas[S.types[id].area] : id); };

  /* ---------- the record ---------- */
  var whole = function (x, top) { return typeof x === 'number' && isFinite(x) && x > 0 ? Math.min(Math.floor(x), top) : 0; };
  var isDay = function (x) { return typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x) ? x : ''; };
  /* No kind of question can be used this many times at one level in 960 stars, so a bigger number means damage. */
  var MOST = 1500, count = function (x, top) { return typeof x === 'number' && x >= 0 && x < top && x % 1 === 0; };
  /* A question written as [type, level, number]. Reading uses [read, passage, question] and star words use [word-..., 1, word]. */
  var isRef = function (q) {
    if (!Array.isArray(q) || typeof q[0] !== 'string') return false; if (q[0] === 'read') return count(q[1], S.passages().length) && count(q[2], 8);
    return /^word-(gap|mean|twin|anti)$/.test(q[0]) ? count(q[2], S.wordCount()) : !!(S.types[q[0]] || {}).make && count(q[1], 7) && q[1] > 0 && count(q[2], MOST);
  };
  function figOf(id) { return sky.filter(function (f) { return f.id === id; })[0]; }
  S.figOf = figOf;
  /* True when every file has arrived. When one is missing, the record is left exactly as it is (js/core.js) and the screens ask for the internet (js/app.js). */
  S.ready = function () {
    return ['words', 'groups', 'join1', 'spell', 'read1', 'read2', 'read3'].every(function (k) { return S.raw[k]; }) && ['m-gap', 's-next', 's-fold', 'clue'].every(function (id) { return S.types[id]; });
  };
  /* Copies only what is known and sensible, so a damaged save cannot stop the game. */
  S.clean = function (src) {
    if (!S.ready()) throw new Error('A Star Keeper file is missing');
    if (!src || typeof src !== 'object' || Array.isArray(src)) return null;
    var st = S.fresh(), k; st.lit = whole(src.lit, S.TOTAL); st.day = isDay(src.day); st.n = whole(src.n, 9); st.per = whole(src.per, 3) || 1; st.lean = src.lean === 1 || src.lean === -1 ? src.lean : 0; st.clock = src.clock === true; st.comets = whole(src.comets, 999); st.begun = isDay(src.begun);
    if (Array.isArray(src.figs)) src.figs.forEach(function (id) { if (typeof id === 'string' && figOf(id) && st.figs.indexOf(id) < 0) st.figs.push(id); });
    var room = st.figs.reduce(function (n, id) { return n + figOf(id).stars.length; }, 0); st.lit = Math.min(st.lit, room);
    st.words = typeof src.words === 'string' ? src.words.replace(/[^0-3]/g, '0').slice(0, S.wordCount()) : '';
    var part = function (o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; };
    for (k in part(src.used)) if (/^[a-z0-9-]{2,12}:[1-6]$/.test(k)) st.used[k] = whole(src.used[k], MOST);
    for (k in part(src.type)) if (/^[a-z0-9-]{2,12}$/.test(k) && Array.isArray(src.type[k])) { var t = src.type[k]; st.type[k] = [Math.max(1, whole(t[0], 6)), Math.max(-9, Math.min(9, Math.round(+t[1]) || 0)), whole(t[2], 99999), whole(t[3], 99999), whole(t[4], 99999)]; }
    if (Array.isArray(src.back)) st.back = src.back.filter(isRef).slice(0, 40).map(function (b) { return [b[0], b[1], b[2], whole(b[3], 9999), Math.max(1, whole(b[4], 9))]; });
    if (Array.isArray(src.read)) st.read = src.read.filter(function (r) { return Array.isArray(r) && S.passages()[r[0]]; }).slice(0, 400).map(function (r) { return [r[0], Math.max(1, whole(r[1], 2)), whole(r[2], 8)]; });
    if (Array.isArray(src.log)) st.log = src.log.filter(Array.isArray).slice(0, S.TOTAL).map(function (l) { return [whole(l[0], 9999), whole(l[1], 16), whole(l[2], 16), whole(l[3], 9999)]; });
    var w = src.now; if (w && Array.isArray(w.qs) && w.qs.length === S.EACH && w.qs.every(isRef) && S.place(st)) {
      st.now = { qs: w.qs.map(function (q) { return [q[0], q[1], q[2], q[3] ? 1 : 0, count(q[4], MOST) ? q[4] : -1]; }), at: whole(w.at, S.EACH), tries: w.tries ? 1 : 0, no: Array.isArray(w.no) ? w.no.filter(function (x) { return typeof x === 'number'; }).slice(0, 2) : [], got: Array.isArray(w.got) ? w.got.map(function (g) { return Math.max(1, whole(g, 3)); }).slice(0, S.EACH) : [], secs: whole(w.secs, 9999), ready: typeof w.ready === 'number' ? Math.max(-1, Math.min(S.EACH, Math.floor(w.ready))) : -1 };
      if (st.now.got.length !== st.now.at) st.now = null;
    }
    return st;
  };

  /* ---------- the sky ---------- */
  /* Where the next star goes: { fig, lit }. Null means it is time to choose a constellation. */
  S.place = function (st) { var left = st.lit; for (var i = 0; i < st.figs.length; i++) { var f = figOf(st.figs[i]); if (left < f.stars.length) return { fig: f, lit: left }; left -= f.stars.length; } return null; };
  S.whole = function (st) { var left = st.lit, o = []; st.figs.forEach(function (id) { var f = figOf(id); if (left >= f.stars.length) o.push(f); left -= f.stars.length; }); return o; };
  /* The constellations not yet chosen that are highest at 9 in the evening this month. */
  S.offer = function (st, day) {
    var d = new Date(day + 'T12:00'), m = (d.getMonth() + (d.getDate() - 15) / 30 + 12) % 12; function far(f) { var x = Math.abs(f.best - m); return Math.min(x, 12 - x); }
    return sky.filter(function (f) { return st.figs.indexOf(f.id) < 0; }).sort(function (a, b) { return far(a) - far(b) || sky.indexOf(a) - sky.indexOf(b); }).slice(0, 3);
  };
  S.choose = function (st, id) { if (!S.place(st) && figOf(id) && st.figs.indexOf(id) < 0) st.figs.push(id); };
  function days(a, b) { return a && b ? Math.max(0, Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 86400000)) : 0; }
  S.days = days;
  /* What can happen now: carry (a star is half done), end (every star is lit), rest (finished for today), choose (pick a constellation) or ready. */
  S.stage = function (st, day) { return st.now ? 'carry' : st.lit >= S.TOTAL ? 'end' : st.day === day && st.n >= st.per ? 'rest' : S.place(st) ? 'ready' : 'choose'; };

  /* ---------- levels ---------- */
  /* The highest level on offer grows with stars lit or with time, whichever is further on, so the questions keep up with a child's age.
     Words and shapes may go one level higher than numbers, because they do not wait for something to be taught at school. */
  S.top = function (st, day, id) { var x = Math.max(st.lit, days(st.begun, day)), hi = x < 240 ? 3 : x < 600 ? 5 : 6; return Math.max(2, Math.min(6, hi + st.lean + (id && S.types[id] && S.types[id].stop !== 'numbers' ? 1 : 0))); };
  function record(st, key) { return st.type[key] || (st.type[key] = [st.lit < 240 && st.lean < 1 ? 1 : 2, 0, 0, 0, 0]); }
  function levelKey(id) { var t = S.types[id]; return t && t.stop === 'numbers' ? 'a-' + t.area : id; }
  function levelOf(st, id, top) { var t = S.types[id], r = st.type[levelKey(id)], L = r ? r[0] : st.lit < 240 && st.lean < 1 ? 1 : 2; return Math.max(t.from, Math.min(t.to, top, L)); }
  /* Points move a level: one up for a question right first time, three down if it took a clue, five down if the answer had to be shown.
     Five points earn a harder level (three when a kind is new) and eight points lost bring an easier one, so about four in five should be right first time. */
  function move(r, how, top) {
    r[2]++; if (how === 1) r[3]++; if (how === 2) r[4]++; r[1] += how === 1 ? 1 : how === 2 ? -3 : -5;
    if (r[1] >= (r[2] <= 6 ? 3 : 5)) { if (r[0] < top) { r[0]++; r[1] = 0; } else r[1] = 5; } else if (r[1] <= -8) { r[0] = Math.max(1, r[0] - 1); r[1] = 0; }
  }

  /* ---------- choosing 16 questions ---------- */
  /* The next unused question of a type, at the nearest level that still has one. When every one has been used (years away), it starts again. */
  function take(st, id, L) {
    var t = S.types[id], order = [L], d, i, k; for (d = 1; d < 6; d++) order.push(L - d, L + d); order = order.filter(function (x) { return x >= t.from && x <= t.to; });
    for (i = 0; i < order.length; i++) { k = id + ':' + order[i]; if (S.get(id, order[i], st.used[k] || 0)) { st.used[k] = (st.used[k] || 0) + 1; return [id, order[i], st.used[k] - 1, 0, -1]; } }
    order.forEach(function (x) { st.used[id + ':' + x] = 0; }); for (i = 0; i < order.length; i++) if (S.get(id, order[i], 0)) { st.used[id + ':' + order[i]] = 1; return [id, order[i], 0, 0, -1]; } return null;
  }
  /* A kind of puzzle that is quite new comes with one to watch first. Plain number and grammar questions do not need it. */
  var PLAIN = { gram: 1, verbs: 1, sound: 1, build: 1, 'class': 1 };
  function shows(id) { return !PLAIN[id] && S.types[id].stop !== 'numbers'; }
  function load(st, id, share) { var r = st.type[id], seen = r ? r[2] : 0, weak = r && seen >= 6 && r[3] / seen < 0.6 ? 1.5 : 1; return seen / (weak * (share || 1)); }
  /* Picks kinds evenly, with more of any that are proving hard. At most "fresh" brand new kinds come in at once. */
  function kinds(st, pool, count, fresh, r, share) {
    var isNew = function (id) { return !st.type[id]; }, w = {}; pool.forEach(function (id) { w[id] = load(st, id, share && share[id]) + r.int(0, 90) / 100; });
    var fresher = pool.filter(isNew).slice(0, fresh), met = pool.filter(function (id) { return !isNew(id); }).sort(function (a, b) { return w[a] - w[b]; }).slice(0, count - fresher.length), out = fresher.concat(met), i = 0;
    while (out.length < count) out.push(out[i++ % Math.max(1, fresher.length || out.length)]); return out.sort(function (a, b) { return (isNew(b) ? 1 : 0) - (isNew(a) ? 1 : 0) || out.indexOf(a) - out.indexOf(b); });
  }
  /* At most one missed question comes back at each stop. Lists of words come back as they were. For anything made by rule, a new one of the same kind and level is better practice. */
  function returning(st, stop) {
    var due = st.back.filter(function (b) { var s = /^word-/.test(b[0]) ? 'words' : S.types[b[0]] ? S.types[b[0]].stop : ''; return s === stop && b[3] <= st.lit; }).sort(function (a, b) { return a[3] - b[3]; })[0]; if (!due) return null;
    if (/^word-/.test(due[0]) || S.types[due[0]].size) return [due[0], due[1], due[2], 1, -1]; var q = take(st, due[0], due[1]); if (!q) return null; due[1] = q[1]; due[2] = q[2]; q[3] = 1; return q;
  }
  var MATHS = [['calc', 'times', 'parts', 'time'], ['place', 'times', 'shape', 'puzzle'], ['calc', 'money', 'parts', 'data']];
  var FOURTH = ['odd2', 'both', 'link', 'near2', 'opp2', 'link', 'odd2'];
  S.TURN = 'letters sentences letters reading letters sentences letters reading sentences letters'.split(' ');
  var MAKING = ['join', 'fit', 'trim', 'hide', 'three', 'move', 'make'], CODES = ['lsum', 'nser', 'lser', 'bal', 'clue', 'lcode', 'nrel', 'llink', 'ncode'], SHAPES = ['s-next', 's-odd', 's-like', 's-find', 's-code', 's-turn', 's-mirror', 's-pair', 's-fold', 's-block', 's-grid', 's-cube'];
  var LINES = ['gram', 'class', 'verbs', 'sound', 'build'], SHARE = { gram: 1.13, 'class': 1.78, verbs: 0.96, sound: 1.22, build: 1.13 };

  function plan(st, day) {
    var n = st.lit, r = S.chance(S.seedOf('star' + n + st.begun)), qs = [];
    /* One question of a type at its level, and one to watch if she has not met the type before. */
    var one = function (id, first) { var L = levelOf(st, id, S.top(st, day, id)), eg = first && shows(id) && !st.type[id] ? take(st, id, L) : null, q = take(st, id, L); if (eg) q[4] = eg[2]; return q; };
    /* A question that comes back takes the place of one like it if it can, and never of today's word or of a brand new kind. */
    var stop = function (name, list) {
      var b = returning(st, name), spots = [0, 1, 2, 3].filter(function (i) { return list[i][4] < 0 && (name !== 'words' || i === 3); });
      if (b && spots.length) {
        var like = spots.filter(function (i) { return list[i][0] === b[0] || (name === 'numbers' && S.types[list[i][0]].area === S.types[b[0]].area); }), i = r.pick(like.length ? like : spots), k = list[i][0] + ':' + list[i][1];
        if (st.used[k] === list[i][2] + 1) st.used[k]--; list[i] = b;
      }
      qs = qs.concat(list);
    };
    var many = function (ids) { var met = {}; return ids.map(function (id) { var q = one(id, !met[id]); met[id] = 1; return q; }); };
    /* words: today's word, then two met earlier, then another kind of word question */
    stop('words', [['word-gap', 1, n, 0, -1], n < 3 ? ['word-mean', 1, n, 0, -1] : ['word-mean', 1, n - 3, 0, -1], [n % 2 ? 'word-twin' : 'word-anti', 1, n < 10 ? Math.max(0, n - (n > 4 ? 5 : 0)) : n - 10, 0, -1], one(FOURTH[n % 7], true)]);
    /* numbers: four different areas, and in each one the kind she has met least */
    stop('numbers', MATHS[n % 3].map(function (area) {
      var L = Math.min(S.top(st, day), (st.type['a-' + area] || [st.lit < 240 && st.lean < 1 ? 1 : 2])[0]), all = S.maths.filter(function (m) { return m.area === area; }).map(function (m) { return 'm-' + m.id; }), fits = all.filter(function (id) { return S.types[id].from <= L && S.types[id].to >= L; });
      return one(kinds(st, fits.length ? fits : all, 1, 1, r)[0]);
    }));
    stop('shapes', many(kinds(st, SHAPES, 4, 2, r)));
    var turn = S.TURN[n % 10];
    if (turn === 'letters') { var fresh = MAKING.filter(function (id) { return !st.type[id]; }).length ? 1 : 0; stop('letters', many(kinds(st, MAKING, 2, 1, r).concat(kinds(st, CODES, 2, fresh || 2, r)).sort(function (a, b) { return (st.type[a] ? 1 : 0) - (st.type[b] ? 1 : 0); }))); }
    else if (turn === 'sentences') stop('sentences', [one('spell', true), one('punc', true)].concat(kinds(st, LINES, 2, 2, r, SHARE).map(function (id) { return one(id); })));
    else {
      var last = st.read[st.read.length - 1], p; if (last && last[1] === 1) { last[1] = 2; p = last[0]; }
      else { var done = {}; st.read.forEach(function (x) { done[x[0]] = 1; }); var left = S.passages().map(function (x, i) { return i; }).filter(function (i) { return !done[i]; }), lately = st.read.slice(-3), got = lately.length ? lately.reduce(function (a, x) { return a + x[2]; }, 0) / (lately.length * 8) : 0.7; if (!left.length) { st.read = []; left = S.passages().map(function (x, i) { return i; }); } p = left[Math.max(0, Math.min(left.length - 1, Math.round((got - 0.5) * 14) + st.lean * 3, 7))]; st.read.push([p, 1, 0]); }
      var v = st.read[st.read.length - 1][1] === 2 ? 4 : 0; qs = qs.concat([0, 1, 2, 3].map(function (i) { return ['read', p, v + i, 0, -1]; }));
    }
    return qs;
  }
  /* What today's star may need, as [type, level, number]. The screens get these ready while the child is still looking at the sky, so a slow phone does not have to pause. */
  S.soon = function (st, day) {
    if (st.now) return st.now.qs.slice(st.now.at).filter(function (q) { return S.types[q[0]]; }).map(function (q) { return q.slice(0, 3); });
    var n = st.lit, areas = MATHS[n % 3], ids = SHAPES.concat(FOURTH[n % 7], S.TURN[n % 10] === 'letters' ? MAKING.concat(CODES) : [], S.maths.filter(function (m) { return areas.indexOf(m.area) > -1; }).map(function (m) { return 'm-' + m.id; }));
    return ids.map(function (id) { var L = levelOf(st, id, S.top(st, day, id)); return [id, L, st.used[id + ':' + L] || 0]; });
  };
  S.stopOf = function (i, n) { return i < 4 ? 'words' : i < 8 ? 'numbers' : i < 12 ? 'shapes' : S.TURN[n % 10]; };

  /* ---------- playing ---------- */
  S.begin = function (st, day) { if (S.stage(st, day) !== 'ready') return false; if (!st.begun) st.begun = day; st.now = { qs: plan(st, day), at: 0, tries: 0, no: [], got: [], secs: 0, ready: -1 }; return true; };
  /* The question on screen now. If a later version of the bank has lost it, another one of the same kind is found. */
  var shown = null;
  S.current = function (st) {
    var w = st.now, ref = w && w.qs[w.at]; if (!ref) return null; var key = ref.slice(0, 4).join(); if (shown && shown.key === key) return shown.q;
    var q = S.find(ref); if (!q && S.types[ref[0]]) { var other = take(st, ref[0], ref[1]); w.qs[w.at] = other; w.no = []; w.tries = 0; key = other.slice(0, 4).join(); q = S.find(other); } if (q && ref[3]) q = S.shuffled(q, st.lit); shown = { key: key, q: q }; return q;
  };
  /* The solved one to watch before a new kind of puzzle, or null. */
  S.example = function (st) { var ref = st.now.qs[st.now.at]; return ref[4] >= 0 ? S.get(ref[0], ref[1], ref[4]) || null : null; };
  S.isRight = function (q, picks) { return [].concat(q.a).slice().sort().join() === picks.slice().sort().join(); };
  /* Marks a choice. Returns 1 for right first time, 2 for right after a clue, 3 when the answer is shown, or 0 for a clue and another go. */
  S.answer = function (st, picks, secs, day) {
    var w = st.now, q = S.current(st), ok = S.isRight(q, picks), id = q.id[0], ref = w.qs[w.at]; w.secs += Math.max(0, Math.min(id === 'read' ? 240 : 120, Math.round(secs) || 0));
    if (!ok && !w.tries && q.o.length > 2) { w.tries = 1; w.no = q.kind === 'pick' || q.kind === 'part' ? picks.slice(0, 1) : []; return 0; }
    var how = ok ? (w.tries ? 2 : 1) : 3, top = S.top(st, day, id), word = /^word-/.test(id); w.got.push(how); w.at++; w.tries = 0; w.no = [];
    if (word) { move(record(st, 'word'), how, 1); var i = ref[2], stage = { gap: 1, mean: 2, twin: 3, anti: 3 }[id.slice(5)]; while (st.words.length <= i) st.words += '0'; if (how === 1 || (how === 2 && stage === 1)) st.words = st.words.slice(0, i) + Math.max(+st.words[i], stage) + st.words.slice(i + 1); }
    else if (id === 'read') { move(record(st, 'read'), how, 1); if (how === 1 && st.read.length) st.read[st.read.length - 1][2]++; }
    else { move(record(st, levelKey(id)), how, top); if (levelKey(id) !== id) { var k = record(st, id); k[2]++; if (how === 1) k[3]++; if (how === 2) k[4]++; } }
    /* A missed question is kept to come back in three to five stars, up to three times. */
    var same = function (b) { return b[0] === ref[0] && b[1] === ref[1] && b[2] === ref[2]; }, was = st.back.filter(same)[0];
    if (how === 1 || (how === 2 && was)) st.back = st.back.filter(function (b) { return !same(b); });
    else if (was) { was[3] = st.lit + 3 + st.lit % 3; if (++was[4] > 3) st.back = st.back.filter(function (b) { return !same(b); }); }
    else if (id !== 'read' && how === 3 && st.back.length < 40) st.back.push([ref[0], ref[1], ref[2], st.lit + 3 + w.at % 3, 1]);
    return how;
  };
  /* Lights the star. Returns { fig, star, whole } so the screen can say what happened. */
  S.finish = function (st, day) {
    var w = st.now, at = S.place(st); if (!w || w.at < S.EACH || !at) return null; var one = w.got.filter(function (g) { return g === 1; }).length, two = w.got.filter(function (g) { return g === 2; }).length;
    st.log.push([days(st.begun, day), one, two, Math.min(9999, w.secs)]); st.n = st.day === day ? st.n + 1 : 1; st.day = day; st.lit++; st.now = null; return { fig: at.fig, star: at.lit, whole: at.lit + 1 === at.fig.stars.length, one: one, two: two, left: S.EACH - one - two };
  };
})(typeof window !== 'undefined' ? window : globalThis);
