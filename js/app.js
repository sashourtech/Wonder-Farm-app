(function () {
  'use strict';
  var WF = window.WF, esc = WF.esc, p = WF.load();
  var view = { name: 'home' }, quiz = null, timer = null, runner = null;
  var world, things; /* the chosen world and its 19 things, set by dress() */
  var main = document.getElementById('main');

  /* ---------- content ---------- */
  var stories = [];
  WF.storyText.join('\n').split(/^= /m).forEach(function (block) {
    var lines = block.trim().split('\n'); if (lines.length < 3) return;
    var s = { id: 's' + (stories.length + 1), title: lines.shift(), paras: [], words: [], questions: [], prompt: '' };
    lines.forEach(function (l) {
      if (l.indexOf('W ') === 0) s.words.push(l.slice(2).split('|'));
      else if (l.indexOf('Q ') === 0) s.questions.push(l.slice(2).split('|'));
      else if (l.indexOf('? ') === 0) s.prompt = l.slice(2);
      else s.paras.push(l);
    });
    stories.push(s);
  });
  var wonders = WF.wonderText.trim().split('\n').map(function (l, i) { var a = l.split('|'); return { id: 'w' + (i + 1), q: a[0], options: a.slice(1, 4), what: a[4], real: a[5], tryIt: a[6], think: a[7] }; });
  var themes = [];
  WF.langText.trim().split('\n').forEach(function (l) {
    if (l[0] === '#') themes.push({ name: l.slice(2), words: [] });
    else { var a = l.split('|'); themes[themes.length - 1].words.push({ en: a[0], fr: a[1], ar: a[2], say: a[3] }); }
  });
  var tales = [];
  WF.taleText.join('\n').split(/^= /m).forEach(function (block) {
    var lines = block.trim().split('\n'); if (lines.length < 3) return;
    var s = { id: 't' + (tales.length + 1), title: lines.shift(), paras: [], words: [], questions: [], prompt: '', moral: '', from: '', level: 2 };
    lines.forEach(function (l) {
      if (l.indexOf('@ ') === 0) { var a = l.slice(2).split('|'); s.from = a[0]; s.level = +a[1]; }
      else if (l.indexOf('> ') === 0) s.moral = l.slice(2);
      else if (l.indexOf('W ') === 0) s.words.push(l.slice(2).split('|'));
      else if (l.indexOf('Q ') === 0) s.questions.push(l.slice(2).split('|'));
      else if (l.indexOf('? ') === 0) s.prompt = l.slice(2);
      else s.paras.push(l);
    });
    tales.push(s);
  });
  var FACTS = (WF.factText || '').trim().split('\n').map(function (l, i) { var a = l.split('|'); return { id: 'f' + i, topic: a[0], text: a[1], page: a[2] }; });

  /* Content packs (js/packs.js) are joined on after the built-in content, which keeps its places and ids. Run again after any change. */
  var extra, OWN_FACTS = FACTS.length, OWN_THEMES = themes.length;
  function addPacks() {
    extra = WF.packs.gather(WF.registered.concat(p.customPacks), p.yearBand);
    FACTS = FACTS.slice(0, OWN_FACTS).concat(extra.fact);
    themes.length = OWN_THEMES;
    themes.forEach(function (t) { t.words = t.words.filter(function (w) { return !w.pack; }); });
    extra.word.forEach(function (w) {
      var name = w.theme || w.pack, t = themes.filter(function (x) { return x.name.toLowerCase() === name.toLowerCase(); })[0];
      if (!t) themes.push(t = { name: name, words: [] });
      t.words.push(w);
    });
  }
  var byId = function (list, id) { return list.filter(function (x) { return x.id === id; })[0]; };
  var allWonders = function () { return wonders.concat(extra.wonder); };
  var allStories = function () { return stories.concat(tales, extra.story, extra.tale); };

  var feed = [];
  WF.content = { stories: stories, tales: tales, wonders: wonders, themes: themes };
  if (window.fetch && /^https?:/.test(location.protocol)) fetch('feed.json').then(function (r) { return r.json(); }).then(function (f) {
    feed = (f.items || []).filter(function (i) { return i && typeof i.t === 'string' && typeof i.u === 'string' && i.u.indexOf('https://theconversation.com/') === 0; });
    if (!quiz && view.name === 'wonder') render(false);
  }).catch(function () {});

  /* ---------- helpers ---------- */
  function save() {
    if (WF.save(p)) return true;
    toast(WF.saveProblem === 'full' ? 'There is no room left to save. A grown-up can export a backup, then delete a content pack.' : 'This browser will not save. Open the app in Chrome, not a private tab.');
    return false;
  }
  var toastTimer;
  function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.className = 'show'; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.className = ''; }, 3500); }
  /* "42 seeds", "1 seed", or the same number in the chosen world's own words */
  function coins(n) { return n + ' ' + (n === 1 ? world.currency.one : world.currency.many); }
  function reward(area, seeds) {
    var bonus = WF.reward(p, area, seeds); header();
    if (save()) toast('+' + coins(seeds) + (bonus ? ' and a ' + world.bonusLabel + ' bonus of ' + bonus : ''));
  }

  /* Words typed or pasted by people never go into HTML. txt() leaves a numbered gap, and render() fills it with textContent. */
  var gaps = [];
  function gap(s) { return ' data-gap="' + (gaps.push(String(s === undefined ? '' : s)) - 1) + '"'; }
  function txt(s) { return '<span' + gap(s) + '></span>'; }
  function fillGaps() {
    Array.prototype.forEach.call(main.querySelectorAll('[data-gap]'), function (e) {
      var s = gaps[+e.getAttribute('data-gap')]; e.removeAttribute('data-gap');
      if (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') e.value = s; else e.textContent = s;
    });
    gaps = [];
  }
  function btn(label, act, arg, cls) { return '<button type="button" class="' + (cls || '') + '" data-act="' + act + '"' + (arg !== undefined ? ' data-arg="' + esc(arg) + '"' : '') + '>' + label + '</button>'; }
  function toggle(label, on, act, arg) { return '<button type="button" class="' + (on ? 'go' : '') + '" aria-pressed="' + !!on + '" data-act="' + act + '"' + (arg !== undefined ? ' data-arg="' + esc(arg) + '"' : '') + '>' + label + '</button>'; }
  /* A card's title is an h2, or an h1 when it is the main heading of the screen. */
  function card(title, body, cls, tag) { tag = tag || 'h2'; return '<section class="card ' + (cls || '') + '">' + (title ? '<' + tag + '>' + title + '</' + tag + '>' : '') + body + '</section>'; }
  function go(name, more) { stopTimer(); quiz = null; view = Object.assign({ name: name }, more || {}); render(true); }
  /* Changed only when the number or the world changes, so a screen reader is not told the same thing again and again. */
  function header() {
    var el = document.getElementById('seeds'), now = coins(p.seeds);
    if (el.getAttribute('data-now') === now) return;
    el.setAttribute('data-now', now);
    el.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true">' + world.coin + '</svg><span>' + p.seeds + ' </span><span class="unit">' + esc(now.slice(now.indexOf(' ') + 1)) + '</span>';
  }
  /* Dresses the page in the chosen world. A copy of the colours is kept for index.html, which uses it before anything else loads. */
  function dress() {
    var root = document.documentElement, was = world ? Object.keys(world.palette) : [];
    world = WF.theme(p.theme); things = WF.itemsFor(world.id);
    was.concat('rim').forEach(function (k) { root.style.removeProperty('--' + k); });
    Object.keys(world.palette).forEach(function (k) { root.style.setProperty('--' + k, world.palette[k]); });
    root.setAttribute('data-theme', world.id);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', world.palette.bar);
    document.getElementById('brand').textContent = world.worldTitle;
    try { localStorage.setItem('wonderfarm:look', JSON.stringify({ id: world.id, title: world.worldTitle, palette: world.palette })); } catch (e) { /* saving is blocked */ }
    header();
  }
  /* Levels are kept apart for each year, so moving up starts gently. Year 3 keeps its old names. */
  function sid(id) { return p.yearBand > 3 ? id + '@' + p.yearBand : id; }
  function stopTimer() { clearTimeout(timer); clearTimeout(runner); if (window.speechSynthesis) window.speechSynthesis.cancel(); }
  function speak(text, lang) {
    if (!window.speechSynthesis) { toast('This browser cannot read aloud.'); return; }
    var voices = speechSynthesis.getVoices(), short = lang.slice(0, 2);
    var v = voices.filter(function (x) { return x.lang.replace('_', '-') === lang; })[0] || voices.filter(function (x) { return x.lang.slice(0, 2) === short; })[0];
    if (voices.length && !v) { toast('No ' + { en: 'English', fr: 'French', ar: 'Arabic' }[short] + ' voice on this device yet. A grown-up can add one.'); return; }
    var u = new SpeechSynthesisUtterance(text); u.lang = lang; if (v) u.voice = v; u.rate = 0.85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  /* ---------- quiz engine, shared by maths, puzzles and words ---------- */
  function startQuiz(o) { quiz = Object.assign({ i: 0, right: 0, typed: '', done: false, answered: null }, o); nextQuestion(); }
  function nextQuestion() {
    quiz.answered = null; quiz.typed = ''; quiz.ticks = [];
    if (quiz.i >= quiz.total && quiz.end) { quiz.end(quiz.right); return; } /* a game with its own last screen */
    if (quiz.i >= quiz.total) { quiz.done = true; var seeds = 4 + quiz.right * quiz.per; if (quiz.finish) quiz.finish(quiz.right); reward(quiz.area, seeds); render(true); return; }
    quiz.cur = quiz.make(quiz.i); quiz.started = Date.now(); render(true);
    if (quiz.limit) { clearTimeout(timer); timer = setTimeout(function () { answer(''); }, quiz.limit); }
    if (quiz.cur.say) speak(quiz.cur.say[0], quiz.cur.say[1]);
  }
  function answer(given) {
    if (!quiz || quiz.answered !== null || quiz.done) return;
    clearTimeout(timer);
    var ok = quiz.cur.spell ? plain(given) === plain(quiz.cur.a) : String(given) === String(quiz.cur.a);
    quiz.answered = String(given); quiz.ok = ok; if (ok) quiz.right++;
    if (quiz.mark) quiz.mark(ok, Date.now() - quiz.started, quiz.cur);
    save(); quiz.i++; render(false);
    if (quiz.limit) timer = setTimeout(nextQuestion, 900);
    else { var n = document.getElementById('next'); if (n) n.focus(); }
  }
  /* Spellings may be typed in capitals or with a curly apostrophe. */
  function plain(w) { return String(w).trim().toLowerCase().replace(/[\u2018\u2019]/g, "'"); }
  function quizHtml() {
    if (quiz.done) return card('Well done', '<p class="big">' + quiz.right + ' out of ' + quiz.total + '</p><p>' + (quiz.right === quiz.total ? 'Every one correct. The ' + world.place + ' is cheering.' : 'Every try helps your brain grow.') + '</p><div class="row">' + btn('Play again', 'again', undefined, 'go') + btn('Back', 'back') + btn('See my ' + world.place, 'go', 'home') + '</div>', 'centre', 'h1');
    var c = quiz.cur, a = quiz.answered;
    var h = '<p class="count">Question ' + Math.min(quiz.i + (a === null ? 1 : 0), quiz.total) + ' of ' + quiz.total + '</p>';
    if (quiz.limit && a === null) h += '<div class="bar"><span style="animation-duration:' + quiz.limit + 'ms"></span></div>';
    h += (quiz.tree ? WF.tree(quiz.right, quiz.total) : '') + '<div class="art">' + (c.art || '') + '</div><p class="q" tabindex="-1"' + (c.lang ? ' lang="' + c.lang + '" dir="auto"' : '') + gap(c.q) + '></p>';
    if (c.say) h += '<div class="row">' + btn('Hear it again', 'say', c.say.join('|')) + '</div>';
    if (c.pick) {
      h += '<div class="choices pics">' + c.choices.map(function (x) {
        var on = quiz.ticks.indexOf(x) > -1, cls = a === null ? (on ? 'on' : '') : c.pair.indexOf(x) > -1 ? 'right' : on ? 'wrong' : '';
        return '<button type="button" class="' + cls + '" data-act="tick" data-arg="' + esc(x) + '" aria-pressed="' + on + '"' + (a !== null ? ' disabled' : '') + '>' + (on ? '✓ ' : '') + txt(x) + '</button>';
      }).join('') + '</div>';
    } else if (c.choices) {
      h += '<div class="choices' + (c.pictures ? ' pics' : '') + '">' + c.choices.map(function (x, i) {
        var cls = a === null ? '' : String(x) === String(c.a) ? 'right' : String(x) === a ? 'wrong' : '';
        return '<button type="button" class="' + cls + '" data-act="answer" data-arg="' + esc(x) + '"' + (a !== null ? ' disabled' : '') + (c.pictures ? ' aria-label="Picture ' + (i + 1) + '"' : '') + ' dir="auto">' + (c.pictures ? c.pictures[i] : txt(x)) + '</button>';
      }).join('') + '</div>';
    } else if (c.spell) {
      h += a !== null ? '<p class="typed"' + gap(a || '–') + '></p>' : '<label for="spell" class="sr-only">Type the word</label><input id="spell" class="spell" maxlength="30" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><div class="row">' + btn('Check', 'spell', undefined, 'go') + '</div>';
    } else {
      var key = form(c).key;
      h += '<p class="typed" aria-live="polite">' + esc(typed(a !== null ? a || '–' : quiz.typed || '?')) + '</p>';
      if (a === null) h += '<div class="pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return btn(n, 'key', n); }).join('') + btn('Rub out', 'key', 'del') + btn(0, 'key', 0) + btn('Check', 'key', 'ok', 'go') + (key ? btn(key === '.' ? 'Point ( . )' : 'Minus ( − )', 'key', key, 'wide') : '') + '</div>';
    }
    if (a !== null) h += '<div class="feedback ' + (quiz.ok ? 'yes' : 'no') + '" role="status"><strong>' + (quiz.ok ? 'Yes, that is right.' : 'Not yet. The answer is ' + (c.pictures ? 'shown with a green border' : txt(c.shown || c.a)) + '.') + '</strong>' + (c.why && !quiz.limit ? '<p' + gap(c.why) + '></p>' : '') + (quiz.limit ? '' : '<button type="button" id="next" class="go" data-act="next">' + (quiz.i >= quiz.total ? 'Finish' : 'Next') + '</button>') + '</div>';
    return btn('← Stop', 'back') + card(txt(quiz.title), h, 'centre', 'h1');
  }
  /* The kind of typed answer (js/maths.js), and how it looks on screen: 12000 as 12,000 and -5 as −5. */
  function form(c) { return WF.formats[c.format || 'whole']; }
  function typed(s) { return s.replace('-', '−').replace(/^−?\d{5,}/, function (n) { return n[0] === '−' ? n : WF.comma(n); }); }

  /* ---------- times tables ---------- */
  var TABLES = [2, 5, 10, 3, 4, 8, 6, 7, 9, 11, 12];
  function factList(tables) { var out = []; tables.forEach(function (t) { for (var n = 1; n <= 12; n++) out.push(t + 'x' + n); }); return out; }
  function chooseFacts(tables, count) {
    /* weaker facts (lower box, more mistakes) come up more often */
    return factList(tables).map(function (k) { var f = p.facts[k]; return { k: k, w: Math.random() * (f ? 5 - f.box + Math.min(f.wrong, 3) : 4) }; }).sort(function (a, b) { return b.w - a.w; }).slice(0, count).map(function (x) { return x.k; });
  }
  function tableQuiz(tables, check) {
    var total = check ? 25 : 10, list = WF.shuffle(chooseFacts(tables, total));
    while (list.length < total) list.push(WF.pick(factList(tables)));
    startQuiz({ area: 'tables', title: check ? 'Egg Dash (timed)' : 'Collect the eggs', total: total, per: 1, limit: check ? 6000 : 0, back: ['tables'],
      again: function () { tableQuiz(tables, check); },
      finish: function (right) { if (check) p.checks = p.checks.concat({ date: WF.today(), score: right }).slice(-30); },
      make: function (i) {
        var f = list[i].split('x'), t = +f[0], n = +f[1], swap = Math.random() < 0.5, div = !check && Math.random() < 0.2;
        return { fact: list[i], q: div ? (t * n) + ' ÷ ' + t + ' = ?' : (swap ? t + ' × ' + n : n + ' × ' + t) + ' = ?', a: String(div ? n : t * n), why: n + ' groups of ' + t + ' make ' + t * n + '.' };
      },
      mark: function (ok, ms, c) {
        var f = p.facts[c.fact] = p.facts[c.fact] || { box: 0, right: 0, wrong: 0, ms: 0 };
        if (ok) { f.right++; f.box = Math.min(4, f.box + (ms < 6000 ? 1 : 0)); } else { f.wrong++; f.box = Math.max(0, f.box - 1); }
        f.ms = Math.round(ms);
      } });
  }

  /* ---------- views ---------- */
  var AREAS = [
    ['star', 'Star Keeper', 'Light a real star each day', 'star', '#2b3a67'], ['stories', 'Story Barn', 'A new chapter every day', 'story', '#b23a5a'], ['maths', 'Number Field', 'Maths games', 'maths', '#2f6b3a'],
    ['tables', 'Egg Collector', 'Times tables', 'tables', '#a86410'], ['wonder', 'Wonder Lab', 'What if...?', 'wonder', '#3a6f9a'],
    ['orchard', 'Word Orchard', 'Word games', 'words', '#8a2f2f'], ['facts', 'Did you know?', 'Amazing facts', 'facts', '#7a4a0f'],
    ['puzzles', 'Think Lab', 'Logic and critical thinking', 'puzzles', '#6d4f9a'], ['code', 'Tractor Code', 'Learn to program', 'code', '#9a3f2a'], ['bridge', 'World Bridge', 'French and Arabic', 'bridge', '#0f6e6a'],
    ['eco', 'Eco Council', 'Ideas to change things', 'eco', '#4f6b1f'], ['explore', 'Explore', 'Trusted libraries', 'explore', '#44546a']
  ];
  function surprise() {
    var list = ['wonder', 'orchard', 'bridge', 'code', 'tables', 'facts', 'eco'];
    return list[Math.floor(Date.now() / 86400000) % list.length];
  }
  function worldCards() {
    var show = ['clover', 'sunflowers', 'apple', 'pond', 'duck', 'sheep', 'turbine', 'barn', 'olive', 'rainbow'];
    return '<div class="worlds">' + WF.themes.map(function (t) {
      var on = p.theme === t.id; t = WF.theme(t.id);
      return '<button type="button" class="world" data-act="world" data-arg="' + t.id + '" aria-pressed="' + on + '">' + WF.scene(show, t.id, true) + '<strong>' + t.worldTitle + '</strong><small>' + t.tagline + '</small>' + (on ? '<span class="now">✓ You are here</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  /* A wonder from a pack or from Make Your Own. Some have three predictions, and short ones just ask the reader to think first. */
  function ownWonder(w, g) {
    var opts = view.opts || (view.opts = WF.shuffle(w.options)), h = '<h1 class="big"' + gap(w.q) + '></h1>';
    if (opts.length) h += '<p><strong>First, make your prediction.</strong></p><div class="choices">' + opts.map(function (o) { return '<button type="button" class="' + (g && o === w.options[0] ? 'right' : g === o ? 'wrong' : '') + '" data-act="guess" data-arg="' + esc(o) + '"' + (g ? ' disabled' : '') + '>' + txt(o) + '</button>'; }).join('') + '</div>';
    else if (!g) h += '<p>Think about it first. What do you predict, and why?</p>' + btn('Show the answer', 'guess', 'thought', 'go');
    if (g) h += '<div role="status"><h2>What would happen</h2><p' + gap(w.what) + '></p>' + (w.real ? '<h2>In real life</h2><p' + gap(w.real) + '></p>' : '') + (w.tryIt ? '<h2>Try it with a grown-up</h2><p' + gap(w.tryIt) + '></p>' : '') + '<p class="prompt"><strong>Wonder more:</strong> ' + txt(w.think) + '</p>' + btn('Read it to me', 'say', w.what + ' ' + w.real + '|en-GB') + '</div>';
    return btn('← Wonder Lab', 'go', 'wonder') + card('', h);
  }
  function libraryCard() {
    if (!p.library) return card('Ask the experts', '<p class="muted">A grown-up can switch on hundreds more questions answered by university experts, in Grown-ups.</p>');
    if (!feed.length) return card('Ask the experts', '<p class="muted">The question list needs the internet the first time.</p>');
    return card('Ask the experts', '<p>' + feed.length + ' questions from Curious Kids, with new ones added during the year. They open on another website, so read them with a grown-up.</p><label for="find">Search, for example: space, shark, sleep</label><input id="find" maxlength="30" autocomplete="off"><div class="list" id="found">' + found('') + '</div>');
  }
  function found(word) {
    var w = word.toLowerCase(), hits = feed.filter(function (i) { return i.t.toLowerCase().indexOf(w) > -1; });
    return hits.slice(0, 12).map(function (i) { return '<a class="link" href="' + esc(i.u) + '" target="_blank" rel="noopener noreferrer">' + esc(i.t) + '</a>'; }).join('') || '<p>Nothing found. Try another word.</p>';
  }
  /* Words for a quiz as { en, word }: one group, "mine", or every group for "all" and "due". The same English word is used once. */
  function wordPool(i, lang) {
    var mine = p.myWords.filter(function (w) { return w.lang === lang; }).map(function (w) { return { en: w.en, word: w.other }; }), seen = {};
    var from = function (t) { return t.words.map(function (w) { return { en: w.en, word: lang === 'ar' ? w.ar : w.fr }; }); };
    var pool = i === 'mine' ? mine : i === 'all' || i === 'due' ? [].concat.apply([], themes.map(from)).concat(mine) : from(themes[+i]);
    return pool.filter(function (w) { var k = '_' + w.en.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; });
  }
  var BLOCKS = { F: '↑ Forward', L: '↺ Turn left', R: '↻ Turn right' };
  function board(lv, at) {
    var n = WF.code.SIZE, s = '<svg class="board" viewBox="0 0 ' + n * 40 + ' ' + n * 40 + '" role="img" aria-label="Field. The tractor is in column ' + (at[0] + 1) + ', row ' + (at[1] + 1) + '. The barn is in column ' + (lv.goal[0] + 1) + ', row ' + (lv.goal[1] + 1) + '.">';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      s += '<rect x="' + x * 40 + '" y="' + y * 40 + '" width="40" height="40" fill="' + ((x + y) % 2 ? '#c9a36a' : '#d4b27c') + '"/>';
      if (lv.rocks.indexOf(x + ',' + y) > -1) s += '<path d="M' + (x * 40 + 5) + ' ' + (y * 40 + 33) + 'q3-20 15-24q14 2 16 24z" fill="#6f7a5a"/>';
    }
    s += '<g transform="translate(' + lv.goal[0] * 40 + ' ' + lv.goal[1] * 40 + ')"><path d="M5 18L20 5l15 13v18H5z" fill="#b8433a"/><path d="M15 36V23h10v13z" fill="#fbf6ea"/></g>';
    s += '<g id="tractor" transform="translate(' + (at[0] * 40 + 20) + ' ' + (at[1] * 40 + 20) + ') rotate(' + at[2] * 90 + ')"><rect x="-15" y="0" width="6" height="15" rx="2" fill="#222"/><rect x="9" y="0" width="6" height="15" rx="2" fill="#222"/><rect x="-9" y="-8" width="18" height="22" rx="4" fill="#2f6b3a"/><path d="M0 -18L10 -7H-10Z" fill="#f2b632" stroke="#3b2a1a"/></g>';
    return s + '</svg>';
  }
  function shown(list, path) {
    return list.map(function (c, i) {
      var at = path + i;
      if (typeof c === 'string') return '<button type="button" class="blk" data-act="swap" data-arg="' + at + '" aria-label="' + BLOCKS[c].slice(2) + '. Tap to change">' + BLOCKS[c] + '</button>';
      if (c.op === 'if') return '<div class="loop"><b>If rock ahead</b>' + shown(c.body, at + '.b.') + '<b>Otherwise</b>' + shown(c.other, at + '.o.') + '</div>';
      return '<div class="loop"><b>' + (c.op === 'rep' ? 'Repeat ' + c.n + ' times' : 'Repeat until home') + '</b>' + shown(c.body, at + '.b.') + '</div>';
    }).join('');
  }
  var ABOUT = { steps: ['Put the steps in order', 'Build a program that drives the tractor to the barn.'], loop: ['Use a repeat', 'Find the pattern. You only have a few blocks, so use a repeat.'],
    debug: ['Fix the bug', 'One block is wrong. Tap a block to change it, then run again.'], smart: ['Make the tractor decide', 'Use "Repeat until home" and "If rock ahead" so the tractor chooses for itself.'] };

  /* Sets of levels added with WF.code.register() in js/code.js. */
  function codePacks() { return WF.code.packs.filter(function (k) { return k.year <= p.yearBand; }); }
  function packSolved(k) { return (p.puzzles['code-' + k.id] || {}).right || 0; }

  var OPS = [['add', 'Column adding'], ['sub', 'Column taking away'], ['times', 'Short multiplying']];
  var streak = {};
  function newSum(op, own) {
    var s = p.skills[sid('col_' + op)] || { level: 1 }, m = own || WF.column.make(op, s.level, p.yearBand);
    view.plan = WF.column.plan(m.op, m.a, m.b); view.step = 0; view.slips = 0; view.msg = ''; view.own = !!own;
  }
  function paper(pl, step) {
    var w = pl.width, done = pl.steps.slice(0, step), cur = pl.steps[step], now = null, res = [], carry = [], i;
    done.forEach(function (s) { if (s.after) now = s.after; if (s.kind === 'write') res[s.col] = s.answer; if (s.kind === 'carry' && s.answer) carry[s.col + 1] = s.answer; });
    var row = function (label, cell) {
      var h = '<tr>' + (label ? '<th scope="row">' + label + '</th>' : '<td></td>');
      for (var c = w - 1; c >= 0; c--) h += '<td' + (cur && cur.col === c ? ' class="on"' : '') + '>' + cell(c) + '</td>';
      return h + '</tr>';
    };
    var head = '<tr><td></td>';
    for (i = w - 1; i >= 0; i--) head += '<th scope="col">' + WF.column.heads[i] + '</th>';
    var h = '<table class="paper' + (w > 4 ? ' wide' : '') + '"><caption class="sr">' + pl.a + ' ' + pl.sign + ' ' + pl.b + ' set out in columns</caption>' + head + '</tr>';
    if (pl.op === 'sub') h += row('', function (c) { return now && c < pl.top.length && now[c] !== pl.top[c] ? '<small>' + now[c] + '</small>' : ''; });
    h += row('', function (c) { var d = c < pl.top.length ? pl.top[c] : ''; return now && d !== '' && now[c] !== d ? '<s>' + d + '</s>' : d; });
    h += row(pl.sign, function (c) { return c < pl.bottom.length ? pl.bottom[c] : ''; });
    h += row('=', function (c) { return res[c] !== undefined ? res[c] : (cur && cur.col === c && cur.kind === 'write' ? '?' : ''); }).replace('<tr>', '<tr class="res">');
    if (pl.op !== 'sub') h += row('', function (c) { return carry[c] ? '<small>' + carry[c] + '</small>' : ''; });
    return h + '</table>';
  }

  function practise(set, id, area, total, back, tree) {
    var ways = set === WF.ways, k = byId(set, id), key = ways ? sid(id) : id, s = p.skills[key] = p.skills[key] || { level: 1, right: 0, total: 0 }, seen = {}, asked = {};
    /* Word games ask for the words that most need practice, without repeating one in the same game. */
    var ask = function (ids) { var left = ids.filter(function (i) { return !asked[i]; }); return WF.srs.order(p.wordMastery, left.length ? left : ids)[0]; };
    startQuiz({ area: area, title: k.name, total: total, per: 2, back: back, tree: tree, again: function () { practise(set, id, area, total, back, tree); },
      make: function () { var c, n = 0, key; do { c = k.make(s.level, ways ? p.yearBand : ask); key = c.q + c.art + (c.choices || []).slice().sort(); } while (seen[key] && ++n < 30); seen[key] = 1; if (c.key) asked[c.key] = 1; return c; },
      mark: function (ok, ms, c) { s.total++; if (ok) s.right++; if (c.key) WF.srs.mark(p.wordMastery, c.key, ok, ms, 15000); },
      finish: function (right) { if (right >= total - 1 && s.level < 3) { s.level++; toast('Level up'); } else if (right <= total / 3 && s.level > 1) s.level--; } });
  }
  function factsIn(id) { return FACTS.map(function (f, i) { return i; }).filter(function (i) { return !id || FACTS[i].topic === id; }); }
  function openFact(n) {
    go('fact', { n: n });
    if (!p.wonder[FACTS[n].id]) { p.wonder[FACTS[n].id] = WF.today(); reward('facts', 2); }
  }

  var views = {
    orchard: function () {
      var apples = WF.wordGames.reduce(function (n, g) { return n + (p.skills[g.id] ? p.skills[g.id].right : 0); }, 0);
      return '<h1>Word Orchard</h1>' + card('', WF.tree(Math.min(10, apples % 10), 10) + '<p><strong>' + apples + ' apples picked.</strong> ' + Math.floor(apples / 10) + (Math.floor(apples / 10) === 1 ? ' basket' : ' baskets') + ' filled.</p>', 'centre') +
        '<nav class="areas" aria-label="Word games">' + WF.wordGames.map(function (g, i) { var s = p.skills[g.id]; return '<button type="button" data-act="word" data-arg="' + g.id + '" style="--c:' + ['#2f6b3a', '#a13a54', '#3b4a8c', '#9a4f1f', '#1d6675', '#5a4a78', '#6b5a1e'][i] + '">' + WF.art(g.icon, 40) + '<strong>' + g.name + '</strong><span>' + g.note + (s ? ' · level ' + s.level : '') + '</span></button>'; }).join('') +
        (extra.spelling.length ? '<button type="button" data-act="spelling" style="--c:#7a3f6a">' + WF.art('stories', 40) + '<strong>Our spellings</strong><span>' + extra.spelling.length + (extra.spelling.length === 1 ? ' word' : ' words') + ' from your packs</span></button>' : '') + '</nav>';
    },
    facts: function () {
      var today = Math.floor(Date.now() / 86400000) % OWN_FACTS;
      return '<h1>Did you know?</h1>' + card('Today\'s amazing fact', '<p class="big">' + FACTS[today].text + '</p>' + btn('Tell me more', 'fact', today, 'go')) +
        '<nav class="areas" aria-label="Fact topics">' + WF.factTopics.map(function (t) { var all = factsIn(t[0]), n = all.filter(function (i) { return p.wonder[FACTS[i].id]; }).length; return '<button type="button" data-act="factTopic" data-arg="' + t[0] + '" style="--c:' + t[2] + '">' + WF.art(t[3], 40) + '<strong>' + t[1] + '</strong><span>' + n + ' of ' + all.length + ' found</span></button>'; }).join('') + '</nav>';
    },
    fact: function () {
      var f = FACTS[view.n], t = WF.factTopics.filter(function (x) { return x[0] === f.topic; })[0], name = f.page.replace(/_/g, ' ');
      var link = function (label, url) { return '<a class="link" href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>'; };
      return btn('← Did you know?', 'go', 'facts') + '<h1 class="sr-only">Did you know?</h1>' + card('', '<div class="hero" style="background:' + t[2] + '">' + WF.art(t[3], 96) + '</div><p class="big"' + gap(f.text) + '></p><div class="row">' + btn('Read it to me', 'say', f.text + '|en-GB') + btn('Another one', 'factTopic', t[0], 'go') + '</div>') +
        (!f.page ? '' : card('Explore more about ' + txt(name), '<p class="muted">These open other websites. Read them with a grown-up.</p><div class="list">' + link('Simple English Wikipedia', 'https://simple.wikipedia.org/wiki/' + encodeURIComponent(f.page)) + link('Britannica Kids search', 'https://kids.britannica.com/kids/search/article?query=' + encodeURIComponent(name)) + '</div>'));
    },
    home: function () {
      var done = p.days[WF.today()] || [], sur = surprise(), surName = AREAS.filter(function (a) { return a[0] === sur; })[0][1];
      var step = function (area, label) { var d = done.indexOf(area) > -1; return btn('<span class="tick">' + (d ? '✓' : '') + '</span>' + label, 'go', area, d ? 'done' : ''); };
      var next = things.filter(function (i) { return p.owned.indexOf(i.id) === -1; }).sort(function (a, b) { return a.cost - b.cost; })[0];
      /* Only a brand-new save is asked to choose a world. Playing on without choosing also ends the question. */
      var newHere = !p.theme && p.seeds === 0 && !p.owned.length;
      var own = function (x) { return x ? '<span lang="' + x.lang + '" dir="' + x.dir + '">' + x.text + '</span>' : ''; };
      var hello = world.id === 'farm' ? '' : '<p class="badge">' + (world.hello ? own(world.hello) + ' ' : '') + world.greeting + (world.label ? '<br>' + own(world.label) + ' <small>' + world.label.means + '</small>' : '') + '</p>';
      var tile = function (a) { return '<button type="button" data-act="go" data-arg="' + a[0] + '" style="--c:' + a[4] + '">' + WF.art(a[0], 40) + '<strong>' + a[1] + '</strong><span>' + (a[0] === 'maths' ? 'Year ' + p.yearBand + ' maths games' : a[2]) + '</span></button>'; };
      return '<h1>Hello' + (p.name ? ', ' + txt(p.name) : '') + '</h1>' +
        (newHere ? card('Welcome. Choose your world', '<p>Every world has the same games inside. You can change it whenever you like, and you always keep what you earn.</p>' + btn('Start with Wonder Farm', 'world', 'farm', 'go') + worldCards()) :
          p.name ? '' : card('What shall the ' + world.place + ' call you?', '<label for="nick">A nickname (stays on this device)</label><input id="nick" maxlength="20" autocomplete="off">' + btn('Save', 'name', undefined, 'go'))) +
        hello + '<div class="farm">' + WF.scene(p.owned, world.id) + '</div><div class="row">' + btn(world.shop + (next && p.seeds >= next.cost ? ' (something new)' : ''), 'go', 'shop', 'go') + (newHere ? '' : btn('Change world', 'go', 'worlds')) + '</div>' +
        card('Today\'s trail', '<div class="trail">' + step('star', 'Light today\'s star') + step('stories', 'Read a chapter') + step('maths', 'Play in Number Field') + step('puzzles', 'One puzzle in Think Lab') + step(sur, 'Surprise: ' + surName) + '</div><p class="muted">Any three different areas win a ' + world.bonusLabel + ' bonus.</p>') +
        '<nav class="areas" aria-label="' + world.place.charAt(0).toUpperCase() + world.place.slice(1) + ' areas">' + AREAS.concat(p.maker ? [['make', 'Make Your Own', 'Cards, quizzes and words', 'make', '#8a3d6b']] : []).map(tile).join('') + '</nav>';
    },
    worlds: function () {
      return btn(view.from === 'grown' ? '← Grown-ups' : '← My ' + world.place, 'go', view.from || 'home') + '<h1>Choose your world</h1><p>The games are the same in every world. Everything you have earned comes with you.</p>' + worldCards() +
        card('Movement', '<p>Some worlds have lights that twinkle and things that sway.</p>' + toggle('Calm mode (less movement): ' + (p.calm ? 'on' : 'off'), p.calm, 'calm'));
    },
    shop: function () {
      return '<h1>' + world.shop + '</h1><div class="farm">' + WF.scene(p.owned, world.id) + '</div><p>You have <strong>' + coins(p.seeds) + '</strong>. Choose what to add.</p><div class="grid">' + things.map(function (i) {
        var own = p.owned.indexOf(i.id) > -1;
        return card(i.name, own ? '<p>' + world.where.charAt(0).toUpperCase() + world.where.slice(1) + '</p>' : '<p>' + coins(i.cost) + '</p>' + (p.seeds >= i.cost ? btn('Get it', 'buy', i.id, 'go') : '<p class="muted">' + (i.cost - p.seeds) + ' more to go</p>'));
      }).join('') + '</div>';
    },
    stories: function () {
      var next = stories.filter(function (s) { return !p.stories[s.id]; })[0];
      var open = stories.filter(function (s) { return p.stories[s.id]; }).concat(next || []);
      var shelfTales = tales.concat(extra.tale), read = function (s) { return btn((p.stories[s.id] ? '✓ ' : '') + txt(s.title), 'story', s.id); };
      var nextTale = shelfTales.slice().sort(function (a, b) { return a.level - b.level; }).filter(function (s) { return !p.stories[s.id]; })[0];
      var LEVELS = { 2: 'warming up', 3: 'growing', 4: 'stretching', 5: 'climbing', 6: 'soaring' };
      var shelf = [2, 3, 4, 5, 6].map(function (lv) { var on = shelfTales.filter(function (s) { return s.level === lv; }); return on.length ? '<h3>Level ' + lv + ': ' + LEVELS[lv] + '</h3><div class="list">' + on.map(read).join('') + '</div>' : ''; }).join('');
      return '<h1>Story Barn</h1>' + card('Tales from around the world', (nextTale ? '<p class="big"' + gap(nextTale.title) + '></p><p class="muted"' + gap(nextTale.from) + '></p>' + btn('Read the next tale', 'story', nextTale.id, 'go') : '<p>You have read every tale here. Try the big libraries in Explore.</p>') + shelf) + (next ? card('Next chapter', '<p class="big">' + next.title + '</p>' + (p.stories && Object.keys(p.stories).some(function (k) { return p.stories[k] === WF.today(); }) ? '<p class="muted">You have read today\'s chapter. You may read on if you wish.</p>' : '') + btn('Read', 'story', next.id, 'go')) : card('The end, for now', '<p>You have read every chapter. Ask a grown-up about new ones.</p>')) +
        card('Juniper Hollow', '<div class="list">' + open.map(function (s) { return btn((p.stories[s.id] ? '✓ ' : '') + s.id.slice(1) + '. ' + s.title, 'story', s.id); }).join('') + '</div><p class="muted">' + stories.filter(function (s) { return p.stories[s.id]; }).length + ' of ' + stories.length + ' read</p>') +
        (extra.story.length ? card('More stories', '<p class="muted">From your content packs.</p><div class="list">' + extra.story.map(read).join('') + '</div>') : '') +
        card('My own bookshelf', '<label for="bt">Book I am reading</label><input id="bt" maxlength="80"><label for="bn">My favourite part so far</label><textarea id="bn" maxlength="300"></textarea>' + btn('Add to shelf', 'book') +
          '<ul>' + p.books.slice().reverse().map(function (b) { return '<li><strong>' + txt(b.title) + '</strong> ' + txt(b.note) + '</li>'; }).join('') + '</ul>');
    },
    story: function () {
      var s = byId(allStories(), view.id);
      var qs = view.qs || (view.qs = s.questions.map(function (q) { return WF.shuffle(q.slice(1, 4)); }));
      view.got = view.got || {};
      var all = Object.keys(view.got).length === s.questions.length;
      return btn('← Story Barn', 'go', 'stories') + '<article class="card story"><h1' + gap(s.title) + '></h1>' + (s.from ? '<p class="muted">' + txt(s.from) + ' · Level ' + s.level + '</p>' : '') + '<div class="row">' + btn('Read it to me', 'read', s.id) + btn('Stop', 'stop') + '</div>' + s.paras.map(function (t) { return '<p' + gap(t) + '></p>'; }).join('') + (s.moral ? '<p class="prompt"><strong>What the story shows:</strong> ' + txt(s.moral) + '</p>' : '') + '</article>' +
        card('Word treasures', '<p class="muted">Tap a word to find out what it means.</p>' + s.words.map(function (w) { return '<details><summary' + gap(w[0]) + '></summary><p' + gap(w[1]) + '></p></details>'; }).join('')) +
        card('Think about it', s.questions.map(function (q, i) {
          var got = view.got[i];
          return '<p class="q2"' + gap(q[0]) + '></p><div class="choices">' + qs[i].map(function (o) { return '<button type="button" class="' + (got && o === q[1] ? 'right' : got === o ? 'wrong' : '') + '" data-act="sq" data-arg="' + i + '|' + esc(o) + '"' + (got ? ' disabled' : '') + '>' + txt(o) + '</button>'; }).join('') + '</div>' + (got ? '<p role="status">' + (got === q[1] ? 'Yes. ' : 'Look again: ') + txt(q[4]) + '</p>' : '');
        }).join('') + '<p class="prompt"><strong>Imagine:</strong> ' + txt(s.prompt) + '</p>' + (p.stories[s.id] ? '<p>✓ Chapter finished</p>' : all ? btn('I have finished this chapter', 'finishStory', s.id, 'go') : '<p class="muted">Answer ' + (s.questions.length === 1 ? 'the question' : s.questions.length === 2 ? 'both questions' : 'every question') + ' to finish.</p>'));
    },
    maths: function () {
      return '<h1>Number Field</h1>' + card('Written methods', '<p>Set the sum out in columns, just like at school.</p><div class="row">' + OPS.map(function (o) { return btn(o[1], 'column', o[0], 'go'); }).join('') + '</div>') + card('Other ways', '<p>Good mathematicians pick the best way for each sum.</p><div class="row">' + WF.ways.map(function (k) { return btn(k.name, 'way', k.id); }).join('') + '</div>') + '<p>Or pick a patch. The questions grow with you.</p><div class="grid">' + WF.skills.filter(function (k) { return !k.from || k.from <= p.yearBand; }).map(function (k) {
        var s = p.skills[sid(k.id)];
        return card(k.name, '<p class="muted">' + (s ? 'Level ' + s.level + ' · ' + s.right + ' right' : 'New patch') + '</p>' + btn('Play', 'skill', k.id, 'go'));
      }).join('') + '</div>';
    },
    column: function () {
      if (!view.plan) newSum(view.op);
      var pl = view.plan, cur = pl.steps[view.step], s = p.skills[sid('col_' + view.op)] || { level: 1 }, most = WF.column.most(p.yearBand), n = WF.comma;
      var name = OPS.filter(function (o) { return o[0] === view.op; })[0][1];
      var h = paper(pl, view.step) + '<p class="msg" role="status">' + view.msg + '</p>';
      if (!cur) h += '<p class="big">' + n(pl.a) + ' ' + pl.sign + ' ' + n(pl.b) + ' = ' + n(pl.result) + '</p><p>' + (pl.op === 'sub' ? 'Check it by adding back: ' + n(pl.result) + ' + ' + n(pl.b) + ' = ' + n(pl.a) + '.' : 'Does it look about right? Round the numbers and estimate.') + '</p>' + btn('Next sum', 'nextSum', undefined, 'go');
      else {
        h += '<p class="q2">' + cur.q.charAt(0).toUpperCase() + cur.q.slice(1) + '</p>';
        if (cur.kind === 'ask') h += '<div class="row">' + btn('Yes, I can', 'colKey', 0) + btn('No, exchange', 'colKey', 1) + '</div>';
        else h += '<div class="pad nums">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return btn(String(n), 'colKey', n); }).join('') + '</div>';
      }
      return btn('← Number Field', 'go', 'maths') + '<h1>' + name + '</h1>' + card(view.own ? 'My own sum' : 'Level ' + s.level, h) +
        card('Try a sum from school', '<p class="muted">' + (view.op === 'times' ? 'A number from 10 to ' + n(most) + ', times a number from 2 to 9.' : 'Numbers up to ' + n(most) + '.' + (view.op === 'sub' ? ' The first must be bigger.' : '')) + '</p><div class="own"><input id="ownA" inputmode="numeric" maxlength="' + String(most).length + '" aria-label="First number"><span>' + pl.sign + '</span><input id="ownB" inputmode="numeric" maxlength="' + String(most).length + '" aria-label="Second number">' + btn('Set it out', 'ownSum') + '</div>');
    },
    skill: function () {
      var k = byId(WF.skills, view.id), lv = (p.skills[sid(k.id)] || {}).level || 1;
      return btn('← Number Field', 'go', 'maths') + card(k.name, '<p class="tip">' + k.tipFor(p.yearBand) + '</p><p>You are on level ' + lv + ' of 3. There is no clock.</p>' + btn('Start', 'play', k.id, 'go'), 'centre', 'h1');
    },
    tables: function () {
      var sel = view.sel || (view.sel = [2, 5, 10]);
      var cells = '';
      TABLES.slice().sort(function (a, b) { return a - b; }).forEach(function (t) {
        cells += '<tr><th scope="row">' + t + '</th>';
        for (var n = 1; n <= 12; n++) { var f = p.facts[t + 'x' + n], c = !f ? '' : f.box >= 3 ? 'g' : f.box >= 1 ? 'a' : 'r'; cells += '<td class="' + c + '" title="' + t + ' × ' + n + '">' + (c === 'g' ? '★' : c === 'a' ? '•' : c === 'r' ? '○' : '') + '</td>'; }
        cells += '</tr>';
      });
      return '<h1>Egg Collector</h1>' + card('Which tables?', '<div class="row">' + TABLES.map(function (t) { var on = sel.indexOf(t) > -1; return '<button type="button" class="' + (on ? 'go' : '') + '" aria-pressed="' + on + '" data-act="table" data-arg="' + t + '">' + t + '</button>'; }).join('') + '</div><div class="row">' + btn('Collect eggs (no clock)', 'tablePlay', 0, 'go') + btn('Egg Dash: 25 questions, 6 seconds each', 'tablePlay', 1) + '</div><p class="muted">' + (p.yearBand === 3 ? 'Year 3 focus: 3, 4 and 8.' : p.yearBand === 4 ? 'Year 4 focus: 6, 7, 9, 11 and 12.' : 'By now every table can be quick and sure.') + ' Try Egg Dash when you feel ready.</p>') +
        card('My egg chart', '<div class="scroll"><table class="heat"><caption class="muted">★ quick and sure, • growing, ○ keep practising</caption><tr><td></td>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return '<th scope="col">' + n + '</th>'; }).join('') + '</tr>' + cells + '</table></div>');
    },
    wonder: function () {
      var today = wonders[Math.floor(Date.now() / 86400000) % wonders.length];
      var group = WF.topics.filter(function (t) { return t[0] === view.topic; })[0];
      var seen = function (t) { return t[3].filter(function (n) { return p.wonder['w' + n]; }).length; };
      if (group) return btn('← All topics', 'go', 'wonder') + '<h1>' + group[1] + '</h1>' + card('', '<p>' + seen(group) + ' of ' + group[3].length + ' explored</p>' + btn('Surprise me', 'wonderSurprise', group[0], 'go') + '<div class="list">' + group[3].map(function (n) { var w = wonders[n - 1]; return btn((p.wonder[w.id] ? '✓ ' : '') + w.q, 'wonderOpen', w.id); }).join('') + '</div>');
      return '<h1>Wonder Lab</h1>' + card('Today\'s wonder', '<p class="big">' + today.q + '</p>' + '<div class="row">' + btn('Explore', 'wonderOpen', today.id, 'go') + btn('Surprise me', 'wonderSurprise', '') + '</div>') +
        '<h2>Pick a topic</h2><nav class="areas" aria-label="What if topics">' + WF.topics.map(function (t) { var n = seen(t); return '<button type="button" data-act="topic" data-arg="' + t[0] + '" style="--c:' + t[2] + '">' + WF.art(t[0], 40) + '<strong>' + t[1] + '</strong><span>' + (n === t[3].length ? '★ All ' + n + ' explored' : n + ' of ' + t[3].length + ' explored') + '</span></button>'; }).join('') + '</nav>' +
        (extra.wonder.length ? card('Our own wonders', '<p class="muted">From your content packs and Make Your Own.</p><div class="list">' + extra.wonder.map(function (w) { return btn((p.wonder[w.id] ? '✓ ' : '') + txt(w.q), 'wonderOpen', w.id); }).join('') + '</div>') : '') + libraryCard();
    },
    wonderOne: function () {
      var w = byId(allWonders(), view.id), g = view.guess;
      if (w.pack) return ownWonder(w, g);
      var opts = view.opts || (view.opts = WF.shuffle(w.options));
      var h = '<h1 class="big">' + w.q + '</h1><p><strong>First, make your prediction.</strong></p><div class="choices">' + opts.map(function (o) { return '<button type="button" class="' + (g && o === w.options[0] ? 'right' : g === o ? 'wrong' : '') + '" data-act="guess" data-arg="' + esc(o) + '"' + (g ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>';
      if (g) h += '<div role="status"><h2>What would happen</h2><p>' + w.what + '</p><h2>In real life</h2><p>' + w.real + '</p><h2>Try it with a grown-up</h2><p>' + w.tryIt + '</p><p class="prompt"><strong>Wonder more:</strong> ' + w.think + '</p>' + btn('Read it to me', 'say', w.what + ' ' + w.real + '|en-GB') + '</div>';
      var home = WF.topics.filter(function (t) { return t[3].indexOf(+w.id.slice(1)) > -1; })[0];
      return btn('← ' + home[1], 'topic', home[0]) + card('', '<div class="hero" style="background:' + home[2] + '">' + WF.art(home[0], 96) + '</div>' + h);
    },
    puzzles: function () {
      return '<h1>Think Lab</h1><div class="grid">' + WF.puzzles.map(function (k) { var s = p.puzzles[k.id]; return card(k.name, '<p class="muted">' + k.note + (s ? ' · ' + s.right + ' solved' : '') + '</p>' + btn('Play', 'puzzle', k.id, 'go')); }).join('') +
        (extra.quiz.length ? card('Our quiz cards', '<p class="muted">' + extra.quiz.length + (extra.quiz.length === 1 ? ' question' : ' questions') + ' from your packs and Make Your Own</p>' + btn('Play', 'quizCards', undefined, 'go')) : '') + '</div>';
    },
    code: function () {
      var pack = byId(WF.code.packs, view.pack), solved = pack ? packSolved(pack) : p.code;
      if (pack && (view.n || solved + 1) > pack.levels.length) return btn('← Tractor Code', 'go', 'code') + '<h1' + gap(pack.name) + '></h1>' + card('Every level solved', '<p>You have finished this set.</p>' + btn('Play it again', 'codePack', pack.id + '|1', 'go'));
      var n = view.n || (view.n = solved + 1), lv = view.lv || (view.lv = pack ? pack.levels[n - 1] : WF.code.level(n));
      if (!view.prog) { view.prog = JSON.parse(JSON.stringify(lv.preset)); view.into = []; }
      var target = view.into.length ? view.into[view.into.length - 1] : null;
      var add = btn(BLOCKS.F, 'block', 'F') + btn(BLOCKS.L, 'block', 'L') + btn(BLOCKS.R, 'block', 'R');
      if (lv.kind === 'loop' || (pack ? lv.kind !== 'steps' : n > 12)) add += btn('Repeat 2', 'block', '2') + btn('Repeat 3', 'block', '3') + btn('Repeat 4', 'block', '4');
      if (lv.kind === 'smart') add += btn('Repeat until home', 'block', 'home') + btn('If rock ahead', 'block', 'if');
      var ab = ABOUT[lv.kind];
      return (pack ? btn('← Tractor Code', 'go', 'code') + '<h1' + gap(pack.name) + '></h1>' : '<h1>Tractor Code</h1>') + card('Level ' + n + ': ' + ab[0], '<p>' + ab[1] + (lv.limit ? ' <strong>Use ' + lv.limit + ' blocks or fewer.</strong>' : '') + '</p>' + board(lv, [lv.start[0], lv.start[1], lv.dir]) + '<p class="msg" role="status">' + (view.msg || 'The yellow point shows which way the tractor faces.') + '</p>' + (view.won ? btn('Next level', 'nextLevel', undefined, 'go') : '')) +
        card('My program', '<div class="prog">' + (shown(view.prog, '') || '<p class="muted">Tap blocks below.</p>') + '</div>' + (target ? '<p class="tip">Adding inside: ' + target.label + ' ' + btn('Close this', 'close') + '</p>' : '') + '<div class="row">' + add + '</div><div class="row">' + btn('Run', 'runCode', undefined, 'go') + btn('Undo', 'undo') + btn('Start again', 'clear') + '</div>') +
        (pack ? '' : card('', '<p class="muted">Levels solved: ' + p.code + '. For more, try the free courses at Code.org in Explore.</p>' + (p.code ? btn('Play an earlier level', 'earlier') : '')) +
        codePacks().map(function (k) { return card(txt(k.name), '<p class="muted">' + packSolved(k) + ' of ' + k.levels.length + ' levels solved</p>' + btn('Play', 'codePack', k.id, 'go')); }).join(''));
    },
    explore: function () {
      var L = [['StoryWeaver', 'Free picture books at four reading levels, including French and Arabic', 'https://storyweaver.org.in/en/stories'], ['BBC Bitesize primary', 'Lessons and games for English schools', 'https://www.bbc.co.uk/bitesize/primary'],
        ['Code.org courses', 'Free coding courses by age', 'https://code.org/en-US/curriculum/computer-science-fundamentals'], ['Scratch ideas', 'Make your own games and animations', 'https://scratch.mit.edu/ideas'],
        ['NASA for kids', 'Earth and space from NASA', 'https://science.nasa.gov/kids/earth/'], ['NASA Space Place', 'Space questions, games and things to make', 'https://spaceplace.nasa.gov/']];
      return '<h1>Explore</h1><p>These are other websites. Visit them with a grown-up.</p><div class="list">' + L.map(function (l) { return '<a class="link" href="' + l[2] + '" target="_blank" rel="noopener noreferrer"><strong>' + l[0] + '</strong><br><span class="muted">' + l[1] + '</span></a>'; }).join('') + '</div>';
    },
    bridge: function () {
      var lang = view.lang || (view.lang = 'ar'), mine = p.myWords.filter(function (w) { return w.lang === lang; }), due = WF.wordQuiz.due(p.vocab, lang, wordPool('all', lang)).length;
      return '<h1>World Bridge</h1><div class="row">' + [['ar', 'Arabic'], ['fr', 'French']].map(function (l) { return '<button type="button" class="' + (lang === l[0] ? 'go' : '') + '" aria-pressed="' + (lang === l[0]) + '" data-act="lang" data-arg="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div>' +
        (due ? card('Ready to practise again', '<p>' + (due === 1 ? '1 word is' : due + ' words are') + ' due. Coming back after a gap helps you remember.</p>' + btn('Practise', 'words', 'due', 'go')) : '') + '<div class="grid">' +
        themes.map(function (t, i) { return card(txt(t.name), '<p class="muted">' + t.words.filter(function (w) { return p.words[lang + ':' + w.en]; }).length + ' of ' + t.words.length + ' known</p><div class="row">' + btn('Learn', 'theme', i) + btn('Play', 'words', i, 'go') + '</div>'); }).join('') + '</div>' +
        card(lang === 'ar' ? 'Words from my Arabic lesson' : 'Words from school or Duolingo', '<label for="we">In English</label><input id="we" maxlength="60"><label for="wo">In ' + (lang === 'ar' ? 'Arabic' : 'French') + '</label><input id="wo" maxlength="60" dir="auto" lang="' + lang + '">' + btn('Add word', 'addWord') +
          '<ul class="words">' + mine.map(function (w) { return '<li><span dir="auto" lang="' + lang + '"' + gap(w.other) + '></span> = ' + txt(w.en) + ' ' + btn('Hear', 'say', w.other + '|' + (lang === 'ar' ? 'ar-SA' : 'fr-FR')) + '</li>'; }).join('') + '</ul>' + (mine.length >= 3 ? btn('Play my words', 'words', 'mine', 'go') : '<p class="muted">Add three or more to play them.</p>'));
    },
    theme: function () {
      var t = themes[view.i], lang = view.lang;
      return btn('← World Bridge', 'go', 'bridge|' + lang) + '<h1' + gap(t.name) + '></h1><div class="grid">' + t.words.map(function (w) {
        var word = lang === 'ar' ? w.ar : w.fr;
        return card('', '<p class="word" lang="' + lang + '" dir="auto"' + gap(word) + '></p>' + (lang === 'ar' ? '<p class="muted"' + gap(w.say) + '></p>' : '') + '<p' + gap(w.en) + '></p>' + btn('Hear it', 'say', word + '|' + (lang === 'ar' ? 'ar-SA' : 'fr-FR')), 'centre');
      }).join('') + '</div>';
    },
    eco: function () {
      var f = function (id, label) { return '<label for="' + id + '">' + label + '</label><textarea id="' + id + '" maxlength="300"></textarea>'; };
      return '<h1>Eco Council</h1><p>Good ideas start with noticing something.</p>' +
        card('My next proposal', f('e1', '1. What have I noticed?') + f('e2', '2. My idea') + f('e3', '3. Who or what does it help? Could it be hard for anyone?') + f('e4', '4. The first small step, and how we will know it works') + btn('Save my idea', 'eco', undefined, 'go')) +
        card('My ideas', p.eco.length ? p.eco.map(function (e, i) { return '<div class="idea"><h3' + gap(e.idea) + '></h3><p><strong>Noticed:</strong> ' + txt(e.seen) + '</p><p><strong>Helps:</strong> ' + txt(e.helps) + '</p><p><strong>First step:</strong> ' + txt(e.step) + '</p>' + btn('Copy to share', 'copy', i) + '</div>'; }).reverse().join('') : '<p class="muted">Your saved ideas will appear here.</p>') +
        card('Eco missions', '<div class="list">' + WF.missionList.map(function (m, i) { var d = p.missions['m' + i]; return btn((d ? '✓ ' : '') + m, 'mission', i, d ? 'done' : ''); }).join('') + '</div>');
    },
    grown: function () {
      if (!view.ok) {
        var a = view.a || (view.a = WF.rand(13, 19)), b = view.b || (view.b = WF.rand(6, 9));
        return '<h1>For grown-ups</h1>' + card('', '<label for="gate">What is ' + a + ' × ' + b + '?</label><input id="gate" inputmode="numeric">' + btn('Open', 'gate', undefined, 'go'));
      }
      var days = Object.keys(p.days).sort(), week = days.filter(function (d) { return (Date.now() - new Date(d + 'T12:00').getTime()) < 7 * 86400000; });
      var years = WF.YEARS, name = function (n, y) { return n + (y > 3 ? ' (Year ' + y + ')' : ''); };
      var levels = function (set, first) { return years.map(function (y) { return set.filter(function (k) { return p.skills[k.id + (y > 3 ? '@' + y : '')]; }).map(function (k) { var s = p.skills[k.id + (y > 3 ? '@' + y : '')]; return '<tr><td>' + name(k.name, y) + '</td><td>' + s.level + '</td><td>' + s.right + ' of ' + s.total + (first ? ' first time' : '') + '</td></tr>'; }).join(''); }).join(''); };
      var tricky = Object.keys(p.vocab).filter(function (k) { return p.vocab[k].wrong && p.vocab[k].box < 2; }).slice(0, 12).map(function (k) { return k.slice(3) + (k.slice(0, 2) === 'fr' ? ' (French)' : ' (Arabic)'); });
      var since = p.lastBackup ? Math.max(0, Math.round((new Date(WF.today() + 'T12:00') - new Date(p.lastBackup + 'T12:00')) / 86400000)) : -1;
      var remind = (p.earned > 0 || p.customPacks.length) && (since < 0 || since > 14);
      var count = function (a, b) { return Object.keys(p.wonder).filter(function (k) { return k[0] === a || k.indexOf(b) === 0; }).length; };
      var weak = Object.keys(p.facts).filter(function (k) { return p.facts[k].box === 0 && p.facts[k].wrong; }).slice(0, 12).map(function (k) { return k.replace('x', ' × '); });
      return '<h1>For grown-ups</h1>' +
        (remind ? card('', '<p><strong>' + (since < 0 ? 'No backup has been saved yet.' : 'The last backup was ' + since + ' days ago.') + '</strong> Progress lives only in this browser, so it is worth keeping a copy.</p>' + btn('Export backup', 'export', undefined, 'go'), 'tip') : '') +
        card('This week', '<p>Days visited in the last 7: <strong>' + week.length + '</strong>. Stories read: <strong>' + Object.keys(p.stories).length + '</strong>. Wonders explored: <strong>' + count('w', 'cw-') + '</strong>. Facts found: <strong>' + count('f', 'cf-') + '</strong>.</p>' + (tricky.length ? '<p><strong>Words to practise together:</strong> ' + txt(tricky.join(', ')) + '</p>' : '')) +
        card('Year and difficulty', '<p>Now set to <strong>Year ' + p.yearBand + '</strong>. This changes the maths, the written methods and which content packs appear. Stories, wonders and word games stay the same for everyone.</p><div class="row">' + WF.YEARS.map(function (y) { return toggle('Year ' + y, p.yearBand === y, 'band', y); }).join('') + '</div>') +
        (WF.starCard ? WF.starCard() : '') +
        card('Maths', '<table class="plain"><tr><th scope="col">Patch</th><th scope="col">Level</th><th scope="col">Correct</th></tr>' + levels(WF.skills) + levels(OPS.map(function (o) { return { id: 'col_' + o[0], name: o[1] }; }), true) + levels(WF.ways) + WF.wordGames.filter(function (k) { return p.skills[k.id]; }).map(function (k) { var s = p.skills[k.id]; return '<tr><td>' + k.name + '</td><td>' + s.level + '</td><td>' + s.right + ' of ' + s.total + '</td></tr>'; }).join('') + '</table><p><strong>Facts to practise together:</strong> ' + (weak.join(', ') || 'none recorded yet') + '</p>' + (p.checks.length ? '<p><strong>Latest Egg Dash:</strong> ' + p.checks[p.checks.length - 1].score + ' out of 25</p>' : '')) +
        card('World', '<p>Now in <strong>' + world.worldTitle + '</strong>. Changing the world changes only the pictures, names and colours.</p>' + btn('Choose a world', 'worldsFrom', 'grown')) +
        card('Content packs', '<p>Add your own wonders, facts, words, stories, spellings and quiz cards, for free. ' + (p.customPacks.length ? 'You have ' + p.customPacks.length + (p.customPacks.length === 1 ? ' pack.' : ' packs.') : 'You have none yet.') + '</p><div class="row">' + btn('Open content packs', 'packs') + toggle('Make Your Own: ' + (p.maker ? 'on' : 'off'), p.maker, 'maker') + '</div><p class="muted">Make Your Own lets your child write cards. You can read, change or delete them in the pack called "Made by me".</p>') +
        card('Backup', '<p>Progress and content packs live only on this device. Save a copy once a week.' + (p.lastBackup ? ' Last copy: ' + p.lastBackup + '.' : '') + '</p><div class="row">' + btn('Export backup', 'export', undefined, 'go') + '<label class="file">Restore backup<input type="file" id="restore" accept=".json,application/json"></label></div>') +
        card('More questions from experts', '<p>Curious Kids articles are written by academics for children. They open on The Conversation\'s website, which also carries adult news. Many sensitive titles are filtered out, but the filter is not perfect.</p>' + toggle('Ask the experts: ' + (p.library ? 'on' : 'off'), p.library, 'library')) +
        card('Settings', '<label for="nick">Nickname</label><input id="nick" maxlength="20" ' + gap(p.name) + '>' + btn('Save name', 'name') + '<div class="row">' + toggle('Calm mode (less movement): ' + (p.calm ? 'on' : 'off'), p.calm, 'calm') + btn(view.sure ? 'Tap again to erase all progress and packs' : 'Start again from nothing', 'reset', undefined, 'danger') + '</div>') +
        card('Read-aloud voices', '<p>On Android open Settings, search for "Text-to-speech", choose Speech Services by Google, then "Install voice data" and add English (United Kingdom), French and Arabic.</p>');
    }
  };

  /* top: a new screen, so start at its heading. Otherwise the same screen is redrawn, and nothing the reader is doing should move. */
  var started = false;
  function render(top) {
    document.body.classList.toggle('calm', p.calm);
    var y = window.scrollY, was = !top && place(document.activeElement), typedIn = {};
    if (!top) Array.prototype.forEach.call(main.querySelectorAll('input[id],textarea[id],select[id]'), function (e) { if (e.type !== 'file' && e.value) typedIn[e.id] = e.type === 'radio' ? e.checked : e.value; });
    gaps = [];
    main.innerHTML = quiz ? quizHtml() : views[view.name]();
    fillGaps(); header();
    Object.keys(typedIn).forEach(function (id) { var e = document.getElementById(id); if (e && e.type === 'radio') e.checked = typedIn[id]; else if (e && 'value' in e) e.value = typedIn[id]; });
    window.scrollTo(0, top ? 0 : y);
    var h1 = main.querySelector('h1'), to = was && find(was);
    document.title = (view.name === 'home' && !quiz || !h1 ? '' : h1.textContent + ' | ') + world.worldTitle;
    if (top && started) to = main.querySelector('#spell') || quiz && !quiz.done && main.querySelector('.q') || h1;
    /* The answer just chosen is now switched off, so move on to the explanation that follows it. */
    else if (was && to && to.disabled) to = to.parentNode.nextElementSibling;
    if (was && !to) to = main.querySelector('[role=status]') || h1;
    if (to) { if (!to.matches('input,button,textarea,select,a')) to.tabIndex = -1; to.focus({ preventScroll: true }); }
    started = true;
  }
  /* Remembers which control had the keyboard, and finds the same one after a redraw. */
  function place(e) { return e && e !== main && main.contains(e) ? { id: e.id, act: e.getAttribute('data-act'), arg: e.getAttribute('data-arg') } : null; }
  function find(w) { return w.id ? document.getElementById(w.id) : Array.prototype.filter.call(main.querySelectorAll('[data-act]'), function (e) { return e.getAttribute('data-act') === w.act && e.getAttribute('data-arg') === w.arg; })[0]; }
  /* Empties the boxes on a form that has just been saved, so render(false) does not put the words back. */
  function wipe() { Array.prototype.forEach.call(main.querySelectorAll('input:not([type=radio]),textarea'), function (e) { e.value = ''; }); }
  var val = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };

  /* ---------- actions ---------- */
  function listAt(path) {
    var parts = path.split('.'), list = view.prog;
    for (var i = 0; i + 1 < parts.length; i += 2) list = list[+parts[i]][parts[i + 1] === 'o' ? 'other' : 'body'];
    return { list: list, i: +parts[parts.length - 1] };
  }
  function count(list) { return list.reduce(function (n, c) { return n + 1 + (typeof c === 'string' ? 0 : count(c.body) + (c.other ? count(c.other) : 0)); }, 0); }
  function edit() { clearTimeout(runner); view.msg = ''; view.won = false; render(false); }
  var actions = {
    world: function (id) {
      var first = view.name === 'home'; p.theme = id; dress(); render(first);
      if (save()) toast(first ? 'Welcome to ' + world.worldTitle : world.worldTitle + ' is ready. Everything you earned is here too.');
    },
    worldsFrom: function (from) { go('worlds', { from: from }); },
    band: function (y) { p.yearBand = +y; addPacks(); save(); render(false); },
    maker: function () { p.maker = !p.maker; save(); render(false); },
    packs: function () { go('packs', { ok: true }); },
    codePack: function (a) { var x = a.split('|'); go('code', { pack: x[0], n: +x[1] || 0 }); },
    spell: function () { var w = val('spell'); if (w) answer(w); },
    spelling: function () {
      var words = extra.spelling, order = WF.srs.order(p.wordMastery, words.map(function (w) { return w.id; })).slice(0, 10);
      startQuiz({ area: 'words', title: 'Our spellings', total: order.length, per: 2, back: ['orchard'], again: function () { actions.spelling(); },
        make: function (i) { var w = byId(words, order[i]); return { q: 'Listen, then type the word. Clue: ' + w.clue, a: w.word, spell: true, key: w.id, say: [w.word, 'en-GB'], why: 'Look at it, cover it, then write it once more on paper.' }; },
        mark: function (ok, ms, c) { WF.srs.mark(p.wordMastery, c.key, ok, ms, 20000); } });
    },
    quizCards: function () {
      var cards = extra.quiz, order = WF.shuffle(WF.srs.order(p.wordMastery, cards.map(function (c) { return c.id; })).slice(0, 6));
      startQuiz({ area: 'puzzles', title: 'Our quiz cards', total: order.length, per: 2, back: ['puzzles'], again: function () { actions.quizCards(); },
        make: function (i) { var c = byId(cards, order[i]); return { q: c.q, a: c.choices[c.answer - 1], choices: WF.shuffle(c.choices), why: c.why, key: c.id }; },
        mark: function (ok, ms, c) { WF.srs.mark(p.wordMastery, c.key, ok, ms, 15000); } });
    },
    library: function () { p.library = !p.library; save(); render(false); },
    block: function (b) {
      var top = view.into[view.into.length - 1], list = top ? top.list : view.prog;
      if (count(view.prog) >= 30) return;
      if (b === 'F' || b === 'L' || b === 'R') list.push(b);
      else if (b === 'if') { var c = { op: 'if', body: [], other: [] }; list.push(c); view.into.push({ list: c.other, label: 'Otherwise' }); view.into.push({ list: c.body, label: 'If rock ahead' }); }
      else { var r = b === 'home' ? { op: 'home', body: [] } : { op: 'rep', n: +b, body: [] }; list.push(r); view.into.push({ list: r.body, label: b === 'home' ? 'Repeat until home' : 'Repeat ' + b }); }
      edit();
    },
    close: function () { view.into.pop(); edit(); },
    swap: function (path) { var t = listAt(path), c = t.list[t.i]; t.list[t.i] = c === 'F' ? 'L' : c === 'L' ? 'R' : 'F'; edit(); },
    undo: function () {
      var top = view.into[view.into.length - 1], list = top ? top.list : view.prog;
      if (list.length) list.pop(); else if (top) { view.prog.pop(); view.into = []; }
      edit();
    },
    clear: function () { view.prog = null; edit(); },
    runCode: function () {
      clearTimeout(runner);
      if (!view.prog.length) { toast('Add some blocks first'); return; }
      var lv = view.lv, res = WF.code.run(lv, view.prog), i = 0, v = view;
      (function frame() {
        var t = document.getElementById('tractor'); if (!t || view !== v) return;
        var f = res.frames[i], at = 'translate(' + (f[0] * 40 + 20) + ' ' + (f[1] * 40 + 20) + ') rotate(' + f[2] * 90 + ')'; t.setAttribute('transform', at);
        if (++i < res.frames.length) { runner = setTimeout(frame, p.calm ? 80 : 300); return; }
        var long = lv.limit && count(v.prog) > lv.limit;
        if (res.won && !long) { v.won = true; v.msg = 'The tractor is home. Great coding.'; 
          if (v.pack) { if (lv.n > packSolved(byId(WF.code.packs, v.pack))) { p.puzzles['code-' + v.pack] = { right: lv.n, total: lv.n }; reward('code', 8); } }
          else if (lv.n === p.code + 1) { p.code = lv.n; reward('code', 8); } }
        else v.msg = res.won ? 'It gets home. Now do it with ' + lv.limit + ' blocks or fewer.' : res.crashed ? 'Bump. Which block sent it into the rock or fence?' : 'Not home yet. What needs to change?';
        render(false); document.getElementById('tractor').setAttribute('transform', at);
      })();
    },
    nextLevel: function () { go('code', { n: view.n + 1, pack: view.pack }); },
    earlier: function () { go('code', { n: WF.rand(1, p.code) }); },
    go: function (a) { var x = a.split('|'); go(x[0], x[0] === 'grown' && (view.from === 'grown' || view.name === 'packs') ? { ok: true } : x[1] ? { lang: x[1] } : null); },
    name: function () { p.name = val('nick').slice(0, 20); save(); render(false); },
    buy: function (id) { var i = byId(things, id); if (p.owned.indexOf(id) === -1 && p.seeds >= i.cost) { p.seeds -= i.cost; p.owned.push(id); if (save()) toast('New ' + world.where + ': ' + i.name); render(true); } },
    story: function (id) { go('story', { id: id }); },
    read: function (id) { var s = byId(allStories(), id); speak(s.title + '. ' + s.paras.join(' '), 'en-GB'); },
    stop: stopTimer,
    sq: function (a) { var i = a.indexOf('|'); view.got[a.slice(0, i)] = a.slice(i + 1); render(false); },
    finishStory: function (id) { if (!p.stories[id]) { p.stories[id] = WF.today(); reward('stories', 15); render(false); } },
    book: function () { if (!val('bt')) { toast('Type the book title first'); return; } p.books.push({ title: val('bt'), note: val('bn'), date: WF.today() }); save(); wipe(); render(false); },
    column: function (op) { go('column', { op: op }); },
    nextSum: function () { newSum(view.op); render(true); },
    ownSum: function () {
      var a = Number(document.getElementById('ownA').value), b = Number(document.getElementById('ownB').value);
      if (!WF.column.valid(view.op, a, b, p.yearBand)) { toast('Check the numbers and try again'); return; }
      newSum(view.op, { op: view.op, a: a, b: b }); render(true);
    },
    colKey: function (n) {
      var pl = view.plan, cur = pl.steps[view.step]; if (!cur) return;
      if (+n !== cur.answer) { view.slips++; view.msg = 'Not yet. ' + cur.hint; render(false); return; }
      view.msg = cur.said || 'Yes.'; view.step++;
      if (view.step === pl.steps.length) {
        var id = sid('col_' + view.op), s = p.skills[id] = p.skills[id] || { level: 1, right: 0, total: 0 };
        s.total++; if (!view.slips) s.right++;
        view.msg = view.slips ? 'Finished. You fixed every slip.' : 'Perfect, first time.';
        if (!view.own) {
          streak[id] = view.slips ? 0 : (streak[id] || 0) + 1;
          if (streak[id] >= 3 && s.level < 3) { s.level++; streak[id] = 0; view.msg += ' Level up.'; }
          else if (view.slips > 3 && s.level > 1) s.level--;
        }
        reward('maths', 3);
      }
      render(false);
    },
    skill: function (id) { go('skill', { id: id }); },
    play: function (id) {
      var k = byId(WF.skills, id), s = p.skills[sid(id)] = p.skills[sid(id)] || { level: 1, right: 0, total: 0 };
      startQuiz({ area: 'maths', title: k.name, total: 8, per: 2, back: ['skill', { id: id }], again: function () { actions.play(id); },
        make: function () { return k.make(s.level, p.yearBand); },
        mark: function (ok) { s.total++; if (ok) s.right++; },
        finish: function (right) { if (right >= 7 && s.level < 3) { s.level++; toast('Level up'); } else if (right <= 3 && s.level > 1) s.level--; } });
    },
    table: function (t) { t = +t; var i = view.sel.indexOf(t); if (i > -1) { if (view.sel.length > 1) view.sel.splice(i, 1); } else view.sel.push(t); render(false); },
    tablePlay: function (check) { tableQuiz(view.sel.slice(), check === '1'); },
    wonderOpen: function (id) { go('wonderOne', { id: id }); },
    topic: function (id) { go('wonder', { topic: id }); },
    wonderSurprise: function (id) {
      var group = WF.topics.filter(function (t) { return t[0] === id; })[0];
      var list = group ? group[3].map(function (n) { return wonders[n - 1]; }) : allWonders(), fresh = list.filter(function (w) { return !p.wonder[w.id]; });
      go('wonderOne', { id: WF.pick(fresh.length ? fresh : list).id });
    },
    guess: function (g) { view.guess = g; if (!p.wonder[view.id]) { p.wonder[view.id] = WF.today(); reward('wonder', 10); } render(false); },
    puzzle: function (id) {
      var k = WF.puzzles.filter(function (x) { return x.id === id; })[0], s = p.puzzles[id] = p.puzzles[id] || { right: 0, total: 0 }, seen = {};
      startQuiz({ area: 'puzzles', title: k.name, total: 6, per: 2, back: ['puzzles'], again: function () { actions.puzzle(id); },
        make: function () { var c, n = 0; do { c = k.make(); } while (seen[c.q + c.art] && ++n < 30); seen[c.q + c.art] = 1; return c; },
        mark: function (ok) { s.total++; if (ok) s.right++; } });
    },
    lang: function (l) { view.lang = l; render(false); },
    theme: function (i) { go('theme', { i: +i, lang: view.lang }); },
    words: function (i) {
      var lang = view.lang, code = lang === 'ar' ? 'ar-SA' : 'fr-FR', pool = wordPool(i, lang);
      /* The words that most need practice are chosen first, then mixed up. */
      var due = i === 'due' ? WF.wordQuiz.due(p.vocab, lang, pool) : [];
      var order = WF.shuffle((due.length ? due : WF.wordQuiz.order(p.vocab, lang, pool)).slice(0, 8)), from = pool.length < 4 ? wordPool('all', lang) : pool;
      startQuiz({ area: 'bridge', title: lang === 'ar' ? 'Arabic words' : 'French words', total: order.length, per: 2, back: ['bridge', { lang: lang }], again: function () { view = { name: 'bridge', lang: lang }; actions.words(i); },
        make: function (n) {
          var w = order[n], toEn = n % 2 === 0, field = toEn ? 'en' : 'word';
          var others = WF.shuffle(from.filter(function (x) { return x.en !== w.en && x[field] !== w[field]; })).slice(0, 2);
          return { key: lang + ':' + w.en, q: toEn ? w.word : w.en, lang: toEn ? lang : '', a: w[field], choices: WF.shuffle([w].concat(others).map(function (x) { return x[field]; })), say: toEn ? [w.word, code] : null, why: w.word + ' means ' + w.en + '.' };
        },
        mark: function (ok, ms, c) { if (ok) p.words[c.key] = WF.today(); else delete p.words[c.key]; WF.srs.mark(p.vocab, c.key, ok, ms, 10000); } });
    },
    addWord: function () { if (!val('we') || !val('wo')) { toast('Fill in both boxes'); return; } p.myWords.push({ en: val('we'), other: val('wo'), lang: view.lang }); save(); wipe(); render(false); },
    eco: function () {
      if (!val('e1') || !val('e2')) { toast('Write what you noticed and your idea'); return; }
      p.eco.push({ date: WF.today(), seen: val('e1'), idea: val('e2'), helps: val('e3'), step: val('e4') }); reward('eco', 12); render(true);
    },
    copy: function (i) {
      var e = p.eco[+i], t = 'My idea: ' + e.idea + '\nWhat I noticed: ' + e.seen + '\nWho it helps: ' + e.helps + '\nFirst step: ' + e.step;
      if (navigator.share) navigator.share({ text: t }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Copied'); }, function () { toast('Could not copy'); });
    },
    mission: function (i) { var k = 'm' + i; if (!p.missions[k]) { p.missions[k] = WF.today(); reward('eco', 10); render(false); } },
    answer: answer,
    tick: function (x) {
      var i = quiz.ticks.indexOf(x);
      if (i > -1) quiz.ticks.splice(i, 1); else quiz.ticks.push(x);
      if (quiz.ticks.length === 2) answer(quiz.ticks.slice().sort().join(' and ')); else render(false);
    },
    way: function (id) { practise(WF.ways, id, 'maths', 6, ['maths'], false); },
    word: function (id) { practise(WF.wordGames, id, 'words', 10, ['orchard'], true); },
    fact: function (n) { openFact(+n); },
    factTopic: function (id) { var list = factsIn(id), fresh = list.filter(function (i) { return !p.wonder[FACTS[i].id]; }); openFact(WF.pick(fresh.length ? fresh : list)); },
    key: function (k) {
      var F = form(quiz.cur), now = quiz.typed;
      if (k === 'ok') { if (now && !isNaN(+now)) answer(String(+now)); return; }
      if (k === 'del') now = now.slice(0, -1);
      else if (k === '-') now = F.key !== '-' ? now : now[0] === '-' ? now.slice(1) : '-' + now;
      else if (k === '.') now = F.key !== '.' || now.indexOf('.') > -1 ? now : (now || '0') + '.';
      else now = (now + k).slice(0, F.max);
      quiz.typed = now;
      var t = main.querySelector('.typed'); if (t) t.textContent = typed(now || '?');
    },
    next: nextQuestion,
    again: function () { quiz.again(); },
    back: function () { var b = quiz.back; go(b[0], b[1]); },
    say: function (a) { var i = a.lastIndexOf('|'); speak(a.slice(0, i), a.slice(i + 1)); },
    gate: function () { if (+val('gate') === view.a * view.b) { view.ok = true; render(true); } else toast('Not quite'); },
    export: function () {
      p.lastBackup = WF.today(); save();
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([WF.backup(p)], { type: 'application/json' })); a.download = 'wonder-farm-backup-' + WF.today() + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); render(false);
    },
    calm: function () { p.calm = !p.calm; save(); render(false); },
    reset: function () { if (!view.sure) { view.sure = true; render(false); return; } p = WF.fresh(); addPacks(); dress(); save(); go('home'); }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    actions[b.getAttribute('data-act')](b.getAttribute('data-arg'));
  });
  /* Enter in one of these boxes does the same as the button after it. */
  var ENTER = { gate: 'gate', nick: 'name', ownB: 'ownSum', wo: 'addWord' };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !quiz && ENTER[e.target.id]) { e.preventDefault(); actions[ENTER[e.target.id]](); return; }
    if (!quiz || quiz.done || !quiz.cur || quiz.cur.choices || quiz.answered !== null || e.ctrlKey || e.metaKey || e.altKey) return;
    if (quiz.cur.spell) { if (e.key === 'Enter' && e.target.id === 'spell') { e.preventDefault(); actions.spell(); } return; }
    if (e.key === 'Enter' && e.target.closest('button,a')) return; /* Enter presses the button that has the keyboard */
    if (/^[\d.-]$/.test(e.key)) actions.key(e.key); else if (e.key === 'Backspace') actions.key('del'); else if (e.key === 'Enter') { e.preventDefault(); actions.key('ok'); }
  });
  /* Tapping the number pad with a mouse leaves the keyboard on the question, so Enter still means Check. */
  document.addEventListener('mousedown', function (e) { if (e.target.closest('.pad')) e.preventDefault(); });
  document.addEventListener('input', function (e) { if (e.target.id === 'find') document.getElementById('found').innerHTML = found(e.target.value.trim()); });
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'restore' || !e.target.files[0]) return;
    var r = new FileReader();
    r.onload = function () { var q = WF.restore(r.result); if (!q) { toast('That is not a Wonder Farm backup'); return; } p = q; addPacks(); dress(); if (save()) toast('Backup restored'); render(true); };
    r.readAsText(e.target.files[0]);
  });
  if (window.speechSynthesis) speechSynthesis.getVoices();
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    /* When a new version has just been saved, one quick reload on the home page shows a matching set of files straight away. */
    var hadOne = !!navigator.serviceWorker.controller, opened = Date.now();
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      try {
        if (hadOne && Date.now() - opened < 10000 && view.name === 'home' && !quiz && document.activeElement.tagName !== 'INPUT' && !sessionStorage.getItem('wonderfarm:reloaded')) { sessionStorage.setItem('wonderfarm:reloaded', '1'); location.reload(); }
      } catch (e) { /* the next visit will show the new version */ }
      hadOne = true;
    });
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  /* Asks the browser not to clear progress when the device is short of space. It may say no, so backups still matter. */
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) { /* not supported */ }

  var studio = WF.studio({
    progress: function () { return p; }, view: function () { return view; }, extra: function () { return extra; }, world: function () { return world; },
    go: go, render: render, save: save, toast: toast, reward: reward, addPacks: addPacks, wipe: wipe, val: val, btn: btn, toggle: toggle, card: card, txt: txt, gap: gap
  });
  /* If one of Star Keeper's files has not been saved for offline use, everything else still works. */
  var star = { views: { star: function () { return '<h1>Star Keeper</h1>' + card('', '<p>Some of its files are missing. Connect to the internet, then open the app again.</p>' + btn('Home', 'go', 'home', 'go')); } }, actions: {} };
  try {
    if (!WF.star.ready()) throw new Error('a file is missing');
    star = WF.starScreens({
      progress: function () { return p; }, view: function () { return view; }, world: function () { return world; },
      go: go, render: render, save: save, reward: reward, quiz: startQuiz, btn: btn, toggle: toggle, card: card
    });
  } catch (e) { console.warn('Star Keeper could not start: ' + e.message); }
  Object.assign(views, studio.views, star.views); Object.assign(actions, studio.actions, star.actions);
  addPacks(); dress(); render(true);
})();
