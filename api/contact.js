/* Contactformulier en nieuwsbrief: slaat berichten en aanmeldingen op (zichtbaar in /beheer → Berichten).
   POST JSON: {type:'contact', naam, email, onderwerp, bericht} of {type:'news', email}.
   Veld 'website' is een verborgen spamval: wie dat invult, is een bot. */
const S = require('./_store');
const okMail = v => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(v);
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Alleen POST' });
  if (!S.ready()) return res.status(503).json({ error: 'Versturen lukt nu niet. Probeer het later opnieuw.' });
  const b = S.body(req);
  if (b.website) return res.status(200).json({ ok: true });
  const email = String(b.email || '').trim().toLowerCase().slice(0, 254);
  if (!okMail(email)) return res.status(400).json({ error: 'Vul een geldig e-mailadres in.' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
  try {
    const [n] = await S.pipe([['INCR', 'b180:rate:' + ip], ['EXPIRE', 'b180:rate:' + ip, 3600]]);
    if (n > 8) return res.status(429).json({ error: 'Je hebt al een paar berichten gestuurd. Probeer het over een uur opnieuw.' });
    if (b.type === 'news') { await S.cmd('SADD', 'b180:news', email); return res.json({ ok: true }); }
    const naam = String(b.naam || '').trim().slice(0, 80), bericht = String(b.bericht || '').trim().slice(0, 3000), onderwerp = String(b.onderwerp || 'Overig').slice(0, 60);
    if (!naam || !bericht) return res.status(400).json({ error: 'Vul je naam en je bericht in.' });
    const msg = JSON.stringify({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: new Date().toISOString(), naam, email, onderwerp, bericht });
    await S.pipe([['LPUSH', 'b180:msgs', msg], ['LTRIM', 'b180:msgs', 0, 499]]);
    return res.json({ ok: true });
  } catch (e) { return res.status(500).json({ error: 'Versturen lukt nu niet. Probeer het later opnieuw.' }); }
};
