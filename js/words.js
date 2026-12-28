/* Word Orchard: verbal reasoning games in the style used by 11+ papers. Answers are fixed by the lists. */
(function (root) {
  'use strict';
  var WF = root.WF, R = WF.rand, P = WF.pick, S = WF.shuffle;
  var list = function (s) { return s.trim().split('\n').map(function (l) { return l.trim().split(' '); }); };
  /* Each line: words with the same meaning. Lines are chosen so they do not overlap. 1 = gentle, later lines are harder. */
  var SAME = list(`
big large huge
small little tiny
happy glad cheerful
sad unhappy gloomy
fast quick speedy
begin start commence
end finish conclude
shout yell bellow
look gaze peer
angry cross furious
scared afraid frightened
smart clever intelligent
quiet silent hushed
pretty lovely beautiful
ill sick unwell
tired weary sleepy
rich wealthy prosperous
odd strange peculiar
gift present
choose select pick
help assist aid
buy purchase
answer reply respond
damp moist soggy
correct accurate right
brave bold courageous
hide conceal
old ancient aged
chilly cold freezing
tasty delicious scrumptious
dirty filthy grubby
difficult hard tricky
leap jump spring
rush hurry dash
keep save retain
build construct assemble
mend repair fix
show display reveal
gather collect accumulate
famous renowned celebrated
empty vacant hollow
stubborn obstinate
rare scarce
ask enquire question
shine gleam glisten
wander roam stroll
timid shy bashful
`);
  var OPPOSITE = list(`
hot cold
up down
open shut
full empty
wet dry
early late
loud quiet
heavy light
strong weak
push pull
day night
rough smooth
near far
thick thin
wide narrow
deep shallow
arrive depart
give take
win lose
accept refuse
ancient modern
brave cowardly
increase decrease
generous selfish
remember forget
victory defeat
expand shrink
polite rude
permit forbid
rise fall
`);
  var SETS = list(`
apple banana mango grape pear cherry
ant bee beetle moth wasp ladybird
robin eagle owl parrot swan heron
piano violin drum flute guitar harp
hammer saw spanner drill chisel screwdriver
shirt sock coat scarf skirt jumper
table chair sofa bed wardrobe stool
bus train lorry tram car van
red blue green purple yellow orange
circle square triangle hexagon oval pentagon
elbow knee ankle wrist shoulder chin
Mars Venus Jupiter Saturn Neptune Mercury
baker nurse teacher pilot farmer dentist
oak birch willow maple beech pine
rain snow hail sleet fog drizzle
shark salmon trout cod tuna herring
`);
  var PAIRS = [
    [['puppy', 'dog'], ['kitten', 'cat'], ['lamb', 'sheep'], ['calf', 'cow'], ['foal', 'horse'], ['cub', 'lion'], ['duckling', 'duck'], ['joey', 'kangaroo']],
    [['bird', 'nest'], ['bee', 'hive'], ['rabbit', 'burrow'], ['spider', 'web'], ['horse', 'stable'], ['pig', 'sty'], ['beaver', 'lodge'], ['fox', 'den']],
    [['glove', 'hand'], ['sock', 'foot'], ['hat', 'head'], ['belt', 'waist'], ['scarf', 'neck'], ['ring', 'finger']],
    [['author', 'book'], ['baker', 'bread'], ['composer', 'music'], ['potter', 'pot'], ['poet', 'poem'], ['tailor', 'suit']],
    [['pen', 'write'], ['knife', 'cut'], ['spade', 'dig'], ['oar', 'row'], ['broom', 'sweep'], ['needle', 'sew']]
  ];
  var HIDDEN = list(`
carpet pet
planet plan
button butt
scarf car
kitchen itch
island land
teacher each
spear pear
thorn horn
crown row
shelf elf
clown low
bridge ridge
friend end
stable table
swing wing
meat eat
price rice
glove love
train rain
flight light
beard ear
pant ant
chair hair
`).filter(function (p) { return p[1] !== 'butt'; });
  var JUMBLE = list(`
planet space
rocket space
comet space
river nature
forest nature
desert nature
castle buildings
bridge buildings
garden places
market places
rabbit animals
turtle animals
donkey animals
spider animals
orange food
cheese food
carrot food
violin music
pencil school
teacher school
winter seasons
summer seasons
`);
  var SHAPES = { space: 'space', nature: 'world', buildings: 'history', places: 'green', animals: 'animals', food: 'orchard', music: 'ideas', school: 'stories', seasons: 'weather' };

  function upto(a, level) { return a.slice(0, level === 1 ? Math.ceil(a.length * 0.4) : level === 2 ? Math.ceil(a.length * 0.7) : a.length); }
  function pair(q, two, others, why) { var p = two.slice().sort(); return { q: q, pick: 2, pair: two, a: p.join(' and '), choices: S(two.concat(others)), why: why }; }
  function one(q, a, others, why, art) { return { q: q, a: a, choices: S([a].concat(others)), why: why, art: art || '' }; }
  function shift(w, k) { return w.split('').map(function (c) { return String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65); }).join(''); }
  function strip(k) { return '<p class="alpha">' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').join(' ') + '</p>'; }

  WF.wordData = { same: SAME, opposite: OPPOSITE, sets: SETS, pairs: PAIRS, hidden: HIDDEN, jumble: JUMBLE };
  WF.wordGames = [
    { id: 'v_same', name: 'Closest in meaning', note: 'Tick two words', icon: 'orchard', make: function (l) {
      var groups = S(upto(SAME, l)), g = S(groups[0]).slice(0, 2);
      return pair('Tick the TWO words closest in meaning.', g, groups.slice(1, 4).map(function (x) { return P(x); }), g[0] + ' and ' + g[1] + ' mean nearly the same.'); } },
    { id: 'v_opp', name: 'Opposites', note: 'Tick two words', icon: 'ideas', make: function (l) {
      var all = S(upto(OPPOSITE, l));
      return pair('Tick the TWO words that are most opposite.', all[0].slice(), all.slice(1, 4).map(function (x) { return x[0]; }), all[0][0] + ' is the opposite of ' + all[0][1] + '.'); } },
    { id: 'v_odd', name: 'Odd one out', note: 'Find the word that does not belong', icon: 'puzzles', make: function (l) {
      var two = S(SETS).slice(0, 2), three = S(two[0]).slice(0, l === 1 ? 3 : 4), odd = P(two[1]);
      return one('Which word does not belong with the others?', odd, three, 'The others are all the same kind of thing: ' + three.join(', ') + '.'); } },
    { id: 'v_pairs', name: 'Word partners', note: 'Analogies', icon: 'bridge', make: function () {
      var rel = P(PAIRS), two = S(rel);
      return one(two[0][0] + ' is to ' + two[0][1] + ' as ' + two[1][0] + ' is to ...', two[1][1], two.slice(2, 5).map(function (x) { return x[1]; }), 'Say the link as a sentence, then use the same sentence again.'); } },
    { id: 'v_hidden', name: 'Hidden words', note: 'A word inside a word', icon: 'explore', make: function () {
      var h = P(HIDDEN), others = S(HIDDEN.map(function (x) { return x[1]; }).filter(function (w) { return h[0].indexOf(w) === -1; })).slice(0, 3);
      return one('Which word is hiding inside "' + h[0] + '"? The letters stay together, in order.', h[1], others, h[1] + ' is inside ' + h[0] + '.'); } },
    { id: 'v_jumble', name: 'Jumbled words', note: 'Unscramble with a picture clue', icon: 'wonder', make: function () {
      var j = P(JUMBLE), m, key = function (w) { return w.split('').sort().join(''); };
      do { m = S(j[0].split('')).join(''); } while (m === j[0]);
      return one('Unjumble ' + m.toUpperCase() + '. Clue: ' + j[1] + '.', j[0], S(JUMBLE.filter(function (x) { return key(x[0]) !== key(j[0]); })).slice(0, 3).map(function (x) { return x[0]; }), 'Check every letter is used once.', WF.art(SHAPES[j[1]], 84, '#2f6b3a')); } },
    { id: 'v_code', name: 'Secret codes', note: 'Letter codes', icon: 'code', make: function (l) {
      var w = S(['CAT', 'DOG', 'HEN', 'PIG', 'COW', 'BEE', 'ANT', 'OWL', 'FOX', 'SUN', 'MAP', 'JAM']), k = l === 1 ? 1 : l === 2 ? 2 : P([-2, -1, 3]);
      var a = shift(w[1], k), wrong = [shift(w[1], k + 1), shift(w[1], k - 1), shift(w[1], -k)].filter(function (x, i, all) { return x !== a && all.indexOf(x) === i; });
      return one('In a secret code, ' + w[0] + ' is written ' + shift(w[0], k) + '. How is ' + w[1] + ' written?', a, wrong, 'Each letter moves ' + Math.abs(k) + (k > 0 ? ' forward' : ' back') + ' in the alphabet.', strip()); } }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
