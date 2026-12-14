/* ==========================================================
   Vercel-functie: haalt productfoto, directe productlink en prijs op
   via de bol Marketing Catalog API (voor bol-partners).
   Nodig in Vercel (Settings → Environment Variables):
     BOL_CLIENT_ID en BOL_CLIENT_SECRET
   (aan te maken in je bol-partneraccount: Account → Open API → Toevoegen)
   Gebruik: /api/bol?q=Winmau%20Blade%206%20dartbord
   ========================================================== */
let token = null, tokenExp = 0;

async function getToken() {
  if (token && Date.now() < tokenExp - 30000) return token;
  const id = process.env.BOL_CLIENT_ID, secret = process.env.BOL_CLIENT_SECRET;
  if (!id || !secret) { const e = new Error('bol-API nog niet ingesteld'); e.code = 503; throw e; }
  const r = await fetch('https://login.bol.com/token?grant_type=client_credentials', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(id + ':' + secret).toString('base64'), Accept: 'application/json', 'Content-Length': '0' }
  });
  if (!r.ok) { const e = new Error('inloggen bij bol mislukt (' + r.status + ')'); e.code = 502; throw e; }
  const j = await r.json();
  token = j.access_token; tokenExp = Date.now() + (j.expires_in || 299) * 1000;
  return token;
}

/* Kies uit de resultaten het product dat écht bij de zoekterm past.
   Streng: de belangrijke woorden uit de zoekterm moeten in de titel staan (korte woorden en getallen
   als heel woord), anders geen foto. Liever de eigen illustratie dan een verkeerd product. */
const STOP = new Set(['met', 'voor', 'van', 'de', 'het', 'een', 'en', 'set', 'los', 'diverse']);
const BAD = ['make-up', 'makeup', 'mascara', 'lipstick', 'oogschaduw', 'parfum', 'nagellak', 'telefoonhoes', 'hoesje', 'lingerie', 'sieraden', 'ketting', 'oorbellen', 'kinderwagen', 'hondenspeelgoed', 'puzzelboek', 'kleurboek', 'sticker'];
const stem = w => w.replace(/(jes|tjes|en|s)$/, '');
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/steel\s*tip/g, 'steeltip').replace(/soft\s*tip/g, 'softtip').replace(/t-shirt/g, 'tshirt');
function hit(t, w) {
  if (/^\d+%?$/.test(w)) return new RegExp('(^|[^0-9])' + w.replace('%', '\\s?%') + '($|[^0-9])').test(t);
  const st = stem(w);
  if (st.length <= 4) return new RegExp('(^|[^a-z])' + st + '[a-z]{0,3}($|[^a-z])').test(t);
  return t.includes(st);
}
function best(q, results) {
  const nq = norm(q);
  const words = nq.split(/[^a-z0-9%]+/).filter(w => (w.length > 2 || /^\d+$/.test(w)) && !STOP.has(w));
  const needDart = /dart/.test(nq);
  const must = words.filter(w => w !== 'darts' && w !== 'dart');
  let top = null, topScore = -1;
  results.forEach((r, i) => {
    const t = norm(r.title || '');
    if (!r.image || !r.image.url) return;
    // De productlink moet óók bij de zoekterm passen: bol geeft soms een titel die niet bij het product hoort.
    const slug = norm(decodeURIComponent(((r.url || '').match(/\/p\/([^/]+)/) || [])[1] || '').replace(/-/g, ' '));
    if (!slug) return;
    if (needDart && !/dart/.test(t)) return;
    if (BAD.some(b => (t.includes(b) || slug.includes(b)) && !nq.includes(b))) return;
    if (/schoonheid|beauty|cosmetica|verzorging/.test(slug)) return;
    const slugHits = must.filter(w => hit(slug, w)).length;
    if (must.length && slugHits < Math.ceil(must.length / 2)) return;
    const got = must.filter(w => hit(t, w)).length;
    const nums = must.filter(w => /^\d/.test(w));
    if (nums.some(w => !hit(t, w))) return;                       // gewicht/aantal moet kloppen
    if (must.length && got < (must.length >= 4 ? must.length - 1 : must.length)) return;
    const extra = ['dartbord', 'cabinet', 'kabinet', 'surround', 'dobbel', 'poker', 'bundel', 'pakket'].filter(w => t.includes(w) && !nq.includes(w)).length;
    const score = got * 3 - extra * 2.5 - i * 0.3 - t.length / 400;
    if (score > topScore) { top = r; topScore = score; }
  });
  return top;
}

module.exports = async (req, res) => {
  const q = String((req.query && req.query.q) || '').trim().slice(0, 120);
  if (!q) { res.status(400).json({ error: 'zoekterm (q) ontbreekt' }); return; }
  try {
    const t = await getToken();
    const params = new URLSearchParams({ 'search-term': q, 'country-code': 'NL', 'page-size': '24', 'include-image': 'true', 'include-offer': 'true' });
    const r = await fetch('https://api.bol.com/marketing/catalog/v1/products/search?' + params, {
      headers: { Authorization: 'Bearer ' + t, 'Accept-Language': 'nl' }
    });
    if (!r.ok) { res.status(502).json({ error: 'bol antwoordde met ' + r.status }); return; }
    const j = await r.json();
    const p = best(q, j.results || []);
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    res.status(200).json(p ? {
      ean: p.ean || '',
      title: p.title || '',
      url: p.url || '',
      image: (p.image && p.image.url) || '',
      price: (p.offer && p.offer.price) || null
    } : {});
  } catch (e) {
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    res.status(e.code || 500).json({ error: e.message });
  }
};
