/* ==========================================================
   Bullseye180.nl — app (routing, productoverzicht, WK Darts)
   ========================================================== */
(function () {
  const B = window.B180, I = B.icon, W = B.wk;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const gbp = n => '£' + n.toLocaleString('nl-NL');
  const MON = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  const DAYS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  const pad = n => String(n).padStart(2, '0');
  const today = (() => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; })();
  const pDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const fDate = (s, long) => { const d = pDate(s); return long ? `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}` : `${d.getDate()} ${MON[d.getMonth()]}`; };
  const P = Object.fromEntries(B.products.map(p => [p.id, p]));
  const CAT = Object.fromEntries(B.categories.map(c => [c.id, c]));
  const brands = [...new Set(B.products.map(p => p.brand))].filter(b => b !== 'Diverse merken').sort();
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const S = { f: null, wq: '', hubTab: 0 };

  /* ======================================================
     HEADER / FOOTER
     ====================================================== */
  const NAV = [
    { h: 'home', l: 'Home', ic: 'home' },
    { h: 'webshop', l: 'Webshop', ic: 'cart', mega: true },
    { h: 'wk', l: 'WK Darts', ic: 'trophy', dd: [['wk', 'Overzicht', 'Highlights & info', 'target'], ['wk-uitslagen', 'Uitslagen', 'Alle gespeelde partijen', 'chart'], ['wk-programma', 'Programma', 'Wie speelt wanneer', 'cal'], ['wk-landen', 'Spelers per land', 'Alle 128 deelnemers', 'users']] },
    { h: 'dartcounter', l: 'Dartcounter', ic: 'target' },
    { h: 'over-ons', l: 'Over ons', ic: 'info' },
    { h: 'contact', l: 'Contact', ic: 'mail' }
  ];
  function header() {
    const mega = `<div class="mega"><div class="wrap mega-in">
      ${B.groups.map(g => `<div><h4>${g.name}</h4><ul>${g.cats.map(id => `<li><a href="#webshop-${id}">${CAT[id].name}</a></li>`).join('')}</ul></div>`).join('')}
      <div class="mega-promo"><svg class="art" viewBox="-200 -200 400 400">${B.boardG()}</svg>
        <span class="pill gold">${B.products.length} producten</span><h4 style="font-size:24px;margin:0">${brands.join(' · ')}</h4>
        <p>Direct doorklikken naar bol.com en Amazon.</p><a class="btn btn-gold btn-sm" href="#webshop">Alle producten ${I('arrow')}</a></div>
    </div></div>`;
    const nav = NAV.map(n => {
      if (n.mega) return `<li><a class="nav-a" data-nav="webshop" href="#webshop">${I(n.ic)}${n.l}${I('chev', 'cv')}</a>${mega}</li>`;
      if (n.dd) return `<li><a class="nav-a" data-nav="wk" href="#wk">${I(n.ic)}${n.l}${I('chev', 'cv')}</a><div class="dd">${n.dd.map(([h, l, s, ic]) => `<a href="#${h}">${I(ic)}<span>${l}<small>${s}</small></span></a>`).join('')}</div></li>`;
      return `<li><a class="nav-a" data-nav="${n.h}" href="#${n.h}">${I(n.ic)}${n.l}</a></li>`;
    }).join('');
    $('#hdr').innerHTML = `<div class="wrap hdr-in">
      <a class="logo" href="#home" aria-label="Bullseye180.nl home">${B.logoHtml()}</a>
      <ul class="nav">${nav}</ul>
      <div class="hdr-tools">
        <button class="ibtn" data-a="msearch" aria-label="Zoeken">${I('search')}</button>
        <button class="ibtn only-m" data-a="menu" aria-label="Menu">${I('menu')}</button>
      </div></div>
      <div class="wrap msearch"><div class="search" role="search">${I('search')}<label class="sr" for="q">Zoeken</label>
        <input id="q" type="search" placeholder="Zoek pijlen, merken, spelers…" autocomplete="off" data-search><div class="sugg" role="listbox"></div></div></div>
      <div class="dr"></div>`;
    $('#mnavp').innerHTML = `<div class="panel-h"><a class="logo" href="#home">${B.logoHtml(false)}</a><button class="ibtn" data-a="close" aria-label="Sluiten">${I('x')}</button></div>
      <nav class="mnav"><a href="#home">Home</a>
      <details><summary>Webshop ${I('chev')}</summary><div class="sub"><a href="#webshop">Alle producten</a>${B.categories.map(c => `<a href="#webshop-${c.id}">${c.name}</a>`).join('')}</div></details>
      <details open><summary>WK Darts 2027 ${I('chev')}</summary><div class="sub"><a href="#wk">Overzicht</a><a href="#wk-uitslagen">Uitslagen</a><a href="#wk-programma">Programma</a><a href="#wk-landen">Spelers per land</a></div></details>
      <a href="#dartcounter">Dartcounter</a><a href="#over-ons">Over ons</a><a href="#contact">Contact</a></nav>`;
  }
  function footer() {
    $('#ftr').innerHTML = `<div class="dr"></div><footer class="ftr"><div class="wrap">
      <div class="ftr-grid">
        <div class="about"><a class="logo" href="#home">${B.logoHtml()}</a>
          <p>Dartartikelen van topmerken op één plek, plus alles over het WK Darts. Je bestelt direct bij bol.com of Amazon.</p></div>
        <div><h4>Webshop</h4><ul>${['dartpijlen', 'dartborden', 'score', 'kleding', 'feest', 'cadeaus'].map(id => `<li><a href="#webshop-${id}">${CAT[id].name}</a></li>`).join('')}<li><a href="#webshop">Alle categorieën</a></li></ul></div>
        <div><h4>WK Darts</h4><ul><li><a href="#wk">Overzicht</a></li><li><a href="#wk-uitslagen">Uitslagen</a></li><li><a href="#wk-programma">Programma</a></li><li><a href="#wk-landen">Spelers per land</a></li></ul></div>
        <div><h4>Bullseye180</h4><ul><li><a href="#dartcounter">Dartcounter</a></li><li><a href="#over-ons">Over ons</a></li><li><a href="#contact">Contact</a></li><li><a href="#faq">Veelgestelde vragen</a></li></ul></div>
        <div class="news"><h4>Nieuwsbrief</h4><p class="mute" style="font-size:15px">Nieuwe producten en WK-updates als eerste in je inbox.</p>
          <form class="nl" data-form="news" novalidate><label class="sr" for="nlmail">E-mailadres</label><input id="nlmail" type="email" placeholder="jouw@email.nl" required><button class="btn btn-gold" type="submit">Aanmelden</button></form>
          <div class="nl-msg" aria-live="polite"></div></div>
      </div>
      <div class="ftr-bot"><span>© ${new Date().getFullYear()} Bullseye180.nl</span><nav><a href="#disclaimer">Disclaimer</a><a href="#privacy">Privacy</a></nav></div>
    </div></footer>`;
  }

  /* ======================================================
     BOUWSTENEN
     ====================================================== */
  const crumb = items => `<nav class="crumb" aria-label="Kruimelpad">${items.map((it, i) => i < items.length - 1 ? `<a href="#${it[0]}">${esc(it[1])}</a>${I('chevR')}` : `<span>${esc(it[1])}</span>`).join('')}</nav>`;
  const phead = (title, sub, crumbs, extra = '') => `<section class="phead"><svg class="wm" viewBox="-210 -210 420 420" aria-hidden="true">${B.boardG({ nums: false })}</svg><div class="wrap">${crumbs ? crumb(crumbs) : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</div></section>`;
  const shopBtns = (p, big) => `<div class="shopb ${big ? 'big' : ''}">
      <a class="sb bol" href="${B.shops.bol(p.q)}" target="_blank" rel="noopener nofollow sponsored" aria-label="${esc(p.name)} bekijken op bol.com">${big ? 'Bekijk op ' : ''}bol.com ${I('arrow')}</a>
      <a class="sb amz" href="${B.shops.amazon(p.q)}" target="_blank" rel="noopener nofollow sponsored" aria-label="${esc(p.name)} bekijken op Amazon">${big ? 'Bekijk op ' : ''}Amazon ${I('arrow')}</a>
      ${B.shops.extra(p.cat).map(x => `<a class="sb ex" style="background:${esc(x.color || '#374151')}" href="${esc(x.url(p.q))}" target="_blank" rel="noopener nofollow sponsored">${big ? 'Bekijk bij ' : ''}${esc(x.name)} ${I('arrow')}</a>`).join('')}</div>`;
  const chips = p => [p.type, p.player && 'Speler: ' + p.player].filter(Boolean);
  function pcard(p) {
    return `<article class="pcard" data-q="${esc(p.q)}" data-name="${esc(p.name)}"><a class="pimg" href="#product-${p.id}" aria-label="${esc(p.brand + ' ' + p.name)}">${B.productArt(p)}${p.tag ? `<span class="ptag ${p.tag === 'WK-favoriet' ? '' : 'new'}">${esc(p.tag)}</span>` : ''}</a>
      <div class="pbody"><span class="pbrand">${esc(p.brand)}</span><a class="pname" href="#product-${p.id}">${esc(p.name)}</a>
      <div class="pspec">${chips(p).map(s => `<span>${esc(s)}</span>`).join('')}</div><span class="bolprice"></span>${shopBtns(p)}</div></article>`;
  }
  const seedSplit = n => { const m = /^\((\d+)\)\s*(.*)$/.exec(n); return m ? [m[2], m[1]] : [n, '']; };
  const pname = n => { const [nm, sd] = seedSplit(n); return `${esc(nm)}${sd ? `<sup>${sd}</sup>` : ''}`; };
  const played = m => m.length > 2;
  function mrow(m) {
    if (!played(m)) return `<div class="mrow up"><span class="t r">${pname(m[0])}</span><span class="sc vs">vs</span><span class="t">${pname(m[1])}</span></div>`;
    const hw = m[2] > m[3];
    return `<div class="mrow"><span class="t r ${hw ? 'w' : 'l'}">${pname(m[0])}</span><span class="sc"><b class="${hw ? 'w' : ''}">${m[2]}</b><i>–</i><b class="${hw ? '' : 'w'}">${m[3]}</b></span><span class="t ${hw ? 'l' : 'w'}">${pname(m[1])}</span></div>`;
  }
  const sessPlayed = s => s.m.every(played);
  const sessLabel = s => {
    if (sessPlayed(s) || s.date !== today) return '';
    const [h, mi] = s.time.split(':').map(Number), now = new Date();
    return now.getHours() * 60 + now.getMinutes() >= h * 60 + mi ? '<span class="pill live"><i class="dot"></i>Nu bezig</span>' : '<span class="pill gold">Vandaag</span>';
  };
  const sessHead = s => `<div class="sess-h"><div><b>${fDate(s.date, true)}</b><span>${s.time === '13:30' ? 'Middagsessie' : 'Avondsessie'} · ${s.time} uur · ${s.round}</span></div>${sessLabel(s)}</div>`;
  const sessCard = s => `<article class="sess">${sessHead(s)}${s.m.map(mrow).join('')}</article>`;
  const playedSessions = () => W.sessions.filter(s => s.m.some(played)).slice().reverse();
  const upcomingSessions = () => W.sessions.filter(s => !sessPlayed(s));
  const updatedTxt = () => { const [d, t] = W.updated.split('T'); return `Bijgewerkt op ${fDate(d, true)} om ${t} uur. ${W.sources}.`; };
  const wkNav = on => `<div class="subnav">${[['wk', 'Overzicht', 'target'], ['wk-uitslagen', 'Uitslagen', 'chart'], ['wk-programma', 'Programma', 'cal'], ['wk-landen', 'Landen', 'users']].map(([h, l, ic]) => `<a href="#${h}" class="${on === h ? 'on' : ''}">${I(ic)}${l}</a>`).join('')}</div>`;
  const wkFacts = () => `<div class="facts">${[['cal', 'Data', W.dates], ['pin', 'Locatie', W.venue], ['trophy', 'Titelverdediger', W.champion], ['euro', 'Prijzengeld', gbp(W.prizeTotal) + ' totaal']].map(([ic, k, v]) => `<div>${I(ic)}<span>${k}<b>${esc(v)}</b></span></div>`).join('')}</div>`;

  /* ======================================================
     HOME
     ====================================================== */
  function pageHome() {
    const last = playedSessions().slice(0, 2).flatMap(s => s.m.filter(played).map(m => [m, s])).slice(0, 5);
    const next = upcomingSessions()[0];
    const featured = ['target-luke-littler-steeltip-darts', 'winmau-michael-van-gerwen-darts', 'winmau-blade-6-dartbord', 'darts-scoreblok', 'dartshirt-heren', 'target-corona-vision-led-verlichting', 'opblaasbaar-kostuum', 'darts-mok'].map(id => P[id]).filter(Boolean);
    const tabs = ['Uitslagen', 'Programma', 'Opvallend'];
    return `
    <section class="hero"><div class="hero-img" role="img" aria-label="Drie gouden dartpijlen in de bull van een dartbord, met publiek in een arena"></div><div class="hero-fx">${B.heroFx()}</div>
      <div class="wrap hero-in">
        <h1><span class="st">Alles voor jouw</span><span class="gt">volgende 180!</span></h1>
        <p class="sub">Dartartikelen van topmerken en alles over het WK Darts 2027.</p>
        <div class="hero-cta"><a class="btn btn-gold btn-lg" href="#webshop">${I('cart')} Shop nu ${I('arrow')}</a><a class="btn btn-ghost btn-lg" href="#wk">${I('trophy')} Volg het WK</a></div>
      </div></section>
    <div class="dr"></div>
    <section class="usp"><div class="wrap usp-in">
      ${[['tag', 'Topmerken', 'Target, Winmau, Red Dragon e.a.'], ['shield', 'Vertrouwd bestellen', 'Direct via bol.com of Amazon'], ['trophy', 'WK Darts 2027', 'Uitslagen & programma'], ['target', 'Gratis dartcounter', 'Ook voor je livestream']]
        .map(([ic, b, s]) => `<div class="usp-i"><span class="ic">${I(ic)}</span><div><b>${b}</b><span>${s}</span></div></div>`).join('')}
    </div></section>
    <div class="dr"></div>

    <section class="sec cats-sec"><div class="wrap">
      <div class="cats">${['dartpijlen', 'flights', 'shafts', 'dartborden', 'kleding'].map(id => CAT[id]).map(c => `<a class="cat" href="#webshop-${c.id}" aria-label="${c.name}: ${c.blurb}"><div class="art">${B.catArt(c.id)}</div><h3>${c.name.split(' ')[0]} ${I('arrow')}</h3></a>`).join('')}</div>
      <h2 class="more-h">Alles voor de darter</h2>
      <div class="tiles">${B.categories.filter(c => !['dartpijlen', 'flights', 'shafts', 'dartborden', 'kleding'].includes(c.id)).map(c => `<a class="tile" href="#webshop-${c.id}"><span class="ti">${B.catArt(c.id)}</span><span><b>${c.name}</b><small>${c.blurb}</small></span></a>`).join('')}</div>
    </div></section>

    <section class="ctr-promo"><div class="wrap ctr-promo-in">
      <div><span class="pill gold">Nieuw · gratis</span><h2>De Bullseye180 <span class="gt">dartcounter</span></h2>
        <p>Tel af vanaf 501, zie direct je finish en houd gemiddelden en 180's bij. Met streammodus en greenscreen voor je livestream.</p>
        <a class="btn btn-gold btn-lg" href="#dartcounter">${I('target')} Start de dartcounter</a></div>
      <div class="ctr-demo" aria-hidden="true"><div class="cp on"><div class="cp-h"><span class="cp-n"><i class="throw"></i>Jij</span><span class="cp-ls"><b>2</b><small>legs</small></span></div><div class="cp-rem">121</div><div class="cp-co">${B.checkout(121).join(' · ')}</div><div class="cp-st"><span>Gem. <b>87,40</b></span></div></div></div>
    </div></section>

    <section class="promo">
      <div class="p1"><div class="in">${B.trophy}<div><h2>WK Darts <span class="gt">2027</span></h2><p>Volg alle uitslagen en het programma vanuit Ally Pally!</p><a class="btn btn-gold" href="#wk">Naar het WK ${I('arrow')}</a></div></div></div>
      <div class="p2"><div class="slg"><span class="st">Jouw darts.</span><span class="gt">Onze passie.</span></div>${B.promoBoard()}</div>
    </section>

    <section class="sec hub"><div class="wrap">
      <div class="sec-head"><div><h2>WK Darts <span class="gr">live</span></h2><p>${esc(W.dates)} in ${esc(W.venue)}.</p></div><a class="link" href="#wk">Alles over het WK ${I('arrow')}</a></div>
      <div class="hub-tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" class="${i === S.hubTab ? 'on' : ''}" data-a="hubtab" data-i="${i}">${t}</button>`).join('')}</div>
      <div class="hub-grid">
        <article class="card ${S.hubTab === 0 ? 'on' : ''}"><div class="card-h"><h3>${I('chart')}Laatste uitslagen</h3></div>
          ${last.map(([m, s]) => `<div class="mini">${mrow(m)}<span class="md">${fDate(s.date)} · ${s.round}</span></div>`).join('')}
          <div class="foot"><a class="btn btn-line btn-sm btn-block" href="#wk-uitslagen">Alle uitslagen</a></div></article>
        <article class="card ${S.hubTab === 1 ? 'on' : ''}"><div class="card-h"><h3>${I('cal')}Volgende sessie</h3>${next ? sessLabel(next) : ''}</div>
          ${next ? `<p class="mute" style="margin:-6px 0 8px;font-size:14px">${fDate(next.date, true)} · ${next.time} uur · ${next.round}</p>${next.m.map(mrow).join('')}` : '<p class="mute">Het toernooi is afgelopen.</p>'}
          <div class="foot"><a class="btn btn-gold btn-sm btn-block" href="#wk-programma">Volledig programma ${I('arrow')}</a></div></article>
        <article class="card ${S.hubTab === 2 ? 'on' : ''}"><div class="card-h"><h3>${I('target')}Opvallend</h3></div>
          <ul class="notes">${W.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
          <div class="hf"><b>${gbp(W.prize[0][1])}</b><span>voor de wereldkampioen<br><span class="mute">${gbp(W.prizeTotal)} totaal prijzengeld</span></span></div></article>
      </div>
      <p class="sample">${updatedTxt()}</p>
    </div></section>

    <section class="sec"><div class="wrap">
      <div class="sec-head"><div><h2>Populair</h2><p>De darts van de WK-sterren en de beste borden.</p></div><a class="link" href="#webshop">Bekijk alles ${I('arrow')}</a></div>
      <div class="pgrid four">${featured.map(pcard).join('')}</div>
    </div></section>`;
  }

  /* ======================================================
     WEBSHOP (productoverzicht met bol/Amazon-links)
     ====================================================== */
  function newFilters(cat, extras) {
    const f = { cat, b: new Set(), t: new Set(), sort: 'pop' };
    extras.forEach(x => { if (x.startsWith('b-')) { const b = brands.find(b => slug(b) === x.slice(2)); if (b) f.b.add(b); } });
    return f;
  }
  const scope = () => B.products.filter(p => !S.f.cat || p.cat === S.f.cat);
  function applyF(list) {
    const f = S.f, r = list.filter(p => (!f.b.size || f.b.has(p.brand)) && (!f.t.size || f.t.has(p.type)));
    if (f.sort === 'az') return r.sort((a, b) => (a.brand + a.name).localeCompare(b.brand + b.name));
    if (f.sort === 'player') return r.sort((a, b) => !!b.player - !!a.player);
    return r;
  }
  function filterHtml() {
    const sc = scope(), f = S.f;
    const grp = (title, key, vals, field) => vals.length > 1 ? `<div class="fgroup"><h4>${title}</h4><div class="opts">${vals.map(v => `<label class="chk"><input type="checkbox" data-f="${key}" value="${esc(v)}" ${f[key].has(v) ? 'checked' : ''}><span>${esc(v)}</span><span class="n">${sc.filter(p => p[field] === v).length}</span></label>`).join('')}</div></div>` : '';
    const uniq = k => [...new Set(sc.map(p => p[k]))].sort();
    return grp('Merk', 'b', uniq('brand'), 'brand') + grp('Type', 't', uniq('type'), 'type')
      + `<div class="fgroup"><p class="note">Prijzen en voorraad zie je bij bol.com en Amazon.</p></div>`;
  }
  function renderGrid() {
    const list = applyF(scope());
    $('#pgrid').innerHTML = list.length ? list.map(pcard).join('') : `<div class="empty"><h3>Geen producten gevonden</h3><p>Pas je filters aan.</p><button class="btn btn-gold" data-a="clearf">Wis filters</button></div>`;
    $('#pcount').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'product' : 'producten'}`;
    enhance();
    const c = [...S.f.b].map(v => ['b', v]).concat([...S.f.t].map(v => ['t', v]));
    $('#chips').innerHTML = c.map(([k, v]) => `<button class="chip" data-a="unf" data-k="${k}" data-v="${esc(v)}">${esc(v)} ${I('x')}</button>`).join('') + (c.length ? `<button class="chip clear" data-a="clearf">Wis alle filters</button>` : '');
    const fc = $('#fcount'); if (fc) fc.textContent = c.length ? `(${c.length})` : '';
    $('#fsApply') && ($('#fsApply').textContent = `Toon ${list.length} producten`);
  }
  function pageShop(cat, extras) {
    S.f = newFilters(cat, extras);
    const c = CAT[cat];
    return phead(c ? c.name : 'Webshop', c ? c.blurb + '. Klik door naar bol.com of Amazon om te bestellen.' : 'Topmerken op één plek. Je bestelt direct bij bol.com of Amazon.', [['home', 'Home'], ['webshop', 'Webshop']].concat(c ? [['', c.name]] : []),
      `<div class="subnav scrollx"><a href="#webshop" class="${!cat ? 'on' : ''}">Alles</a>${B.categories.map(x => `<a href="#webshop-${x.id}" class="${cat === x.id ? 'on' : ''}">${x.name}</a>`).join('')}</div>`)
      + `<div class="wrap shop"><aside class="filters" aria-label="Filters" data-fwrap>${filterHtml()}</aside>
      <section><div class="tbar"><span class="cnt" id="pcount"></span><div class="r">
        <button class="btn btn-line btn-sm fbtn" data-a="fopen">${I('filter')} Filters <span id="fcount"></span></button>
        <label class="sr" for="sort">Sorteren</label><select class="sel" id="sort" data-sort>${[['pop', 'Aanbevolen'], ['az', 'Merk A–Z'], ['player', 'Spelerssets eerst']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></div></div>
        <div class="chips" id="chips"></div><div class="pgrid" id="pgrid"></div></section></div>`;
  }
  function pageProduct(id) {
    const p = P[id]; if (!p) return page404();
    const c = CAT[p.cat], rel = B.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const rows = [['Merk', p.brand], ['Categorie', c.name], ['Type', p.type], ['Speler', p.player]].filter(r => r[1]);
    return `<div class="wrap" style="padding-top:24px">${crumb([['home', 'Home'], ['webshop', 'Webshop'], ['webshop-' + c.id, c.name], ['', p.name]])}</div>
    <div class="wrap pdp" data-q="${esc(p.q)}" data-name="${esc(p.name)}"><div><div class="pdp-img">${B.productArt(p)}</div></div>
      <div class="pdp-info"><span class="pill">${esc(p.brand)}</span>${p.tag ? ` <span class="pill ${p.tag === 'WK-favoriet' ? 'live' : 'gold'}">${esc(p.tag)}</span>` : ''}
        <h1>${esc(p.name)}</h1>
        <span class="bolprice big"></span>
        <p class="pdp-desc">${esc(p.desc)}</p>
        ${shopBtns(p, true)}
        <p class="note" style="margin-top:12px">Je komt op de zoekresultaten van de winkel. Daar zie je de actuele prijs, de gewichten en de levertijd. Bullseye180 verkoopt zelf niet.</p>
        <table class="spec-t"><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
        <div class="perks" style="margin-top:22px"><div>${I('chat')}Twijfel over gewicht of grip? <a class="link" href="#contact">Vraag advies</a></div></div>
      </div></div>
    ${rel.length ? `<section class="related"><div class="wrap"><div class="sec-head"><h2>Ook interessant</h2></div><div class="pgrid four">${rel.map(pcard).join('')}</div></div></section>` : ''}`;
  }

  /* ======================================================
     WK DARTS
     ====================================================== */
  function pageWK() {
    const last = playedSessions()[0], next = upcomingSessions().slice(0, 2);
    const max = W.prize[0][1];
    return phead('WK Darts <span class="gt">2027</span>', 'Het PDC World Darts Championship in Londen: 128 spelers strijden om de Sid Waddell Trophy.', [['home', 'Home'], ['', 'WK Darts']], wkNav('wk') + wkFacts())
      + `<div class="wrap wk">
      <div class="wk-grid">
        <section><div class="sec-head"><h2>Laatste uitslagen</h2><a class="link" href="#wk-uitslagen">Alle uitslagen ${I('arrow')}</a></div>${last ? sessCard(last) : '<p class="mute">Nog geen uitslagen.</p>'}</section>
        <section><div class="sec-head"><h2>Hierna</h2><a class="link" href="#wk-programma">Programma ${I('arrow')}</a></div>${next.map(sessCard).join('') || '<p class="mute">Alle wedstrijden zijn gespeeld.</p>'}</section>
      </div>
      <div class="wk-grid">
        <section class="card"><div class="card-h"><h3>${I('target')}Opvallend tot nu toe</h3></div><ul class="notes">${W.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></section>
        <section class="card"><div class="card-h"><h3>${I('euro')}Prijzengeld</h3><span class="pill gold">${gbp(W.prizeTotal)}</span></div>
          <div class="bars">${W.prize.map(([k, v]) => `<div class="bar-r"><span>${k}</span><div><i style="width:${Math.max(2, v / max * 100)}%"></i></div><b>${gbp(v)}</b></div>`).join('')}</div></section>
      </div>
      <p class="sample">${updatedTxt()}</p></div>`;
  }
  function pageWKResults() {
    return phead('Uitslagen', 'Alle gespeelde partijen van het WK Darts 2027, de nieuwste bovenaan.', [['home', 'Home'], ['wk', 'WK Darts'], ['', 'Uitslagen']], wkNav('wk-uitslagen'))
      + `<div class="wrap wk"><div class="fbar"><div class="fld"><label for="wq">Zoek een speler</label><input class="in" id="wq" type="search" placeholder="Bijv. Van Gerwen" value="${esc(S.wq)}" data-wq></div></div>
      <div id="wres"></div><p class="sample">${updatedTxt()}</p></div>`;
  }
  function renderWKResults() {
    const q = S.wq.trim().toLowerCase();
    const ss = playedSessions().map(s => ({ ...s, m: s.m.filter(m => played(m) && (!q || (m[0] + m[1]).toLowerCase().includes(q))) })).filter(s => s.m.length);
    $('#wres').innerHTML = ss.length ? `<div class="sess-list">${ss.map(sessCard).join('')}</div>` : `<div class="empty"><h3>Geen uitslagen gevonden</h3><p>${q ? 'Deze speler heeft nog niet gespeeld, of staat later in het programma.' : 'Nog geen uitslagen.'}</p>${q ? '<a class="btn btn-gold" href="#wk-programma">Bekijk het programma</a>' : ''}</div>`;
  }
  function pageWKProgram() {
    const up = upcomingSessions();
    const fmt = r => r.from === r.to ? fDate(r.from, true) : `${fDate(r.from)} – ${fDate(r.to)}`;
    return phead('Programma', 'Wie speelt wanneer? Alle tijden zijn Nederlandse tijd.', [['home', 'Home'], ['wk', 'WK Darts'], ['', 'Programma']], wkNav('wk-programma'))
      + `<div class="wrap wk"><div class="sess-list">${up.map(sessCard).join('')}</div>
      <h2 style="margin:44px 0 16px">Daarna</h2>
      <div class="tline">${W.later.map(r => `<div class="tl"><span class="tl-d">${fmt(r)}</span><div><b>${r.round}</b><span>${r.format} · ${r.info}</span></div></div>`).join('')}</div>
      <p class="sample">De wedstrijden vanaf ronde 2 worden bekend zodra de eerste ronde klaar is. ${updatedTxt()}</p></div>`;
  }

  /* ---------- Spelers per land ---------- */
  const CN = W.countryNames;
  const status = name => {
    for (const s of W.sessions) for (const m of s.m) {
      const i = [seedSplit(m[0])[0], seedSplit(m[1])[0]].indexOf(name);
      if (i < 0) continue;
      if (!played(m)) return ['up', `Speelt ${fDate(s.date)}`];
      const won = i === 0 ? m[2] > m[3] : m[3] > m[2];
      return won ? ['in', 'Door naar ronde 2'] : ['out', 'Uitgeschakeld'];
    }
    return ['up', 'Nog te spelen'];
  };
  function pageWKCountries() {
    const by = {};
    W.players.forEach(([n, c]) => (by[c] = by[c] || []).push(n));
    const list = Object.entries(by).sort((a, b) => b[1].length - a[1].length || (CN[a[0]] || [a[0]])[0].localeCompare((CN[b[0]] || [b[0]])[0]));
    const max = list[0][1].length, alive = ns => ns.filter(n => status(n)[0] !== 'out').length;
    const nl = by.Netherlands || [], be = by.Belgium || [];
    return phead('Spelers per <span class="gt">land</span>', `${W.players.length} spelers uit ${list.filter(([c]) => c).length} landen strijden om de wereldtitel.`, [['home', 'Home'], ['wk', 'WK Darts'], ['', 'Landen']], wkNav('wk-landen'))
      + `<div class="wrap wk">
      <div class="wk-grid">
        <section class="card lowlands"><div class="card-h"><h3><span class="flag">🇳🇱</span> Nederland <span class="pill green">${alive(nl)} van ${nl.length} nog in de race</span></h3></div>
          <div class="pl-chips">${nl.map(chip).join('')}</div>
          <div class="card-h" style="margin-top:18px"><h3><span class="flag">🇧🇪</span> België <span class="pill green">${alive(be)} van ${be.length}</span></h3></div>
          <div class="pl-chips">${be.map(chip).join('')}</div></section>
        <section class="card"><div class="card-h"><h3>${I('chart')}Meeste spelers</h3></div>
          <div class="bars">${list.slice(0, 8).map(([c, ns]) => `<div class="bar-r"><span>${(CN[c] || [c])[1]} ${(CN[c] || [c])[0]}</span><div><i style="width:${ns.length / max * 100}%"></i></div><b>${ns.length}</b></div>`).join('')}</div></section>
      </div>
      <div class="fbar"><div class="fld"><label for="lq">Zoek een land of speler</label><input class="in" id="lq" type="search" placeholder="Bijv. Japan of Wattimena" data-lq></div></div>
      <div class="countries" id="clist">${list.map(([c, ns]) => countryCard(c, ns)).join('')}</div>
      <p class="sample">Status na de laatst bijgewerkte uitslagen. ${updatedTxt()}</p></div>`;
  }
  function chip(n) { const [k, t] = status(n); return `<a class="pl ${k}" href="#wk-uitslagen" data-wqset="${esc(n)}" title="${t}"><b>${esc(n)}</b><small>${t}</small></a>`; }
  function countryCard(c, ns) { const [nm, fl] = CN[c] || [c, '🎯']; return `<article class="country" data-k="${esc((nm + ' ' + ns.join(' ')).toLowerCase())}"><div class="country-h"><span class="flag">${fl}</span><b>${esc(nm)}</b><span class="pill">${ns.length} ${ns.length === 1 ? 'speler' : 'spelers'}</span></div><div class="pl-chips">${ns.map(chip).join('')}</div></article>`; }

  /* ======================================================
     OVERIGE PAGINA'S
     ====================================================== */
  const fld = (name, label, opt = {}) => `<div class="fld"><label for="f-${name}">${label}${opt.req ? ' <i>*</i>' : ''}</label>${opt.sel ? `<select class="sel" id="f-${name}" name="${name}">${opt.sel.map(o => `<option>${esc(o)}</option>`).join('')}</select>` : opt.area ? `<textarea class="in" id="f-${name}" name="${name}" ${opt.req ? 'required' : ''}></textarea>` : `<input class="in" id="f-${name}" name="${name}" type="${opt.type || 'text'}" ${opt.req ? 'required' : ''} ${opt.ac ? `autocomplete="${opt.ac}"` : ''}>`}<span class="em">${opt.em || 'Vul dit veld in.'}</span></div>`;
  function pageAbout() {
    return phead('Over ons', 'Bullseye180.nl is gemaakt door darters, voor darters.', [['home', 'Home'], ['', 'Over ons']]) + `
    <section class="sec"><div class="wrap split"><div class="prose">
      <h2 style="margin-top:0">Alles voor je volgende 180</h2>
      <p>Darts is meer dan een spel: het is de vrijdagavond met je team, de spanning op een beslissende dubbel en die ene 180 waar je nog weken over praat. Bullseye180.nl brengt de beste spullen en het mooiste toernooi samen.</p>
      <p>We zetten dartartikelen van bekende merken overzichtelijk bij elkaar. Je bestelt direct bij bol.com of Amazon, dus je koopt altijd bij een vertrouwde winkel. Tijdens het WK Darts houden we de uitslagen en het programma voor je bij.</p>
      <div class="hero-cta" style="margin-top:26px"><a class="btn btn-gold" href="#webshop">Naar de webshop</a><a class="btn btn-line" href="#wk">Naar het WK</a></div></div>
      <div class="pdp-img" style="position:static"><svg viewBox="-210 -210 420 420">${B.boardG()}</svg></div></div></section>`;
  }
  function pageContact() {
    return phead('Contact', 'Vraag over een product, advies over je set of een tip voor de site? Laat het ons weten.', [['home', 'Home'], ['', 'Contact']]) + `
    <div class="wrap contact"><div class="card"><form data-form="contact" novalidate>
      <div class="frow">${fld('naam', 'Naam', { req: 1, ac: 'name' })}${fld('email', 'E-mailadres', { req: 1, type: 'email', ac: 'email', em: 'Vul een geldig e-mailadres in.' })}</div>
      ${fld('onderwerp', 'Onderwerp', { sel: ['Persoonlijk advies', 'Vraag over een product', 'WK Darts', 'Samenwerken', 'Overig'] })}
      ${fld('bericht', 'Bericht', { req: 1, area: 1 })}
      <button class="btn btn-gold" type="submit" style="justify-self:start">Verstuur bericht ${I('arrow')}</button>
      <p class="note">Het formulier wordt nog niet echt verstuurd.</p></form></div>
      <div class="cinfo">
        <div class="card">${I('mail')}<div><b>E-mail</b><span>info@bullseye180.nl</span></div></div>
        <div class="card">${I('target')}<div><b>Persoonlijk advies</b><span>Vertel ons je huidige set, gewicht en worp. We denken mee over een passende setup.</span></div></div>
        <div class="card">${I('shield')}<div><b>Bestellen</b><span>Vragen over een bestelling stel je aan bol.com of Amazon: daar heb je gekocht.</span></div></div>
      </div></div>`;
  }
  const INFO = {
    faq: ['Veelgestelde vragen', null],
    disclaimer: ['Disclaimer', [['Doorverwijzingen', 'Bullseye180.nl verkoopt zelf geen producten. De knoppen brengen je naar de zoekresultaten van bol.com en Amazon.nl. Daar gelden de prijzen, voorwaarden en het retourbeleid van die winkel.'], ['WK-informatie', 'We houden de WK-uitslagen en het programma met zorg bij, maar ze worden met de hand bijgewerkt. Kijk voor de officiële stand op de website van de PDC.'], ['Merken', 'Merk- en spelersnamen zijn van hun eigenaren en worden alleen gebruikt om producten te beschrijven.']]],
    privacy: ['Privacy', [['Welke gegevens', 'Je kunt de site gebruiken zonder account. Meld je aan voor de nieuwsbrief of stuur je een bericht, dan gebruiken we je gegevens alleen daarvoor.'], ['Externe winkels', 'Klik je door naar bol.com of Amazon, dan geldt hun privacybeleid.'], ['Jouw rechten', 'Je kunt je gegevens altijd laten inzien of verwijderen via het contactformulier.']]]
  };
  const FAQ = [['Kan ik bij Bullseye180 zelf bestellen?', 'Nee. Je bestelt direct bij bol.com of Amazon. Zo profiteer je van hun levering, betaalmethodes en retourbeleid.'], ['Welk gewicht dartpijl past bij mij?', 'De meeste darters gooien tussen de 20 en 24 gram. Lichtere pijlen vragen een snellere, vlakkere worp; zwaardere pijlen vliegen stabieler bij een rustige worp. Twijfel je? Vraag ons om advies.'], ['Wat is het verschil tussen 80%, 90% en 95% tungsten?', 'Hoe hoger het percentage tungsten, hoe dunner de barrel bij hetzelfde gewicht. Dunne pijlen zitten elkaar minder in de weg op de triple 20.'], ['Hoe actueel zijn de WK-uitslagen?', 'We werken de uitslagen tijdens het toernooi regelmatig bij. Onder elk overzicht staat wanneer dat voor het laatst gebeurde.']];
  function pageInfo(k) {
    const [t, secs] = INFO[k];
    return phead(t, null, [['home', 'Home'], ['', t]]) + `<section class="sec" style="padding-top:40px"><div class="wrap prose">${secs ? secs.map(([h, p], i) => `<h2 style="${i ? '' : 'margin-top:0'}">${h}</h2><p>${p}</p>`).join('')
      : `<div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}${I('plus')}</summary><p>${a}</p></details>`).join('')}</div>`}
      <p style="margin-top:36px"><a class="btn btn-line" href="#contact">Nog een vraag? Neem contact op</a></p></div></section>`;
  }
  const page404 = () => `<div class="wrap"><div class="done"><div class="tick" style="background:rgba(220,38,38,.12);color:var(--red2)">${I('target')}</div><h2>Net naast de dubbel</h2><p>Deze pagina bestaat niet (meer).</p><a class="btn btn-gold" href="#home">Naar home</a></div></div>`;

  /* ======================================================
     ECHTE PRODUCTFOTO'S via /api/bol (bol Marketing Catalog API)
     Werkt zodra BOL_CLIENT_ID en BOL_CLIENT_SECRET in Vercel staan;
     anders blijven de illustraties staan.
     ====================================================== */
  const PHOTO = {}; let photoOff = !/^https?:$/.test(location.protocol);
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); loadPhoto(e.target); } }), { rootMargin: '400px' }) : null;
  function enhance() { if (photoOff) return; $$('[data-q]:not([data-done])').forEach(el => { el.dataset.done = '1'; io ? io.observe(el) : loadPhoto(el); }); }
  function getPhoto(q) {
    if (!PHOTO[q]) PHOTO[q] = fetch('/api/bol?q=' + encodeURIComponent(q)).then(r => { if (r.status === 404 || r.status === 503) photoOff = true; return r.ok ? r.json() : {}; }).catch(() => ({}));
    return PHOTO[q];
  }
  async function loadPhoto(el) {
    if (photoOff) return;
    const d = await getPhoto(el.dataset.q) || {};
    const box = el.querySelector('.pimg, .pdp-img');
    if (d.image && box && !box.querySelector('img')) {
      const img = new Image(); img.alt = el.dataset.name || ''; img.decoding = 'async';
      img.onload = () => { const svg = box.querySelector('svg'); svg ? svg.replaceWith(img) : box.prepend(img); box.classList.add('photo'); };
      // Probeer een grotere versie van de bol-foto; lukt dat niet, dan de standaardmaat
      const big = d.image.replace(/\/\d+x\d+\.(jpg|png|webp)$/i, '/550x550.$1');
      img.onerror = () => { if (img.src !== d.image) img.src = d.image; };
      img.src = big;
    }
    if (d.url) el.querySelectorAll('a.sb.bol').forEach(a => { a.href = B.shops.bolLink(d.url, el.dataset.name); });
    if (d.price) el.querySelectorAll('.bolprice').forEach(pr => { pr.textContent = 'Bij bol: ' + new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(d.price); });
  }

  /* ======================================================
     ROUTER
     ====================================================== */
  const OLD = { uitslagen: 'wk-uitslagen', standen: 'wk', toernooien: 'wk-programma', winkelwagen: 'webshop', afrekenen: 'webshop', bedankt: 'webshop', verzending: 'faq', retourneren: 'faq', voorwaarden: 'disclaimer' };
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    if (OLD[h]) { location.replace('#' + OLD[h]); return; }
    const [base, ...extras] = h.split('--');
    let html, nav = base, title, after = null;
    if (base === 'home') { html = pageHome(); title = 'Dartartikelen & WK Darts'; }
    else if (base === 'webshop' || base.startsWith('webshop-')) { const cat = CAT[base.slice(8)] ? base.slice(8) : null; html = pageShop(cat, extras); nav = 'webshop'; title = cat ? CAT[cat].name : 'Webshop'; after = () => { $('#sort').value = S.f.sort; renderGrid(); }; }
    else if (base.startsWith('product-')) { const p = P[base.slice(8)]; html = pageProduct(base.slice(8)); nav = 'webshop'; title = p ? p.brand + ' ' + p.name : 'Product'; }
    else if (base === 'wk') { html = pageWK(); title = 'WK Darts 2027'; }
    else if (base === 'wk-uitslagen') { html = pageWKResults(); nav = 'wk'; title = 'WK Darts uitslagen'; after = renderWKResults; }
    else if (base === 'wk-programma') { html = pageWKProgram(); nav = 'wk'; title = 'WK Darts programma'; }
    else if (base === 'wk-landen') { html = pageWKCountries(); nav = 'wk'; title = 'WK Darts spelers per land'; }
    else if (base === 'dartcounter') { html = B.pageCounter(); title = 'Dartcounter'; }
    else if (base === 'over-ons') { html = pageAbout(); title = 'Over ons'; }
    else if (base === 'contact') { html = pageContact(); title = 'Contact'; }
    else if (INFO[base]) { html = pageInfo(base); title = INFO[base][0]; }
    else { html = page404(); title = 'Pagina niet gevonden'; }
    $('#main').innerHTML = html;
    after && after();
    enhance();
    document.title = `${title} | Bullseye180.nl`;
    $$('.nav-a').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
    closeAll(); $('#hdr').classList.remove('sopen');
    const ae = document.activeElement;
    if (ae && ae.closest && ae.closest('.nav')) $('#hdr').classList.add('nomega');
    if (ae && ae !== document.body) ae.blur();
    window.scrollTo(0, 0);
  }

  /* ======================================================
     OVERLAYS
     ====================================================== */
  function openDrawer(id) { const d = $('#' + id); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeAll() { $$('.drawer.open').forEach(d => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); }); document.body.style.overflow = ''; }
  function openFilters() {
    $('#fsheet').innerHTML = `<div class="scrim" data-a="close"></div><div class="panel"><div class="panel-h"><h3>Filters</h3><button class="ibtn" data-a="close" aria-label="Sluiten">${I('x')}</button></div>
      <div class="pbody-f" data-fwrap>${filterHtml()}</div><div class="pfoot-f"><button class="btn btn-line" data-a="clearf">Wissen</button><button class="btn btn-gold" style="flex:1" data-a="close" id="fsApply"></button></div></div>`;
    openDrawer('fsheet'); renderGrid();
  }

  /* ======================================================
     ZOEKEN
     ====================================================== */
  const INDEX = [
    ...B.products.map(p => ({ g: 'Producten', l: `${p.brand === 'Diverse merken' ? '' : p.brand + ' '}${p.name}`, s: CAT[p.cat].name, h: '#product-' + p.id, k: `${p.q} ${p.player || ''} ${p.type}`, th: B.productArt(p) })),
    ...B.categories.map(c => ({ g: 'Categorieën', l: c.name, s: c.blurb, h: '#webshop-' + c.id, k: c.name, th: B.catArt(c.id) })),
    ...W.players.map(([n, c]) => ({ g: 'WK-spelers', l: n, s: (W.countryNames[c] || [c])[0], h: '#wk-uitslagen', k: n + ' ' + (W.countryNames[c] || [c])[0], th: `<span style="font-size:22px">${(W.countryNames[c] || ['', '🎯'])[1]}</span>`, wq: n })),
    ...[...new Set(W.players.map(p => p[1]))].filter(Boolean).map(c => ({ g: 'Landen', l: W.countryNames[c][0], s: W.players.filter(p => p[1] === c).length + ' spelers op het WK', h: '#wk-landen', k: c, th: `<span style="font-size:22px">${W.countryNames[c][1]}</span>` })),
    ...[['Dartcounter', '#dartcounter', 'target'], ['WK spelers per land', '#wk-landen', 'users'], ['WK Darts overzicht', '#wk', 'target'], ['WK uitslagen', '#wk-uitslagen', 'chart'], ['WK programma', '#wk-programma', 'cal'], ['Contact', '#contact', 'mail'], ['Veelgestelde vragen', '#faq', 'info']].map(([l, h, ic]) => ({ g: 'Pagina\'s', l, s: '', h, k: l, th: I(ic) }))
  ];
  const hl = (s, q) => { const i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
  function suggest(inp) {
    const box = inp.nextElementSibling, q = inp.value.trim().toLowerCase();
    if (!q) { box.classList.remove('open'); return; }
    const words = q.split(/\s+/), hits = INDEX.filter(x => words.every(w => (x.l + ' ' + x.k).toLowerCase().includes(w))), groups = {};
    hits.forEach(x => { (groups[x.g] = groups[x.g] || []).length < 5 && groups[x.g].push(x); });
    box.innerHTML = hits.length ? Object.entries(groups).map(([g, xs]) => `<h5>${g}</h5>${xs.map(x => `<a href="${x.h}" role="option" ${x.wq ? `data-wq="${esc(x.wq)}"` : ''}><span class="th">${x.th}</span><span><b>${hl(x.l, words[0])}</b>${x.s ? `<span>${esc(x.s)}</span>` : ''}</span></a>`).join('')}`).join('')
      : `<div class="none">Geen resultaten voor “${esc(inp.value)}”.</div>`;
    box.classList.add('open');
  }

  /* ======================================================
     EVENTS
     ====================================================== */
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function validate(form) {
    let ok = true;
    $$('[required]', form).forEach(el => {
      const f = el.closest('.fld'); let bad = !el.value.trim();
      if (!bad && el.type === 'email') bad = !validEmail(el.value.trim());
      if (f) f.classList.toggle('err', bad);
      if (bad && ok) { ok = false; el.focus(); }
    });
    return ok;
  }
  document.addEventListener('click', e => {
    const sg = e.target.closest('.sugg a');
    if (sg) {
      if (sg.dataset.wq) { S.wq = sg.dataset.wq; if (location.hash === '#wk-uitslagen') { e.preventDefault(); route(); } }
      $$('.sugg').forEach(s => s.classList.remove('open')); $('#q').value = ''; $('#hdr').classList.remove('sopen');
      return;
    }
    if (!e.target.closest('.search')) $$('.sugg').forEach(s => s.classList.remove('open'));
    const pl = e.target.closest('[data-wqset]'); if (pl) { S.wq = pl.dataset.wqset; return; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    switch (a.dataset.a) {
      case 'menu': openDrawer('mnav'); break;
      case 'close': closeAll(); break;
      case 'msearch': $('#hdr').classList.toggle('sopen'); $('#hdr').classList.contains('sopen') && $('#q').focus(); break;
      case 'hubtab': S.hubTab = +a.dataset.i; $$('.hub-tabs button').forEach((b, i) => b.classList.toggle('on', i === S.hubTab)); $$('.hub-grid .card').forEach((c, i) => c.classList.toggle('on', i === S.hubTab)); break;
      case 'fopen': openFilters(); break;
      case 'clearf': S.f.b.clear(); S.f.t.clear(); $$('[data-fwrap]').forEach(w => w.innerHTML = filterHtml()); renderGrid(); break;
      case 'unf': S.f[a.dataset.k].delete(a.dataset.v); $$('[data-fwrap]').forEach(w => w.innerHTML = filterHtml()); renderGrid(); break;
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.f) { const set = S.f[t.dataset.f]; t.checked ? set.add(t.value) : set.delete(t.value); $$(`[data-f="${t.dataset.f}"]`).forEach(x => { if (x.value === t.value) x.checked = t.checked; }); renderGrid(); }
    else if (t.dataset.sort !== undefined) { S.f.sort = t.value; renderGrid(); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.search !== undefined) suggest(t);
    else if (t.dataset.wq !== undefined) { S.wq = t.value; renderWKResults(); }
    else if (t.dataset.lq !== undefined) { const q = t.value.trim().toLowerCase(); $$('.country').forEach(c => c.style.display = !q || c.dataset.k.includes(q) ? '' : 'none'); }
    const f = t.closest('.fld.err'); if (f && t.value) f.classList.remove('err');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeAll(); $$('.sugg').forEach(s => s.classList.remove('open')); return; }
    const t = e.target;
    if (t.dataset && t.dataset.search !== undefined) {
      const items = $$('a', t.nextElementSibling); let i = items.findIndex(x => x.classList.contains('act'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[i] && items[i].classList.remove('act'); i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length; items[i] && (items[i].classList.add('act'), items[i].scrollIntoView({ block: 'nearest' })); }
      if (e.key === 'Enter') { e.preventDefault(); const it = items[Math.max(0, i)]; it && it.click(); }
    }
  });
  document.addEventListener('submit', e => {
    const form = e.target, kind = form.dataset.form; if (!kind) return;
    e.preventDefault();
    if (kind === 'news') {
      const inp = $('input', form), msg = form.nextElementSibling;
      if (!validEmail(inp.value.trim())) { msg.innerHTML = '<span style="color:#FCA5A5">Vul een geldig e-mailadres in.</span>'; return; }
      msg.innerHTML = `<span style="color:#86EFAC">Top! ${esc(inp.value.trim())} staat op de lijst.</span>`; inp.value = ''; return;
    }
    if (kind === 'contact' && validate(form)) {
      const fd = Object.fromEntries(new FormData(form));
      form.outerHTML = `<div class="ok-msg">${I('check')}<div><b>Bedankt, ${esc(fd.naam)}!</b><br>Je bericht over “${esc(fd.onderwerp)}” is ontvangen.</div></div>`;
    }
  });
  document.addEventListener('mousemove', e => { const h = $('#hdr'); if (h.classList.contains('nomega') && !e.target.closest('.nav')) h.classList.remove('nomega'); });

  header(); footer();
  window.addEventListener('hashchange', route);
  route();
})();
