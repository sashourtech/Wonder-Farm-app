/* Checks the files against each other. GitHub runs this after every change (.github/workflows/test.yml).
   To run it yourself, with Node installed: node scripts/check-repo.js
   It needs no other packages, does not use the internet and changes nothing. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const exists = f => fs.existsSync(path.join(ROOT, f));
const all = (text, re) => [...text.matchAll(re)].map(m => m[1]);
const missing = (from, other) => from.filter(x => !other.includes(x));

/* fn returns a list of problems. An empty list means all is well. */
let failed = 0;
function check(name, fn) {
  let bad;
  try { bad = fn(); } catch (e) { bad = ['it stopped with an error: ' + e.message]; }
  if (bad.length) failed++;
  console.log((bad.length ? 'FAIL ' : 'PASS ') + name + bad.slice(0, 20).map(b => '\n     - ' + b).join(''));
}

const page = read('index.html'), tests = read('test.html'), worker = read('sw.js');
const scripts = all(page, /<script src="(js\/[^"]+)"/g);
const FILES = all(worker.slice(worker.indexOf('FILES'), worker.indexOf('];')), /'\.\/([^']*)'/g);

check('index.html, sw.js and test.html list the same scripts', () => {
  const saved = FILES.filter(f => f.startsWith('js/')), tested = all(tests, /<script src="(js\/[^"]+)"/g);
  return [
    ...missing(scripts, saved).map(f => f + ' is not in FILES in sw.js, so it would not work offline'),
    ...missing(saved, scripts).map(f => f + ' is in sw.js but index.html does not load it'),
    ...missing(scripts, tested).filter(f => f !== 'js/app.js').map(f => f + ' is not loaded by test.html, so it is not checked'),
    ...missing(tested, scripts).map(f => f + ' is loaded by test.html but not by index.html'),
    ...missing(fs.readdirSync(path.join(ROOT, 'js')).map(f => 'js/' + f), scripts).map(f => f + ' is in the js folder but index.html does not load it')
  ];
});
check('index.html loads scripts in the right order, without holding up the page', () => {
  const at = f => scripts.indexOf(f), bad = [];
  if ((page.match(/<script src=/g) || []).length !== (page.match(/<script src="[^"]+" defer>/g) || []).length) bad.push('every script needs the word defer');
  if (at('js/core.js') !== 0) bad.push('js/core.js must come first');
  if (at('js/app.js') !== scripts.length - 1) bad.push('js/app.js must come last');
  if (at('js/themes.js') > at('js/farm.js')) bad.push('js/themes.js must come before js/farm.js');
  return bad;
});
check('Every file named in sw.js, index.html and the manifest exists', () => {
  const named = [...FILES.filter(Boolean), ...all(page, /(?:href|src)="([^"#:]+)"/g), ...JSON.parse(read('manifest.webmanifest')).icons.map(i => i.src)];
  return [...new Set(named)].filter(f => !exists(f)).map(f => f + ' does not exist');
});
check('sw.js keeps its own name, so other apps on the same address are left alone', () => /CACHE = 'wonder-farm-v\d+'/.test(worker) ? [] : ["CACHE should look like 'wonder-farm-v6'"]);

check('manifest.webmanifest is complete, and its icons are the size it says', () => {
  const m = JSON.parse(read('manifest.webmanifest')), bad = [];
  for (const k of ['id', 'name', 'short_name', 'start_url', 'scope', 'display', 'lang', 'description', 'icons']) if (!m[k] || !m[k].length) bad.push(k + ' is missing');
  for (const purpose of ['any', 'maskable']) if (!(m.icons || []).some(i => i.purpose === purpose)) bad.push('there is no icon with purpose ' + purpose);
  for (const i of m.icons || []) {
    if (/any/.test(i.purpose) && /maskable/.test(i.purpose)) bad.push(i.src + ' is marked both any and maskable, so Android would cut its edges off');
    const png = fs.readFileSync(path.join(ROOT, i.src)), size = png.readUInt32BE(16) + 'x' + png.readUInt32BE(20);
    if (size !== i.sizes) bad.push(i.src + ' is ' + size + ', not ' + i.sizes);
  }
  return bad;
});

check('feed.json is complete, has no repeats and passes the filter in fetch-wonders.js', () => {
  const { filterItems } = require('../fetch-wonders.js'), items = JSON.parse(read('feed.json')).items, bad = [], seen = new Set();
  if (!items.length) bad.push('it is empty');
  for (const i of items) {
    if (!i.t || !i.u || !/^\d{4}-\d\d-\d\d$/.test(i.d)) bad.push('an item needs t, u and d: ' + JSON.stringify(i).slice(0, 90));
    else if (!i.u.startsWith('https://theconversation.com/')) bad.push('this link goes somewhere else: ' + i.u);
    if (seen.has(i.u)) bad.push('this link is there twice: ' + i.u);
    seen.add(i.u);
  }
  if (!bad.length) filterItems(items, (i, why, newer) => bad.push(why + ': ' + i.t + (newer ? ' (the same as: ' + newer.t + ')' : '')));
  return bad;
});

/* The examples in the guide are read by the app's own checker, so they always work when copied. */
check('Every example in CONTENT_FORMAT.md works', () => {
  global.window = globalThis;
  for (const f of ['core', 'facts', 'packs', 'themes', 'code']) require('../js/' + f + '.js');
  const { WF } = globalThis, guide = read('CONTENT_FORMAT.md').replace(/\r/g, ''), bad = [], used = new Set();
  for (const [, kind, word, body] of guide.matchAll(/^```(\w+) ?(\w*)\n([\s\S]*?)^```$/gm)) {
    let r = null;
    if (kind === 'text' && WF.packs.TYPES[word]) { r = WF.packs.parse(word, body); used.add(word); }
    else if (kind === 'json') r = WF.packs.read(body);
    else if (kind === 'js' && word === 'pack') { new Function('WF', body)(WF); r = WF.registered[WF.registered.length - 1]; }
    else if (kind === 'js' && word === 'levels') { new Function('WF', body)(WF); r = { items: WF.code.packs, problems: WF.code.problems }; }
    else if (kind === 'js' && word === 'world') {
      const w = new Function('return ' + body.replace(/^,/, '').trim())(), farm = WF.themes[0].palette;
      r = { items: [w], problems: [...['id', 'name', 'worldTitle', 'tagline', 'currency', 'bonusLabel', 'palette'].filter(k => !w[k]).map(k => 'the world has no ' + k), ...Object.keys(w.palette).filter(k => !farm[k] && k !== 'rim').map(k => k + ' is not a colour name')] };
    }
    if (r && (!r.items.length || r.problems.length)) bad.push((word || kind) + ' example: ' + (r.problems[0] || 'nothing was found in it'));
  }
  return bad.concat(Object.keys(WF.packs.TYPES).filter(t => !used.has(t)).map(t => 'there is no example for ' + t));
});

console.log(failed ? '\n' + failed + ' FAILED' : '\nAll file checks passed');
process.exitCode = failed ? 1 : 0;
