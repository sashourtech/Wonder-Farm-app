/* Star Keeper: picture questions about space (hidden shapes, folding, turning, mirrors, cubes and stacks of blocks).
   The answers are worked out by the program, never typed in: a fold is a reflection, a net is folded up square by square,
   and a hidden shape is searched for in every place. A wrong picture is only used if the same working shows that it is wrong.
   Uses the drawing helpers in js/star-shapes.js. */
(function (root) {
  'use strict';
  var WF = root.WF, S = WF.star, F = S.fig, INK = F.INK, pic = F.pic, BLUE = '#1f6fb2', PALE = '#fff4cc';
  function add(id, from, to, make) { S.shapes.push({ id: id, from: from, to: to, make: make }); }
  function tile(inner, say, key, w, h) { return { svg: pic(inner, w || 100, h || w || 100, say), say: say, key: key }; }
  function box(x, y, w, h, fill, more) { return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.4"' + (more || '') + '/>'; }
  function text(x, y, t, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 14) + '" font-weight="700" text-anchor="middle" fill="' + INK + '">' + t + '</text>'; }
  function take(good, tries, k) { var seen = [good.key], o = []; tries.forEach(function (t) { if (t && o.length < k && seen.indexOf(t.key) < 0) { seen.push(t.key); o.push(t); } }); return o; }
  function need(L) { return L < 3 ? 3 : 4; }

  /* ---------- 1. Find the hidden shape ---------- */
  /* Everything is drawn on a 5 by 5 set of points. A picture is a list of short lines between neighbouring points. */
  var HIDE = [
    [[[0, 0], [2, 0], [2, 2], [0, 2]], [[0, 0], [2, 2], [0, 2]], [[0, 0], [2, 0], [2, 1], [0, 1]], [[1, 0], [2, 1], [1, 2], [0, 1]], [[1, 0], [2, 1], [0, 1]]],
    [[[2, 0], [4, 2], [0, 2]], [[1, 0], [3, 0], [2, 1], [0, 1]], [[1, 0], [2, 0], [3, 1], [0, 1]], [[0, 0], [3, 0], [3, 1], [0, 1]], [[0, 0], [1, 0], [2, 1], [0, 1]]],
    [[[1, 0], [2, 1], [2, 2], [0, 2], [0, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [0, 2]], [[1, 0], [3, 0], [3, 1], [2, 2], [0, 2], [0, 1]], [[0, 0], [2, 0], [3, 1], [2, 2], [0, 2]]],
    [[[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [1, 1], [2, 0], [2, 2], [0, 2]], [[1, 0], [2, 1], [1, 2], [3, 2], [3, 0]], [[0, 0], [3, 0], [2, 1], [2, 2], [1, 2], [1, 1]]],
    [[[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [3, 0], [3, 2], [0, 2]], [[0, 0], [2, 0], [2, 1], [3, 1], [3, 2], [1, 2], [1, 1], [0, 1]], [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [0, 2], [0, 1], [1, 1]], [[2, 0], [3, 1], [2, 2], [2, 1], [0, 1], [0, 0]]],
    [[[1, 0], [2, 0], [3, 1], [2, 1], [2, 3], [1, 3], [1, 1], [0, 1]], [[0, 0], [1, 0], [2, 1], [3, 1], [3, 2], [1, 2], [0, 1]], [[1, 0], [2, 1], [3, 1], [2, 2], [2, 3], [1, 2], [0, 2], [1, 1]], [[0, 0], [2, 0], [2, 2], [3, 3], [1, 3], [1, 1]]]];
  function edge(a, b) { return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? a.concat(b).join() : b.concat(a).join(); }
  function edges(pts) { var o = []; pts.forEach(function (p, i) { var q = pts[(i + 1) % pts.length], n = Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])), dx = (q[0] - p[0]) / n, dy = (q[1] - p[1]) / n; for (var k = 0; k < n; k++) o.push(edge([p[0] + dx * k, p[1] + dy * k], [p[0] + dx * (k + 1), p[1] + dy * (k + 1)])); }); return o; }
  function spin(pts, k, flip) { var o = pts.map(function (p) { var x = p[0], y = p[1], i; if (flip) x = -x; for (i = 0; i < k; i++) { var z = x; x = -y; y = z; } return [x, y]; }), a = Math.min.apply(null, o.map(function (p) { return p[0]; })), b = Math.min.apply(null, o.map(function (p) { return p[1]; })); return o.map(function (p) { return [p[0] - a, p[1] - b]; }); }
  function shift(pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
  function span(pts, i) { return Math.max.apply(null, pts.map(function (p) { return p[i]; })); }
  function holds(lines, pts) { for (var dx = 0; dx + span(pts, 0) <= 4; dx++) for (var dy = 0; dy + span(pts, 1) <= 4; dy++) if (edges(shift(pts, dx, dy)).every(function (e) { return lines.indexOf(e) > -1; })) return [dx, dy]; return null; }
  function strokes(r, k) { var o = []; for (var i = 0; i < k; i++) { var d = r.pick([[1, 0], [0, 1], [1, 1], [1, -1]]), n = r.int(2, 4), x = d[0] ? r.int(0, 4 - n) : r.int(0, 4), y = d[1] === 1 ? r.int(0, 4 - n) : d[1] === -1 ? r.int(n, 4) : r.int(0, 4); for (var j = 0; j < n; j++) o.push(edge([x + d[0] * j, y + d[1] * j], [x + d[0] * (j + 1), y + d[1] * (j + 1)])); } return o; }
  function uniq(l) { return l.filter(function (x, i) { return l.indexOf(x) === i; }); }
  function sketch(lines, col, w) { return '<path d="' + lines.map(function (e) { var p = e.split(',').map(function (v) { return 7 + v * 21.5; }); return 'M' + p[0] + ' ' + p[1] + 'L' + p[2] + ' ' + p[3]; }).join('') + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }
  add('find', 1, 6, function (L, r) {
    for (var go = 0; go < 60; go++) {
      var shape = spin(r.pick(HIDE[L - 1]), r.int(0, 3), r.int(0, 1)), sx = 4 - span(shape, 0), sy = 4 - span(shape, 1), more = [2, 3, 4, 5, 5, 6][L - 1], at = [r.int(0, sx), r.int(0, sy)], mine = edges(shift(shape, at[0], at[1])), good = uniq(mine.concat(strokes(r, more))).sort(), w = [], i, seen = [good.join()];
      for (i = 0; i < 120 && w.length < need(L); i++) {
        var el = edges(shift(shape, r.int(0, sx), r.int(0, sy))), kind = r.int(0, L < 3 ? 1 : 3);
        if (kind < 2) { var cut = r.int(0, el.length - 1); el = el.filter(function (e, j) { return j !== cut && (L > 2 || j !== (cut + 1) % el.length); }); }
        else { var other = spin(shape, r.int(1, 3), kind === 3); if (span(other, 0) > 4 || span(other, 1) > 4) continue; el = edges(shift(other, r.int(0, 4 - span(other, 0)), r.int(0, 4 - span(other, 1)))); }
        var lines = uniq(el.concat(strokes(r, more + 1))).sort(); if (lines.length > good.length + 4 || lines.length < good.length - 5 || holds(lines, shape) || seen.indexOf(lines.join()) > -1) continue;
        seen.push(lines.join()); w.push(tile(sketch(lines), 'Line drawing', lines.join(' ')));
      }
      if (w.length < need(L)) continue;
      var mid = shift(shape, sx / 2, sy / 2), art = '<div class="sk-same sk-n' + (need(L) + 1) + '">' + pic('<polygon points="' + mid.map(function (p) { return (7 + p[0] * 21.5) + ',' + (7 + p[1] * 21.5); }).join(' ') + '" fill="#cfe3f5" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', 100, 100, 'A shape with ' + shape.length + ' corners') + '</div>'; /* sk-same: drawn as wide as the choices, so "the same size" is true on every screen */
      return { q: 'Which picture has this shape hidden in it? It must be the same size and the same way up.', art: art, a: tile(sketch(good), 'Line drawing', good.join(' ')), w: w, pics: true, hint: 'Pick one side of the shape. Look for it in each picture, then check the sides next to it.', why: 'Here is the shape, shown in blue. In each of the others at least one side is missing, or the shape has been turned or flipped.', sol: pic(sketch(good) + sketch(mine, BLUE, 6), 100, 100, 'The hidden shape is shown in blue', 170) };
    }
  });

  /* ---------- 2. Fold and punch ---------- */
  /* Holes sit on an N by N set of places. Unfolding a fold is a reflection, so at(p, N) gives the partner of place p. */
  var FOLD = {
    V: { at: function (p, N) { return [N - 1 - p[0], p[1]]; }, line: [50, 0, 50, 100] }, H: { at: function (p, N) { return [p[0], N - 1 - p[1]]; }, line: [0, 50, 100, 50] },
    D: { at: function (p) { return [p[1], p[0]]; }, line: [0, 0, 100, 100] }, A: { at: function (p, N) { return [N - 1 - p[1], N - 1 - p[0]]; }, line: [0, 100, 100, 0] },
    /* folds of a paper that has been folded already */
    v: { at: function (p, N) { return [1.5 * N - 1 - p[0], p[1]]; }, line: [75, 0, 75, 100] }, h: { at: function (p, N) { return [p[0], 1.5 * N - 1 - p[1]]; }, line: [0, 75, 100, 75] },
    a: { at: function (p, N) { return [1.5 * N - 1 - p[1], 1.5 * N - 1 - p[0]]; }, line: [50, 100, 100, 50] }
  };
  /* The part of the paper that is left after a fold, as corners. */
  var PART = { right: [[50, 0], [100, 0], [100, 100], [50, 100]], low: [[0, 50], [100, 50], [100, 100], [0, 100]], left: [[0, 0], [50, 0], [50, 100], [0, 100]], top: [[0, 0], [100, 0], [100, 50], [0, 50]], dl: [[0, 0], [100, 100], [0, 100]], ur: [[0, 0], [100, 0], [100, 100]], ul: [[0, 0], [100, 0], [0, 100]], dr: [[100, 0], [100, 100], [0, 100]], q: [[50, 50], [100, 50], [100, 100], [50, 100]], thin: [[75, 0], [100, 0], [100, 100], [75, 100]], flat: [[0, 75], [100, 75], [100, 100], [0, 100]], tri: [[0, 100], [50, 50], [100, 100]], bit: [[50, 50], [100, 100], [50, 100]], tip: [[100, 50], [100, 100], [50, 100]], slim: [[75, 50], [100, 50], [100, 100], [75, 100]], slab: [[50, 75], [100, 75], [100, 100], [50, 100]] };
  /* Each plan is a list of folds, and each fold is followed by the part that is left. */
  var ONE = [['V', 'right'], ['V', 'left'], ['H', 'low'], ['H', 'top']], PLANS = [ONE, ONE, [['D', 'dl'], ['D', 'ur'], ['A', 'ul'], ['A', 'dr'], ['V', 'left'], ['H', 'top']], [['V', 'right', 'H', 'q'], ['H', 'low', 'V', 'q'], ['V', 'right', 'v', 'thin'], ['H', 'low', 'h', 'flat']], [['V', 'right', 'H', 'q'], ['H', 'low', 'V', 'q'], ['D', 'dl', 'A', 'tri'], ['V', 'right', 'v', 'thin'], ['H', 'low', 'h', 'flat']], [['V', 'right', 'H', 'q', 'D', 'bit'], ['H', 'low', 'V', 'q', 'D', 'bit'], ['V', 'right', 'H', 'q', 'a', 'tip'], ['H', 'low', 'V', 'q', 'a', 'tip'], ['V', 'right', 'H', 'q', 'v', 'slim'], ['H', 'low', 'V', 'q', 'h', 'slab'], ['D', 'dl', 'A', 'tri']]];
  function mid(v, N) { return 100 / N * (v + .5); }
  function inside(name, c, N) { var x = mid(c[0], N), y = mid(c[1], N), P = PART[name], ok = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) ok = !ok; return ok; }
  function on(name, c, N) { /* on the fold itself */ var x = mid(c[0], N), y = mid(c[1], N), l = FOLD[name].line; return Math.abs((l[2] - l[0]) * (y - l[1]) - (l[3] - l[1]) * (x - l[0])) < 1; }
  function hole(c, N, kind) { var x = mid(c[0], N), y = mid(c[1], N), s = N > 4 ? 5.6 : 8; return kind === 'square' ? '<rect x="' + (x - s * .9).toFixed(1) + '" y="' + (y - s * .9).toFixed(1) + '" width="' + (s * 1.8).toFixed(1) + '" height="' + (s * 1.8).toFixed(1) + '" fill="' + INK + '"/>' : kind === 'diamond' ? '<path d="M' + x.toFixed(1) + ' ' + (y - s * 1.2).toFixed(1) + 'l' + s * 1.2 + ' ' + s * 1.2 + 'l-' + s * 1.2 + ' ' + s * 1.2 + 'l-' + s * 1.2 + ' -' + s * 1.2 + 'z" fill="' + INK + '"/>' : '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + s + '" fill="' + INK + '"/>'; }
  function paper(holes, N, kind) { var k = uniq(holes.map(String)).sort(); return tile('<rect x="2" y="2" width="96" height="96" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + k.map(function (h) { return hole(h.split(',').map(Number), N, kind); }).join(''), 'Square paper with ' + k.length + (k.length === 1 ? ' hole: ' : ' holes: ') + k.map(function (h) { h = h.split(',').map(Number); return 'column ' + (h[0] + 1) + ' row ' + (h[1] + 1); }).join(', '), k.join(' ')); }
  function sheet(name, more) { return '<rect x="2" y="2" width="96" height="96" fill="none" stroke="#8b8577" stroke-width="1.5" stroke-dasharray="4 4"/><polygon points="' + (name ? PART[name].map(function (p) { return p.join(); }).join(' ') : '2,2 98,2 98,98 2,98') + '" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + (more || ''); }
  function crease(f, clip) { /* the blue line, kept inside the part that is left */
    var l = FOLD[f].line.slice(), P = clip && PART[clip]; if (P) { if (f === 'A' && clip === 'dl') l = [0, 100, 50, 50]; else if (f !== 'a') { var X = P.map(function (p) { return p[0]; }), Y = P.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, X), x1 = Math.max.apply(null, X), y0 = Math.min.apply(null, Y), y1 = Math.max.apply(null, Y); l = [Math.max(x0, Math.min(x1, l[0])), Math.max(y0, Math.min(y1, l[1])), Math.max(x0, Math.min(x1, l[2])), Math.max(y0, Math.min(y1, l[3]))]; } }
    return '<line x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="7 5"/>';
  }
  add('fold', 1, 6, function (L, r) {
    for (var go = 0; go < 80; go++) {
      var N = L < 4 ? 4 : 6, P = r.pick(PLANS[L - 1]), folds = P.filter(function (x, i) { return i % 2 === 0; }), parts = P.filter(function (x, i) { return i % 2; }), last = parts[parts.length - 1], room = [], x, y, k = L === 1 ? 1 : L === 2 || L === 5 ? 2 : r.int(1, 2), kind = r.pick(['circle', 'square', 'diamond']);
      for (x = 0; x < N; x++) for (y = 0; y < N; y++) if (inside(last, [x, y], N) && !folds.some(function (f) { return on(f, [x, y], N); })) room.push([x, y]);
      if (room.length < k) continue;
      var punch = r.some(room, k), un = function (list, fs) { return fs.slice().reverse().reduce(function (o, f) { return o.concat(o.map(function (p) { return FOLD[f].at(p, N); })); }, list); }, full = un(punch, folds), move = function (h, dx, dy) { return [(h[0] + dx + N) % N, (h[1] + dy + N) % N]; }, card = function (h) { return paper(h, N, kind); };
      var good = card(full), f0 = folds[0], tries = [card(punch), card(un(punch, folds.slice(1))), card(un(punch, folds.slice(0, 1)))], end = full[full.length - 1];
      /* slides instead of flipping */
      tries.push(card(punch.concat(punch.map(function (h) { return f0 === 'V' ? move(h, N / 2, 0) : f0 === 'H' ? move(h, 0, N / 2) : move(h, N / 2, N / 2); }))));
      tries.push(card(un(punch, [{ V: 'H', H: 'V', D: 'A', A: 'D' }[f0]])), card(full.slice(1)), card(full.slice(0, -1).concat([move(end, 1, 0)])), card(full.slice(0, -1).concat([move(end, 0, 1)])), card(full.map(function (h) { return move(h, 1, 0); })), card(full.map(function (h) { return move(h, 0, 1); })));
      var w = take(good, L < 3 ? tries.slice(3, 5).concat(tries.slice(6), tries.slice(0, 1)) : r.mix(tries.slice(1, 5)).slice(0, 2).concat(r.mix(tries.slice(5)), tries), need(L)); if (w.length < need(L)) continue;
      var n = folds.length + 1, art = '', i; for (i = 0; i < n; i++) art += '<g transform="translate(' + (i * 124 + 2) + ' 2)">' + sheet(i ? parts[i - 1] : '', i < n - 1 ? crease(folds[i], i ? parts[i - 1] : '') : punch.map(function (h) { return hole(h, N, kind); }).join('')) + '</g>' + (i < n - 1 ? '<path d="M' + (i * 124 + 106) + ' 52h16m-6-6 6 6-6 6" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : '');
      return { q: 'A square of paper is folded along ' + (folds.length > 1 ? 'each blue line in turn' : 'the blue line') + '. Then ' + (k === 1 ? 'a hole is' : k + ' holes are') + ' cut right through it. What will it look like when it is opened out?', art: pic(art, n * 124 - 20, 104, 'The paper is folded ' + ['', 'once', 'twice', 'three times'][folds.length] + ' and then has ' + k + (k === 1 ? ' hole' : ' holes') + ' cut in it.', n * 118), a: good, w: w, pics: true, hint: 'Open the paper one fold at a time. Each hole has a partner on the other side of the fold, the same distance away.', why: 'Each fold makes a mirror line. ' + (k === 1 ? 'One hole' : k + ' holes') + ' through ' + Math.pow(2, folds.length) + ' layers ' + (k === 1 ? 'makes ' : 'make ') + uniq(full.map(String)).length + ' holes.', sol: pic(good.svg.replace(/^<svg[^>]*>|<\/svg>$/g, '') + folds.map(function (f) { return crease(f); }).join(''), 100, 100, 'The opened paper with its fold lines', 150) };
    }
  });

  /* ---------- 3. Turning, and 4. Mirrors ---------- */
  function norm(c) { var a = Math.min.apply(null, c.map(function (p) { return p[0]; })), b = Math.min.apply(null, c.map(function (p) { return p[1]; })); return c.map(function (p) { return [p[0] - a, p[1] - b, p[2]]; }).sort(function (p, q) { return p[1] - q[1] || p[0] - q[0]; }); }
  function quarter(c) { return norm(c.map(function (p) { return [-p[1], p[0], p[2]]; })); }
  function turned(c, k) { c = norm(c); while (k--) c = quarter(c); return c; }
  function flipped(c) { return norm(c.map(function (p) { return [-p[0], p[1], p[2]]; })); }
  function same(c) { return [0, 1, 2, 3].map(function (k) { return JSON.stringify(turned(c, k)); }).sort()[0]; }
  function grow(r, k, wide) { /* a joined-up shape made of k squares */
    var c = [[0, 0]], go = 0; while (c.length < k && go++ < 200) { var p = r.pick(c), d = r.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), q = [p[0] + d[0], p[1] + d[1]]; if (c.some(function (z) { return z[0] === q[0] && z[1] === q[1]; })) continue; var t = c.concat([q]), X = t.map(function (z) { return z[0]; }), Y = t.map(function (z) { return z[1]; }); if (Math.max.apply(null, X) - Math.min.apply(null, X) >= wide || Math.max.apply(null, Y) - Math.min.apply(null, Y) >= wide) continue; c = t; } return norm(c.map(function (p) { return [p[0], p[1], 1]; }));
  }
  var TONE = { 1: '#9fc4e4', 2: INK, 3: '#fff' };
  function cells(c, size, a) { var w = Math.max.apply(null, c.map(function (p) { return p[0]; })) + 1, h = Math.max.apply(null, c.map(function (p) { return p[1]; })) + 1, x0 = 50 - w * size / 2, y0 = 50 - h * size / 2; return '<g' + (a ? ' transform="rotate(' + a + ' 50 50)"' : '') + '>' + c.map(function (p) { return box(x0 + p[0] * size, y0 + p[1] * size, size, size, TONE[p[2]]); }).join('') + '</g>'; }
  function shapeTile(c, size, a, say) { return tile(cells(c, size, a), say, JSON.stringify(c) + (a || 0)); }
  add('turn', 1, 6, function (L, r) {
    for (var go = 0; go < 200; go++) {
      var k = [r.int(4, 5), 5, 5, 5, 6, 6][L - 1], base = grow(r, k, L === 1 ? 3 : 4), marks = [0, 1, 1, 2, 2, 3][L - 1], size = L > 4 ? 17 : 22; r.some(base, marks).forEach(function (p, i) { p[2] = i === 2 ? 3 : 2; });
      if (base.length < k || same(base) === same(flipped(base))) continue;
      if (turned(base, 1).join() === base.join() || turned(base, 2).join() === base.join()) continue;
      var moved = function () { /* one square moved, or the dark square moved */ for (var t = 0; t < 40; t++) { var c = base.map(function (p) { return p.slice(); }); if (marks && r.int(0, 1)) { var i = r.int(0, k - 1), j = r.int(0, k - 1), z = c[i][2]; c[i][2] = c[j][2]; c[j][2] = z; } else { var e = grow(r, k, 4); e.forEach(function (p, i) { p[2] = c[i][2]; }); var shared = e.filter(function (p) { return base.some(function (q) { return q[0] === p[0] && q[1] === p[1]; }); }).length; if (shared < k - 1) continue; c = e; } if (same(c) !== same(base) && same(c) !== same(flipped(base))) return norm(c); } return null; };
      var slant = L > 4 ? 45 : 0, ang = r.int(1, 3), put = function (c, q) { return c && shapeTile(turned(c, q), size, slant * r.int(0, slant ? 1 : 0), 'A shape made of ' + k + ' squares'); }, flip = flipped(base);
      if (L > 3 && r.int(0, 2) === 0) { /* four are the same, one is flipped */
        var bad = shapeTile(turned(flip, r.int(0, 3)), size, 0, 'A shape made of ' + k + ' squares'), rest = [0, 1, 2, 3].map(function (q) { return shapeTile(turned(base, q), size, 0, 'A shape made of ' + k + ' squares'); });
        return { q: 'Four of these are the same shape, turned round. Which one is different?', a: bad, w: rest, pics: true, list: true, hint: 'Pick one corner of the shape. As you go round it, do the squares come in the same order?', why: 'This one has been flipped over, like a reflection. You can turn the others until they match, but not this one.' };
      }
      var good = put(base, ang); if (good.key === shapeTile(base, size, 0, '').key) continue;
      var tries = L < 3 ? [put(moved(), r.int(0, 3)), put(moved(), r.int(0, 3)), L === 2 ? put(flip, r.int(0, 3)) : put(moved(), r.int(0, 3)), put(moved(), r.int(0, 3)), put(moved(), r.int(0, 3))] : [put(flip, r.int(0, 3)), put(flip, r.int(0, 3)), put(moved(), r.int(0, 3)), put(moved(), r.int(0, 3)), put(flip, 1), put(flip, 2), put(moved(), 1)];
      var w = take(good, tries, need(L)); if (w.length < need(L)) continue;
      return { q: 'Which picture shows this shape after it has been turned round?', art: pic(cells(base, size), 100, 100, 'A shape made of ' + k + ' squares', 140), a: good, w: w, pics: true, hint: 'Imagine turning the shape like a wheel. It must not be flipped over.', why: 'If you turn this one, it matches the shape exactly. The others have been flipped over, or have a square in a different place.' };
    }
  });
  function gridTile(g, n) { var s = 92 / n, b = ''; g.forEach(function (v, i) { b += '<rect x="' + (4 + i % n * s).toFixed(1) + '" y="' + (4 + Math.floor(i / n) * s).toFixed(1) + '" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" fill="' + ['#fff', INK, '#9fc4e4'][v] + '" stroke="' + INK + '" stroke-width="1.6"/>'; }); return tile(b, 'Grid. ' + [].concat.apply([], g.map(function (v, i) { return v ? [(v === 1 ? 'black' : 'blue') + ' at column ' + (i % n + 1) + ' row ' + (Math.floor(i / n) + 1)] : []; })).join(', '), g.join('')); }
  add('mirror', 1, 6, function (L, r) {
    for (var go = 0; go < 80; go++) {
      var n = [3, 4, 4, 4, 5, 5][L - 1], k = [r.int(3, 4), r.int(3, 5), r.int(5, 7), r.int(5, 8), r.int(6, 9), r.int(6, 9)][L - 1], g = [], i, tones = L > 2 ? 2 : 1, spots = r.some(Array.apply(null, Array(n * n)).map(function (x, j) { return j; }), k); for (i = 0; i < n * n; i++) g.push(spots.indexOf(i) < 0 ? 0 : spots.indexOf(i) % tones + 1);
      var across = function (a) { return a.map(function (x, j) { return a[Math.floor(j / n) * n + n - 1 - j % n]; }); }, down = function (a) { return a.map(function (x, j) { return a[(n - 1 - Math.floor(j / n)) * n + j % n]; }); }, side = L === 1 ? 1 : r.int(0, 1), both = L === 6 && r.int(0, 1), good = both ? across(down(g)) : side ? across(g) : down(g);
      if (g.join() === across(g).join() || g.join() === down(g).join()) continue;
      var near = function () { var a = good.slice(), f = r.pick(spots.map(function () { return a.map(function (v, j) { return v ? j : -1; }).filter(function (j) { return j >= 0; }); })[0]), free = [f - 1, f + 1, f - n, f + n].filter(function (j) { return j >= 0 && j < n * n && !a[j] && !((j === f - 1 || j === f + 1) && Math.floor(j / n) !== Math.floor(f / n)); }); if (!free.length) return null; var t = r.pick(free); a[t] = a[f]; a[f] = 0; return a; };
      var tries = [g, both ? across(g) : side ? down(g) : across(g), both ? down(g) : across(down(g)), near(), near(), near(), near()].map(function (x) { return x && gridTile(x, n); }), w = take(gridTile(good, n), L < 3 ? [tries[0], tries[1], tries[3], tries[4], tries[2]] : [tries[0]].concat(r.mix(tries.slice(1, 3)), tries.slice(3)), need(L)); if (w.length < need(L)) continue;
      var G = gridTile(g, n).svg.replace(/^<svg[^>]*>|<\/svg>$/g, ''), q = '<rect x="4" y="4" width="92" height="92" fill="' + PALE + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5"/>' + F.ask, M = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + BLUE + '" stroke-width="5" stroke-dasharray="11 6"/>'; }, put = function (x, y, b) { return '<g transform="translate(' + x + ' ' + y + ')">' + b + '</g>'; };
      var art = both ? pic(G + put(116, 116, q) + M(108, 2, 108, 214) + M(2, 108, 214, 108), 216, 216, 'A pattern, with one mirror line beside it and one below it', 230) : side ? pic(G + put(116, 0, q) + M(108, 0, 108, 100), 216, 100, 'A pattern with a mirror line on its right', 270) : pic(G + put(0, 116, q) + M(0, 108, 100, 108), 100, 216, 'A pattern with a mirror line below it', 130);
      return { q: both ? 'The pattern is reflected in one blue mirror line, and then in the other. What does it look like in the last box?' : 'The blue line is a mirror. What does the reflection look like?', art: art, a: gridTile(good, n), w: w, pics: true, hint: 'Squares that are close to the mirror stay close to it. Squares that are far away stay far away.', why: both ? 'Two mirrors at a right angle turn the pattern upside down and back to front, like a half turn.' : side ? 'Left and right change places. Each row stays at the same height.' : 'Top and bottom change places. Each column stays where it is.' };
    }
  });

  /* ---------- 5. Cubes and nets ---------- */
  /* A net is six squares. Folding it up turns each square until it faces a different way.
     n is the way a square faces, R its right-hand side and D its bottom edge. X is right, Y is down and Z is towards you. */
  var NETS = ['0,0 0,1 1,1 2,1 3,1 0,2', '0,0 0,1 1,1 2,1 3,1 1,2', '0,0 0,1 1,1 2,1 3,1 2,2', '0,0 0,1 1,1 2,1 3,1 3,2', '1,0 0,1 1,1 2,1 3,1 1,2', '1,0 0,1 1,1 2,1 3,1 2,2', '0,0 1,0 1,1 2,1 3,1 1,2', '0,0 1,0 1,1 2,1 3,1 2,2', '0,0 1,0 1,1 2,1 3,1 3,2', '0,0 1,0 1,1 2,1 2,2 3,2', '0,0 1,0 2,0 2,1 3,1 4,1'].map(function (s) { return s.split(' ').map(function (p) { return p.split(',').map(Number); }); });
  function neg(v) { return [-v[0], -v[1], -v[2]]; }
  function foldUp(net) {
    var at = {}, out = [], q = [net[0]]; net.forEach(function (c) { at[c[0] + ',' + c[1]] = 1; });
    var done = {}; done[net[0].join()] = { n: [0, 0, 1], R: [1, 0, 0], D: [0, 1, 0] };
    while (q.length) { var c = q.shift(), f = done[c.join()]; [[1, 0, f.R, neg(f.n), f.D], [-1, 0, neg(f.R), f.n, f.D], [0, 1, f.D, f.R, neg(f.n)], [0, -1, neg(f.D), f.R, f.n]].forEach(function (m) { var k = [c[0] + m[0], c[1] + m[1]], id = k.join(); if (at[id] && !done[id]) { done[id] = { n: m[2], R: m[3], D: m[4] }; q.push(k); } }); }
    net.forEach(function (c) { out.push(done[c.join()]); }); return out;
  }
  function isCube(net) { var s = foldUp(net).map(function (f) { return f && f.n.map(function (v) { return v || 0; }).join(); }); return uniq(s).length === 6; }
  /* the 24 ways of holding a cube */
  var HOLDS = []; [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (p, i) { for (var s = 0; s < 8; s++) { var g = [s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1]; if ([1, -1, -1, 1, 1, -1][i] * g[0] * g[1] * g[2] === 1) HOLDS.push([p, g]); } });
  function hold(h, v) { return [h[1][0] * v[h[0][0]], h[1][1] * v[h[0][1]], h[1][2] * v[h[0][2]]]; }
  /* the three faces that can be seen, each with its own "right" and "down" */
  var SEEN = [{ n: [0, 0, 1], R: [1, 0, 0], D: [0, 1, 0], fill: '#fff' }, { n: [1, 0, 0], R: [0, 0, -1], D: [0, 1, 0], fill: '#e4ddcc' }, { n: [0, -1, 0], R: [1, 0, 0], D: [0, 0, 1], fill: '#f6f1e4' }];
  /* t: the turn after which the picture looks the same */
  var MARK = {
    disc: { t: 90, say: 'black circle', d: '<circle r=".56" fill="' + INK + '"/>' }, ring: { t: 90, say: 'white circle', d: '<circle r=".52" fill="#fff" stroke="' + INK + '" stroke-width=".16"/>' }, plus: { t: 90, say: 'plus sign', d: '<path d="M0-.62V.62M-.62 0H.62" stroke="' + INK + '" stroke-width=".26"/>' },
    ex: { t: 90, say: 'cross', d: '<path d="M-.5-.5.5.5M-.5.5.5-.5" stroke="' + INK + '" stroke-width=".26"/>' }, block: { t: 90, say: 'black square', d: '<rect x="-.5" y="-.5" width="1" height="1" fill="' + INK + '"/>' }, gem: { t: 90, say: 'white diamond', d: '<path d="M0-.7.7 0 0 .7-.7 0z" fill="#fff" stroke="' + INK + '" stroke-width=".16"/>' },
    arrow: { t: 360, say: 'arrow', d: '<path d="M0-.72.5-.12H.18V.68H-.18V-.12H-.5z" fill="' + INK + '"/>' }, half: { t: 360, say: 'half circle', d: '<path d="M-.62.28A.62.62 0 0 1 .62.28z" fill="' + INK + '"/>' }, tee: { t: 360, say: 'letter T', d: '<path d="M-.55-.5H.55M0-.5V.62" fill="none" stroke="' + INK + '" stroke-width=".26"/>' }, tri: { t: 360, say: 'triangle', d: '<path d="M0-.62.6.46H-.6z" fill="#fff" stroke="' + INK + '" stroke-width=".16" stroke-linejoin="round"/>' }
  };
  [1, 2, 3, 4, 5, 6].forEach(function (k) { MARK['d' + k] = { t: 90, say: k + (k === 1 ? ' dot' : ' dots'), d: { 1: [[0, 0]], 2: [[-.42, -.42], [.42, .42]], 3: [[-.46, -.46], [0, 0], [.46, .46]], 4: [[-.42, -.42], [.42, -.42], [-.42, .42], [.42, .42]], 5: [[-.45, -.45], [.45, -.45], [0, 0], [-.45, .45], [.45, .45]], 6: [[-.42, -.5], [-.42, 0], [-.42, .5], [.42, -.5], [.42, 0], [.42, .5]] }[k].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r=".17" fill="' + INK + '"/>'; }).join('') }; });
  function proj(v) { return [26 * v[0] - 14 * v[2], 26 * v[1] + 13 * v[2]]; }
  /* faces: [mark, turn] for the front, the right-hand side and the top */
  function cube(faces) {
    return SEEN.map(function (s, i) { var c = proj(s.n), a = proj(s.R), b = proj(s.D), X = 50 + c[0], Y = 51 + c[1], pt = function (u, v) { return (X + a[0] * u + b[0] * v).toFixed(1) + ',' + (Y + a[1] * u + b[1] * v).toFixed(1); }; return '<polygon points="' + [pt(-1, -1), pt(1, -1), pt(1, 1), pt(-1, 1)].join(' ') + '" fill="' + s.fill + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><g transform="matrix(' + [a[0], a[1], b[0], b[1], X, Y].map(function (v) { return v.toFixed(2); }).join(' ') + ')"><g transform="rotate(' + faces[i][1] + ')">' + MARK[faces[i][0]].d + '</g></g>'; }).join('');
  }
  function viewKey(f) { return f.map(function (x) { return x[0] + (x[1] % MARK[x[0]].t); }).join(' '); }
  function cubeTile(f) { return tile(cube(f), 'A cube. Front: ' + MARK[f[0][0]].say + '. Right: ' + MARK[f[1][0]].say + '. Top: ' + MARK[f[2][0]].say, viewKey(f)); }
  function view(net, marks, turns, h) { /* what you see when the folded net is held in one of the 24 ways */
    var up = foldUp(net), o = []; up.forEach(function (f, i) { var n = hold(h, f.n).join(), R = hold(h, f.R).join(); SEEN.forEach(function (s, j) { if (s.n.join() !== n.replace(/-0/g, '0')) return; R = R.replace(/-0/g, '0'); var z = function (v) { return v.map(function (x) { return x || 0; }).join(); }; o[j] = [marks[i], ((R === z(s.R) ? 0 : R === z(s.D) ? 90 : R === z(neg(s.R)) ? 180 : 270) + turns[i]) % 360]; }); }); return o;
  }
  function netArt(net, marks, turns, max) { var w = span(net, 0) + 1, h = span(net, 1) + 1; return pic(net.map(function (c, i) { return '<rect x="' + (c[0] * 40 + 2) + '" y="' + (c[1] * 40 + 2) + '" width="40" height="40" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + (marks ? '<g transform="translate(' + (c[0] * 40 + 22) + ' ' + (c[1] * 40 + 22) + ') scale(18) rotate(' + turns[i] + ')">' + MARK[marks[i]].d + '</g>' : ''); }).join(''), w * 40 + 4, h * 40 + 4, marks ? 'A net of six squares. ' + net.map(function (c, i) { return 'Column ' + (c[0] + 1) + ' row ' + (c[1] + 1) + ': ' + MARK[marks[i]].say; }).join('. ') : 'A shape made of six squares', max || w * 52); }
  function netTile(net) { var w = span(net, 0) + 1, h = span(net, 1) + 1, s = Math.min(24, 94 / Math.max(w, h)), x0 = 50 - w * s / 2, y0 = 50 - h * s / 2; return tile(net.map(function (c) { return box(x0 + c[0] * s, y0 + c[1] * s, s, s, '#cfe3f5'); }).join(''), 'Six joined squares: ' + net.map(function (c) { return 'column ' + (c[0] + 1) + ' row ' + (c[1] + 1); }).join(', '), JSON.stringify(net)); }
  function anyNet(r) { return norm(spin(r.pick(NETS), r.int(0, 3), r.int(0, 1))).map(function (p) { return [p[0], p[1]]; }); }
  add('cube', 1, 6, function (L, r) {
    for (var go = 0; go < 80; go++) {
      var h, i, f, w;
      if (L === 1) { /* a dice */
        var P = r.mix([[1, 6], [2, 5], [3, 4]]).map(function (p) { return r.mix(p); }), where = r.int(0, 2); f = P.map(function (p) { return ['d' + p[0], p[0] === 2 || p[0] === 3 || p[0] === 6 ? r.pick([0, 90]) : 0]; });
        return { q: 'On a dice, the dots on opposite faces always add up to 7. How many dots are on the ' + ['back', 'left side', 'bottom'][where] + ' of this dice?', art: pic(cube(f), 100, 100, 'A dice. Front: ' + P[0][0] + '. Right: ' + P[1][0] + '. Top: ' + P[2][0] + '.', 170), a: P[where][1], w: r.mix([1, 2, 3, 4, 5, 6].filter(function (v) { return v !== P[where][1] && v !== P[where][0]; })).slice(0, 2).concat([P[where][0]]), hint: 'Find the face opposite the ' + ['back. It is the front.', 'left side. It is the right side.', 'bottom. It is the top.'][where], why: 'The ' + ['front', 'right side', 'top'][where] + ' shows ' + P[where][0] + ', and 7 − ' + P[where][0] + ' = ' + P[where][1] + '.' };
      }
      if (L === 2 || (L === 3 && r.int(0, 2) === 0)) { /* does it fold up? */
        var good = netTile(anyNet(r)), bad = []; for (i = 0; i < 60 && bad.length < 6; i++) { var g = grow(r, 6, L === 2 ? 5 : 4).map(function (p) { return [p[0], p[1]]; }); if (g.length === 6 && !isCube(g) && span(g, 0) < 5 && span(g, 1) < 5) bad.push(netTile(g)); }
        w = take(good, bad, need(L)); if (w.length < need(L)) continue;
        return { q: 'Which of these shapes would fold up to make a cube?', a: good, w: w, pics: true, list: true, hint: 'A cube has six faces. Imagine folding up each square. No two squares may land in the same place.', why: 'This one folds up with one square for each face. In the others, two squares land on top of each other, so there is a gap.' };
      }
      var net = anyNet(r), oriented = L > 4, names = r.some(oriented ? ['disc', 'ring', 'plus', 'gem', 'block', 'arrow', 'half', 'tee', 'tri'] : ['disc', 'ring', 'plus', 'ex', 'block', 'gem'], 6), turns = names.map(function (m) { return MARK[m].t === 360 ? r.int(0, 3) * 90 : 0; }), up = foldUp(net);
      if (L === 3 || (L === 4 && r.int(0, 2) === 0)) { /* opposite faces */
        var a = r.int(0, 5), b = -1; up.forEach(function (x, j) { if (x.n.map(function (v) { return v || 0; }).join() === neg(up[a].n).map(function (v) { return v || 0; }).join()) b = j; });
        var one = function (j) { return tile('<g transform="translate(50 50) scale(38)">' + MARK[names[j]].d + '</g>', MARK[names[j]].say, names[j]); }; w = take(one(b), r.mix([0, 1, 2, 3, 4, 5]).filter(function (j) { return j !== a; }).map(one), need(L));
        return { q: 'This net is folded up to make a cube. Which picture will be on the face opposite the ' + MARK[names[a]].say + '?', art: netArt(net, names, turns), a: one(b), w: w, pics: true, hint: 'In a straight line of squares, a face is opposite the one two squares along.', why: 'When the net is folded, the ' + MARK[names[a]].say + ' and the ' + MARK[names[b]].say + ' face away from each other. The other four pictures are on the faces in between.' };
      }
      var all = HOLDS.map(function (x) { return view(net, names, turns, x); }), keys = all.map(viewKey); f = r.pick(all); if (oriented && !f.some(function (x) { return MARK[x[0]].t === 360; })) continue;
      var opp = {}; up.forEach(function (x, j) { up.forEach(function (y, k) { if (x.n.map(function (v) { return v || 0; }).join() === neg(y.n).map(function (v) { return v || 0; }).join()) opp[names[j]] = names[k]; }); });
      var tries = [[f[1], f[0], f[2]], [f[0], [opp[f[0][0]], r.int(0, 3) * 90], f[2]], [f[0], f[1], [opp[f[1][0]], r.int(0, 3) * 90]], [[opp[f[2][0]], r.int(0, 3) * 90], f[1], f[2]], [f[0], f[2], f[1]]]; r.some(all, 6).forEach(function (v) { tries.push([v[1], v[0], v[2]]); });
      if (oriented) { var turnOne = f.map(function (x) { return x.slice(); }), pickOne = r.pick([0, 1, 2].filter(function (j) { return MARK[f[j][0]].t === 360; })); [180, 90, 270].forEach(function (d) { var c = f.map(function (x) { return x.slice(); }); c[pickOne][1] = (turnOne[pickOne][1] + d) % 360; tries.unshift(c); }); }
      tries = r.mix(tries.filter(function (c) { return keys.indexOf(viewKey(c)) < 0; }).slice(0, 7)); w = take(cubeTile(f), tries.map(cubeTile), 4); if (w.length < 4) continue;
      return { q: 'This net is folded up with the pictures on the outside. Which cube does it make?', art: netArt(net, names, turns), a: cubeTile(f), w: w, pics: true, hint: 'First cross out any cube that shows two pictures from opposite faces. Then check which way round the others go.', why: 'Only this cube matches the net. Each of the others shows two opposite faces together' + (oriented ? ', puts the pictures in the wrong order, or turns one of them the wrong way.' : ' or puts the pictures in the wrong order.') };
    }
  });

  /* ---------- 6. Stacks of blocks ---------- */
  /* H[i][j] is the height of a tower. i goes to the right along the front, j comes towards the front.
     Towers never get taller towards the front, so the top of every tower can be seen. */
  function stack(H, arrow) {
    var a = H.length, b = H[0].length, top = Math.max.apply(null, H.map(function (x) { return Math.max.apply(null, x); })), dx = 19, dy = 11, dz = 22, P = function (i, j, z) { return [(i - j) * dx, (i + j) * dy - z * dz]; }, o = '', face = function (pts, fill) { o += '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>'; };
    for (var s = 0; s < a + b - 1; s++) for (var i = 0; i < a; i++) { var j = s - i; if (j < 0 || j >= b) continue; for (var z = 0; z < H[i][j]; z++) { face([P(i, j, z + 1), P(i + 1, j, z + 1), P(i + 1, j + 1, z + 1), P(i, j + 1, z + 1)], '#fff'); face([P(i, j + 1, z + 1), P(i + 1, j + 1, z + 1), P(i + 1, j + 1, z), P(i, j + 1, z)], '#b9d6ee'); face([P(i + 1, j, z + 1), P(i + 1, j + 1, z + 1), P(i + 1, j + 1, z), P(i + 1, j, z)], '#7fb0d8'); } }
    var x0 = -b * dx - 6, x1 = a * dx + 6, y0 = -top * dz - 6, y1 = (a + b) * dy + 6;
    if (arrow) { var p = arrow === 'front' ? [P(a / 2, b + .35, 0), P(a / 2, b + 1.25, 0)] : [P(a + .35, b / 2, 0), P(a + 1.25, b / 2, 0)], ux = p[0][0] - p[1][0], uy = p[0][1] - p[1][1], len = Math.sqrt(ux * ux + uy * uy); ux /= len; uy /= len; o += '<path d="M' + p[1][0].toFixed(1) + ' ' + p[1][1].toFixed(1) + 'L' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1) + 'M' + (p[0][0] - ux * 8 - uy * 6).toFixed(1) + ' ' + (p[0][1] - uy * 8 + ux * 6).toFixed(1) + 'L' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1) + 'L' + (p[0][0] - ux * 8 + uy * 6).toFixed(1) + ' ' + (p[0][1] - uy * 8 - ux * 6).toFixed(1) + '" fill="none" stroke="#a32b36" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="' + p[1][0].toFixed(1) + '" y="' + (p[1][1] + 15).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#a32b36">' + arrow + '</text>'; x0 -= 22; x1 += 22; y1 = Math.max(y1, p[1][1] + 20); }
    return '<svg viewBox="' + x0 + ' ' + y0 + ' ' + (x1 - x0) + ' ' + (y1 - y0).toFixed(0) + '" role="img" aria-label="Towers of cubes. ' + H.map(function (row, i) { return 'Row ' + (i + 1) + ' from the left, back to front: ' + row.join(', '); }).join('. ') + '." style="max-width:' + Math.min(300, (x1 - x0) * 1.9).toFixed(0) + 'px">' + o + '</svg>';
  }
  function towers(r, a, b, top) { for (;;) { var H = [], i, j, n = 0; for (i = 0; i < a; i++) { H.push([]); for (j = 0; j < b; j++) { var m = Math.min(i ? H[i - 1][j] : top, j ? H[i][j - 1] : top); H[i].push(!i && !j ? r.int(Math.max(1, top - 1), top) : r.int(Math.max(0, m - 2), m)); n += H[i][j]; } } if (n > 2 && H[a - 1].some(Boolean) && H.some(function (x) { return x[b - 1]; }) && uniq([].concat.apply([], H)).length > 1) return H; } }
  function plate(heights, n) { /* a flat view: squares standing on the ground */ var s = 88 / n, x0 = 50 - heights.length * s / 2, o = ''; heights.forEach(function (h, i) { for (var z = 0; z < h; z++) o += box(x0 + i * s, 94 - (z + 1) * s, s, s, '#b9d6ee'); }); return tile(o, 'Columns of squares from left to right: ' + heights.join(', '), heights.join()); }
  function plan2(M, n, nums) { /* from above: M[j][i], with the front at the bottom */ var s = 88 / n, x0 = 50 - M[0].length * s / 2, y0 = 50 - M.length * s / 2, o = ''; M.forEach(function (row, j) { row.forEach(function (v, i) { if (v) o += box(x0 + i * s, y0 + j * s, s, s, nums ? '#fff' : '#b9d6ee') + (nums ? text((x0 + i * s + s / 2).toFixed(1), (y0 + j * s + s / 2 + 7).toFixed(1), v, 20) : ''); }); }); return tile(o, 'Seen from above, back row first: ' + M.map(function (row) { return row.map(function (v) { return nums ? v : v ? 'square' : 'gap'; }).join(' '); }).join('; '), JSON.stringify(M)); }
  add('block', 1, 6, function (L, r) {
    for (var go = 0; go < 80; go++) {
      var size = [r.pick([[2, 2, 3], [3, 2, 2], [2, 3, 2], [2, 2, 4]]), r.pick([[3, 2, 3], [2, 3, 3], [3, 3, 2]]), [3, 3, 3], [3, 3, 3], [3, 3, 4], [4, 3, 4]][L - 1], a = size[0], b = size[1], H = towers(r, a, b, size[2]), flat = [].concat.apply([], H), sum = flat.reduce(function (x, y) { return x + y; }, 0), most = Math.max.apply(null, flat), kind = L < 3 ? 0 : L === 3 ? r.pick([0, 1]) : L === 4 ? r.pick([1, 2, 3]) : L === 5 ? r.pick([0, 2, 3, 4]) : r.pick([0, 3, 4, 5]), w;
      if (kind === 0) { var feet = flat.filter(Boolean).length, front = flat.length; if (sum < 4) continue; return { q: 'How many cubes are in this stack? There are no gaps, so every cube stands on the ground or on another cube.', art: stack(H), a: sum, w: [sum - 1, sum + 1, sum - feet > 2 ? sum - feet : sum + 3, sum + 2, sum - 2, sum + front].filter(function (v) { return v > 0; }), hint: 'Count one tower at a time. Write down how tall each one is, then add.', why: 'The towers are ' + flat.filter(Boolean).sort(function (x, y) { return y - x; }).join(' + ') + ' = ' + sum + '.' }; }
      if (kind === 5) { var full = a * b * most; if (full === sum || full - sum > 24) continue; return { q: 'This stack is part of a solid block that is ' + a + ' cubes wide, ' + b + ' cubes deep and ' + most + ' cubes high. How many more cubes are needed to finish it?', art: stack(H), a: full - sum, w: [sum, full, full - sum + 1, full - sum - 1, full - sum + 2, full - sum - 2].filter(function (v) { return v > 0; }), hint: 'How many cubes are in the finished block? How many are here already?', why: a + ' × ' + b + ' × ' + most + ' = ' + full + '. There are ' + sum + ' cubes already, and ' + full + ' − ' + sum + ' = ' + (full - sum) + '.' }; }
      var M = []; for (var j = 0; j < b; j++) { M.push([]); for (var i = 0; i < a; i++) M[j].push(H[i][j]); }
      var bump = function (l, top2) { var c = l.slice(), k = r.int(0, c.length - 1); c[k] = c[k] === top2 ? c[k] - 1 : Math.max(0, c[k] + r.pick([1, -1])); return c; };
      if (kind === 1 || kind === 4) { var nums = kind === 4, good = plan2(M.map(function (x) { return nums ? x : x.map(function (v) { return v ? 1 : 0; }); }), 4, nums), tries = []; var tidy = function (m) { return m.map(function (x) { return nums ? x : x.map(function (v) { return v ? 1 : 0; }); }); };
        tries.push(plan2(tidy(M.map(function (x) { return x.slice().reverse(); })), 4, nums), plan2(tidy(M.slice().reverse()), 4, nums)); for (i = 0; i < 14; i++) { var c = tidy(M).map(function (x) { return x.slice(); }), y = r.int(0, b - 1), x = r.int(0, a - 1); if (nums) c[y][x] = Math.max(1, c[y][x] + r.pick([1, -1])); else c[y][x] = c[y][x] ? 0 : 1; if ([].concat.apply([], c).some(Boolean)) tries.push(plan2(c, 4, nums)); }
        w = take(good, tries, need(L)); if (w.length < need(L)) continue;
        return { q: nums ? 'You look down on this stack from above. Which plan shows how many cubes are in each tower? The front is at the bottom of the plan.' : 'You look straight down on this stack from above. What do you see? The front is at the bottom.', art: stack(H, 'front'), a: good, w: w, pics: true, hint: nums ? 'Start with the tower at the back. How tall is it? Then work along each row.' : 'It does not matter how tall the towers are. Which places have a tower?', why: nums ? 'From the back row to the front row, the towers are ' + M.map(function (z) { return z.filter(Boolean).join(', '); }).filter(Boolean).join(' then ') + '.' : 'From above you see one square for each tower: ' + flat.filter(Boolean).length + ' squares.' }; }
      var side = kind === 3, line = []; if (!side) for (i = 0; i < a; i++) line.push(Math.max.apply(null, H[i])); else for (j = b - 1; j >= 0; j--) line.push(Math.max.apply(null, M[j]));
      while (line.length && !line[line.length - 1]) line.pop(); while (line.length && !line[0]) line.shift(); if (line.length < 2) continue;
      var other = side ? H.map(function (x) { return Math.max.apply(null, x); }) : M.map(function (x) { return Math.max.apply(null, x); }), t2 = [line.slice().reverse(), other, other.slice().reverse()]; for (i = 0; i < 12; i++) t2.push(bump(line, most)); t2.push(line.concat([1]), line.slice(0, -1));
      w = take(plate(line, 4), t2.filter(function (l) { return l.length && l.every(Boolean); }).map(function (l) { return plate(l, 4); }), need(L)); if (w.length < need(L)) continue;
      return { q: side ? 'You look at this stack from the side, along the arrow. What do you see?' : 'You look at this stack from the front, along the arrow. What do you see?', art: stack(H, side ? 'side' : 'front'), a: plate(line, 4), w: w, pics: true, hint: 'For each column, only the tallest tower matters. The shorter ones are in front of it or behind it.', why: 'From left to right, the tallest towers are ' + line.join(', ') + ' high.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
