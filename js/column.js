/* Written column methods, one small step at a time. Columns are counted from the right: 0 = ones. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick;
  var NAMES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions'];
  var HEADS = ['O', 'T', 'H', 'Th', 'TTh', 'HTh', 'M'];
  /* The biggest number each year sets out in columns. Anything without a year is Year 3.
     Room to grow: long multiplication and short division need their own plan() branch below, a screen for it in js/app.js
     and a check in test.html. Until then a times sum has a one-digit multiplier in every year. */
  var MOST = { 3: 999, 4: 9999, 5: 99999, 6: 99999 };
  function most(year) { return MOST[year] || MOST[3]; }
  var SIGN = { add: '+', sub: '−', times: '×' };
  function digits(n) { return String(n).split('').reverse().map(Number); }
  function result(op, a, b) { return op === 'add' ? a + b : op === 'sub' ? a - b : a * b; }

  /* Is this a sum the screen can set out? */
  function valid(op, a, b, year) {
    var whole = function (n) { return n === Math.floor(n) && n >= 0; };
    if (!SIGN[op] || !whole(a) || !whole(b) || a < 1 || b < 1 || a > most(year) || b > most(year)) return false;
    if (op === 'sub') return a > b;
    if (op === 'times') return b >= 2 && b <= 9 && a >= 10;
    return true;
  }

  /* Level 1: no carrying or exchanging. Level 2: once. Level 3: more than once, or through zero. */
  function regroups(op, a, b) {
    var x = digits(a), y = digits(b), n = 0, c = 0, i;
    if (op === 'sub') { for (i = 0; i < x.length; i++) { c = x[i] - c < (y[i] || 0) ? 1 : 0; n += c; } return n; }
    for (i = 0; i < x.length; i++) { c = Math.floor((x[i] * (op === 'times' ? b : 1) + (op === 'add' ? y[i] || 0 : 0) + c) / 10); if (c) n++; }
    return n;
  }
  /* Bigger numbers for Years 4 to 6. The levels mean the same as in Year 3: no carrying, once, more than once. */
  function upper(op, level, year) {
    if (op === 'times') return year === 4 ? [level === 1 ? R(101, 444) : R(112, 999), level === 1 ? P([2, 3]) : R(3, 9)] : [level === 1 ? R(1011, 4444) : R(1112, 9999), level === 1 ? P([2, 3]) : R(3, 9)];
    var top = year === 4 ? 1000 : 10000;
    return [R(top * 1.2, top * 9 - 1), level === 1 ? R(top / 10, top - 1) : R(top / 5, top * 7)];
  }
  function make(op, level, year) {
    for (var i = 0; i < 5000; i++) {
      var a, b;
      if (year > 3) { var pair = upper(op, level, year); a = pair[0]; b = pair[1]; }
      else if (op === 'times') { a = R(11, level === 1 ? 44 : 99); b = level === 1 ? P([2, 3]) : P([3, 4, 5, 8]); }
      else { a = level === 1 ? R(21, 99) : R(120, 899); b = level === 1 ? R(11, 89) : R(level === 2 ? 18 : 105, 699); }
      if (op === 'sub' && b >= a) continue;
      var n = regroups(op, a, b);
      if (op === 'add' && a + b > 999 && !(year > 3)) continue;
      if (level === 1 ? n === 0 : level === 2 ? n === 1 : n >= 2) return { op: op, a: a, b: b };
    }
    return { op: op, a: op === 'times' ? 23 : 58, b: op === 'times' ? 3 : 24 };
  }

  /* The list of things to do, in the order a child would do them on paper. */
  function plan(op, a, b) {
    var top = digits(a), bottom = digits(b), answer = result(op, a, b), out = digits(answer), steps = [], i, carry = 0;
    if (op === 'sub') {
      var now = top.slice();
      for (i = 0; i < top.length; i++) {
        var low = bottom[i] || 0, col = NAMES[i];
        if (i < out.length) {
          var need = now[i] < low;
          if (i < bottom.length || need) steps.push({ col: i, kind: 'ask', answer: need ? 1 : 0, q: col + ': can you take ' + low + ' away from ' + now[i] + '?', hint: need ? now[i] + ' is smaller than ' + low + ', so you need to exchange.' : now[i] + ' is big enough, so no exchange is needed.' });
          if (need) {
            var j = i + 1; while (!now[j]) j++;
            var words = [];
            now[j]--;
            for (var k = j; k > i; k--) { words.push('1 of the ' + NAMES[k] + ' for 10 ' + NAMES[k - 1]); if (k - 1 > i) now[k - 1] = 9; }
            now[i] += 10;
            steps[steps.length - 1].after = now.slice();
            steps[steps.length - 1].said = 'Exchange ' + words.join(', then ') + '.';
          }
          steps.push({ col: i, kind: 'write', answer: now[i] - low, q: col + ': ' + now[i] + ' − ' + low + '. What do you write?', hint: 'Count up from ' + low + ' to ' + now[i] + '.' });
        }
      }
    } else {
      for (i = 0; i < top.length || (op === 'add' && i < bottom.length) || carry; i++) {
        var has = i < top.length || (op === 'add' && i < bottom.length);
        var x = top[i] || 0, y = op === 'add' ? bottom[i] || 0 : b;
        var total = (op === 'add' ? x + y : x * y) + carry;
        var sum = has ? x + ' ' + SIGN[op] + ' ' + y + (carry ? ' + ' + carry + ' carried' : '') : 'the ' + carry + ' you carried';
        steps.push({ col: i, kind: 'write', answer: total % 10, q: NAMES[i] + ': ' + sum + '. Which digit do you write here?', hint: has ? 'Work out ' + sum + '. Write only the ones digit of that total.' : 'Nothing else is in this column, so write the carried number.' });
        carry = Math.floor(total / 10);
        if (has) steps.push({ col: i, kind: 'carry', answer: carry, q: 'What do you carry to the ' + NAMES[i + 1] + '? Press 0 for nothing.', hint: 'The total was ' + total + '. How many tens are in it?' });
      }
    }
    return { op: op, a: a, b: b, sign: SIGN[op], result: answer, top: top, bottom: bottom, width: Math.max(top.length, bottom.length, out.length), steps: steps };
  }

  WF.column = { names: NAMES, heads: HEADS, most: most, make: make, plan: plan, valid: valid, regroups: regroups };
})(typeof window !== 'undefined' ? window : globalThis);
