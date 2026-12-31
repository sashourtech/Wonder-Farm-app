/* Star Keeper: questions about words, letters and sentences.
   Lists come from js/star-words.js, js/star-letters.js and js/star-lines.js as plain text, one item to a line.
   Number and letter patterns are made here by rule, so there are always more of them.
   Each maker is add(id, stop, first level, last level, make, size). size(L) says how many there are at a level when they come from a list. */
(function (root) {
  'use strict';
  var WF = root.WF, S = WF.star, raw = S.raw, list = S.verbal = [], n = S.n;
  function add(id, stop, from, to, make, size) { list.push({ id: id, stop: stop, from: from, to: to, make: make, size: size || null }); }
  var store = {};
  function lines(key) { return store[key] || (store[key] = (raw[key] || '').trim().split('\n').filter(Boolean)); }
  /* items of one level, from lines that begin "level|" */
  function at(key, L) { var k = key + L; return store[k] || (store[k] = lines(key).filter(function (s) { return s.charAt(0) === String(L) && s.charAt(1) === '|'; }).map(function (s) { return s.slice(2); })); }
  function csv(s) { return s.split(','); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function an(w) { return /^[aeiou]/i.test(w) ? 'an ' : 'a '; }
  function need(L) { return L < 3 ? 3 : 4; }
  S.lines = lines; S.cap = cap;

  /* ========== 1. Star words: one new word a day, met again later ========== */
  S.word = function (i) { var p = lines('words')[i].split('|'); return { w: p[0], pos: { a: 'adjective', n: 'noun', v: 'verb', d: 'adverb' }[p[1]], mean: p[2], line: p[3], near: p[4] ? csv(p[4]) : [], opp: p[5] ? csv(p[5]) : [], others: p[6].split(' ').map(Number) }; };
  S.wordCount = function () { return lines('words').length; };
  function fill(line, w) { return line.replace('*', w); }
  function like(y) { return y.near[0] || y.w; }
  var ASKS = {
    gap: function (x, o) { return { q: 'Which word fits the gap?  ' + fill(x.line, '_____'), a: x.w, w: o.map(function (y) { return y.w; }), hint: 'Try each word in the sentence. You need a word that means: ' + x.mean + '.', why: cap(x.w) + ' means ' + x.mean + '.' }; },
    mean: function (x, o) { return { q: 'What does ' + x.w + ' mean?', a: x.mean, w: o.map(function (y) { return y.mean; }), hint: 'Here it is in a sentence: ' + fill(x.line, x.w), why: cap(x.w) + ' means ' + x.mean + '.', tall: true }; },
    twin: function (x, o, r) { if (!x.near.length) return ASKS.anti(x, o, r); return { q: 'Which word means nearly the same as ' + x.w + '?', a: r.pick(x.near.slice(0, 2)), w: o.map(like).filter(function (v) { return x.near.indexOf(v) < 0 && x.opp.indexOf(v) < 0; }), hint: cap(x.w) + ' means ' + x.mean + '.', why: 'Words that mean nearly the same as ' + x.w + ': ' + x.near.join(', ') + '.' }; },
    anti: function (x, o, r) { if (!x.opp.length) return ASKS.twin(x, o, r); var good = r.pick(x.opp.slice(0, 2)); return { q: 'Which word is the opposite of ' + x.w + '?', a: good, w: x.near.slice(0, 1).concat(o.map(like)).filter(function (v) { return x.opp.indexOf(v) < 0; }), hint: cap(x.w) + ' means ' + x.mean + '. You want the opposite of that.', why: cap(x.w) + ' and ' + good + ' are opposites.' }; }
  };
  /* ref is the word's place in the list */
  S.askWord = function (kind, ref, r) { var x = S.word(ref), o = r.mix(kind === 'gap' ? x.others.slice(0, 3) : x.others).map(S.word), q = ASKS[kind](x, o, r); q.word = ref; return q; };

  /* ---------- groups of words ---------- */
  function group(s) { var p = s.split('|'); return { name: p[1], level: +p[0], words: csv(p[2]), cousins: p[3] ? csv(p[3]) : [] }; }
  add('odd2', 'words', 1, 6, function (L, r) {
    var all = S.groups || (S.groups = lines('groups').map(group)), byName = {}; all.forEach(function (g) { byName[g.name] = g; });
    var lo = [1, 1, 2, 3, 4, 4][L - 1], hi = [1, 2, 3, 4, 5, 5][L - 1], pool = all.filter(function (g) { return g.level >= lo && g.level <= hi && g.cousins.length && g.words.length > 3; }), g = r.pick(pool), c = byName[r.pick(g.cousins)];
    var three = r.some(g.words, 3), bad = r.some(c.words.filter(function (w) { return g.words.indexOf(w) < 0; }), 2); if (bad.length < 2) return null;
    return { kind: 'two', q: 'Three of these words belong together. Which two do not belong?', a: bad, w: three, hint: 'What are most of the words? Say what the group is called.', why: cap(three.slice(0, 2).join(', ')) + ' and ' + three[2] + ' are ' + g.name + '. ' + cap(bad.join(' and ')) + ' are ' + c.name + '.' };
  });
  add('both', 'words', 1, 5, function (L, r, i) { var p = at('double', L)[i].split('|'); return { q: 'One word goes with both of these pairs. Which word is it?', art: '<p class="sk-pairs"><span>' + csv(p[1]).join(', ') + '</span><span>' + csv(p[2]).join(', ') + '</span></p>', a: p[0], w: csv(p[3]), hint: 'Many words have two meanings. Try each answer with both pairs.', why: cap(p[0]) + ' can go with ' + csv(p[1]).join(' and ') + ', and also with ' + csv(p[2]).join(' and ') + '.' }; }, function (L) { return at('double', L).length; });
  /* "hot is to cold as up is to down". Words in the same clash set could both be right, so they never meet. */
  add('link', 'words', 1, 6, function (L, r) {
    var fam = r.pick(at('links', L).concat(L > 1 ? at('links', L - 1) : [])).split('|'), pairs = csv(fam[1]).map(function (s) { return s.split(':'); }), clash = fam[2] ? csv(fam[2]).map(function (s) { return s.split('/'); }) : [], two = r.some(pairs, 2), A = two[0], B = two[1];
    var free = function (x, y) { return x !== y && !clash.some(function (c) { return c.indexOf(x) > -1 && c.indexOf(y) > -1; }); }, others = function (p) { return r.mix(pairs.filter(function (z) { return z[0] !== p[0] && free(z[1], p[1]) && free(z[0], p[0]) && z[1] !== p[0]; })).map(function (z) { return z[1]; }); };
    var say = function (p) { return fam[0].replace(/\bA\b(?=.*)/g, '\u0001').replace(/\bB\b/g, '\u0002').replace(/^\u0001 \u0001/, 'A \u0001').replace(/([ ,])\u0001 (?=\u0001)/g, '$1a ').replace(/\u0001/g, p[0]).replace(/\u0002/g, p[1]); };
    var why = 'The link is the same each time: ' + A[0] + ' goes with ' + A[1] + ', and ' + B[0] + ' goes with ' + B[1] + '.';
    if (L < 4) { var w = others(B).filter(function (v) { return v !== A[1]; }); if (w.length < need(L)) w = w.concat(A[1]); return { q: cap(A[0]) + ' is to ' + A[1] + ' as ' + B[0] + ' is to what?', a: B[1], w: w, hint: 'How do ' + A[0] + ' and ' + A[1] + ' go together? Make a sentence with them. Then try ' + B[0] + ' in the same sentence.', why: why }; }
    var oa = others(A).filter(function (v) { return free(v, B[1]); }).slice(0, 2), ob = others(B).filter(function (v) { return oa.indexOf(v) < 0; }).slice(0, 2); if (oa.length < 2 || ob.length < 2) return null;
    return { kind: 'each', q: 'Pick one word from each group to finish the sentence. The link must be the same both times.  ' + cap(A[0]) + ' is to (first group) as ' + B[0] + ' is to (second group).', groups: [r.mix([A[1]].concat(oa)), r.mix([B[1]].concat(ob))], a: [A[1], B[1]], w: [], hint: 'Think how ' + A[0] + ' goes with a word in the first group. Then look for the same link with ' + B[0] + '.', why: why };
  });
  function duo(id, q, hint, why) { add(id, 'words', 1, 6, function (L, r, i) { var p = lines(id + L)[i].split('|'), A = csv(p[0]), B = csv(p[1]), a = A[+p[2].charAt(0)], b = B[+p[2].charAt(1)]; return { kind: 'each', q: q, groups: [r.mix(A), r.mix(B)], a: [a, b], w: [], hint: hint, why: why(a, b) }; }, function (L) { return lines(id + L).length; }); }
  duo('near2', 'Pick one word from each group. The two words must mean nearly the same.', 'Take one word from the first group. Is there a word in the second group that could replace it?', function (a, b) { return cap(a) + ' and ' + b + ' mean nearly the same.'; });
  duo('opp2', 'Pick one word from each group. The two words must be opposites.', 'Take one word from the first group. What is its opposite? Look for it in the second group.', function (a, b) { return cap(a) + ' and ' + b + ' are opposites.'; });

  /* ========== 2. Letters ========== */
  function from(id, make, to) { add(id, 'letters', 1, to || 6, function (L, r, i) { return make(lines(id + L)[i].split('|'), r, L); }, function (L) { return lines(id + L).length; }); }
  from('join', function (p, r) { var A = csv(p[0]), B = csv(p[1]), a = A[+p[2].charAt(0)], b = B[+p[2].charAt(1)]; return { kind: 'each', q: 'Pick one word from each group. Side by side, they make one longer word. The word from the first group goes first.', groups: [r.mix(A), r.mix(B)], a: [a, b], w: [], hint: 'Take a word from the first group. Say it in front of each word in the second group.', why: cap(a) + ' and ' + b + ' make ' + a + b + '.' }; });
  from('hide', function (p) { var W = p[0].split(' '), pos = csv(p[1]).map(Number), pair = function (k) { return W[k].replace(/[^A-Za-z'-]/g, '') + ' ' + W[k + 1].replace(/[^A-Za-z'-]/g, ''); }, good = pos[+p[2]]; return { q: 'A word of four letters is hidden where one word ends and the next one starts. Between which two words is it?  ' + p[0], a: pair(good), w: pos.filter(function (k) { return k !== good; }).map(pair), hint: 'Look at the end of each word and the start of the next. Read the letters straight across the space.', why: 'The hidden word is ' + p[3] + '. Look where the two words meet: ' + pair(good) + '.', keep: true }; });
  from('three', function (p) { return { q: 'Three letters next to each other are missing from the word in capitals. The three letters make a word. Which word is it?  ' + p[0], a: p[1], w: csv(p[2]), caps: true, hint: 'Read the sentence. Which word would make sense there? Then see which letters are missing.', why: 'The word is ' + p[3] + ', and the missing letters are ' + p[1].toUpperCase() + '.' }; });
  from('fit', function (p) { var A = csv(p[0]), B = csv(p[1]), l = p[2]; return { q: 'One letter ends the first word and starts the next word. The same letter works both times. Which letter is it?', art: '<p class="sk-pairs wide"><span>' + A[0] + '(?)' + A[1] + '</span><span>' + B[0] + '(?)' + B[1] + '</span></p>', a: l, w: p[3].split(''), hint: 'Try each letter on the end of ' + A[0] + '. Does it also start the next word?', why: 'The words are ' + A[0] + l + ', ' + l + A[1] + ', ' + B[0] + l + ' and ' + l + B[1] + '.' }; });
  from('move', function (p, r) { var all = p[0].split('').filter(function (c, i, a) { return a.indexOf(c) === i && c !== p[2]; }); return { q: 'Move one letter from the first word to the second word. Both must still be real words. Which letter moves?', art: '<p class="sk-pairs"><span>' + p[0] + '</span><span>' + p[1] + '</span></p>', a: p[2], w: r.mix(all), hint: 'Take one letter away from ' + p[0] + '. Is what is left still a word?', why: 'Move the ' + p[2] + ': ' + p[0] + ' becomes ' + p[3] + ', and ' + p[1] + ' becomes ' + p[4] + '.', loose: true }; });
  from('make', function (p) { var A = csv(p[0]), B = csv(p[1]); return { q: 'The middle word is made from letters in the outside words. The second set works in the same way. Which word is missing?', art: '<p class="sk-pairs wide"><span>' + A[0] + ' (' + A[1] + ') ' + A[2] + '</span><span>' + B[0] + ' (?) ' + B[2] + '</span></p>', a: B[1], w: csv(p[2]), hint: 'Number the letters of the outside words in the first set. Which ones make ' + A[1] + ', and in what order?', why: 'The same places in ' + B[0] + ' and ' + B[2] + ' give ' + B[1] + '.' }; });
  from('trim', function (p) { var A = csv(p[0]), B = csv(p[1]), C = csv(p[2]); return { q: 'The second word of each pair is made in the same way. Which word is missing?', art: '<p class="sk-pairs wide"><span>' + A.join(' → ') + '</span><span>' + B.join(' → ') + '</span><span>' + C[0] + ' → ?</span></p>', a: C[1], w: csv(p[3]), hint: 'Which letters have gone, or moved, in the first pair? Check it with the second pair.', why: 'The rule is: ' + p[4] + '. So ' + C[0] + ' becomes ' + C[1] + '.' }; });
  /* each letter has its own number */
  from('ncode', function (p, r) {
    var W = csv(p[0]), kind = p[2], key = {}, d = r.mix([1, 2, 3, 4, 5, 6, 7, 8, 9]), code = function (w) { return w.split('').map(function (c) { if (!key[c]) key[c] = d.shift(); return key[c]; }).join(''); };
    W.forEach(code); if (kind === 'c') { var T = p[1], good = code(T), ds = good.split(''), mix = []; for (var i = 0; i < 12; i++) mix.push(r.mix(ds).join('')); return { q: 'Each letter has its own number. ' + W.map(function (w) { return w.toUpperCase() + ' is ' + code(w) + '.'; }).join(' ') + ' What is ' + T.toUpperCase() + '?', a: good, w: mix.concat(good.slice(1) + good.charAt(0), W.map(code)), hint: 'Write the number under each letter. Then look up the letters of the new word one at a time.', why: T.toUpperCase().split('').map(function (c) { return c + ' = ' + key[c.toLowerCase()]; }).join(', ') + '.', plain: true }; }
    var three = p[1].split('').map(function (k) { return W[+k]; }), left = W.filter(function (w) { return three.indexOf(w) < 0; })[0], U = function (w) { return w.toUpperCase(); }, head = 'Each letter has its own number. Here are four words, and the codes for three of them in a mixed-up order.', art = '<p class="sk-pairs wide"><span>' + W.map(U).join(' &nbsp; ') + '</span><span>' + three.map(code).join(' &nbsp; ') + '</span></p>';
    if (kind === 'a') { var x = r.pick(three); return { q: head + ' Which word has the code ' + code(x) + '?', art: art, a: U(x), w: W.filter(function (w) { return w !== x; }).map(U), hint: 'Look for a letter that comes twice, or for two words that start or end with the same letter.', why: U(x) + ' is ' + x.split('').map(function (c) { return c.toUpperCase() + ' = ' + key[c]; }).join(', ') + '.' }; }
    var g = code(left), gs = g.split(''), o = []; for (var j = 0; j < 14; j++) { var z = gs.slice(), k = r.int(0, z.length - 1), used = three.map(code).join('').split(''); if (j % 2) { var m = (k + 1) % z.length, t = z[k]; z[k] = z[m]; z[m] = t; } else z[k] = r.pick(used); o.push(z.join('')); }
    return { q: head + ' What is the code for ' + U(left) + '?', art: art, a: g, w: o, hint: 'First match the words to the codes. Look for letters that come twice.', why: three.map(function (w) { return U(w) + ' is ' + code(w); }).join(', ') + '. So ' + U(left) + ' is ' + g + '.', plain: true };
  }, 5);

  /* ---------- letter patterns ---------- */
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function step(c, k) { return ABC.charAt(((ABC.indexOf(c) + k) % 26 + 26) % 26); }
  function flip(c) { return ABC.charAt(25 - ABC.indexOf(c)); }
  function count(k) { return Math.abs(k) + (k > 0 ? ' forward' : ' back'); }
  var EASY = 'cat dog sun hat bus cup egg fox hen jam key leg map net owl pen red sky ten van web zip ant bag bed box car cow ear fan fly ice ink jar kit lid log mud nap oak pan pie pin rat rug sea tap toy win zoo bird boat book cake coat corn deer desk door duck farm fish flag frog game gate goat gold hand hill jump kite lake lamp leaf lion moon nest park pond rain ring road rock roof rope salt sand seed ship snow soap sock song star swan tail tent tree wall wave wind wing wolf wood apple beach bread chair clock cloud crown dance earth field fruit globe grass horse house juice lemon light mouse music night ocean paint paper piano plant queen river robin sheep shell smile snail stone storm sugar table tiger torch train water whale wheel world zebra'.split(' ');
  function picks(L, r) { var len = L < 3 ? 3 : L < 5 ? 4 : r.int(4, 5); return r.some(EASY.filter(function (w) { return w.length === len; }), 8).map(function (w) { return w.toUpperCase(); }); }
  add('lcode', 'letters', 1, 6, function (L, r) {
    var W = picks(L, r), two = W.slice(0, 2), rule, f, back, say;
    if (L < 4 || (L === 4 && r.int(0, 1))) { var k = L === 1 ? 1 : L === 2 ? r.pick([1, -1, 2]) : L === 3 ? r.pick([2, -2, 3, -1]) : r.pick([3, -3, 4, -4]); f = function (c) { return step(c, k); }; back = function (c) { return step(c, -k); }; say = 'Every letter moves ' + count(k) + '.'; if (L < 4 && two.join('').split('').some(function (c) { var i = ABC.indexOf(c) + k; return i < 0 || i > 25; })) return null; }
    else if (L === 4) { var a = r.pick([1, 2]), b = -a; f = function (c, i) { return step(c, i % 2 ? b : a); }; back = function (c, i) { return step(c, i % 2 ? -b : -a); }; say = 'The letters move ' + count(a) + ', then ' + count(b) + ', and so on.'; }
    else if (L === 5) { var s = r.pick([1, -1]); f = function (c, i) { return step(c, s * (i + 1)); }; back = function (c, i) { return step(c, -s * (i + 1)); }; say = 'The first letter moves ' + count(s) + ', the second moves ' + count(2 * s) + ', the third moves ' + count(3 * s) + ', and so on.'; }
    else if (r.int(0, 1)) { f = back = flip; say = 'The alphabet is turned back to front: A is Z, B is Y, C is X, and so on.'; }
    else { f = function (c, i) { return step(c, (i % 2 ? -1 : 1) * (i + 1)); }; back = function (c, i) { return step(c, (i % 2 ? 1 : -1) * (i + 1)); }; say = 'The letters move 1 forward, 2 back, 3 forward, 4 back, and so on.'; }
    var enc = function (w) { return w.split('').map(f).join(''); }, good = enc(two[1]); rule = r.int(0, 1);
    if (rule) { var pool = r.mix(EASY.filter(function (w) { return w.length === two[1].length && w.toUpperCase() !== two[1]; })).map(function (w) { return w.toUpperCase(); }), close = pool.filter(function (w) { return w.split('').some(function (c, i) { return c === two[1].charAt(i); }); }); return { q: 'In a secret code, ' + two[0] + ' is written ' + enc(two[0]) + '. Which word is written ' + good + '?', abc: true, a: two[1], w: close.concat(pool), hint: 'Find how each letter of ' + two[0] + ' moved along the alphabet. To read the code, go the other way.', why: say + ' So ' + good + ' goes back to ' + two[1] + '.' }; }
    var g = good.split(''), last = g.length - 1, bump = function (i, k2) { var c = g.slice(); c[i] = step(c[i], k2); return c.join(''); };
    return { q: 'In a secret code, ' + two[0] + ' is written ' + enc(two[0]) + '. How is ' + two[1] + ' written?', abc: true, a: good, w: [bump(last, 1), bump(r.int(0, last), -1), two[1].split('').map(back).join(''), bump(0, 1), two[1].split('').map(function (c) { return step(c, 1); }).join(''), bump(last, -1), bump(r.int(0, last), 2)], hint: 'Find how each letter of ' + two[0] + ' moved along the alphabet. Then move the new letters in the same way.', why: say + ' So ' + two[1] + ' becomes ' + good + '.', plain: true };
  });
  add('lser', 'letters', 1, 6, function (L, r) {
    var i, t = [], pairs = L > 2, a = r.int(0, 25), b = r.int(0, 25), p, q, fa, fb, say;
    if (L < 3) { p = r.pick(L === 1 ? [1, 2, -1] : [2, 3, -2, 4, -3]); a = p > 0 ? r.int(0, 25 - 5 * p) : r.int(-5 * p, 25); for (i = 0; i < 6; i++) t.push(ABC.charAt(a + p * i)); say = 'Each letter is ' + count(p) + ' from the one before.'; }
    else { p = r.pick(L === 3 ? [1, 2] : [1, 2, 3, -1, -2]); q = r.pick(L === 3 ? [1, 2] : [-1, -2, 2, 1, 3].filter(function (x) { return x !== p; })); if (L === 3 && r.int(0, 1)) b = a + 1;
      fa = L < 5 ? function (k) { return p * k; } : function (k) { return (p > 0 ? 1 : -1) * k * (k + 1) / 2; }; fb = L < 6 ? function (k) { return q * k; } : r.int(0, 1) ? function (k) { return -(p > 0 ? 1 : -1) * k * (k + 1) / 2; } : function (k) { return [0, 2, 1, 3, 2, 4][k] * (q > 0 ? 1 : -1); };
      for (i = 0; i < 6; i++) t.push(step(ABC.charAt(a), fa(i)) + step(ABC.charAt(b % 26), fb(i)));
      say = L < 5 ? 'The first letters go ' + count(p) + ' each time. The second letters go ' + count(q) + ' each time.' : 'First letters: ' + t.slice(0, 5).map(function (x) { return x.charAt(0); }).join(', ') + '. Second letters: ' + t.slice(0, 5).map(function (x) { return x.charAt(1); }).join(', ') + '. Follow each line on its own.'; }
    var len = L < 5 ? 5 : 5, gone = L < 5 ? 4 : r.int(2, 4), good = t[gone], w; if (t.slice(0, 5).filter(function (x, j) { return t.indexOf(x) === j; }).length < 5) return null;
    w = pairs ? [step(good.charAt(0), 1) + good.charAt(1), good.charAt(0) + step(good.charAt(1), 1), good.charAt(0) + step(good.charAt(1), -1), step(good.charAt(0), -1) + good.charAt(1), good.charAt(1) + good.charAt(0), step(good.charAt(0), 1) + step(good.charAt(1), -1), t[5]] : [step(good, 1), step(good, -1), step(good, 2), step(good, -2), t[5]];
    return { q: (gone === 4 ? 'What comes next?  ' : 'What is missing?  ') + t.slice(0, len).map(function (x, j) { return j === gone ? '?' : x; }).join('   '), abc: true, a: good, w: w, hint: pairs ? 'Follow the first letters on their own. Then follow the second letters.' : 'Count how many steps there are from each letter to the next.', why: say, plain: true };
  });
  add('llink', 'letters', 1, 6, function (L, r) {
    var g = L > 4 && r.int(0, 2) === 0, d1 = r.pick(L < 3 ? [1, 2, 3, -1] : [1, 2, 3, 4, -1, -2, -3]), d2 = L < 3 ? d1 : r.pick([1, 2, 3, -1, -2, -3, 4].filter(function (x) { return x !== d1; })), A = ABC.charAt(r.int(3, 21)), C = ABC.charAt(r.int(3, 21)), gap = r.int(1, L < 3 ? 2 : 5), gap2 = L < 3 ? gap : r.int(1, 6), one = A + step(A, gap), two = C + step(C, gap2), go = g ? function (s) { return s.split('').map(flip).join(''); } : function (s) { return step(s.charAt(0), d1) + step(s.charAt(1), d2); }, good = go(two), x = good.charAt(0), y = good.charAt(1);
    if (one === two || go(one) === two) return null;
    return { q: one + ' is to ' + go(one) + ' as ' + two + ' is to what?', abc: true, a: good, w: [x + step(y, 1), step(x, 1) + y, x + step(y, -1), step(x, -1) + y, y + x, step(two.charAt(0), d2) + step(two.charAt(1), d1), step(x, 1) + step(y, 1)], hint: 'How did the first letter move? How did the second letter move? Use the alphabet.', why: g ? 'Each letter is swapped for its partner from the other end of the alphabet: A and Z, B and Y, and so on.' : d1 === d2 ? 'Both letters move ' + count(d1) + '.' : 'The first letter moves ' + count(d1) + '. The second letter moves ' + count(d2) + '.', plain: true };
  });
  add('lsum', 'letters', 1, 6, function (L, r) {
    for (var t = 0; t < 300; t++) {
      var v = r.some(L < 3 ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 12] : [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30], 5), l = 'ABCDE'.split(''), o = r.some([0, 1, 2, 3, 4], 4), x = v[o[0]], y = v[o[1]], z = v[o[2]], X = l[o[0]], Y = l[o[1]], Z = l[o[2]], F = [];
      if (L === 1) F = [[x + y, X + ' + ' + Y]]; if (L === 2) F = [[x + y - z, X + ' + ' + Y + ' − ' + Z], [x + y, X + ' + ' + Y], [x - y, X + ' − ' + Y]]; if (L === 3) F = [[x * y, X + ' × ' + Y], [x / y, X + ' ÷ ' + Y], [x + y + z, X + ' + ' + Y + ' + ' + Z]]; if (L === 4) F = [[x * y - z, X + ' × ' + Y + ' − ' + Z], [x / y + z, X + ' ÷ ' + Y + ' + ' + Z], [(x + y) / z, '(' + X + ' + ' + Y + ') ÷ ' + Z]];
      if (L > 4) F = [[x * y / z, X + ' × ' + Y + ' ÷ ' + Z], [(x - y) * z, '(' + X + ' − ' + Y + ') × ' + Z], [x / y + z - v[o[3]], X + ' ÷ ' + Y + ' + ' + Z + ' − ' + l[o[3]]], [(x + y) / z + v[o[3]], '(' + X + ' + ' + Y + ') ÷ ' + Z + ' + ' + l[o[3]]]];
      var f = r.pick(F), ans = f[0], key = l.map(function (c, i) { return c + ' = ' + v[i]; }).join(', '); if (ans <= 0 || ans % 1) continue;
      if (L === 1) return { q: key + '. What is ' + f[1] + '?', a: ans, w: [ans + 1, ans - 1, ans + 2, Math.abs(x - y), ans + 10], hint: 'Swap each letter for its number.', why: x + ' + ' + y + ' = ' + ans + '.' };
      var w = v.indexOf(ans); if (w < 0) continue; var sum = f[1].replace(/[A-E]/g, function (c) { return v[l.indexOf(c)]; });
      return { q: key + '. Work out ' + f[1] + '. Which letter is the answer?', a: l[w], w: l.filter(function (c) { return c !== l[w]; }), sorted: true, hint: 'Swap each letter for its number and do the sum. Then find which letter has that number.', why: sum + ' = ' + ans + ', and ' + l[w] + ' = ' + ans + '.' };
    }
    return null;
  });
  add('bal', 'letters', 1, 6, function (L, r) {
    for (var t = 0; t < 300; t++) {
      var side = function (k) { var a = r.int(2, L < 3 ? 12 : 20), b = r.int(2, 12), c = r.int(2, 12); return k === 0 ? [a + b, a + ' + ' + b] : k === 1 ? [a + b - b, (a + b) + ' − ' + b] : k === 2 ? [Math.min(a, 12) * b, Math.min(a, 12) + ' × ' + b] : k === 3 ? [b, b * c + ' ÷ ' + c] : k === 4 ? [a * b + c, a + ' × ' + b + ' + ' + c] : k === 5 ? [b * c - a, b + ' × ' + c + ' − ' + a] : [b + a, b * c + ' ÷ ' + c + ' + ' + a]; }, l = side(r.pick([[0, 1], [0, 1, 2], [2, 3], [2, 3, 0], [4, 5, 6], [4, 5, 6]][L - 1])), T = l[0], k = r.pick([[0, 1], [0, 1, 2], [0, 1, 2], [2, 3, 4], [4, 5, 6], [4, 5, 6]][L - 1]), p = r.int(2, 12), q2 = r.int(2, 10), x, rt;
      if (T < 3) continue; if (k === 0) { x = T - p; rt = p + ' + ?'; } if (k === 1) { x = T + p; rt = '? − ' + p; } if (k === 2) { x = T / p; rt = p + ' × ?'; } if (k === 3) { x = T * p; rt = '? ÷ ' + p; } if (k === 4) { x = (T - q2) / p; rt = p + ' × ? + ' + q2; } if (k === 5) { x = (T + q2) / p; rt = p + ' × ? − ' + q2; } if (k === 6) { x = (T - q2) * p; rt = '? ÷ ' + p + ' + ' + q2; }
      if (x < 1 || x % 1 || x > 150 || (k === 2 && x === 1) || (l[1].match(/\d+/g) || []).sort().join() === rt.replace('?', x).match(/\d+/g).sort().join()) continue;
      return { q: 'Both sides must be equal. Which number is missing?  ' + l[1] + ' = ' + rt, a: x, w: [x + 1, x - 1, T, x + p, Math.abs(x - p), x + 2, x + 10].filter(function (v) { return v > 0; }), hint: 'Work out the side with no gap first.', why: 'The first side makes ' + T + ', and ' + rt.replace('?', x) + ' = ' + T + '.' };
    }
    return null;
  });
  add('nser', 'letters', 1, 6, function (L, r) {
    var t = [], i, a, k, say, kind = r.int(0, 3), b; for (i = 0; i < 7; i++) t.push(0);
    if (L === 1) { k = r.pick([2, 3, 4, 5, 10]); if (kind % 2) { a = r.int(1, 30); t = t.map(function (z, j) { return a + k * j; }); say = 'It goes up by ' + k + ' each time.'; } else { a = 6 * k + r.int(1, 20); t = t.map(function (z, j) { return a - k * j; }); say = 'It goes down by ' + k + ' each time.'; } }
    if (L === 2) { if (kind < 2) { k = r.pick([6, 7, 8, 9, 11, 12, 20, 25]); a = r.int(2, 40); if (kind) { t = t.map(function (z, j) { return a + k * j; }); say = 'It goes up by ' + k + ' each time.'; } else { t = t.map(function (z, j) { return a + k * (6 - j); }); say = 'It goes down by ' + k + ' each time.'; } } else { a = r.int(1, 7); k = kind === 2 ? 2 : r.pick([1, 2]); if (kind === 2) { t = t.map(function (z, j) { return a * Math.pow(2, j); }); say = 'Each number is double the one before.'; } else { t = t.map(function (z, j) { return a + j * (j + 1) / 2 * k; }); say = 'The steps get bigger: ' + k + ', ' + 2 * k + ', ' + 3 * k + ' and so on.'; } } }
    if (L === 3) { if (kind === 0) { a = r.int(1, 5); t = t.map(function (z, j) { return a * Math.pow(3, j); }); say = 'Each number is three times the one before.'; } if (kind === 1) { a = r.pick([1, 3, 5, 7]); t = t.map(function (z, j) { return a * Math.pow(2, 6 - j); }); say = 'Each number is half of the one before.'; } if (kind === 2) { a = r.int(1, 20); k = r.pick([1, 2, 3]); b = r.int(1, 4); t = t.map(function (z, j) { return a + b * j + k * j * (j - 1) / 2; }); say = 'The step grows by ' + k + ' each time.'; } if (kind === 3) { a = r.int(2, 20); b = r.int(3, 9); k = r.int(1, b - 1); t = t.map(function (z, j) { return a + Math.ceil(j / 2) * b - Math.floor(j / 2) * k; }); say = 'It goes up by ' + b + ', then down by ' + k + ', and so on.'; } }
    if (L === 4) { if (kind < 2) { a = r.int(2, 20); b = r.int(20, 50); k = r.int(2, 6); var m = r.pick([-1, -2, -3, 5, 10]); t = t.map(function (z, j) { return j % 2 ? b + m * (j - 1) / 2 : a + k * j / 2; }); say = 'Two patterns take turns. One goes up by ' + k + '. The other goes ' + (m > 0 ? 'up' : 'down') + ' by ' + Math.abs(m) + '.'; } else if (kind === 2) { a = r.int(60, 120); k = r.int(1, 3); t = t.map(function (z, j) { return a - k * j * (j + 1) / 2; }); say = 'It goes down by ' + k + ', then ' + 2 * k + ', then ' + 3 * k + ', and so on.'; } else { a = r.int(1, 6); t = t.map(function (z, j) { return (a + j) * (a + j); }); say = 'These are square numbers: ' + a + ' × ' + a + ', ' + (a + 1) + ' × ' + (a + 1) + ' and so on.'; } }
    if (L === 5) { if (kind === 0) { a = r.int(1, 5); b = r.int(a, a + 5); t[0] = a; t[1] = b; for (i = 2; i < 7; i++) t[i] = t[i - 1] + t[i - 2]; say = 'Add the last two numbers to get the next one.'; } if (kind === 1) { a = r.int(1, 7); k = r.pick([1, 2, 3, -1]); t = t.map(function (z, j) { return (a + j) * (a + j) + k; }); say = 'They are square numbers with ' + Math.abs(k) + (k > 0 ? ' added.' : ' taken away.'); } if (kind === 2) { t[0] = r.int(1, 5); k = r.int(1, 3); for (i = 1; i < 7; i++) t[i] = t[i - 1] * 2 + k; say = 'Double it and add ' + k + '.'; } if (kind === 3) { a = r.int(1, 4); b = r.int(20, 40); k = r.int(3, 9); t = t.map(function (z, j) { return j % 2 ? b - k * (j - 1) / 2 : a * Math.pow(2, j / 2); }); say = 'Two patterns take turns. One doubles. The other goes down by ' + k + '.'; } }
    if (L === 6) { if (kind === 0) { t[0] = r.int(2, 6); k = r.int(1, 4); b = r.pick([2, 3]); for (i = 1; i < 7; i++) t[i] = i % 2 ? t[i - 1] * b : t[i - 1] + k; say = 'Multiply by ' + b + ', then add ' + k + ', and so on.'; } if (kind === 1) { t[0] = r.int(2, 5); k = r.int(1, 4); for (i = 1; i < 7; i++) t[i] = t[i - 1] * 2 - k; say = 'Double it and take away ' + k + '.'; if (t[0] <= k + 1) return null; } if (kind === 2) { a = r.int(1, 3); k = r.pick([0, 1, 2, -1]); t = t.map(function (z, j) { return Math.pow(a + j, 3) + k; }); say = 'They are cube numbers' + (k ? ' with ' + Math.abs(k) + (k > 0 ? ' added.' : ' taken away.') : ': ' + a + ' × ' + a + ' × ' + a + ' and so on.'); } if (kind === 3) { a = r.int(1, 9); b = r.int(2, 5); k = r.int(2, 4); t[0] = a; for (i = 1; i < 7; i++) t[i] = t[i - 1] + b * Math.pow(2, i - 1); say = 'The step doubles each time: ' + b + ', ' + 2 * b + ', ' + 4 * b + ' and so on.'; } }
    /* the gap. When one of two patterns doubles, three of its numbers must be on show, or "add the same again" would fit as well. */
    var gone = L < 5 ? 5 : L === 5 && kind === 3 ? r.pick([3, 5, 6]) : r.int(3, 5), last = Math.max(5, gone);
    if (t.slice(0, last + 1).some(function (v) { return v < 0 || v % 1 || v > 5000; })) return null;
    var good = t[gone], d = Math.abs(t[gone] - t[gone - 1]) || 2;
    return { q: (gone === last ? 'What comes next?  ' : 'Which number is missing?  ') + t.slice(0, last + 1).map(function (v, j) { return j === gone ? '?' : n(v); }).join(',  '), a: good, w: [good + 1, good - 1, t[gone - 1] + (t[1] - t[0]), good + d, good + 2, good - 2, good + 10, good - d].filter(function (v) { return v >= 0 && v % 1 === 0; }), hint: L < 4 ? 'Find the step from each number to the next.' : 'Write the steps underneath. If they look odd, try every second number.', why: say };
  });
  /* rules that turn the two outside numbers into the middle one */
  var REL = [
    [1, 'Add the outside numbers.', function (a, b) { return a + b; }], [2, 'Take the second number from the first.', function (a, b) { return a - b; }], [3, 'Multiply the outside numbers.', function (a, b) { return a * b; }], [4, 'Divide the first number by the second.', function (a, b) { return a / b; }],
    [4, 'Add the outside numbers, then double.', function (a, b) { return 2 * (a + b); }], [4, 'Add the outside numbers, then add 1.', function (a, b) { return a + b + 1; }], [5, 'Multiply the outside numbers, then take away 1.', function (a, b) { return a * b - 1; }], [5, 'Take the second number from the first, then double.', function (a, b) { return 2 * (a - b); }], [5, 'Add the outside numbers, then halve.', function (a, b) { return (a + b) / 2; }], [5, 'Multiply the outside numbers, then add 2.', function (a, b) { return a * b + 2; }],
    [6, 'Double the first number, then add the second.', function (a, b) { return 2 * a + b; }], [6, 'Multiply the first number by itself, then add the second.', function (a, b) { return a * a + b; }], [6, 'Multiply the outside numbers, then add the first one again.', function (a, b) { return a * b + a; }], [6, 'Multiply the outside numbers, then halve.', function (a, b) { return a * b / 2; }], [6, 'Multiply the first number by itself, then take away the second.', function (a, b) { return a * a - b; }]];
  /* other rules a child might fairly try. None of the wrong answers may be what one of these gives. */
  var TRY = [function (a, b) { return b - a; }, function (a, b) { return 2 * a - b; }, function (a, b) { return 2 * b - a; }, function (a, b) { return a + 2 * b; }, function (a) { return 2 * a; }, function (a, b) { return 2 * b; }, function (a) { return 3 * a; }, function (a, b) { return 3 * b; }, function (a) { return a * a; }, function (a, b) { return b * b; }, function (a, b) { return a * b + b; }, function (a, b) { return a * b - a; }, function (a, b) { return a * b - b; }, function (a, b) { return b * b + a; }, function (a, b) { return b * b - a; }];
  add('nrel', 'letters', 1, 6, function (L, r) {
    for (var t = 0; t < 200; t++) {
      var R = r.pick(REL.filter(function (x) { return x[0] === L || (L > 1 && L < 4 && x[0] === L - 1); })), top = L < 3 ? 20 : L === 3 ? 12 : 15, P = [0, 1, 2].map(function () { var a = r.int(2, top), b = r.int(2, top); if (R[0] === 4 && /Divide/.test(R[1])) { b = r.int(2, 9); a = b * r.int(2, 9); } return [a, b, R[2](a, b)]; });
      if (P.some(function (p) { return p[2] <= 0 || p[2] % 1 || p[2] > 250; }) || P[0].join() === P[1].join() || P[2].join() === P[0].join() || P[2].join() === P[1].join()) continue;
      var good = P[2][2]; /* every rule that fits the first two must give the same answer */
      if (REL.some(function (x) { return x[2](P[0][0], P[0][1]) === P[0][2] && x[2](P[1][0], P[1][1]) === P[1][2] && x[2](P[2][0], P[2][1]) !== good; })) continue;
      var a = P[2][0], b = P[2][1], w = [a + b, a * b, Math.abs(a - b), good + 1, good - 1, good + 2, good + a].filter(function (v) { return v > 0 && v < 400; }), more = P[0][2] - P[0][0] - P[0][1], times = P[0][2] - P[0][0] * P[0][1], less = P[0][2] - P[0][0] + P[0][1];
      if (TRY.concat(function (x, y) { return x + y + more; }, function (x, y) { return x * y + times; }, function (x, y) { return x - y + less; }).some(function (f) { return f(P[0][0], P[0][1]) === P[0][2] && f(P[1][0], P[1][1]) === P[1][2] && f(a, b) !== good && w.indexOf(f(a, b)) > -1; })) continue;
      return { q: 'In each set, the middle number is made from the two outside numbers in the same way. Which number is missing?', art: '<p class="sk-pairs wide">' + P.map(function (p, i) { return '<span>' + p[0] + ' [' + (i === 2 ? '?' : n(p[2])) + '] ' + p[1] + '</span>'; }).join('') + '</p>', a: good, w: w, hint: 'Try adding, taking away, multiplying and dividing. Then check your idea with the second set.', why: R[1] + ' ' + P[0][0] + ' and ' + P[0][1] + ' make ' + P[0][2] + ', so ' + a + ' and ' + b + ' make ' + good + '.' };
    }
    return null;
  });

  /* ---------- reading clues ---------- */
  var FOLK = ['Zara', 'Omar', 'Lily', 'Sami', 'Maya', 'Theo', 'Priya', 'Adam', 'Ella', 'Hana'], DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var SCALE = [['taller', 'shorter', 'tallest', 'shortest'], ['older', 'younger', 'oldest', 'youngest'], ['faster', 'slower', 'fastest', 'slowest'], ['stronger', 'weaker', 'strongest', 'weakest']];
  function perms(l) { if (l.length < 2) return [l]; var o = []; l.forEach(function (x, i) { perms(l.slice(0, i).concat(l.slice(i + 1))).forEach(function (p) { o.push([x].concat(p)); }); }); return o; }
  function day(i) { return DAY[((i % 7) + 7) % 7]; }
  add('clue', 'letters', 1, 6, function (L, r) {
    var k = r.int(0, 2), i, j, s;
    if ((L === 2 || L === 3) && k === 0) { /* days */
      i = r.int(0, 6); var A = L === 2 ? [['Yesterday was ', -1, 'What day is tomorrow?', 1], ['Tomorrow is ', 1, 'What day was yesterday?', -1], ['Today is ', 0, 'What day was it three days ago?', -3], ['Today is ', 0, 'What day will it be in five days?', 5]] : [['The day after tomorrow is ', 2, 'What day was yesterday?', -1], ['The day before yesterday was ', -2, 'What day is tomorrow?', 1], ['Three days ago it was ', -3, 'What day will it be in two days?', 2], ['In four days it will be ', 4, 'What day was yesterday?', -1]]; s = r.pick(A); var ans = day(i + s[3]);
      return { q: s[0] + day(i + s[1]) + '. ' + s[2], a: ans, w: [day(i + s[3] + 1), day(i + s[3] - 1), day(i), day(i + s[3] + 2), day(i + s[3] - 2)], hint: 'Work out what day it is today first.', why: 'Today is ' + day(i) + ', so the answer is ' + ans + '.' };
    }
    if ((L === 3 || L === 4) && r.int(0, 6) === 0) { /* not enough clues */
      var E = r.some(FOLK, 3), J = r.pick(SCALE), topped = r.int(0, 1);
      return { q: E[0] + ' is ' + J[topped] + ' than ' + E[1] + '. ' + E[0] + ' is ' + J[topped] + ' than ' + E[2] + '. Who is the ' + J[topped ? 2 : 3] + '?', a: 'It is impossible to tell', w: E, hint: 'Draw a line. Is there only one place where each name could go?', why: 'We know that ' + E[0] + ' is ' + J[topped] + ' than both of the others, but no clue compares ' + E[1] + ' with ' + E[2] + '.' };
    }
    if (L < 4 || (L === 4 && k)) { /* a line of people */
      var N = L < 3 ? 3 : 4, P = r.some(FOLK, N), W = r.pick(SCALE), lines_ = []; for (i = 0; i < N - 1; i++) lines_.push(L > 1 && r.int(0, 1) ? P[i + 1] + ' is ' + W[1] + ' than ' + P[i] + '.' : P[i] + ' is ' + W[0] + ' than ' + P[i + 1] + '.');
      if (L > 1) lines_ = r.mix(lines_); var at2 = L < 3 ? r.pick([0, N - 1]) : r.pick([0, 1, N - 2, N - 1]), name = at2 === 0 ? 'the ' + W[2] : at2 === N - 1 ? 'the ' + W[3] : at2 === 1 ? 'the second ' + W[2] : 'the second ' + W[3];
      return { q: lines_.join(' ') + ' Who is ' + name + '?', a: P[at2], w: P.filter(function (x) { return x !== P[at2]; }).concat('It is impossible to tell'), hint: 'Draw a line. Write the names on it in order, one clue at a time.', why: 'From ' + W[2] + ' to ' + W[3] + ': ' + P.join(', ') + '.' };
    }
    if (L === 4) { /* counting on and back */
      var T = r.some(FOLK, 3), a = r.int(3, 9), b = r.int(2, 8), c = r.int(10, 20); s = [[a - b, a + b, c + a], [a, b, c - a]][0]; if (a === b) b++;
      return { q: T[0] + ' has ' + a + ' more books than ' + T[1] + '. ' + T[2] + ' has ' + b + ' fewer books than ' + T[1] + '. How many more books does ' + T[0] + ' have than ' + T[2] + '?', a: a + b, w: [Math.abs(a - b), a, b, a + b + 1, a + b - 1, 2 * a], hint: 'Pretend that ' + T[1] + ' has 20 books. How many do the others have?', why: T[0] + ' is ' + a + ' above ' + T[1] + ' and ' + T[2] + ' is ' + b + ' below, so the difference is ' + a + ' + ' + b + ' = ' + (a + b) + '.' };
    }
    if (k === 0) { /* what must be true? */
      for (var go = 0; go < 60; go++) {
        var Q = r.some(FOLK, 4), V = r.pick(SCALE), facts = r.mix([[0, 1], [1, 2], [0, 3], [2, 3], [1, 3], [0, 2]]).slice(0, 3), ok = perms([0, 1, 2, 3]).filter(function (o) { return facts.every(function (f) { return o.indexOf(f[0]) < o.indexOf(f[1]); }); }), told = function (x, y) { return facts.some(function (f) { return f[0] === x && f[1] === y; }); }; if (ok.length < 2) continue;
        var must = [], not = []; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) if (i !== j && !told(i, j)) { var hold = ok.filter(function (o) { return o.indexOf(i) < o.indexOf(j); }).length, t = Q[i] + ' is ' + V[0] + ' than ' + Q[j]; if (hold === ok.length) must.push(t); else not.push(t); }
        for (i = 0; i < 4; i++) { var top = ok.filter(function (o) { return o[0] === i; }).length, low = ok.filter(function (o) { return o[3] === i; }).length; if (top === ok.length) must.push(Q[i] + ' is the ' + V[2]); else if (top) not.push(Q[i] + ' is the ' + V[2]); if (low === ok.length) must.push(Q[i] + ' is the ' + V[3]); else if (low) not.push(Q[i] + ' is the ' + V[3]); }
        if (!must.length || not.length < 4) continue; var g = r.pick(must);
        return { q: facts.map(function (f) { return r.int(0, 1) ? Q[f[0]] + ' is ' + V[0] + ' than ' + Q[f[1]] + '.' : Q[f[1]] + ' is ' + V[1] + ' than ' + Q[f[0]] + '.'; }).join(' ') + ' Which one of these must be true?', a: g, w: r.mix(not), tall: true, hint: 'Try to draw the order in more than one way. The answer must be true in every one of them.', why: g + '. However you put the names in order, this is always true. Each of the others could be false.' };
      }
      return null;
    }
    /* a queue: clues that leave just one order */
    for (var u = 0; u < 200; u++) {
      var M = L === 5 ? 4 : 5, D = r.some(FOLK, M), real = r.mix(D), all = perms(D), C = [], left = all, bank = [];
      D.forEach(function (x) { D.forEach(function (y) { if (x === y) return; var px = real.indexOf(x), py = real.indexOf(y); if (px < py) bank.push([x + ' is somewhere in front of ' + y, function (o) { return o.indexOf(x) < o.indexOf(y); }]); if (px === py - 1) bank.push([x + ' is just in front of ' + y, function (o) { return o.indexOf(x) === o.indexOf(y) - 1; }]); if (x < y && Math.abs(px - py) > 1) bank.push([x + ' is not next to ' + y, function (o) { return Math.abs(o.indexOf(x) - o.indexOf(y)) > 1; }]); }); var p = real.indexOf(x); if (p) bank.push([x + ' is not at the front', function (o) { return o.indexOf(x) > 0; }]); if (M === 5 && p === 2) bank.push([x + ' is in the middle', function (o) { return o.indexOf(x) === 2; }]); if (p < M - 1) bank.push([x + ' is not at the back', function (o) { return o.indexOf(x) < M - 1; }]); });
      bank = r.mix(bank); for (i = 0; i < bank.length && left.length > 1 && C.length < M; i++) { var nx = left.filter(bank[i][1]); if (nx.length < left.length) { left = nx; C.push(bank[i][0]); } } if (left.length !== 1 || C.length > M || C.length < 3) continue;
      var where = r.int(0, M - 1), nm = where === 0 ? 'at the front' : where === M - 1 ? 'at the back' : where === 1 ? 'second' : where === 2 ? 'third' : 'fourth';
      return { q: ['', '', '', '', 'Four', 'Five'][M] + ' children stand in a queue: ' + D.slice(0, -1).join(', ') + ' and ' + D[M - 1] + '. ' + C.join('. ') + '. Who is ' + nm + '?', a: real[where], w: D.filter(function (x) { return x !== real[where]; }), hint: 'Draw ' + M + ' places. Start with the clue that tells you the most.', why: 'From front to back: ' + real.join(', ') + '.' };
    }
    return null;
  });

  /* ========== 3. Sentences ========== */
  var PARTS = ['Part 1', 'Part 2', 'Part 3', 'Part 4'], NONE = 'No mistake';
  function split(s) { return s.split(' / '); }
  /* A sentence in four parts. One part may have a mistake. */
  function faulty(q, parts, where, why, hint) { return { kind: 'part', q: q, parts: parts.concat(NONE), a: where < 0 ? NONE : PARTS[where], at: where < 0 ? 4 : where, w: [], hint: hint, why: why }; }
  function spellings(L) { return store['sp' + L] || (store['sp' + L] = [].concat.apply([], at('spell', L).map(function (s) { var p = s.split('|'), t = csv(p[1]).map(function (x) { return x.split('>'); }); return t.map(function (x) { return [p[0], x]; }).concat([[p[0], null, t]]); }))); }
  add('spell', 'sentences', 1, 6, function (L, r, i) {
    var x = spellings(L)[i], parts = split(x[0]), where = -1; if (x[1]) parts = parts.map(function (p, j) { var re = new RegExp('(^|[^a-z])' + x[1][0] + '(?![a-z])', 'i'); if (where < 0 && re.test(p)) { where = j; return p.replace(re, function (m, a) { var w = m.slice(a.length); return a + (w.charAt(0) !== w.charAt(0).toLowerCase() ? cap(x[1][1]) : x[1][1]); }); } return p; });
    return faulty('Is there a spelling mistake? Tap the part that has it. If every word is right, tap "No mistake".', parts, where, x[1] ? 'The right spelling is ' + x[1][0] + ', not ' + x[1][1] + '.' : 'Every word is spelled correctly. The tricky ones here are ' + x[2].map(function (t) { return t[0]; }).join(' and ') + '.', 'Say each word slowly. Does any word look strange?');
  }, function (L) { return spellings(L).length; });
  function stops(L) { return store['pu' + L] || (store['pu' + L] = [].concat.apply([], at('punc', L).map(function (s) { var p = s.split('|'), t = p[1].split(';').map(function (x) { return [+x.charAt(0) - 1, x.slice(2)]; }); return t.map(function (x) { return [p[0], x]; }).concat([[p[0], null]]); }))); }
  /* what is different between the right part and the part with the mistake */
  var MARKS = { '.': 'full stop', ',': 'comma', "'": 'apostrophe', '"': 'speech mark', '?': 'question mark', '!': 'exclamation mark', ':': 'colon', ';': 'semicolon', '-': 'hyphen', '(': 'bracket', ')': 'bracket' };
  function slip(was, now) {
    var bare = function (s) { return s.replace(/[^A-Za-z ]/g, ''); }, marks = function (s) { return s.replace(/[A-Za-z0-9 ]/g, '').split(''); }, a = marks(was), b = marks(now), gone, extra;
    if (was.toLowerCase() === now.toLowerCase()) return was.replace(/[^A-Z]/g, '').length > now.replace(/[^A-Z]/g, '').length ? 'A capital letter is missing. ' : 'There is a capital letter that is not needed. ';
    if (bare(was).toLowerCase() !== bare(now).toLowerCase()) return ''; b.forEach(function (m) { var i = a.indexOf(m); if (i > -1) { a.splice(i, 1); b[b.indexOf(m)] = ''; } }); gone = a; extra = b.filter(Boolean);
    if (gone.length && extra.length) return cap(an(MARKS[gone[0]])) + MARKS[gone[0]] + ' is needed, not ' + an(MARKS[extra[0]]) + MARKS[extra[0]] + '. ';
    return gone.length ? cap(an(MARKS[gone[0]])) + MARKS[gone[0]] + ' is missing. ' : extra.length ? 'There is ' + an(MARKS[extra[0]]) + MARKS[extra[0]] + ' that is not needed. ' : 'The ' + MARKS[marks(was).filter(function (m) { return m !== '.' || !/\.$/.test(was); })[0] || '.'] + ' is in the wrong place. ';
  }
  add('punc', 'sentences', 1, 6, function (L, r, i) {
    var x = stops(L)[i], parts = split(x[0]), where = x[1] ? x[1][0] : -1, was = where < 0 ? '' : parts[where]; if (x[1]) parts[where] = x[1][1];
    return faulty('Is there a mistake with a capital letter or a punctuation mark? Tap the part that has it. If there is none, tap "No mistake".', parts, where, x[1] ? slip(was, x[1][1]) + 'It should be: ' + was : 'The capital letters and the punctuation are all correct.', 'Check the capital letters first. Then check the full stops, commas, apostrophes and speech marks.');
  }, function (L) { return stops(L).length; });
  add('gram', 'sentences', 1, 6, function (L, r, i) { var p = at('gram', L)[i].split('|'), c = csv(p[1]); return { q: 'Which word fits best?  ' + fill(p[0], '_____'), a: c[0], w: c.slice(1), hint: 'Read the whole sentence with each word in the gap.', why: p[2] }; }, function (L) { return at('gram', L).length; });
  add('verbs', 'sentences', 1, 5, function (L, r, i) {
    var p = at('verbs', L)[i >> 1].split('|'), two = i % 2, good = p[two ? 2 : 1], line = p[4 + two];
    return { q: 'Which word fits the gap?  ' + fill(line, '_____'), a: good, w: [p[3], p[0], p[two ? 1 : 2], p[0] + (/(s|sh|ch|x|o)$/.test(p[0]) ? 'es' : 's'), p[0].replace(/^lie$/, 'ly').replace(/([^e])e$/, '$1').replace(/^(run|swim|get|begin|sit|win|cut|put|forget|dig|spin)$/, function (v) { return v + v.slice(-1); }) + 'ing'], hint: 'Say the sentence out loud with each word.', why: 'We say: ' + p[0] + ', ' + p[1] + ', have ' + p[2] + '.' };
  }, function (L) { return at('verbs', L).length * 2; });
  function sounds(L) { return store['so' + L] || (store['so' + L] = [].concat.apply([], at('sound', L).map(function (s) { var p = s.split('|'), w = csv(p[0]); return p.slice(1).map(function (line, i) { return [w, line, w[i]]; }); }))); }
  add('sound', 'sentences', 1, 5, function (L, r, i) {
    var x = sounds(L)[i]; return { q: 'These words sound the same, or nearly the same. Which spelling is right here?  ' + fill(x[1], '_____'), a: x[2], w: x[0].filter(function (v) { return v !== x[2]; }), few: true, hint: 'Think about what the word means in this sentence.', why: 'Here it should be ' + x[2] + ': ' + fill(x[1], x[2]) };
  }, function (L) { return sounds(L).length; });
  var KINDS = { noun: 'A noun names a person, a place or a thing.', verb: 'A verb tells you what someone does, or what is happening.', adjective: 'An adjective describes a noun.', adverb: 'An adverb often tells you how, when or how often.', preposition: 'A preposition tells you where or when something is.', pronoun: 'A pronoun stands in for a noun.', conjunction: 'A conjunction joins ideas together.', determiner: 'A determiner comes before a noun and shows which one, or how many.' };
  function classes(L) { return store['cl' + L] || (store['cl' + L] = [].concat.apply([], at('class', L).map(function (s) { var p = s.split('|'); return csv(p[1]).map(function (t) { return [p[0]].concat(t.split(':')); }); }))); }
  add('class', 'sentences', 1, 5, function (L, r, i) {
    var x = classes(L)[i], pool = ['noun', 'verb', 'adjective', 'adverb'].concat(L > 2 ? ['preposition', 'pronoun', 'conjunction'] : []); if (pool.indexOf(x[2]) < 0) pool.push(x[2]);
    return { q: 'What kind of word is "' + x[1] + '" in this sentence?  ' + x[0], a: x[2], w: r.mix(pool.filter(function (v) { return v !== x[2]; })), hint: KINDS[x[2]], why: '"' + cap(x[1]) + '" is ' + an(x[2]) + x[2] + '. ' + KINDS[x[2]] };
  }, function (L) { return classes(L).length; });
  /* beginnings and plurals */
  function builds(L) { return store['bu' + L] || (store['bu' + L] = [].concat.apply([], at('fix', L).map(function (s) { var p = s.split('|'); return csv(p[1]).map(function (w) { return ['fix', p[0], w]; }); })).concat([].concat.apply([], at('plural', L).map(function (s) { return csv(s).map(function (w) { return ['plural'].concat(w.split(':')); }); })))); }
  var BEGIN = { un: 'not, or the opposite', dis: 'not, or the opposite', mis: 'badly or wrongly', im: 'not', 'in': 'not', ir: 'not', il: 'not', re: 'again', non: 'not', over: 'too much, or above', under: 'below, or too little', anti: 'against', sub: 'under or below', inter: 'between' };
  add('build', 'sentences', 1, 5, function (L, r, i) {
    var x = builds(L)[i]; if (x[0] === 'plural') { var one = x[1], w = [x[3], one + (/(s|sh|ch|x)$/.test(one) ? 'es' : 's'), one.replace(/y$/, 'ies'), one.replace(/fe?$/, 'ves'), one + 'es', one + "'s", one + 's', one + 'en'].filter(function (v) { return v !== x[2] && v !== one && v !== x[4]; }); return { q: 'There is one ' + one + '. What do you write when there are three?', a: 'three ' + x[2], w: w.map(function (v) { return 'three ' + v; }), hint: 'Look at the end of the word. Some words change in a special way.', why: 'One ' + one + ', three ' + x[2] + '.' }; }
    /* non-, anti- and sub- can go in front of almost any describing word or thing, so they are wrong answers only with words for doing */
    var word = x[2], doing = /^(mis|re|dis)$/.test(x[1]) && word !== 'honest', bad = ['un', 'dis', 'mis', 'im', 'in', 'ir', 'il', 're'].concat(doing ? ['non', 'sub', 'inter', 'anti'] : L > 3 ? ['inter'] : []).filter(function (b) { return b !== x[1] && !real[b + word]; });
    return { q: 'Which beginning can you add to ' + word + ' to make a new word?', a: x[1] + '-', w: r.mix(bad).map(function (b) { return b + '-'; }), hint: 'Say each beginning with the word. Which one have you heard before?', why: cap(x[1] + word) + ' is a real word. The beginning ' + x[1] + '- means ' + BEGIN[x[1]] + '.' };
  }, function (L) { return builds(L).length; });
  /* words made with a different beginning, so that they are never offered as wrong answers */
  var real = {}; 'misload inground inplay noncount uncount nontrust untrust reagree relike intrust unspell uncomplete unlogical unlike unread rejudge replace recount recover reconnect untrusted retrust unlocked rezip relock repack unpack repossible recorrect recomplete react inactive redirect undirect misdirect indirect unbuild misbuild rebuild miswrite unwritten overwrite revisit refill overfill underfill unappear misappear reappear overact interact underact unview review preview interview overview unchange interchange recount miscount discount mislead unlead misplace displace replace unplace misread reread misspell respell misunderstand unclean unsafe refreeze unfreeze antifreeze unstop nonstop oversleep overcook undercook recook uncook reflow overflow overload unload reload underline online inline reline outline underwater rewater antisocial unsocial subzero nonzero subheading reheading misbehave disobey unapproved reapprove disagree unlucky unkind untidy unfair unwell unhappy nonsense nonfiction disconnect dislike mislike reuse impatient outpatient inpatient imperfect immature immortal unexpensive inexpensive invisible incorrect incomplete irregular irresponsible irrelevant irresistible illegal illegible illogical interlock antilock mistrust antitrust misconnect interconnect unpolite unperfect subvisible intervisible reactive nonactive interactive nonrelevant nonlegal nonlogical antilogical disappear display misplay nonplay interplay missense subsense antisense misstop antisleep miscook inflow interflow unground reground subline interline dissocial nonsocial subsocial nonnational subnational antinational misact rechange subread subway midway'.split(' ').forEach(function (w) { real[w] = 1; });

  /* ========== 4. Reading ========== */
  S.passages = function () {
    if (store.read) return store.read; var o = [], p = null; [].concat(raw.read1 || '', raw.read2 || '', raw.read3 || '').join('\n').split('\n').forEach(function (l) {
      if (l.charAt(0) === '#') { var h = l.slice(2).split('|'); p = { level: +h[0], title: h[1], kind: h[2], book: h[3], author: h[4], year: h[5], text: [], qs: [] }; o.push(p); return; } if (!p || !l) return;
      if (/^B /.test(l)) p.before = l.slice(2); else if (/^Q /.test(l)) { var c = l.slice(2).split('|'); p.qs.push({ q: c[0], a: c[1], w: [c[2], c[3], c[4]], why: c[5] }); } else p.text.push(l);
    }); return store.read = o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
