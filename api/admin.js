/* Beheer-API, beveiligd met het wachtwoord in de Vercel-variabele ADMIN_PASSWORD.
   Acties (POST JSON {action}): status, get, save, stats */
const crypto = require('crypto');
const S = require('./_store');
const h = v => crypto.createHash('sha256').update(String(v)).digest();
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Alleen POST' });
  const PASS = process.env.ADMIN_PASSWORD || '';
  if (!PASS) return res.status(503).json({ error: 'no-password', store: S.ready() });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
  const failKey = 'b180:fail:' + ip;
  if (S.ready()) { try { const f = +(await S.cmd('GET', failKey)) || 0; if (f >= 10) return res.status(429).json({ error: 'Te vaak een verkeerd wachtwoord. Probeer het over 15 minuten opnieuw.' }); } catch (e) { } }
  const given = String(req.headers['x-admin-key'] || '');
  if (!given || !crypto.timingSafeEqual(h(given), h(PASS))) {
    if (S.ready()) { try { await S.pipe([['INCR', failKey], ['EXPIRE', failKey, 900]]); } catch (e) { } }
    return res.status(401).json({ error: 'Wachtwoord klopt niet' });
  }
  const b = S.body(req);
  if (b.action === 'status') return res.json({ ok: true, store: S.ready() });
  if (!S.ready()) return res.status(503).json({ error: 'no-store' });
  try {
    if (b.action === 'get') { const v = await S.cmd('GET', 'b180:content'); return res.json({ content: v ? JSON.parse(v) : {} }); }
    if (b.action === 'save') {
      const c = b.content;
      if (!c || typeof c !== 'object') return res.status(400).json({ error: 'Geen inhoud' });
      const str = JSON.stringify({ products: c.products || {}, wk: c.wk || {}, saved: new Date().toISOString() });
      if (str.length > 400000) return res.status(413).json({ error: 'Te groot' });
      const prev = await S.cmd('GET', 'b180:content');
      await S.pipe([['SET', 'b180:content:prev', prev || '{}'], ['SET', 'b180:content', str]]);
      return res.json({ ok: true, saved: JSON.parse(str).saved });
    }
    if (b.action === 'stats') {
      const [clicks, days] = await S.pipe([['HGETALL', 'b180:clicks'], ['HGETALL', 'b180:days']]);
      return res.json({ clicks: S.hashToObj(clicks), days: S.hashToObj(days) });
    }
    if (b.action === 'inbox') {
      const [msgs, news] = await S.pipe([['LRANGE', 'b180:msgs', 0, 199], ['SMEMBERS', 'b180:news']]);
      return res.json({ msgs: (msgs || []).map(m => { try { return JSON.parse(m); } catch (e) { return null; } }).filter(Boolean), news: (news || []).sort() });
    }
    if (b.action === 'delmsg') {
      const all = await S.cmd('LRANGE', 'b180:msgs', 0, 499);
      const hit = (all || []).find(m => { try { return JSON.parse(m).id === b.id; } catch (e) { return false; } });
      if (hit) await S.cmd('LREM', 'b180:msgs', 1, hit);
      return res.json({ ok: true });
    }
    if (b.action === 'delnews') { await S.cmd('SREM', 'b180:news', String(b.email || '')); return res.json({ ok: true }); }
    return res.status(400).json({ error: 'Onbekende actie' });
  } catch (e) { return res.status(500).json({ error: 'Opslag niet bereikbaar: ' + e.message }); }
};
