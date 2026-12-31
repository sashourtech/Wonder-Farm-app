/* Star Keeper: the screens. The rules are in js/star-rules.js and the questions come from js/star-bank.js.
   js/app.js hands over its tools once. This gives back the screens (views) and what the buttons do (actions).
   The child is never told that this is practice for a test. That is explained only on the grown-ups' page, in views.starReport. */
(function (root) {
  'use strict';
  var WF = root.WF, S = WF.star, esc = WF.esc;
  var LAMP = { words: 'word', numbers: 'number', shapes: 'shape', letters: 'letter', sentences: 'sentence', reading: 'story' };
  var MONTHS = 'January February March April May June July August September October November December'.split(' ');
  function many(n, one, more) { return n + ' ' + (n === 1 ? one : more || one + 's'); }

  /* ---------- pictures ---------- */
  function big(star) { return Math.max(0.9, Math.min(3.9, 3.2 - 0.46 * star[2])); }
  function spark(x, y, r, more) { return '<path d="M' + x + ' ' + (y - r) + 'q0 ' + r + ' ' + r + ' ' + r + 'q-' + r + ' 0-' + r + ' ' + r + 'q0-' + r + '-' + r + '-' + r + 'q' + r + ' 0 ' + r + '-' + r + 'z" ' + more + '/>'; }
  /* A constellation with some of its stars lit. o: next rings the next star, fresh is the star lit a moment ago, quiet hides it from screen readers. */
  S.picture = function (f, lit, o) {
    o = o || {}; var b = '<rect width="100" height="100" rx="6" fill="#141a36"/>';
    f.lines.forEach(function (l) { var a = f.stars[l[0]], z = f.stars[l[1]], on = l[0] < lit && l[1] < lit; b += '<path d="M' + a[0] + ' ' + a[1] + 'L' + z[0] + ' ' + z[1] + '" stroke="' + (on ? '#8fa6ee' : '#3d4983') + '" stroke-width="' + (on ? 0.8 : 0.5) + '"' + (on ? '' : ' stroke-dasharray="1 1.8"') + '/>'; });
    f.stars.forEach(function (s, i) {
      var r = big(s); if (i < lit) b += (r > 1.6 ? '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + (r * 1.9).toFixed(1) + '" fill="#ffe6a1" opacity=".2"/>' : '') + '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + r.toFixed(1) + '" fill="#ffe6a1"/>';
      else b += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + Math.max(1, r * 0.75).toFixed(1) + '" fill="#141a36" stroke="#8d97c9" stroke-width=".6"/>';
      if (i === lit && o.next) b += '<circle class="twinkle" cx="' + s[0] + '" cy="' + s[1] + '" r="' + (r + 2.4).toFixed(1) + '" fill="none" stroke="#fff" stroke-width=".8"/>';
      if (i === o.fresh) b += '<g class="sk-burst" style="transform-origin:' + s[0] + 'px ' + s[1] + 'px">' + spark(s[0], s[1], r + 6, 'fill="#fff6d8"') + '</g>';
    });
    return '<svg class="sk-sky" viewBox="0 0 100 100" ' + (o.quiet ? 'aria-hidden="true"' : 'role="img" aria-label="' + f.name + ', ' + f.what + '. ' + lit + ' of ' + f.stars.length + ' stars lit."') + '>' + b + '</svg>';
  };
  function lantern(x, y, on, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + (on ? '<circle cy="9" r="15" fill="#ffd76b" opacity=".35"/>' : '') + '<path d="M-3-3a3 3 0 0 1 6 0M-6 0h12l-1.5-3h-9zM-6 18h12v2.5h-12z" fill="' + (on ? '#8a5a12' : '#59639a') + '" stroke="' + (on ? '#8a5a12' : '#59639a') + '"/><path d="M-5 0h10l1.5 9-1.5 9h-10l-1.5-9z" fill="' + (on ? '#ffd76b' : '#2b3563') + '" stroke="' + (on ? '#8a5a12' : '#aab4e0') + '"/>' + (on ? '<path d="M0 5q4 5 0 9q-4-4 0-9z" fill="#e2631f"/>' : '') + '</g>'; }
  /* The way to tonight's star: four lanterns, sixteen steps and the little friend who walks along. */
  function strip(got, pal, walked) {
    var at = got.length, b = '<rect width="340" height="84" rx="10" fill="#232c56"/>' + spark(40, 14, 3, 'fill="#cdd6ff"') + spark(128, 10, 2.5, 'fill="#cdd6ff"') + spark(206, 18, 2.5, 'fill="#cdd6ff"') + spark(280, 9, 3, 'fill="#cdd6ff"') + '<path d="M0 58Q85 46 170 56T340 52V74q0 10-10 10H10q-10 0-10-10z" fill="#e6ead0"/>', i, x;
    for (i = 1; i < 5; i++) { x = 16 + i * 74.5; b += '<path d="M' + x + ' 60V30" stroke="#6b4a2f" stroke-width="3"/>' + lantern(x, 12, at >= i * 4); }
    for (i = 0; i < 16; i++) { x = (25.3 + i * 18.6).toFixed(1); b += got[i] === 1 ? spark(+x, 74, 6, 'fill="#c9761a" stroke="#6b3d08" stroke-width=".8"') : got[i] === 2 ? '<circle cx="' + x + '" cy="74" r="4" fill="#c9761a" stroke="#6b3d08"/>' : got[i] === 3 ? '<circle cx="' + x + '" cy="74" r="3.5" fill="#fff" stroke="#6b3d08"/><circle cx="' + x + '" cy="74" r="1" fill="#6b3d08"/>' : '<circle cx="' + x + '" cy="74" r="2.2" fill="#8f8a6d"/>'; }
    x = 14 + at * 18.6; b += '<g transform="translate(' + (x - 150 * 0.8).toFixed(1) + ' ' + (55 - 196 * 0.8).toFixed(1) + ')"><g' + (walked ? ' class="sk-walk"' : '') + '><g transform="scale(.8)">' + pal.draw + '</g></g></g>';
    return '<svg class="sk-strip" viewBox="0 0 340 84" role="img" aria-label="' + many(Math.floor(at / 4), 'lantern') + ' lit out of 4. ' + pal.name.charAt(0).toUpperCase() + pal.name.slice(1) + ' has taken ' + many(at, 'step') + ' of 16.">' + b + '</svg>';
  }
  S.strip = strip;

  /* ---------- one question ---------- */
  function face(v) { return typeof v === 'string' ? esc(v) : v.svg; }
  function halves(q) { var i = q.indexOf('  '); return i < 0 ? [q, ''] : [q.slice(0, i), q.slice(i).trim()]; }
  /* s: picks (chosen now), no (tried already), how (0 while it is open, then 1, 2 or 3) */
  function option(q, i, s) {
    var v = q.o[i], right = [].concat(q.a).indexOf(i) > -1, on = s.picks.indexOf(i) > -1, gone = s.no.indexOf(i) > -1, cls = s.how ? (right ? 'right' : on || gone ? 'wrong' : '') : gone ? 'wrong' : on ? 'on' : '';
    var tag = s.how && right ? ', right answer' : (s.how && on) || gone ? ', not this one' : '', letter = 'ABCDE'.charAt(i), toggles = q.kind === 'two' || q.kind === 'each';
    return '<button type="button" class="' + cls + '" data-act="starTap" data-arg="' + i + '"' + (toggles ? ' aria-pressed="' + on + '"' : '') + (s.how || gone ? ' disabled' : '') + (q.pics ? ' aria-label="' + letter + ', ' + esc(v.say) + tag + '"' : '') + '>' +
      (q.pics ? '<span class="sk-tag" aria-hidden="true">' + letter + (s.how && right ? ' ✓' : '') + '</span>' + face(v) : (s.how && right ? '<span aria-hidden="true">✓ </span>' : '') + face(v) + (tag ? '<span class="sr-only">' + tag + '</span>' : '')) + '</button>';
  }
  function choices(q, s) {
    var all = q.o.map(function (v, i) { return option(q, i, s); }), longest = q.pics ? 0 : Math.max.apply(null, q.o.map(function (v) { return v.length; }));
    if (q.kind === 'each') return '<div class="sk-groups">' + [['First group', all.slice(0, q.sizes[0])], ['Second group', all.slice(q.sizes[0])]].map(function (g) { return '<div role="group" aria-label="' + g[0] + '"><p class="count">' + g[0] + '</p><div class="choices">' + g[1].join('') + '</div></div>'; }).join('') + '</div>';
    if (q.kind === 'part') return '<div class="sk-parts" role="group" aria-label="The sentence, in four parts">' + all.slice(0, 4).join('') + '</div><div class="choices">' + all[4] + '</div>';
    return '<div class="choices ' + (q.pics ? 'sk-tiles sk-n' + q.o.length : q.tall || longest > 16 ? '' : 'sk-two') + (q.caps ? ' sk-caps' : '') + '">' + all.join('') + '</div>';
  }
  /* In a long question only the last sentence, the part to answer, stays bold. */
  function bold(t) { var m = t.length > 75 ? /^(.*[.:]) ([^.:]+\?)$/.exec(t) : null; return m ? '<span class="sk-set">' + esc(m[1]) + '</span> ' + esc(m[2]) : esc(t); }
  function ask(q, s, tag) {
    var t = halves(q.q); return '<' + (tag || 'h1') + ' class="q' + (t[0].length > 75 ? ' sk-long' : '') + '" id="sk-q">' + bold(t[0]) + '</' + (tag || 'h1') + '>' + (t[1] ? '<p class="sk-line">' + esc(t[1]) + '</p>' : '') + (q.art ? '<div class="art">' + q.art + '</div>' : '') +
      (q.abc ? '<p class="alpha" role="img" aria-label="The alphabet, from A to Z">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>' : '') + (s.clue || '') + choices(q, s);
  }
  S.show = ask; /* test.html looks at every kind of question */
  function passage(p, open) {
    var verse = /poem/.test(p.kind), body = verse ? '<p>' + p.text.map(esc).join('<br>').replace(/<br>\/<br>/g, '</p><p>') + '</p>' : p.text.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('');
    var from = p.book ? '<p class="muted">From ' + esc(p.book) + ' by ' + esc(p.author) + ', ' + esc(p.year) + '. Lightly shortened and adapted.</p>' : '';
    var inner = (p.before ? '<p class="muted">' + esc(p.before) + '</p>' : '') + body + from; return open ? '<article class="story">' + '<h1>' + esc(p.title) + '</h1>' + inner + '</article>' : '<section class="sk-text story" tabindex="0" aria-label="The passage, to look back at"><h2>' + esc(p.title) + '</h2>' + inner + '</section>';
  }

  WF.starScreens = function (app) {
    var btn = app.btn, card = app.card, today = function () { return WF.today(); };
    function rec() { var p = app.progress(); return p.star || (p.star = S.fresh()); }
    /* The world's own small animal. "A hedgehog" becomes "the hedgehog", and a name such as "Marmalade the hen" stays as it is. */
    function pal() { var i = WF.itemsFor(app.world().id).filter(function (x) { return x.id === 'hen'; })[0]; return { name: i.name.replace(/^An? /, 'the '), draw: i.draw() }; }
    function focus(id) { var e = document.getElementById(id); if (e) e.focus(); }
    /* Makes today's questions ready a few at a time, so nothing has to pause when the star begins. */
    var ready = '';
    function prepare(st) {
      var key = today() + ' ' + st.lit, list, k = 0; if (ready === key || !root.setTimeout) return; ready = key; list = S.soon(st, today());
      (function step() { var x = list[0]; if (!x) return; S.get(x[0], x[1], Math.min(k, x[2])); if (k < x[2]) k += 20; else { list.shift(); k = 0; } root.setTimeout(step, 15); })();
    }
    function fresh(v) { v.done = null; v.picks = []; v.clue = ''; v.walk = false; v.t0 = Date.now(); }

    /* ---------- the screens ---------- */
    var views = {
      star: function () {
        var st = rec(), day = today(), g = S.stage(st, day), at = S.place(st), friend = pal(), done = S.whole(st), h = '<h1>Star Keeper</h1>', new1 = !st.lit && !st.now; if (g === 'ready' || g === 'carry') prepare(st);
        if (g === 'choose') h += card(new1 ? 'The night sky needs you' : done.length ? 'Which one shall we light next?' : 'Choose a constellation', (new1 ? '<p>Each day you light one real star, and ' + esc(friend.name) + ' walks with you. There are four lanterns on the way, with four puzzles at each one. If a puzzle is tricky, you get a clue and another go.</p>' : '') + '<p>These are high in the evening sky this month. Which one do you want to light' + (new1 ? ' first' : '') + '?</p><div class="sk-picks">' +
          S.offer(st, day).map(function (f) { return '<button type="button" data-act="starPick" data-arg="' + f.id + '">' + S.picture(f, f.stars.length, { quiet: true }) + '<strong>' + f.name + '</strong><span>' + f.what + '. ' + many(f.stars.length, 'star') + '</span></button>'; }).join('') + '</div>');
        else if (g === 'end') h += card('Every star is lit', '<p class="big">All ' + S.TOTAL + ' stars are shining, in ' + done.length + ' constellations. You kept going until the whole sky was bright.</p><p>Your Sky book is full. It is yours to keep and to read again.</p>', 'centre');
        else {
          var w = st.now, n = w ? w.at : 0;
          h += card(at.fig.name + ', ' + at.fig.what, '<div class="sk-night">' + S.picture(at.fig, at.lit, { next: g !== 'rest' }) + '</div><p class="big">' + at.lit + ' of ' + at.fig.stars.length + ' stars lit</p>' +
            (g === 'rest' ? '<p>Today\'s star is shining. The next one will be ready tomorrow.</p>' : g === 'carry' ? '<p>You are on the way to star ' + (at.lit + 1) + '. ' + many(n, 'puzzle') + ' done and ' + (S.EACH - n) + ' to go.</p>' + btn('Carry on', 'starGo', undefined, 'go') : '<p>Star ' + (at.lit + 1) + ' is ready to light. ' + friend.name.charAt(0).toUpperCase() + esc(friend.name.slice(1)) + ' is waiting. It takes about 12 minutes, and you can stop part of the way.</p>' + btn('Light today\'s star', 'starGo', undefined, 'go')), 'centre');
        }
        return h + '<nav class="areas" aria-label="Star Keeper books"><button type="button" data-act="go" data-arg="starBook" style="--c:#2b3a67">' + WF.art('star', 40) + '<strong>Sky book</strong><span>' + many(done.length, 'constellation') + ' complete, ' + many(st.lit, 'star') + ' lit</span></button><button type="button" data-act="go" data-arg="starWords" style="--c:#6d4f9a">' + WF.art('stories', 40) + '<strong>Word jar</strong><span>' + many(st.words.length, 'star word') + '</span></button></nav>';
      },
      starPlay: function () {
        var st = rec(), v = app.view(), w = st.now, d = v.done; if (!w && !d) return views.star();
        var i = d ? d.i : w.at, stop = S.stopOf(Math.min(i, 15), st.lit), friend = pal(), top = '<div class="row">' + btn('← Save and stop', 'go', 'star'), bar = strip(w.got, friend, v.walk), h;
        if (v.lamp) {
          var was = S.stopOf(w.at - 1, st.lit), next = S.stopOf(w.at, st.lit), took = w.secs - (w.from || 0);
          return top + '</div>' + bar + card('The ' + LAMP[was] + ' lantern is lit', '<svg class="sk-lamp" viewBox="-30 -8 60 40" aria-hidden="true">' + lantern(0, 2, true) + '</svg><p class="big">' + (w.at === 8 ? 'Half of the way there.' : w.at === 12 ? 'One lantern left.' : 'Three more lanterns to go.') + '</p>' + (st.clock ? '<p>That took ' + (took >= 60 ? many(Math.floor(took / 60), 'minute') + (took % 60 ? ' and ' : '') : '') + (took % 60 || took < 60 ? many(took % 60, 'second') : '') + '.</p>' : '') + '<p>Next: ' + S.stops[next].toLowerCase() + '.</p>' + btn('On we go', 'starOn', undefined, 'go'), 'centre', 'h1');
        }
        if (!d && w.ready < w.at) {
          var pre = before(st); if (pre) return top + (pre.say ? btn('Read it to me', 'say', pre.say + '|en-GB') : '') + '</div>' + bar + S.defs + pre.html;
        }
        var q = d ? d.q : S.current(st), s = d ? { picks: d.picks, no: d.no, how: d.how } : { picks: v.picks || (v.picks = []), no: w.no, how: 0 };
        if (!d && w.tries) s.clue = '<div class="feedback no" role="status" id="sk-clue" tabindex="-1"><strong>Not yet. Here is a clue.</strong>' + (v.near ? '<p>One of your two words was right.</p>' : '') + '<p>' + esc(q.hint) + '</p><p>Have another go.</p></div>';
        var spoken = q.q.replace(/_+/g, 'something') + (/sk-pairs/.test(q.art) ? ' ' + q.art.replace(/<\/span>/g, '. ').replace(/<[^>]+>/g, '') : '') + (q.pics || stop === 'letters' || q.kind === 'part' ? '' : '. ' + q.o.join('. ')); h = ask(q, s);
        if (d) h += '<div class="feedback ' + (d.how < 3 ? 'yes' : 'no') + '" role="status"><strong>' + (d.how === 1 ? ['Yes, that is right.', 'Yes, you worked it out.', 'Right first time.'][i % 3] : d.how === 2 ? 'Yes. You used the clue and fixed it.' : 'This one was tricky. Look at how it works.') + '</strong><p>' + esc(q.why) + '</p>' + (q.sol ? '<div class="sk-sol">' + q.sol + '</div>' : '') + (d.how === 3 && stop !== 'reading' ? '<p>You will meet one like it again in a few days.</p>' : '') +
          '<button type="button" id="next" class="go" data-act="starNext">' + (w.at >= S.EACH ? 'Light the star' : w.at % 4 ? 'Next' : 'Light the lantern') + '</button></div>';
        return top + (stop === 'letters' ? '' : btn('Read it to me', 'say', spoken + '|en-GB')) + '</div>' + bar + S.defs + (stop === 'reading' ? passage(S.passages()[q.id[1]], false) + '<p class="count">Scroll inside the box to look back.</p>' : '') + card('', '<p class="count">Puzzle ' + (i + 1) + ' of ' + S.EACH + ' · ' + S.stops[stop] + '</p>' + h, 'centre');
      },
      starLit: function () {
        var st = rec(), x = app.view().res; if (!x) return views.star();
        var f = x.fig, n = x.star + 1, own = x.star === f.at, more = S.stage(st, today()) !== 'rest' && st.lit < S.TOTAL;
        return card(x.whole ? f.name + ' is complete' : 'Star ' + n + ' of ' + f.name + ' is lit', '<div class="sk-night">' + S.picture(f, n, { fresh: x.star }) + '</div>' + (own ? '<p class="big">This star has its own name: ' + f.star + '.</p>' + naming(f) : '') + (x.whole ? '<p>' + f.fact + '</p><p>' + f.name + ' is now in your Sky book.</p>' : '') +
          '<p>' + (x.one ? 'You worked out ' + x.one + ' first time' + (x.two ? ' and fixed ' + x.two + ' with a clue' : '') + '. ' : x.two ? 'You fixed ' + x.two + ' with a clue. ' : 'You kept going to the end. ') + (x.left ? (x.left === 1 ? 'One tricky kind' : x.left + ' tricky kinds') + ' will come back soon, so you can try again.' : 'Nothing was left over.') + '</p>' +
          (x.comet ? '<div class="prompt"><p>' + (x.comet === 2 ? '<strong>You caught the shooting star.</strong> It is counted in your Sky book.' : 'The shooting star flew past this time. Another one comes after every fifth star.') + '</p></div>' : st.lit % 5 === 0 ? '<div class="prompt"><p><strong>Look, a shooting star.</strong> It brings one harder puzzle, if you want to try it. There is nothing to lose.</p>' + btn('Catch it', 'starComet', undefined, 'go') + '</div>' : '') +
          (more ? btn('Go to the next star', 'go', 'star', st.lit % 5 || x.comet ? 'go' : '') : '<p><strong>The next star will be ready tomorrow.</strong></p>') + '<div class="row">' + btn('Sky book', 'go', 'starBook') + btn('Word jar', 'go', 'starWords') + btn('Home', 'go', 'home') + '</div>', 'centre', 'h1');
      },
      starBook: function () {
        var st = rec(), done = S.whole(st), at = S.place(st), left = 48 - st.figs.length, tile = function (f, lit) { return '<button type="button" data-act="starFig" data-arg="' + f.id + '">' + S.picture(f, lit, { quiet: true }) + '<strong>' + f.name + '</strong><span>' + f.what + '. ' + (lit === f.stars.length ? 'Complete' : lit + ' of ' + f.stars.length + ' lit') + '</span></button>'; };
        return btn('← Star Keeper', 'go', 'star') + '<h1>Sky book</h1><p>' + many(st.lit, 'star') + ' lit out of ' + S.TOTAL + (st.comets ? ', and ' + many(st.comets, 'shooting star') + ' caught' : '') + '. ' + (left ? many(left, 'constellation is', 'constellations are') + ' still waiting in the dark.' : 'Every constellation has been found.') + '</p>' + (done.length || at ? '<div class="sk-picks">' + (at ? tile(at.fig, at.lit) : '') + done.slice().reverse().map(function (f) { return tile(f, f.stars.length); }).join('') + '</div>' : card('', '<p>Your first constellation will appear here.</p>'));
      },
      starFig: function () {
        var st = rec(), f = S.figOf(app.view().id), at = S.place(st), here = at && at.fig === f, lit = here ? at.lit : f.stars.length, whole = lit === f.stars.length;
        return btn('← Sky book', 'go', 'starBook') + card(f.name, '<p class="big">' + f.what + '</p><div class="sk-night">' + S.picture(f, lit) + '</div>' + (f.star && lit > f.at ? '<p><strong>A star with a name: ' + f.star + '.</strong></p>' + naming(f) : '') + (whole ? '<p>' + f.fact + '</p>' : '<p>Light all ' + f.stars.length + ' stars to find out its story.</p>') + '<p class="muted">Highest in the evening sky in ' + MONTHS[Math.round(f.best) % 12] + '.</p>' + btn('Words from ' + f.name, 'starJar', f.id), 'centre', 'h1');
      },
      starWords: function () {
        var st = rec(), v = app.view(), open = S.figOf(v.id) || (S.place(st) || {}).fig || S.whole(st).slice(-1)[0], from = 0, h = btn('← Star Keeper', 'go', 'star') + '<h1>Word jar</h1>', level = [0, 0, 0, 0]; st.words.split('').forEach(function (c) { level[+c]++; });
        if (!st.words.length) return h + card('', '<p>Each day has one new star word. The words you meet will be kept here.</p>');
        var old = dull(st); h += card('', '<p>' + many(st.words.length, 'word') + ' so far. A word earns up to three sparks as you remember it on later days. ' + many(level[3], 'word has', 'words have') + ' all three.</p>' + (old.length > 2 ? btn('Polish ' + Math.min(6, old.length) + ' words', 'starPolish', undefined, 'go') : ''));
        h += '<div class="row">' + st.figs.map(function (id) { var f = S.figOf(id); return app.toggle(f.name, f === open, 'starJar', id); }).join('') + '</div>'; st.figs.some(function (id) { if (S.figOf(id) === open) return true; from += S.figOf(id).stars.length; });
        var rows = ''; for (var i = from; i < Math.min(st.words.length, from + open.stars.length); i++) { var x = S.word(i), n = +st.words.charAt(i); rows += '<details><summary>' + x.w + ' <span class="sk-sparks" role="img" aria-label="' + many(n, 'spark') + ' out of 3">' + '✦✦✦'.slice(0, n) + '<span>' + '✧✧✧'.slice(n) + '</span></span></summary><p>' + esc(x.mean.charAt(0).toUpperCase() + x.mean.slice(1)) + '.</p><p>' + esc(x.line.replace('*', x.w)) + '</p><p class="muted">' + (x.near.length ? 'Nearly the same: ' + x.near.join(', ') + '. ' : '') + (x.opp.length ? 'Opposite: ' + x.opp.join(', ') + '.' : '') + '</p>' + btn('Hear it', 'say', x.w + '. ' + x.line.replace('*', x.w) + '|en-GB') + '</details>'; }
        return h + card('Words from ' + open.name, rows || '<p>Light its first star to find its first word.</p>');
      }
    };
    /* What a star's name means, with the Arabic where it comes from Arabic. */
    function naming(f) { return f.means ? '<p>It means "' + f.means + '".' + (f.arabic ? ' It comes from Arabic: <span lang="ar" dir="rtl" class="sk-ar">' + f.arabic + '</span>' : '') + '</p>' : ''; }
    /* Words met more than a week ago that still have fewer than three sparks, dimmest first. */
    function dull(st) { return st.words.split('').map(function (c, i) { return [+c, i]; }).filter(function (x) { return x[0] < 3 && x[1] < st.words.length - 7; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[1]; }); }

    /* What comes before a question: today's word, a passage to read, or a solved puzzle of a kind she has not met. */
    function before(st) {
      var w = st.now, ref = w.qs[w.at], eg;
      if (w.at === 0) { var x = S.word(st.lit); return { say: x.w + '. ' + x.mean, html: card('Today\'s star word', '<p class="word">' + x.w + '</p><p class="muted">' + x.pos + '</p><p class="big">' + esc(x.mean) + '</p>' + (x.near.length ? '<p><strong>Nearly the same:</strong> ' + x.near.join(', ') + '</p>' : '') + (x.opp.length ? '<p><strong>Opposite:</strong> ' + x.opp.join(', ') + '</p>' : '') + btn('I have got it', 'starReady', undefined, 'go'), 'centre', 'h1') }; }
      if (ref[0] === 'read') { if (w.at !== 12) return null; var p = S.passages()[ref[1]]; return { say: p.title + '. ' + p.text.filter(function (l) { return l !== '/'; }).join(' '), html: card('', '<p class="count">' + (ref[2] < 4 ? 'Read this first. Then there are four questions.' : 'You have met this before. Read it again, then try four new questions.') + '</p>' + passage(p, true) + btn('I have read it', 'starReady', undefined, 'go')) }; }
      eg = S.example(st); if (!eg) return null;
      return { html: card('A new kind of puzzle', '<p class="count">' + S.nameOf(eg.id[0]) + '. Watch this one first.</p>' + ask(eg, { picks: [], no: [], how: 1 }, 'h2') + '<div class="feedback yes"><p><strong>How to start:</strong> ' + esc(eg.hint) + '</p><p><strong>How it works:</strong> ' + esc(eg.why) + '</p>' + (eg.sol ? '<div class="sk-sol">' + eg.sol + '</div>' : '') + btn('My turn', 'starReady', undefined, 'go') + '</div>', 'centre', 'h1') };
    }

    /* ---------- the buttons ---------- */
    function light(st) { var x = S.finish(st, today()); app.go('starLit', { res: x }); app.reward('star', 10 + x.one + (x.whole ? 20 : 0)); }
    var actions = {
      starPick: function (id) { S.choose(rec(), id); app.save(); app.render(true); },
      starGo: function () { var st = rec(); S.begin(st, today()); if (!st.now) { app.render(true); return; } if (st.now.at >= S.EACH) { light(st); return; } app.save(); app.go('starPlay', { picks: [], t0: Date.now(), lamp: false }); },
      starReady: function () { var st = rec(), v = app.view(); if (!st.now) return; st.now.ready = st.now.at; fresh(v); app.save(); app.render(true); },
      starTap: function (a) {
        var st = rec(), v = app.view(), q = st.now && S.current(st), i = +a; if (!q || v.done || Date.now() - v.t0 < 250) return; var both = q.kind === 'two' || q.kind === 'each';
        if (both) {
          var at = v.picks.indexOf(i); if (at > -1) v.picks.splice(at, 1); else { if (q.kind === 'each') v.picks = v.picks.filter(function (x) { return (x < q.sizes[0]) !== (i < q.sizes[0]); }); v.picks.push(i); }
          if (v.picks.length < 2) { app.render(false); return; }
        } else v.picks = [i];
        var n = st.now.at, no = st.now.no.slice(), how = S.answer(st, v.picks, (Date.now() - v.t0) / 1000, today());
        if (how) { v.done = { q: q, i: n, picks: v.picks, no: no, how: how }; v.walk = true; } else { v.near = both && v.picks.some(function (x) { return q.a.indexOf(x) > -1; }); v.picks = []; v.walk = false; }
        v.t0 = Date.now(); app.save(); app.render(false); v.walk = false; focus(how ? 'next' : 'sk-clue');
      },
      starNext: function () { var st = rec(), v = app.view(); if (!st.now || !v.done) return; fresh(v); v.near = false; if (st.now.at >= S.EACH) { light(st); return; } v.lamp = st.now.at % 4 === 0; app.render(true); },
      starOn: function () { var st = rec(), v = app.view(); fresh(v); v.lamp = false; if (st.now) st.now.from = st.now.secs; app.render(true); },
      starFig: function (id) { app.go('starFig', { id: id }); },
      starJar: function (id) { if (app.view().name === 'starWords') { app.view().id = id; app.render(false); } else app.go('starWords', { id: id }); },
      /* One puzzle a level above her best at that kind. Getting it wrong costs nothing. */
      starComet: function () {
        var st = rec(), v = app.view(), res = v.res, tag = 'comet' + st.lit + st.begun, r = S.chance(S.seedOf(tag)), pool = ['nser', 'lser', 'clue', 'nrel', 's-next', 's-grid', 's-pair', 's-block', 's-odd', 'm-hidden', 'm-ages', 'm-square'].filter(function (id) { return st.type[id]; }), id = r.pick(pool.length ? pool : ['s-next']), t = S.types[id];
        var own = st.type[t.stop === 'numbers' ? 'a-' + t.area : id], L = Math.max(t.from, Math.min(t.to, (own ? own[0] : 1) + 1)), q = S.extra(id, L, tag); if (!q) return;
        app.quiz({ area: 'star', title: 'A shooting star', total: 1, back: ['starLit', { res: res }],
          end: function (right) { if (res) res.comet = right ? 2 : 1; app.go('starLit', { res: res }); app.reward('star', right ? 10 : 4); },
          make: function () { return { q: q.q.replace(/ {2,}/, ' '), art: S.defs + q.art, a: q.pics ? q.o[q.a].key : q.o[q.a], choices: q.o.map(function (o) { return q.pics ? o.key : o; }), pictures: q.pics ? q.o.map(function (o) { return o.svg; }) : null, why: q.why }; },
          mark: function (ok) { if (ok) st.comets = (st.comets || 0) + 1; } });
      },
      starPolish: function () {
        var st = rec(), pick = WF.shuffle(dull(st).slice(0, 6)), r = S.chance(Date.now());
        app.quiz({ area: 'star', title: 'Polish your words', total: pick.length, per: 1, back: ['starWords'], again: function () { if (dull(rec()).length) actions.starPolish(); else app.go('starWords'); },
          make: function (i) { var n = pick[i], stage = +st.words.charAt(n), kind = ['gap', 'mean', r.pick(['twin', 'anti'])][stage], x = S.askWord(kind, n, r); return { ref: n, stage: stage, q: x.q.replace(/ {2}/, ' '), a: x.a, choices: WF.shuffle([x.a].concat(x.w.slice(0, 3))), why: x.why }; },
          mark: function (ok, ms, c) { if (ok) st.words = st.words.slice(0, c.ref) + Math.min(3, c.stage + 1) + st.words.slice(c.ref + 1); } });
      }
    };
    WF.starGrown(app, rec, views, actions);
    return { views: views, actions: actions };
  };
})(typeof window !== 'undefined' ? window : globalThis);
