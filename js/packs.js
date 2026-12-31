/* Extra content: packs a grown-up pastes or imports, cards a child makes, and files that call WF.registerPack().
   Everything is checked here once and turned into the same small objects, so the screens can rely on it.
   CONTENT_FORMAT.md explains each format, with examples to copy. */
(function (root) {
  'use strict';
  var WF = root.WF = root.WF || {};
  var MAX = { packs: 40, items: 500, paras: 80 };
  var isObj = function (x) { return !!x && typeof x === 'object' && !Array.isArray(x); };
  var tidy = function (x) { return typeof x === 'string' ? x.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim() : typeof x === 'number' && isFinite(x) ? String(x) : ''; };
  var list = function (x) { return Array.isArray(x) ? x : []; };

  /* Copies the named fields. Each rule: [field, plain name, longest length, may be empty]. Returns { o } or { bad }. */
  function fields(raw, rules) {
    var o = {}, bad = '';
    rules.forEach(function (r) {
      var v = tidy(raw[r[0]]); o[r[0]] = v;
      if (bad) return;
      if (!v && !r[3]) bad = r[1] + ' is missing';
      else if (v.length > r[2]) bad = r[1] + ' is longer than ' + r[2] + ' characters';
    });
    return bad ? { bad: bad } : { o: o };
  }
  function choices(all, least, most, what) {
    var c = list(all).map(tidy), seen = {};
    if (c.length < least || c.length > most) return { bad: what + ' needs ' + (least === most ? 'exactly ' + least : least + ' or ' + most) + ' choices' };
    if (c.some(function (x) { return !x; })) return { bad: 'one of the choices is empty' };
    if (c.some(function (x) { return x.length > 160; })) return { bad: 'one of the choices is longer than 160 characters' };
    if (c.some(function (x) { var k = x.toLowerCase(); if (seen[k]) return true; seen[k] = 1; return false; })) return { bad: 'two of the choices are the same' };
    return { c: c };
  }
  function tale(raw, isTale) {
    var r = fields(raw, [['title', 'the title', 100], ['prompt', 'the "? " imagine line', 400]].concat(isTale ? [['from', 'the "@ " line that says where it is from', 120], ['moral', 'the "> " line that says what it shows', 300]] : []));
    if (r.bad) return r;
    r.o.paras = list(raw.paras).map(tidy).filter(Boolean);
    if (!r.o.paras.length) return { bad: 'there are no story paragraphs' };
    if (r.o.paras.length > MAX.paras) return { bad: 'there are more than ' + MAX.paras + ' paragraphs' };
    if (r.o.paras.some(function (x) { return x.length > 1500; })) return { bad: 'one paragraph is longer than 1500 characters' };
    r.o.words = list(raw.words).map(function (w) { return list(w).map(tidy); });
    if (!r.o.words.length) return { bad: 'there is no "W " word to explain' };
    if (r.o.words.some(function (w) { return w.length !== 2 || !w[0] || !w[1]; })) return { bad: 'a "W " line needs a word and its meaning, with one | between them' };
    r.o.questions = list(raw.questions).map(function (q) { return list(q).map(tidy); });
    if (!r.o.questions.length) return { bad: 'there is no "Q " question' };
    for (var i = 0; i < r.o.questions.length; i++) {
      var q = r.o.questions[i];
      if (q.length !== 5) return { bad: 'a "Q " line has ' + q.length + ' parts but needs 5: question | right answer | wrong | wrong | why' };
      if (!q[0] || !q[4]) return { bad: 'a "Q " line has an empty question or reason' };
      var c = choices(q.slice(1, 4), 3, 3, 'a "Q " line'); if (c.bad) return { bad: 'in a "Q " line, ' + c.bad };
    }
    if (isTale) {
      r.o.level = +raw.level;
      if ([2, 3, 4, 5, 6].indexOf(r.o.level) < 0) return { bad: 'the reading level must be a whole number from 2 to 6' };
    }
    return r;
  }
  var ARABIC = /[\u0600-\u06ff]/;

  /* One entry per kind of content. cols: the names of the parts on a pasted line, for each allowed number of parts. */
  var TYPES = {
    wonder: { name: 'Wonders', one: 'wonder', many: 'wonders', key: 'q', pre: 'cw', shape: 'question | right prediction | wrong | wrong | what would happen | in real life | try it | wonder more',
      cols: { 3: ['q', 'what', 'think'], 8: ['q', '1', '2', '3', 'what', 'real', 'tryIt', 'think'] },
      check: function (raw) {
        var opts = list(raw.options), long = opts.length > 0;
        var r = fields(raw, [['q', 'the question', 200], ['what', 'the answer', 1200], ['real', 'the "in real life" part', 1200, !long], ['tryIt', 'the "try it" part', 800, !long], ['think', 'the last part', 600, false]]);
        if (r.bad) return r;
        r.o.options = [];
        if (long) { var c = choices(opts, 3, 3, 'a wonder with predictions'); if (c.bad) return c; r.o.options = c.c; }
        return r;
      } },
    fact: { name: 'Facts', one: 'fact', many: 'facts', key: 'text', pre: 'cf', shape: 'topic | fact | encyclopaedia page (optional)',
      cols: { 2: ['topic', 'text'], 3: ['topic', 'text', 'page'] },
      check: function (raw) {
        var r = fields(raw, [['topic', 'the topic', 20], ['text', 'the fact', 500], ['page', 'the page name', 120, true]]); if (r.bad) return r;
        var ids = (WF.factTopics || []).map(function (t) { return t[0]; });
        r.o.topic = r.o.topic.toLowerCase();
        return ids.length && ids.indexOf(r.o.topic) < 0 ? { bad: '"' + r.o.topic + '" is not a fact topic. Use one of: ' + ids.join(', ') } : r;
      } },
    word: { name: 'Language words', one: 'language word', many: 'language words', key: 'en', pre: 'cv', shape: 'English | French | Arabic | how the Arabic sounds',
      cols: { 4: ['en', 'fr', 'ar', 'say'] },
      check: function (raw) {
        var r = fields(raw, [['en', 'the English', 60], ['fr', 'the French', 60], ['ar', 'the Arabic', 60], ['say', 'the sound guide', 80], ['theme', 'the group name', 40, true]]); if (r.bad) return r;
        if (!ARABIC.test(r.o.ar)) return { bad: 'the third part should be in Arabic letters' };
        return ARABIC.test(r.o.en + r.o.fr + r.o.say) ? { bad: 'only the third part should be in Arabic letters. Check the order' } : r;
      } },
    story: { name: 'Stories', one: 'story', many: 'stories', key: 'title', pre: 'cs', shape: '= Title, then the paragraphs and the W, Q and ? lines', check: function (raw) { return tale(raw, false); } },
    tale: { name: 'World tales', one: 'world tale', many: 'world tales', key: 'title', pre: 'ct', shape: '= Title, then an @ line, the paragraphs and the >, W, Q and ? lines', check: function (raw) { return tale(raw, true); } },
    spelling: { name: 'Word list', one: 'spelling word', many: 'spelling words', key: 'word', pre: 'cp', shape: 'word | meaning or clue',
      cols: { 2: ['word', 'clue'] },
      check: function (raw) {
        var r = fields(raw, [['word', 'the word', 24], ['clue', 'the meaning or clue', 160]]); if (r.bad) return r;
        return /^[A-Za-zÀ-ÿ'’-]{2,24}$/.test(r.o.word) ? r : { bad: 'the word must be one word of 2 or more letters, with no spaces or numbers' };
      } },
    quiz: { name: 'Quiz cards', one: 'quiz card', many: 'quiz cards', key: 'q', pre: 'cq', shape: 'question | right answer | wrong | wrong | why (a third wrong answer may go before the reason)',
      cols: { 5: ['q', '1', '2', '3', 'why'], 6: ['q', '1', '2', '3', '4', 'why'] },
      check: function (raw) {
        var r = fields(raw, [['q', 'the question', 300], ['why', 'the reason', 400, true]]); if (r.bad) return r;
        var c = choices(raw.choices, 3, 4, 'a quiz card'); if (c.bad) return c;
        var a = raw.answer === undefined ? 1 : raw.answer;
        if (typeof a !== 'number' || a % 1 || a < 1 || a > c.c.length) return { bad: 'the answer number must be from 1 to ' + c.c.length };
        r.o.choices = c.c; r.o.answer = a; return r;
      } }
  };

  var kind = function (type) { return Object.prototype.hasOwnProperty.call(TYPES, type) ? TYPES[type] : null; };

  /* The same words always give the same id, so progress survives removing a pack and adding it again. */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); }

  /* Checks one item. Returns { item } or { bad: 'a plain-English reason' }. */
  function check(raw) {
    if (!isObj(raw)) return { bad: 'it is not an item' };
    var t = kind(raw.type);
    if (!t) return { bad: 'the type must be one of: ' + Object.keys(TYPES).join(', ') };
    var r = t.check(raw); if (r.bad) return r;
    var own = tidy(raw.id);
    if (own && !/^[A-Za-z0-9-]{1,40}$/.test(own)) return { bad: 'the id may only use letters, numbers and hyphens' };
    r.o.type = raw.type;
    r.o.id = own.indexOf(t.pre + '-') === 0 ? own : t.pre + '-' + (own || hash(r.o[t.key].toLowerCase()));
    return { item: r.o };
  }

  /* Collects good items and explains bad ones. "taken" lists ids already used by other packs: { id: pack name }. */
  function basket(taken) {
    var b = { items: [], problems: [], seen: {} };
    b.say = function (where, why) { b.problems.push(where + ': ' + why + '.'); };
    b.add = function (raw, where) {
      var r = check(raw); if (r.bad) { b.say(where, r.bad); return; }
      var id = r.item.id;
      if (b.seen[id]) b.say(where, 'this repeats ' + b.seen[id].charAt(0).toLowerCase() + b.seen[id].slice(1));
      else if (taken && taken[id]) b.say(where, 'you already have this one in "' + taken[id] + '"');
      else if (b.items.length >= MAX.items) b.say(where, 'a pack can hold ' + MAX.items + ' items at most');
      else { b.seen[id] = where; b.items.push(r.item); }
    };
    return b;
  }

  /* Reads pasted text of one type. Returns { items, problems }. */
  function parse(type, text, taken, label) {
    var b = basket(taken), t = kind(type), at = function (n) { return (label ? label + ' line ' : 'Line ') + n; };
    if (!t) { b.say('This pack', '"' + tidy(type) + '" is not a kind of content'); return b; }
    var lines = (Array.isArray(text) ? text.join('\n') : String(text || '')).replace(/^\ufeff/, '').split(/\r?\n/);
    if (t.cols) {
      var theme = '';
      lines.forEach(function (l, i) {
        l = l.trim(); if (!l) return;
        if (type === 'word' && l[0] === '#') { theme = l.slice(1).trim(); return; }
        var parts = l.split('|').map(tidy), cols = t.cols[parts.length], raw = { type: type };
        if (!cols) { b.say(at(i + 1), 'it has ' + parts.length + (parts.length === 1 ? ' part' : ' parts') + ' but needs ' + Object.keys(t.cols).join(' or ') + ', with | between them: ' + t.shape); return; }
        var opts = [];
        cols.forEach(function (c, k) { if (/^\d$/.test(c)) opts.push(parts[k]); else raw[c] = parts[k]; });
        if (opts.length) raw[type === 'quiz' ? 'choices' : 'options'] = opts;
        if (type === 'word') raw.theme = theme;
        b.add(raw, at(i + 1));
      });
      return b;
    }
    var o = null, start = 0;
    var done = function () { if (o) { if (o.bad) b.say(at(o.bad[0]), o.bad[1]); else b.add(o, at(start)); } o = null; };
    lines.forEach(function (l, i) {
      l = l.trim(); if (!l) return;
      if (l[0] === '=') { done(); start = i + 1; o = { type: type, title: l.slice(1).trim(), paras: [], words: [], questions: [], prompt: '' }; return; }
      if (!o) { if (!b.lost) { b.lost = true; b.say(at(i + 1), 'a ' + t.one + ' must begin with a line such as "= The Title"'); } return; }
      var mark = l.slice(0, 2), rest = l.slice(2).trim();
      if (mark === 'W ') { var w = rest.split('|'); if (w.length !== 2) o.bad = o.bad || [i + 1, 'a "W " line needs a word and its meaning, with one | between them']; o.words.push(w); }
      else if (mark === 'Q ') { var q = rest.split('|'); if (q.length !== 5) o.bad = o.bad || [i + 1, 'a "Q " line has ' + q.length + ' parts but needs 5: question | right answer | wrong | wrong | why']; o.questions.push(q); }
      else if (mark === '? ') o.prompt = rest;
      else if (mark === '> ' && type === 'tale') o.moral = rest;
      else if (mark === '@ ' && type === 'tale') { var a = rest.split('|'); o.from = a[0]; o.level = a[1] === undefined ? 3 : Number(a[1]); }
      else o.paras.push(l);
    });
    done();
    return b;
  }

  /* Reads a whole pack: a .json file's text, or an object. Returns { name, year, items, problems }. */
  function read(source, taken) {
    var o = source, b = basket(taken), out;
    if (typeof source === 'string') { try { o = JSON.parse(source.replace(/^\ufeff/, '')); } catch (e) { o = null; } }
    if (!isObj(o)) b.say('This file', 'it is not a pack. It could not be read as JSON');
    else if (o.app === 'wonder-farm') { b.say('This file', 'it is a whole backup, not a pack. Use "Restore backup" for it'); o = {}; }
    o = isObj(o) ? o : {};
    list(o.items).forEach(function (raw, i) { b.add(raw, 'Item ' + (i + 1)); });
    if (isObj(o.text)) Object.keys(o.text).forEach(function (type) {
      var r = parse(type, o.text[type], taken, kind(type) ? kind(type).name : 'Text');
      b.problems = b.problems.concat(r.problems);
      r.items.forEach(function (item) { b.add(item, TYPES[type].name + ' "' + item[TYPES[type].key].slice(0, 30) + '"'); });
    });
    if (!b.items.length && !b.problems.length) b.say('This file', 'there is nothing in it to add');
    out = { name: tidy(o.name).slice(0, 60) || 'New pack', year: WF.YEARS.indexOf(o.year) > -1 ? o.year : 3, items: b.items, problems: b.problems };
    return out;
  }

  /* Used when loading a save or a backup: keeps every valid item and quietly drops the rest. */
  function clean(all) {
    var ids = {};
    return list(all).filter(isObj).slice(0, MAX.packs).map(function (k, n) {
      var id = typeof k.id === 'string' && /^[a-z0-9-]{1,40}$/.test(k.id) && !ids[k.id] ? k.id : 'pack-' + n + '-' + hash(tidy(k.name) + n), b = basket();
      ids[id] = 1;
      list(k.items).forEach(function (raw) { b.add(raw, 'item'); });
      return { id: id, name: tidy(k.name).slice(0, 60) || 'Pack', on: k.on !== false, by: k.by === 'child' ? 'child' : '', year: WF.YEARS.indexOf(k.year) > -1 ? k.year : 3, made: /^\d{4}-\d\d-\d\d$/.test(k.made) ? k.made : '', items: b.items };
    });
  }

  /* Joins the packs that are switched on, for the year chosen in Grown-ups, into one list for each kind of content. */
  function gather(all, year) {
    var out = {}; Object.keys(TYPES).forEach(function (t) { out[t] = []; });
    var seen = {};
    all.forEach(function (k) {
      if (!k.on || k.year > (year || 3)) return;
      k.items.forEach(function (i) { if (seen[i.id]) return; seen[i.id] = 1; out[i.type].push(Object.assign({ pack: k.name }, i)); });
    });
    return out;
  }

  WF.packs = {
    TYPES: TYPES, MAX: MAX, check: check, parse: parse, read: read, clean: clean, gather: gather,
    /* Every id in use, with the name of its pack. Leave one pack out when checking a change to that pack. */
    taken: function (all, except) { var t = {}; all.forEach(function (k) { if (k.id !== except) k.items.forEach(function (i) { t[i.id] = k.name; }); }); return t; },
    /* "3 wonders, 1 quiz card" */
    count: function (items) {
      return Object.keys(TYPES).map(function (t) { var n = items.filter(function (i) { return i.type === t; }).length; return n ? n + ' ' + (n === 1 ? TYPES[t].one : TYPES[t].many) : ''; }).filter(Boolean).join(', ') || 'nothing yet';
    },
    /* The text of a .json file for one pack, ready to share with another device. */
    toJson: function (k) { return JSON.stringify({ app: 'wonder-farm-pack', format: 1, name: k.name, year: k.year, items: k.items }, null, 1); },
    /* The pack that holds the cards made in Make Your Own. It is created the first time it is needed. */
    mine: function (p) {
      var k = p.customPacks.filter(function (x) { return x.by === 'child'; })[0];
      if (!k) { k = { id: 'made-by-me', name: 'Made by me', on: true, by: 'child', year: 3, made: WF.today(), items: [] }; p.customPacks.push(k); }
      return k;
    }
  };

  /* For content files added to the js folder later, such as js/stories-y4.js. test.html fails if one of them has a problem. */
  WF.registered = [];
  WF.registerPack = function (o) {
    var r = read(o, WF.packs.taken(WF.registered)), id = tidy(o && o.id).toLowerCase();
    r.id = /^[a-z0-9-]{1,40}$/.test(id) ? id : 'file-' + (WF.registered.length + 1); r.on = true;
    WF.registered.push(r);
    if (r.problems.length && root.console) console.warn('Wonder Farm pack "' + r.name + '": ' + r.problems.join(' '));
    return r;
  };
})(typeof window !== 'undefined' ? window : globalThis);
