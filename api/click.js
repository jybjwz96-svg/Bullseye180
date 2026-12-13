/* Telt een klik naar bol.com/Amazon. Slaat alleen product, winkel en dag op: geen persoonsgegevens. */
const S = require('./_store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!S.ready()) return res.status(204).end();
  const b = S.body(req), id = String(b.id || ''), shop = String(b.shop || '').toLowerCase();
  if (!/^[a-z0-9-]{1,90}$/.test(id) || !/^[a-z0-9 .-]{1,24}$/.test(shop)) return res.status(400).end();
  const day = new Date().toISOString().slice(0, 10);
  try {
    await S.pipe([['HINCRBY', 'b180:clicks', id + '|' + shop, 1], ['HINCRBY', 'b180:days', day + '|' + shop, 1]]);
    res.status(204).end();
  } catch (e) { res.status(204).end(); }
};
