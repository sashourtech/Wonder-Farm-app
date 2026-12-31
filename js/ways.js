/* Other ways to calculate, with pictures. Same quiz shape as maths.js. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick;
  /* Higher years use the same ideas with bigger numbers: tens times bigger in Year 4, a hundred times in Years 5 and 6.
     Without a year, everything is exactly as it was for Year 3. */
  var SIZE = { 4: 10, 5: 100, 6: 100 };
  var size = function (year) { return SIZE[year] || 1; };
  var f = function (n) { return typeof n === 'number' && n > 999 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : n; };
  /* Answers above 4 digits are marked as large, so the number pad and the checks allow them. */
  function done(q, m) { if (m > 1) { q.format = 'large'; q.shown = f(+q.a); } return q; }
  function line(points, labels, back) {
    var w = 320, step = (w - 60) / (points.length - 1), s = '<svg viewBox="0 0 320 110" style="max-width:420px" role="img" aria-label="Number line from ' + f(points[0]) + ' with jumps ' + labels.join(', ') + '"><path d="M10 80H310" stroke="#3b2a1a" stroke-width="3"/>';
    points.forEach(function (n, i) { var x = 30 + i * step; s += '<path d="M' + x + ' 73v14" stroke="#3b2a1a" stroke-width="3"/><text x="' + x + '" y="104" font-size="15" font-weight="700" text-anchor="middle">' + f(n) + '</text>'; });
    labels.forEach(function (t, i) { var x = 30 + i * step, m = x + step / 2; s += '<path d="M' + x + ' 72Q' + m + ' 20 ' + (x + step) + ' 72" fill="none" stroke="' + (back && i === labels.length - 1 ? '#a13a54' : '#2f6b3a') + '" stroke-width="3"/><text x="' + m + '" y="30" font-size="16" font-weight="800" text-anchor="middle">' + t + '</text>'; });
    return s + '</svg>';
  }
  function boxes(tens, ones, k, hide) {
    return '<svg viewBox="0 0 320 130" style="max-width:420px" role="img" aria-label="A rectangle ' + k + ' high split into ' + f(tens) + ' and ' + f(ones) + '"><text x="120" y="18" font-size="16" font-weight="800" text-anchor="middle">' + f(tens) + '</text><text x="265" y="18" font-size="16" font-weight="800" text-anchor="middle">' + f(ones) + '</text><text x="14" y="78" font-size="16" font-weight="800">' + k + '</text><rect x="30" y="26" width="180" height="90" fill="#dcf2d2" stroke="#2f6b3a" stroke-width="3"/><rect x="220" y="26" width="90" height="90" fill="#fff3d2" stroke="#a86410" stroke-width="3"/><text x="120" y="78" font-size="22" font-weight="800" text-anchor="middle">' + (hide === 0 ? '?' : f(tens * k)) + '</text><text x="265" y="78" font-size="22" font-weight="800" text-anchor="middle">' + (hide === 1 ? '?' : f(ones * k)) + '</text></svg>';
  }
  function jumps(l, year) {
    var m = size(year);
    var b = l === 1 ? R(12, 48) : R(112, 396), ten = Math.ceil((b + 1) / 10) * 10, a, pts, sizes;
    if (l === 1) a = ten + R(12, 39); else a = Math.ceil((ten + 1) / 100) * 100 + R(l === 2 ? 2 : 105, l === 2 ? 60 : 390);
    var mid = l === 1 ? Math.floor(a / 10) * 10 : Math.floor(a / 100) * 100;
    a *= m; b *= m;
    pts = [b, ten * m, mid * m, a].filter(function (n, i, all) { return i === 0 || n > all[i - 1]; });
    sizes = pts.slice(1).map(function (n, i) { return n - pts[i]; });
    if (Math.random() < 0.5) { var h = R(0, sizes.length - 1); return done({ q: 'How big is the missing jump?', a: String(sizes[h]), art: line(pts, sizes.map(function (x, i) { return i === h ? '?' : '+' + f(x); })), why: 'From ' + f(pts[h]) + ' to ' + f(pts[h + 1]) + ' is ' + f(sizes[h]) + '.' }, m); }
    return done({ q: 'Add the jumps: what is ' + f(a) + ' − ' + f(b) + '?', a: String(a - b), art: line(pts, sizes.map(function (x) { return '+' + f(x); })), why: sizes.map(f).join(' + ') + ' = ' + f(a - b) + '.' }, m);
  }
  function split(l, year) {
    var m = size(year), t = R(1, l === 1 ? 3 : 8) * 10 * m, o = R(1, l === 1 ? 4 : 9) * m, k = P(l === 1 ? [2, 3, 5] : [3, 4, 8]), h = R(0, 2);
    if (h < 2) return done({ q: 'What number goes in the box with the question mark?', a: String((h ? o : t) * k), art: boxes(t, o, k, h), why: f(h ? o : t) + ' × ' + k + ' = ' + f((h ? o : t) * k) + '.' }, m);
    return done({ q: 'Put the two parts together: what is ' + f(t + o) + ' × ' + k + '?', a: String((t + o) * k), art: boxes(t, o, k), why: f(t * k) + ' + ' + f(o * k) + ' = ' + f((t + o) * k) + '.' }, m);
  }
  function adjust(l, year) {
    var m = size(year), a = l === 1 ? R(23, 68) : R(125, 640), round = l === 3 ? P([100, 200, 300]) : l === 2 ? 100 : P([10, 20, 30]), off = P(l === 1 ? [1] : [1, 2]), b = round - off;
    var plus = l === 3 ? Math.random() < 0.5 : true;
    if (!plus && a <= round) a += round;
    a *= m; round *= m; off *= m; b *= m;
    if (plus) return done({ q: f(a) + ' + ' + f(b) + ': jump ' + f(round) + ', then go back ' + off + '. What is the answer?', a: String(a + b), art: line([a, '?', a + round], ['', '−' + off], true).replace('</svg>', '<text x="160" y="14" font-size="15" text-anchor="middle">First jump +' + f(round) + '</text></svg>'), why: f(a) + ' + ' + f(round) + ' = ' + f(a + round) + ', then take ' + off + '.' }, m);
    return done({ q: f(a) + ' − ' + f(b) + ': take away ' + f(round) + ', then give ' + off + ' back. What is the answer?', a: String(a - b), art: line([a - round, '?', a], ['+' + off, ''], false).replace('</svg>', '<text x="160" y="14" font-size="15" text-anchor="middle">First jump back ' + f(round) + '</text></svg>'), why: f(a) + ' − ' + f(round) + ' = ' + f(a - round) + ', then add ' + off + '.' }, m);
  }
  var WAYS = ['Count up on a number line', 'Round and adjust', 'Column method', 'Split into parts'];
  function best(l, year) {
    var m = size(year), t = R(0, 3), q, why, h;
    if (t === 0) { h = R(2, 8) * 100 * m; q = f(h + R(1, 6)) + ' − ' + f(h - R(1, 6)); why = 'The numbers are very close, so counting up is quickest.'; }
    else if (t === 1) { q = f(R(123, 685) * m) + ' + '; h = P([99, 199, 298]); q += f(h % 100 === 99 ? (h + 1) * m - 1 : (h + 2) * m - 2); why = 'One number is nearly a whole ' + (m === 1 ? 'hundred' : 'thousand') + '.'; }
    else if (t === 2) { q = f((R(5, 8) * 100 + R(2, 4) * 10 + R(1, 4)) * m + (m > 1 ? R(1, 4) : 0)) + ' − ' + f((R(1, 3) * 100 + R(6, 8) * 10 + R(6, 8)) * m + (m > 1 ? R(6, 8) : 0)); why = 'The numbers are awkward and far apart. Columns keep them tidy.'; }
    else { q = (R(2, 8) * 10 + R(3, 9) + (m > 1 ? R(1, 4) * 100 : 0)) + ' × ' + P([3, 4, 8]); why = 'Split into ' + (m > 1 ? 'hundreds, ' : '') + 'tens and ones. Short multiplying does the same job.'; }
    return { q: 'Which way would you choose for ' + q + '?', a: WAYS[t], choices: WAYS.slice(), why: why };
  }
  WF.ways = [
    { id: 'way_jumps', name: 'Number line jumps', note: 'Count up to find the difference', make: jumps },
    { id: 'way_split', name: 'Split into parts', note: 'Times sums as two boxes', make: split },
    { id: 'way_adjust', name: 'Round and adjust', note: 'Nearly 10 or 100? Jump, then fix', make: adjust },
    { id: 'way_best', name: 'Which way is best?', note: 'Choose your method', make: best }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
