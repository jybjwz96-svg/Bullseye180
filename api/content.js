/* Openbaar: de aanpassingen uit de beheerpagina (producten en WK-uitslagen). */
const S = require('./_store');
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=15, stale-while-revalidate=60');
  if (!S.ready()) return res.status(200).send('{}');
  try { const v = await S.cmd('GET', 'b180:content'); res.status(200).send(v || '{}'); }
  catch (e) { res.setHeader('Cache-Control', 'no-store'); res.status(200).send('{}'); }
};
