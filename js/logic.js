/* Logic puzzles built fresh each time, each with exactly one right answer. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick, S = WF.shuffle;

  function scales() {
    var a = P(['pumpkin', 'turnip', 'melon', 'cabbage']), b = P(['apple', 'plum', 'lemon', 'onion']), x = R(3, 9), y = R(1, 6), z = R(1, 5);
    var three = Math.random() < 0.5, c = 'pear';
    var q = 'Two ' + a + 's weigh ' + 2 * x + '. One ' + a + ' and one ' + b + ' weigh ' + (x + y) + '.';
    if (three) q += ' One ' + b + ' and one ' + c + ' weigh ' + (y + z) + '. What does the ' + c + ' weigh?';
    else q += ' What does one ' + b + ' weigh?';
    return { q: q, art: '', a: String(three ? z : y), why: 'First, one ' + a + ' is ' + x + '. So one ' + b + ' is ' + y + (three ? ', and the ' + c + ' is ' + z : '') + '.' };
  }

  function eggBoxes() {
    var boxes = ['red', 'blue', 'green'];
    for (;;) {
      var signs = boxes.map(function () { var i = R(0, 2), not = Math.random() < 0.5; return { i: i, not: not }; });
      var trueAt = function (egg) { return signs.filter(function (s) { return (s.i === egg) !== s.not; }).length; };
      var good = [0, 1, 2].filter(function (e) { return trueAt(e) === 1; });
      if (good.length !== 1) continue;
      var q = 'The golden egg is in one box. Exactly ONE sign is true. ' + signs.map(function (s, k) { return 'The ' + boxes[k] + ' box says: "The egg is ' + (s.not ? 'NOT ' : '') + 'in the ' + boxes[s.i] + ' box."'; }).join(' ') + ' Where is the egg?';
      return { q: q, art: '', a: boxes[good[0]], choices: boxes.slice(), why: 'Try the egg in each box and count the true signs. Only the ' + boxes[good[0]] + ' box gives exactly one.' };
    }
  }

  function whoOwns() {
    var names = S(['Amal', 'Ben', 'Chloe', 'Diyar', 'Ella', 'Femi']).slice(0, 3), pets = S(['hen', 'goat', 'rabbit', 'duck']).slice(0, 3);
    var own = S(pets), j = R(0, 2), a = (j + 1) % 3, b = (j + 2) % 3;
    var wrongA = S(pets.filter(function (x) { return x !== own[a]; }))[0];
    var q = names.join(', ') + ' each have one different pet: a ' + pets[0] + ', a ' + pets[1] + ' and a ' + pets[2] + '. ' + names[j] + ' has the ' + own[j] + '. ' + names[a] + ' does not have the ' + (wrongA === own[j] ? own[b] : wrongA) + '. Who has the ' + own[b] + '?';
    return { q: q, art: '', a: names[b], choices: names.slice(), why: names[j] + ' has the ' + own[j] + '. That leaves two pets, and ' + names[a] + ' can only have the ' + own[a] + '. So ' + names[b] + ' has the ' + own[b] + '.' };
  }

  function mustBe() {
    var t = P(['zog', 'blip', 'wug', 'tiv', 'mup']), pr = P(['is stripy', 'can hum', 'likes rain', 'has a long tail', 'glows at night']), n = P(['Pip', 'Momo', 'Lulu', 'Tik']);
    var form = R(0, 2), yes = 'Yes, it must be true', no = 'No, it cannot be true', maybe = 'We cannot tell';
    var q = 'Every ' + t + ' ' + pr + '. ', a, why;
    if (form === 0) { q += n + ' is a ' + t + '. So ' + n + ' ' + pr + '. Must that be true?'; a = yes; why = 'The rule covers every ' + t + ', including ' + n + '.'; }
    else if (form === 1) { q += n + ' ' + pr + '. So ' + n + ' is a ' + t + '. Must that be true?'; a = maybe; why = 'Other things might do that too.'; }
    else { q += n + ' is a ' + t + '. So ' + n + ' does not do what every ' + t + ' does. Is that possible?'; a = no; why = 'The rule says every ' + t + ' ' + pr + '.'; }
    return { q: q, art: '', a: a, choices: [yes, no, maybe], why: why };
  }

  WF.puzzles.push(
    { id: 'eggs', name: 'Golden Egg Mystery', note: 'Logic', make: eggBoxes },
    { id: 'owners', name: 'Who Has What?', note: 'Deduction', make: whoOwns },
    { id: 'must', name: 'Must It Be True?', note: 'Critical thinking', make: mustBe },
    { id: 'scales', name: 'Market Scales', note: 'Logical maths', make: scales }
  );
})(typeof window !== 'undefined' ? window : globalThis);
