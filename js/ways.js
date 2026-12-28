/* Other ways to calculate, with pictures. Same quiz shape as maths.js. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick;
  function line(points, labels, back) {
    var w = 320, step = (w - 60) / (points.length - 1), s = '<svg viewBox="0 0 320 110" style="max-width:420px" role="img" aria-label="Number line from ' + points[0] + ' with jumps ' + labels.join(', ') + '"><path d="M10 80H310" stroke="#3b2a1a" stroke-width="3"/>';
    points.forEach(function (n, i) { var x = 30 + i * step; s += '<path d="M' + x + ' 73v14" stroke="#3b2a1a" stroke-width="3"/><text x="' + x + '" y="104" font-size="15" font-weight="700" text-anchor="middle">' + n + '</text>'; });
    labels.forEach(function (t, i) { var x = 30 + i * step, m = x + step / 2; s += '<path d="M' + x + ' 72Q' + m + ' 20 ' + (x + step) + ' 72" fill="none" stroke="' + (back && i === labels.length - 1 ? '#a13a54' : '#2f6b3a') + '" stroke-width="3"/><text x="' + m + '" y="30" font-size="16" font-weight="800" text-anchor="middle">' + t + '</text>'; });
    return s + '</svg>';
  }
  function boxes(tens, ones, k, hide) {
    return '<svg viewBox="0 0 320 130" style="max-width:420px" role="img" aria-label="A rectangle ' + k + ' high split into ' + tens + ' and ' + ones + '"><text x="120" y="18" font-size="16" font-weight="800" text-anchor="middle">' + tens + '</text><text x="265" y="18" font-size="16" font-weight="800" text-anchor="middle">' + ones + '</text><text x="14" y="78" font-size="16" font-weight="800">' + k + '</text><rect x="30" y="26" width="180" height="90" fill="#dcf2d2" stroke="#2f6b3a" stroke-width="3"/><rect x="220" y="26" width="90" height="90" fill="#fff3d2" stroke="#a86410" stroke-width="3"/><text x="120" y="78" font-size="22" font-weight="800" text-anchor="middle">' + (hide === 0 ? '?' : tens * k) + '</text><text x="265" y="78" font-size="22" font-weight="800" text-anchor="middle">' + (hide === 1 ? '?' : ones * k) + '</text></svg>';
  }
  function jumps(l) {
    var b = l === 1 ? R(12, 48) : R(112, 396), ten = Math.ceil((b + 1) / 10) * 10, a, pts, sizes;
    if (l === 1) a = ten + R(12, 39); else a = Math.ceil((ten + 1) / 100) * 100 + R(l === 2 ? 2 : 105, l === 2 ? 60 : 390);
    var mid = l === 1 ? Math.floor(a / 10) * 10 : Math.floor(a / 100) * 100;
    pts = [b, ten, mid, a].filter(function (n, i, all) { return i === 0 || n > all[i - 1]; });
    sizes = pts.slice(1).map(function (n, i) { return n - pts[i]; });
    if (Math.random() < 0.5) { var h = R(0, sizes.length - 1); return { q: 'How big is the missing jump?', a: String(sizes[h]), art: line(pts, sizes.map(function (x, i) { return i === h ? '?' : '+' + x; })), why: 'From ' + pts[h] + ' to ' + pts[h + 1] + ' is ' + sizes[h] + '.' }; }
    return { q: 'Add the jumps: what is ' + a + ' − ' + b + '?', a: String(a - b), art: line(pts, sizes.map(function (x) { return '+' + x; })), why: sizes.join(' + ') + ' = ' + (a - b) + '.' };
  }
  function split(l) {
    var t = R(1, l === 1 ? 3 : 8) * 10, o = R(1, l === 1 ? 4 : 9), k = P(l === 1 ? [2, 3, 5] : [3, 4, 8]), h = R(0, 2);
    if (h < 2) return { q: 'What number goes in the box with the question mark?', a: String((h ? o : t) * k), art: boxes(t, o, k, h), why: (h ? o : t) + ' × ' + k + ' = ' + (h ? o : t) * k + '.' };
    return { q: 'Put the two parts together: what is ' + (t + o) + ' × ' + k + '?', a: String((t + o) * k), art: boxes(t, o, k), why: t * k + ' + ' + o * k + ' = ' + (t + o) * k + '.' };
  }
  function adjust(l) {
    var a = l === 1 ? R(23, 68) : R(125, 640), round = l === 3 ? P([100, 200, 300]) : l === 2 ? 100 : P([10, 20, 30]), off = P(l === 1 ? [1] : [1, 2]), b = round - off;
    var plus = l === 3 ? Math.random() < 0.5 : true;
    if (!plus && a <= round) a += round;
    if (plus) return { q: a + ' + ' + b + ': jump ' + round + ', then go back ' + off + '. What is the answer?', a: String(a + b), art: line([a, '?', a + round], ['', '−' + off], true).replace('</svg>', '<text x="160" y="14" font-size="15" text-anchor="middle">First jump +' + round + '</text></svg>'), why: a + ' + ' + round + ' = ' + (a + round) + ', then take ' + off + '.' };
    return { q: a + ' − ' + b + ': take away ' + round + ', then give ' + off + ' back. What is the answer?', a: String(a - b), art: line([a - round, '?', a], ['+' + off, ''], false).replace('</svg>', '<text x="160" y="14" font-size="15" text-anchor="middle">First jump back ' + round + '</text></svg>'), why: a + ' − ' + round + ' = ' + (a - round) + ', then add ' + off + '.' };
  }
  var WAYS = ['Count up on a number line', 'Round and adjust', 'Column method', 'Split into parts'];
  function best() {
    var t = R(0, 3), q, why, h;
    if (t === 0) { h = R(2, 8) * 100; q = (h + R(1, 6)) + ' − ' + (h - R(1, 6)); why = 'The numbers are very close, so counting up is quickest.'; }
    else if (t === 1) { q = R(123, 685) + ' + ' + P([99, 199, 298]); why = 'One number is nearly a whole hundred.'; }
    else if (t === 2) { q = (R(5, 8) * 100 + R(2, 4) * 10 + R(1, 4)) + ' − ' + (R(1, 3) * 100 + R(6, 8) * 10 + R(6, 8)); why = 'The numbers are awkward and far apart. Columns keep them tidy.'; }
    else { q = (R(2, 8) * 10 + R(3, 9)) + ' × ' + P([3, 4, 8]); why = 'Split into tens and ones. Short multiplying does the same job.'; }
    return { q: 'Which way would you choose for ' + q + '?', a: WAYS[t], choices: WAYS.slice(), why: why };
  }
  WF.ways = [
    { id: 'way_jumps', name: 'Number line jumps', note: 'Count up to find the difference', make: jumps },
    { id: 'way_split', name: 'Split into parts', note: 'Times sums as two boxes', make: split },
    { id: 'way_adjust', name: 'Round and adjust', note: 'Nearly 10 or 100? Jump, then fix', make: adjust },
    { id: 'way_best', name: 'Which way is best?', note: 'Choose your method', make: best }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
