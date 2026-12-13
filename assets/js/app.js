/* ==========================================================
   Bullseye180.nl — app (routing, webshop, platform)
   ========================================================== */
(function () {
  const B = window.B180, I = B.icon;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = n => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
  const dec = (n, d = 1) => n.toFixed(d).replace('.', ',');
  const MON = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  const DAYS = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  const fDate = (s, long) => { const d = B.parseDate(s); return long ? `${['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'][d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : `${d.getDate()} ${MON[d.getMonth()]}`; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem('b180.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('b180.' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const P = Object.fromEntries(B.products.map(p => [p.id, p]));
  const CAT = Object.fromEntries(B.categories.map(c => [c.id, c]));
  const SHIP_FREE = 50, SHIP = 4.95;

  /* ---------- State ---------- */
  const S = {
    cart: store.get('cart', []).filter(i => P[i.id]),
    user: store.get('user', null),
    regs: store.get('regs', {}),          // { tournamentId: [ {name, ref, ...} ] }
    f: null,                              // shop filters
    hubTab: 0, tView: store.get('tview', 'lijst'), tRegion: '', tLevel: '', calM: null,
    resDiv: '', resDate: '', resQ: '', stDiv: 'hoofdklasse'
  };
  const saveCart = () => { store.set('cart', S.cart); updateBadge(true); };
  const cartCount = () => S.cart.reduce((s, i) => s + i.q, 0);
  const cartSub = () => S.cart.reduce((s, i) => s + P[i.id].price * i.q, 0);
  const spotsTaken = t => t.taken + (S.regs[t.id] || []).length;
  const spotsLeft = t => Math.max(0, t.spots - spotsTaken(t));
  const upcomingT = () => B.tournaments.filter(t => t.date >= B.todayISO).sort((a, b) => a.date < b.date ? -1 : 1);

  /* ======================================================
     HEADER / FOOTER
     ====================================================== */
  const NAV = [
    { h: 'home', l: 'Home' },
    { h: 'webshop', l: 'Webshop', mega: true },
    { h: 'competitie', l: 'Amateur Competitie', dd: [['uitslagen', 'Uitslagen', 'Wedstrijden, legs & 180\'s', 'chart'], ['standen', 'Standen', 'Actuele competitietabel', 'trophy'], ['toernooien', 'Toernooiplanner', 'Agenda & inschrijven', 'cal']] },
    { h: 'over-ons', l: 'Over ons' },
    { h: 'contact', l: 'Contact' }
  ];
  const brands = [...new Set(B.products.map(p => p.brand))].sort();
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  function header() {
    const mega = `<div class="mega"><div class="wrap mega-in">
      <div><h4><a href="#webshop-dartpijlen">Dartpijlen</a></h4><ul>
        <li><a href="#webshop-dartpijlen--w1">Licht · 18–20 gram</a></li><li><a href="#webshop-dartpijlen--w2">Medium · 21–23 gram</a></li>
        <li><a href="#webshop-dartpijlen--w3">Zwaar · 24–26 gram</a></li><li><a href="#webshop-dartpijlen">Alle dartpijlen</a></li></ul></div>
      <div><h4><a href="#webshop-flights">Flights &amp; Shafts</a></h4><ul>
        <li><a href="#webshop-flights">Flights</a></li><li><a href="#webshop-shafts">Shafts</a></li>
        <li><a href="#webshop-shafts--m-carbon">Carbon shafts</a></li><li><a href="#webshop-shafts--m-titanium">Titanium shafts</a></li></ul></div>
      <div><h4><a href="#webshop-dartborden">Dartborden</a></h4><ul>
        <li><a href="#webshop-dartborden--m-sisal">Bristle (sisal)</a></li><li><a href="#webshop-dartborden--m-kunststof">Elektronisch</a></li>
        <li><a href="#webshop-accessoires">Verlichting &amp; surrounds</a></li></ul></div>
      <div><h4><a href="#webshop">Merken</a></h4><ul>${brands.map(b => `<li><a href="#webshop--b-${slug(b)}">${esc(b)}</a></li>`).join('')}
        <li><a href="#webshop--sale" class="gold">Aanbiedingen</a></li></ul></div>
      <div class="mega-promo"><svg class="art" viewBox="-200 -200 400 400">${B.boardG()}</svg>
        <span class="pill gold">Nieuw</span><h4 style="font-size:26px;margin:0">Pro Series 95%</h4>
        <p>Onze eigen goud-gecoate topset in 20 gram.</p><a class="btn btn-gold btn-sm" href="#product-b180-pro-20">Bekijk ${I('arrow')}</a></div>
    </div></div>`;
    const nav = NAV.map(n => {
      if (n.mega) return `<li><a class="nav-a" data-nav="webshop" href="#webshop">${n.l} ${I('chev')}</a>${mega}</li>`;
      if (n.dd) return `<li><a class="nav-a" data-nav="competitie" href="#uitslagen">${n.l} ${I('chev')}</a><div class="dd">${n.dd.map(([h, l, s, ic]) => `<a href="#${h}">${I(ic)}<span>${l}<small>${s}</small></span></a>`).join('')}</div></li>`;
      return `<li><a class="nav-a" data-nav="${n.h}" href="#${n.h}">${n.l}</a></li>`;
    }).join('');
    const search = (id) => `<div class="search" role="search">${I('search')}<label class="sr" for="${id}">Zoeken</label>
      <input id="${id}" type="search" placeholder="Zoek pijlen, borden, toernooien…" autocomplete="off" data-search><div class="sugg" role="listbox"></div></div>`;
    $('#hdr').innerHTML = `<div class="wrap hdr-in">
      <a class="logo" href="#home" aria-label="Bullseye180.nl home">${B.logo}<b>Bullseye<span>180</span><small>.nl</small></b></a>
      <ul class="nav">${nav}</ul>
      <div class="hdr-tools">${search('q1')}
        <button class="ibtn only-m" data-a="msearch" aria-label="Zoeken">${I('search')}</button>
        <button class="ibtn" data-a="account" aria-label="Account" id="accBtn"></button>
        <a class="ibtn" href="#winkelwagen" aria-label="Winkelwagen">${I('cart')}<span class="badge" id="cartBadge"></span></a>
        <button class="ibtn only-m" data-a="menu" aria-label="Menu">${I('menu')}</button>
      </div></div>
      <div class="msearch">${search('q2')}</div>`;
    updateBadge(); updateAcc();
    $('#mnavp').innerHTML = `<div class="panel-h"><a class="logo" href="#home">${B.logo}<b>Bullseye<span>180</span></b></a><button class="ibtn" data-a="close" aria-label="Sluiten">${I('x')}</button></div>
      <nav class="mnav"><a href="#home">Home</a>
      <details><summary>Webshop ${I('chev')}</summary><div class="sub"><a href="#webshop">Alle producten</a>${B.categories.map(c => `<a href="#webshop-${c.id}">${c.name}</a>`).join('')}<a href="#webshop--sale">Aanbiedingen</a></div></details>
      <details><summary>Amateur Competitie ${I('chev')}</summary><div class="sub"><a href="#uitslagen">Uitslagen</a><a href="#standen">Standen</a><a href="#toernooien">Toernooiplanner</a></div></details>
      <a href="#over-ons">Over ons</a><a href="#contact">Contact</a><a href="#winkelwagen">Winkelwagen</a></nav>`;
  }
  function updateBadge(bump) {
    const b = $('#cartBadge'); if (!b) return;
    const n = cartCount(); b.textContent = n || '';
    if (bump && n) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }
  function updateAcc() {
    const b = $('#accBtn'); if (!b) return;
    b.innerHTML = S.user ? `<span class="avatar">${esc(S.user.name.trim()[0] || '?').toUpperCase()}</span>` : I('user');
  }

  function footer() {
    $('#ftr').innerHTML = `
    <section class="slogan"><svg class="ring" viewBox="-200 -200 400 400"><g fill="none" stroke="#1A1204" stroke-width="6">${[190, 160, 105, 60, 16].map(r => `<circle r="${r}"/>`).join('')}</g></svg>
      <div class="wrap slogan-in"><div><h2>Jouw darts. Onze passie.</h2><p>Van je eerste set pijlen tot de finale van de Amateur Cup: wij staan naast je aan de oche.</p></div>
      <a class="btn" href="#webshop">Ontdek de webshop ${I('arrow')}</a></div></section>
    <footer class="ftr"><div class="wrap">
      <div class="ftr-grid">
        <div class="about"><a class="logo" href="#home">${B.logo}<b>Bullseye<span>180</span><small>.nl</small></b></a>
          <p>Professionele dartartikelen en hét platform voor amateurdarters in Nederland en België.</p>
          <div class="pay" aria-label="Betaalmethodes"><span><i style="background:#CC0066"></i>iDEAL</span><span><i style="background:#1E6EB7"></i>Bancontact</span><span><i style="background:#111"></i>Creditcard</span></div></div>
        <div><h4>Klantenservice</h4><ul><li><a href="#contact">Contact</a></li><li><a href="#verzending">Verzending &amp; levering</a></li><li><a href="#retourneren">Retourneren</a></li><li><a href="#faq">Veelgestelde vragen</a></li></ul></div>
        <div><h4>Webshop</h4><ul>${B.categories.map(c => `<li><a href="#webshop-${c.id}">${c.name}</a></li>`).join('')}</ul></div>
        <div><h4>Competitie</h4><ul><li><a href="#uitslagen">Uitslagen</a></li><li><a href="#standen">Standen</a></li><li><a href="#toernooien">Toernooiplanner</a></li><li><a href="#over-ons">Over ons</a></li></ul></div>
        <div class="news"><h4>Nieuwsbrief</h4><p class="mute" style="font-size:15px">Nieuwe producten, acties en toernooien als eerste in je inbox.</p>
          <form class="nl" data-form="news" novalidate><label class="sr" for="nlmail">E-mailadres</label><input id="nlmail" type="email" placeholder="jouw@email.nl" required><button class="btn btn-gold" type="submit">Aanmelden</button></form>
          <div class="nl-msg" aria-live="polite"></div></div>
      </div>
      <div class="ftr-bot"><span>© ${new Date().getFullYear()} Bullseye180.nl</span><nav><a href="#voorwaarden">Algemene voorwaarden</a><a href="#privacy">Privacy</a><a href="#retourneren">Retourbeleid</a></nav></div>
    </div></footer>`;
  }

  /* ======================================================
     GEDEELDE BOUWSTENEN
     ====================================================== */
  const stars = (r, n) => `<span class="stars" aria-label="${dec(r)} van 5 sterren">${[1, 2, 3, 4, 5].map(i => `<svg class="ico" viewBox="0 0 24 24" style="${i > Math.round(r) ? 'opacity:.25' : ''}"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>`).join('')}${n != null ? `<em>(${n})</em>` : ''}</span>`;
  const specs = p => [p.weight && p.weight + ' g', p.material, p.grip].filter(Boolean);
  const pTitle = p => p.name + (p.weight ? ` · ${p.weight}g` : '');
  const tagHtml = p => p.tag ? `<span class="ptag ${p.tag === 'Nieuw' ? 'new' : p.tag === 'Bestseller' ? 'new' : ''}">${p.tag}</span>` : '';
  function pcard(p) {
    return `<article class="pcard"><a class="pimg" href="#product-${p.id}" aria-label="${esc(pTitle(p))}">${B.productArt(p)}${tagHtml(p)}</a>
      <div class="pbody"><span class="pbrand">${esc(p.brand)}</span><a class="pname" href="#product-${p.id}">${esc(pTitle(p))}</a>${stars(p.rating, p.reviews)}
      <div class="pspec">${specs(p).map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="pfoot"><span class="price">${p.oldPrice ? `<s>${eur(p.oldPrice)}</s>` : ''}${eur(p.price)}</span>
      <button class="addb" data-a="add" data-id="${p.id}" aria-label="${esc(p.name)} in winkelwagen">${I('plus')}</button></div></div></article>`;
  }
  const crumb = items => `<nav class="crumb" aria-label="Kruimelpad">${items.map((it, i) => i < items.length - 1 ? `<a href="#${it[0]}">${esc(it[1])}</a>${I('chevR')}` : `<span>${esc(it[1])}</span>`).join('')}</nav>`;
  const phead = (title, sub, crumbs, extra = '') => `<section class="phead"><div class="wrap">${crumbs ? crumb(crumbs) : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</div></section>`;
  const compNav = on => `<div class="subnav">${[['uitslagen', 'Uitslagen', 'chart'], ['standen', 'Standen', 'trophy'], ['toernooien', 'Toernooiplanner', 'cal']].map(([h, l, ic]) => `<a href="#${h}" class="${on === h ? 'on' : ''}">${I(ic)}${l}</a>`).join('')}</div>`;
  const posB = i => `<span class="pos-b ${i < 3 ? 'p' + (i + 1) : ''}">${i + 1}</span>`;
  const dblk = s => { const d = B.parseDate(s); return `<div class="dblk"><b>${d.getDate()}</b><span>${MON[d.getMonth()]}</span><small>${DAYS[d.getDay()]}</small></div>`; };
  function spotsHtml(t, full) {
    const left = spotsLeft(t), pct = Math.min(100, spotsTaken(t) / t.spots * 100);
    const cls = pct >= 90 ? 'hot' : pct >= 60 ? 'mid' : '';
    return `<div class="spots">${full ? `<div class="fee">${eur(t.fee)} <small>${t.feeNote || 'inschrijfgeld'}</small></div>` : ''}
      <div class="t"><span>${left ? `<b>${left}</b> van ${t.spots} plekken vrij` : '<b>Volgeboekt</b>'}</span></div>
      <div class="bar"><i class="${cls}" style="width:${pct}%"></i></div>
      ${full ? `<button class="btn ${left ? 'btn-gold' : 'btn-line'}" data-a="reg" data-id="${t.id}" ${left ? '' : 'disabled'}>${left ? 'Inschrijven ' + I('arrow') : 'Volgeboekt'}</button>` : ''}</div>`;
  }

  /* ======================================================
     HOME
     ====================================================== */
  function pageHome() {
    const L = B.league, played = L.played();
    const lastDate = played.filter(m => m.div === 'hoofdklasse').map(m => m.date).sort().pop();
    const last = played.filter(m => m.div === 'hoofdklasse' && m.date === lastDate);
    const wkHF = played.filter(m => m.date === lastDate).sort((a, b) => b.hf.v - a.hf.v)[0];
    const st = L.standings('hoofdklasse').slice(0, 5);
    const ups = upcomingT().slice(0, 3);
    const tabs = ['Uitslagen', 'Stand', 'Toernooien'];
    return `
    <section class="hero"><div class="hero-art">${B.heroArt()}</div>
      <div class="wrap hero-in">
        <span class="kick"><i></i>Speelronde ${last[0] ? last[0].round : ''} is gespeeld: bekijk de uitslagen</span>
        <h1>Alles voor jouw volgende <em>180</em></h1>
        <p class="sub">Professionele dartartikelen &amp; het platform voor amateurdarters</p>
        <div class="hero-cta"><a class="btn btn-gold" href="#webshop">Naar de Webshop ${I('arrow')}</a><a class="btn btn-ghost" href="#uitslagen">Bekijk Wedstrijden</a></div>
        <div class="hero-stats"><div><b>${B.products.length}+</b><span>topproducten</span></div><div><b>${B.league.teams.length}</b><span>teams in competitie</span></div><div><b>${upcomingT().length}</b><span>toernooien gepland</span></div></div>
      </div></section>

    <section class="usp"><div class="wrap usp-in">
      ${[['truck', 'Snelle levering', 'Gratis vanaf ' + eur(SHIP_FREE)], ['lock', 'Veilig betalen', 'iDEAL, Bancontact, Creditcard'], ['trophy', 'Competitie & Events', 'Uitslagen, standen en toernooien'], ['chat', 'Persoonlijk advies', 'Door ervaren darters']]
        .map(([ic, b, s]) => `<div class="usp-i"><span class="ic">${I(ic)}</span><div><b>${b}</b><span>${s}</span></div></div>`).join('')}
    </div></section>

    <section class="sec"><div class="wrap">
      <div class="sec-head"><div><h2>Shop per categorie</h2><p>Van tungsten barrels tot toernooiborden: alles wat je nodig hebt aan de oche.</p></div><a class="link" href="#webshop">Alle producten ${I('arrow')}</a></div>
      <div class="cats">${B.categories.map(c => `<a class="cat" href="#webshop-${c.id}"><div class="art">${B.catArt(c.id)}</div><div><h3>${c.name}</h3><span>${c.blurb} ${I('arrow')}</span></div></a>`).join('')}</div>
    </div></section>

    <section class="sec hub"><div class="wrap">
      <div class="sec-head"><div><h2>Amateur Darts Hub</h2><p>De nieuwste uitslagen, de actuele stand en de toernooien van de komende weken.</p></div><a class="link" href="#toernooien">Naar de toernooiplanner ${I('arrow')}</a></div>
      <div class="hub-tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" class="${i === S.hubTab ? 'on' : ''}" data-a="hubtab" data-i="${i}">${t}</button>`).join('')}</div>
      <div class="hub-grid">
        <article class="card ${S.hubTab === 0 ? 'on' : ''}"><div class="card-h"><h3>${I('chart')}Laatste uitslagen</h3><span class="pill">Ronde ${last[0] ? last[0].round : '–'}</span></div>
          ${last.slice(0, 4).map(m => `<div class="mres"><span class="t r ${m.gh > m.ga ? 'w' : 'l'}">${esc(m.home.name)}</span><span class="score">${m.gh} – ${m.ga}</span><span class="t ${m.ga > m.gh ? 'w' : 'l'}">${esc(m.away.name)}</span>
            <div class="meta"><span>Gem. ${dec(m.ah)}</span><span>${m.sh + m.sa}× 180</span><span>Gem. ${dec(m.aa)}</span></div></div>`).join('')}
          ${wkHF ? `<div class="hf"><b>${wkHF.hf.v}</b><span>Hoogste finish van de ronde<br><span class="mute">${esc(wkHF.hf.player)} · ${esc(wkHF.hf.team.name)}</span></span></div>` : ''}
          <div class="foot"><a class="btn btn-line btn-sm btn-block" href="#uitslagen">Alle uitslagen</a></div></article>
        <article class="card ${S.hubTab === 1 ? 'on' : ''}"><div class="card-h"><h3>${I('trophy')}Actuele stand</h3><span class="pill">Hoofdklasse</span></div>
          <table class="mini-t"><tbody>${st.map((r, i) => `<tr><td class="pos">${posB(i)}</td><td><b>${esc(r.t.name)}</b><br><span class="mute" style="font-size:12px">${r.g} gespeeld · legs ${r.lf - r.la > 0 ? '+' : ''}${r.lf - r.la}</span></td><td class="pts">${r.pts}</td></tr>`).join('')}</tbody></table>
          <div class="foot"><a class="btn btn-gold btn-sm btn-block" href="#standen">Volledige ranglijst ${I('arrow')}</a></div></article>
        <article class="card ${S.hubTab === 2 ? 'on' : ''}"><div class="card-h"><h3>${I('cal')}Aankomende toernooien</h3></div>
          ${ups.map(t => `<div class="tour">${dblk(t.date)}<div class="i"><b>${esc(t.name)}</b><span>${esc(t.city)} · ${eur(t.fee)} · ${spotsLeft(t) ? spotsLeft(t) + ' plekken vrij' : 'vol'}</span></div>
            <button class="btn ${spotsLeft(t) ? 'btn-gold' : 'btn-line'} btn-sm" data-a="reg" data-id="${t.id}" ${spotsLeft(t) ? '' : 'disabled'}>${spotsLeft(t) ? 'Inschrijven' : 'Vol'}</button></div>`).join('')}
          <div class="foot"><a class="btn btn-line btn-sm btn-block" href="#toernooien">Volledige agenda</a></div></article>
      </div>
      <p class="sample">Voorbeeldgegevens: teams, spelers, uitslagen en toernooien zijn fictief.</p>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      <div class="sec-head"><div><h2>Populair bij onze darters</h2><p>De best beoordeelde producten van dit moment.</p></div><a class="link" href="#webshop">Bekijk alles ${I('arrow')}</a></div>
      <div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))">${[...B.products].sort((a, b) => b.reviews * b.rating - a.reviews * a.rating).slice(0, 4).map(pcard).join('')}</div>
    </div></section>`;
  }

  /* ======================================================
     WEBSHOP
     ====================================================== */
  const BANDS = { w1: [18, 20, 'Licht (18–20 g)'], w2: [21, 23, 'Medium (21–23 g)'], w3: [24, 26, 'Zwaar (24–26 g)'] };
  function newFilters(cat, extras) {
    const f = { cat, w: new Set(), b: new Set(), m: new Set(), g: new Set(), min: '', max: '', sale: false, stock: false, sort: 'pop' };
    extras.forEach(x => {
      if (BANDS[x]) f.w.add(x);
      else if (x === 'sale') f.sale = true;
      else if (x.startsWith('b-')) { const b = brands.find(b => slug(b) === x.slice(2)); if (b) f.b.add(b); }
      else if (x.startsWith('m-')) { const m = [...new Set(B.products.map(p => p.material))].find(m => slug(m).includes(x.slice(2))); if (m) f.m.add(m); }
    });
    return f;
  }
  const scope = () => B.products.filter(p => !S.f.cat || p.cat === S.f.cat);
  function applyF(list) {
    const f = S.f, mn = parseFloat(f.min), mx = parseFloat(f.max);
    let r = list.filter(p =>
      (!f.w.size || (p.weight && [...f.w].some(k => p.weight >= BANDS[k][0] && p.weight <= BANDS[k][1]))) &&
      (!f.b.size || f.b.has(p.brand)) && (!f.m.size || f.m.has(p.material)) && (!f.g.size || f.g.has(p.grip)) &&
      (isNaN(mn) || p.price >= mn) && (isNaN(mx) || p.price <= mx) && (!f.sale || p.oldPrice) && (!f.stock || p.stock > 0));
    const s = { pop: (a, b) => b.reviews - a.reviews, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, new: (a, b) => (b.tag === 'Nieuw') - (a.tag === 'Nieuw') || b.rating - a.rating };
    return r.sort(s[f.sort] || s.pop);
  }
  function filterHtml() {
    const sc = scope(), f = S.f, cnt = fn => sc.filter(fn).length;
    const grp = (title, key, opts) => opts.length ? `<div class="fgroup"><h4>${title}</h4><div class="opts">${opts.map(([v, l, n]) => `<label class="chk"><input type="checkbox" data-f="${key}" value="${esc(v)}" ${f[key].has(v) ? 'checked' : ''}><span>${esc(l)}</span><span class="n">${n}</span></label>`).join('')}</div></div>` : '';
    const uniq = k => [...new Set(sc.map(p => p[k]).filter(Boolean))].sort();
    const darts = !f.cat || f.cat === 'dartpijlen';
    return (darts ? grp('Gewicht', 'w', Object.entries(BANDS).map(([k, [a, b, l]]) => [k, l, cnt(p => p.weight >= a && p.weight <= b)]).filter(o => o[2])) : '')
      + grp('Merk', 'b', uniq('brand').map(v => [v, v, cnt(p => p.brand === v)]))
      + grp('Materiaal', 'm', uniq('material').map(v => [v, v, cnt(p => p.material === v)]))
      + (darts ? grp('Grip-type', 'g', uniq('grip').map(v => [v, v, cnt(p => p.grip === v)])) : '')
      + `<div class="fgroup"><h4>Prijs</h4><div class="price-r"><input class="in" type="number" inputmode="decimal" min="0" placeholder="Min €" data-fp="min" value="${esc(f.min)}" aria-label="Minimumprijs"><span class="mute">–</span><input class="in" type="number" inputmode="decimal" min="0" placeholder="Max €" data-fp="max" value="${esc(f.max)}" aria-label="Maximumprijs"></div></div>
      <div class="fgroup"><div class="opts"><label class="chk"><input type="checkbox" data-fb="sale" ${f.sale ? 'checked' : ''}><span>Alleen aanbiedingen</span></label><label class="chk"><input type="checkbox" data-fb="stock" ${f.stock ? 'checked' : ''}><span>Direct leverbaar</span></label></div></div>`;
  }
  function chipsHtml() {
    const f = S.f, c = [];
    f.w.forEach(v => c.push(['w', v, BANDS[v][2]])); ['b', 'm', 'g'].forEach(k => f[k].forEach(v => c.push([k, v, v])));
    if (f.min) c.push(['min', '', 'Vanaf ' + eur(+f.min)]); if (f.max) c.push(['max', '', 'Tot ' + eur(+f.max)]);
    if (f.sale) c.push(['sale', '', 'Aanbiedingen']); if (f.stock) c.push(['stock', '', 'Direct leverbaar']);
    return c.map(([k, v, l]) => `<button class="chip" data-a="unf" data-k="${k}" data-v="${esc(v)}">${esc(l)} ${I('x')}</button>`).join('') + (c.length ? `<button class="chip clear" data-a="clearf">Wis alle filters</button>` : '');
  }
  function renderGrid() {
    const list = applyF(scope());
    $('#pgrid').innerHTML = list.length ? list.map(pcard).join('') : `<div class="empty"><h3>Geen producten gevonden</h3><p>Pas je filters aan of bekijk het volledige assortiment.</p><button class="btn btn-gold" data-a="clearf">Wis filters</button></div>`;
    $('#pcount').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'product' : 'producten'}`;
    $('#chips').innerHTML = chipsHtml();
    const fc = $('#fcount'); if (fc) { const n = S.f.w.size + S.f.b.size + S.f.m.size + S.f.g.size + (S.f.min ? 1 : 0) + (S.f.max ? 1 : 0) + S.f.sale + S.f.stock; fc.textContent = n ? `(${n})` : ''; }
    $('#fsApply') && ($('#fsApply').textContent = `Toon ${list.length} producten`);
  }
  function pageShop(cat, extras) {
    S.f = newFilters(cat, extras);
    const c = CAT[cat];
    const title = c ? c.name : S.f.sale ? 'Aanbiedingen' : 'Webshop';
    const sub = c ? c.blurb + '. Filter op gewicht, merk, materiaal en grip.' : 'Het complete assortiment voor de serieuze darter.';
    return phead(title, sub, [['home', 'Home'], ['webshop', 'Webshop']].concat(c ? [[`webshop-${cat}`, c.name]] : []).slice(0, c ? 3 : 2),
      `<div class="subnav"><a href="#webshop" class="${!cat ? 'on' : ''}">Alles</a>${B.categories.map(x => `<a href="#webshop-${x.id}" class="${cat === x.id ? 'on' : ''}">${x.name}</a>`).join('')}</div>`)
      + `<div class="wrap shop"><aside class="filters" aria-label="Filters" data-fwrap>${filterHtml()}</aside>
      <section><div class="tbar"><span class="cnt" id="pcount"></span><div class="r">
        <button class="btn btn-line btn-sm fbtn" data-a="fopen">${I('filter')} Filters <span id="fcount"></span></button>
        <label class="sr" for="sort">Sorteren</label><select class="sel" id="sort" data-sort>
          ${[['pop', 'Populariteit'], ['rating', 'Best beoordeeld'], ['asc', 'Prijs laag–hoog'], ['desc', 'Prijs hoog–laag'], ['new', 'Nieuwste']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></div></div>
        <div class="chips" id="chips"></div><div class="pgrid" id="pgrid"></div>
        <p class="sample">Voorbeeldassortiment: merken, producten en prijzen zijn fictief.</p></section></div>`;
  }

  /* ---------- Productpagina ---------- */
  function pageProduct(id) {
    const p = P[id]; if (!p) return page404();
    const c = CAT[p.cat], rel = B.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const rows = [['Merk', p.brand], ['Categorie', c.name], ['Gewicht', p.weight && p.weight + ' gram'], ['Materiaal', p.material], ['Grip-type', p.grip], ['Artikelnummer', 'B180-' + id.toUpperCase().slice(0, 14)]].filter(r => r[1]);
    return `<div class="wrap" style="padding-top:24px">${crumb([['home', 'Home'], ['webshop', 'Webshop'], ['webshop-' + c.id, c.name], ['', pTitle(p)]])}</div>
    <div class="wrap pdp"><div><div class="pdp-img">${B.productArt(p)}</div></div>
      <div class="pdp-info"><span class="pill">${esc(p.brand)}</span>${p.tag ? ` <span class="pill ${p.tag === 'Sale' ? 'live' : 'gold'}">${p.tag}</span>` : ''}
        <h1>${esc(pTitle(p))}</h1>${stars(p.rating)} <span class="mute" style="font-size:14px">${dec(p.rating)} · ${p.reviews} reviews</span>
        <div class="price">${p.oldPrice ? `<s>${eur(p.oldPrice)}</s>` : ''}${eur(p.price)}</div>
        <div class="stock ${p.stock < 10 ? 'low' : ''}"><i></i>${p.stock < 10 ? `Nog ${p.stock} op voorraad` : 'Op voorraad, direct leverbaar'}</div>
        <p class="pdp-desc">${esc(p.desc)}</p>
        <div class="buy"><div class="qty"><button data-a="qd" aria-label="Minder">${I('minus')}</button><input id="pq" type="number" min="1" max="${p.stock}" value="1" aria-label="Aantal"><button data-a="qi" aria-label="Meer">${I('plus')}</button></div>
          <button class="btn btn-gold" data-a="addq" data-id="${p.id}">${I('cart')} In winkelwagen</button></div>
        <div class="perks"><div>${I('truck')}Gratis verzending vanaf ${eur(SHIP_FREE)}, anders ${eur(SHIP)}</div><div>${I('ret')}30 dagen bedenktijd, gratis retour</div><div>${I('chat')}Twijfel over gewicht of grip? <a class="link" href="#contact">Vraag advies</a></div></div>
        <table class="spec-t"><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      </div></div>
    ${rel.length ? `<section class="related"><div class="wrap"><div class="sec-head"><h2>Ook interessant</h2></div><div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr))">${rel.map(pcard).join('')}</div></div></section>` : ''}`;
  }

  /* ---------- Winkelwagen & afrekenen ---------- */
  const steps = n => `<div class="steps">${['Winkelwagen', 'Gegevens & betaling', 'Bevestiging'].map((s, i) => `<span class="${i <= n ? 'on' : ''}"><i>${i + 1}</i>${s}</span>${i < 2 ? I('chevR') : ''}`).join('')}</div>`;
  function summary(btn) {
    const sub = cartSub(), ship = sub >= SHIP_FREE || !sub ? 0 : SHIP, pct = Math.min(100, sub / SHIP_FREE * 100);
    return `<aside class="sum"><h3>Overzicht</h3>
      <div class="sum-r"><span>Subtotaal (${cartCount()})</span><span>${eur(sub)}</span></div>
      <div class="sum-r"><span>Verzending</span><span>${ship ? eur(ship) : '<b class="gold">Gratis</b>'}</span></div>
      ${sub < SHIP_FREE ? `<div class="ship-bar">Nog ${eur(SHIP_FREE - sub)} tot gratis verzending<div class="bar"><i style="width:${pct}%"></i></div></div>` : ''}
      <div class="sum-r tot"><span>Totaal <small class="mute" style="font-weight:400">incl. btw</small></span><b>${eur(sub + ship)}</b></div>
      ${btn}
      <div class="pay" style="margin-top:16px;justify-content:center"><span><i style="background:#CC0066"></i>iDEAL</span><span><i style="background:#1E6EB7"></i>Bancontact</span><span><i style="background:#111"></i>Creditcard</span></div></aside>`;
  }
  function pageCart() {
    if (!S.cart.length) return phead('Winkelwagen', null, [['home', 'Home'], ['', 'Winkelwagen']]) + `<div class="wrap"><div class="done"><div class="tick" style="background:var(--bg3);color:var(--mute)">${I('cart')}</div><h2>Je winkelwagen is leeg</h2><p>Tijd voor nieuwe pijlen? Ontdek ons assortiment.</p><a class="btn btn-gold" href="#webshop">Naar de webshop ${I('arrow')}</a></div></div>`;
    return phead('Winkelwagen', null, [['home', 'Home'], ['', 'Winkelwagen']]) + `<div class="wrap cart"><section>${steps(0)}
      ${S.cart.map(i => { const p = P[i.id]; return `<div class="citem"><a class="th" href="#product-${p.id}">${B.productArt(p)}</a>
        <div><a class="nm" href="#product-${p.id}">${esc(pTitle(p))}</a><div class="sp">${esc(p.brand)} · ${eur(p.price)} per stuk</div>
        <div class="ctl"><div class="qty"><button data-a="cq" data-id="${p.id}" data-d="-1" aria-label="Minder">${I('minus')}</button><input type="number" value="${i.q}" min="1" data-cqi="${p.id}" aria-label="Aantal"><button data-a="cq" data-id="${p.id}" data-d="1" aria-label="Meer">${I('plus')}</button></div>
        <button class="rm" data-a="rm" data-id="${p.id}">${I('trash')}Verwijder</button></div></div>
        <div class="lp">${eur(p.price * i.q)}</div></div>`; }).join('')}
      <a class="link" href="#webshop" style="margin-top:18px">${I('chevL')} Verder winkelen</a></section>
      ${summary(`<a class="btn btn-gold btn-block" href="#afrekenen" style="margin-top:14px">Veilig afrekenen ${I('lock')}</a>`)}</div>`;
  }
  const fld = (name, label, opt = {}) => `<div class="fld"><label for="f-${name}">${label}${opt.req ? ' <i>*</i>' : ''}</label>${opt.sel ? `<select class="sel" id="f-${name}" name="${name}" ${opt.req ? 'required' : ''}>${opt.sel.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>` : opt.area ? `<textarea class="in" id="f-${name}" name="${name}" ${opt.req ? 'required' : ''}></textarea>` : `<input class="in" id="f-${name}" name="${name}" type="${opt.type || 'text'}" ${opt.req ? 'required' : ''} ${opt.ac ? `autocomplete="${opt.ac}"` : ''} ${opt.val ? `value="${esc(opt.val)}"` : ''} ${opt.ph ? `placeholder="${esc(opt.ph)}"` : ''}>`}<span class="em">${opt.em || 'Vul dit veld in.'}</span></div>`;
  function pageCheckout() {
    if (!S.cart.length) { location.hash = 'winkelwagen'; return ''; }
    const u = S.user || {};
    return phead('Afrekenen', null, [['home', 'Home'], ['winkelwagen', 'Winkelwagen'], ['', 'Afrekenen']]) + `<div class="wrap cart"><section>${steps(1)}
      <form class="card" data-form="checkout" novalidate style="display:grid;gap:14px">
        <h3>Contactgegevens</h3>
        <div class="frow">${fld('naam', 'Volledige naam', { req: 1, ac: 'name', val: u.name })}${fld('email', 'E-mailadres', { req: 1, type: 'email', ac: 'email', val: u.email, em: 'Vul een geldig e-mailadres in.' })}</div>
        <h3 style="margin-top:10px">Bezorgadres</h3>
        <div class="frow">${fld('postcode', 'Postcode', { req: 1, ac: 'postal-code', ph: '1234 AB' })}${fld('huisnr', 'Huisnummer', { req: 1 })}</div>
        <div class="frow">${fld('straat', 'Straat', { req: 1, ac: 'address-line1' })}${fld('plaats', 'Plaats', { req: 1, ac: 'address-level2' })}</div>
        ${fld('land', 'Land', { sel: ['Nederland', 'België'] })}
        <h3 style="margin-top:10px">Betaalmethode</h3>
        <div class="paym">${[['ideal', 'iDEAL', '#CC0066'], ['bancontact', 'Bancontact', '#1E6EB7'], ['card', 'Creditcard (Visa, Mastercard)', '#111']].map(([v, l, c], i) => `<label class="chk"><input type="radio" name="pay" value="${v}" ${i ? '' : 'checked'}><span style="display:flex;align-items:center;gap:10px"><i style="width:12px;height:12px;border-radius:3px;background:${c};display:inline-block"></i>${l}</span></label>`).join('')}</div>
        <label class="chk" style="margin-top:6px"><input type="checkbox" name="nb"><span>Houd me op de hoogte van acties en nieuwe toernooien</span></label>
        <button class="btn btn-gold btn-block" type="submit">${I('lock')} Bestelling plaatsen</button>
        <p class="note">Demo-omgeving: er wordt niet echt betaald en er wordt niets verzonden. Koppel hier later je betaalprovider (bijv. Mollie of Stripe).</p>
      </form></section>${summary('')}</div>`;
  }
  function pageDone() {
    const o = store.get('lastOrder', null);
    return `<div class="wrap"><div class="done">${steps(2)}<div class="tick">${I('check')}</div><h2>Bedankt voor je bestelling!</h2>
      <p>${o ? `Bestelnummer <b style="color:#fff">${esc(o.nr)}</b> · ${eur(o.total)} · betaald met ${esc(o.pay)}.<br>We gaan direct voor je aan de slag.` : 'Je bestelling is geplaatst.'}</p>
      <div class="hero-cta" style="justify-content:center"><a class="btn btn-gold" href="#webshop">Verder winkelen</a><a class="btn btn-line" href="#toernooien">Bekijk toernooien</a></div></div></div>`;
  }

  /* ======================================================
     AMATEUR PLATFORM
     ====================================================== */
  function pageResults() {
    const played = B.league.played(), dates = [...new Set(played.map(m => m.date))].sort().reverse();
    return phead('Uitslagen', 'Alle gespeelde competitiewedstrijden met legs, gemiddelden, 180\'s en de hoogste finishes.', [['home', 'Home'], ['uitslagen', 'Amateur Competitie'], ['', 'Uitslagen']], compNav('uitslagen'))
      + `<div class="wrap" style="padding-bottom:72px"><div class="kpis" id="rkpi"></div>
      <div class="fbar">
        <div class="fld"><label for="rdiv">Divisie</label><select class="sel" id="rdiv" data-r="resDiv"><option value="">Alle divisies</option>${B.divisions.map(d => `<option value="${d.id}" ${S.resDiv === d.id ? 'selected' : ''}>${d.name}</option>`).join('')}</select></div>
        <div class="fld"><label for="rdate">Speeldatum</label><select class="sel" id="rdate" data-r="resDate"><option value="">Alle speelrondes</option>${dates.map(d => `<option value="${d}" ${S.resDate === d ? 'selected' : ''}>${fDate(d, true)}</option>`).join('')}</select></div>
        <div class="fld"><label for="rq">Team zoeken</label><input class="in" id="rq" type="search" placeholder="Bijv. Checkout Kings" data-r="resQ" value="${esc(S.resQ)}"></div>
      </div><div id="rlist"></div><p class="sample">Voorbeeldgegevens: teams, spelers en uitslagen zijn fictief.</p></div>`;
  }
  function renderResults() {
    const q = S.resQ.trim().toLowerCase();
    const ms = B.league.played().filter(m => (!S.resDiv || m.div === S.resDiv) && (!S.resDate || m.date === S.resDate) && (!q || (m.home.name + m.away.name).toLowerCase().includes(q)))
      .sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : a.div.localeCompare(b.div));
    const n180 = ms.reduce((s, m) => s + m.sh + m.sa, 0);
    const bestAvg = ms.flatMap(m => [[m.ah, m.home], [m.aa, m.away]]).sort((a, b) => b[0] - a[0])[0];
    const bestF = [...ms].sort((a, b) => b.hf.v - a.hf.v)[0];
    $('#rkpi').innerHTML = `<div class="kpi"><span>Wedstrijden</span><b>${ms.length}</b><small>in deze selectie</small></div>
      <div class="kpi hl"><span>Totaal 180's</span><b>${n180}</b><small>${ms.length ? dec(n180 / ms.length) + ' per wedstrijd' : '–'}</small></div>
      <div class="kpi"><span>Hoogste teamgemiddelde</span><b>${bestAvg ? dec(bestAvg[0]) : '–'}</b><small>${bestAvg ? esc(bestAvg[1].name) : ''}</small></div>
      <div class="kpi hl"><span>Hoogste finish</span><b>${bestF ? bestF.hf.v : '–'}</b><small>${bestF ? esc(bestF.hf.player) : ''}</small></div>`;
    if (!ms.length) { $('#rlist').innerHTML = `<div class="empty"><h3>Geen wedstrijden gevonden</h3><p>Probeer een andere divisie, datum of zoekterm.</p></div>`; return; }
    let html = '', cur = '';
    ms.forEach(m => {
      const key = m.date;
      if (key !== cur) { cur = key; html += `<div class="round-h">${fDate(m.date, true)} <small>Speelronde ${m.round}</small></div>`; }
      const hw = m.gh > m.ga, s180 = o => Object.entries(o).map(([p, n]) => `${esc(p)}${n > 1 ? ' (' + n + ')' : ''}`).join(', ');
      html += `<article class="match">
        <div class="side"><span class="tn ${hw ? '' : 'l'}">${esc(m.home.name)}</span><div class="st"><span>Legs <b>${m.lh}</b></span><span>Gem. <b>${dec(m.ah)}</b></span><span class="s180">${m.sh}× 180</span></div></div>
        <div class="mid"><div class="big"><span class="${hw ? 'w' : ''}">${m.gh}</span><span class="mute">–</span><span class="${hw ? '' : 'w'}">${m.ga}</span></div><div class="div">${m.divName}</div></div>
        <div class="side r"><span class="tn ${hw ? 'l' : ''}">${esc(m.away.name)}</span><div class="st"><span>Legs <b>${m.la}</b></span><span>Gem. <b>${dec(m.aa)}</b></span><span class="s180">${m.sa}× 180</span></div></div>
        <div class="hfr"><span>Hoogste finish: <b>${m.hf.v}</b> ${esc(m.hf.player)}</span>${m.sh + m.sa ? `<span>180's: ${[s180(m.s180h), s180(m.s180a)].filter(Boolean).join(', ')}</span>` : ''}</div></article>`;
    });
    $('#rlist').innerHTML = html;
  }

  function pageStandings() {
    const d = B.divisions.find(x => x.id === S.stDiv) || B.divisions[0];
    const rows = B.league.standings(d.id), ld = B.league.leaders(d.id);
    const avgs = [...rows].sort((a, b) => b.avg - a.avg).slice(0, 5);
    const lastRound = Math.max(0, ...rows.map(r => r.g));
    return phead('Standen', `Seizoen 2026/27 · na speelronde ${lastRound}. Winst levert 2 punten op; bij gelijke stand telt het legsaldo.`, [['home', 'Home'], ['uitslagen', 'Amateur Competitie'], ['', 'Standen']], compNav('standen'))
      + `<div class="wrap" style="padding:28px 20px 72px">
      <div class="seg" role="tablist" style="margin-bottom:18px">${B.divisions.map(x => `<button class="${x.id === d.id ? 'on' : ''}" data-a="stdiv" data-id="${x.id}">${x.name}</button>`).join('')}</div>
      <div class="tbl-w"><table class="tbl"><thead><tr><th>#</th><th class="tl">Team</th><th>G</th><th>W</th><th>V</th><th>Legs +/-</th><th class="hm">Gem.</th><th class="hm">Vorm</th><th>Ptn</th></tr></thead>
      <tbody>${rows.map((r, i) => { const ld = r.lf - r.la; return `<tr class="${i < 2 ? 'zone-p' : i === rows.length - 1 ? 'zone-d' : ''}"><td>${posB(i)}</td><td class="tl team">${esc(r.t.name)}<span>${esc(r.t.city)}</span></td><td>${r.g}</td><td>${r.w}</td><td>${r.v}</td>
        <td class="${ld > 0 ? 'plus' : ld < 0 ? 'min' : ''}">${ld > 0 ? '+' : ''}${ld}</td><td class="hm">${dec(r.avg)}</td><td class="hm"><span class="form">${r.form.map(f => `<i class="${f}">${f}</i>`).join('')}</span></td><td class="pts">${r.pts}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="legend"><span><i style="background:var(--gold)"></i>Kampioen / promotie</span><span><i style="background:var(--red)"></i>Degradatie</span><span>G = gespeeld · W = gewonnen · V = verloren</span></div>
      <div class="leaders">
        <div class="leader"><h4>Meeste 180's</h4><ol>${ld.s180.map(x => `<li><span>${esc(x.p)} <span class="mute">· ${esc(x.t.name)}</span></span><b>${x.n}</b></li>`).join('')}</ol></div>
        <div class="leader"><h4>Hoogste finishes</h4><ol>${ld.fin.map(x => `<li><span>${esc(x.p)} <span class="mute">· ${fDate(x.date)}</span></span><b>${x.v}</b></li>`).join('')}</ol></div>
        <div class="leader"><h4>Beste teamgemiddelde</h4><ol>${avgs.map(x => `<li><span>${esc(x.t.name)}</span><b>${dec(x.avg)}</b></li>`).join('')}</ol></div>
      </div><p class="sample">Voorbeeldgegevens: teams, spelers en standen zijn fictief.</p></div>`;
  }

  function pageTournaments() {
    const regions = [...new Set(B.tournaments.map(t => t.region))].sort(), levels = [...new Set(B.tournaments.map(t => t.level))];
    return phead('Toernooiplanner', 'Alle aankomende amateurtoernooien op één plek. Bekijk de agenda en schrijf je direct in.', [['home', 'Home'], ['uitslagen', 'Amateur Competitie'], ['', 'Toernooiplanner']], compNav('toernooien'))
      + `<div class="wrap" style="padding:28px 20px 72px">
      <div class="fbar" style="align-items:end">
        <div class="fld"><label for="treg">Regio</label><select class="sel" id="treg" data-t="tRegion"><option value="">Heel Nederland</option>${regions.map(r => `<option ${S.tRegion === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
        <div class="fld"><label for="tlev">Categorie</label><select class="sel" id="tlev" data-t="tLevel"><option value="">Alle categorieën</option>${levels.map(r => `<option ${S.tLevel === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
        <div class="fld" style="flex:0 0 auto"><span class="lbl">Weergave</span><div class="seg">${[['lijst', 'list', 'Lijst'], ['kalender', 'cal', 'Kalender']].map(([v, ic, l]) => `<button data-a="tview" data-v="${v}" class="${S.tView === v ? 'on' : ''}">${I(ic)}${l}</button>`).join('')}</div></div>
      </div><div id="tout"></div><p class="sample">Voorbeeldgegevens: toernooien, locaties en plekken zijn fictief.</p></div>`;
  }
  const tFiltered = () => upcomingT().filter(t => (!S.tRegion || t.region === S.tRegion) && (!S.tLevel || t.level === S.tLevel));
  const tcard = t => `<article class="tcard">${dblk(t.date)}<div><h3>${esc(t.name)}</h3>
      <div class="tmeta"><span>${I('pin')}${esc(t.venue)}, ${esc(t.city)}</span><span>${I('clock')}${t.time} uur</span><span>${I('target')}${esc(t.format)}</span></div>
      <div class="tags"><span class="pill">${esc(t.level)}</span><span class="pill">Regio ${esc(t.region)}</span>${spotsLeft(t) && spotsLeft(t) <= 8 ? '<span class="pill live">Bijna vol</span>' : ''}${(S.regs[t.id] || []).length ? '<span class="pill green">Ingeschreven</span>' : ''}</div></div>
      ${spotsHtml(t, true)}</article>`;
  function renderTournaments() {
    const list = tFiltered(), out = $('#tout'); if (!out) return;
    if (S.tView === 'lijst') {
      out.innerHTML = list.length ? `<div class="tlist">${list.map(tcard).join('')}</div>` : `<div class="empty"><h3>Geen toernooien gevonden</h3><p>Kies een andere regio of categorie.</p></div>`;
      return;
    }
    if (!S.calM) { const f = list[0] ? B.parseDate(list[0].date) : new Date(); S.calM = [f.getFullYear(), f.getMonth()]; }
    const [y, m] = S.calM, first = new Date(y, m, 1), start = new Date(y, m, 1 - ((first.getDay() + 6) % 7));
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i); const s = iso(d);
      if (i >= 35 && d.getMonth() !== m) break;
      const evs = list.filter(t => t.date === s);
      cells += `<div class="cal-d ${d.getMonth() !== m ? 'out' : ''} ${s === B.todayISO ? 'today' : ''}"><span class="n">${d.getDate()}</span>${evs.map(t => `<button class="ev ${spotsLeft(t) ? '' : 'full'}" data-a="reg" data-id="${t.id}" title="${esc(t.name)}" aria-label="${esc(t.name)}, ${fDate(t.date)}">${esc(t.city)}</button>`).join('')}</div>`;
    }
    const inMonth = list.filter(t => { const d = B.parseDate(t.date); return d.getFullYear() === y && d.getMonth() === m; });
    out.innerHTML = `<div class="cal"><div class="cal-h"><button class="ibtn" data-a="calm" data-d="-1" aria-label="Vorige maand">${I('chevL')}</button><h3>${MONTHS[m]} ${y}</h3><button class="ibtn" data-a="calm" data-d="1" aria-label="Volgende maand">${I('chevR')}</button></div>
      <div class="cal-g">${['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map(d => `<span class="dn">${d}</span>`).join('')}${cells}</div></div>
      <div class="cal-list tlist">${inMonth.length ? inMonth.map(tcard).join('') : `<div class="empty"><h3>Geen toernooien in ${MONTHS[m]}</h3><p>Blader naar een andere maand.</p></div>`}</div>`;
  }

  /* ---------- Inschrijfformulier (modal) ---------- */
  function openReg(id) {
    const t = B.tournaments.find(x => x.id === id); if (!t) return;
    const u = S.user || {};
    openModal(`Inschrijven`, `<div class="msum">${dblk(t.date)}<div><b>${esc(t.name)}</b><span>${fDate(t.date, true)} · ${t.time} uur<br>${esc(t.venue)}, ${esc(t.city)} · ${eur(t.fee)} ${t.feeNote || ''}</span></div></div>
      ${spotsHtml(t, false).replace('class="spots"', 'class="spots" style="width:auto;margin:14px 0 18px"')}
      <form data-form="reg" data-id="${t.id}" novalidate>
        ${fld('naam', 'Volledige naam', { req: 1, ac: 'name', val: u.name })}
        <div class="frow">${fld('email', 'E-mailadres', { req: 1, type: 'email', ac: 'email', val: u.email, em: 'Vul een geldig e-mailadres in.' })}${fld('tel', 'Telefoonnummer', { req: 1, type: 'tel', ac: 'tel', em: 'Vul een telefoonnummer in.' })}</div>
        ${t.pairs ? fld('partner', 'Naam teamgenoot', { req: 1 }) : ''}
        ${t.level === 'Jeugd' ? fld('ouder', 'Naam ouder / verzorger', { req: 1 }) : ''}
        ${fld('club', 'Vereniging of team (optioneel)', { val: u.team })}
        <label class="chk"><input type="checkbox" name="akkoord" required><span>Ik ga akkoord met het toernooireglement en betaal het inschrijfgeld van ${eur(t.fee)} ter plaatse.</span></label>
        <span class="em" id="akErr" style="display:none;color:#FCA5A5;font-size:13px">Ga akkoord met het reglement om je in te schrijven.</span>
        <button class="btn btn-gold btn-block" type="submit">Inschrijving bevestigen</button>
        <p class="note">Demo: inschrijvingen worden alleen in deze browser bewaard.</p>
      </form>`);
  }

  /* ======================================================
     OVERIGE PAGINA'S
     ====================================================== */
  function pageAbout() {
    return phead('Over ons', 'Bullseye180.nl is opgericht door darters, voor darters.', [['home', 'Home'], ['', 'Over ons']]) + `
    <section class="sec"><div class="wrap split"><div class="prose">
      <h2 style="margin-top:0">Van de kroeg tot de Amateur Cup</h2>
      <p>Darts is meer dan een spel: het is de vrijdagavond met je team, de spanning op een beslissende dubbel en die ene 180 waar je nog weken over praat. Bullseye180.nl brengt alles samen wat je daarvoor nodig hebt.</p>
      <p>In onze webshop vind je zorgvuldig geselecteerde pijlen, borden en accessoires. Op het amateurplatform volg je uitslagen, standen en toernooien, en schrijf je je met een paar tikken in voor het volgende evenement.</p>
      <div class="hero-cta" style="margin-top:26px"><a class="btn btn-gold" href="#webshop">Naar de webshop</a><a class="btn btn-line" href="#contact">Neem contact op</a></div></div>
      <div class="pdp-img" style="position:static"><svg viewBox="-210 -210 420 420">${B.boardG()}</svg></div></div></section>
    <section class="sec" style="padding-top:0"><div class="wrap"><h2>Waar we voor staan</h2><div class="vals">
      ${[['target', 'Kwaliteit eerst', 'We verkopen alleen materiaal waar we zelf mee zouden gooien, van instapset tot 95% tungsten.'], ['chat', 'Eerlijk advies', 'Welk gewicht, welke grip? We denken mee op basis van jouw worp, niet op basis van de duurste optie.'], ['users', 'Voor de amateur', 'Competities en toernooien op elk niveau, met heldere uitslagen en eenvoudige inschrijving.']]
        .map(([ic, h, p]) => `<div class="card"><span class="ic">${I(ic)}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>`;
  }
  function pageContact() {
    return phead('Contact', 'Vragen over een bestelling, advies over je set of iets over de competitie? We helpen je graag.', [['home', 'Home'], ['', 'Contact']]) + `
    <div class="wrap contact"><div class="card"><form data-form="contact" novalidate>
      <div class="frow">${fld('naam', 'Naam', { req: 1, ac: 'name', val: S.user && S.user.name })}${fld('email', 'E-mailadres', { req: 1, type: 'email', ac: 'email', val: S.user && S.user.email, em: 'Vul een geldig e-mailadres in.' })}</div>
      <div class="frow">${fld('onderwerp', 'Onderwerp', { sel: ['Persoonlijk advies', 'Mijn bestelling', 'Retourneren', 'Competitie & uitslagen', 'Toernooien', 'Overig'] })}${fld('order', 'Bestelnummer (optioneel)')}</div>
      ${fld('bericht', 'Bericht', { req: 1, area: 1 })}
      <button class="btn btn-gold" type="submit" style="justify-self:start">Verstuur bericht ${I('arrow')}</button>
      <p class="note">Demo: het formulier wordt nog niet echt verstuurd.</p></form></div>
      <div class="cinfo">
        <div class="card">${I('mail')}<div><b>E-mail</b><span>info@bullseye180.nl</span></div></div>
        <div class="card">${I('clock')}<div><b>Klantenservice</b><span>Maandag t/m vrijdag, 9:00–17:30</span></div></div>
        <div class="card">${I('target')}<div><b>Persoonlijk advies</b><span>Vertel ons je huidige set, gewicht en worp: we adviseren je een passende setup.</span></div></div>
        <div class="card">${I('trophy')}<div><b>Toernooi organiseren?</b><span>Zet jouw amateurtoernooi gratis in onze toernooiplanner.</span></div></div>
      </div></div>`;
  }
  const INFO = {
    verzending: ['Verzending & levering', [['Levertijd', 'Op werkdagen besteld vóór 16:00 uur? Dan versturen we je pakket dezelfde dag. Levering in Nederland en België volgt meestal binnen 1–2 werkdagen.'], ['Verzendkosten', `Bestellingen vanaf ${eur(SHIP_FREE)} versturen we gratis. Daaronder rekenen we ${eur(SHIP)}.`], ['Track & trace', 'Zodra je pakket onderweg is, ontvang je een track & trace-code per e-mail.']]],
    retourneren: ['Retourneren', [['30 dagen bedenktijd', 'Niet tevreden? Je hebt 30 dagen de tijd om je aankoop te retourneren. Producten moeten ongebruikt zijn en in de originele verpakking zitten.'], ['Zo werkt het', 'Meld je retour aan via het contactformulier met je bestelnummer. Je ontvangt een retourlabel en we storten het aankoopbedrag binnen 14 dagen terug.'], ['Uitzonderingen', 'Pijlen waarvan de punten zijn gebruikt of verwijderd, en gepersonaliseerde producten, kunnen we niet terugnemen.']]],
    faq: ['Veelgestelde vragen', null],
    voorwaarden: ['Algemene voorwaarden', [['Toepasselijkheid', 'Deze voorwaarden gelden voor alle bestellingen via Bullseye180.nl en voor inschrijvingen voor toernooien in de toernooiplanner.'], ['Prijzen', 'Alle prijzen zijn in euro’s en inclusief btw. Kennelijke fouten in prijzen binden ons niet.'], ['Toernooi-inschrijving', 'Inschrijfgeld wordt ter plaatse voldaan. Afmelden kan kosteloos tot 48 uur voor aanvang.']]],
    privacy: ['Privacy', [['Welke gegevens', 'We verwerken alleen de gegevens die nodig zijn om je bestelling te leveren of je inschrijving te verwerken: naam, contactgegevens en adres.'], ['Uitslagen', 'Bij competitie-uitslagen tonen we alleen spelersnamen en sportieve statistieken.'], ['Jouw rechten', 'Je kunt je gegevens altijd inzien, laten wijzigen of laten verwijderen via het contactformulier.']]]
  };
  const FAQ = [['Welk gewicht dartpijl past bij mij?', 'De meeste darters gooien tussen de 20 en 24 gram. Lichtere pijlen vragen een snellere, vlakkere worp; zwaardere pijlen vliegen stabieler met een rustige worp. Twijfel je? Neem contact op voor persoonlijk advies.'], ['Wat is het verschil tussen 80%, 90% en 95% tungsten?', 'Hoe hoger het percentage tungsten, hoe dunner de barrel bij hetzelfde gewicht. Dunnere pijlen groeperen strakker, waardoor je makkelijker meerdere pijlen in de triple 20 krijgt.'], ['Hoe schrijf ik me in voor een toernooi?', 'Ga naar de toernooiplanner, kies een toernooi en klik op Inschrijven. Vul je gegevens in en bevestig. Het inschrijfgeld betaal je op de dag zelf.'], ['Kan mijn team meedoen aan de competitie?', 'Ja! Stuur ons een bericht via het contactformulier met je teamnaam, speellocatie en het aantal spelers. We nemen contact op over de indeling.'], ['Hoe snel wordt mijn bestelling geleverd?', 'Op werkdagen vóór 16:00 besteld, wordt dezelfde dag verzonden. In de meeste gevallen heb je je pakket binnen 1–2 werkdagen.']];
  function pageInfo(k) {
    const [t, secs] = INFO[k];
    return phead(t, null, [['home', 'Home'], ['', t]]) + `<section class="sec" style="padding-top:40px"><div class="wrap prose">${secs ? secs.map(([h, p], i) => `<h2 style="${i ? '' : 'margin-top:0'}">${h}</h2><p>${p}</p>`).join('')
      : `<div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}${I('plus')}</summary><p>${a}</p></details>`).join('')}</div>`}
      <p style="margin-top:36px"><a class="btn btn-line" href="#contact">Nog een vraag? Neem contact op</a></p></div></section>`;
  }
  function page404() {
    return `<div class="wrap"><div class="done"><div class="tick" style="background:rgba(220,38,38,.12);color:var(--red2)">${I('target')}</div><h2>Net naast de dubbel</h2><p>Deze pagina bestaat niet (meer). Probeer het opnieuw vanaf de homepage.</p><a class="btn btn-gold" href="#home">Naar home</a></div></div>`;
  }

  /* ======================================================
     ROUTER
     ====================================================== */
  const TITLES = { home: 'Professionele dartartikelen & amateurplatform', uitslagen: 'Uitslagen', standen: 'Standen', toernooien: 'Toernooiplanner', 'over-ons': 'Over ons', contact: 'Contact', winkelwagen: 'Winkelwagen', afrekenen: 'Afrekenen', bedankt: 'Bedankt' };
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    const [base, ...extras] = h.split('--');
    let html, nav = base, title = TITLES[base], after = null;
    if (base === 'home' || base === '') html = pageHome();
    else if (base === 'webshop' || base.startsWith('webshop-')) { const cat = base.slice(8) || null; html = pageShop(CAT[cat] ? cat : null, extras); nav = 'webshop'; title = CAT[cat] ? CAT[cat].name : 'Webshop'; after = () => { $('#sort').value = S.f.sort; renderGrid(); }; }
    else if (base.startsWith('product-')) { const p = P[base.slice(8)]; html = pageProduct(base.slice(8)); nav = 'webshop'; title = p ? pTitle(p) : 'Product'; }
    else if (base === 'winkelwagen') html = pageCart();
    else if (base === 'afrekenen') html = pageCheckout();
    else if (base === 'bedankt') html = pageDone();
    else if (base === 'uitslagen') { html = pageResults(); nav = 'competitie'; after = renderResults; }
    else if (base === 'standen') { html = pageStandings(); nav = 'competitie'; }
    else if (base === 'toernooien') { html = pageTournaments(); nav = 'competitie'; after = renderTournaments; }
    else if (base === 'over-ons') html = pageAbout();
    else if (base === 'contact') html = pageContact();
    else if (INFO[base]) { html = pageInfo(base); title = INFO[base][0]; }
    else { html = page404(); title = 'Pagina niet gevonden'; }
    if (html === '') return;
    $('#main').innerHTML = html;
    after && after();
    document.title = `${title || 'Bullseye180.nl'} | Bullseye180.nl`;
    $$('.nav-a').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
    closeAll(); $('#hdr').classList.remove('sopen');
    const ae = document.activeElement;
    if (ae && ae.closest && ae.closest('.nav')) $('#hdr').classList.add('nomega');
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    window.scrollTo(0, 0);
  }

  /* ======================================================
     OVERLAYS: drawer, filtersheet, modal, toast
     ====================================================== */
  function openDrawer(id) { const d = $('#' + id); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeAll() {
    $$('.drawer.open,.modal.open').forEach(d => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); });
    document.body.style.overflow = '';
  }
  function openModal(title, body) {
    $('#modal').innerHTML = `<div class="scrim" data-a="close"></div><div class="mbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="panel-h"><h3>${esc(title)}</h3><button class="ibtn" data-a="close" aria-label="Sluiten">${I('x')}</button></div><div class="mbody">${body}</div></div>`;
    openDrawer('modal');
    setTimeout(() => { const f = $('#modal input:not([type=checkbox]):not([type=radio])'); f && !f.value && window.innerWidth > 700 && f.focus(); }, 60);
  }
  function openFilters() {
    $('#fsheet').innerHTML = `<div class="scrim" data-a="close"></div><div class="panel"><div class="panel-h"><h3>Filters</h3><button class="ibtn" data-a="close" aria-label="Sluiten">${I('x')}</button></div>
      <div class="pbody-f" data-fwrap>${filterHtml()}</div><div class="pfoot-f"><button class="btn btn-line" data-a="clearf">Wissen</button><button class="btn btn-gold" style="flex:1" data-a="close" id="fsApply"></button></div></div>`;
    openDrawer('fsheet'); renderGrid();
  }
  let toastT;
  function toast(msg, link) {
    const t = $('#toast'); t.innerHTML = `${I('check')}<span>${msg}</span>${link ? `<a href="${link[0]}">${link[1]}</a>` : ''}`;
    t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3600);
  }
  function accountModal(tab = 'login') {
    if (S.user) {
      const mine = B.tournaments.filter(t => (S.regs[t.id] || []).length);
      openModal('Mijn account', `<div class="msum"><span class="avatar" style="width:48px;height:48px;font-size:20px">${esc(S.user.name[0] || '?').toUpperCase()}</span><div><b>${esc(S.user.name)}</b><span>${esc(S.user.email)} · ${S.user.type === 'speler' ? 'Speler' + (S.user.team ? ' bij ' + esc(S.user.team) : '') : 'Koper'}</span></div></div>
        <h3 style="font-size:20px;margin:18px 0 8px">Mijn toernooi-inschrijvingen</h3>
        ${mine.length ? mine.map(t => `<div class="tour">${dblk(t.date)}<div class="i"><b>${esc(t.name)}</b><span>${esc(t.city)} · ref. ${esc(S.regs[t.id][S.regs[t.id].length - 1].ref)}</span></div></div>`).join('') : '<p class="mute" style="font-size:15px">Nog geen inschrijvingen. <a class="link" href="#toernooien">Bekijk toernooien</a></p>'}
        <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><a class="btn btn-gold" href="#winkelwagen">${I('cart')} Winkelwagen</a><button class="btn btn-line" data-a="logout">${I('logout')} Uitloggen</button></div>`);
      return;
    }
    const reg = tab === 'register';
    openModal(reg ? 'Account aanmaken' : 'Inloggen', `<div class="seg" style="margin-bottom:18px;display:flex">${[['login', 'Inloggen'], ['register', 'Account aanmaken']].map(([v, l]) => `<button style="flex:1" class="${tab === v ? 'on' : ''}" data-a="acctab" data-v="${v}">${l}</button>`).join('')}</div>
      <form data-form="${reg ? 'register' : 'login'}" novalidate>
        ${reg ? `<div><span class="lbl">Ik ben een</span><div class="paym" style="grid-template-columns:1fr 1fr">${[['koper', 'Koper'], ['speler', 'Speler']].map(([v, l], i) => `<label class="chk"><input type="radio" name="type" value="${v}" ${i ? '' : 'checked'} data-a="acctype"><span>${l}</span></label>`).join('')}</div></div>
          ${fld('naam', 'Naam', { req: 1, ac: 'name' })}` : ''}
        ${fld('email', 'E-mailadres', { req: 1, type: 'email', ac: 'email', em: 'Vul een geldig e-mailadres in.' })}
        ${fld('pw', 'Wachtwoord', { req: 1, type: 'password', ac: reg ? 'new-password' : 'current-password', em: 'Minimaal 6 tekens.' })}
        ${reg ? `<div id="teamFld" style="display:none">${fld('team', 'Team of vereniging (optioneel)')}</div>` : ''}
        <button class="btn btn-gold btn-block" type="submit">${reg ? 'Account aanmaken' : 'Inloggen'}</button>
        <p class="note">Eén account voor de webshop én het amateurplatform. Demo: gegevens worden alleen in deze browser bewaard.</p>
      </form>`);
  }

  /* ======================================================
     ZOEKEN met live-suggesties
     ====================================================== */
  const INDEX = [
    ...B.products.map(p => ({ g: 'Producten', l: pTitle(p), s: `${p.brand} · ${eur(p.price)}`, h: '#product-' + p.id, k: `${p.name} ${p.brand} ${p.material} ${p.grip || ''} ${CAT[p.cat].name} ${p.weight ? p.weight + 'g ' + p.weight + ' gram' : ''}`, th: B.productArt(p) })),
    ...B.categories.map(c => ({ g: 'Categorieën', l: c.name, s: c.blurb, h: '#webshop-' + c.id, k: c.name, th: B.catArt(c.id) })),
    ...B.tournaments.map(t => ({ g: 'Toernooien', l: t.name, s: `${fDate(t.date)} · ${t.city}`, h: '#toernooien', k: `${t.name} ${t.city} ${t.venue} toernooi`, th: `<b style="font-family:var(--h);font-size:18px;color:var(--gold)">${B.parseDate(t.date).getDate()}</b>`, t: t.id })),
    ...B.league.teams.map(t => ({ g: 'Teams', l: t.name, s: `${t.city} · ${B.divisions.find(d => d.id === t.div).name}`, h: '#standen', k: t.name + ' ' + t.city, th: I('users'), div: t.div })),
    ...[['Uitslagen', '#uitslagen', 'chart'], ['Standen', '#standen', 'trophy'], ['Toernooiplanner', '#toernooien', 'cal'], ['Contact', '#contact', 'mail'], ['Verzending & levering', '#verzending', 'truck'], ['Retourneren', '#retourneren', 'ret']].map(([l, h, ic]) => ({ g: 'Pagina\'s', l, s: '', h, k: l, th: I(ic) }))
  ];
  const hl = (s, q) => { const i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
  function suggest(inp) {
    const box = inp.nextElementSibling, q = inp.value.trim().toLowerCase();
    if (!q) { box.classList.remove('open'); return; }
    const words = q.split(/\s+/);
    const hits = INDEX.filter(x => words.every(w => (x.l + ' ' + x.k).toLowerCase().includes(w)));
    const groups = {};
    hits.forEach(x => { (groups[x.g] = groups[x.g] || []).length < 4 && groups[x.g].push(x); });
    box.innerHTML = hits.length ? Object.entries(groups).map(([g, xs]) => `<h5>${g}</h5>${xs.map(x => `<a href="${x.h}" role="option" ${x.t ? `data-sugt="${x.t}"` : ''} ${x.div ? `data-sugd="${x.div}"` : ''}><span class="th">${x.th}</span><span><b>${hl(x.l, words[0])}</b>${x.s ? `<span>${esc(x.s)}</span>` : ''}</span></a>`).join('')}`).join('')
      + (groups['Producten'] ? `<a href="#webshop" data-sugall="1" style="justify-content:center;color:var(--gold);font-weight:600">Alle resultaten in de webshop ${I('arrow')}</a>` : '')
      : `<div class="none">Geen resultaten voor “${esc(inp.value)}”.</div>`;
    box.classList.add('open');
  }

  /* ======================================================
     EVENTS (gedelegeerd)
     ====================================================== */
  function addToCart(id, q = 1) {
    const p = P[id], it = S.cart.find(i => i.id === id);
    if (it) it.q = Math.min(it.q + q, 99); else S.cart.push({ id, q });
    saveCart(); toast(`${esc(pTitle(p))} toegevoegd`, ['#winkelwagen', 'Bekijk']);
  }
  function setQty(id, q) {
    const it = S.cart.find(i => i.id === id); if (!it) return;
    if (q < 1) S.cart = S.cart.filter(i => i.id !== id); else it.q = Math.min(q, 99);
    saveCart(); const y = window.scrollY; route(); window.scrollTo(0, y);
  }
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function validate(form) {
    let ok = true;
    $$('[required]', form).forEach(el => {
      const f = el.closest('.fld'); let bad = el.type === 'checkbox' ? !el.checked : !el.value.trim();
      if (!bad && el.type === 'email') bad = !validEmail(el.value.trim());
      if (!bad && el.type === 'password') bad = el.value.length < 6;
      if (f) f.classList.toggle('err', bad);
      if (bad && ok) { ok = false; (el.type !== 'checkbox') && el.focus(); }
    });
    return ok;
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-a]');
    const sg = e.target.closest('.sugg a');
    if (sg) {
      if (sg.dataset.sugt) { e.preventDefault(); const id = sg.dataset.sugt; location.hash === '#toernooien' ? openReg(id) : (location.hash = 'toernooien', setTimeout(() => openReg(id), 50)); }
      if (sg.dataset.sugd) S.stDiv = sg.dataset.sugd;
      if (sg.dataset.sugall) { e.preventDefault(); const q = $$('[data-search]').map(i => i.value).find(Boolean) || ''; goShopSearch(q); }
      $$('.sugg').forEach(s => s.classList.remove('open')); $$('[data-search]').forEach(i => i.value = ''); $('#hdr').classList.remove('sopen');
      return;
    }
    if (!e.target.closest('.search')) $$('.sugg').forEach(s => s.classList.remove('open'));
    if (!a) return;
    const k = a.dataset.a, id = a.dataset.id;
    if (k === 'acctype') { const t = $('#teamFld'); t && (t.style.display = a.value === 'speler' ? '' : 'none'); return; }
    switch (k) {
      case 'menu': openDrawer('mnav'); break;
      case 'close': closeAll(); break;
      case 'msearch': $('#hdr').classList.toggle('sopen'); $('#hdr').classList.contains('sopen') && $('#q2').focus(); break;
      case 'account': accountModal(); break;
      case 'acctab': accountModal(a.dataset.v); break;
      case 'logout': S.user = null; store.set('user', null); updateAcc(); closeAll(); toast('Je bent uitgelogd'); break;
      case 'hubtab': S.hubTab = +a.dataset.i; $$('.hub-tabs button').forEach((b, i) => b.classList.toggle('on', i === S.hubTab)); $$('.hub-grid .card').forEach((c, i) => c.classList.toggle('on', i === S.hubTab)); break;
      case 'add': addToCart(id); a.classList.add('ok'); a.innerHTML = I('check'); setTimeout(() => { a.classList.remove('ok'); a.innerHTML = I('plus'); }, 1400); break;
      case 'addq': { const q = Math.max(1, parseInt($('#pq').value) || 1); addToCart(id, q); break; }
      case 'qd': case 'qi': { const i = $('#pq'); i.value = Math.max(1, Math.min(+i.max || 99, (parseInt(i.value) || 1) + (k === 'qi' ? 1 : -1))); break; }
      case 'cq': { const it = S.cart.find(x => x.id === id); it && setQty(id, it.q + +a.dataset.d); break; }
      case 'rm': { const p = P[id]; S.cart = S.cart.filter(i => i.id !== id); saveCart(); route(); toast(`${esc(p.name)} verwijderd`); break; }
      case 'fopen': openFilters(); break;
      case 'clearf': S.f = newFilters(S.f.cat, []); S.f.sort = $('#sort').value; $$('[data-fwrap]').forEach(w => w.innerHTML = filterHtml()); renderGrid(); break;
      case 'unf': { const f = S.f, kk = a.dataset.k, v = a.dataset.v; if (f[kk] instanceof Set) f[kk].delete(v); else if (kk === 'min' || kk === 'max') f[kk] = ''; else f[kk] = false; $$('[data-fwrap]').forEach(w => w.innerHTML = filterHtml()); renderGrid(); break; }
      case 'stdiv': S.stDiv = id; { const y = window.scrollY; route(); window.scrollTo(0, y); } break;
      case 'tview': S.tView = a.dataset.v; store.set('tview', S.tView); $$('[data-a=tview]').forEach(b => b.classList.toggle('on', b === a)); renderTournaments(); break;
      case 'calm': { let [y, m] = S.calM; m += +a.dataset.d; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.calM = [y, m]; renderTournaments(); break; }
      case 'reg': openReg(id); break;
    }
  });

  function goShopSearch(q) {
    location.hash = 'webshop';
    setTimeout(() => {
      const w = q.toLowerCase().split(/\s+/).filter(Boolean);
      const list = B.products.filter(p => w.every(x => `${p.name} ${p.brand} ${p.material} ${p.grip || ''} ${p.cat}`.toLowerCase().includes(x)));
      $('#pgrid').innerHTML = list.length ? list.map(pcard).join('') : `<div class="empty"><h3>Geen producten voor “${esc(q)}”</h3><p>Probeer een andere zoekterm.</p></div>`;
      $('#pcount').innerHTML = `<b>${list.length}</b> resultaten voor “${esc(q)}”`;
    }, 30);
  }

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.f) {
      const set = S.f[t.dataset.f]; t.checked ? set.add(t.value) : set.delete(t.value);
      $$(`[data-f="${t.dataset.f}"]`).forEach(x => { if (x.value === t.value) x.checked = t.checked; }); renderGrid();
    } else if (t.dataset.fb) { S.f[t.dataset.fb] = t.checked; $$(`[data-fb="${t.dataset.fb}"]`).forEach(x => x.checked = t.checked); renderGrid(); }
    else if (t.dataset.sort !== undefined) { S.f.sort = t.value; renderGrid(); }
    else if (t.dataset.r) { S[t.dataset.r] = t.value; renderResults(); }
    else if (t.dataset.t) { S[t.dataset.t] = t.value; S.calM = null; renderTournaments(); }
    else if (t.dataset.cqi) setQty(t.dataset.cqi, parseInt(t.value) || 1);
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.search !== undefined) suggest(t);
    else if (t.dataset.fp) { S.f[t.dataset.fp] = t.value; $$(`[data-fp="${t.dataset.fp}"]`).forEach(x => { if (x !== t) x.value = t.value; }); renderGrid(); }
    else if (t.dataset.r === 'resQ') { S.resQ = t.value; renderResults(); }
    const f = t.closest('.fld.err'); if (f && t.value) f.classList.remove('err');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeAll(); $$('.sugg').forEach(s => s.classList.remove('open')); return; }
    const t = e.target;
    if (t.dataset && t.dataset.search !== undefined) {
      const items = $$('a', t.nextElementSibling); let i = items.findIndex(x => x.classList.contains('act'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[i] && items[i].classList.remove('act'); i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length; items[i] && (items[i].classList.add('act'), items[i].scrollIntoView({ block: 'nearest' })); }
      if (e.key === 'Enter') { e.preventDefault(); if (items[i]) items[i].click(); else if (t.value.trim()) { goShopSearch(t.value.trim()); $$('.sugg').forEach(s => s.classList.remove('open')); t.value = ''; t.blur(); } }
    }
  });

  document.addEventListener('submit', e => {
    const form = e.target, kind = form.dataset.form; if (!kind) return;
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form));
    if (kind === 'news') {
      const inp = $('input', form), msg = form.nextElementSibling;
      if (!validEmail(inp.value.trim())) { msg.innerHTML = '<span style="color:#FCA5A5">Vul een geldig e-mailadres in.</span>'; return; }
      msg.innerHTML = `<span style="color:#86EFAC">Top! ${esc(inp.value.trim())} staat op de lijst.</span>`; inp.value = ''; return;
    }
    if (kind === 'reg') {
      const ak = $('[name=akkoord]', form); $('#akErr').style.display = ak.checked ? 'none' : 'block';
      if (!validate(form)) return;
      const t = B.tournaments.find(x => x.id === form.dataset.id);
      if (!spotsLeft(t)) { toast('Helaas, dit toernooi is inmiddels vol'); return; }
      const ref = 'B180-' + t.id.slice(0, 3).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);
      (S.regs[t.id] = S.regs[t.id] || []).push({ name: fd.naam, email: fd.email, ref, at: Date.now() }); store.set('regs', S.regs);
      $('.mbody', $('#modal')).innerHTML = `<div class="done" style="padding:20px 0"><div class="tick">${I('check')}</div><h2>Je staat op de lijst!</h2>
        <p>${esc(fd.naam)}, je bent ingeschreven voor <b style="color:#fff">${esc(t.name)}</b> op ${fDate(t.date, true)} in ${esc(t.city)}.<br>Referentie: <b class="gold">${ref}</b><br>Neem je referentie mee naar de zaal en meld je uiterlijk 30 minuten voor aanvang.</p>
        <button class="btn btn-gold" data-a="close">Sluiten</button></div>`;
      if ($('#tout')) renderTournaments();
      if (location.hash === '' || location.hash === '#home') { const y = window.scrollY; const keep = S.hubTab; route(); S.hubTab = keep; window.scrollTo(0, y); openDrawer('modal'); }
      return;
    }
    if (!validate(form)) return;
    if (kind === 'checkout') {
      const sub = cartSub(), total = sub + (sub >= SHIP_FREE ? 0 : SHIP);
      store.set('lastOrder', { nr: 'B180-' + Math.floor(100000 + Math.random() * 900000), total, pay: { ideal: 'iDEAL', bancontact: 'Bancontact', card: 'creditcard' }[fd.pay] });
      S.cart = []; saveCart(); location.hash = 'bedankt';
    } else if (kind === 'contact') {
      form.outerHTML = `<div class="ok-msg">${I('check')}<div><b>Bedankt, ${esc(fd.naam)}!</b><br>Je bericht over “${esc(fd.onderwerp)}” is ontvangen. We reageren meestal binnen één werkdag.</div></div>`;
    } else if (kind === 'login' || kind === 'register') {
      const name = fd.naam || fd.email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      S.user = { name, email: fd.email, type: fd.type || 'koper', team: fd.team || '' }; store.set('user', S.user);
      updateAcc(); closeAll(); toast(kind === 'register' ? `Welkom bij Bullseye180, ${esc(name)}!` : `Welkom terug, ${esc(name)}`);
    }
  });

  // Mega-menu sluiten na navigatie tot de muis het menu verlaat
  document.addEventListener('mousemove', e => { const h = $('#hdr'); if (h.classList.contains('nomega') && !e.target.closest('.nav')) h.classList.remove('nomega'); });

  /* ---------- Start ---------- */
  header(); footer();
  window.addEventListener('hashchange', route);
  route();
})();
