/* Maakt sitemap.xml opnieuw aan. Gebruik: node scripts/sitemap.js
   Pas SITE aan zodra bullseye180.nl gekoppeld is. */
const fs = require('fs'), path = require('path');
const SITE = process.env.SITE || require('fs').readFileSync(path.join(__dirname, 'SITE'), 'utf8').trim();
global.window = global;
['partners', 'data', 'wk', 'gids'].forEach(f => require(path.join(__dirname, '..', 'assets', 'js', f + '.js')));
const B = global.B180;
const slug = n => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const urls = ['/', '/webshop', '/wk', '/wk/uitslagen', '/wk/programma', '/wk/ranglijst', '/wk/landen', '/dartcounter', '/over-ons', '/contact', '/faq', '/disclaimer', '/privacy']
  .concat(B.categories.map(c => '/webshop/' + c.id))
  .concat(B.products.map(p => '/product/' + p.id))
  .concat(B.wk.players.map(([n]) => '/wk/speler/' + slug(n)))
  .concat(['/gids', '/gids/begrippen', '/gids/quiz', '/gids/keuzehulp', '/gids/checkout-uitdaging'])
  .concat(B.gids.cats.map(c => '/gids/cat-' + c.id))
  .concat(B.gids.articles.map(a => '/gids/' + a.id));
const today = new Date().toISOString().slice(0, 10);
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(__dirname, '..', 'sitemap.xml'), xml);
fs.writeFileSync(path.join(__dirname, '..', 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /beheer\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(urls.length + ' URL\'s in sitemap.xml');
