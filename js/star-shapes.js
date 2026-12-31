/* Star Keeper: picture questions about patterns (what comes next, what belongs, codes, grids, the odd one out).
   A figure is described by a few words, and the same description is used to draw it, to compare it with another
   and to say it aloud: { s: shape, z: size 0 to 2, f: fill, r: turn, w: outline, i: { s, f } shape inside, n: dots below, p: place of a small ball }.
   Every maker builds the right answer from its rule. The wrong ones are then checked: each must break the rule and look different.
   Each maker is add(id, first level, last level, function (L, r) {...}) and returns the same kind of thing as js/star-maths.js, but the answers are pictures. */
(function (root) {
  'use strict';
  var WF = root.WF, S = WF.star = WF.star || {}, list = S.shapes = [], INK = '#2b2118';
  function add(id, from, to, make) { list.push({ id: id, from: from, to: to, make: make }); }

  /* ---------- drawing ---------- */
  function ring(k, start, rad) { var o = []; for (var i = 0; i < k; i++) { var a = (start + i * 360 / k) * Math.PI / 180, q = typeof rad === 'number' ? rad : rad[i % 2]; o.push([q * Math.cos(a), q * Math.sin(a)]); } return o; }
  function curve(k, f) { var o = []; for (var i = 0; i <= k; i++) o.push(f(i / k)); return o; }
  /* p: corners, t: the turn after which it looks the same, n: number of straight sides (0 if it has a curve) */
  var SH = {
    circle: { t: 0, n: 0 }, triangle: { p: ring(3, -90, 1.14), t: 120, n: 3 }, square: { p: [[-.86, -.86], [.86, -.86], [.86, .86], [-.86, .86]], t: 90, n: 4 },
    pentagon: { p: ring(5, -90, 1.04), t: 72, n: 5 }, hexagon: { p: ring(6, -90, 1.02), t: 60, n: 6 }, star: { p: ring(10, -90, [1.14, .48]), t: 72, n: 10 },
    cross: { p: [[-.34, -1], [.34, -1], [.34, -.34], [1, -.34], [1, .34], [.34, .34], [.34, 1], [-.34, 1], [-.34, .34], [-1, .34], [-1, -.34], [-.34, -.34]], t: 90, n: 12 },
    diamond: { p: [[0, -1.12], [.68, 0], [0, 1.12], [-.68, 0]], t: 180, n: 4 }, rectangle: { p: [[-1.05, -.56], [1.05, -.56], [1.05, .56], [-1.05, .56]], t: 180, n: 4 },
    trapezium: { p: [[-.48, -.66], [.48, -.66], [1.06, .66], [-1.06, .66]], t: 360, n: 4 }, arrow: { p: [[0, -1.12], [.82, -.2], [.32, -.2], [.32, 1.04], [-.32, 1.04], [-.32, -.2], [-.82, -.2]], t: 360, n: 7 },
    corner: { p: [[-.86, -.9], [.9, .86], [-.86, .86]], t: 360, n: 3, say: 'right-angled triangle' }, ell: { p: [[-.8, -1], [-.12, -1], [-.12, .34], [.8, .34], [.8, 1], [-.8, 1]], t: 360, n: 6, say: 'L shape' },
    semicircle: { p: curve(18, function (u) { var a = Math.PI * (1 + u); return [1.06 * Math.cos(a), .5 + 1.06 * Math.sin(a)]; }), t: 360, n: 0 },
    heart: { p: curve(30, function (u) { var a = 2 * Math.PI * u; return [.98 * Math.pow(Math.sin(a), 3), -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15.5]; }), t: 360, n: 0 },
    drop: { p: curve(26, function (u) { var a = Math.PI * 2 * u; return [.78 * Math.sin(a) * Math.pow(Math.sin(a / 2), 1.4), -1.1 * Math.cos(a) + .06]; }), t: 360, n: 0, say: 'teardrop' },
    moon: { p: curve(16, function (u) { var a = Math.PI * (.5 + u); return [.45 + 1.05 * Math.cos(a), 1.05 * Math.sin(a)]; }).concat(curve(16, function (u) { var a = Math.PI * (1.5 - u); return [.45 + .5 * Math.cos(a), 1.05 * Math.sin(a)]; })), t: 360, n: 0, say: 'crescent moon' },
    house: { p: [[0, -1.04], [.92, -.16], [.92, .9], [-.92, .9], [-.92, -.16]], t: 360, n: 5, say: 'house shape' }
  };
  var PLAIN = ['circle', 'triangle', 'square', 'pentagon', 'hexagon', 'star', 'cross', 'diamond'], TURN = ['arrow', 'corner', 'ell', 'semicircle', 'heart', 'drop', 'moon', 'house', 'trapezium'], HOLD = ['circle', 'triangle', 'square', 'pentagon', 'hexagon', 'diamond', 'house'], TINY = ['circle', 'triangle', 'square', 'star', 'cross', 'diamond'], SIDED = ['triangle', 'square', 'pentagon', 'hexagon', 'diamond', 'house', 'rectangle'];
  var FILLS = ['white', 'black', 'grey', 'striped', 'spotted'], PAINT = { white: '#fff', black: INK, grey: '#a3a3a3', striped: 'url(#sk-stripe)', spotted: 'url(#sk-spot)' }, SIZE = [19, 28, 39], SIZES = ['small', 'medium', 'large'], PLACE = ['at the top', 'at the top right', 'on the right', 'at the bottom right', 'at the bottom', 'at the bottom left', 'on the left', 'at the top left'];
  /* The two patterns are drawn once on the page and used by every picture. */
  S.defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><pattern id="sk-stripe" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#fff"/><rect width="3.4" height="9" fill="' + INK + '"/></pattern><pattern id="sk-spot" width="11" height="11" patternUnits="userSpaceOnUse"><rect width="11" height="11" fill="#fff"/><circle cx="5.5" cy="5.5" r="2.7" fill="' + INK + '"/></pattern></defs></svg>';
  function part(name, cx, cy, k, turn, fill, line) {
    var m = ' fill="' + PAINT[fill] + '" stroke="' + INK + '" stroke-width="' + (line === 'thick' ? 7 : 3) + '"' + (line === 'dashed' ? ' stroke-dasharray="8 6"' : '') + ' stroke-linejoin="round"/>';
    if (name === 'circle') return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (k * .98).toFixed(1) + '"' + m;
    var a = (turn || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return '<polygon points="' + SH[name].p.map(function (p) { return (cx + k * (p[0] * c - p[1] * s)).toFixed(1) + ',' + (cy + k * (p[0] * s + p[1] * c)).toFixed(1); }).join(' ') + '"' + m;
  }
  function spot(p) { var a = p * Math.PI / 4, far = p % 2 ? 53 : 41; return [(50 + far * Math.sin(a)).toFixed(1), (50 - far * Math.cos(a)).toFixed(1)]; }
  function draw(g) {
    var hasDots = g.n !== undefined, hasBall = g.p !== undefined, k = SIZE[g.z === undefined ? 1 : g.z] * (hasDots ? .88 : hasBall ? .74 : 1), cy = hasDots ? 42 : 50, b = part(g.s, 50, cy, k, g.r, g.f || 'white', g.w), i;
    if (g.i) b += part(g.i.s, 50, cy + (g.s === 'triangle' && !(g.r % 360) ? 1 : g.s === 'house' ? k * .1 : 0), k * .4, 0, g.i.f, 0);
    if (hasDots) for (i = 0; i < g.n; i++) b += '<circle cx="' + (50 + (i - (g.n - 1) / 2) * 15) + '" cy="91" r="5.6" fill="' + INK + '"/>';
    if (hasBall) { var q = spot(g.p); b += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" fill="' + INK + '"/>'; }
    return b;
  }
  /* What a figure looks like, as a short code. Two figures with the same code look the same. */
  function look(g) { var t = SH[g.s].t; return [g.s, g.z === undefined ? 1 : g.z, g.f || 'white', t ? ((g.r || 0) % t + t) % t : 0, g.w || '', g.i ? g.i.s + g.i.f : '', g.n === undefined ? '' : g.n, g.p === undefined ? '' : g.p].join('|'); }
  function tell(g) {
    var t = SH[g.s], o = (g.z === undefined ? '' : SIZES[g.z] + ' ') + (g.f || 'white') + ' ' + (t.say || g.s), turn = t.t ? ((g.r || 0) % t.t + t.t) % t.t : 0;
    if (turn) o += ' turned ' + turn + '° clockwise';
    if (g.w) o += ' with a ' + g.w + ' outline';
    if (g.i) o += ', with a small ' + g.i.f + ' ' + g.i.s + ' inside';
    if (g.n !== undefined) o += ', ' + (g.n ? g.n + (g.n === 1 ? ' dot' : ' dots') : 'no dots') + ' below';
    if (g.p !== undefined) o += ', with a ball ' + PLACE[g.p];
    return o;
  }
  function pic(inner, w, h, label, max) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '"' + (max ? ' style="max-width:' + max + 'px"' : '') + '>' + inner + '</svg>'; }
  function tile(g) { return { svg: pic(draw(g), 100, 100, tell(g)), say: tell(g), key: look(g) }; }
  function frame(x, y, inner, blank) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="1" y="1" width="98" height="98" rx="7" fill="' + (blank ? '#fff4cc' : '#fff') + '" stroke="' + INK + '" stroke-width="2"' + (blank ? ' stroke-dasharray="6 5"' : '') + '/>' + inner + '</g>'; }
  var ASK = '<text x="50" y="67" font-size="48" font-weight="700" text-anchor="middle" fill="' + INK + '">?</text>';
  /* A row of figures. An empty place is shown as a question mark. */
  function row(figs) { return pic(figs.map(function (g, i) { return frame(i * 106, 0, g ? draw(g) : ASK, !g); }).join(''), figs.length * 106 - 6, 100, figs.map(function (g, i) { return (i + 1) + ': ' + (g ? tell(g) : 'question mark'); }).join('. ') + '.', figs.length * 104); }
  function copy(g) { var o = {}; for (var k in g) o[k] = k === 'i' && g.i ? { s: g.i.s, f: g.i.f } : g[k]; return o; }
  S.fig = { SH: SH, INK: INK, PAINT: PAINT, FILLS: FILLS, part: part, draw: draw, tell: tell, look: look, tile: tile, pic: pic, frame: frame, row: row, ask: ASK };

  /* Picks k wrong pictures from a list: each must look different from the answer and from each other. */
  function wrong(good, tries, k, bad) {
    var seen = [look(good)], o = [];
    tries.forEach(function (g) { if (o.length < k && g && seen.indexOf(look(g)) < 0 && (!bad || bad(g))) { seen.push(look(g)); o.push(tile(g)); } });
    return o;
  }

  /* ---------- 1. What comes next? ---------- */
  /* Each strand changes one thing along the row. at(g, i) sets it for box i. off(g) gives near misses. */
  function strand(kind, L, r, short) {
    var c, a, st, up;
    if (kind === 'turn') { st = r.pick(L < 3 ? [90, -90] : [45, -45, 90, -90]); a = r.int(0, 3) * 90; return { at: function (g, i) { g.r = a + st * i; }, off: function (g) { return [g.r - st, g.r + st, g.r + 180].map(function (x) { var h = copy(g); h.r = x; return h; }); }, say: 'It makes ' + (Math.abs(st) === 90 ? 'a quarter turn' : 'half of a quarter turn') + (st > 0 ? ' clockwise' : ' anticlockwise') + ' each time.' }; }
    if (kind === 'dots') { up = r.int(0, L > 4 ? 2 : 1); a = up === 2 ? r.int(1, 2) : r.int(1, 2); var N = up === 2 ? [0, 2, 1, 3, 2, 4] : up ? [0, 1, 2, 3, 4, 5] : [4, 3, 2, 1, 0]; return { at: function (g, i) { g.n = a + N[i]; }, off: function (g) { return [1, -1, 2, -2].map(function (x) { var h = copy(g); h.n = g.n + x; return h.n > 0 && h.n < 7 ? h : null; }); }, say: up === 2 ? 'The dots go up by two, then down by one.' : up ? 'There is one more dot each time.' : 'There is one dot fewer each time.' }; }
    if (kind === 'fill') { c = r.some(FILLS, L < 3 || short ? 2 : r.int(2, 3)); return { at: function (g, i) { g.f = c[i % c.length]; }, off: function (g) { return c.concat(r.mix(FILLS)).filter(function (x) { return x !== g.f; }).map(function (x) { var h = copy(g); h.f = x; return h; }); }, say: 'The colours go ' + c.join(', ') + ', then start again.' }; }
    if (kind === 'size') { c = short || L < 3 ? r.pick([[0, 2], [2, 0]]) : r.pick([[0, 2], [2, 0], [0, 1, 2], [2, 1, 0]]); return { at: function (g, i) { g.z = c[i % c.length]; }, off: function (g) { return [0, 1, 2].filter(function (x) { return x !== g.z; }).map(function (x) { var h = copy(g); h.z = x; return h; }); }, say: 'The sizes go ' + c.map(function (x) { return SIZES[x]; }).join(', ') + ', then start again.' }; }
    if (kind === 'ball') { st = r.pick(L < 3 ? [2, -2] : L < 5 ? [1, -1, 2, -2] : [1, -1, 2, -2, 3, -3]); a = r.int(0, 7); return { at: function (g, i) { g.p = ((a + st * i) % 8 + 8) % 8; }, off: function (g) { return [st, -st, 4, 1, -1].map(function (x) { var h = copy(g); h.p = ((g.p + x) % 8 + 8) % 8; return h; }); }, say: 'The ball moves ' + ['', 'one place', 'two places', 'three places'][Math.abs(st)] + ' round' + (st > 0 ? ' clockwise' : ' anticlockwise') + ' each time.' }; }
    if (kind === 'shape') { c = r.some(PLAIN, L < 3 || short ? 2 : r.int(2, 3)); return { at: function (g, i) { g.s = c[i % c.length]; }, off: function (g) { return c.concat(r.mix(PLAIN)).filter(function (x) { return x !== g.s; }).map(function (x) { var h = copy(g); h.s = x; return h; }); }, say: 'The shapes go ' + c.join(', ') + ', then start again.' }; }
    if (kind === 'inside') { c = r.some(TINY, short ? 2 : r.int(2, 3)); return { at: function (g, i) { g.i = { s: c[i % c.length], f: g.i ? g.i.f : 'black' }; }, off: function (g) { return c.concat(r.mix(TINY)).filter(function (x) { return x !== g.i.s; }).map(function (x) { var h = copy(g); h.i.s = x; return h; }); }, say: 'The shapes inside go ' + c.join(', ') + ', then start again.' }; }
    if (kind === 'colour') { c = r.some(['white', 'black', 'grey'], short ? 2 : r.int(2, 3)); return { at: function (g, i) { g.i = { s: g.i ? g.i.s : 'circle', f: c[i % c.length] }; }, off: function (g) { return ['white', 'black', 'grey'].filter(function (x) { return x !== g.i.f; }).map(function (x) { var h = copy(g); h.i.f = x; return h; }); }, say: 'The shape inside goes ' + c.join(', ') + ', then starts again.' }; }
    /* line */ c = r.mix(['', 'dashed']); return { at: function (g, i) { if (c[i % 2]) g.w = c[i % 2]; else delete g.w; }, off: function (g) { var h = copy(g); if (h.w) delete h.w; else h.w = 'dashed'; return [h]; }, say: 'The outline changes between solid and dashed.' };
  }
  /* Which strands can be used together. */
  function choose(L, r, k) {
    var o = [], left = r.mix(['turn', 'dots', 'fill', 'size', 'ball', 'shape'].concat(L > 2 ? ['inside', 'line', 'colour'] : []));
    while (o.length < k && left.length) { var x = left.shift(), has = function (y) { return o.indexOf(y) > -1; };
      if ((x === 'turn' && (has('shape') || has('inside') || has('colour'))) || ((x === 'shape' || x === 'inside' || x === 'colour') && has('turn')) || (x === 'dots' && has('ball')) || (x === 'ball' && has('dots')) || (x === 'shape' && (has('inside') || has('colour'))) || ((x === 'inside' || x === 'colour') && has('shape')) || (x === 'size' && has('ball')) || (x === 'ball' && has('size')) || (x === 'colour' && has('fill')) || (x === 'fill' && has('colour'))) continue;
      o.push(x); }
    return o;
  }
  function start(r, kinds) {
    var has = function (y) { return kinds.indexOf(y) > -1; }, g = { s: has('turn') ? r.pick(TURN) : has('inside') || has('colour') ? r.pick(HOLD) : r.pick(PLAIN), z: r.pick([1, 2]), f: r.pick(FILLS) };
    if (has('inside') || has('colour')) { g.z = 2; g.i = { s: r.pick(TINY), f: 'black' }; if (g.f === 'black' && !has('fill')) g.f = 'white'; }
    if (has('ball')) g.z = 2;
    return g;
  }
  /* Black on black cannot be seen, and a dashed outline is hard to see on a dark or busy shape, so those are never used. */
  function clear(g) { if (g.w === 'dashed' && (g.f === 'black' || g.f === 'spotted' || (g.f === 'striped' && (!g.z || g.s === 'star' || g.s === 'cross')))) return false; return !g.i || (g.i.f !== g.f && !(g.i.f === 'black' && g.f === 'spotted') && !(g.f === 'striped' && g.i.f === 'striped')); }
  add('next', 1, 6, function (L, r) {
    for (var go = 0; go < 60; go++) {
      var k = [1, 2, 2, 3, 3, 4][L - 1], kinds = choose(L, r, k), gone = L < 5 ? 4 : r.int(1, 4), st = kinds.map(function (x) { return strand(x, L, r, gone === 2); }), g0 = start(r, kinds), figs = [], i;
      for (i = 0; i < 5; i++) { var g = copy(g0); st.forEach(function (s) { s.at(g, i); }); figs.push(g); }
      if (kinds.length < k || !figs.every(clear)) continue;
      var good = figs[gone], ones = [], twos = []; st.forEach(function (s) { var x = s.off(good).filter(Boolean); ones.push(x); });
      st.forEach(function (s, j) { if (j) ones[0].slice(0, 2).forEach(function (h) { s.off(h).filter(Boolean).slice(0, 1).forEach(function (m) { twos.push(m); }); }); });
      var tries = []; for (i = 0; i < 4; i++) ones.forEach(function (x) { if (x[i]) tries.push(x[i]); });
      var w = wrong(good, tries.slice(0, L < 3 ? 3 : 3).concat(twos, tries.slice(3)), L < 3 ? 3 : 4, clear);
      if (w.length < (L < 3 ? 3 : 4)) continue;
      return { q: gone === 4 ? 'What comes next?' : 'Which picture is missing from the row?', art: row(figs.map(function (x, j) { return j === gone ? null : x; })), a: tile(good), w: w, pics: true, hint: st.length > 1 ? 'More than one thing is changing. Follow one of them at a time.' : 'What changes from each box to the next?', why: st.map(function (s) { return s.say; }).join(' ') };
    }
  });

  /* ---------- properties, used by "belongs", "odd one out" and "code" ---------- */
  var WORD = { s: 'shape', f: 'fill', z: 'size', w: 'outline', is: 'shape inside', 'if': 'colour inside', n: 'number of dots', r: 'way it points', p: 'place of the ball' };
  function props(g) {
    var t = SH[g.s], o = { s: g.s, f: g.f, z: g.z, w: g.w || 'solid', is: g.i ? g.i.s : null, 'if': g.i ? g.i.f : null, n: g.n === undefined ? null : g.n, p: g.p === undefined ? null : g.p, r: t.t === 360 ? ((g.r || 0) % 360 + 360) % 360 : null };
    o.sides = t.n; o.curved = t.n === 0;
    o.twin = g.i ? g.i.s === g.s : null;
    o.count = g.n !== undefined && t.n && t.n < 8 ? g.n === t.n : null;
    o.even = g.n !== undefined ? g.n % 2 === 0 : null;
    o.point = g.p !== undefined && t.t === 360 ? (((g.r || 0) / 45) % 8 + 8) % 8 === g.p : null;
    return o;
  }
  var RULES = {
    s: function (v) { return 'They are all ' + (SH[v].say || v).replace(/^(.*)$/, '$1s').replace('crosss', 'crosses').replace('house shapes', 'house shapes') + '.'; }, f: function (v) { return 'They are all ' + v + '.'; }, z: function (v) { return 'They are all ' + SIZES[v] + '.'; }, w: function (v) { return 'They all have a ' + v + ' outline.'; },
    is: function (v) { return 'They all have a ' + v + ' inside.'; }, 'if': function (v) { return 'The shape inside is always ' + v + '.'; }, n: function (v) { return 'They all have ' + v + (v === 1 ? ' dot.' : ' dots.'); }, r: function () { return 'They all point the same way.'; },
    twin: function () { return 'The shape inside is the same as the shape outside.'; }, count: function () { return 'The number of dots is the same as the number of sides.'; }, even: function (v) { return v ? 'The number of dots is always even.' : 'The number of dots is always odd.'; }, point: function () { return 'The arrow always points at the ball.'; }
  };
  /* A chance figure that has the parts in "use". */
  function any(r, use, fix) {
    var g = { s: r.pick(use.point ? ['arrow'] : use.r ? ['arrow', 'house', 'drop'] : use.i ? HOLD : use.count ? SIDED : PLAIN), z: r.int(use.i ? 1 : 0, 2), f: r.pick(FILLS) };
    if (use.point) { g.r = r.int(0, 7) * 45; g.p = r.int(0, 7); g.z = 2; }
    if (use.r) g.r = r.int(0, 3) * 90;
    if (use.w && r.int(0, 1)) g.w = 'dashed';
    if (use.i) g.i = { s: r.pick(use.twin ? ['circle', 'triangle', 'square', 'diamond'] : TINY), f: r.pick(['white', 'black', 'grey']) };
    if (use.twin) g.s = r.pick(['circle', 'triangle', 'square', 'diamond']);
    if (use.n) g.n = r.int(use.count ? 3 : 1, 6);
    for (var k in fix) { var v = fix[k]; if (k === 'is') g.i.s = v; else if (k === 'if') g.i.f = v; else if (k === 'w') { if (v === 'dashed') g.w = v; else delete g.w; } else if (k === 'twin') { if (v) g.i.s = g.s; } else if (k === 'count') { if (v) g.n = SH[g.s].n; } else if (k === 'even') { g.n = v ? r.pick([2, 4, 6]) : r.pick([1, 3, 5]); } else if (k === 'point') { if (v) g.p = (g.r / 45) % 8; } else g[k] = v; }
    return g;
  }
  function plan(L, r) { /* which properties make the rule, and which parts every figure has */
    var P = [
      [[['s'], {}], [['f'], {}], [['n'], { n: 1 }], [['s'], { n: 1 }]],
      [[['f'], { n: 1 }], [['w'], { w: 1 }], [['is'], { i: 1 }], [['z'], { w: 1 }], [['n'], { n: 1, w: 1 }], [['r'], { r: 1 }]],
      [[['s', 'f'], { w: 1 }], [['if', 'is'], { i: 1 }], [['f', 'n'], { n: 1 }], [['f', 'w'], { w: 1 }], [['r', 'f'], { r: 1 }], [['twin'], { i: 1, twin: 1 }]],
      [[['twin'], { i: 1, twin: 1, w: 1 }], [['count'], { n: 1, count: 1 }], [['s', 'f', 'n'], { n: 1 }], [['is', 'if', 'w'], { i: 1, w: 1 }], [['even'], { n: 1, w: 1 }]],
      [[['twin', 'if'], { i: 1, twin: 1, w: 1 }], [['count', 'f'], { n: 1, count: 1, w: 1 }], [['even', 'f'], { n: 1, w: 1 }], [['point'], { point: 1, w: 1 }], [['is', 'if', 'n'], { i: 1, n: 1 }]],
      [[['twin', 'w'], { i: 1, twin: 1, w: 1, n: 1 }], [['count', 'w'], { n: 1, count: 1, w: 1 }], [['even', 'is'], { n: 1, i: 1, w: 1 }], [['point', 'f'], { point: 1, w: 1 }], [['twin', 'even'], { i: 1, twin: 1, n: 1, w: 1 }]]];
    return r.pick(P[L - 1]);
  }
  function fixed(keys, r, use) { /* a value for each property in the rule */
    var o = {}; keys.forEach(function (k) { o[k] = k === 's' ? r.pick(use.count ? SIDED : PLAIN) : k === 'f' ? r.pick(FILLS) : k === 'z' ? r.int(0, 2) : k === 'w' ? r.pick(['solid', 'dashed']) : k === 'is' ? r.pick(TINY) : k === 'if' ? r.pick(['white', 'black', 'grey']) : k === 'n' ? r.int(1, 6) : k === 'r' ? r.int(0, 3) * 90 : k === 'even' ? !!r.int(0, 1) : true; }); return o;
  }
  function fits(g, rule) { var p = props(g); for (var k in rule) if (p[k] !== rule[k]) return false; return true; }
  function make(r, use, rule, ok) { for (var i = 0; i < 80; i++) { var g = any(r, use, rule); if (clear(g) && fits(g, rule) && (!ok || ok(g))) return g; } return null; }
  /* breaks one property of the rule and keeps the others */
  function slip(r, use, rule, key) {
    for (var i = 0; i < 80; i++) { var keep = {}; for (var k in rule) if (k !== key) keep[k] = rule[k]; var g = any(r, use, keep); if (key === 'twin' && g.i.s === g.s) continue; if (clear(g) && fits(g, keep) && !fits(g, rule)) return g; } return null;
  }
  function reasons(rule) { return Object.keys(rule).map(function (k) { return RULES[k](rule[k]); }).join(' '); }

  /* ---------- 2. Which one belongs? ---------- */
  add('like', 1, 6, function (L, r) {
    for (var go = 0; go < 80; go++) {
      var P = plan(L, r), use = P[1], rule = fixed(P[0], r, use), ex = [], seen = [], i, g;
      for (i = 0; i < 40 && ex.length < 3; i++) { g = make(r, use, rule); if (g && seen.indexOf(look(g)) < 0) { seen.push(look(g)); ex.push(g); } }
      if (ex.length < 3) continue;
      /* everything the three pictures share */
      var ps = ex.map(props), common = {}; for (var k in ps[0]) if (ps[0][k] !== null && ps[1][k] === ps[0][k] && ps[2][k] === ps[0][k]) common[k] = ps[0][k];
      if (!use.w) delete common.w;
      var extra = Object.keys(common).filter(function (x) { return !(x in rule) && !(x === 'sides' && 's' in rule) && !(x === 'curved' && 's' in rule) && !(x === 'even' && ('n' in rule)); });
      if (extra.length) continue;
      var good = make(r, use, rule, function (h) { return seen.indexOf(look(h)) < 0 && fits(h, common); }); if (!good) continue;
      var keys = Object.keys(rule), tries = []; for (i = 0; i < 14; i++) tries.push(slip(r, use, rule, keys[i % keys.length]));
      var w = wrong(good, tries, L < 3 ? 3 : 4, function (h) { return seen.indexOf(look(h)) < 0 && !fits(h, rule); });
      if (w.length < (L < 3 ? 3 : 4)) continue;
      return { q: 'These three pictures are alike in some way. Which picture below belongs with them?', art: row(ex), a: tile(good), w: w, pics: true, hint: 'Look for what all three have. Something that only two of them have does not count.', why: reasons(rule) };
    }
  });

  /* ---------- 3. Odd one out ---------- */
  add('odd', 1, 6, function (L, r) {
    for (var go = 0; go < 200; go++) {
      var P = plan(L, r), use = P[1], rule = fixed(P[0].slice(0, 1), r, use), n = L < 3 ? 3 : 4, figs = [], seen = [], i, g;
      for (i = 0; i < 40 && figs.length < n; i++) { g = make(r, use, rule); if (g && seen.indexOf(look(g)) < 0) { seen.push(look(g)); figs.push(g); } }
      if (figs.length < n) continue;
      var bad = slip(r, use, rule, Object.keys(rule)[0]); if (!bad || seen.indexOf(look(bad)) > -1) continue;
      /* No other property may point to a different picture. */
      var all = figs.concat(bad).map(props), clash = false, key = Object.keys(rule)[0];
      Object.keys(all[0]).forEach(function (k) { if (k === key || (key === 's' && (k === 'sides' || k === 'curved')) || (key === 'n' && k === 'even')) return; var c = {}; all.forEach(function (p) { c[p[k]] = (c[p[k]] || 0) + 1; }); for (var v in c) if (c[v] === n && v !== 'null') clash = true; });
      if (clash) continue;
      return { q: 'Which picture is the odd one out?', a: tile(bad), w: figs.map(tile), pics: true, list: true, hint: 'All the others have something in common. What is it?', why: reasons(rule).replace(/^They are all/, 'The others are all').replace(/^They all/, 'The others all').replace(/^The shape inside is/, 'In the others, the shape inside is').replace(/^The number/, 'In the others, the number').replace(/^The arrow/, 'In the others, the arrow') + ' This one is different.' };
    }
  });

  /* ---------- 4. Changing pairs ---------- */
  var CHANGE = {
    turn: function (r, L) { var a = r.pick(L < 4 ? [90, -90, 180] : [90, -90, 180, 45, -45]); return { go: function (g) { g.r = (g.r || 0) + a; }, off: function (g) { return [-a, a, 180].map(function (x) { var h = copy(g); h.r = g.r + x; return h; }); }, say: Math.abs(a) === 180 ? 'It makes a half turn.' : 'It makes ' + (Math.abs(a) === 90 ? 'a quarter turn' : 'half of a quarter turn') + (a > 0 ? ' clockwise.' : ' anticlockwise.') }; },
    fill: function (r) { var c = r.some(FILLS, 2); return { from: c[0], go: function (g) { g.f = c[1]; }, off: function (g) { return [c[0]].concat(r.mix(FILLS)).filter(function (x) { return x !== c[1]; }).map(function (x) { var h = copy(g); h.f = x; return h; }); }, say: 'It changes from ' + c[0] + ' to ' + c[1] + '.' }; },
    size: function (r) { var up = r.int(0, 1); return { size: up ? 0 : 2, go: function (g) { g.z = up ? 2 : 0; }, off: function (g) { return [up ? 0 : 2, 1].map(function (x) { var h = copy(g); h.z = x; return h; }); }, say: up ? 'It gets bigger.' : 'It gets smaller.' }; },
    more: function (r) { var a = r.pick([1, 2, -1]); return { dots: a, go: function (g) { g.n += a; }, off: function (g) { return [-a, 1, -1, 2].map(function (x) { var h = copy(g); h.n = g.n + x; return h.n > 0 && h.n < 7 ? h : null; }); }, say: a > 0 ? 'It gets ' + (a === 1 ? 'one more dot.' : 'two more dots.') : 'It loses one dot.' }; },
    line: function (r) { var on = r.int(0, 1); return { line: on ? '' : 'dashed', go: function (g) { if (on) g.w = 'dashed'; else delete g.w; }, off: function (g) { var h = copy(g); if (h.w) delete h.w; else h.w = 'dashed'; return [h]; }, say: on ? 'The outline becomes dashed.' : 'The outline becomes solid.' }; },
    swap: function () { return { inside: 1, go: function (g) { var x = g.s; g.s = g.i.s; g.i.s = x; }, off: function (g) { var h = copy(g), x = h.s; h.s = h.i.s; h.i.s = x; var m = copy(g); m.i.s = g.s; return [h, m]; }, say: 'The inside shape and the outside shape change places.' }; },
    colours: function () { return { inside: 1, two: 1, go: function (g) { var x = g.f; g.f = g.i.f; g.i.f = x; }, off: function (g) { var h = copy(g), x = h.f; h.f = h.i.f; h.i.f = x; return [h]; }, say: 'The inside colour and the outside colour change places.' }; },
    across: function () { return { ball: 1, go: function (g) { g.p = (g.p + 4) % 8; }, off: function (g) { return [4, 2, 6, 1].map(function (x) { var h = copy(g); h.p = (g.p + x) % 8; return h; }); }, say: 'The ball moves to the opposite side.' }; }
  };
  add('pair', 1, 6, function (L, r) {
    var M = [[['turn'], ['fill'], ['size'], ['more']], [['turn', 'fill'], ['size', 'fill'], ['more', 'fill'], ['swap'], ['colours'], ['line', 'size'], ['across']], [['turn', 'fill'], ['turn', 'size'], ['more', 'size'], ['swap', 'line'], ['colours', 'line'], ['across', 'fill'], ['line', 'fill']], [['turn', 'fill', 'size'], ['more', 'fill', 'size'], ['swap', 'colours'], ['across', 'turn'], ['line', 'turn', 'fill'], ['line', 'more', 'fill']], [['turn', 'line', 'fill'], ['swap', 'colours', 'line'], ['across', 'turn', 'fill'], ['more', 'line', 'size'], ['swap', 'more', 'line']], [['swap', 'colours', 'line', 'more'], ['across', 'turn', 'fill', 'line'], ['more', 'turn', 'fill', 'line'], ['turn', 'size', 'fill', 'line'], ['swap', 'colours', 'more']]][L - 1];
    for (var go = 0; go < 80; go++) {
      var kinds = r.pick(M), ch = kinds.map(function (k) { return CHANGE[k](r, L); }), has = function (k) { return kinds.indexOf(k) > -1; }, ins = has('swap') || has('colours');
      var one = function (not) { var g = { s: r.pick((has('turn') ? TURN : ins ? ['circle', 'triangle', 'square', 'diamond'] : PLAIN).filter(function (x) { return !not || x !== not.s; })), z: has('across') ? 2 : r.pick(ins ? [2] : [1, 2]), f: r.pick(FILLS) }; if (has('turn')) g.r = r.int(0, 3) * 90; if (ins) g.i = { s: r.pick(['circle', 'triangle', 'square', 'diamond'].filter(function (x) { return x !== g.s; })), f: r.pick(['white', 'black', 'grey']) }; if (has('colours')) g.f = r.pick(['white', 'black', 'grey'].filter(function (x) { return x !== g.i.f; })); if (has('more')) g.n = r.int(2, 4); if (has('across')) g.p = r.int(0, 7); ch.forEach(function (c) { if (c.from) g.f = c.from; if (c.size !== undefined) g.z = c.size; if (c.line !== undefined) { if (c.line) g.w = c.line; else delete g.w; } }); return g; };
      var A = one(), C = one(A), B = copy(A), D = copy(C); ch.forEach(function (c) { c.go(B); c.go(D); });
      if (![A, B, C, D].every(clear) || look(A) === look(B) || (has('colours') && (A.f !== C.f || A.i.f !== C.i.f) && L < 5)) continue;
      if (has('across') && has('turn') && L < 5) { C.p = A.p; D.p = B.p; }
      var tries = []; ch.forEach(function (c) { c.off(D).forEach(function (h) { tries.push(h); }); }); var t2 = []; for (var i = 0; i < tries.length; i++) if (ch[1] && tries[i]) ch[1].off(tries[i]).slice(0, 1).forEach(function (h) { t2.push(h); });
      var mimic = copy(D); mimic.s = B.s; var first = ch.map(function (c) { return c.off(D)[0]; });
      /* If the colours swap, a figure painted just like the second one could also be argued for, so it is left out. */
      var fair = function (h) { if (!h || !clear(h)) return false; if (has('colours') && h.f === B.f && h.i && h.i.f === B.i.f && (D.f !== B.f || D.i.f !== B.i.f)) return false; return true; };
      var w = wrong(D, first.concat([copy(C)], r.mix(tries), t2, has('swap') ? [] : [mimic]), L < 3 ? 3 : 4, fair); if (w.length < (L < 3 ? 3 : 4)) continue;
      var arrow = '<path d="M4 50h34m-11-11 11 11-11 11" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', cell = function (x, y, g) { return frame(x, y, g ? draw(g) : ASK, !g); }, art = pic(cell(0, 0, A) + '<g transform="translate(108 0)">' + arrow + '</g>' + cell(156, 0, B) + cell(0, 112, C) + '<g transform="translate(108 112)">' + arrow + '</g>' + cell(156, 112, null), 256, 212, 'First pair: ' + tell(A) + ' changes to ' + tell(B) + '. Second pair: ' + tell(C) + ' changes to a question mark.', 270);
      return { q: 'The first picture changes to make the second. Change the third picture in the same way. What do you get?', art: art, a: tile(D), w: w, pics: true, hint: 'Say what happens in the first pair. Then do exactly the same to the third picture.', why: ch.map(function (c) { return c.say; }).join(' ') };
    }
  });

  /* ---------- 5. Codes ---------- */
  var LET = 'BDGHKLMNPRTVXZ'.split('');
  add('code', 1, 6, function (L, r) {
    for (var go = 0; go < 120; go++) {
      var attrs = r.pick([[['s', 'f'], ['s', 'z'], ['f', 'n'], ['s', 'n']], [['s', 'f'], ['s', 'n'], ['f', 'n'], ['s', 'w'], ['f', 'z']], [['s', 'f'], ['s', 'n'], ['is', 'f'], ['s', 'if'], ['f', 'n']], [['s', 'f'], ['is', 's'], ['is', 'if'], ['s', 'n'], ['r', 'f']], [['s', 'f', 'n'], ['is', 's', 'w'], ['s', 'f', 'w'], ['r', 'f', 'w']], [['s', 'f', 'n'], ['is', 's', 'if'], ['r', 'f', 'n'], ['s', 'n', 'w']]][L - 1]);
      var noise = L === 1 ? [] : r.some(['z', 'w', 'f', 'n'].filter(function (x) { return attrs.indexOf(x) < 0 && !(x === 'z' && (attrs.indexOf('is') > -1 || attrs.indexOf('if') > -1)) && !(x === 'f' && attrs.indexOf('if') > -1); }), L < 4 ? 1 : L === 6 ? 2 : 1), used = attrs.concat(noise), use = { n: used.indexOf('n') > -1 ? 1 : 0, w: 1, i: used.indexOf('is') > -1 || used.indexOf('if') > -1 ? 1 : 0, r: used.indexOf('r') > -1 ? 1 : 0 };
      var vals = {}, many = L < 3 ? 2 : 3; used.forEach(function (k) { var isCode = attrs.indexOf(k) > -1, m = k === 'w' ? 2 : isCode ? (L === 5 ? 2 : many) : 2; vals[k] = k === 's' ? r.some(use.r ? TURN : use.i ? HOLD : PLAIN, m) : k === 'f' ? r.some(use.i ? ['white', 'striped', 'grey'] : FILLS, m) : k === 'z' ? r.some([0, 2, 1], Math.min(m, 3)) : k === 'w' ? ['solid', 'dashed'] : k === 'is' ? r.some(TINY, m) : k === 'if' ? r.some(['white', 'black', 'grey'], m) : k === 'n' ? r.some([1, 2, 3, 4, 5], m) : r.some([0, 90, 180, 270], m); });
      var bank = r.some(LET, 9), lets = {}, b = 0; attrs.forEach(function (k) { lets[k] = {}; vals[k].forEach(function (v) { lets[k][v] = bank[b++]; }); });
      var order = r.mix(attrs), base = { s: r.pick(use.r ? TURN : use.i ? HOLD : PLAIN), z: use.i ? 2 : 1, f: 'white' }; if (use.i) base.i = { s: 'circle', f: 'black' };
      var fig = function (pickv) { var g = copy(base); used.forEach(function (k) { var v = pickv[k]; if (k === 'is') g.i.s = v; else if (k === 'if') g.i.f = v; else if (k === 'w') { if (v === 'dashed') g.w = v; else delete g.w; } else g[k] = v; }); return g; }, name = function (v) { return order.map(function (k) { return lets[k][v[k]]; }).join(''); };
      var rnd = function () { var v = {}; used.forEach(function (k) { v[k] = r.pick(vals[k]); }); return v; }, target = rnd(), ex = [], seen = [name(target)], i, n = L < 3 ? 3 : L < 5 ? 4 : 4;
      for (i = 0; i < 60 && ex.length < n; i++) { var v = rnd(); if (seen.indexOf(name(v)) < 0) { seen.push(name(v)); ex.push(v); } }
      if (ex.length < n) continue;
      /* The target's values must all be shown, and only one property may explain each letter. */
      if (!attrs.every(function (k) { return ex.some(function (e) { return e[k] === target[k]; }); })) continue;
      var clearCut = order.every(function (k) { var fit = used.filter(function (q) { return ex.every(function (e1, x) { return ex.every(function (e2, y) { return x >= y || (lets[k][e1[k]] === lets[k][e2[k]]) === (e1[q] === e2[q]); }); }); }); return fit.length === 1 && fit[0] === k && ex.some(function (e1, x) { return ex.some(function (e2, y) { return x < y && e1[k] === e2[k]; }); }); });
      if (!clearCut || !ex.concat([target]).every(function (e) { return clear(fig(e)); })) continue;
      var good = name(target), pool = [], swapL = good.split('').reverse().join(''); order.forEach(function (k, x) { ex.forEach(function (e) { var c = good.split(''); c[x] = lets[k][e[k]]; pool.push(c.join('')); }); }); ex.forEach(function (e) { pool.push(name(e)); }); var pool2 = []; pool.forEach(function (p) { order.forEach(function (k, x) { var c = p.split(''); c[x] = lets[k][r.pick(ex)[k]]; pool2.push(c.join('')); }); });
      var opts = []; r.mix(pool.slice(0, order.length * n)).concat(r.mix(pool.slice(order.length * n)), pool2, [swapL]).forEach(function (c) { if (c !== good && opts.indexOf(c) < 0 && opts.length < (L < 3 ? 3 : 4)) opts.push(c); });
      if (opts.length < (L < 3 ? 3 : 4)) continue;
      var W = n + 1, art = pic(ex.concat([target]).map(function (e, x) { return frame(x * 112, 0, draw(fig(e)), x === n) + '<text x="' + (x * 112 + 50) + '" y="132" font-size="30" font-weight="700" letter-spacing="4" text-anchor="middle" fill="' + INK + '">' + (x === n ? '?' : name(e)) + '</text>'; }).join(''), W * 112 - 12, 142, ex.map(function (e) { return 'Code ' + name(e).split('').join(' ') + ': ' + tell(fig(e)); }).join('. ') + '. Find the code for: ' + tell(fig(target)) + '.', W * 112);
      return { q: 'Each letter stands for something in the picture. What is the code for the last picture?', art: art, a: good, w: opts, hint: 'Find two pictures that share a letter. What else do they share?', why: order.map(function (k, x) { return 'Letter ' + (x + 1) + ' is for the ' + WORD[k] + ', so it is ' + good[x] + '.'; }).join(' ') };
    }
  });

  /* ---------- 6. Grids ---------- */
  add('grid', 1, 6, function (L, r) {
    for (var go = 0; go < 80; go++) {
      var n = L < 3 ? 2 : 3, kinds = r.pick([[['s', 'f'], ['s', 'z'], ['f', 'n'], ['r', 'f']], [['s', 'f'], ['r', 'f'], ['s', 'n'], ['r', 'n'], ['s', 'w'], ['is', 's']], [['s', 'f'], ['s', 'n'], ['f', 'z'], ['r', 'f'], ['s', 'z']], [['s', 'f', 'z'], ['is', 's', 'if'], ['s', 'n', 'f'], ['r', 'f', 'n']], [['s', 'f', 'n'], ['is', 's', 'if'], ['r', 'f', 'z'], ['sum', 's', 'f']], [['is', 's', 'f', 'n'], ['sum', 's', 'f', 'w'], ['r', 'f', 'z', 'w'], ['is', 'if', 's', 'n']]][L - 1]);
      kinds = r.mix(kinds); var use = function (k) { return kinds.indexOf(k) > -1; }, base = { s: r.pick(use('r') ? TURN : use('is') || use('if') ? HOLD : PLAIN), z: use('is') || use('if') ? 2 : 1, f: 'white' }, vals = {}, turnBy = r.pick([90, -90, 45]), ways = {}, says = [];
      if (use('is') || use('if')) base.i = { s: r.pick(TINY), f: 'black' };
      kinds.forEach(function (k, x) { vals[k] = k === 's' ? r.some(use('is') || use('if') ? HOLD : PLAIN, n) : k === 'f' ? r.some(use('is') || use('if') ? ['white', 'striped', 'grey'] : FILLS, n) : k === 'z' ? r.mix([0, 1, 2]).slice(0, n) : k === 'n' ? r.some([1, 2, 3, 4, 5], n) : k === 'w' ? ['', 'dashed', ''] : k === 'is' ? r.some(TINY, n) : k === 'if' ? r.some(['white', 'black', 'grey'], n) : k === 'r' ? [0, turnBy, 2 * turnBy] : 0; ways[k] = k === 'sum' ? 'sum' : ['row', 'col', 'mix', 'xim'][x]; });
      if (n === 2 && use('z')) vals.z = r.mix([0, 2]);
      if (use('sum')) { var s1 = [r.int(1, 2), r.int(1, 2), r.int(1, 3)], s2 = [r.int(1, 3), r.int(1, 3), r.int(1, 3)]; kinds.filter(function (k) { return k !== 'sum'; }).forEach(function (k, x) { ways[k] = ['row', 'col', 'mix'][x]; }); if (s1.join() === s2.join() || (s1[0] === s1[1] && s1[1] === s1[2] && s2[0] === s2[1] && s2[1] === s2[2])) continue; }
      if (use('w')) ways.w = r.pick(['row', 'col']);
      var place = function (k, y, x) { return ways[k] === 'row' ? y : ways[k] === 'col' ? x : ways[k] === 'mix' ? (x + y) % n : (x - y + n) % n; }, cell = function (y, x) { var g = copy(base); kinds.forEach(function (k) { if (k === 'sum') { g.n = [s1[y], s2[y], s1[y] + s2[y]][x]; return; } var v = vals[k][place(k, y, x)]; if (k === 'is') g.i.s = v; else if (k === 'if') g.i.f = v; else if (k === 'w') { if (v) g.w = v; } else g[k] = v; }); return g; };
      var G = [], y, x; for (y = 0; y < n; y++) for (x = 0; x < n; x++) G.push(cell(y, x)); if (!G.every(clear)) continue;
      var gone = L === 1 ? n * n - 1 : L < 5 ? r.pick(n === 2 ? [0, 1, 2, 3] : [8, 8, 4, 2, 6]) : r.int(0, n * n - 1), good = G[gone];
      kinds.forEach(function (k) { var nm = k === 'r' ? 'way it points' : WORD[k]; says.push(k === 'sum' ? 'In each row, the first two boxes add up to make the dots in the third.' : ways[k] === 'row' ? 'Each row has its own ' + nm + '.' : ways[k] === 'col' ? 'Each column has its own ' + nm + '.' : 'For the ' + nm + ', each one appears once in every row and every column.'); });
      var tries = []; kinds.forEach(function (k) { if (k === 'sum') { [1, -1].forEach(function (d) { var h = copy(good); h.n += d; tries.push(h.n > 0 && h.n < 7 ? h : null); }); return; } vals[k].forEach(function (v) { var h = copy(good); if (k === 'is') h.i.s = v; else if (k === 'if') h.i.f = v; else if (k === 'w') { if (v) h.w = v; else delete h.w; } else h[k] = v; tries.push(h); }); }); if (use('n')) [1, -1].forEach(function (d) { var h = copy(good); h.n += d; if (h.n > 0 && h.n < 7) tries.push(h); });
      var more = r.mix(G).filter(function (g) { return look(g) !== look(good); }); var alt = copy(good); if (use('f')) { alt.f = r.pick(FILLS.filter(function (v) { return vals.f.indexOf(v) < 0 && !(base.i && v === 'black') && v !== 'spotted'; }).concat(['grey'])); more.unshift(alt); } if (use('s')) { var al2 = copy(good); al2.s = r.pick((base.i ? HOLD : PLAIN).filter(function (v) { return vals.s.indexOf(v) < 0; })); more.push(al2); } if (use('r')) { var al3 = copy(good); al3.r = good.r + 180; more.push(al3); }
      var w = wrong(good, r.mix(tries.filter(Boolean)).slice(0, L < 3 ? 3 : 4).concat(more), L < 3 ? 3 : 4, clear); if (w.length < (L < 3 ? 3 : 4)) continue;
      var art = pic(G.map(function (g, i) { return frame(i % n * 104, Math.floor(i / n) * 104, i === gone ? ASK : draw(g), i === gone); }).join(''), n * 104 - 4, n * 104 - 4, 'A grid. ' + G.map(function (g, i) { return 'Row ' + (Math.floor(i / n) + 1) + ', column ' + (i % n + 1) + ': ' + (i === gone ? 'question mark' : tell(g)); }).join('. ') + '.', n === 2 ? 210 : 300);
      return { q: 'Which picture completes the grid?', art: art, a: tile(good), w: w, pics: true, hint: 'Look along the rows. Then look down the columns.', why: says.join(' ') };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
