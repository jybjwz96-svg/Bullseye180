/* Productdetails van bol.com voor de productpagina: specificaties, uitvoeringen, foto's,
   prijs, levertijd en beoordeling. Alles komt rechtstreeks uit de bol Marketing Catalog API;
   wat bol niet levert, tonen we niet.  Gebruik: /api/bolinfo?ean=8712345678901 */
let token = null, tokenExp = 0;
async function getToken() {
  if (token && Date.now() < tokenExp - 30000) return token;
  const id = process.env.BOL_CLIENT_ID, secret = process.env.BOL_CLIENT_SECRET;
  if (!id || !secret) { const e = new Error('bol-koppeling niet ingesteld'); e.code = 503; throw e; }
  const r = await fetch('https://login.bol.com/token?grant_type=client_credentials', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(id + ':' + secret).toString('base64'), Accept: 'application/json', 'Content-Length': '0' } });
  if (!r.ok) { const e = new Error('bol-login mislukt'); e.code = 502; throw e; }
  const j = await r.json(); token = j.access_token; tokenExp = Date.now() + (j.expires_in || 299) * 1000; return token;
}
const text = h => String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|div|h\d)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n{3,}/g, '\n\n').trim();
const val = v => Array.isArray(v) ? v.join(', ') : String(v ?? '');
module.exports = async (req, res) => {
  const ean = String((req.query && req.query.ean) || '');
  if (!/^\d{8,14}$/.test(ean)) return res.status(400).json({ error: 'ongeldige ean' });
  try {
    const t = await getToken(), H = { Authorization: 'Bearer ' + t, 'Accept-Language': 'nl' }, B = 'https://api.bol.com/marketing/catalog/v1/products/' + ean;
    const [pr, va, me] = await Promise.all([
      fetch(B + '?country-code=NL&include-specifications=true&include-offer=true&include-image=true&include-rating=true', { headers: H }),
      fetch(B + '/variants?country-code=NL', { headers: H }),
      fetch(B + '/media', { headers: H })
    ]);
    if (!pr.ok) return res.status(pr.status === 404 ? 404 : 502).json({ error: 'bol antwoordde met ' + pr.status });
    const p = await pr.json(), v = va.ok ? await va.json() : {}, m = me.ok ? await me.json() : {};
    const specs = (p.specificationGroups || []).map(g => ({ group: g.title || '', items: (g.specifications || []).map(s => ({ name: s.name || s.key || '', value: val(s.values ?? s.value) })).filter(x => x.name && x.value) })).filter(g => g.items.length);
    const variants = (v.variantGroups || []).map(g => ({ name: g.name || g.key || '', options: (g.variants || []).map(x => ({ ean: String(x.ean || ''), label: String(x.label || '') })).filter(x => x.ean && x.label) })).filter(g => g.options.length > 1);
    const images = (m.images || []).sort((a, b) => (a.order || 0) - (b.order || 0)).map(i => { const r = (i.renditions || []).filter(x => x.url && /media\.s-bol\.com/.test(x.url)).sort((a, b) => Math.abs((a.width || 0) - 600) - Math.abs((b.width || 0) - 600))[0]; return r && r.url; }).filter(Boolean).slice(0, 8);
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    res.status(200).json({
      ean, title: p.title || '', url: p.url || '',
      price: (p.offer && p.offer.price) || null, was: (p.offer && p.offer.strikethroughPrice) || null,
      delivery: (p.offer && p.offer.deliveryDescription) || '',
      rating: typeof p.rating === 'number' ? p.rating : (p.rating && p.rating.averageRating) || null,
      desc: text(p.description).slice(0, 2500),
      specs, variants, images
    });
  } catch (e) { res.setHeader('Cache-Control', 'public, s-maxage=300'); res.status(e.code || 500).json({ error: e.message }); }
};
