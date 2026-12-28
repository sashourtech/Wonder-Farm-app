/* Collects titles and links of Curious Kids articles (The Conversation, written by academics for children).
   Only the title, date and link are saved; the article is read on the publisher's own site. Run by GitHub each week. */
const fs = require('fs');
const BASE = 'https://theconversation.com/topics/curious-kids-36782/articles.atom';
const BLOCK = /\b(war|wars|sex|porn|drugs?|alcohol|smok\w*|vap\w*|kill\w*|murder\w*|suicide|dead|death|die[sd]?|dying|gun|guns|shoot\w*|nazi\w*|holocaust|slave\w*|terror\w*|abuse|cancer|butt|puberty|pregnan\w*|periods?|religion|god|heaven|hell|election|president|ghosts?|transgender|gender|gay|lgbt\w*|sexual\w*|sexes|babies|puberty|kiss\w*|love|dating|marriage|divorce|cliques|covid\S*|vaccin\w*|depress\w*|anxiety|anxious|adhd|halloween|santa|tooth fairy|beer|wine|gambl\w*|lotter\w*)\b/i;
const text = s => s.replace(/&#(\d+);/g, (m, n) => String.fromCharCode(n)).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
(async () => {
  const old = fs.existsSync('feed.json') ? JSON.parse(fs.readFileSync('feed.json', 'utf8')).items : [];
  const map = new Map(old.map(i => [i.u, i]));
  const pages = old.length ? 2 : 30;
  for (let p = 1; p <= pages; p++) {
    const res = await fetch(BASE + '?page=' + p, { headers: { 'user-agent': 'WonderFarm/1.0 (family learning app)' } });
    if (!res.ok) break;
    const entries = (await res.text()).split('<entry>').slice(1);
    if (!entries.length) break;
    for (const e of entries) {
      const u = (e.match(/<link rel="alternate" type="text\/html" href="([^"]+)"/) || [])[1];
      const t = (e.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
      const d = (e.match(/<published>(\d{4}-\d\d-\d\d)/) || [])[1];
      if (!u || !t || !d || !u.startsWith('https://theconversation.com/')) continue;
      const raw = text(t).replace(/^Curious Kids:\s*/i, ''), title = raw.charAt(0).toUpperCase() + raw.slice(1);
      if (!BLOCK.test(title)) map.set(u, { t: title, u, d });
    }
    await new Promise(r => setTimeout(r, 500));
  }
  const items = [...map.values()].filter(i => !BLOCK.test(i.t)).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 1500);
  if (!items.length) throw new Error('No items found; keeping the old list');
  if (JSON.stringify(items) !== JSON.stringify(old)) fs.writeFileSync('feed.json', JSON.stringify({ items }));
  console.log(items.length + ' questions');
})().catch(e => { console.error(e.message); process.exit(1); });
