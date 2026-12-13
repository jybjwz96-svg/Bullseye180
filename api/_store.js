/* Gedeelde opslag-helper voor de beheerpagina en klikstatistieken.
   Werkt met Upstash Redis (Vercel → Storage → Upstash for Redis → koppelen aan bullseye180).
   Vercel zet dan automatisch BULLSEYE180_KV_REST_API_URL/_TOKEN (of KV_REST_API_URL/_TOKEN, UPSTASH_REDIS_REST_URL/_TOKEN). */
const E = process.env;
const URL_ = E.BULLSEYE180_KV_REST_API_URL || E.KV_REST_API_URL || E.UPSTASH_REDIS_REST_URL || '';
const TOKEN = E.BULLSEYE180_KV_REST_API_TOKEN || E.KV_REST_API_TOKEN || E.UPSTASH_REDIS_REST_TOKEN || '';

exports.ready = () => !!(URL_ && TOKEN);
async function post(path, body) {
  const r = await fetch(URL_.replace(/\/$/, '') + path, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || 'Opslag gaf fout ' + r.status);
  return j;
}
exports.cmd = async (...args) => (await post('', args)).result;
exports.pipe = async cmds => (await post('/pipeline', cmds)).map(x => { if (x.error) throw new Error(x.error); return x.result; });
exports.body = req => {
  const b = req.body;
  if (!b) return {};
  if (typeof b === 'object' && !Buffer.isBuffer(b)) return b;
  try { return JSON.parse(String(b)); } catch (e) { return {}; }
};
exports.hashToObj = arr => { const o = {}; for (let i = 0; i + 1 < (arr || []).length; i += 2) o[arr[i]] = +arr[i + 1] || 0; return o; };
