/* Puzzle Shed: verbal reasoning, shape reasoning and critical thinking. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick, S = WF.shuffle;
  function rows(s) { return s.trim().split('\n').map(function (l) { return l.split('|'); }); }

  /* question|right|wrong|wrong|why */
  var WORDS = rows(`
Bird is to nest as bee is to...|hive|pond|web|A bee lives in a hive.
Hot is to cold as tall is to...|short|big|warm|They are opposites.
Puppy is to dog as lamb is to...|sheep|goat|wool|A young sheep is a lamb.
Finger is to hand as petal is to...|flower|leaf|soil|A petal is part of a flower.
Book is to read as song is to...|sing|paint|dig|It is what you do with it.
Day is to night as summer is to...|winter|sunny|holiday|Opposites.
Which word does not belong: apple, banana, carrot, grape?|carrot|apple|grape|The others are fruits.
Which word does not belong: oak, birch, daisy, willow?|daisy|oak|willow|The others are trees.
Which word does not belong: whisper, shout, mumble, sprint?|sprint|shout|mumble|The others are ways of speaking.
Which word does not belong: violin, flute, drum, easel?|easel|flute|drum|The others are instruments.
Which word means nearly the same as enormous?|gigantic|tiny|heavy|Both mean very big.
Which word means nearly the same as peculiar?|strange|ordinary|quiet|Peculiar means odd.
Which word means the opposite of ancient?|modern|old|dusty|Ancient means very old.
Which word means the opposite of generous?|mean|kind|giving|A generous person shares.
Which word can go before both "fly" and "cup" to make new words?|butter|fire|tea|Butterfly and buttercup.
Which word can go before both "bow" and "coat"?|rain|snow|over|Rainbow and raincoat.
Which small word is hidden inside "planet"?|plan|pant|late|P-L-A-N.
If you rearrange the letters of "tea", which word can you make?|eat|tree|seat|Same three letters.
Put these in order. Which comes second: seed, shoot, flower, fruit?|shoot|flower|seed|Seed, shoot, flower, fruit.
Sam is taller than Mia. Mia is taller than Leo. Who is shortest?|Leo|Mia|Sam|Follow the chain.
`);
  var THINK = rows(`
"My friend saw one black cat and then tripped. So black cats are unlucky." What is the problem?|One event does not show the cat caused it|Cats cannot be black|Tripping is always lucky|Two things happening together is not proof of cause.
"Everyone in my class likes football, so all children like football." Is this fair?|No, one class is not every child|Yes, always|Yes, because football is round|A small group may not be like everyone.
You want to know if plants grow better with more water. What should you do?|Change only the water and keep everything else the same|Change water, light and pot at once|Guess|That makes a fair test.
"This cereal is the best because the box says so." What should you ask?|Who wrote it and why?|How heavy is the box?|Nothing, boxes never exaggerate|Adverts want you to buy.
Which is a fact?|Water freezes at 0 degrees Celsius|Blue is the nicest colour|Dogs are better than cats|A fact can be checked.
Which is an opinion?|Winter is the best season|A spider has eight legs|The Earth goes round the Sun|People can disagree about it.
You found the biscuit tin empty. Your brother has crumbs on his shirt. What can you say?|He might have eaten them, but it is not certain|He definitely ate them all|Nobody ate them|A clue is not proof.
Two books give different heights for a mountain. What is a good next step?|Check a third trusted source|Pick the bigger number|Stop reading|Comparing sources helps.
"If we do not buy a new bin today, the whole planet will be ruined." What is wrong?|It exaggerates to hurry you|Bins do not exist|Nothing|Big claims need good reasons.
Your plan to save paper is to ban all drawing. What should you consider?|Who it affects and whether there is a fairer way|Only how quick it is|The colour of the paper|Good plans think about people.
A survey asks, "You love recycling, don't you?" Why is it unfair?|It pushes people towards one answer|It is too short|It uses the word you|A fair question is neutral.
All hens on the farm lay eggs. Pip lays no eggs and is on the farm. What can we say?|Pip is not a hen|Pip is a hen|Eggs are not real|If every hen lays, a non-layer is not a hen.
`);

  var SHAPES = ['circle', 'square', 'triangle', 'star'], COL = ['#2f6b3a', '#d97b29', '#3a78a8', '#b23a5a'];
  function shape(k, c, size, turn) {
    var body = { circle: '<circle cx="20" cy="20" r="15"/>', square: '<rect x="6" y="6" width="28" height="28"/>', triangle: '<path d="M20 4L36 34H4Z"/>', star: '<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>', arrow: '<path d="M20 3l14 16h-8v18H14V19H6z"/>', flag: '<path d="M10 3h4v2l22 8-22 9v15h-4z"/>' }[k];
    var s = size || 1;
    return '<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true"><g fill="' + c + '" transform="translate(20 20) rotate(' + (turn || 0) + ') scale(' + s + ') translate(-20 -20)">' + body + '</g></svg>';
  }
  var row = function (a) { return '<div class="shaperow">' + a.join('') + '</div>'; };

  function pattern() {
    var a = S(SHAPES).slice(0, 3), c = S(COL).slice(0, 3), n = P([2, 3]), seq = [];
    for (var i = 0; i < 6; i++) seq.push(shape(a[i % n], c[i % n]));
    var good = 6 % n, others = [0, 1, 2].filter(function (j) { return j !== good; });
    var label = function (j) { return ['green', 'orange', 'blue', 'pink'][COL.indexOf(c[j])] + ' ' + a[j]; };
    return { q: 'What comes next?', art: row(seq.concat('<b class="qm">?</b>')), a: label(good), choices: S([good].concat(others)).map(label), why: 'The pattern repeats every ' + n + ' shapes.' };
  }
  function turning() {
    var k = P(['arrow', 'flag']), step = P([90, -90]), start = P([0, 90, 180, 270]), c = P(COL), seq = [];
    for (var i = 0; i < 3; i++) seq.push(shape(k, c, 1, start + i * step));
    var ans = ((start + 3 * step) % 360 + 360) % 360;
    var opts = S([0, 90, 180, 270]);
    return { q: 'Which one comes next?', art: row(seq.concat('<b class="qm">?</b>')), a: String(ans), choices: opts.map(String), pictures: opts.map(function (t) { return shape(k, c, 1, t); }), why: 'It makes a quarter turn ' + (step > 0 ? 'clockwise' : 'anticlockwise') + ' each time.' };
  }
  function oddShape() {
    var k = P(SHAPES), other = P(SHAPES.filter(function (x) { return x !== k; })), cs = S(COL), at = R(0, 3), pics = [];
    for (var i = 0; i < 4; i++) pics.push(shape(i === at ? other : k, cs[i]));
    return { q: 'Which one is the odd one out? Look past the colours.', art: '', a: String(at), choices: ['0', '1', '2', '3'], pictures: pics, why: 'Three are the same shape, even though the colours differ.' };
  }
  function numberPattern() {
    var step = P([2, 3, 4, 5, 8, 10, 50]), start = R(0, 9), seq = [0, 1, 2, 3].map(function (i) { return start + i * step; }), a = start + 4 * step;
    return { q: 'What comes next?  ' + seq.join(', ') + ', ...', art: '', a: String(a), choices: S([a, a + 1, a - 1, a + step]).map(String), why: 'It goes up in steps of ' + step + '.' };
  }
  function code() {
    var word = P(['BEE', 'HEN', 'CAT', 'SUN', 'OWL', 'EGG', 'FOX', 'PIG']), shift = function (w, n) { return w.replace(/./g, function (ch) { return String.fromCharCode((ch.charCodeAt(0) - 65 + n + 26) % 26 + 65); }); };
    var coded = shift(word, 1);
    return { q: 'In this code every letter moves one step forward (A becomes B). What word is ' + coded + '?', art: '', a: word, choices: S([word, shift(word, 2), shift(word, -1), word.split('').reverse().join('') === word ? shift(word, 3) : word.split('').reverse().join('')]), why: 'Move each letter one step back.' };
  }
  function fromList(list) {
    return function () { var r = P(list); return { q: r[0], art: '', a: r[1], choices: S([r[1], r[2], r[3]]), why: r[4] }; };
  }

  WF.puzzles = [
    { id: 'words', name: 'Word Riddles', note: 'Verbal reasoning', make: fromList(WORDS) },
    { id: 'codes', name: 'Secret Codes', note: 'Verbal reasoning', make: code },
    { id: 'shapes', name: 'Shape Patterns', note: 'Non-verbal reasoning', make: function () { return P([pattern, turning, oddShape])(); } },
    { id: 'numbers', name: 'Number Trails', note: 'Pattern spotting', make: numberPattern },
    { id: 'think', name: 'Think Again', note: 'Critical thinking', make: fromList(THINK) }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
