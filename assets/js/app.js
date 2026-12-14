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
  B.baseProducts = JSON.parse(JSON.stringify(B.products));
  B.wkBase = JSON.parse(JSON.stringify(B180.wk.sessions));
  const P = Object.fromEntries(B.products.map(p => [p.id, p]));
  const CAT = Object.fromEntries(B.categories.map(c => [c.id, c]));
  const brands = [...new Set(B.products.map(p => p.brand))].filter(b => b !== 'Diverse merken').sort();
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const S = { f: null, wq: '', hubTab: 0 };

  /* ---------- Toast (feedback na acties) ---------- */
  let toastT;
  B.toast = (msg, link) => {
    const t = $('#toast'); if (!t) return;
    t.innerHTML = `${I('check')}<span>${esc(msg)}</span>${link ? `<a href="${link[0]}">${esc(link[1])}</a>` : ''}`;
    t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200);
  };

  /* ---------- Favorieten (producten en WK-spelers), bewaard op dit apparaat ---------- */
  const FKEY = 'b180.fav';
  const FAV = {
    all() { try { const f = JSON.parse(localStorage.getItem(FKEY) || '{}'); return { p: f.p || [], s: f.s || [] }; } catch (e) { return { p: [], s: [] }; } },
    has(t, id) { return this.all()[t].includes(id); },
    toggle(t, id) {
      const f = this.all(), on = !f[t].includes(id);
      f[t] = on ? [id].concat(f[t]) : f[t].filter(x => x !== id);
      try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch (e) { }
      favCount(); return on;
    },
    clear() { try { localStorage.removeItem(FKEY); } catch (e) { } favCount(); }
  };
  function favCount() { const f = FAV.all(), n = f.p.length + f.s.length; $$('.fbadge').forEach(b => b.textContent = n || ''); }
  const favBtn = (t, id, label) => `<button class="fav ${FAV.has(t, id) ? 'on' : ''}" data-a="fav" data-t="${t}" data-id="${esc(id)}" aria-pressed="${FAV.has(t, id)}" aria-label="${esc(label)} ${FAV.has(t, id) ? 'uit favorieten halen' : 'als favoriet bewaren'}">${I('heart')}</button>`;

  /* ---------- WK-spelers: slug, land, plaatsing ---------- */
  const pslug = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const PLAYERS = W.players.map(([name, country], i) => ({ name, country, slug: pslug(name), oom: i < 40 ? i + 1 : 0 }));
  const PBY = Object.fromEntries(PLAYERS.map(p => [p.slug, p]));
  const PBYNAME = Object.fromEntries(PLAYERS.map(p => [p.name, p]));
  const flagOf = c => (W.countryNames[c] || ['', '🎯'])[1];
  const landOf = c => (W.countryNames[c] || ['Land onbekend'])[0];

  /* ======================================================
     HEADER / FOOTER
     ====================================================== */
  const NAV = [
    { h: 'home', l: 'Home', ic: 'home' },
    { h: 'webshop', l: 'Webshop', ic: 'cart', mega: true },
    { h: 'wk', l: 'WK Darts', ic: 'trophy', dd: [['wk', 'Overzicht', 'Highlights & info', 'target'], ['wk-uitslagen', 'Uitslagen', 'Alle gespeelde partijen', 'chart'], ['wk-programma', 'Programma', 'Wie speelt wanneer', 'cal'], ['wk-ranglijst', 'Ranglijst', 'Plaatsing en status', 'trophy'], ['wk-landen', 'Spelers per land', 'Alle 128 deelnemers', 'users']] },
    { h: 'gids', l: 'Dartgids', ic: 'list' },
    { h: 'dartcounter', l: 'Dartcounter', ic: 'target' },
  ];
  function header() {
    const mega = `<div class="mega"><div class="wrap mega-in">
      ${B.groups.map(g => `<div><h4>${g.name}</h4><ul>${g.cats.map(id => `<li><a href="#webshop-${id}">${CAT[id].name}</a></li>`).join('')}</ul></div>`).join('')}
      <div class="mega-promo"><svg class="art" viewBox="-200 -200 400 400">${B.boardG()}</svg>
        <span class="pill gold">${B.products.length} producten</span><h4 style="font-size:24px;margin:0">${['Target', 'Winmau', 'Red Dragon', 'Harrows', 'Unicorn'].join(' · ')} e.a.</h4>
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
        <a class="ibtn" href="#mijn" data-nav="mijn" aria-label="Favorieten en statistieken">${I('heart')}<span class="badge fbadge" id="favBadge"></span></a>
      </div></div>
      <div class="wrap msearch"><div class="search" role="search">${I('search')}<label class="sr" for="q">Zoeken</label>
        <input id="q" type="search" placeholder="Zoek pijlen, merken, spelers…" autocomplete="off" data-search><div class="sugg" role="listbox"></div></div></div>
      <div class="dr"></div>`;
    $('#mnavp').innerHTML = `<div class="panel-h"><a class="logo" href="#home">${B.logoHtml(false)}</a><button class="ibtn" data-a="close" aria-label="Sluiten">${I('x')}</button></div>
      <nav class="mnav"><a href="#home">${I('home')}Home</a>
      <details><summary>${I('cart')}Webshop ${I('chev')}</summary><div class="sub"><a href="#webshop">Alle producten</a>${B.categories.map(c => `<a href="#webshop-${c.id}">${c.name}</a>`).join('')}</div></details>
      <details><summary>${I('trophy')}WK Darts 2027 ${I('chev')}</summary><div class="sub"><a href="#wk">Overzicht</a><a href="#wk-uitslagen">Uitslagen</a><a href="#wk-programma">Programma</a><a href="#wk-ranglijst">Ranglijst</a><a href="#wk-landen">Spelers per land</a></div></details>
      <details><summary>${I('list')}Dartgids ${I('chev')}</summary><div class="sub"><a href="#gids">Alle onderwerpen</a>${(B.gids ? B.gids.cats : []).map(c => `<a href="#gids-cat-${c.id}">${c.name}</a>`).join('')}<a href="#gids-begrippen">Dartbegrippen</a><a href="#gids-quiz">Dartquiz</a></div></details>
      <a href="#dartcounter">${I('target')}Dartcounter</a><a href="#mijn">${I('heart')}Mijn favorieten</a><a href="#vergelijk">${I('grid')}Vergelijken</a></nav>
      <nav class="mnav small"><a href="#over-ons">Over ons</a><a href="#contact">Contact</a><a href="#faq">Veelgestelde vragen</a></nav>`;
    let tb = $('#tabbar');
    if (!tb) { tb = document.createElement('nav'); tb.id = 'tabbar'; tb.setAttribute('aria-label', 'Hoofdmenu'); document.body.appendChild(tb); }
    tb.innerHTML = [['webshop', 'Webshop', 'cart'], ['gids', 'Dartgids', 'list'], ['wk', 'WK Darts', 'trophy'], ['dartcounter', 'Counter', 'target']]
      .map(([h, l, ic]) => `<a href="#${h}" data-nav="${h}">${I(ic)}${h === 'mijn' ? '<span class="badge fbadge"></span>' : ''}<span>${l}</span></a>`).join('')
      + `<button data-a="menu" aria-label="Meer: alle pagina's">${I('menu')}<span>Meer</span></button>`;
  }
  function footer() {
    $('#ftr').innerHTML = `<div class="dr"></div><footer class="ftr"><div class="wrap">
      <div class="ftr-grid">
        <div class="about"><a class="logo" href="#home">${B.logoHtml()}</a>
          <p>Jouw darts. Onze passie. Dartartikelen van topmerken, het WK Darts en een gratis dartcounter. Bestellen doe je bij bol.com of Amazon.</p></div>
        <div><h4>Webshop</h4><ul><li><a href="#webshop">Alle producten</a></li>${['dartpijlen', 'dartborden', 'kleding'].map(id => `<li><a href="#webshop-${id}">${CAT[id].name}</a></li>`).join('')}</ul></div>
        <div><h4>WK Darts</h4><ul><li><a href="#wk-uitslagen">Uitslagen</a></li><li><a href="#wk-programma">Programma</a></li><li><a href="#wk-ranglijst">Ranglijst</a></li><li><a href="#wk-landen">Spelers per land</a></li></ul></div>
        <div><h4>Dartgids</h4><ul><li><a href="#gids">Alle onderwerpen</a></li><li><a href="#gids-beginnen-met-darten">Beginnen met darten</a></li><li><a href="#gids-hoe-werkt-501">Hoe werkt 501?</a></li><li><a href="#gids-afstanden-en-hoogtes">Hoogte en afstand</a></li><li><a href="#gids-begrippen">Dartbegrippen</a></li></ul></div>
        <div><h4>Bullseye180</h4><ul><li><a href="#dartcounter">Dartcounter</a></li><li><a href="#over-ons">Over ons</a></li><li><a href="#contact">Contact</a></li><li><a href="#faq">Veelgestelde vragen</a></li></ul></div>
        <div class="news"><h4>Nieuwsbrief</h4><p class="mute" style="font-size:15px">Nieuwe producten en WK-updates als eerste in je inbox.</p>
          <form class="nl" data-form="news" novalidate><label class="sr" for="nlmail">E-mailadres</label><input id="nlmail" type="email" placeholder="jouw@email.nl" required><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn-gold" type="submit">Aanmelden</button></form>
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
      <a class="sb bol" href="${B.shops.bol(p.q)}" target="_blank" rel="noopener nofollow sponsored" data-click="${esc(p.id)}|bol" aria-label="${esc(p.name)} bekijken op bol.com">${big ? 'Bekijk op bol.com' : 'Naar bol.com'} ${I('arrow')}</a>
      <a class="sb amz" href="${B.shops.amazon(p.q)}" target="_blank" rel="noopener nofollow sponsored" data-click="${esc(p.id)}|amazon" aria-label="${esc(p.name)} bekijken op Amazon">${big ? 'Of bekijk op Amazon' : 'of bij Amazon'}</a>
      ${B.shops.extra(p.cat).map(x => `<a class="sb ex" href="${esc(x.url(p.q))}" target="_blank" rel="noopener nofollow sponsored" data-click="${esc(p.id)}|${esc(x.name)}">${big ? 'Bekijk bij ' : 'of bij '}${esc(x.name)}</a>`).join('')}</div>`;
  const chips = p => [p.type, p.player && 'Speler: ' + p.player].filter(Boolean);
  function pcard(p) {
    return `<article class="pcard" ${p.nophoto ? '' : `data-q="${esc(p.q)}"`} data-name="${esc(p.name)}">${favBtn('p', p.id, p.name)}<a class="pimg" href="#product-${p.id}" aria-label="${esc(p.brand + ' ' + p.name)}">${B.productArt(p)}${p.tag ? `<span class="ptag ${p.tag === 'WK-favoriet' ? '' : 'new'}">${esc(p.tag)}</span>` : ''}</a>
      <div class="pbody"><span class="pbrand">${esc(p.brand)}</span><a class="pname" href="#product-${p.id}">${esc(p.name)}</a>
      <span class="bolprice"></span>${shopBtns(p)}</div></article>`;
  }
  const seedSplit = n => { const m = /^\((\d+)\)\s*(.*)$/.exec(n); return m ? [m[2], m[1]] : [n, '']; };
  const pname = n => { const [nm, sd] = seedSplit(n); const pl = PBYNAME[nm]; const fav = FAV.has('s', pslug(nm)); return `${pl ? `<a class="pn${fav ? ' fv' : ''}" href="#wk-speler-${pl.slug}">` : ''}${esc(nm)}${pl ? '</a>' : ''}${sd ? `<sup>${sd}</sup>` : ''}`; };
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
    return now.getHours() * 60 + now.getMinutes() >= h * 60 + mi ? `<span class="live-wrap"><span class="pill live"><i class="dot"></i>Nu bezig</span>${W.liveUrl ? `<a class="btn btn-red btn-sm live-btn" href="${W.liveUrl}" target="_blank" rel="noopener">Volg live ${I('arrow')}</a>` : ''}</span>` : '<span class="pill gold">Vandaag</span>';
  };
  const sessHead = s => `<div class="sess-h"><div><b>${fDate(s.date, true)}</b><span>${s.time === '13:30' ? 'Middagsessie' : 'Avondsessie'} · ${s.time} uur · ${s.round}</span></div>${sessLabel(s)}</div>`;
  const sessCard = s => `<article class="sess">${sessHead(s)}${s.m.map(mrow).join('')}</article>`;
  const playedSessions = () => W.sessions.filter(s => s.m.some(played)).slice().reverse();
  const upcomingSessions = () => W.sessions.filter(s => !sessPlayed(s));
  const updatedTxt = () => { const [d, t] = W.updated.split('T'); return `Bijgewerkt op ${fDate(d, true)} om ${t} uur. ${W.sources}.`; };
  const wkNav = on => `<div class="subnav scrollx">${[['wk', 'Overzicht', 'target'], ['wk-uitslagen', 'Uitslagen', 'chart'], ['wk-programma', 'Programma', 'cal'], ['wk-ranglijst', 'Ranglijst', 'trophy'], ['wk-landen', 'Landen', 'users']].map(([h, l, ic]) => `<a href="#${h}" class="${on === h ? 'on' : ''}">${I(ic)}${l}</a>`).join('')}</div>`;
  const wkFacts = () => `<div class="facts">${[['cal', 'Data', W.dates], ['pin', 'Locatie', W.venue], ['trophy', 'Titelverdediger', W.champion], ['euro', 'Prijzengeld', gbp(W.prizeTotal) + ' totaal']].map(([ic, k, v]) => `<div>${I(ic)}<span>${k}<b>${esc(v)}</b></span></div>`).join('')}</div>`;

  /* ======================================================
     HOME
     ====================================================== */
  function pageHome() {
    const last = playedSessions().slice(0, 2).flatMap(s => s.m.filter(played).map(m => [m, s])).slice(0, 5);
    const next = upcomingSessions()[0];
    const featured = (B.featured && B.featured.length ? B.featured : ['target-luke-littler-steeltip-darts', 'winmau-michael-van-gerwen-darts', 'winmau-blade-6-dartbord', 'darts-scoreblok', 'dartshirt-heren', 'target-corona-vision-led-verlichting', 'opblaasbaar-kostuum', 'darts-mok']).map(id => P[id]).filter(p => p && !p.hidden);
    const mainCats = ['dartpijlen', 'dartborden', 'flights', 'shafts', 'kleding', 'score', 'verlichting', 'cadeaus'].map(id => CAT[id]);
    const live = next ? sessLabel(next) : '';
    return `
    <section class="hero2"><div class="hero2-img" role="img" aria-label="Drie gouden dartpijlen in de bull van een dartbord"></div>
      <div class="wrap hero2-in">
        <h1>Alles voor jouw <span class="gt">volgende 180</span></h1>
        <p class="sub">Dartartikelen, het WK Darts en een gratis dartcounter. Alles op één plek.</p>
        <div class="start">
          ${[['webshop', 'cart', 'Webshop', `${B.products.length} dartproducten`], ['gids', 'list', 'Dartgids', 'Regels, tips en spellen'], ['wk', 'trophy', 'WK Darts', 'Uitslagen en programma'], ['dartcounter', 'target', 'Dartcounter', 'Gratis scores bijhouden']]
            .map(([h, ic, t, s]) => `<a class="start-i" href="#${h}"><span class="si">${I(ic)}</span><span><b>${t}</b><small>${s}</small></span>${I('arrow', 'ar')}</a>`).join('')}
        </div>
      </div></section>

    ${favBanner()}
    <section class="sec2"><div class="wrap">
      <div class="head2"><h2>WK Darts ${live ? '' : '<span class="gt">2027</span>'}</h2><a class="link" href="#wk">Alles over het WK ${I('arrow')}</a></div>
      <div class="wk2">
        ${next ? `<article class="box"><div class="box-h"><div><b>${next.date === today ? 'Vandaag' : 'Volgende sessie'}</b><span>${fDate(next.date, true)} · ${next.time} uur</span></div>${live}</div>${next.m.map(mrow).join('')}<a class="box-f" href="#wk-programma">Volledig programma ${I('arrow')}</a></article>` : ''}
        <article class="box"><div class="box-h"><div><b>Laatste uitslagen</b><span>${W.dates}</span></div></div>${last.slice(0, 4).map(([m]) => mrow(m)).join('')}<a class="box-f" href="#wk-uitslagen">Alle uitslagen ${I('arrow')}</a></article>
      </div>
    </div></section>

    <section class="sec2"><div class="wrap">
      <div class="head2"><h2>Categorieën</h2><a class="link" href="#webshop">Alles bekijken ${I('arrow')}</a></div>
      <div class="cat2">${mainCats.map(c => `<a class="cat2-i" href="#webshop-${c.id}"><span class="ca">${B.catArt(c.id)}</span><b>${c.name}</b></a>`).join('')}</div>
    </div></section>

    <section class="sec2"><div class="wrap">
      <div class="head2"><h2>Dartgids</h2><a class="link" href="#gids">Alle artikelen ${I('arrow')}</a></div>
      <div class="g-list">${['beginnen-met-darten', 'hoe-werkt-501', 'afstanden-en-hoogtes', 'keuzehulp'].map(gCard).join('')}</div>
      <div class="g-daytip" style="margin:12px 0 0">${I('target')}<div><b>Darttip van de dag</b><span>${esc(B.dailyTip())}</span></div></div>
    </div></section>

    <section class="sec2"><div class="wrap">
      <div class="head2"><h2>Populair</h2><a class="link" href="#webshop">Alle producten ${I('arrow')}</a></div>
      <div class="pgrid four">${featured.slice(0, 4).map(pcard).join('')}</div>
      <p class="trust">${I('shield')} Je bestelt veilig bij bol.com of Amazon. Bullseye180 verkoopt zelf niet.</p>
    </div></section>

    <section class="sec2"><div class="wrap"><a class="ctr-band" href="#dartcounter">
      <span class="cb-score" aria-hidden="true">180</span><span class="cb-t"><b>Gratis dartcounter</b><small>301, 501 of 701, met finish-tips en een streammodus.</small></span><span class="btn btn-gold">Start ${I('arrow')}</span></a></div></section>`;
  }

  function favBanner() {
    const favs = FAV.all().s.map(sl => PBY[sl]).filter(Boolean); if (!favs.length) return '';
    const items = favs.map(p => { const ms = playerMatches(p.name); const nx = ms.find(x => !played(x.m)), last = ms.filter(x => played(x.m)).pop(); return { p, nx, last }; });
    return `<section class="favband"><div class="wrap"><div class="favband-h">${I('heart')}<b>Jouw favorieten</b><a class="link" href="#mijn">Beheren ${I('arrow')}</a></div><div class="favband-row">${items.map(({ p, nx, last }) => {
      const txt = nx ? `${nx.s.date === today ? '<em>Vandaag</em> ' : fDate(nx.s.date) + ' '}${nx.s.time} uur tegen ${esc(seedSplit(nx.m[1 - nx.i])[0])}` : last ? `${(last.i === 0 ? last.m[2] > last.m[3] : last.m[3] > last.m[2]) ? 'Won' : 'Verloor'} ${last.m[2 + last.i]}-${last.m[3 - last.i]} van ${esc(seedSplit(last.m[1 - last.i])[0])}` : 'Volgende ronde nog niet bekend';
      return `<a class="fb" href="#wk-speler-${p.slug}"><span class="flag">${flagOf(p.country)}</span><span><b>${esc(p.name)}</b><small>${txt}</small></span></a>`; }).join('')}</div></div></section>`;
  }

  /* ======================================================
     WEBSHOP (productoverzicht met bol/Amazon-links)
     ====================================================== */
  /* ---------- Filters: alleen keuzes tonen die in de huidige selectie voorkomen ---------- */
  const FKEYS = ['b', 't', 'l', 'w', 'pr'];
  const PRANGE = [['p0', 'Tot € 20', 0, 20], ['p1', '€ 20 – € 50', 20, 50], ['p2', '€ 50 – € 100', 50, 100], ['p3', 'Meer dan € 100', 100, 1e9]];
  const PRICES = {}; // zoekterm → prijs van bol (of null), gevuld zodra /api/bol antwoordt
  const priceOf = p => PRICES[p.q];
  function newFilters(cat, extras) {
    const f = { cat, b: new Set(), t: new Set(), l: new Set(), w: new Set(), pr: new Set(), q: '', sort: 'pop' };
    extras.forEach(x => { if (x.startsWith('b-')) { const b = brands.find(b => slug(b) === x.slice(2)); if (b) f.b.add(b); } });
    return f;
  }
  const scope = () => B.products.filter(p => !S.f.cat || p.cat === S.f.cat);
  const needPrices = () => S.f.pr.size || /^prijs/.test(S.f.sort);
  function applyF(list) {
    const f = S.f, words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let r = list.filter(p => (!f.b.size || f.b.has(p.brand)) && (!f.t.size || f.t.has(p.type)) && (!f.l.size || f.l.has(p.level)) && (!f.w.size || f.w.has(String(p.weight)))
      && (!words.length || words.every(w => `${p.brand} ${p.name} ${p.q} ${p.type} ${p.player || ''}`.toLowerCase().includes(w))));
    if (f.pr.size) r = r.filter(p => { const v = priceOf(p); return v != null && PRANGE.some(([k, , lo, hi]) => f.pr.has(k) && v >= lo && v < hi); });
    if (f.sort === 'az') return r.sort((a, b) => (a.brand + a.name).localeCompare(b.brand + b.name));
    if (f.sort === 'player') return r.sort((a, b) => !!b.player - !!a.player);
    if (f.sort === 'prijs-op' || f.sort === 'prijs-af') { const d = f.sort === 'prijs-op' ? 1 : -1; return r.sort((a, b) => { const x = priceOf(a), y = priceOf(b); return x == null ? 1 : y == null ? -1 : (x - y) * d; }); }
    return r;
  }
  function filterHtml() {
    const sc = scope(), f = S.f;
    const grp = (title, key, vals, field, lab = v => v) => vals.length > 1 ? `<div class="fgroup"><h4>${title}</h4><div class="opts">${vals.map(v => `<label class="chk"><input type="checkbox" data-f="${key}" value="${esc(v)}" ${f[key].has(String(v)) ? 'checked' : ''}><span>${esc(lab(v))}</span><span class="n">${sc.filter(p => String(p[field]) === String(v)).length}</span></label>`).join('')}</div></div>` : '';
    const uniq = k => [...new Set(sc.map(p => p[k]).filter(v => v !== undefined && v !== ''))].sort((a, b) => typeof a === 'number' ? a - b : String(a).localeCompare(String(b)));
    const price = photoOff ? '' : `<div class="fgroup"><h4>Prijs bij bol.com</h4><div class="opts">${PRANGE.map(([k, l]) => `<label class="chk"><input type="checkbox" data-f="pr" value="${k}" ${f.pr.has(k) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></div>`;
    return grp('Niveau', 'l', uniq('level'), 'level') + grp('Merk', 'b', uniq('brand'), 'brand') + grp('Materiaal / soort', 't', uniq('type'), 'type') + grp('Gewicht', 'w', uniq('weight'), 'weight', v => v + ' gram') + price
      + `<div class="fgroup"><p class="note">Prijzen komen live van bol.com. Producten zonder bol-prijs vallen weg als je op prijs filtert.</p></div>`;
  }
  let priceJob = 0;
  function ensurePrices(list) {
    const todo = list.filter(p => !p.nophoto && !(p.q in PRICES));
    if (!todo.length || photoOff) return;
    const job = ++priceJob; let i = 0, done = 0;
    const step = () => { if (job !== priceJob) return; const p = todo[i++]; if (!p) return; getPhoto(p.q).then(() => { done++; if (job !== priceJob) return; const c = $('#pcount'); if (c) c.textContent = `Prijzen ophalen bij bol.com… ${done} van ${todo.length}`; if (done === todo.length) renderGrid(); else step(); }); };
    for (let k = 0; k < 6; k++) step();
  }
  const FLAB = { b: v => v, t: v => v, l: v => v, w: v => v + ' gram', pr: v => (PRANGE.find(x => x[0] === v) || [, v])[1] };
  function renderGrid() {
    if (needPrices()) ensurePrices(scope());
    const list = applyF(scope()), lim = S.lim || 24;
    $('#pgrid').innerHTML = list.length ? list.slice(0, lim).map(pcard).join('') + (list.length > lim ? `<div class="more-wrap"><button class="btn btn-line" data-a="morep">Toon meer producten (${list.length - lim} over)</button></div>` : '') : `<div class="empty"><h3>Geen producten gevonden</h3><p>${S.f.q ? `Niets gevonden voor “${esc(S.f.q)}”. ` : ''}Pas je zoekwoord of filters aan.</p><button class="btn btn-gold" data-a="clearf">Wis filters</button></div>`;
    $('#pcount').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'product' : 'producten'}`;
    enhance();
    const c = FKEYS.flatMap(k => [...S.f[k]].map(v => [k, v]));
    $('#chips').innerHTML = c.map(([k, v]) => `<button class="chip" data-a="unf" data-k="${k}" data-v="${esc(v)}">${esc(FLAB[k](v))} ${I('x')}</button>`).join('') + (c.length ? `<button class="chip clear" data-a="clearf">Wis alle filters</button>` : '');
    const fc = $('#fcount'); if (fc) fc.textContent = c.length ? `(${c.length})` : '';
    $('#fsApply') && ($('#fsApply').textContent = `Toon ${list.length} producten`);
  }
  function pageShop(cat, extras) {
    S.f = newFilters(cat, extras); S.lim = 24;
    const c = CAT[cat];
    return phead(c ? c.name : 'Webshop', c ? c.blurb + '. Je bestelt bij bol.com of Amazon.' : `${B.products.length} dartproducten van topmerken. Je bestelt direct bij bol.com of Amazon.`, [['home', 'Home'], ['webshop', 'Webshop']].concat(c ? [['', c.name]] : []),
      `<div class="subnav scrollx"><a href="#webshop" class="${!cat ? 'on' : ''}">Alles</a>${B.categories.map(x => `<a href="#webshop-${x.id}" class="${cat === x.id ? 'on' : ''}">${x.name}</a>`).join('')}</div>`)
      + `<div class="wrap shop"><aside class="filters" aria-label="Filters" data-fwrap>${filterHtml()}</aside>
      <section><div class="shopq">${I('search')}<label class="sr" for="shopq">Zoek in ${c ? esc(c.name.toLowerCase()) : 'de webshop'}</label><input id="shopq" type="search" placeholder="Zoek in ${c ? esc(c.name.toLowerCase()) : 'de webshop'}…" data-shopq autocomplete="off"></div>
        <div class="tbar"><span class="cnt" id="pcount"></span><div class="r">
        <button class="btn btn-line btn-sm fbtn" data-a="fopen">${I('filter')} Filters <span id="fcount"></span></button>
        <label class="sr" for="sort">Sorteren</label><select class="sel" id="sort" data-sort>${[['pop', 'Aanbevolen'], ['prijs-op', 'Prijs: laag naar hoog'], ['prijs-af', 'Prijs: hoog naar laag'], ['az', 'Merk A–Z'], ['player', 'Spelerssets eerst']].filter(([v]) => photoOff ? !/^prijs/.test(v) : true).map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></div></div>
        <div class="chips" id="chips"></div><div class="pgrid" id="pgrid"></div></section></div>`;
  }
  /* ---------- Productpagina ---------- */
  const ACC = { dartpijlen: ['flights', 'shafts', 'cases', 'punten'], softtip: ['flights', 'shafts', 'punten', 'cases'], sets: ['flights', 'shafts', 'verlichting', 'matten'], flights: ['shafts', 'punten', 'cases'], shafts: ['flights', 'punten', 'cases'], punten: ['flights', 'shafts', 'dartpijlen'],
    dartborden: ['verlichting', 'cabinets', 'matten', 'score'], elektronisch: ['softtip', 'matten', 'verlichting'], cabinets: ['dartborden', 'verlichting', 'matten'], verlichting: ['dartborden', 'cabinets', 'matten'], matten: ['dartborden', 'verlichting', 'cabinets'],
    score: ['training', 'dartborden'], training: ['dartborden', 'score', 'verlichting'], kleding: ['cadeaus', 'cases'], feest: ['kleding', 'cadeaus'], cases: ['dartpijlen', 'flights', 'shafts'], cadeaus: ['kleding', 'boeken'], boeken: ['training', 'score'], kids: ['dartborden', 'boeken'] };
  function accessoriesFor(p) {
    const cats = ACC[p.cat] || [], out = [];
    for (let i = 0; out.length < 4 && i < 8; i++) cats.forEach(c => { const list = B.products.filter(x => x.cat === c && !out.includes(x)); if (list[i] && out.length < 4) out.push(list[i]); });
    return out.slice(0, 4);
  }
  function similarTo(p) {
    const sc = x => (x.type === p.type ? 2 : 0) + (x.level && x.level === p.level ? 1 : 0) + (x.brand === p.brand ? .5 : 0);
    return B.products.filter(x => x.cat === p.cat && x.id !== p.id).sort((a, b) => sc(b) - sc(a)).slice(0, 4);
  }
  function pageProduct(id) {
    const p = P[id]; if (!p || p.hidden) return page404();
    const c = CAT[p.cat], acc = accessoriesFor(p), sim = similarTo(p);
    const rows = [['Merk', p.brand], ['Categorie', c.name], ['Materiaal / soort', p.type], ['Niveau', p.level], ['Gewicht', p.weight ? p.weight + ' gram' : ''], ['Speler', p.player]].filter(r => r[1]);
    return `<div class="wrap" style="padding-top:24px">${crumb([['home', 'Home'], ['webshop', 'Webshop'], ['webshop-' + c.id, c.name], ['', p.name]])}</div>
    <div class="wrap pdp" ${p.nophoto ? '' : `data-q="${esc(p.q)}"`} data-name="${esc(p.name)}" data-pid="${esc(p.id)}"><div><div class="pdp-img">${B.productArt(p)}</div><div class="pdp-thumbs" hidden></div></div>
      <div class="pdp-info"><div class="pdp-pills"><span class="pill">${esc(p.brand)}</span>${p.tag ? `<span class="pill gold">${esc(p.tag)}</span>` : ''}${p.level ? `<span class="pill">${esc(p.level)}</span>` : ''}</div>
        <div class="pdp-title"><h1>${esc(p.name)}</h1>${favBtn('p', p.id, p.name)}</div>
        <div class="pdp-price"><span class="bolprice big"></span><s class="pdp-was" hidden></s><span class="pdp-rating" hidden></span></div>
        <p class="pdp-deliv" hidden></p>
        <p class="pdp-desc">${esc(p.desc)}</p>${p.player && PLAYERS.find(x => x.name === p.player) ? `<a class="player-link" href="#wk-speler-${pslug(p.player)}">${I('trophy')} ${esc(p.player)} op het WK Darts 2027 ${I('arrow')}</a>` : ''}
        <div class="pdp-var" hidden></div>
        ${shopBtns(p, true)}
        <button class="btn btn-line btn-sm cmp-btn ${CMP.has(p.id) ? 'on' : ''}" data-a="cmp" data-id="${esc(p.id)}">${I(CMP.has(p.id) ? 'check' : 'plus')} ${CMP.has(p.id) ? 'In vergelijking' : 'Vergelijk met andere producten'}</button>
        <h2 class="pdp-h">Eigenschappen</h2>
        <table class="spec-t pdp-specs"><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
        <details class="pdp-more pdp-allspecs" hidden><summary>Alle specificaties van bol.com ${I('chev')}</summary><div></div></details>
        <details class="pdp-more pdp-bdesc" hidden><summary>Productomschrijving van bol.com ${I('chev')}</summary><p></p></details>
        <p class="note" style="margin-top:14px">Prijs, levertijd en specificaties komen live van bol.com. Bullseye180 verkoopt zelf niet.</p>
        <div class="perks" style="margin-top:14px"><div>${I('chat')}Twijfel over gewicht of grip? <a class="link" href="#contact">Vraag advies</a></div></div>
      </div></div>
    ${acc.length ? `<section class="related"><div class="wrap"><div class="sec-head"><h2>Past erbij</h2></div><div class="pgrid four">${acc.map(pcard).join('')}</div></div></section>` : ''}
    ${sim.length ? `<section class="related"><div class="wrap"><div class="sec-head"><h2>Vergelijkbare producten</h2><a class="link" href="#webshop-${c.id}">Alle ${esc(c.name.toLowerCase())} ${I('arrow')}</a></div><div class="pgrid four">${sim.map(pcard).join('')}</div></div></section>` : ''}`;
  }

  /* ---------- Echte productdetails van bol.com (specificaties, uitvoeringen, foto's) ---------- */
  const INFO_C = {};
  const getInfo = ean => INFO_C[ean] || (INFO_C[ean] = fetch('/api/bolinfo?ean=' + encodeURIComponent(ean)).then(r => r.ok ? r.json() : {}).catch(() => ({})));
  const KEYSPEC = { test: n => /materiaal|gewicht|lengte|breedte|hoogte|diepte|diameter|afmeting|kleur|grip|vorm|inhoud|maat|type|soort/i.test(n) && !/^verpakking(?!sinhoud)|ean|mpn|accu|batterij|ewaste|taal|personage|geluid/i.test(n) };
  const euro = v => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(v);
  async function fillDetails(el, ean) {
    const d = await getInfo(ean); if (!d || !d.ean || !el.isConnected) return;
    if (d.price) $$('.bolprice', el).forEach(pr => { pr.innerHTML = '<small>bij bol.com</small> ' + euro(d.price); });
    if (d.was && d.price && d.was > d.price) { const w = $('.pdp-was', el); w.textContent = euro(d.was); w.hidden = false; }
    if (d.rating) { const r = $('.pdp-rating', el); r.innerHTML = `${I('star')} ${String((+d.rating).toFixed(1)).replace('.', ',')} van 5 op bol.com`; r.hidden = false; }
    if (d.delivery) { const dl = $('.pdp-deliv', el); dl.innerHTML = `${I('truck')} ${esc(d.delivery)}`; dl.hidden = false; }
    const all = (d.specs || []).flatMap(g => g.items.map(x => ({ ...x, group: g.group })));
    const have = new Set($$('.pdp-specs th', el).map(th => th.textContent.toLowerCase()));
    const key = all.filter(x => KEYSPEC.test(x.name) && !have.has(x.name.toLowerCase())).slice(0, 8);
    if (key.length) $('.pdp-specs tbody', el).insertAdjacentHTML('beforeend', key.map(x => `<tr><th>${esc(x.name)}</th><td>${esc(x.value)}</td></tr>`).join(''));
    if (all.length) { const box = $('.pdp-allspecs', el); $('div', box).innerHTML = d.specs.map(g => `<h4>${esc(g.group)}</h4><table class="spec-t"><tbody>${g.items.map(x => `<tr><th>${esc(x.name)}</th><td>${esc(x.value)}</td></tr>`).join('')}</tbody></table>`).join(''); box.hidden = false; }
    if (d.desc) { const box = $('.pdp-bdesc', el); $('p', box).textContent = d.desc; box.hidden = false; }
    if ((d.variants || []).length) { const v = $('.pdp-var', el); v.innerHTML = d.variants.slice(0, 3).map(g => `<div><b>${esc(g.name || 'Uitvoering')}</b><div class="vchips">${g.options.slice(0, 14).map(o => `<a class="vchip ${o.ean === d.ean ? 'on' : ''}" href="${esc(B.shops.bolLink('https://www.bol.com/nl/nl/s/?searchtext=' + o.ean, el.dataset.name + ' ' + o.label))}" target="_blank" rel="noopener nofollow sponsored" data-click="${esc(el.dataset.pid)}|bol">${esc(o.label)}</a>`).join('')}</div></div>`).join('') + '<p class="note">Kies je uitvoering op bol.com.</p>'; v.hidden = false; }
    if ((d.images || []).length > 1) { const th = $('.pdp-thumbs', el); th.innerHTML = d.images.map((u, i) => `<button class="${i ? '' : 'on'}" data-a="pimg" data-src="${esc(u)}" aria-label="Foto ${i + 1}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join(''); th.hidden = false; }
  }

  /* ---------- Vergelijken (max. 3 producten, alleen op dit apparaat) ---------- */
  const CKEY = 'b180.cmp';
  const CMP = {
    all() { try { return (JSON.parse(localStorage.getItem(CKEY) || '[]') || []).filter(id => P[id]); } catch (e) { return []; } },
    has(id) { return this.all().includes(id); },
    toggle(id) { let l = this.all(); const on = !l.includes(id); l = on ? l.concat(id) : l.filter(x => x !== id); if (l.length > 3) l = l.slice(-3); try { localStorage.setItem(CKEY, JSON.stringify(l)); } catch (e) { } cmpBar(); return on; },
    clear() { try { localStorage.removeItem(CKEY); } catch (e) { } cmpBar(); }
  };
  function cmpBar() {
    let bar = $('#cmpbar'); const l = CMP.all();
    if (!bar) { bar = document.createElement('div'); bar.id = 'cmpbar'; document.body.appendChild(bar); }
    bar.hidden = !l.length || curKey === 'vergelijk';
    bar.innerHTML = l.length ? `<a class="btn btn-gold btn-sm" href="/vergelijk">${I('grid')} Vergelijk ${l.length} ${l.length === 1 ? 'product' : 'producten'}</a><button class="ibtn" data-a="cmpclear" aria-label="Vergelijking leegmaken">${I('x')}</button>` : '';
  }
  function pageCompare() {
    const l = CMP.all().map(id => P[id]);
    if (!l.length) return phead('Vergelijken', 'Zet producten naast elkaar.', [['home', 'Home'], ['', 'Vergelijken']]) + `<div class="wrap"><div class="empty" style="margin:30px 0"><h3>Nog niets om te vergelijken</h3><p>Tik op een productpagina op <b>Vergelijk met andere producten</b>. Je kunt er drie naast elkaar zetten.</p><a class="btn btn-gold" href="#webshop">Naar de webshop</a></div></div>`;
    const row = (k, f) => `<tr><th>${k}</th>${l.map(p => `<td>${f(p)}</td>`).join('')}</tr>`;
    return phead('Vergelijken', `${l.length} ${l.length === 1 ? 'product' : 'producten'} naast elkaar. Prijzen en specificaties komen live van bol.com.`, [['home', 'Home'], ['', 'Vergelijken']]) + `<div class="wrap cmp-wrap"><div class="cmp-scroll"><table class="cmp-t" id="cmpT"><thead><tr><th></th>${l.map(p => `<td class="cmp-p" ${p.nophoto ? '' : `data-q="${esc(p.q)}"`} data-name="${esc(p.name)}" data-pid="${esc(p.id)}"><a class="pimg" href="#product-${p.id}">${B.productArt(p)}</a><a class="pname" href="#product-${p.id}">${esc((p.brand === 'Diverse merken' ? '' : p.brand + ' ') + p.name)}</a><span class="bolprice"></span>${shopBtns(p)}<button class="btn btn-line btn-sm" data-a="cmprm" data-id="${esc(p.id)}">Verwijderen</button></td>`).join('')}</tr></thead>
      <tbody>${row('Categorie', p => esc(CAT[p.cat].name))}${row('Materiaal / soort', p => esc(p.type || '–'))}${row('Niveau', p => esc(p.level || '–'))}${row('Gewicht', p => p.weight ? p.weight + ' gram' : '–')}</tbody></table></div>
      <p class="note">Rijen met specificaties van bol.com verschijnen zodra ze geladen zijn. Een streepje betekent dat bol.com die informatie niet geeft.</p>
      <button class="btn btn-line btn-sm" data-a="cmpclear" style="margin-top:10px">Vergelijking leegmaken</button></div>`;
  }
  async function fillCompare() {
    const cells = $$('#cmpT .cmp-p'); if (!cells.length || photoOff) return;
    const infos = await Promise.all(cells.map(async td => { const q = td.dataset.q; if (!q) return {}; const d = await getPhoto(q); return d && d.ean ? getInfo(d.ean) : {}; }));
    const names = {}; infos.forEach((d, i) => (d.specs || []).forEach(g => g.items.forEach(x => { if (KEYSPEC.test(x.name)) (names[x.name] = names[x.name] || [])[i] = x.value; })));
    const rows = Object.entries(names).filter(([, v]) => v.filter(Boolean).length >= Math.min(2, cells.length)).slice(0, 12);
    const tb = $('#cmpT tbody'); if (!tb) return;
    const exist = {}; $$('tr', tb).forEach(tr => { exist[tr.firstElementChild.textContent.toLowerCase()] = tr; });
    const fresh = rows.filter(([k, v]) => { const tr = exist[k.toLowerCase()]; if (!tr) return true; [...tr.children].slice(1).forEach((td, i) => { if (td.textContent === '–' && v[i]) td.textContent = v[i]; }); return false; });
    tb.insertAdjacentHTML('beforeend', fresh.map(([k, v]) => `<tr><th>${esc(k)}</th>${cells.map((_, i) => `<td>${esc(v[i] || '–')}</td>`).join('')}</tr>`).join('')
      + (infos.some(d => d.rating) ? `<tr><th>Beoordeling bol.com</th>${infos.map(d => `<td>${d.rating ? String((+d.rating).toFixed(1)).replace('.', ',') + ' / 5' : '–'}</td>`).join('')}</tr>` : ''));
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
      if (!played(m)) return ['up', s.date === today ? `Speelt vandaag ${s.time}` : `Speelt ${fDate(s.date)}`];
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
  function chip(n) { const [k, t] = status(n); return `<a class="pl ${k}${FAV.has('s', pslug(n)) ? ' fv' : ''}" href="#wk-speler-${pslug(n)}" title="${t}"><b>${esc(n)}</b><small>${t}</small></a>`; }
  function countryCard(c, ns) { const [nm, fl] = CN[c] || [c, '🎯']; return `<article class="country" data-k="${esc((nm + ' ' + ns.join(' ')).toLowerCase())}"><div class="country-h"><span class="flag">${fl}</span><b>${esc(nm)}</b><span class="pill">${ns.length} ${ns.length === 1 ? 'speler' : 'spelers'}</span></div><div class="pl-chips">${ns.map(chip).join('')}</div></article>`; }

  /* ---------- WK-spelersprofiel ---------- */
  function playerMatches(name) {
    const out = [];
    W.sessions.forEach(sess => sess.m.forEach(m => { const i = [seedSplit(m[0])[0], seedSplit(m[1])[0]].indexOf(name); if (i >= 0) out.push({ s: sess, m, i }); }));
    return out;
  }
  function pageWKPlayer(slug) {
    const pl = PBY[slug]; if (!pl) return page404();
    const ms = playerMatches(pl.name), [st, stTxt] = status(pl.name);
    const seed = ms.length ? seedSplit(ms[0].m[ms[0].i])[1] : '';
    const mates = PLAYERS.filter(x => x.country === pl.country && x.slug !== pl.slug);
    const darts = B.products.filter(p => p.player === pl.name);
    const facts = [['pin', 'Land', `${flagOf(pl.country)} ${landOf(pl.country)}`], ['trophy', 'Wereldranglijst', pl.oom ? '#' + pl.oom : 'Buiten de top 40'], ['target', 'Reekshoofd', seed ? '#' + seed : 'Niet geplaatst'], ['chart', 'Status', stTxt]];
    return phead(`${esc(pl.name)}`, `Speler op het WK Darts 2027 · ${flagOf(pl.country)} ${landOf(pl.country)}`, [['home', 'Home'], ['wk', 'WK Darts'], ['wk-landen', 'Spelers'], ['', pl.name]],
      `<div class="prof-act">${favBtn('s', pl.slug, pl.name).replace('class="fav', 'class="fav big')}<span class="pill ${st === 'in' ? 'green' : st === 'out' ? 'live' : 'gold'}">${stTxt}</span></div>
      <div class="facts">${facts.map(([ic, k, v]) => `<div>${I(ic)}<span>${k}<b>${esc(v)}</b></span></div>`).join('')}</div>`)
      + `<div class="wrap wk"><div class="wk-grid">
        <section><div class="sec-head"><h2>Wedstrijden</h2></div>
          ${ms.length ? ms.map(({ s: ss, m }) => `<article class="sess"><div class="sess-h"><div><b>${fDate(ss.date, true)}</b><span>${ss.time} uur · ${ss.round}</span></div>${sessLabel(ss)}</div>${mrow(m)}</article>`).join('') : '<div class="empty"><h3>Nog geen wedstrijden bekend</h3><p>Het programma van de volgende ronde volgt.</p></div>'}
        </section>
        <section>
          ${darts.length ? `<div class="sec-head"><h2>Gooi met zijn pijlen</h2></div><div class="pgrid">${darts.map(pcard).join('')}</div>` : ''}
          <div class="card" style="margin-top:${darts.length ? 18 : 0}px"><div class="card-h"><h3>${flagOf(pl.country)} Ook uit ${esc(landOf(pl.country))}</h3><span class="pill">${mates.length}</span></div>
            <div class="pl-chips">${mates.length ? mates.map(m => chip(m.name)).join('') : '<p class="mute">Geen andere spelers uit dit land.</p>'}</div></div>
        </section></div>
        <p class="sample">${updatedTxt()}</p></div>`;
  }

  /* ---------- WK-ranglijst (Order of Merit top 40 bij de start) ---------- */
  function pageWKRanking() {
    const top = PLAYERS.filter(p => p.oom).sort((a, b) => a.oom - b.oom);
    const counts = { in: 0, out: 0, up: 0 }; top.forEach(p => counts[status(p.name)[0]]++);
    return phead('Rang<span class="gt">lijst</span>', 'De 40 best geplaatste spelers van de wereldranglijst (PDC Order of Merit) bij de start van het WK, en of ze nog meedoen.', [['home', 'Home'], ['wk', 'WK Darts'], ['', 'Ranglijst']], wkNav('wk-ranglijst'))
      + `<div class="wrap wk">
      <div class="statrow">${[['Nog in de race', counts.in + counts.up, 'g'], ['Al door naar ronde 2', counts.in, 'g'], ['Uitgeschakeld', counts.out, 'r'], ['Nog te spelen', counts.up, '']].map(([k, v, c]) => `<div class="stat ${c}"><span>${k}</span><b>${v}</b><i style="width:${v / 40 * 100}%"></i></div>`).join('')}</div>
      <div class="rank">${top.map(p => { const [k, t] = status(p.name); return `<a class="rk ${k}" href="#wk-speler-${p.slug}"><span class="rk-n">${p.oom}</span><span class="rk-f">${flagOf(p.country)}</span><span class="rk-name"><b>${esc(p.name)}</b><small>${esc(landOf(p.country))}</small></span><span class="rk-st">${t}</span>${FAV.has('s', p.slug) ? `<span class="rk-fav">${I('heart')}</span>` : ''}</a>`; }).join('')}</div>
      <p class="sample">Volgorde volgens de kwalificatielijst (Order of Merit top 40) van Sporting Life. ${updatedTxt()}</p></div>`;
  }

  /* ======================================================
     MIJN BULLSEYE: favorieten, dartcounter-statistieken, instellingen
     Alles wordt alleen op dit apparaat bewaard (geen account nodig).
     ====================================================== */
  const nl2 = n => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
  function counterStats() {
    const by = {};
    B.counterHistory().forEach(m => m.players.forEach(p => {
      const k = p.name.trim().toLowerCase(); if (!k) return;
      const a = by[k] = by[k] || { name: p.name.trim(), n: 0, w: 0, pts: 0, darts: 0, best: 0, n180: 0, n140: 0, n100: 0, hiCo: 0, bestLeg: 0, legs: 0, f9: [], avgs: [] };
      a.n++; if (p.won) a.w++; a.pts += p.pts; a.darts += p.darts; a.best = Math.max(a.best, p.avg); a.n180 += p.n180; a.n140 += p.n140; a.n100 += p.n100;
      a.hiCo = Math.max(a.hiCo, p.hiCo || 0); if (p.bestLeg) a.bestLeg = a.bestLeg ? Math.min(a.bestLeg, p.bestLeg) : p.bestLeg; a.legs += p.legsWon || 0;
      if (p.f9) a.f9.push(p.f9); a.avgs.unshift({ v: p.avg, d: m.date });
    }));
    return Object.values(by).map(a => ({ ...a, avg: a.darts ? a.pts / a.darts * 3 : 0, f9avg: a.f9.length ? a.f9.reduce((x, y) => x + y, 0) / a.f9.length : 0 })).sort((x, y) => y.n - x.n);
  }
  function chartSvg(vals) {
    if (vals.length < 2) return '<div class="empty small"><p>Speel minstens twee wedstrijden om je voortgang te zien.</p></div>';
    const W2 = 600, H = 200, pad = 28, max = Math.ceil(Math.max(...vals) / 10) * 10, min = Math.max(0, Math.floor(Math.min(...vals) / 10) * 10 - 10);
    const x = i => pad + i * (W2 - pad * 2) / (vals.length - 1), y = v => H - pad - (v - min) / (max - min || 1) * (H - pad * 2);
    const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const grid = [min, (min + max) / 2, max].map(g => `<line x1="${pad}" x2="${W2 - pad}" y1="${y(g)}" y2="${y(g)}" stroke="#26282D"/><text x="4" y="${y(g) + 4}" fill="#9AA1AD" font-size="11">${Math.round(g)}</text>`).join('');
    return `<svg class="chart" viewBox="0 0 ${W2} ${H}" role="img" aria-label="Gemiddelde per wedstrijd, van ${nl2(vals[0])} naar ${nl2(vals[vals.length - 1])}">${grid}
      <polyline points="${pad},${H - pad} ${pts} ${W2 - pad},${H - pad}" fill="rgba(14,122,60,.18)" stroke="none"/><polyline points="${pts}" fill="none" stroke="#22C55E" stroke-width="3" stroke-linejoin="round"/>
      ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${i === vals.length - 1 ? 6 : 3.5}" fill="${i === vals.length - 1 ? '#F5B82E' : '#22C55E'}"><title>${nl2(v)}</title></circle>`).join('')}</svg>`;
  }
  function pageMijn() {
    const f = FAV.all(), favP = f.p.map(id => P[id]).filter(Boolean), favS = f.s.map(sl => PBY[sl]).filter(Boolean);
    const st = counterStats(), hist = B.counterHistory();
    S.mPlayer = S.mPlayer && st.find(x => x.name === S.mPlayer) ? S.mPlayer : (st[0] || {}).name;
    const me = st.find(x => x.name === S.mPlayer);
    const nextOf = name => { const m = playerMatches(name).find(x => !played(x.m)); return m ? `${fDate(m.s.date)} · ${m.s.time} uur tegen ${esc(seedSplit(m.m[1 - m.i])[0])}` : status(name)[1]; };
    return phead('Mijn <span class="gt">favorieten</span>', 'Je favoriete spelers en producten en je dartcounter-statistieken. Alles staat alleen op dit apparaat: je hebt geen account nodig.', [['home', 'Home'], ['', 'Favorieten']],
      `<div class="subnav scrollx">${[['m-stats', 'Statistieken', 'chart'], ['m-spelers', 'Favoriete spelers', 'trophy'], ['m-producten', 'Favoriete producten', 'heart'], ['m-inst', 'Instellingen', 'filter']].map(([h, l, ic]) => `<a href="#${h}" data-keep>${I(ic)}${l}</a>`).join('')}</div>`)
      + `<div class="wrap mijn">
      <section id="m-stats"><div class="sec-head"><div><h2>Dartcounter-statistieken</h2><p>Na elke wedstrijd in de <a class="link" href="#dartcounter">dartcounter</a> verschijnen hier je cijfers.</p></div>
        ${st.length ? `<label class="mselect"><span class="sr">Kies speler</span><select class="sel" data-mplayer>${st.map(x => `<option ${x.name === S.mPlayer ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : ''}</div>
        ${me ? `<div class="statgrid">${[['Gemiddelde', nl2(me.avg), 'gold'], ['Beste gemiddelde', nl2(me.best), ''], ['Eerste 9 pijlen', me.f9avg ? nl2(me.f9avg) : '–', ''], ['Gewonnen', `${me.w} / ${me.n}`, 'green', me.n ? me.w / me.n * 100 : 0], ["180's", me.n180, 'red'], ['140+', me.n140, ''], ['Hoogste finish', me.hiCo || '–', 'gold'], ['Beste leg', me.bestLeg ? me.bestLeg + ' pijlen' : '–', '']]
          .map(([k, v, c, pct]) => `<div class="scard ${c}"><span>${k}</span><b>${v}</b>${pct != null ? `<div class="prog"><i style="width:${pct}%"></i></div>` : ''}</div>`).join('')}</div>
          <div class="card chart-card"><div class="card-h"><h3>${I('chart')}Voortgang: gemiddelde per wedstrijd</h3><span class="pill">laatste ${Math.min(20, me.avgs.length)}</span></div>${chartSvg(me.avgs.slice(-20).map(a => a.v))}</div>
          ${st.length > 1 ? compareHtml(st) : ''}
          <div class="card"><div class="card-h"><h3>${I('list')}Gespeelde wedstrijden</h3><span class="pill">${hist.length}</span></div>
            <div class="hist">${hist.slice(0, 30).map(m => `<div class="hrow"><span class="hd">${new Date(m.date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' })}<small>${m.start}</small></span><span class="hp">${m.players.map(p => `<b class="${p.won ? 'w' : ''}">${esc(p.name)} <small>${nl2(p.avg)}</small></b>`).join('<i>vs</i>')}</span><button class="ibtn" data-a="delmatch" data-id="${m.id}" aria-label="Wedstrijd verwijderen">${I('trash')}</button></div>`).join('')}</div></div>`
        : `<div class="empty"><h3>Nog geen wedstrijden gespeeld</h3><p>Speel een potje in de dartcounter: je gemiddelden, 180's, finishes en voortgang verschijnen dan hier.</p><a class="btn btn-gold" href="#dartcounter">${I('target')} Start de dartcounter</a></div>`}
      </section>
      <section id="m-spelers"><div class="sec-head"><h2>Favoriete spelers</h2><a class="link" href="#wk-ranglijst">Spelers zoeken ${I('arrow')}</a></div>
        ${favS.length ? `<div class="favs">${favS.map(p => { const [k] = status(p.name); return `<a class="favp ${k}" href="#wk-speler-${p.slug}"><span class="flag">${flagOf(p.country)}</span><span><b>${esc(p.name)}</b><small>${nextOf(p.name)}</small></span></a>`; }).join('')}</div>`
        : `<div class="empty"><h3>Nog geen favoriete spelers</h3><p>Tik op het hartje bij een speler. Op de homepage zie je dan direct wanneer jouw favorieten spelen.</p><a class="btn btn-gold" href="#wk-ranglijst">Naar de ranglijst</a></div>`}</section>
      <section id="m-producten"><div class="sec-head"><h2>Favoriete producten</h2><a class="link" href="#webshop">Naar de webshop ${I('arrow')}</a></div>
        ${favP.length ? `<div class="pgrid four">${favP.map(pcard).join('')}</div>` : `<div class="empty"><h3>Nog geen favoriete producten</h3><p>Tik op het hartje bij een product om je verlanglijstje te maken.</p><a class="btn btn-gold" href="#webshop">Naar de webshop</a></div>`}</section>
      <section id="m-inst"><div class="sec-head"><h2>Instellingen</h2></div>
        <div class="card settings">
          <div class="set"><div><b>Gegevens op dit apparaat</b><span>${hist.length} wedstrijden · ${f.p.length + f.s.length} favorieten</span></div><button class="btn btn-line btn-sm" data-a="export">Kopieer als back-up</button></div>
          <div class="set"><div><b>Favorieten wissen</b><span>Haalt alle hartjes weg.</span></div><button class="btn btn-line btn-sm" data-a="clearfav" data-confirm="0">Wissen</button></div>
          <div class="set"><div><b>Dartcounter-geschiedenis wissen</b><span>Verwijdert alle gespeelde wedstrijden en statistieken.</span></div><button class="btn btn-line btn-sm" data-a="clearhist" data-confirm="0">Wissen</button></div>
        </div></section>
      </div>`;
  }
  function compareHtml(st) {
    S.cA = S.cA && st.find(x => x.name === S.cA) ? S.cA : st[0].name;
    S.cB = S.cB && st.find(x => x.name === S.cB) && S.cB !== S.cA ? S.cB : (st.find(x => x.name !== S.cA) || {}).name;
    const a = st.find(x => x.name === S.cA), b = st.find(x => x.name === S.cB);
    const rows = [['Gemiddelde', a.avg, b.avg, nl2], ['Beste gemiddelde', a.best, b.best, nl2], ['Winstpercentage', a.n ? a.w / a.n * 100 : 0, b.n ? b.w / b.n * 100 : 0, v => Math.round(v) + '%'], ["180's", a.n180, b.n180, v => v], ['Hoogste finish', a.hiCo, b.hiCo, v => v || '–']];
    const sel = (k, cur) => `<select class="sel" data-cmp="${k}">${st.map(x => `<option ${x.name === cur ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`;
    return `<div class="card cmp"><div class="card-h"><h3>${I('users')}Spelers vergelijken</h3></div>
      <div class="cmp-sel">${sel('cA', S.cA)}<i>vs</i>${sel('cB', S.cB)}</div>
      ${rows.map(([k, x, y, f]) => { const t = (x + y) || 1; return `<div class="cmp-r"><b class="${x > y ? 'w' : ''}">${f(x)}</b><div class="cmp-bar"><i class="a" style="width:${x / t * 100}%"></i><i class="b" style="width:${y / t * 100}%"></i></div><b class="${y > x ? 'w' : ''}">${f(y)}</b><span>${k}</span></div>`; }).join('')}</div>`;
  }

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
      <div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <button class="btn btn-gold" type="submit" style="justify-self:start">Verstuur bericht ${I('arrow')}</button>
      <p class="note form-msg" aria-live="polite">We antwoorden via het e-mailadres dat je invult.</p></form></div>
      <div class="cinfo">
        <div class="card">${I('mail')}<div><b>Reactie</b><span>Je krijgt antwoord op het e-mailadres dat je invult, meestal binnen twee werkdagen.</span></div></div>
        <div class="card">${I('target')}<div><b>Persoonlijk advies</b><span>Vertel ons je huidige set, gewicht en worp. We denken mee over een passende setup.</span></div></div>
        <div class="card">${I('shield')}<div><b>Bestellen</b><span>Vragen over een bestelling stel je aan bol.com of Amazon: daar heb je gekocht.</span></div></div>
      </div></div>`;
  }
  const INFO = {
    faq: ['Veelgestelde vragen', null],
    disclaimer: ['Disclaimer', [['Doorverwijzingen', 'Bullseye180.nl verkoopt zelf geen producten. De knoppen brengen je naar het product of de zoekresultaten bij bol.com en Amazon.nl. Daar gelden de prijzen, voorwaarden en het retourbeleid van die winkel.'], ['WK-informatie', 'We houden de WK-uitslagen en het programma met zorg bij, maar ze worden met de hand bijgewerkt. Kijk voor de officiële stand op de website van de PDC.'], ['Merken', 'Merk- en spelersnamen zijn van hun eigenaren en worden alleen gebruikt om producten te beschrijven.']]],
    privacy: ['Privacy', [['Welke gegevens', 'Je kunt de site gebruiken zonder account. Favorieten en dartcounter-uitslagen staan alleen op je eigen apparaat. Meld je je aan voor de nieuwsbrief of stuur je een bericht, dan bewaren we je naam, e-mailadres en bericht in een beveiligde database en gebruiken we ze alleen daarvoor.'], ['Statistieken', 'We tellen hoe vaak er op een winkelknop wordt geklikt (alleen het product, de winkel en de dag). Daarbij slaan we geen persoonsgegevens op.'], ['Externe winkels', 'Klik je door naar bol.com of Amazon, dan geldt hun privacybeleid.'], ['Jouw rechten', 'Je kunt je gegevens altijd laten inzien of verwijderen via het contactformulier.']]]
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
    if (!PHOTO[q]) PHOTO[q] = fetch('/api/bol?q=' + encodeURIComponent(q)).then(r => { if (r.status === 404 || r.status === 503) photoOff = true; return r.ok ? r.json() : {}; }).catch(() => ({})).then(d => { PRICES[q] = d && d.price ? +d.price : null; return d; });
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
    if (el.classList.contains('pdp')) { productLD(el, d); if (d.ean) fillDetails(el, d.ean); }
    if (d.price) el.querySelectorAll('.bolprice').forEach(pr => { pr.innerHTML = '<small>bij bol.com</small> ' + new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(d.price); });
  }

  /* ======================================================
     DARTGIDS
     ====================================================== */
  const GD = B.gids || { cats: [], articles: [], terms: [], tips: [], quiz: [] };
  const GA = Object.fromEntries(GD.articles.map(a => [a.id, a]));
  const GC = Object.fromEntries(GD.cats.map(c => [c.id, c]));
  const SPECIAL = { begrippen: ['Dartbegrippen van A tot Z', 'Alle darttermen in gewoon Nederlands.', 'list'], quiz: ['Dartquiz', 'Hoeveel weet jij van darts? Tien vragen.', 'star'], keuzehulp: ['Welke dartpijl past bij jou?', 'Drie vragen, één advies.', 'target'], 'checkout-uitdaging': ['Checkout-uitdaging', 'Ken jij de snelste route naar 0?', 'trophy'] };
  const levelPill = l => l ? `<span class="pill lv-${l === 'Beginner' ? 'b' : l === 'Gevorderd' ? 'g' : 'i'}">${l}</span>` : '';
  const readMin = a => Math.max(1, Math.round((a.intro + a.s.map(x => x[1]).join(' ')).replace(/<[^>]+>/g, '').split(/\s+/).length / 200));
  const gCard = id => { const a = GA[id]; if (a) return `<a class="g-card" href="#gids-${a.id}"><span class="g-ic">${I(GC[a.cat].icon)}</span><span><b>${esc(a.title)}</b><small>${levelPill(a.level)} ${readMin(a)} min lezen</small></span>${I('arrow', 'ar')}</a>`;
    const s = SPECIAL[id]; return s ? `<a class="g-card" href="#gids-${id}"><span class="g-ic">${I(s[2])}</span><span><b>${s[0]}</b><small>${s[1]}</small></span>${I('arrow', 'ar')}</a>` : ''; };
  const dayIdx = n => { const d = new Date(); return (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % n; };
  B.dailyTip = () => GD.tips.length ? GD.tips[dayIdx(GD.tips.length)] : '';
  const gidsCrumb = extra => crumb([['home', 'Home'], ['gids', 'Dartgids']].concat(extra || []));

  function pageGids() {
    const games = GD.articles.filter(a => a.cat === 'spellen');
    return `<section class="phead g-head"><svg class="wm" viewBox="-210 -210 420 420" aria-hidden="true">${B.boardG({ nums: false })}</svg><div class="wrap">${gidsCrumb()}
      <h1>De Bullseye180 <span class="gt">Dartgids</span></h1><p>Alles over darts in gewoon Nederlands: van je eerste pijl tot je eerste 180.</p>
      <div class="shopq g-search">${I('search')}<label class="sr" for="gq">Zoek in de dartgids</label><input id="gq" type="search" placeholder="Zoek bijv. “501”, “gewicht” of “oche”" data-gq autocomplete="off"></div></div></section>
      <div class="wrap g-home">
        <div id="gres" class="g-list" hidden></div>
        <div id="gmain">
        <section class="g-sec"><h2>Start hier</h2><div class="g-list">${['beginnen-met-darten', 'hoe-werkt-501', 'dartpijlen-voor-beginners', 'afstanden-en-hoogtes'].map(gCard).join('')}</div></section>
        <section class="g-sec"><h2>Onderwerpen</h2><div class="g-cats">${GD.cats.map(c => `<a class="g-cat" href="#gids-cat-${c.id}"><span class="g-ic">${I(c.icon)}</span><b>${c.name}</b><small>${GD.articles.filter(a => a.cat === c.id).length} artikelen · ${c.blurb}</small></a>`).join('')}<a class="g-cat" href="#gids-begrippen"><span class="g-ic">${I('list')}</span><b>Dartbegrippen</b><small>${GD.terms.length} termen van A tot Z</small></a></div></section>
        <section class="g-sec"><h2>Speel en leer</h2><div class="g-play">
          <a class="g-p" href="#gids-quiz"><span class="g-ic">${I('star')}</span><b>Dartquiz</b><small>Test je kennis</small></a>
          <a class="g-p" href="#gids-keuzehulp"><span class="g-ic">${I('target')}</span><b>Welke pijl past bij jou?</b><small>Keuzehulp in 3 vragen</small></a>
          <a class="g-p" href="#gids-checkout-uitdaging"><span class="g-ic">${I('trophy')}</span><b>Checkout-uitdaging</b><small>Ken jij de route?</small></a>
          <a class="g-p" href="#gids-${games[dayIdx(games.length)].id}"><span class="g-ic">${I('grid')}</span><b>Willekeurig spel</b><small>Verras me!</small></a></div></section>
        <div class="g-daytip">${I('target')}<div><b>Darttip van de dag</b><span>${esc(B.dailyTip())}</span></div></div>
        ${GD.cats.map(c => `<section class="g-sec" id="g-${c.id}"><h2>${c.name}</h2><div class="g-list">${GD.articles.filter(a => a.cat === c.id).map(a => gCard(a.id)).join('')}</div></section>`).join('')}
        </div></div>`;
  }
  function gidsSearch(q) {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean), box = $('#gres'), main = $('#gmain'); if (!box) return;
    if (!words.length) { box.hidden = true; main.hidden = false; return; }
    const txt = a => (a.title + ' ' + a.intro + ' ' + a.s.map(x => x[0] + ' ' + x[1]).join(' ')).replace(/<[^>]+>/g, ' ').toLowerCase();
    const hits = GD.articles.map(a => ({ a, sc: words.reduce((s, w) => s + (a.title.toLowerCase().includes(w) ? 3 : 0) + (txt(a).includes(w) ? 1 : 0), 0), all: words.every(w => txt(a).includes(w)) })).filter(x => x.all).sort((a, b) => b.sc - a.sc);
    const terms = GD.terms.filter(([t, d]) => words.every(w => (t + ' ' + d).toLowerCase().includes(w)));
    box.innerHTML = (hits.length || terms.length) ? `<p class="mute">${hits.length} ${hits.length === 1 ? 'artikel' : 'artikelen'}${terms.length ? ` en ${terms.length} ${terms.length === 1 ? 'begrip' : 'begrippen'}` : ''} gevonden</p>${hits.map(x => gCard(x.a.id)).join('')}${terms.slice(0, 6).map(([t, d]) => `<a class="g-card" href="#gids-begrippen"><span class="g-ic">${I('list')}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span>${I('arrow', 'ar')}</a>`).join('')}`
      : `<div class="empty"><h3>Niets gevonden</h3><p>Probeer een ander woord, of bekijk de <a class="link" href="#gids-begrippen">begrippenlijst</a>.</p></div>`;
    box.hidden = false; main.hidden = true;
  }
  const boardSvg = () => `<figure class="g-fig"><svg viewBox="-215 -215 430 430" role="img" aria-label="Dartbord met de ringen single, double, triple en bull">${B.boardG()}</svg><figcaption><span><i class="sw d"></i>Double: buitenste ring</span><span><i class="sw t"></i>Triple: binnenste ring</span><span><i class="sw b"></i>Bull: 25 en 50</span></figcaption></figure>`;
  const ocheSvg = () => `<figure class="g-fig"><svg viewBox="0 0 420 240" role="img" aria-label="Zijaanzicht: bord op 1,73 meter hoogte, werplijn op 2,37 meter"><line x1="40" y1="210" x2="400" y2="210" stroke="#6B7280" stroke-width="2"/><rect x="34" y="20" width="6" height="190" fill="#30333A"/><rect x="40" y="52" width="10" height="44" rx="2" fill="#E2AE45"/><line x1="40" y1="74" x2="330" y2="210" stroke="#E2AE45" stroke-dasharray="5 5"/><rect x="326" y="204" width="8" height="8" fill="#DC2626"/><line x1="70" y1="74" x2="70" y2="210" stroke="#9AA1AD" stroke-dasharray="3 4"/><text x="78" y="150" fill="#fff" font-size="15" font-family="Inter">1,73 m</text><line x1="50" y1="226" x2="330" y2="226" stroke="#9AA1AD"/><text x="160" y="240" fill="#fff" font-size="15" font-family="Inter" text-anchor="middle">2,37 m tot de oche</text><text x="215" y="132" fill="#E2AE45" font-size="14" font-family="Inter" transform="rotate(25 215 132)">2,93 m</text><text x="334" y="196" fill="#9AA1AD" font-size="13" font-family="Inter">oche</text></svg></figure>`;
  const anatomySvg = () => `<figure class="g-fig"><svg viewBox="0 0 640 170" role="img" aria-label="Opbouw van een dartpijl: punt, barrel, shaft en flight">
    <defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5E7EB"/><stop offset=".5" stop-color="#6B7280"/><stop offset="1" stop-color="#374151"/></linearGradient></defs>
    <path d="M20 85 L110 81 L110 89 Z" fill="#D1D5DB"/><rect x="110" y="68" width="190" height="34" rx="14" fill="url(#gb)"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${135 + i * 14}" y="68" width="5" height="34" fill="#111" opacity=".45"/>`).join('')}
    <rect x="300" y="78" width="120" height="14" fill="#16171A"/><path d="M400 85 L520 25 L615 28 L575 85 L615 142 L520 145 Z" fill="#16171A" stroke="#E2AE45" stroke-width="3"/>
    <g font-family="Inter" font-size="15" fill="#fff" text-anchor="middle"><text x="62" y="130">Punt</text><text x="205" y="130">Barrel</text><text x="360" y="125">Shaft</text><text x="560" y="165">Flight</text></g>
    <g stroke="#E2AE45" stroke-width="1.5"><line x1="62" y1="92" x2="62" y2="114"/><line x1="205" y1="104" x2="205" y2="114"/><line x1="360" y1="94" x2="360" y2="110"/></g></svg>
    <figcaption><span>De barrel bepaalt gewicht en grip, flight en shaft bepalen de vlucht.</span></figcaption></figure>`;
  function pageGidsArticle(id) {
    const a = GA[id]; if (!a) return page404();
    const c = GC[a.cat], toc = a.s.length > 2;
    const sid = h => 'g-' + slug(h);
    return `<div class="wrap g-art-top">${gidsCrumb([['gids-cat-' + c.id, c.name], ['', a.title]])}</div>
    <article class="wrap g-art"><header><div class="g-meta">${levelPill(a.level)}<span class="pill">${esc(c.name)}</span><span class="mute">${readMin(a)} min lezen</span></div>
      <h1>${esc(a.title)}</h1><p class="g-intro">${esc(a.intro)}</p>
      ${a.game ? `<div class="g-facts"><div>${I('users')}<span>Spelers<b>${esc(a.game.spelers)}</b></span></div><div>${I('cal')}<span>Duur<b>${esc(a.game.tijd)}</b></span></div></div>` : ''}</header>
      ${toc ? `<nav class="g-toc" aria-label="Inhoud"><b>In dit artikel</b><ol>${a.s.map(([h]) => `<li><a href="#${sid(h)}" data-keep>${esc(h)}</a></li>`).join('')}</ol></nav>` : ''}
      ${a.board ? boardSvg() : ''}${a.oche ? ocheSvg() : ''}${a.anatomy ? anatomySvg() : ''}
      <div class="g-body">${a.s.map(([h, html]) => `<section id="${sid(h)}"><h2>${esc(h)}</h2>${html}</section>`).join('')}</div>
      ${(a.shop || []).length ? `<aside class="g-shop"><b>${I('cart')} In de webshop</b><div>${a.shop.map(([r, l]) => `<a class="btn btn-line btn-sm" href="#${r}">${esc(l)} ${I('arrow')}</a>`).join('')}</div></aside>` : ''}
      ${(a.rel || []).length ? `<section class="g-rel"><h2>Lees ook</h2><div class="g-list">${a.rel.map(gCard).join('')}</div></section>` : ''}
      <p class="g-back"><a class="link" href="#gids">${I('chevL')} Terug naar de dartgids</a></p>
    </article>`;
  }
  function pageGidsCat(cid) {
    const c = GC[cid]; if (!c) return page404();
    return phead(esc(c.name), c.blurb + '.', [['home', 'Home'], ['gids', 'Dartgids'], ['', c.name]]) + `<div class="wrap g-home"><div class="g-list">${GD.articles.filter(a => a.cat === cid).map(a => gCard(a.id)).join('')}</div><p class="g-back"><a class="link" href="#gids">${I('chevL')} Alle onderwerpen</a></p></div>`;
  }
  function pageTerms() {
    return phead('Dartbegrippen van <span class="gt">A tot Z</span>', 'Alle termen die je hoort bij het darten en op tv, in gewoon Nederlands.', [['home', 'Home'], ['gids', 'Dartgids'], ['', 'Begrippen']])
      + `<div class="wrap g-home"><div class="shopq">${I('search')}<label class="sr" for="tq">Zoek een begrip</label><input id="tq" type="search" placeholder="Zoek een begrip…" data-tq autocomplete="off"></div>
      <dl class="g-terms">${GD.terms.map(([t, d]) => `<div data-k="${esc((t + ' ' + d).toLowerCase())}"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div>`;
  }

  /* ---------- Dartquiz ---------- */
  function pageQuiz() {
    const qs = GD.quiz.map((q, i) => [q, i]).sort((x, y) => ((x[1] * 7919 + dayIdx(97)) % 13) - ((y[1] * 7919 + dayIdx(97)) % 13)).slice(0, 10).map(x => x[0]);
    S.quiz = { qs, i: 0, ok: 0, done: false };
    return phead('Dart<span class="gt">quiz</span>', 'Tien vragen over darts. Bij elke vraag lees je meteen het antwoord.', [['home', 'Home'], ['gids', 'Dartgids'], ['', 'Quiz']]) + `<div class="wrap g-home"><div class="card g-quiz" id="quiz"></div></div>`;
  }
  function renderQuiz(ans) {
    const z = S.quiz, box = $('#quiz'); if (!z || !box) return;
    if (z.i >= z.qs.length) {
      const msg = z.ok >= 9 ? 'Wereldkampioen! 🎯' : z.ok >= 7 ? 'Sterk gegooid!' : z.ok >= 4 ? 'Netjes, je zit op de goede weg.' : 'Tijd om de dartgids te lezen!';
      box.innerHTML = `<div class="q-end"><span class="q-score">${z.ok}<small>/ ${z.qs.length}</small></span><h2>${msg}</h2><div class="over-act"><button class="btn btn-gold" data-a="quizagain">${I('ret')} Nog een keer</button><a class="btn btn-line" href="#gids">Naar de dartgids</a></div></div>`;
      if (z.ok >= 7 && B.celebrate) B.celebrate('finish', z.ok + '/' + z.qs.length, msg, false);
      return;
    }
    const [q, opts, good, art] = z.qs[z.i];
    box.innerHTML = `<div class="q-top"><span class="mute">Vraag ${z.i + 1} van ${z.qs.length}</span><span class="pill gold">${z.ok} goed</span></div><div class="q-bar"><i style="width:${z.i / z.qs.length * 100}%"></i></div>
      <h2 class="q-q">${esc(q)}</h2><div class="q-opts">${opts.map((o, k) => `<button class="q-o ${ans != null ? (k === good ? 'ok' : k === ans ? 'bad' : '') : ''}" data-a="quizans" data-k="${k}" ${ans != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
      ${ans != null ? `<div class="q-fb ${ans === good ? 'ok' : 'bad'}"><b>${ans === good ? 'Raak!' : 'Net naast.'}</b> Het goede antwoord is “${esc(opts[good])}”. ${GA[art] || art === 'begrippen' ? `<a class="link" href="#gids-${art}" target="_blank">Lees meer</a>` : ''}</div><button class="btn btn-gold btn-block" data-a="quiznext">${z.i + 1 < z.qs.length ? 'Volgende vraag' : 'Bekijk je score'} ${I('arrow')}</button>` : ''}`;
  }

  /* ---------- Keuzehulp ---------- */
  const KH = [['Hoe vaak gooi je?', [['nieuw', 'Ik begin net'], ['soms', 'Af en toe'], ['vaak', 'Vaak, of bij een club']]],
    ['Hoe gooi je?', [['snel', 'Snel en vlot'], ['rustig', 'Rustig, met wat kracht'], ['weet', 'Weet ik nog niet']]],
    ['Op welk bord?', [['sisal', 'Een gewoon (sisal) bord'], ['elek', 'Een elektronisch bord']]]];
  function pageKeuzehulp() {
    S.kh = [];
    return phead('Welke dartpijl <span class="gt">past bij jou?</span>', 'Beantwoord drie vragen en krijg een advies met passende sets.', [['home', 'Home'], ['gids', 'Dartgids'], ['', 'Keuzehulp']]) + `<div class="wrap g-home"><div class="card g-quiz" id="kh"></div></div>`;
  }
  function renderKH() {
    const box = $('#kh'), a = S.kh || []; if (!box) return;
    if (a.length < KH.length) {
      const [q, opts] = KH[a.length];
      box.innerHTML = `<div class="q-top"><span class="mute">Vraag ${a.length + 1} van ${KH.length}</span></div><div class="q-bar"><i style="width:${a.length / KH.length * 100}%"></i></div><h2 class="q-q">${q}</h2><div class="q-opts">${opts.map(([v, l]) => `<button class="q-o" data-a="khans" data-v="${v}">${l}</button>`).join('')}</div>${a.length ? `<button class="btn btn-line btn-sm" data-a="khback">${I('chevL')} Vorige vraag</button>` : ''}`;
      return;
    }
    const [lvl, worp, bord] = a, soft = bord === 'elek';
    const w = soft ? (worp === 'snel' ? 18 : 20) : worp === 'snel' ? 20 : worp === 'rustig' ? 24 : 22;
    const mat = lvl === 'nieuw' ? 'messing of een voordelige tungsten set' : lvl === 'soms' ? '80–90% tungsten' : '90–95% tungsten';
    const cat = soft ? 'softtip' : 'dartpijlen';
    let list = B.products.filter(p => p.cat === cat && (lvl === 'nieuw' ? p.level === 'Beginner' || !p.player : true));
    const near = list.filter(p => p.weight && Math.abs(p.weight - w) <= 2); list = (near.length >= 2 ? near.concat(list.filter(p => !near.includes(p))) : list).slice(0, 4);
    box.innerHTML = `<div class="kh-res"><span class="pill gold">Ons advies</span><h2>${soft ? 'Softtip-darts' : 'Steeltip-darts'} van ongeveer ${w} gram, ${mat}</h2>
      <p>${lvl === 'nieuw' ? 'Begin met een betaalbare set. Na een paar weken weet je beter welk gewicht en welke grip je fijn vindt.' : lvl === 'soms' ? 'Een tungsten set geeft je dunnere pijlen, zodat ze beter naast elkaar in de triple passen.' : 'Je gooit veel: een dunne 90–95% tungsten set met een grip die bij je past, maakt het verschil.'} ${worp === 'snel' ? 'Met een snelle worp vliegt een lichtere pijl vaak rechter.' : worp === 'rustig' ? 'Bij een rustige worp vliegt een zwaardere pijl stabieler.' : 'Twijfel je? 22 gram is een prima middenweg.'}</p>
      <div class="pgrid four">${list.map(pcard).join('')}</div>
      <div class="over-act"><a class="btn btn-gold" href="#webshop-${cat}">Alle ${soft ? 'softtip-darts' : 'dartpijlen'} ${I('arrow')}</a><a class="btn btn-line" href="#gids-dartpijlen-voor-beginners">Lees meer over gewicht</a><button class="btn btn-line" data-a="khreset">${I('ret')} Opnieuw</button></div></div>`;
    enhance();
  }

  /* ---------- Checkout-uitdaging ---------- */
  function pageCheckout() {
    S.co = { n: 0, ok: 0, streak: 0, best: 0, show: false, score: 0 };
    return phead('Checkout-<span class="gt">uitdaging</span>', 'Bedenk de snelste route om uit te gooien, eindigend op een double. Tik daarna op “Toon de route”.', [['home', 'Home'], ['gids', 'Dartgids'], ['', 'Checkout-uitdaging']]) + `<div class="wrap g-home"><div class="card g-quiz" id="co"></div><p class="note">Er bestaan vaak meerdere goede routes. Wij tonen de route die profs het vaakst kiezen. <a class="link" href="#gids-checkouts">Lees meer over checkouts</a>.</p></div>`;
  }
  function newCo() { const z = S.co; let s; do { s = 2 + Math.floor(Math.random() * 169); } while (!B.checkout(s)); z.score = s; z.show = false; }
  function renderCo() {
    const z = S.co, box = $('#co'); if (!z || !box) return; if (!z.score) newCo();
    const r = B.checkout(z.score);
    box.innerHTML = `<div class="q-top"><span class="mute">Ronde ${z.n + 1}</span><span class="pill gold">Reeks ${z.streak} · beste ${z.best}</span></div>
      <div class="co-score"><small>Je staat op</small><b>${z.score}</b></div>
      ${z.show ? `<div class="co-route">${r.map(d => `<span>${d.replace(/^T/, 'Triple ').replace(/^D/, 'Double ').replace(/^S/, '')}</span>`).join(I('arrow'))}</div><p class="mute" style="text-align:center">Wist je deze route?</p><div class="q-opts two"><button class="q-o ok" data-a="coans" data-v="1">${I('check')} Ja, goed!</button><button class="q-o" data-a="coans" data-v="0">Nee, nog niet</button></div>`
        : `<button class="btn btn-gold btn-lg btn-block" data-a="coshow">Toon de route</button>`}`;
  }

  /* ======================================================
     ROUTER — echte paden (/webshop/dartborden) i.p.v. #-adressen.
     Intern werken pagina's met een sleutel ('webshop-dartborden');
     links in de HTML mogen nog als #sleutel geschreven worden:
     fixLinks() zet ze om naar nette paden.
     ====================================================== */
  const NESTED = ['webshop', 'product', 'wk', 'gids'];
  function toPath(hash) {
    const key = decodeURIComponent(hash.replace(/^#/, '')) || 'home';
    if (key === 'home') return '/';
    const [base, ...extras] = key.split('--');
    let path;
    const m = /^(webshop|product|wk|gids)-(.+)$/.exec(base);
    if (m) path = '/' + m[1] + '/' + m[2].replace(/^speler-/, 'speler/');
    else path = '/' + base;
    const merk = extras.find(x => x.startsWith('b-'));
    return path + (merk ? '?merk=' + merk.slice(2) : '');
  }
  function fromPath(pathname, search) {
    const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return 'home';
    let key = NESTED.includes(parts[0]) && parts[1] ? parts[0] + '-' + parts.slice(1).join('-') : parts.join('-');
    const merk = new URLSearchParams(search || '').get('merk');
    return key + (merk ? '--b-' + merk : '');
  }
  B.path = toPath;
  function fixLinks(root) {
    (root.querySelectorAll ? [root, ...root.querySelectorAll('a[href^="#"]')] : []).forEach(a => {
      if (a.tagName === 'A' && !a.hasAttribute('data-keep') && a.getAttribute('href') && a.getAttribute('href')[0] === '#' && a.getAttribute('href') !== '#main') a.setAttribute('href', toPath(a.getAttribute('href')));
    });
  }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && fixLinks(n)))).observe(document.body, { childList: true, subtree: true });
  let curKey = 'home';
  function go(path, replace) {
    if (path === location.pathname + location.search) { route(); return; }
    history[replace ? 'replaceState' : 'pushState'](null, '', path); route();
  }
  B.go = go;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (a.hasAttribute('data-keep')) { e.preventDefault(); const t = document.getElementById(href.slice(1)); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (href[0] === '#' && href !== '#main') { e.preventDefault(); go(toPath(href)); return; }
    if (href[0] === '/' && !/^\/(api|assets)\//.test(href) && !/\.(xml|txt|jpg|png)$/.test(href)) { e.preventDefault(); go(href); }
  });
  window.addEventListener('popstate', () => route());

  /* ======================================================
     ROUTER
     ====================================================== */
  const OLD = { uitslagen: 'wk-uitslagen', standen: 'wk', toernooien: 'wk-programma', winkelwagen: 'webshop', afrekenen: 'webshop', bedankt: 'webshop', verzending: 'faq', retourneren: 'faq', voorwaarden: 'disclaimer' };
  function route() {
    // Oude #-links (bijv. gedeeld vóór de overstap) netjes omzetten naar het nieuwe pad
    if (location.hash && location.hash !== '#main' && /^#[a-z]/.test(location.hash)) { const k = location.hash.slice(1); history.replaceState(null, '', toPath('#' + (OLD[k] || k))); }
    const h = fromPath(location.pathname, location.search);
    if (OLD[h]) { history.replaceState(null, '', toPath('#' + OLD[h])); return route(); }
    curKey = h;
    const [base, ...extras] = h.split('--');
    let html, nav = base, title, after = null, desc = '';
    if (base === 'home') { html = pageHome(); title = 'Dartartikelen, WK Darts & dartcounter'; desc = 'Dartartikelen van topmerken via bol.com en Amazon, alles over het WK Darts 2027 en een gratis dartcounter met streammodus.'; }
    else if (base === 'webshop' || base.startsWith('webshop-')) { const cat = CAT[base.slice(8)] ? base.slice(8) : null; html = pageShop(cat, extras); nav = 'webshop'; title = cat ? CAT[cat].name : 'Webshop'; desc = cat ? `${CAT[cat].name}: ${CAT[cat].blurb.toLowerCase()}. Vergelijk en bestel direct via bol.com of Amazon.` : `${B.products.length} dartproducten van topmerken: pijlen, borden, shirts, scoreblokken en meer, via bol.com en Amazon.`; after = () => { $('#sort').value = S.f.sort; renderGrid(); }; }
    else if (base.startsWith('product-')) { const p0 = P[base.slice(8)], p = p0 && !p0.hidden ? p0 : null; html = pageProduct(base.slice(8)); nav = 'webshop'; title = p ? (p.brand === 'Diverse merken' ? '' : p.brand + ' ') + p.name : 'Product'; desc = p ? p.desc + ' Bekijk prijs en levering bij bol.com of Amazon.' : ''; }
    else if (base === 'wk') { html = pageWK(); title = 'WK Darts 2027'; desc = 'WK Darts 2027 in Alexandra Palace: laatste uitslagen, programma, opvallende momenten en prijzengeld.'; }
    else if (base === 'wk-uitslagen') { html = pageWKResults(); nav = 'wk'; title = 'WK Darts uitslagen'; desc = 'Alle uitslagen van het WK Darts 2027, de nieuwste bovenaan. Zoek op speler.'; after = renderWKResults; }
    else if (base === 'wk-programma') { html = pageWKProgram(); nav = 'wk'; title = 'WK Darts programma'; desc = 'Het programma van het WK Darts 2027: wie speelt wanneer, in Nederlandse tijd.'; }
    else if (base.startsWith('wk-speler-')) { const pl = PBY[base.slice(10)]; html = pageWKPlayer(base.slice(10)); nav = 'wk'; title = pl ? pl.name + ' op het WK Darts 2027' : 'Speler'; desc = pl ? `${pl.name} (${landOf(pl.country)}) op het WK Darts 2027: wedstrijden, uitslagen, plaatsing en status.` : ''; }
    else if (base === 'wk-ranglijst') { html = pageWKRanking(); nav = 'wk'; title = 'WK Darts ranglijst'; desc = 'De top 40 van de PDC Order of Merit op het WK Darts 2027, met wie nog in de race is.'; }
    else if (base === 'mijn') { html = pageMijn(); title = 'Favorieten'; desc = 'Je favoriete spelers en producten en je dartcounter-statistieken.'; }
    else if (base === 'wk-landen') { html = pageWKCountries(); nav = 'wk'; title = 'WK Darts spelers per land'; desc = 'Alle 128 spelers van het WK Darts 2027 per land, met Nederland en België voorop.'; }
    else if (base === 'dartcounter') { html = B.pageCounter(); title = 'Dartcounter (501 scorer)'; desc = 'Gratis online dartcounter voor 301, 501 en 701 met checkout-tips, gemiddelden, 180-teller, caller-stem en streammodus met greenscreen.'; }
    else if (base === 'gids') { html = pageGids(); title = 'Dartgids: alles over darten'; desc = 'De Bullseye180 Dartgids: darts voor beginners en gevorderden. Regels, 501, dartspellen, materiaal kiezen, training en alle dartbegrippen.'; }
    else if (base === 'gids-begrippen') { html = pageTerms(); nav = 'gids'; title = 'Dartbegrippen van A tot Z'; desc = 'Wat is een oche, checkout, ton of negendarter? Alle darttermen uitgelegd in gewoon Nederlands.'; }
    else if (base === 'gids-quiz') { html = pageQuiz(); nav = 'gids'; title = 'Dartquiz: hoeveel weet jij van darts?'; desc = 'Test je dartkennis met tien vragen over regels, het dartbord en het WK.'; after = () => renderQuiz(); }
    else if (base === 'gids-keuzehulp') { html = pageKeuzehulp(); nav = 'gids'; title = 'Welke dartpijl past bij jou? Keuzehulp'; desc = 'Beantwoord drie vragen en ontdek welk gewicht en welke dartpijlen bij jou passen.'; after = () => renderKH(); }
    else if (base === 'gids-checkout-uitdaging') { html = pageCheckout(); nav = 'gids'; title = 'Checkout-uitdaging: ken jij de route?'; desc = 'Oefen de checkouts van 2 tot 170: bedenk de route en controleer je antwoord.'; after = () => renderCo(); }
    else if (base.startsWith('gids-cat-')) { const c = GC[base.slice(9)]; html = pageGidsCat(base.slice(9)); nav = 'gids'; title = c ? c.name + ' | Dartgids' : 'Dartgids'; desc = c ? `${c.name}: ${c.blurb.toLowerCase()}. Artikelen uit de Bullseye180 Dartgids.` : ''; }
    else if (base.startsWith('gids-')) { const a = GA[base.slice(5)]; html = pageGidsArticle(base.slice(5)); nav = 'gids'; title = a ? (a.cat === 'spellen' ? a.title + ' (dartspel): regels en uitleg' : a.title) : 'Dartgids'; desc = a ? a.intro : ''; }
    else if (base === 'vergelijk') { html = pageCompare(); title = 'Vergelijken'; desc = 'Zet dartproducten naast elkaar.'; after = () => setTimeout(fillCompare, 50); }
    else if (base === 'beheer') { html = '<div class="wrap adm-wrap" id="adm"><p class="mute" style="padding:60px 0">Beheer wordt geladen…</p></div>'; title = 'Beheer'; after = () => loadAdmin(); }
    else if (base === 'over-ons') { html = pageAbout(); title = 'Over ons'; }
    else if (base === 'contact') { html = pageContact(); title = 'Contact'; }
    else if (INFO[base]) { html = pageInfo(base); title = INFO[base][0]; }
    else { html = page404(); title = 'Pagina niet gevonden'; }
    $('#main').innerHTML = html;
    after && after();
    enhance();
    setMeta(`${title} | Bullseye180`, desc || 'Bullseye180: dartartikelen, WK Darts en een gratis dartcounter.', html === page404() || base === 'beheer' ? 'noindex' : '');
    $$('.nav-a, #tabbar a').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
    closeAll(); $('#hdr').classList.remove('sopen');
    const ae = document.activeElement;
    if (ae && ae.closest && ae.closest('.nav')) $('#hdr').classList.add('nomega');
    if (ae && ae !== document.body) ae.blur();
    window.scrollTo(0, 0);
    cmpBar(); pageLD(base);
    document.dispatchEvent(new CustomEvent('b180:route', { detail: base }));
  }

  /* ---------- Structured data (alleen wat ook echt op de pagina staat) ---------- */
  function setLD(id, data) {
    let el = document.getElementById(id);
    if (!data) { el && el.remove(); return; }
    if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = id; document.head.appendChild(el); }
    el.textContent = JSON.stringify(data);
  }
  const abs = h => location.origin + toPath(h);
  function crumbsFor(base) {
    const c = [['Home', '#home']];
    if (base === 'webshop' || base.startsWith('webshop-') || base.startsWith('product-')) {
      c.push(['Webshop', '#webshop']);
      const cat = base.startsWith('webshop-') ? base.slice(8) : base.startsWith('product-') && P[base.slice(8)] ? P[base.slice(8)].cat : '';
      if (CAT[cat]) c.push([CAT[cat].name, '#webshop-' + cat]);
      if (base.startsWith('product-') && P[base.slice(8)]) c.push([P[base.slice(8)].name, '#' + base]);
    } else if (base.startsWith('gids')) {
      c.push(['Dartgids', '#gids']);
      const a = GA[base.slice(5)], cid = base.startsWith('gids-cat-') ? base.slice(9) : a ? a.cat : '';
      if (GC[cid]) c.push([GC[cid].name, '#gids-cat-' + cid]);
      if (a) c.push([a.title, '#' + base]); else if (SPECIAL[base.slice(5)]) c.push([SPECIAL[base.slice(5)][0], '#' + base]);
    } else if (base.startsWith('wk')) { c.push(['WK Darts', '#wk']); if (base !== 'wk') c.push([document.title.split(' | ')[0], '#' + base]); }
    else if (base !== 'home') c.push([document.title.split(' | ')[0], '#' + base]);
    return c;
  }
  function pageLD(base) {
    const bc = crumbsFor(base);
    setLD('ld-bc', bc.length > 1 ? { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: bc.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(h) })) } : null);
    const a = base.startsWith('gids-') ? GA[base.slice(5)] : null;
    setLD('ld-art', a ? { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.intro, inLanguage: 'nl-NL', mainEntityOfPage: abs('#' + base), author: { '@type': 'Organization', name: 'Bullseye180', url: location.origin + '/' }, publisher: { '@type': 'Organization', name: 'Bullseye180', url: location.origin + '/' }, datePublished: '2026-12-13', dateModified: '2026-12-13' } : null);
    setLD('ld-prod', null);
  }
  function productLD(el, d) {
    const p = P[el.dataset.pid]; if (!p || !d || !d.price) return;
    setLD('ld-prod', { '@context': 'https://schema.org', '@type': 'Product', name: (p.brand === 'Diverse merken' ? '' : p.brand + ' ') + p.name, description: p.desc, ...(p.brand !== 'Diverse merken' ? { brand: { '@type': 'Brand', name: p.brand } } : {}), ...(d.image ? { image: [d.image] } : {}),
      offers: { '@type': 'Offer', price: Number(d.price).toFixed(2), priceCurrency: 'EUR', url: d.url || abs('#product-' + p.id), seller: { '@type': 'Organization', name: 'bol.com' } } });
  }
  function setMeta(title, desc, robots) {
    document.title = title;
    const set = (sel, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); const m = /\[(\w+)="([^"]+)"\]/.exec(sel); el.setAttribute(m[1], m[2]); document.head.appendChild(el); } el.setAttribute(attr, val); };
    const url = location.origin + location.pathname + location.search;
    set('meta[name="description"]', 'content', desc); set('meta[property="og:title"]', 'content', title); set('meta[property="og:description"]', 'content', desc);
    set('meta[property="og:url"]', 'content', url); set('link[rel="canonical"]', 'href', url); set('meta[name="robots"]', 'content', robots || 'index,follow');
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
    ...W.players.map(([n, c]) => ({ g: 'WK-spelers', l: n, s: (W.countryNames[c] || [c])[0], h: '#wk-speler-' + pslug(n), k: n + ' ' + (W.countryNames[c] || [c])[0], th: `<span style="font-size:22px">${(W.countryNames[c] || ['', '🎯'])[1]}</span>` })),
    ...[...new Set(W.players.map(p => p[1]))].filter(Boolean).map(c => ({ g: 'Landen', l: W.countryNames[c][0], s: W.players.filter(p => p[1] === c).length + ' spelers op het WK', h: '#wk-landen', k: c, th: `<span style="font-size:22px">${W.countryNames[c][1]}</span>` })),
    ...(B.gids ? B.gids.articles.map(a => ({ g: 'Dartgids', l: a.title, s: a.intro, h: '#gids-' + a.id, k: a.title + ' ' + a.intro, th: I('list') })) : []),
    ...(B.gids ? B.gids.terms.map(([t, d]) => ({ g: 'Begrippen', l: t, s: d, h: '#gids-begrippen', k: t + ' ' + d, th: I('list') })) : []),
    ...[['Dartgids', '#gids', 'list'], ['Dartquiz', '#gids-quiz', 'star'], ['Welke dartpijl past bij mij? (keuzehulp)', '#gids-keuzehulp', 'target'], ['Vergelijken', '#vergelijk', 'grid'], ['Dartcounter', '#dartcounter', 'target'], ['Favorieten en statistieken', '#mijn', 'heart'], ['WK ranglijst', '#wk-ranglijst', 'trophy'], ['WK spelers per land', '#wk-landen', 'users'], ['WK Darts overzicht', '#wk', 'target'], ['WK uitslagen', '#wk-uitslagen', 'chart'], ['WK programma', '#wk-programma', 'cal'], ['Contact', '#contact', 'mail'], ['Veelgestelde vragen', '#faq', 'info']].map(([l, h, ic]) => ({ g: 'Pagina\'s', l, s: '', h, k: l, th: I(ic) }))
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
      if (sg.dataset.wq) { S.wq = sg.dataset.wq; if (curKey === 'wk-uitslagen') { e.preventDefault(); route(); } }
      $$('.sugg').forEach(s => s.classList.remove('open')); $('#q').value = ''; $('#hdr').classList.remove('sopen');
      return;
    }
    if (!e.target.closest('.search')) $$('.sugg').forEach(s => s.classList.remove('open'));
    const pl = e.target.closest('[data-wqset]'); if (pl) { S.wq = pl.dataset.wqset; return; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    switch (a.dataset.a) {
      case 'fav': { e.preventDefault(); const on = FAV.toggle(a.dataset.t, a.dataset.id);
        $$(`.fav[data-t="${a.dataset.t}"][data-id="${CSS.escape(a.dataset.id)}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        B.toast(on ? (a.dataset.t === 's' ? 'Speler toegevoegd aan je favorieten' : 'Product op je verlanglijst gezet') : 'Uit je favorieten gehaald', on ? ['#mijn', 'Bekijk'] : null);
        if (curKey === 'mijn') { const y = scrollY; route(); scrollTo(0, y); } break; }
      case 'delmatch': B.saveCounterHistory(B.counterHistory().filter(m => String(m.id) !== a.dataset.id)); { const y = scrollY; route(); scrollTo(0, y); } B.toast('Wedstrijd verwijderd'); break;
      case 'export': { const data = JSON.stringify({ favorieten: FAV.all(), wedstrijden: B.counterHistory() });
        (navigator.clipboard ? navigator.clipboard.writeText(data) : Promise.reject()).then(() => B.toast('Back-up gekopieerd naar je klembord'), () => B.toast('Kopiëren lukt niet in deze browser')); break; }
      case 'clearfav': case 'clearhist':
        if (a.dataset.confirm !== '1') { a.dataset.confirm = '1'; a.textContent = 'Zeker weten? Tik nogmaals'; a.classList.add('danger'); setTimeout(() => { if (a.isConnected) { a.dataset.confirm = '0'; a.textContent = 'Wissen'; a.classList.remove('danger'); } }, 4000); break; }
        if (a.dataset.a === 'clearfav') FAV.clear(); else B.saveCounterHistory([]);
        { const y = scrollY; route(); scrollTo(0, y); } B.toast(a.dataset.a === 'clearfav' ? 'Favorieten gewist' : 'Geschiedenis gewist'); break;
      case 'menu': openDrawer('mnav'); break;
      case 'close': closeAll(); break;
      case 'msearch': $('#hdr').classList.toggle('sopen'); $('#hdr').classList.contains('sopen') && $('#q').focus(); break;
      case 'hubtab': S.hubTab = +a.dataset.i; $$('.hub-tabs button').forEach((b, i) => b.classList.toggle('on', i === S.hubTab)); $$('.hub-grid .card').forEach((c, i) => c.classList.toggle('on', i === S.hubTab)); break;
      case 'fopen': openFilters(); break;
      case 'cmp': { const on = CMP.toggle(a.dataset.id); a.classList.toggle('on', on); a.innerHTML = `${I(on ? 'check' : 'plus')} ${on ? 'In vergelijking' : 'Vergelijk met andere producten'}`; B.toast(on ? `Toegevoegd aan vergelijken (${CMP.all().length} van 3)` : 'Uit de vergelijking gehaald', on && CMP.all().length > 1 ? ['/vergelijk', 'Vergelijk'] : null); break; }
      case 'cmprm': CMP.toggle(a.dataset.id); route(); break;
      case 'cmpclear': CMP.clear(); if (curKey === 'vergelijk') route(); break;
      case 'pimg': { const box = a.closest('.pdp').querySelector('.pdp-img'); let img = box.querySelector('img'); if (!img) { img = new Image(); const sv = box.querySelector('svg'); sv ? sv.replaceWith(img) : box.prepend(img); box.classList.add('photo'); } img.src = a.dataset.src; $$('.pdp-thumbs button', a.closest('.pdp')).forEach(b => b.classList.toggle('on', b === a)); break; }
      case 'quizans': if (!S.quiz.done) { const k = +a.dataset.k, q = S.quiz.qs[S.quiz.i]; if (k === q[2]) S.quiz.ok++; renderQuiz(k); } break;
      case 'quiznext': S.quiz.i++; renderQuiz(); break;
      case 'quizagain': route(); break;
      case 'khans': S.kh.push(a.dataset.v); renderKH(); break;
      case 'khback': S.kh.pop(); renderKH(); break;
      case 'khreset': S.kh = []; renderKH(); break;
      case 'coshow': S.co.show = true; renderCo(); break;
      case 'coans': { const z = S.co; z.n++; if (a.dataset.v === '1') { z.ok++; z.streak++; z.best = Math.max(z.best, z.streak); if (z.streak && z.streak % 5 === 0 && B.celebrate) B.celebrate('ton', z.streak + ' op rij!', 'Checkout-uitdaging', false); } else z.streak = 0; newCo(); renderCo(); break; }
      case 'randgame': { e.preventDefault(); const g = GD.articles.filter(x => x.cat === 'spellen'); go(toPath('#gids-' + g[Math.floor(Math.random() * g.length)].id)); break; }
      case 'morep': { S.lim = (S.lim || 24) + 24; const y = scrollY; renderGrid(); scrollTo(0, y); break; }
      case 'clearf': FKEYS.forEach(k => S.f[k].clear()); S.f.q = ''; const sq = $('#shopq'); if (sq) sq.value = ''; S.lim = 24; $$('[data-fwrap]').forEach(w => w.innerHTML = filterHtml()); renderGrid(); break;
      case 'unf': S.f[a.dataset.k].delete(a.dataset.v); $$('[data-fwrap]').forEach(w => w.innerHTML = filterHtml()); renderGrid(); break;
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.f) { const set = S.f[t.dataset.f]; t.checked ? set.add(t.value) : set.delete(t.value); S.lim = 24; $$(`[data-f="${t.dataset.f}"]`).forEach(x => { if (x.value === t.value) x.checked = t.checked; }); renderGrid(); }
    else if (t.dataset.sort !== undefined) { S.f.sort = t.value; S.lim = 24; renderGrid(); }
    else if (t.dataset.mplayer !== undefined) { S.mPlayer = t.value; const y = scrollY; route(); scrollTo(0, y); }
    else if (t.dataset.cmp) { S[t.dataset.cmp] = t.value; const y = scrollY; route(); scrollTo(0, y); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.search !== undefined) suggest(t);
    else if (t.dataset.wq !== undefined) { S.wq = t.value; renderWKResults(); }
    else if (t.dataset.gq !== undefined) { clearTimeout(S.gT); S.gT = setTimeout(() => gidsSearch(t.value), 120); }
    else if (t.dataset.tq !== undefined) { const q = t.value.trim().toLowerCase(); $$('.g-terms > div').forEach(d => d.hidden = !!q && !d.dataset.k.includes(q)); }
    else if (t.dataset.shopq !== undefined) { S.f.q = t.value; S.lim = 24; clearTimeout(S.qT); S.qT = setTimeout(renderGrid, 150); }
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
    const send = body => fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(async r => { let j = {}; try { j = await r.json(); } catch (er) { } if (!r.ok) throw new Error(j.error || 'Versturen lukt nu niet. Probeer het later opnieuw.'); return j; });
    if (kind === 'news') {
      const inp = $('input[type=email]', form), msg = form.nextElementSibling, btn = $('button', form), mail = inp.value.trim();
      if (!validEmail(mail)) { msg.innerHTML = '<span class="msg-bad">Vul een geldig e-mailadres in.</span>'; inp.focus(); return; }
      btn.disabled = true; msg.textContent = 'Bezig met aanmelden…';
      send({ type: 'news', email: mail, website: $('[name=website]', form).value })
        .then(() => { msg.innerHTML = `<span class="msg-ok">Gelukt! ${esc(mail)} staat op de lijst voor de nieuwsbrief.</span>`; inp.value = ''; })
        .catch(err => { msg.innerHTML = `<span class="msg-bad">${esc(err.message)}</span>`; })
        .finally(() => { btn.disabled = false; });
      return;
    }
    if (kind === 'contact' && validate(form)) {
      const fd = Object.fromEntries(new FormData(form)), btn = $('button[type=submit]', form), msg = $('.form-msg', form);
      btn.disabled = true; btn.textContent = 'Bezig met versturen…';
      send({ type: 'contact', ...fd })
        .then(() => { form.outerHTML = `<div class="ok-msg">${I('check')}<div><b>Bedankt, ${esc(fd.naam)}!</b><br>Je bericht over “${esc(fd.onderwerp)}” is verstuurd. We antwoorden op ${esc(fd.email)}.</div></div>`; })
        .catch(err => { btn.disabled = false; btn.innerHTML = `Verstuur bericht ${I('arrow')}`; msg.innerHTML = `<span class="msg-bad">${esc(err.message)}</span>`; });
    }
  });
  document.addEventListener('mousemove', e => { const h = $('#hdr'); if (h.classList.contains('nomega') && !e.target.closest('.nav')) h.classList.remove('nomega'); });

  /* ---------- Beheer-aanpassingen (uit /api/content) ---------- */
  const OK_ID = /^[a-z0-9-]{1,90}$/;
  function applyContent(c) {
    if (!c || typeof c !== 'object') return false;
    const pr = c.products || {}, wk = c.wk || {};
    // producten opnieuw opbouwen vanaf de basislijst
    const list = JSON.parse(JSON.stringify(B.baseProducts));
    (pr.added || []).forEach(a => { if (a && OK_ID.test(a.id || '') && CAT[a.cat] && !list.some(x => x.id === a.id)) list.push({ id: a.id, cat: a.cat, brand: a.brand || 'Diverse merken', name: String(a.name || a.id), q: String(a.q || a.name || ''), desc: String(a.desc || ''), type: String(a.type || ''), tag: a.tag || '', added: true }); });
    list.forEach(p => { const e = (pr.edit || {})[p.id]; if (!e) return; ['name', 'desc', 'q', 'tag', 'brand', 'type'].forEach(k => { if (typeof e[k] === 'string') p[k] = e[k]; }); p.hidden = !!e.hidden; p.nophoto = !!e.nophoto; });
    B.products.length = 0; list.forEach(p => B.products.push(p));
    Object.keys(P).forEach(k => delete P[k]); B.products.forEach(p => { P[p.id] = p; });
    for (let i = B.products.length - 1; i >= 0; i--) if (B.products[i].hidden) B.products.splice(i, 1);
    B.featured = Array.isArray(pr.featured) ? pr.featured.filter(id => P[id]) : [];
    // WK: uitslagen en extra sessies
    const ses = JSON.parse(JSON.stringify(B.wkBase));
    (wk.extra || []).forEach(x => { if (x && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && /^\d{2}:\d{2}$/.test(x.time) && Array.isArray(x.m)) ses.push({ date: x.date, time: x.time, round: String(x.round || ''), m: x.m.filter(m => Array.isArray(m) && m.length >= 2).map(m => m.slice(0, 2).map(String)) }); });
    ses.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    ses.forEach(se => se.m.forEach((m, i) => { const sc = (wk.scores || {})[`${se.date}|${se.time}|${i}`]; if (Array.isArray(sc)) { m.length = 2; if (sc[0] !== '' && sc[0] != null && sc[1] !== '' && sc[1] != null) m.push(+sc[0], +sc[1]); } }));
    W.sessions.length = 0; ses.forEach(x => W.sessions.push(x));
    if (wk.updated) W.updated = wk.updated;
    if (Array.isArray(wk.notes) && wk.notes.length) W.notes = wk.notes.map(String);
    return true;
  }
  B.applyContent = applyContent;
  // Klik naar bol.com/Amazon tellen (alleen product + winkel, geen persoonsgegevens)
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-click]'); if (!a) return;
    const [id, shop] = a.dataset.click.split('|');
    try { const body = JSON.stringify({ id, shop: (shop || '').toLowerCase() }); navigator.sendBeacon ? navigator.sendBeacon('/api/click', body) : fetch('/api/click', { method: 'POST', body, keepalive: true }); } catch (err) { }
  }, true);
  function loadAdmin() {
    const go2 = () => B.admin && B.admin.mount($('#adm'), { P, CAT, route: () => route(), applyContent });
    if (B.admin) return go2();
    const sc = document.createElement('script'); sc.src = '/assets/js/admin.js?v=' + (document.querySelector('script[src*="app.js"]').src.split('v=')[1] || '1'); sc.onload = go2; document.head.appendChild(sc);
  }

  header(); footer();
  fixLinks(document.body);
  favCount();
  route();
  fetch('/api/content').then(r => r.ok ? r.json() : {}).then(c => {
    if (!c || !Object.keys(c).length || curKey === 'beheer') return;
    applyContent(c);
    const ae = document.activeElement;
    if (ae && ae.closest && ae.closest('form,input,textarea,select')) return;
    const y = scrollY; route(); scrollTo(0, y);
  }).catch(() => { });
})();
