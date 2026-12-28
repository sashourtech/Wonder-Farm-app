/* Year 3 maths question makers, following the national curriculum areas.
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
})(typeof window !== 'undefined' ? window : globalThis);
