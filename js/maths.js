/* Maths question makers, following the national curriculum areas. Year 3 comes first, then Years 4 to 6 further down.
   Each returns {q, a, choices?, art?, why}. Level 1 is gentlest, level 3 stretches. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick, S = WF.shuffle;
  var THINGS = ['apples', 'eggs', 'carrots', 'strawberries', 'pumpkins', 'seeds'];

  function choice(q, a, others, why, art) { return { q: q, a: a, choices: S([a].concat(others)), why: why, art: art || '' }; }
  function type(q, a, why, art) { return { q: q, a: String(a), why: why, art: art || '' }; }

  function dots(rows, cols) {
    var s = '<svg viewBox="0 0 ' + cols * 24 + ' ' + rows * 24 + '" style="max-width:' + cols * 34 + 'px" role="img" aria-label="' + rows + ' rows of ' + cols + ' eggs">';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += '<ellipse cx="' + (c * 24 + 12) + '" cy="' + (r * 24 + 12) + '" rx="8" ry="10" fill="#f2b632" stroke="#6b4a2f" stroke-width="1.5"/>';
    return s + '</svg>';
  }
  function blocks(n) {
    var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, s = '<div class="blocks" aria-label="' + h + ' hundreds, ' + t + ' tens, ' + o + ' ones">';
    for (var i = 0; i < h; i++) s += '<i class="h"></i>';
    for (i = 0; i < t; i++) s += '<i class="t"></i>';
    for (i = 0; i < o; i++) s += '<i class="o"></i>';
    return s + '</div>';
  }
  function fracArt(n, d) {
    var s = '<svg viewBox="0 0 ' + (d * 30 + 2) + ' 34" style="max-width:' + d * 46 + 'px" role="img" aria-label="' + n + ' of ' + d + ' equal parts shaded">';
    for (var i = 0; i < d; i++) s += '<rect x="' + (i * 30 + 1) + '" y="1" width="30" height="32" fill="' + (i < n ? '#2f6b3a' : '#fff') + '" stroke="#3b2a1a" stroke-width="2"/>';
    return s + '</svg>';
  }
  function clock(h, m) {
    var s = '<svg viewBox="0 0 120 120" style="max-width:180px" role="img" aria-label="A clock face"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#6b4a2f" stroke-width="4"/>';
    for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; s += '<text x="' + (60 + 43 * Math.sin(a)).toFixed(1) + '" y="' + (64 - 43 * Math.cos(a)).toFixed(1) + '" font-size="11" text-anchor="middle">' + i + '</text>'; }
    var ha = (h % 12 + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
    s += '<line x1="60" y1="60" x2="' + (60 + 24 * Math.sin(ha)) + '" y2="' + (60 - 24 * Math.cos(ha)) + '" stroke="#3b2a1a" stroke-width="6" stroke-linecap="round"/>';
    s += '<line x1="60" y1="60" x2="' + (60 + 36 * Math.sin(ma)) + '" y2="' + (60 - 36 * Math.cos(ma)) + '" stroke="#b23a5a" stroke-width="3" stroke-linecap="round"/>';
    return s + '</svg>';
  }
  function bars(items) {
    var s = '<svg viewBox="0 0 220 150" style="max-width:340px" role="img" aria-label="Bar chart: ' + items.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') + '">';
    for (var v = 0; v <= 20; v += 4) s += '<line x1="22" x2="218" y1="' + (125 - v * 5.5) + '" y2="' + (125 - v * 5.5) + '" stroke="#ddd"/><text x="18" y="' + (129 - v * 5.5) + '" font-size="9" text-anchor="end">' + v + '</text>';
    items.forEach(function (x, i) { s += '<rect x="' + (34 + i * 62) + '" y="' + (125 - x[1] * 5.5) + '" width="36" height="' + x[1] * 5.5 + '" fill="' + ['#2f6b3a', '#d97b29', '#3a78a8'][i] + '"/><text x="' + (52 + i * 62) + '" y="140" font-size="10" text-anchor="middle">' + x[0] + '</text>'; });
    return s + '</svg>';
  }
  function money(p) { return p >= 100 ? '£' + (p / 100).toFixed(2) : p + 'p'; }

  root.WF.skills = [
    { id: 'place', name: 'Hundreds, tens and ones', tip: 'A 3-digit number is made of hundreds, tens and ones. 352 is 3 hundreds, 5 tens and 2 ones.', make: function (l) {
      var n = l === 1 ? R(11, 99) : R(101, 999);
      if (l < 3) return type('What number do these blocks show?', n, 'Count hundreds, then tens, then ones: ' + n + '.', blocks(n));
      var d = P([10, 100]), up = P([true, false]); n = R(200, 880);
      return type('What is ' + d + (up ? ' more than ' : ' less than ') + n + '?', up ? n + d : n - d, 'Only the ' + (d === 10 ? 'tens' : 'hundreds') + ' change, unless you cross a boundary.'); } },
    { id: 'compare', name: 'Bigger, smaller, in order', tip: 'Compare hundreds first. If they match, compare tens, then ones.', make: function (l) {
      var max = [99, 999, 999][l - 1], set = [];
      var base = R(1, 8);
      while (set.length < 3) { var n = l === 3 ? base * 100 + R(0, 99) : R(10, max); if (set.indexOf(n) < 0) set.push(n); }
      var big = P([true, false]), a = (big ? Math.max : Math.min).apply(null, set);
      return choice('Which number is the ' + (big ? 'biggest' : 'smallest') + '?', String(a), set.filter(function (x) { return x !== a; }).map(String), 'Line them up and compare from the left: ' + a + ' is the ' + (big ? 'biggest' : 'smallest') + '.'); } },
    { id: 'add', name: 'Adding', tip: 'Add the ones, then the tens, then the hundreds. If a column makes 10 or more, carry one to the next column.', make: function (l) {
      var a = l === 1 ? R(12, 60) : l === 2 ? R(120, 600) : R(150, 690), b = l === 1 ? R(3, 30) : l === 2 ? R(15, 99) : R(120, 300);
      return type(a + ' + ' + b + ' = ?', a + b, 'Split ' + b + ' into parts and add them one at a time. The answer is ' + (a + b) + '.'); } },
    { id: 'sub', name: 'Taking away', tip: 'You can count up from the smaller number to find the difference. A number line helps.', make: function (l) {
      var a = l === 1 ? R(20, 70) : l === 2 ? R(200, 700) : R(400, 900), b = l === 1 ? R(3, 15) : l === 2 ? R(14, 90) : R(130, 390);
      return type(a + ' − ' + b + ' = ?', a - b, 'Check by adding back: ' + (a - b) + ' + ' + b + ' = ' + a + '.'); } },
    { id: 'times', name: 'Times and arrays', tip: 'Multiplying means equal groups. 3 rows of 4 is 3 × 4 = 12.', make: function (l) {
      if (l === 3) { var a = R(12, 34), b = P([2, 3, 4, 5]); return type(a + ' × ' + b + ' = ?', a * b, 'Split it: ' + (a - a % 10) + ' × ' + b + ' and ' + (a % 10) + ' × ' + b + ', then add.'); }
      var t = P(l === 1 ? [2, 5, 10] : [3, 4, 8]), r = R(2, l === 1 ? 5 : 8);
      return type(r + ' × ' + t + ' = ?', r * t, r + ' rows of ' + t + ' makes ' + r * t + '.', dots(r, t)); } },
    { id: 'share', name: 'Sharing and dividing', tip: 'Dividing is sharing into equal groups. It undoes multiplying.', make: function (l) {
      var t = P(l === 1 ? [2, 5, 10] : [3, 4, 8]), k = R(2, l === 3 ? 12 : 6), th = P(THINGS);
      if (l === 3) { var rem = R(1, t - 1); return type((k * t + rem) + ' ' + th + ' go into baskets of ' + t + '. How many are left over?', rem, k + ' full baskets use ' + k * t + ', so ' + rem + ' are left over.'); }
      return type('Share ' + k * t + ' ' + th + ' equally into ' + t + ' baskets. How many in each?', k, t + ' × ' + k + ' = ' + k * t + ', so each basket gets ' + k + '.'); } },
    { id: 'frac', name: 'Fractions', tip: 'The bottom number says how many equal parts. The top number says how many of them.', make: function (l) {
      var d = P([3, 4, 5, 8]), n = R(1, d - 1);
      if (l === 1) return choice('What fraction is shaded?', n + '/' + d, [(d - n === n ? n + 1 : d - n) + '/' + d, n + '/' + (d + 1), d + '/' + (d + 2)], n + ' of the ' + d + ' equal parts are shaded.', fracArt(n, d));
      if (l === 2) { var k = R(2, 6); return type('What is 1/' + d + ' of ' + d * k + ' ' + P(THINGS) + '?', k, 'Share ' + d * k + ' into ' + d + ' equal groups: ' + k + ' in each.'); }
      var x = R(1, 3), y = R(1, 3), den = 8; return choice(x + '/' + den + ' + ' + y + '/' + den + ' = ?', (x + y) + '/' + den, [(x + y) + '/16', (x + y + 1) + '/' + den, (x + y - 1) + '/' + den], 'The parts are the same size, so add the top numbers only.'); } },
    { id: 'money', name: 'Money at the farm shop', tip: '100p makes £1. To find change, count up from the price to the money you paid.', make: function (l) {
      var a = R(2, 9) * 5, b = R(2, 9) * 5;
      if (l === 1) return type('A plum costs ' + a + 'p and a pear costs ' + b + 'p. How many pence altogether?', a + b, a + 'p + ' + b + 'p = ' + (a + b) + 'p.');
      var price = l === 2 ? R(4, 19) * 5 : R(105, 195), paid = l === 2 ? 100 : 200;
      return type('Honey costs ' + money(price) + '. You pay ' + money(paid) + '. How many pence change?', paid - price, 'Count up from ' + money(price) + ' to ' + money(paid) + ': ' + (paid - price) + 'p.'); } },
    { id: 'time', name: 'Telling the time', tip: 'The short hand shows hours. The long hand shows minutes: each number is 5 minutes.', make: function (l) {
      var h = R(1, 12), m = l === 1 ? P([0, 30]) : l === 2 ? P([0, 15, 30, 45]) : R(1, 11) * 5;
      var f = function (hh, mm) { return hh + ':' + String(mm).padStart(2, '0'); };
      return choice('What time is it?', f(h, m), [f(h % 12 + 1, m), f(h, (m + 30) % 60), f((h + 5) % 12 + 1, (m + 15) % 60)], 'The long hand shows ' + m + ' minutes and the time is ' + f(h, m) + '.', clock(h, m)); } },
    { id: 'measure', name: 'Length, mass and perimeter', tip: '100 cm = 1 m. 1000 g = 1 kg. Perimeter is the distance all the way round.', make: function (l) {
      if (l === 1) { var m = R(2, 9); return type('A fence is ' + m + ' m long. How many centimetres is that?', m * 100, m + ' × 100 cm = ' + m * 100 + ' cm.'); }
      if (l === 2) { var w = R(3, 12), h = R(2, 9); return type('A vegetable bed is ' + w + ' m long and ' + h + ' m wide. What is its perimeter in metres?', 2 * (w + h), 'Add all four sides: ' + w + ' + ' + h + ' + ' + w + ' + ' + h + '.'); }
      var g = R(2, 18) * 50; return type('A sack holds 1 kg of oats. The hens eat ' + g + ' g. How many grams are left?', 1000 - g, '1 kg is 1000 g, and 1000 − ' + g + ' = ' + (1000 - g) + '.'); } },
    { id: 'shape', name: 'Shapes and angles', tip: 'A right angle is a quarter turn. Two right angles make a half turn.', make: function (l) {
      if (l === 1) { var s = P([['triangle', 3], ['square', 4], ['pentagon', 5], ['hexagon', 6], ['octagon', 8]]); return type('How many sides does a ' + s[0] + ' have?', s[1], 'A ' + s[0] + ' has ' + s[1] + ' sides.'); }
      if (l === 2) { var t = P([['a quarter turn', '1'], ['a half turn', '2'], ['a three-quarter turn', '3'], ['a full turn', '4']]); return choice('How many right angles make ' + t[0] + '?', t[1], ['1', '2', '3', '4'].filter(function (x) { return x !== t[1]; }), 'Each right angle is a quarter turn.'); }
      var ang = P([['less than a right angle', 'acute'], ['more than a right angle but less than a straight line', 'obtuse'], ['exactly a quarter turn', 'right']]);
      return choice('An angle that is ' + ang[0] + ' is called...', ang[1], ['acute', 'obtuse', 'right'].filter(function (x) { return x !== ang[1]; }), 'Acute is smaller than a right angle, obtuse is bigger.'); } },
    { id: 'data', name: 'Reading charts', tip: 'Find the top of the bar, then look across to the number at the side.', make: function (l) {
      var it = [['Hens', R(2, 9) * 2], ['Ducks', R(1, 5) * 2], ['Sheep', R(1, 9) * 2]];
      if (l === 1) { var x = P(it); return type('How many ' + x[0].toLowerCase() + ' are on the farm?', x[1], 'The ' + x[0] + ' bar reaches ' + x[1] + '.', bars(it)); }
      if (l === 2) return type('How many animals are there altogether?', it[0][1] + it[1][1] + it[2][1], it.map(function (i) { return i[1]; }).join(' + ') + '.', bars(it));
      return type('What is the difference between the number of hens and ducks?', Math.abs(it[0][1] - it[1][1]), 'Take the smaller from the bigger.', bars(it)); } }
  ];

  /* ---------- Years 4 to 6 ----------
     The Year 3 patches above are untouched. UPPER has a maker for the same patch in the higher years: function (level, year).
     The ranges follow the national curriculum for England (gov.uk, mathematics programmes of study).
     Room to grow: to add long multiplication or short division set out on paper, extend js/column.js and turn it on for a year there.
     To ask for a new kind of typed answer, add it to WF.formats and give the question that format. test.html checks each format. */

  /* How a typed answer may look. A question with no format follows the Year 3 rule: a whole number of up to 4 digits. */
  WF.formats = {
    whole: { rule: /^\d{1,4}$/, max: 4 },
    large: { rule: /^\d{1,7}$/, max: 7 },
    decimal: { rule: /^\d{1,5}(\.\d{1,3})?$/, max: 8, key: '.' },
    signed: { rule: /^-?\d{1,4}$/, max: 5, key: '-' }
  };
  var PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions'];
  var pow = function (n) { return Math.pow(10, n); };
  var comma = WF.comma = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var minus = function (n) { return n < 0 ? '−' + -n : String(n); };
  function big(q, n, why, art) { return { q: q, a: String(n), shown: comma(n), format: 'large', why: why, art: art || '' }; }
  /* Decimals are worked out in whole numbers first, so 235 with 2 places is exactly 2.35. */
  function point(q, n, places, why, shown) { return { q: q, a: String(n / pow(places)), shown: shown || String(n / pow(places)), format: 'decimal', why: why, art: '' }; }
  function signed(q, n, why, art) { return { q: q, a: String(n), shown: minus(n), format: 'signed', why: why, art: art || '' }; }
  var pounds = function (p) { return '£' + (p % 100 ? (p / 100).toFixed(2) : comma(p / 100)); };
  function cash(q, p, why) { return point(q + ' Write it in pounds, like 3.05.', p, 2, why, '£' + (p / 100).toFixed(2)); }
  var clock24 = function (mins) { mins = (mins % 1440 + 1440) % 1440; return String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0'); };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };

  /* Fractions as [top, bottom]. A wrong choice with the same value as the right answer is dropped, so there is always one answer. */
  function fractions(q, right, wrong, why, art) {
    var kept = [right], show = function (f) { return f[0] + '/' + f[1]; };
    wrong.forEach(function (w) { if (w[0] > 0 && w[1] > 0 && kept.length < 4 && !kept.some(function (k) { return k[0] * w[1] === w[0] * k[1]; })) kept.push(w); });
    return choice(q, show(right), kept.slice(1).map(show), why, art);
  }
  function chart(items, step) {
    var s = '<svg viewBox="0 0 220 150" style="max-width:340px" role="img" aria-label="Bar chart: ' + items.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') + '">';
    for (var v = 0; v <= 5; v++) s += '<line x1="26" x2="218" y1="' + (125 - v * 22) + '" y2="' + (125 - v * 22) + '" stroke="#ddd"/><text x="23" y="' + (129 - v * 22) + '" font-size="9" text-anchor="end">' + v * step + '</text>';
    items.forEach(function (x, i) { var h = x[1] / step * 22; s += '<rect x="' + (38 + i * 62) + '" y="' + (125 - h) + '" width="36" height="' + h + '" fill="' + ['#2f6b3a', '#d97b29', '#3a78a8'][i] + '"/><text x="' + (56 + i * 62) + '" y="140" font-size="10" text-anchor="middle">' + x[0] + '</text>'; });
    return s + '</svg>';
  }
  /* Squares to count, with one corner cut away. */
  function squares(rows, cols, cutR, cutC) {
    var s = '<svg viewBox="0 0 ' + (cols * 24 + 4) + ' ' + (rows * 24 + 4) + '" style="max-width:' + cols * 34 + 'px" role="img" aria-label="A shape made of squares: ' + rows + ' rows of ' + cols + ', with ' + cutR + ' rows of ' + cutC + ' missing from one corner">';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) if (r >= cutR || c < cols - cutC) s += '<rect x="' + (c * 24 + 2) + '" y="' + (r * 24 + 2) + '" width="24" height="24" fill="#dcf2d2" stroke="#2f6b3a" stroke-width="2"/>';
    return s + '</svg>';
  }
  /* A number line from -10 to 10 with a marker on the starting number. */
  function zeroLine(at) {
    var s = '<svg viewBox="0 0 320 62" style="max-width:440px" role="img" aria-label="Number line from minus 10 to 10, marked at ' + (at < 0 ? 'minus ' + -at : at) + '"><path d="M8 28H312" stroke="#3b2a1a" stroke-width="3"/>';
    for (var n = -10; n <= 10; n++) { var x = 160 + n * 15; s += '<path d="M' + x + ' ' + (n ? 23 : 16) + 'v' + (n ? 10 : 24) + '" stroke="#3b2a1a" stroke-width="' + (n ? 2 : 4) + '"/>' + (n % 5 ? '' : '<text x="' + x + '" y="54" font-size="14" font-weight="700" text-anchor="middle">' + minus(n) + '</text>'); }
    return s + '<circle cx="' + (160 + at * 15) + '" cy="28" r="7" fill="#b23a5a"/></svg>';
  }
  var ANIMALS = function (values) { return [['Hens', values[0]], ['Ducks', values[1]], ['Sheep', values[2]]]; };
  var SUMS = { /* year: for each level, the range of the first number, then of the second */
    add: { 4: [[1200, 6800, 110, 990], [1200, 5900, 1100, 3900], [2600, 5900, 1700, 3990]], 5: [[12000, 68000, 1100, 9900], [12000, 59000, 11000, 39000], [120000, 590000, 15000, 390000]], 6: [[120000, 680000, 11000, 99000], [1200000, 5900000, 110000, 990000], [1200000, 5900000, 1100000, 3900000]] },
    sub: { 4: [[2000, 7000, 140, 900], [4000, 9000, 1300, 3900]], 5: [[20000, 70000, 1400, 9000], [40000, 90000, 13000, 39000]], 6: [[200000, 700000, 14000, 90000], [2000000, 7000000, 140000, 900000]] }
  };

  var UPPER = {
    place: function (l, y) {
      var d = { 4: 4, 5: 6, 6: 7 }[y], n = R(pow(d - 1), y === 6 ? 9499999 : pow(d) - 1), s = String(n), k, up;
      if (l === 1) {
        var spots = s.split('').map(function (c, i) { return i; }).filter(function (i) { return i < d - 1 && s[i] !== '0' && s.indexOf(s[i]) === s.lastIndexOf(s[i]); });
        if (!spots.length) return UPPER.place(l, y);
        var i = P(spots), worth = +s[i] * pow(d - 1 - i);
        return big('In ' + comma(n) + ', what is the digit ' + s[i] + ' worth?', worth, 'It is in the ' + PLACES[d - 1 - i] + ' place, so it is worth ' + comma(worth) + '.');
      }
      if (l === 2) {
        k = pow(R(y === 4 ? 1 : 2, d - 1)); up = P([true, false]); n = up ? R(pow(d - 1), pow(d) - 1 - k) : n;
        return big('What is ' + comma(k) + (up ? ' more than ' : ' less than ') + comma(n) + '?', up ? n + k : n - k, 'Change only the ' + PLACES[String(k).length - 1] + ' digit, unless you cross a boundary.');
      }
      k = pow(R(1, d - 1)); var near = Math.round(n / k) * k;
      return big('Round ' + comma(n) + ' to the nearest ' + comma(k) + '.', near, 'Look at the digit to the right of the ' + PLACES[String(k).length - 1] + '. If it is 5 or more, round up. ' + comma(n) + ' is nearest to ' + comma(near) + '.');
    },
    compare: function (l, y) {
      var d = { 4: 4, 5: 6, 6: 7 }[y], from = l === 1 ? pow(d - 1) : l === 2 ? R(1, 9) * pow(d - 1) : R(10, 99) * pow(d - 2), span = l === 1 ? 9 * pow(d - 1) : pow(d - l + 1), set = [];
      while (set.length < 3) { var n = from + R(0, span - 1); if (set.indexOf(n) < 0) set.push(n); }
      var most = P([true, false]), a = (most ? Math.max : Math.min).apply(null, set);
      return choice('Which number is the ' + (most ? 'biggest' : 'smallest') + '?', comma(a), set.filter(function (x) { return x !== a; }).map(comma), 'Compare from the left until two digits differ: ' + comma(a) + ' is the ' + (most ? 'biggest' : 'smallest') + '.');
    },
    add: function (l, y) {
      var r = SUMS.add[y][l - 1], a = R(r[0], r[1]), b = R(r[2], r[3]);
      return big(comma(a) + ' + ' + comma(b) + ' = ?', a + b, 'Line up the ones and add from the right, carrying when a column makes 10 or more. Estimate first to check: the answer is ' + comma(a + b) + '.');
    },
    sub: function (l, y) {
      var r = SUMS.sub[y][Math.min(l, 2) - 1], b = l === 3 && y === 6 ? R(1300000, 3900000) : R(r[2], r[3]), a = l === 3 ? R(4, 9) * pow(y - 1 + (y === 6 ? 1 : 0)) + R(0, 9) : R(r[0], r[1]);
      return big(comma(a) + ' − ' + comma(b) + ' = ?', a - b, 'Check by adding back: ' + comma(a - b) + ' + ' + comma(b) + ' = ' + comma(a) + '.');
    },
    times: function (l, y) {
      var a, b, c, n;
      if (y === 4) {
        if (l === 1) { b = P([6, 7, 9, 11, 12]); a = R(2, 9); return type(a + ' × ' + b + ' = ?', a * b, a + ' rows of ' + b + ' makes ' + a * b + '.', dots(a, b)); }
        a = l === 2 ? R(13, 98) : R(112, 986); b = R(3, 9);
        return type(a + ' × ' + b + ' = ?', a * b, 'Split ' + a + ' into parts, multiply each by ' + b + ', then add: ' + String(a).split('').map(function (x, i, all) { return x * pow(all.length - 1 - i); }).filter(Boolean).map(function (x) { return x * b; }).join(' + ') + '.');
      }
      if (y === 5 && l === 1) { a = R(13, 980); b = P([10, 100, 1000]); return big(comma(a) + ' × ' + comma(b) + ' = ?', a * b, 'Multiplying by ' + comma(b) + ' moves every digit ' + (String(b).length - 1) + (b === 10 ? ' place' : ' places') + ' to the left.'); }
      if (y === 5 && l === 2) {
        if (Math.random() < 0.7) { n = R(2, 12); return type('What is ' + n + '²?', n * n, n + '² is ' + n + ' squared. It means ' + n + ' × ' + n + '.'); }
        n = P([2, 3, 4, 5, 10]); return type('What is ' + n + '³?', n * n * n, n + '³ is ' + n + ' cubed. It means ' + n + ' × ' + n + ' × ' + n + '.');
      }
      if (y === 6 && l === 1) {
        a = R(2, 12); b = R(2, 9); c = R(2, 9); n = R(0, 2);
        if (n === 0) return type('Work out ' + a + ' + ' + b + ' × ' + c + '.', a + b * c, 'Multiply before you add: ' + b + ' × ' + c + ' = ' + b * c + ', then add ' + a + '.');
        if (n === 1) return type('Work out (' + a + ' + ' + b + ') × ' + c + '.', (a + b) * c, 'Brackets first: ' + a + ' + ' + b + ' = ' + (a + b) + ', then multiply by ' + c + '.');
        return type('Work out ' + (a + 20) + ' − ' + b * c + ' ÷ ' + c + '.', a + 20 - b, 'Divide before you take away: ' + b * c + ' ÷ ' + c + ' = ' + b + ', then ' + (a + 20) + ' − ' + b + '.');
      }
      a = y === 5 ? R(12, 48) : l === 2 ? R(34, 98) : R(112, 489); b = y === 5 ? R(11, 29) : l === 2 ? R(23, 79) : R(12, 48); c = b - b % 10;
      return big(a + ' × ' + b + ' = ?', a * b, 'Split ' + b + ' into tens and ones: ' + a + ' × ' + c + ' = ' + comma(a * c) + (b % 10 ? ' and ' + a + ' × ' + b % 10 + ' = ' + comma(a * (b % 10)) + ', then add' : '') + '.');
    },
    share: function (l, y) {
      var th = P(THINGS), t, k, rem;
      if (y === 4) {
        if (l === 1) { t = P([6, 7, 9, 11, 12]); k = R(2, 12); return type('Share ' + k * t + ' ' + th + ' equally into ' + t + ' baskets. How many in each?', k, t + ' × ' + k + ' = ' + k * t + ', so each basket gets ' + k + '.'); }
        if (l === 2) { t = R(3, 9); k = R(13, 99); return type(k * t + ' ÷ ' + t + ' = ?', k, 'Check by multiplying back: ' + k + ' × ' + t + ' = ' + k * t + '.'); }
        t = P([6, 7, 8, 9]); k = R(5, 12); rem = R(1, t - 1);
        return type(k * t + rem + ' ' + th + ' go into baskets of ' + t + '. How many are left over?', rem, k + ' full baskets use ' + k * t + ', so ' + rem + ' are left over.');
      }
      if (y === 5 && l === 1) { t = P([10, 100, 1000]); k = R(13, 980); return big(comma(k * t) + ' ÷ ' + comma(t) + ' = ?', k, 'Dividing by ' + comma(t) + ' moves every digit ' + (String(t).length - 1) + (t === 10 ? ' place' : ' places') + ' to the right.'); }
      if (l === (y === 5 ? 2 : 1)) { t = R(3, 9); k = R(112, 980); return type(comma(k * t) + ' ÷ ' + t + ' = ?', k, 'Check by multiplying back: ' + k + ' × ' + t + ' = ' + comma(k * t) + '.'); }
      if (y === 6 && l === 2) { t = R(12, 25); k = R(12, 48); return type(comma(k * t) + ' ÷ ' + t + ' = ?', k, 'Check by multiplying back: ' + k + ' × ' + t + ' = ' + comma(k * t) + '.'); }
      t = y === 5 ? R(6, 9) : P([24, 32, 48, 52]); k = y === 5 ? R(12, 60) : R(3, 14); rem = R(1, t - 1);
      return type(y === 5 ? comma(k * t + rem) + ' ' + th + ' go into boxes of ' + t + '. How many boxes are needed to hold them all?' : comma(k * t + rem) + ' children go on a trip. Each coach has ' + t + ' seats. How many coaches are needed?',
        k + 1, k + ' full ' + (y === 5 ? 'boxes' : 'coaches') + ' hold ' + comma(k * t) + '. The last ' + rem + ' still need one more, so ' + (k + 1) + '.');
    },
    frac: function (l, y) {
      var f, k, d, n, m, x, z, w, r, D;
      if (y === 4 && l === 1) {
        f = P([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]]); k = R(2, 5); n = f[0]; d = f[1];
        return fractions('Which fraction is equal to ' + n + '/' + d + '?', [n * k, d * k], S([[n + k, d + k], [n, d * k], [n * k, d], [n * k + 1, d * k]]), 'Multiply the top and the bottom by the same number: here it is ' + k + '.', fracArt(n, d));
      }
      if (y === 4 && l === 2) { d = P([3, 4, 5, 6, 8, 10]); n = R(2, d - 1); k = R(2, 12); return type('What is ' + n + '/' + d + ' of ' + d * k + '?', n * k, '1/' + d + ' of ' + d * k + ' is ' + k + ', so ' + n + '/' + d + ' is ' + n + ' × ' + k + ' = ' + n * k + '.'); }
      if (y === 4) {
        d = R(5, 10); x = R(3, d - 1); z = R(2, d - 1);
        if (x > z && Math.random() < 0.5) return fractions(x + '/' + d + ' − ' + z + '/' + d + ' = ?', [x - z, d], [[x - z, d * 2], [x - z + 1, d], [x + z, d], [x - z, d + 1]], 'The parts are the same size, so take away the top numbers only.');
        return fractions(x + '/' + d + ' + ' + z + '/' + d + ' = ?', [x + z, d], [[x + z, d * 2], [x + z + 1, d], [x + z - 1, d], [x + z, d + 1]], 'The parts are the same size, so add the top numbers only.' + (x + z > d ? ' The answer is more than one whole.' : ''));
      }
      if (y === 5 && l === 1) {
        d = R(2, 8); w = R(1, 5); r = R(1, d - 1); while (gcd(r, d) > 1) r = R(1, d - 1);
        var mixed = function (a, b, c) { return a + ' ' + b + '/' + c; }, wrong = [mixed(w + 1, r, d), mixed(w, r, d + 1), mixed(w > 1 ? w - 1 : w + 2, r, d)];
        return choice('Write ' + (w * d + r) + '/' + d + ' as a mixed number.', mixed(w, r, d), wrong, d + '/' + d + ' makes one whole. ' + (w * d + r) + '/' + d + ' has ' + w + (w === 1 ? ' whole' : ' wholes') + ' and ' + r + '/' + d + ' left.');
      }
      if (y === 5 && l === 2) {
        x = R(2, 5); m = R(2, 3); D = x * m; n = R(1, x - 1); z = R(1, D - 1);
        if (n * m + z >= D) return UPPER.frac(l, y);
        return fractions(n + '/' + x + ' + ' + z + '/' + D + ' = ?', [n * m + z, D], [[n + z, x + D], [n + z, D], [n * m + z + 1, D], [n * m + z - 1, D], [n * m + z, x + D]], 'Make the parts the same size: ' + n + '/' + x + ' = ' + n * m + '/' + D + '. Then add the top numbers.');
      }
      if (y === 5) {
        f = P([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [1, 10, 10], [3, 10, 30], [7, 10, 70], [9, 10, 90], [1, 20, 5]]); var pc = Math.random() < 0.5;
        var say = function (h) { return pc ? h + '%' : String(h / 100); }, others = [f[0] * 10 + f[1] % 10, f[1], f[2] + 10, f[2] > 10 ? f[2] - 5 : f[2] + 45, f[2] + 15].filter(function (h, i, all) { return h !== f[2] && h < 100 && all.indexOf(h) === i; });
        return choice(pc ? 'What is ' + f[0] + '/' + f[1] + ' as a percentage?' : 'Which decimal is equal to ' + f[0] + '/' + f[1] + '?', say(f[2]), others.slice(0, 3).map(say), 'Make hundredths: ' + f[0] + '/' + f[1] + ' = ' + f[2] + '/100, which is ' + f[2] / 100 + ' or ' + f[2] + '%.');
      }
      if (l === 1) {
        f = P([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6], [3, 8], [5, 8], [4, 7]]); k = R(2, 6); n = f[0]; d = f[1];
        return fractions('What is ' + n * k + '/' + d * k + ' in its simplest form?', [n, d], S([[n + 1, d], [n, d + 1], [n + 1, d + 1], [n, d + 2], [n + 2, d + 1]]), 'Divide the top and the bottom by ' + k + ', the biggest number that goes into both.');
      }
      if (l === 2) {
        f = P([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [5, 6]]); x = f[0]; z = f[1]; n = R(1, x - 1); m = R(1, z - 1); while (gcd(n, x) > 1) n = R(1, x - 1); while (gcd(m, z) > 1) m = R(1, z - 1); D = x * z;
        return fractions(n + '/' + x + ' + ' + m + '/' + z + ' = ?', [n * z + m * x, D], [[n + m, x + z], [n + m, D], [n * z + m * x + 1, D], [n * z + m * x - 1, D], [n * z + m * x, x + z]], 'Use ' + D + 'ths for both: ' + n * z + '/' + D + ' + ' + m * x + '/' + D + '.');
      }
      if (Math.random() < 0.5) {
        do { x = R(2, 6); z = R(2, 7); n = R(1, x - 1); m = R(1, z - 1); } while (gcd(n * m, x * z) > 1);
        return fractions(n + '/' + x + ' × ' + m + '/' + z + ' = ?', [n * m, x * z], [[n + m, x + z], [n * m, x + z], [n + m, x * z], [n * z, x * m], [n * m + 1, x * z]], 'Multiply the top numbers, then multiply the bottom numbers.');
      }
      do { d = R(3, 8); n = R(1, d - 1); k = R(2, 5); } while (gcd(n, d) > 1 || gcd(n, k) > 1);
      return fractions(n + '/' + d + ' ÷ ' + k + ' = ?', [n, d * k], [[n * k, d], [n, d], [n, d + k], [n + 1, d * k], [n + k, d]], 'Each part is cut into ' + k + ', so the parts are ' + k + ' times smaller: multiply the bottom number by ' + k + '.');
    },
    money: function (l, y) {
      var a, b, n;
      if (y === 4) {
        if (l === 1) { a = R(23, 128) * 5; b = R(22, 70) * 5; return cash('A book costs ' + pounds(a) + ' and a pen costs ' + pounds(b) + '. How much altogether?', a + b, pounds(a) + ' + ' + pounds(b) + ' = ' + pounds(a + b) + '.'); }
        if (l === 2) { n = P([500, 1000]); a = R(105, n - 105); return cash('Honey costs ' + pounds(a) + '. You pay with ' + pounds(n) + '. How much change?', n - a, 'Count up from ' + pounds(a) + ' to ' + pounds(n) + '.'); }
        n = R(2, 6); a = R(23, 69) * 5; return cash(n + ' jars of jam cost ' + pounds(a) + ' each. How much altogether?', n * a, n + ' × ' + pounds(a) + ' = ' + pounds(n * a) + '.');
      }
      if (y === 5) {
        if (l === 1) { a = R(215, 890); b = R(115, 760); return cash('You buy a kite for ' + pounds(a) + ' and string for ' + pounds(b) + '. You pay with £20. How much change?', 2000 - a - b, 'Add first: ' + pounds(a + b) + '. Then take it from £20.'); }
        if (l === 2) { n = R(3, 9); a = R(215, 1275); return cash(n + ' tickets cost ' + pounds(a) + ' each. How much altogether?', n * a, n + ' × ' + pounds(a) + ' = ' + pounds(n * a) + '.'); }
        n = R(3, 9); a = R(105, 495); return cash(n + ' friends share ' + pounds(n * a) + ' equally. How much does each one get?', a, pounds(n * a) + ' ÷ ' + n + ' = ' + pounds(a) + '.');
      }
      if (l < 3) {
        n = P([5, 10, 20, 25, 50, 75]); a = R(2, 15) * 20; b = a * n / 100;
        if (l === 1) return cash('What is ' + n + '% of £' + a + '?', b * 100, n + '% means ' + n + ' out of every 100. ' + (n === 50 ? 'Halve it.' : n === 25 ? 'Halve it, then halve it again.' : n === 75 ? 'Find 25% and multiply by 3.' : 'Find 10% first: £' + a / 10 + '.'));
        return cash('A coat costs £' + a + '. In the sale it has ' + n + '% off. What is the new price?', (a - b) * 100, n + '% of £' + a + ' is £' + b + ', and £' + a + ' − £' + b + ' = £' + (a - b) + '.');
      }
      n = R(2, 6); b = R(7, 12); a = R(3, 19) * 5; return cash(n + ' pens cost ' + pounds(n * a) + '. How much do ' + b + ' pens cost?', b * a, 'Find one first: ' + pounds(n * a) + ' ÷ ' + n + ' = ' + a + 'p. Then multiply by ' + b + '.');
    },
    time: function (l, y) {
      var h, m, k, start, end, u;
      if (y === 4 && l === 1) { h = R(1, 11); m = R(0, 11) * 5; var mm = ':' + String(m).padStart(2, '0'), two = function (n) { return String(n).padStart(2, '0') + mm; }; return choice('What is ' + h + mm + ' pm on a 24-hour clock?', two(h + 12), [two(h), two(h + 10), two(h + 11)], 'After midday, add 12 to the hours: ' + h + ' + 12 = ' + (h + 12) + '.'); }
      if (y === 4 && l === 2) {
        if (Math.random() < 0.5) { h = R(1, 4); m = R(1, 11) * 5; return type('How many minutes are in ' + h + (h === 1 ? ' hour ' : ' hours ') + m + ' minutes?', h * 60 + m, h + ' × 60 = ' + h * 60 + ', then add ' + m + '.'); }
        u = P([['days', 'weeks', 7], ['months', 'years', 12], ['seconds', 'minutes', 60], ['hours', 'days', 24]]); k = R(2, 9); return type('How many ' + u[0] + ' are in ' + k + ' ' + u[1] + '?', k * u[2], k + ' × ' + u[2] + ' = ' + k * u[2] + '.');
      }
      if (y === 4) { start = R(8, 19) * 60 + R(0, 11) * 5; k = R(5, 23) * 5; end = start + k; return choice('A film starts at ' + clock24(start) + ' and lasts ' + k + ' minutes. When does it end?', clock24(end), [clock24(end + 60), clock24(end - 60), clock24(end + 10)], 'Count on to the next hour first, then add the rest: ' + clock24(end) + '.'); }
      if (l === 1) { start = R(6, 14) * 60 + R(0, 59); k = y === 5 ? R(35, 175) : R(95, 460); return type('A train leaves at ' + clock24(start) + ' and arrives at ' + clock24(start + k) + '. How many minutes does it take?', k, 'Count up to the next hour, then whole hours, then the last minutes. ' + Math.floor(k / 60) + ' h ' + k % 60 + ' min is ' + k + ' minutes.'); }
      if (y === 5 && l === 2) {
        if (Math.random() < 0.4) { h = R(2, 9); return type('How many minutes are in ' + h + ' and a half hours?', h * 60 + 30, h + ' × 60 = ' + h * 60 + ', then add 30.'); }
        u = P([['days', 'weeks', 7], ['months', 'years', 12], ['seconds', 'minutes', 60], ['hours', 'days', 24]]); k = R(6, 15); return type('How many ' + u[0] + ' are in ' + k + ' ' + u[1] + '?', k * u[2], k + ' × ' + u[2] + ' = ' + k * u[2] + '.');
      }
      if (y === 5) { start = R(8, 18) * 60 + R(1, 59); k = R(21, 58); m = R(2, 5) * 5; end = start + k + m; return choice('A bus leaves at ' + clock24(start) + ' and takes ' + k + ' minutes. Then you walk for ' + m + ' minutes. What time do you arrive?', clock24(end), [clock24(end - m), clock24(end + 60), clock24(end + 10)], 'Add both parts: ' + k + ' + ' + m + ' = ' + (k + m) + ' minutes after ' + clock24(start) + '.'); }
      if (l === 2) { start = R(0, 23) * 60 + R(0, 11) * 5; k = R(3, 11); u = P([1, -1]); end = start + u * k * 60; return choice('It is ' + clock24(start) + ' here. In another country it is ' + k + ' hours ' + (u > 0 ? 'later' : 'earlier') + '. What time is it there?', clock24(end), [clock24(start - u * k * 60), clock24(end + 60), clock24(end - 60)].filter(function (x, i, all) { return x !== clock24(end) && all.indexOf(x) === i; }), 'Move the hours only. After 23:59 the clock starts again at 00:00.'); }
      k = R(2, 6); m = R(2, 9); return type('A tortoise walks ' + k * m + ' metres every ' + k + ' minutes. How many metres does it walk in one hour?', m * 60, 'That is ' + m + ' metres each minute, and ' + m + ' × 60 = ' + m * 60 + '.');
    },
    measure: function (l, y) {
      var u, n, w, h, c;
      if (l === 1 && y === 4) { u = P([['metres', 'km', 1000, 500], ['grams', 'kg', 1000, 500], ['centimetres', 'm', 100, 50], ['millimetres', 'cm', 10, 5]]); n = R(3, 19) * u[3]; return type('How many ' + u[0] + ' are in ' + n / u[2] + ' ' + u[1] + '?', n, '1 ' + u[1] + ' is ' + comma(u[2]) + ' ' + u[0] + ', so multiply by ' + comma(u[2]) + '.'); }
      if (l === 1 && (y === 5 || Math.random() < 0.5)) { u = P([['metres', 'km', 1000], ['grams', 'kg', 1000], ['millilitres', 'litres', 1000], ['centimetres', 'm', 100]]); n = y === 5 ? R(12, 98) * u[2] / 20 : R(u[2] + 1, u[2] * 10 - 1); return type('How many ' + u[0] + ' are in ' + n / u[2] + ' ' + u[1] + '?', n, 'Multiply by ' + comma(u[2]) + ': every digit moves ' + (String(u[2]).length - 1) + ' places to the left.'); }
      if (l === 1) { u = P([['kilometres', 'metres'], ['kilograms', 'grams'], ['litres', 'millilitres']]); n = R(21, 199) * 50; return point('How many ' + u[0] + ' is ' + comma(n) + ' ' + u[1] + '?', n, 3, 'Divide by 1,000: every digit moves 3 places to the right.'); }
      if (y === 4) {
        if (l === 2) { w = R(12, 48); h = R(7, 39); return type('A picture is ' + w + ' cm wide and ' + h + ' cm tall. What is its perimeter in centimetres?', 2 * (w + h), 'Add one width and one height, then double it: 2 × ' + (w + h) + '.'); }
        h = R(3, 6); w = R(4, 9); n = R(1, h - 1); c = R(1, w - 2); return type('How many squares make this shape? That is its area.', h * w - n * c, 'The whole rectangle would be ' + h + ' × ' + w + ' = ' + h * w + '. Take away the missing ' + n * c + '.', squares(h, w, n, c));
      }
      w = R(6, 25); h = R(4, 15);
      if (y === 5 && l === 2) return type('A garden is ' + w + ' m long and ' + h + ' m wide. What is its area in square metres?', w * h, 'Area of a rectangle is length × width: ' + w + ' × ' + h + '.');
      if (y === 5) return type('A rectangle has an area of ' + w * h + ' square metres. It is ' + h + ' m wide. How many metres long is it?', w, 'Area ÷ width = length: ' + w * h + ' ÷ ' + h + ' = ' + w + '.');
      if (l === 2) {
        if (Math.random() < 0.5) return type('A parallelogram has a base of ' + w + ' cm and a height of ' + h + ' cm. What is its area in square centimetres?', w * h, 'Area of a parallelogram is base × height: ' + w + ' × ' + h + '.');
        w = R(3, 14) * 2; return type('A triangle has a base of ' + w + ' cm and a height of ' + h + ' cm. What is its area in square centimetres?', w * h / 2, 'A triangle is half of base × height: half of ' + w * h + '.');
      }
      w = R(3, 12); h = R(2, 10); c = R(2, 9); return type('A box is ' + w + ' cm long, ' + h + ' cm wide and ' + c + ' cm tall. What is its volume in cubic centimetres?', w * h * c, 'Volume is length × width × height: ' + w + ' × ' + h + ' × ' + c + '.');
    },
    shape: function (l, y) {
      var s, a, b, c;
      if (y === 4 && l === 1) {
        s = P([['A triangle with three equal sides', 'equilateral', ['isosceles', 'scalene']], ['A triangle with exactly two equal sides', 'isosceles', ['equilateral', 'scalene']], ['A triangle with no equal sides', 'scalene', ['equilateral', 'isosceles']], ['A quadrilateral with four equal sides but no right angles', 'rhombus', ['square', 'rectangle', 'trapezium']],
          ['A quadrilateral with only one pair of parallel sides', 'trapezium', ['square', 'rectangle', 'rhombus']], ['A quadrilateral with two pairs of parallel sides, no right angles, and sides that are not all equal', 'parallelogram', ['square', 'trapezium', 'kite']], ['A quadrilateral with no parallel sides and two pairs of equal sides next to each other', 'kite', ['square', 'rectangle', 'trapezium']]]);
        return choice(s[0] + ' is called...', s[1], s[2], s[0] + ' is ' + (/^[aeiou]/.test(s[1]) ? 'an ' : 'a ') + s[1] + (/triangle/.test(s[0]) ? ' triangle' : '') + '.');
      }
      if (y === 4 && l === 2) { s = P([['a square', 4], ['a rectangle that is not a square', 2], ['an equilateral triangle', 3], ['a regular pentagon', 5], ['a regular hexagon', 6], ['a regular octagon', 8], ['an isosceles triangle with exactly two equal sides', 1]]); return type('How many lines of symmetry does ' + s[0] + ' have?', s[1], 'Imagine folding it so both halves match. It works in ' + s[1] + (s[1] === 1 ? ' way.' : ' ways.')); }
      if (y === 4 || (y === 5 && l === 1)) {
        s = P([['acute', R(10, 89)], ['right', 90], ['obtuse', R(91, 179)]].concat(y === 5 ? [['reflex', R(181, 350)]] : []));
        return choice('An angle measures ' + s[1] + '°. What kind of angle is it?', s[0], ['acute', 'right', 'obtuse'].concat(y === 5 ? 'reflex' : []).filter(function (x) { return x !== s[0]; }), 'Acute is less than 90°. Right is exactly 90°. Obtuse is between 90° and 180°.' + (y === 5 ? ' Reflex is more than 180°.' : ''));
      }
      if (y === 5 && l === 2) { a = R(15, 165); return type('Two angles make a straight line. One is ' + a + '°. How many degrees is the other?', 180 - a, 'Angles on a straight line add up to 180°: 180 − ' + a + '.'); }
      if (y === 5) { a = R(60, 140); b = R(60, 140); return type('Three angles meet at a point and make a full turn. Two are ' + a + '° and ' + b + '°. How many degrees is the third?', 360 - a - b, 'Angles at a point add up to 360°: 360 − ' + (a + b) + '.'); }
      if (l === 1) { a = R(25, 90); b = R(25, 80); return type('Two angles of a triangle are ' + a + '° and ' + b + '°. How many degrees is the third?', 180 - a - b, 'Angles in a triangle add up to 180°: 180 − ' + (a + b) + '.'); }
      if (l === 2) { a = R(60, 110); b = R(60, 110); c = R(60, 110); return type('Three angles of a quadrilateral are ' + a + '°, ' + b + '° and ' + c + '°. How many degrees is the fourth?', 360 - a - b - c, 'Angles in a quadrilateral add up to 360°: 360 − ' + (a + b + c) + '.'); }
      if (Math.random() < 0.5) { a = R(3, 48); b = P([true, false]); return type('A circle has a ' + (b ? 'radius of ' + a : 'diameter of ' + 2 * a) + ' cm. What is its ' + (b ? 'diameter' : 'radius') + ' in centimetres?', b ? 2 * a : a, 'The diameter goes right across. The radius is half of it.'); }
      a = R(10, 70) * 2; return type('An isosceles triangle has two equal angles. The other angle is ' + a + '°. How many degrees is each equal angle?', (180 - a) / 2, '180 − ' + a + ' = ' + (180 - a) + ', and half of that is ' + (180 - a) / 2 + '.');
    },
    data: function (l, y) {
      var step = y === 4 ? 10 : 100, v = [R(1, 10), R(1, 10), R(1, 10)].map(function (n) { return n * step / 2; });
      if (y === 6 && l === 2) { while ((v[0] + v[1] + v[2]) % 3) v[2] = R(1, 10) * step / 2; }
      var it = ANIMALS(v), art = chart(it, step), x = P(it), all = v[0] + v[1] + v[2];
      if (y < 6 && l === 1) return type('How many ' + x[0].toLowerCase() + ' are there?', x[1], 'The ' + x[0] + ' bar reaches ' + x[1] + '. Halfway between two lines is ' + step / 2 + ' more.', art);
      if (y < 6 && l === 2) return type('How many animals are there altogether?', all, v.join(' + ') + ' = ' + all + '.', art);
      if (y < 6 || l === 1) return type('What is the difference between the number of ' + it[0][0].toLowerCase() + ' and ' + it[1][0].toLowerCase() + '?', Math.abs(v[0] - v[1]), 'Read both bars, then take the smaller from the bigger.', art);
      if (l === 2) return type('What is the mean number of animals of each kind?', all / 3, 'Add them all: ' + all + '. Then share by 3.', art);
      var n = R(2, 9) * 20, pc = P([5, 10, 15, 20, 25, 35, 40, 45, 55, 60, 75]); return type('A pie chart shows ' + n + ' children. ' + pc + '% of them walk to school. How many is that?', n * pc / 100, pc + '% of ' + n + '. Find 10% first: ' + n / 10 + '.');
    }
  };
  var TIPS = {
    place: 'Each place is worth ten times the place to its right.', compare: 'Check how many digits each number has. Then compare from the left.', add: 'Line up the ones. Estimate first, so you know whether the answer is sensible.', sub: 'Line up the ones. Exchange when the top digit is too small. Check by adding back.',
    times: 'Split a big number into parts, multiply each part, then add.', share: 'Dividing undoes multiplying. If there is a remainder, read the story again to see what it means.', frac: 'Parts must be the same size before you add or take away.', money: 'There are two digits after the point: £3.5 is written £3.50.',
    time: '60 minutes make an hour, so count to the next whole hour first.', measure: 'Kilo means a thousand and centi means a hundredth. Area counts squares.', shape: 'A straight line is 180° and a full turn is 360°.', data: 'Look at what each line on the scale is worth before you read a bar.'
  };
  function decimals(l, y) {
    var a, b, k, n;
    if (y === 4) {
      if (l === 1) { k = P([10, 100]); n = R(1, k - 1); return point('Write ' + n + '/' + k + ' as a decimal.', n, k === 10 ? 1 : 2, k === 10 ? 'The first place after the point is tenths.' : 'Hundredths need two places after the point: ' + (n / 100).toFixed(2) + '.'); }
      if (l === 2) { k = P([10, 100]); n = R(3, 98); return point(n + ' ÷ ' + k + ' = ?', n, k === 10 ? 1 : 2, 'Every digit moves ' + (k === 10 ? '1 place' : '2 places') + ' to the right.'); }
      a = R(12, 68); b = R(11, 49); return point(a / 10 + ' + ' + b / 10 + ' = ?', a + b, 1, 'Line up the points. ' + a + ' tenths and ' + b + ' tenths make ' + (a + b) + ' tenths.');
    }
    if (y === 5) {
      if (l === 1) { n = R(105, 986); k = P([10, 100]); return Math.random() < 0.5 ? point(n / 100 + ' × ' + k + ' = ?', n * k, 2, 'Every digit moves ' + (k === 10 ? '1 place' : '2 places') + ' to the left.') : point(n / 10 + ' ÷ ' + k + ' = ?', n, k === 10 ? 2 : 3, 'Every digit moves ' + (k === 10 ? '1 place' : '2 places') + ' to the right.'); }
      if (l === 2) { n = R(105, 986); if (n % 10 === 0) n += R(1, 9); return Math.random() < 0.5 ? point('Round ' + n / 100 + ' to the nearest whole number.', Math.round(n / 100), 0, 'Look at the tenths. 5 or more rounds up.') : point('Round ' + n / 100 + ' to 1 decimal place.', Math.round(n / 10), 1, 'Look at the hundredths. 5 or more rounds up.'); }
      a = R(41, 96); b = R(105, 395); if (b % 10 === 0) b++; return Math.random() < 0.5 ? point(a / 10 + ' + ' + b / 100 + ' = ?', a * 10 + b, 2, 'Write ' + a / 10 + ' as ' + (a / 10).toFixed(2) + ', then line up the points.') : point(a / 10 + ' − ' + b / 100 + ' = ?', a * 10 - b, 2, 'Write ' + a / 10 + ' as ' + (a / 10).toFixed(2) + ', then line up the points.');
    }
    if (l === 1) { a = R(3, 9); n = R(105, 986); return point(n / 100 + ' × ' + a + ' = ?', n * a, 2, 'Work out ' + n + ' × ' + a + ' = ' + comma(n * a) + ', then put the point back: hundredths.'); }
    if (l === 2) { a = R(3, 9); n = R(12, 98); return point(n * a / 10 + ' ÷ ' + a + ' = ?', n, 1, n * a + ' tenths ÷ ' + a + ' = ' + n + ' tenths.'); }
    n = P([[1, 8, 125], [3, 8, 375], [5, 8, 625], [7, 8, 875], [1, 4, 250], [3, 4, 750], [2, 5, 400], [3, 5, 600], [7, 20, 350], [9, 20, 450], [11, 25, 440]]);
    return point('Write ' + n[0] + '/' + n[1] + ' as a decimal.', n[2], 3, 'Divide the top by the bottom, or make it out of 1,000: ' + n[2] + '/1000.');
  }
  function belowZero(l, y) {
    var a, b, s, t;
    if (y === 4) {
      if (l === 1) { a = R(1, 5); b = a + R(1, 5); return signed('It is ' + a + '°C. It gets ' + b + ' degrees colder. What is the temperature now?', a - b, 'It takes ' + a + ' to get down to zero, then ' + (b - a) + ' more.', zeroLine(a)); }
      if (l === 2) { s = R(2, 5); t = R(0, s - 1); return signed('What comes next? ' + (t + 2 * s) + ', ' + (t + s) + ', ' + t + ', ...', t - s, 'Each number is ' + s + ' less than the one before.', zeroLine(t)); }
      a = -R(1, 8); b = R(2, 12); return signed('It is ' + minus(a) + '°C. It gets ' + b + ' degrees warmer. What is the temperature now?', a + b, 'Go up ' + b + ' from ' + minus(a) + '. Passing zero takes ' + -a + '.', zeroLine(a));
    }
    if (y === 5) {
      if (l === 1) { a = R(3, 15); b = a + R(2, 15); return signed(a + ' − ' + b + ' = ?', a - b, 'Go down ' + a + ' to zero, then ' + (b - a) + ' more.'); }
      if (l === 2) { s = R(6, 25); t = R(0, s - 1); return signed('What comes next? ' + (t + 2 * s) + ', ' + (t + s) + ', ' + t + ', ...', t - s, 'Each number is ' + s + ' less than the one before.'); }
      a = R(2, 14); b = -R(2, 12); return signed('How many degrees warmer is ' + a + '°C than ' + minus(b) + '°C?', a - b, 'It is ' + -b + ' up to zero, then ' + a + ' more: ' + (a - b) + '.');
    }
    if (l === 1) { a = R(6, 38); b = -R(6, 28); return signed('How far apart are ' + minus(b) + ' and ' + a + ' on a number line?', a - b, -b + ' to reach zero, then ' + a + ' more: ' + (a - b) + '.'); }
    if (l === 2) { a = -R(5, 30); b = R(4, 45); return signed(minus(a) + ' + ' + b + ' = ?', a + b, 'Start at ' + minus(a) + ' and go up ' + b + '.'); }
    a = -R(4, 28); b = R(5, 30); return signed(minus(a) + ' − ' + b + ' = ?', a - b, 'Start at ' + minus(a) + ' and go down ' + b + ', further from zero.');
  }
  /* Year 3 calls the maker it always had. A higher year calls UPPER. */
  WF.skills.forEach(function (k) {
    var year3 = k.make, up = UPPER[k.id];
    k.make = function (level, year) { return year > 3 && up ? up(level, year) : year3(level); };
    k.tipFor = function (year) { return year > 3 && TIPS[k.id] || k.tip; };
  });
  /* Patches that only appear from the year given in "from". */
  [['decimals', 'Decimals', 'The first place after the point is tenths. The next is hundredths.', decimals], ['minus', 'Below zero', 'Numbers below zero have a minus sign. −5 is lower than −2.', belowZero]].forEach(function (x) {
    WF.skills.push({ id: x[0], name: x[1], from: 4, tip: x[2], make: function (level, year) { return x[3](level, year > 3 ? year : 4); }, tipFor: function () { return x[2]; } });
  });
})(typeof window !== 'undefined' ? window : globalThis);
