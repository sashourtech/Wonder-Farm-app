/* Two screens for adding content: Content packs (in Grown-ups) and Make Your Own (for the child).
   Both store cards in the same pack format, checked by js/packs.js. js/app.js passes in the small toolbox called app. */
(function (root) {
  'use strict';
  var WF = root.WF;
  /* Together the packs may use about 1.5 million characters, which leaves most of a browser's usual 5 MB free for progress. */
  var ROOM = 1500000;
  var EXAMPLES = {
    wonder: 'What if clouds were made of cotton wool?|They would soak up rain like a sponge, get heavy and sag towards the ground.|Real clouds are tiny drops of water. What else floats because it is so small?',
    fact: 'space|Venus takes longer to spin round once than to travel once round the Sun.|Venus\nanimals|An octopus has three hearts.|Octopus',
    word: '# Weather\nsnow|la neige|ثَلْج|thalj\nwind|le vent|رِيح|rih',
    story: '= The Lost Mitten\nMina dropped a red mitten on the snowy path.\nA robin tucked it into a warm nest for the night.\nW mitten|a glove with one space for all four fingers\nQ What did the robin do with the mitten?|Put it in a nest|Ate it|Threw it in a pond|The story says the robin tucked it into a warm nest.\n? What would you do if you found a lost mitten?',
    tale: '= The Fair Loaf\n@ A made-up tale in the style of old village stories|3\nTwo sisters found one loaf and both wanted the bigger half.\nTheir grandmother said, "One of you cuts and the other chooses."\nThe loaf was cut exactly in the middle.\n> Fair rules help people share.\nW loaf|bread baked in one piece\nQ Why was the loaf cut in the middle?|The cutter did not get to choose first|It was already broken|The knife was blunt|The other sister could pick the bigger piece, so equal halves were safest.\n? Where could you use this rule at home?',
    spelling: 'because|for the reason that\nisland|land with water all around it',
    quiz: 'Which planet is closest to the Sun?|Mercury|Venus|Mars|Mercury goes round the Sun faster than any other planet.\nWhat is 7 × 8?|56|54|48|64|7 groups of 8 make 56.'
  };

  WF.studio = function (app) {
    var P = WF.packs, T = P.TYPES, btn = app.btn, card = app.card, txt = app.txt, gap = app.gap, val = app.val;
    var packs = function () { return app.progress().customPacks; };
    var find = function (id) { return packs().filter(function (k) { return k.id === id; })[0]; };
    var s = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
    var picked = function (v, now) { return ' value="' + v + '"' + (String(v) === String(now) ? ' selected' : ''); };

    /* Saves after a change to the packs. If there is no room, undo() puts things back and the reason is shown. */
    function keep(undo) {
      if (app.save()) { app.addPacks(); return true; }
      if (WF.saveProblem === 'full') { undo(); app.save(); app.addPacks(); app.toast('There is no room for this. Delete a pack you no longer use, then try again.'); return false; }
      app.addPacks(); return true; /* saving is blocked, so it lasts until the page is closed. app.save() has said so. */
    }
    /* What a card is called in a list */
    var title = function (i) { return i[T[i.type].key]; };
    var detail = function (i) { return i.type === 'quiz' ? 'Right answer: ' + i.choices[i.answer - 1] : i.type === 'word' ? i.fr + ' · ' + i.ar + ' · ' + i.say : i.type === 'spelling' ? i.clue : i.type === 'wonder' ? i.what : ''; };
    /* The form below can change these. Longer items are changed by editing the text and adding it again. */
    var canEdit = function (i) { return i.type === 'quiz' || i.type === 'word' || (i.type === 'wonder' && !i.options.length); };

    function check(source) {
      var v = app.view(), r;
      if (source) r = P.read(source, P.taken(packs().concat(WF.registered)));
      else { r = P.parse(v.kind, val('ptext'), P.taken(packs().concat(WF.registered))); r.name = val('pname') || 'New pack'; r.year = +val('pyear'); if (!r.items.length && !r.problems.length) r.problems.push('Paste at least one line first.'); }
      v.found = { name: r.name, year: r.year, items: r.items, problems: r.problems, text: source ? null : val('ptext') };
    }
    function preview(f) {
      var n = f.items.length, bad = f.problems.length;
      return '<div id="checked" tabindex="-1">' + card('Check before adding', '<div role="status"><p class="big">' + (n ? P.count(f.items) + ' ready to add' : 'Nothing is ready to add yet') + '</p>' + (n ? '<p>Name: <strong' + gap(f.name) + '></strong>. Shown from Year ' + f.year + '.</p>' : '') +
        (bad ? '<p><strong>' + s(bad, 'thing needs', 'things need') + ' fixing.</strong> ' + (n ? 'You can add the good ones now, or fix these and check again.' : 'Fix these, then check again.') + '</p><ul class="problems" tabindex="0" aria-label="Things to fix">' + f.problems.slice(0, 60).map(function (x) { return '<li' + gap(x) + '></li>'; }).join('') + '</ul>' + (bad > 60 ? '<p>And ' + (bad - 60) + ' more.</p>' : '') : '') + '</div>' +
        (n ? '<details><summary>See what will be added</summary><ul>' + f.items.slice(0, 100).map(function (i) { return '<li' + gap(title(i)) + '></li>'; }).join('') + '</ul></details>' : '') +
        '<div class="row">' + (n ? btn('Add ' + s(n, 'item', 'items'), 'packAdd', undefined, 'go') : '') + btn('Cancel', 'packCancel') + '</div>') + '</div>';
    }
    function packHtml(k) {
      var v = app.view(), open = v.open === k.id;
      return '<div class="pack"><h3' + gap(k.name) + '></h3><p class="muted">' + P.count(k.items) + '. Shown from Year ' + k.year + (k.made ? '. Added ' + k.made : '') + '.' + (k.year > app.progress().yearBand ? ' <strong>Hidden for now, because the year is set to Year ' + app.progress().yearBand + '.</strong>' : '') + '</p><div class="row">' +
        app.toggle(k.on ? 'On' : 'Off', k.on, 'packSwitch', k.id).replace('<button', '<button aria-label="Show this pack: ' + (k.on ? 'on' : 'off') + '"') + btn(open ? 'Close' : 'Look inside', 'packOpen', k.id) + (k.items.length ? btn('Save as a file', 'packSave', k.id) : '') + btn(v.sure === k.id ? 'Tap again to delete' : 'Delete', 'packDelete', k.id, 'danger') + '</div>' +
        (open ? '<ul class="made">' + k.items.map(function (i) { return '<li><p><strong' + gap(title(i)) + '></strong></p>' + (detail(i) ? '<p class="muted"' + gap(detail(i)) + '></p>' : '') + '<div class="row">' + (canEdit(i) ? btn('Change', 'itemEdit', k.id + '|' + i.id) : '') + btn(v.sure === i.id ? 'Tap again to delete' : 'Delete', 'itemDelete', k.id + '|' + i.id, 'danger') + '</div></li>'; }).join('') + '</ul>' : '') + '</div>';
    }

    /* Shows the result of a check at the top of the screen, and takes the keyboard there. */
    function showFound() { app.render(false); root.scrollTo(0, 0); document.getElementById('checked').focus({ preventScroll: true }); }

    var views = {
      packs: function () {
        var v = app.view(), all = packs(), t = T[v.kind = v.kind || 'wonder'], year = v.year || app.progress().yearBand;
        return btn('← Grown-ups', 'go', 'grown') + '<h1>Content packs</h1>' + (v.found ? preview(v.found) : '') +
          card('Your packs', all.length ? all.map(packHtml).join('') : '<p class="muted">None yet. Add one below. The built-in content always stays as it is.</p>') +
          card('Add a pack by pasting text', '<label for="pname">Name of the pack</label><input id="pname" maxlength="60" autocomplete="off">' +
            '<label for="pyear">Show it from</label><select id="pyear">' + WF.YEARS.map(function (y) { return '<option' + picked(y, year) + '>Year ' + y + '</option>'; }).join('') + '</select>' +
            '<label for="pkind">What is in it?</label><select id="pkind">' + Object.keys(T).map(function (k) { return '<option' + picked(k, v.kind) + '>' + T[k].name + '</option>'; }).join('') + '</select>' +
            '<label for="ptext">Paste the text here</label><p class="muted" id="phelp">' + (t.cols ? 'One line for each ' + t.one + ': ' : 'Each ' + t.one + ' begins with ') + '<code' + gap(t.shape) + '></code></p><textarea id="ptext" class="paste" dir="auto" spellcheck="false" aria-describedby="phelp"></textarea>' +
            '<div class="row">' + btn('Check it', 'packCheck', undefined, 'go') + btn('Show me an example', 'packExample') + '</div>') +
          card('Add a pack from a file', '<p>Choose a <code>.json</code> pack made in this app or by hand. You will see what is inside before anything is added.</p><label class="file">Choose a pack file<input type="file" id="packfile" accept=".json,application/json"></label>') +
          (WF.registered.length ? card('Packs in the site files', '<p class="muted">These were added to the js folder on GitHub, so they are changed there.</p><ul>' + WF.registered.map(function (k) { return '<li>' + txt(k.name) + ': ' + P.count(k.items) + ', from Year ' + k.year + (k.problems.length ? '. ' + s(k.problems.length, 'problem', 'problems') + ': ' + txt(k.problems[0]) : '') + '</li>'; }).join('') + '</ul>') : '') +
          card('Free help', '<p>The file CONTENT_FORMAT.md, next to this app on GitHub, shows every format and has a message you can give to any free AI chat to write a pack for you. Always read a pack before your child does.</p>');
      },
      make: function () {
        var v = app.view(), mine = packs().filter(function (k) { return k.by === 'child'; })[0], edit = v.edit, kind = v.kind = edit ? edit.type : v.kind || 'wonder', e = edit || {}, x = app.extra();
        var field = function (id, label, now, more) { return '<label for="' + id + '">' + label + '</label><input id="' + id + '" autocomplete="off"' + (more || '') + (now ? gap(now) : '') + '>'; };
        var area = function (id, label, now, max) { return '<label for="' + id + '">' + label + '</label><textarea id="' + id + '" maxlength="' + max + '"' + (now ? gap(now) : '') + '></textarea>'; };
        var form = kind === 'wonder' ? field('m1', 'My question', e.q, ' maxlength="200" placeholder="What if...?"') + area('m2', 'What I think would happen', e.what, 1200) + area('m3', 'A fun note, or one more question', e.think, 600) :
          kind === 'word' ? field('m1', 'In English', e.en, ' maxlength="60"') + field('m2', 'In French', e.fr, ' maxlength="60" lang="fr"') + field('m3', 'In Arabic', e.ar, ' maxlength="60" lang="ar" dir="rtl"') + field('m4', 'How the Arabic sounds', e.say, ' maxlength="80"') :
          field('m1', 'My question', e.q, ' maxlength="300"') + '<fieldset><legend>Write 3 or 4 answers, then pick the right one</legend>' + [1, 2, 3, 4].map(function (n) {
            return '<div class="pick"><input type="radio" name="right" id="r' + n + '" value="' + n + '" aria-label="Answer ' + n + ' is right"' + ((e.answer || 1) === n ? ' checked' : '') + '><input id="c' + n + '" maxlength="160" autocomplete="off" aria-label="Answer ' + n + (n === 4 ? ', if you want one' : '') + '"' + (n === 4 ? ' placeholder="If you want one"' : '') + (e.choices && e.choices[n - 1] ? gap(e.choices[n - 1]) : '') + '></div>'; }).join('') + '</fieldset>' + field('m2', 'Why is it right? (if you know)', e.why, ' maxlength="400"');
        var NAMES = { wonder: 'A wonder card', quiz: 'A quiz question', word: 'A word in three languages' };
        return btn(v.from === 'packs' ? '← Content packs' : '← My ' + app.world().place, v.from === 'packs' ? 'packs' : 'go', v.from === 'packs' ? undefined : 'home') + '<h1>' + (edit ? 'Change a card' : 'Make Your Own') + '</h1>' +
          (edit ? '' : '<div class="row">' + Object.keys(NAMES).map(function (k) { return app.toggle(NAMES[k], k === kind, 'makeKind', k); }).join('') + '</div>') +
          card(NAMES[kind], form + '<p class="msg" id="formsay" role="status"></p><div class="row">' + btn(edit ? 'Save the change' : 'Save my card', 'makeSave', undefined, 'go') + (edit ? btn('Cancel', v.from === 'packs' ? 'packs' : 'makeKind', kind) : '') + '</div>') +
          (edit ? '' : card('My cards', mine && mine.items.length ? '<p>' + P.count(mine.items) + '. ' + (mine.on ? 'Find them in Wonder Lab, Think Lab and World Bridge.' : 'A grown-up has switched them off for now.') + '</p>' + (x.quiz.length ? btn('Play the quiz cards', 'quizCards', undefined, 'go') : '') +
            '<ul class="made">' + mine.items.slice().reverse().map(function (i) { return '<li><p><strong' + gap(title(i)) + '></strong></p><p class="muted"' + gap(detail(i)) + '></p>' + btn('Change', 'itemEdit', mine.id + '|' + i.id) + '</li>'; }).join('') + '</ul>' : '<p class="muted">Your cards will appear here. The first card each day earns 10 ' + app.world().currency.many + '.</p>'));
      }
    };

    var actions = {
      packCheck: function () { app.view().year = +val('pyear'); check(); showFound(); },
      packExample: function () { var t = document.getElementById('ptext'); if (t.value.trim() && t.value !== EXAMPLES[app.view().example]) { app.toast('Clear the box first, so nothing you wrote is lost.'); return; } t.value = EXAMPLES[app.view().kind]; app.view().example = app.view().kind; t.focus(); },
      packCancel: function () { app.view().found = null; app.render(false); },
      packAdd: function () {
        var f = app.view().found, id = 'pack-' + Date.now().toString(36);
        if (!f) return;
        if (f.text !== null && f.text !== val('ptext')) { check(); showFound(); app.toast('The text has changed, so here is a fresh check.'); return; }
        if (packs().length >= P.MAX.packs) { app.toast('There can be ' + P.MAX.packs + ' packs at most. Delete one first.'); return; }
        if (JSON.stringify(packs()).length + JSON.stringify(f.items).length > ROOM) { app.toast('That would be too much for this browser to keep. Make the pack smaller, or delete one you no longer use.'); return; }
        while (find(id)) id += 'x';
        packs().push({ id: id, name: f.name.slice(0, 60), on: true, by: '', year: f.year, made: WF.today(), items: f.items });
        if (!keep(function () { packs().pop(); })) return;
        app.toast(P.count(f.items) + ' added'); app.wipe(); app.view().found = null; app.view().open = ''; app.render(true);
      },
      packOpen: function (id) { var v = app.view(); v.open = v.open === id ? '' : id; v.sure = ''; app.render(false); },
      packSwitch: function (id) { var k = find(id); k.on = !k.on; keep(function () { k.on = !k.on; }); app.render(false); },
      packDelete: function (id) {
        var v = app.view(), all = packs(), i = all.indexOf(find(id)), gone;
        if (v.sure !== id) { v.sure = id; app.render(false); return; }
        gone = all.splice(i, 1)[0]; v.sure = ''; keep(function () { all.splice(i, 0, gone); }); app.toast('Pack deleted'); app.render(false);
      },
      packSave: function (id) {
        var k = find(id), a = document.createElement('a'), name = k.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pack';
        a.href = URL.createObjectURL(new Blob([P.toJson(k)], { type: 'application/json' })); a.download = 'wonder-farm-pack-' + name + '.json';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      },
      itemDelete: function (a) {
        var v = app.view(), x = a.split('|'), k = find(x[0]), i = k.items.map(function (o) { return o.id; }).indexOf(x[1]), gone;
        if (v.sure !== x[1]) { v.sure = x[1]; app.render(false); return; }
        gone = k.items.splice(i, 1)[0]; v.sure = ''; keep(function () { k.items.splice(i, 0, gone); }); app.toast('Card deleted'); app.render(false);
      },
      itemEdit: function (a) { var x = a.split('|'), k = find(x[0]); app.go('make', { from: app.view().name === 'packs' ? 'packs' : '', pack: x[0], edit: k.items.filter(function (i) { return i.id === x[1]; })[0] }); },
      makeKind: function (kind) { if (app.view().edit) { app.go('make', { kind: kind }); return; } app.view().kind = kind; app.wipe(); app.render(false); },
      makeSave: function () {
        var v = app.view(), old = v.edit, k = old ? find(v.pack) : P.mine(app.progress()), raw = { type: v.kind }, say = function (m) { document.getElementById('formsay').textContent = m; };
        if (old) { raw.id = old.id; if (old.theme) raw.theme = old.theme; }
        if (v.kind === 'wonder') { raw.q = val('m1'); raw.what = val('m2'); raw.think = val('m3'); }
        else if (v.kind === 'word') { raw.en = val('m1'); raw.fr = val('m2'); raw.ar = val('m3'); raw.say = val('m4'); }
        else {
          var all = [1, 2, 3, 4].map(function (n) { return val('c' + n); }), right = +document.querySelector('input[name=right]:checked').value;
          if (!all[right - 1]) { say('Nearly there: the answer you picked as right is empty.'); return; }
          raw.q = val('m1'); raw.choices = all.filter(Boolean); raw.answer = raw.choices.indexOf(all[right - 1]) + 1; raw.why = val('m2');
        }
        var r = P.check(raw), taken = r.item && P.taken(packs().concat(WF.registered))[r.item.id];
        if (r.bad) { say('Nearly there: ' + r.bad + '.'); return; }
        if (taken && !old) { say('You already have a card like that one.'); return; }
        if (!old && k.items.length >= P.MAX.items) { say('This pack is full. A grown-up can delete some cards.'); return; }
        var at = old ? k.items.indexOf(old) : k.items.length; k.items.splice(at, old ? 1 : 0, r.item);
        if (!keep(function () { k.items.splice(at, 1); if (old) k.items.splice(at, 0, old); })) return;
        if (v.from === 'packs') { app.toast('Card changed'); app.go('packs', { ok: true, open: k.id }); return; }
        var first = !old && (app.progress().days[WF.today()] || []).indexOf('make') < 0;
        app.go('make', { kind: v.kind });
        if (first) app.reward('make', 10); else app.toast(old ? 'Card changed' : 'Card saved');
      }
    };
    /* Choosing a kind of content changes the help text. Choosing a file shows what is in it. */
    document.addEventListener('change', function (e) {
      if (e.target.id === 'pkind') { app.view().kind = e.target.value; app.view().year = +val('pyear'); app.render(false); }
      if (e.target.id !== 'packfile' || !e.target.files[0]) return;
      if (e.target.files[0].size > 2 * ROOM) { app.toast('That file is too big to be a pack.'); return; }
      var r = new FileReader(), v = app.view();
      r.onload = function () { if (app.view() !== v) return; check(String(r.result)); showFound(); };
      r.readAsText(e.target.files[0]);
    });
    return { views: views, actions: actions };
  };
})(typeof window !== 'undefined' ? window : globalThis);
