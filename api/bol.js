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

/* Kies uit de resultaten het product waarvan de titel het best bij de zoekterm past.
   Resultaten zonder foto of zonder 'dart' in de titel (als de zoekterm over darts gaat) vallen af. */
const STOP = new Set(['met', 'voor', 'van', 'de', 'het', 'een', 'en']);
function best(q, results) {
  const words = q.toLowerCase().split(/[^a-z0-9à-ü%]+/).filter(w => w.length > 2 && !STOP.has(w));
  const needDart = /dart/.test(q.toLowerCase());
  let top = null, topScore = -1;
  results.forEach((r, i) => {
    const t = (r.title || '').toLowerCase();
    if (!r.image || !r.image.url) return;
    if (needDart && !/dart/.test(t)) return;
    const extra = ['dartbord', 'cabinet', 'kabinet', 'cadeau', 'surround', 'dobbel', 'poker'].filter(w => t.includes(w) && !q.toLowerCase().includes(w)).length;
    const score = words.reduce((s, w) => s + (t.includes(w) ? 2 : 0), 0) - extra * 2.5 - i * 0.3 - t.length / 400;
    if (score > topScore) { top = r; topScore = score; }
  });
  return top;
}

module.exports = async (req, res) => {
  const q = String((req.query && req.query.q) || '').trim().slice(0, 120);
  if (!q) { res.status(400).json({ error: 'zoekterm (q) ontbreekt' }); return; }
  try {
    const t = await getToken();
    const params = new URLSearchParams({ 'search-term': q, 'country-code': 'NL', 'page-size': '12', 'include-image': 'true', 'include-offer': 'true' });
    const r = await fetch('https://api.bol.com/marketing/catalog/v1/products/search?' + params, {
      headers: { Authorization: 'Bearer ' + t, 'Accept-Language': 'nl' }
    });
    if (!r.ok) { res.status(502).json({ error: 'bol antwoordde met ' + r.status }); return; }
    const j = await r.json();
    const p = best(q, j.results || []);
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    res.status(200).json(p ? {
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
