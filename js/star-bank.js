/* Star Keeper: the question bank. It turns the makers in js/star-maths.js, js/star-shapes.js, js/star-space.js and js/star-verbal.js
   into finished questions. S.get(type, level, number) always gives the same question for the same three things,
   so a question can be saved as three short values, counted, checked, and never shown twice by accident.
   A finished question: { id, stop, kind, q, art, o: choices, a: place of the right one (a list for "two" and "each"), hint, why, sol }. */
(function (root) {
  'use strict';
  var WF = root.WF, S = WF.star, types = S.types = {};

  /* chance that can be repeated: the same seed gives the same choices */
  function chance(seed) {
    var t = seed >>> 0;
    function u() { t = (t + 0x6D2B79F5) >>> 0; var x = Math.imul(t ^ t >>> 15, 1 | t); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }
    var r = {
      int: function (a, b) { a = Math.ceil(a); b = Math.floor(b); return a + Math.floor(u() * (b - a + 1)); }, pick: function (l) { return l[Math.floor(u() * l.length)]; },
      mix: function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(u() * (i + 1)), x = l[i]; l[i] = l[j]; l[j] = x; } return l; }, some: function (l, k) { return r.mix(l).slice(0, k); }
    };
    for (var i = 0; i < 4; i++) u(); return r;
  }
  function seedOf(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
  S.chance = chance; S.seedOf = seedOf;

  S.maths.forEach(function (m) { types['m-' + m.id] = { id: 'm-' + m.id, stop: 'numbers', area: m.area, from: m.from, to: m.to, make: m.make }; });
  S.shapes.forEach(function (m) { types['s-' + m.id] = { id: 's-' + m.id, stop: 'shapes', area: m.id, from: m.from, to: m.to, make: m.make }; });
  S.verbal.forEach(function (m) { types[m.id] = { id: m.id, stop: m.stop, area: m.id, from: m.from, to: m.to, make: m.make, size: m.size }; });

  /* ---------- finishing a question ---------- */
  function show(v) { return typeof v === 'number' ? S.n(v) : String(v); }
  /* A few more near misses for a plain number, an amount of money or a fraction, if a maker did not have enough. */
  function near(a) {
    var m = /^(−?)(£?)([\d,]+)(?:\.(\d+))?(| ?(?:cm|mm|m|km|kg|g|ml|l|°C|°|%|p|cm²|m²|cm³|m³))$/.exec(a), f = /^(\d+)\/(\d+)$/.exec(a), o = [];
    if (f) { var x = +f[1], y = +f[2]; [[x + 1, y], [x, y + 1], [x - 1, y], [x + 1, y + 1], [x, y + 2], [x + 2, y + 1]].forEach(function (z) { if (z[0] > 0 && z[0] * y !== x * z[1]) o.push(z[0] + '/' + z[1]); }); return o; }
    if (!m) return o; var d = m[4] ? m[4].length : 0, unit = Math.pow(10, -d), v = +(m[3].replace(/,/g, '') + (d ? '.' + m[4] : '')); if (m[2] && !d && v > 9) unit = 1;
    [1, -1, 2, -2, 10, -10, 3, -3].forEach(function (k) { var z = Math.round((v + k * unit) * 1e6) / 1e6; if (z > 0 || (z === 0 && !m[2] && !m[5])) { var s = z.toFixed(d).split('.'); o.push(m[1] + m[2] + s[0].replace(/\B(?=(\d{3})+$)/g, ',') + (d ? '.' + s[1] : '') + m[5]); } }); return o;
  }
  function finish(x, L, r, id) {
    if (!x) return null;
    var q = { id: id, kind: x.kind || 'pick', q: x.q, art: x.art || '', hint: x.hint, why: x.why, sol: x.sol || '', caps: !!x.caps, abc: !!x.abc, tall: !!x.tall, pics: !!x.pics }, i;
    if (x.word !== undefined) q.word = x.word;
    if (q.kind === 'part') { q.o = x.parts; q.a = x.at; return q; }
    if (q.kind === 'each') { q.sizes = [x.groups[0].length, x.groups[1].length]; q.o = x.groups[0].concat(x.groups[1]); q.a = [x.groups[0].indexOf(x.a[0]), q.sizes[0] + x.groups[1].indexOf(x.a[1])]; return q; }
    if (q.kind === 'two') { q.o = r.mix(x.w.concat(x.a)); q.a = x.a.map(function (v) { return q.o.indexOf(v); }).sort(); return q; }
    var need = L < 3 ? 3 : 4, minus = false, seen = {}, w = [], all;
    if (x.pics) { q.o = r.mix([x.a].concat(x.w.slice(0, need))); q.a = q.o.indexOf(x.a); return q; }
    var good = show(x.a); all = x.w.map(show); minus = /−/.test(x.q + x.art + good) || x.list; seen[good] = 1;
    var tidy = function (v) { if (w.length < need && !seen[v] && (minus || v.charAt(0) !== '−')) { seen[v] = 1; w.push(v); } };
    all.forEach(tidy); if (w.length < need && !x.list && !x.plain) near(good).forEach(tidy);
    if (w.length < (x.few ? 1 : 3)) return null;
    q.o = x.keep ? all.concat(good).filter(function (v, j, l) { return l.indexOf(v) === j; }).sort(function (a, b) { return x.q.indexOf(a) - x.q.indexOf(b); }) : x.sorted ? w.concat(good).sort() : r.mix(w.concat(good));
    q.a = q.o.indexOf(good); return q;
  }
  function face(v) { return typeof v === 'string' ? v : v.key; }
  /* What makes a question different from the others of its type. */
  function print(x) { return x.q + '|' + (x.art || '') + '|' + (x.kind === 'part' ? x.parts.join('/') : x.kind === 'each' || x.kind === 'two' ? [].concat(x.a).sort().join() : x.pics ? x.a.key : show(x.a)); }
  function fullPrint(q) { var o = q.o.map(face); return q.q + '|' + q.art + '|' + o[q.a] + '|' + o.sort().join('/'); }

  /* ---------- the bank ---------- */
  var made = {};
  /* Levels that are known to run out. Without this list the bank would search for a long time before it gave up, and a phone would pause. test.html checks the numbers. */
  S.full = { 's-turn:1': 72, 's-fold:1': 96, 's-fold:6': 264, 's-mirror:1': 170, 's-block:1': 102, 's-block:2': 297, 'm-clock:1': 132 };
  function open(id, L) {
    var k = id + ':' + L, t = types[id]; if (made[k]) return made[k];
    var b = made[k] = { seeds: [], seen: {}, next: 0, dry: 0, order: null }; if (t.size) { var o = []; for (var i = 0, n = t.size(L); i < n; i++) o.push(i); b.order = chance(seedOf('order' + k)).mix(o); } return b;
  }
  /* One question, or null if this level has no more. */
  S.get = function (id, L, num) {
    var t = types[id], b, seed, x; if (!t || L < t.from || L > t.to || num < 0 || num >= S.full[id + ':' + L]) return null; b = open(id, L);
    if (b.order) { if (num >= b.order.length) return null; var r1 = chance(seedOf(id + ':' + L + ':' + num)); return finish(t.make(L, r1, b.order[num]), L, r1, [id, L, num]); }
    while (b.seeds.length <= num) {
      if (b.dry > 400) return null; seed = seedOf(id + ':' + L + ':s' + b.next++); var r = chance(seed); x = t.make(L, r); if (!x) { b.dry++; continue; }
      /* Questions such as "Which is the largest?" share their words and often their answers. When new answers run short, a new set of choices is enough. */
      var loose = x.list && b.dry > 40, key = print(x), done = !loose && b.seen[key] ? null : finish(x, L, r, 0), all = x.list && done && fullPrint(done); if (!done || b.seen[all]) { b.dry++; continue; }
      b.seen[key] = 1; if (all) b.seen[all] = 1; b.dry = loose ? 41 : 0; b.seeds.push(seed);
    }
    var r2 = chance(b.seeds[num]); return finish(t.make(L, r2), L, r2, [id, L, num]);
  };
  /* How many questions there are of one type at one level, counting no further than "most". */
  S.count = function (id, L, most) { var t = types[id]; if (L < t.from || L > t.to) return 0; if (t.size) return t.size(L); var i = 0; while (i < most && S.get(id, L, i)) i++; return i; };
  /* One question on its own, outside the numbered ones. Shooting stars use these. The same tag always gives the same question. */
  S.extra = function (id, L, tag) { var t = types[id], i, r, x, q; for (i = 0; i < 60; i++) { r = chance(seedOf(tag + ':' + i)); x = t.make(L, r, t.size ? r.int(0, t.size(L) - 1) : 0); q = x && finish(x, L, r, [id, L, -1]); if (q) return q; } return null; };
  /* star words and reading use their own numbers */
  S.askStar = function (kind, ref) { var r = chance(seedOf('word:' + kind + ':' + ref)), x = S.askWord(kind, ref, r), q = finish(x, 1, r, ['word-' + kind, 1, ref]); return q; };
  S.askRead = function (p, i) { var x = S.passages()[p].qs[i], r = chance(seedOf('read:' + p + ':' + i)), q = finish({ q: x.q, a: x.a, w: x.w, hint: 'Look back at the passage. Find the part that tells you.', why: x.why, tall: true }, 1, r, ['read', p, i]); return q; };
  /* The same question with its choices in a new order, for one that has come back. Choices with a set order stay put. */
  S.shuffled = function (q, turn) {
    if (q.kind !== 'pick' || q.id[0] === 'hide' || q.id[0] === 'lsum') return q; var r = chance(seedOf('again' + q.id.join() + turn)), order = r.mix(q.o.map(function (x, i) { return i; })), n = {}, k; for (k in q) n[k] = q[k];
    n.o = order.map(function (i) { return q.o[i]; }); n.a = order.indexOf(q.a); return n;
  };
  S.find = function (id) { return /^word-/.test(id[0]) ? S.askStar(id[0].slice(5), id[2]) : id[0] === 'read' ? S.askRead(id[1], id[2]) : S.get(id[0], id[1], id[2]); };
})(typeof window !== 'undefined' ? window : globalThis);
