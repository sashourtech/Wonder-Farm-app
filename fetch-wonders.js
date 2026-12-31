/* Collects titles and links of Curious Kids articles (The Conversation, written by academics for children).
   Only the title, date and link are saved; the article is read on the publisher's own site. Run by GitHub each week.
   The network is used only when this file is run directly, so the filters can be loaded and checked on their own. */
const fs = require('fs');
const BASE = 'https://theconversation.com/topics/curious-kids-36782/articles.atom';

/* Room to grow. Each of these should stay off until a grown-up switches it on, like "Ask the experts" (p.library in js/app.js).
   Region: give items a short tag, for example r: 'uk', in run() below, and treat items without one as suitable everywhere.
   Approval queue: save new titles with ok: false in run(), and let Grown-ups say yes or no before they are shown.
   More feeds, such as public-domain folk tales: check the licence, save to a separate file through filterItems(),
   and give the feed its own switch and its own web address check in js/app.js. */

/* Subjects too heavy or too old for Year 3. Whole words only, in any case; \w* also catches longer forms of a word. */
const BLOCK = new RegExp('\\b(' + [
  /war|wars|kill\w*|murder\w*|gun|guns|shoot\w*|nazi\w*|holocaust|slave\w*|terror\w*|abuse|suicide|dead|death|die[sd]?|dying|zombie|apocalypse/,
  /invad\w*|putin|ukraine|russia|ussr|communist\w*/,
  /election|president|republican|democrat|income tax|brown v\.?\s*board|integration|prison\w*|sentenc\w*|jail\w*/,
  /sex|porn|sexual\w*|sexes|naked|transgender|gender|gay|lgbt\w*|puberty|pregnan\w*|periods?|babies|butt|kiss\w*|love|dating|marriage|divorce/,
  /drugs?|alcohol|beer|wine|smok\w*|vap\w*|gambl\w*|lotter\w*|nft\w*/,
  /religion|god|heaven|hell|pray\w*|ghosts?|halloween|santa|tooth fairy/,
  /cancer|covid\S*|vaccin\w*|polio|epidemiolog\w*|diarrhea|vomit|depress\w*|anxiety|anxious|adhd|cliques|bull(y|ies)/
].map(r => r.source).join('|') + ')\\b', 'i');

/* Adverts and announcements. Anything that is not a question is treated the same way. */
const PROMO = /\b(podcast|book launch|celebrate the launch|new season|british podcast awards|curious kids live)\b/i;
const isPromo = title => !title.includes('?') || PROMO.test(title);

/* The words that carry the meaning: lower case, without punctuation or common words. */
const STOP = new Set(('the a an do does did is are was were why how what can could if in on of to for we you your our my ' +
  'it that when ever really so some and or').split(' '));
const normaliseTitle = title => title.toLowerCase().replace(/['’]s\b/g, '').replace(/['’]/g, '')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter(w => w && !STOP.has(w)).join(' ');

/* The same question asked twice: identical once normalised, or at least 80% of the words shared when both have 3 or more. */
function sameQuestion(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const x = new Set(a.split(' ')), y = new Set(b.split(' '));
  if (x.size < 3 || y.size < 3) return false;
  const shared = [...x].filter(w => y.has(w)).length;
  return shared / (x.size + y.size - shared) >= 0.8;
}

/* Returns the items to keep, newest first. onRemove(item, reason, newerItem) is optional and hears about each one left out. */
function filterItems(items, onRemove = () => {}) {
  const kept = [];
  for (const item of [...items].sort((a, b) => b.d.localeCompare(a.d))) {
    if (BLOCK.test(item.t)) { onRemove(item, 'blocked'); continue; }
    if (isPromo(item.t)) { onRemove(item, 'promo'); continue; }
    const words = normaliseTitle(item.t), newer = kept.find(k => sameQuestion(k.words, words));
    if (newer) onRemove(item, 'duplicate', newer.item); else kept.push({ item, words });
  }
  return kept.map(k => k.item);
}

/* Turns codes such as &#8217; or &#x2019; into characters. Numbers that are not real characters are dropped. */
const fromCode = n => n > 0 && n <= 0x10FFFF && !(n >= 0xD800 && n <= 0xDFFF) ? String.fromCodePoint(n) : '';
const text = s => s.replace(/&#x([0-9a-f]+);/gi, (m, n) => fromCode(parseInt(n, 16))).replace(/&#(\d+);/g, (m, n) => fromCode(Number(n)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

async function run() {
  const old = fs.existsSync('feed.json') ? JSON.parse(fs.readFileSync('feed.json', 'utf8')).items : [];
  const map = new Map(old.map(i => [i.u, i]));
  const pages = old.length ? 2 : 30;
  for (let p = 1; p <= pages; p++) {
    const res = await fetch(BASE + '?page=' + p, { headers: { 'user-agent': 'WonderFarm/1.0 (family learning app)' }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) break;
    const entries = (await res.text()).split('<entry>').slice(1);
    if (!entries.length) break;
    for (const e of entries) {
      const u = (e.match(/<link rel="alternate" type="text\/html" href="([^"]+)"/) || [])[1];
      const t = (e.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
      const d = (e.match(/<published>(\d{4}-\d\d-\d\d)/) || [])[1];
      if (!u || !t || !d || !u.startsWith('https://theconversation.com/')) continue;
      const raw = text(t).replace(/^Curious Kids:\s*/i, ''), title = raw.charAt(0).toUpperCase() + raw.slice(1);
      map.set(u, { t: title, u, d });
    }
    await new Promise(r => setTimeout(r, 500));
  }
  const items = filterItems([...map.values()]).slice(0, 1500);
  if (!items.length) throw new Error('No items found; keeping the old list');
  if (JSON.stringify(items) !== JSON.stringify(old)) fs.writeFileSync('feed.json', JSON.stringify({ items }));
  console.log(items.length + ' questions');
}

module.exports = { BLOCK, isPromo, normaliseTitle, sameQuestion, filterItems, text };
if (require.main === module) run().catch(e => { console.error(e.message); process.exit(1); });
