/* ==========================================================
   Bullseye180 beheer (/beheer) — wordt alleen op die pagina geladen.
   Producten, WK-uitslagen en klikstatistieken. Opslaan gaat via /api/admin
   met het wachtwoord uit de Vercel-variabele ADMIN_PASSWORD.
   ========================================================== */
(function () {
  const B = window.B180, I = B.icon, W = B.wk;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const KEY = 'b180.adm';
  let host, ctx, pass = '', content = null, tab = 'p', dirty = false, q = '', qc = '', openId = null, stats = null, inbox = null;

  async function api(action, extra = {}) {
    const r = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': pass }, body: JSON.stringify({ action, ...extra }) });
    let j = {}; try { j = await r.json(); } catch (e) { }
    if (!r.ok) { const err = new Error(j.error || 'Fout ' + r.status); err.code = j.error; err.status = r.status; err.store = j.store; throw err; }
    return j;
  }
  const C = () => { content = content || {}; content.products = content.products || {}; content.products.edit = content.products.edit || {}; content.products.added = content.products.added || []; content.products.featured = content.products.featured || []; content.wk = content.wk || {}; content.wk.scores = content.wk.scores || {}; content.wk.extra = content.wk.extra || []; return content; };
  const mark = () => { dirty = true; const b = $('#admSave'); if (b) { b.disabled = false; b.textContent = 'Opslaan en live zetten'; } };

  /* ---------- Scherm: inloggen / instellen ---------- */
  function setupHelp(noPass, noStore) {
    return `<div class="card adm-help"><h3>${I('info')} Eenmalig instellen in Vercel</h3><ol>
      ${noStore ? `<li>Open je project <b>bullseye180</b> op vercel.com en ga naar <b>Storage</b>.</li><li>Kies <b>Create Database</b> → <b>Upstash for Redis</b> (gratis plan) en koppel hem aan <b>bullseye180</b>.</li>` : ''}
      ${noPass ? `<li>Ga naar <b>Settings → Environment Variables</b> en voeg <b>ADMIN_PASSWORD</b> toe met een sterk wachtwoord dat alleen jij kent.</li>` : ''}
      <li>Klik bij <b>Deployments</b> op de laatste versie → <b>Redeploy</b>.</li><li>Kom terug naar deze pagina en log in.</li></ol>
      <p class="mute">Deel het wachtwoord nooit in een chat. Het staat alleen in Vercel.</p></div>`;
  }
  function loginView(msg) {
    host.innerHTML = `<section class="adm-login card"><h1>Beheer</h1><p class="mute">Log in om producten, WK-uitslagen en statistieken te beheren.</p>
      <form id="admLogin" novalidate><div class="fld"><label for="admPass">Wachtwoord</label><input class="in" id="admPass" type="password" autocomplete="current-password" required></div>
      ${msg ? `<p class="adm-err">${esc(msg)}</p>` : ''}<button class="btn btn-gold btn-block" type="submit">Inloggen</button></form></section>`;
    $('#admPass').focus();
  }
  async function login(p) {
    pass = p;
    try {
      const st = await api('status');
      try { sessionStorage.setItem(KEY, p); } catch (e) { }
      if (!st.store) { host.innerHTML = `<section class="adm-login card"><h1>Bijna klaar</h1><p>Je wachtwoord werkt, maar er is nog geen opslag gekoppeld.</p></section>${setupHelp(false, true)}`; return; }
      content = (await api('get')).content || {}; C(); dirty = false; render();
    } catch (e) {
      try { sessionStorage.removeItem(KEY); } catch (er) { }
      if (e.code === 'no-password') { host.innerHTML = `<section class="adm-login card"><h1>Beheer instellen</h1><p>De beheerpagina is nog niet ingesteld.</p></section>${setupHelp(true, !e.store)}`; return; }
      loginView(e.status === 401 ? 'Dat wachtwoord klopt niet.' : e.message);
    }
  }

  /* ---------- Hoofdscherm ---------- */
  function render() {
    const tabs = [['p', 'Producten', 'cart'], ['w', 'WK-uitslagen', 'trophy'], ['m', 'Berichten', 'mail'], ['s', 'Statistieken', 'chart']];
    host.innerHTML = `<div class="adm-top"><h1>Beheer</h1><div class="adm-act"><button class="btn btn-gold" id="admSave" ${dirty ? '' : 'disabled'}>${dirty ? 'Opslaan en live zetten' : 'Alles is opgeslagen'}</button><button class="btn btn-line btn-sm" data-adm="logout">Uitloggen</button></div></div>
      <div class="subnav scrollx adm-tabs">${tabs.map(([k, l, ic]) => `<a href="#" data-keep data-adm="tab" data-t="${k}" class="${tab === k ? 'on' : ''}">${I(ic)}${l}</a>`).join('')}</div>
      <div id="admBody">${view()}</div>`;
    if (tab === 's' && !stats) loadStats();
    if (tab === 'm' && !inbox) loadInbox();
  }

  /* ---------- Producten ---------- */
  const all = () => { const c = C(); return B.baseProducts.concat(c.products.added.map(a => ({ ...a, added: true }))); };
  const eff = p => ({ ...p, ...(C().products.edit[p.id] || {}) });
  function productsView() {
    const c = C(), cats = B.categories, list = all().map(eff).filter(p => (!qc || p.cat === qc) && (!q || (p.brand + ' ' + p.name + ' ' + p.q).toLowerCase().includes(q.toLowerCase())));
    return `<div class="adm-bar"><input class="in" id="admQ" type="search" placeholder="Zoek product…" value="${esc(q)}"><select class="sel" id="admQc"><option value="">Alle categorieën</option>${cats.map(x => `<option value="${x.id}" ${qc === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select><button class="btn btn-line btn-sm" data-adm="new">${I('plus')} Nieuw product</button></div>
      <p class="mute adm-note">${all().length} producten · ${Object.values(c.products.edit).filter(e => e.hidden).length} verborgen · ${c.products.featured.length} uitgelicht op de homepage (max. 4, in volgorde)</p>
      ${openId === '__new' ? editForm(null) : ''}
      <div class="adm-list">${list.slice(0, 150).map(p => `<div class="adm-row ${p.hidden ? 'off' : ''}">
        <span class="th">${B.productArt(p)}</span>
        <span class="nm"><b>${esc(p.brand === 'Diverse merken' ? '' : p.brand + ' ')}${esc(p.name)}</b><small>${esc(ctx.CAT[p.cat] ? ctx.CAT[p.cat].name : p.cat)}${p.added ? ' · zelf toegevoegd' : ''}${p.tag ? ' · ' + esc(p.tag) : ''}</small></span>
        <button class="ib ${c.products.featured.includes(p.id) ? 'on' : ''}" data-adm="feat" data-id="${esc(p.id)}" title="Uitlichten op de homepage" aria-label="Uitlichten">${I('star')}</button>
        <button class="ib ${p.hidden ? '' : 'on'}" data-adm="vis" data-id="${esc(p.id)}" title="${p.hidden ? 'Verborgen: tik om te tonen' : 'Zichtbaar: tik om te verbergen'}">${p.hidden ? 'Verborgen' : 'Zichtbaar'}</button>
        <button class="btn btn-line btn-sm" data-adm="edit" data-id="${esc(p.id)}">Bewerken</button></div>
        ${openId === p.id ? editForm(p) : ''}`).join('')}${list.length > 150 ? `<p class="mute">Nog ${list.length - 150} producten. Zoek om ze te vinden.</p>` : ''}${!list.length ? '<p class="mute">Geen producten gevonden.</p>' : ''}</div>`;
  }
  function editForm(p) {
    const n = !p, v = p || { cat: qc || 'dartpijlen', brand: 'Diverse merken', name: '', q: '', desc: '', type: '', tag: '' };
    const f = (k, l, extra = '') => `<div class="fld"><label>${l}</label><input class="in" data-af="${k}" value="${esc(v[k] || '')}" ${extra}></div>`;
    return `<form class="adm-edit card" data-id="${n ? '' : esc(p.id)}">
      <h3>${n ? 'Nieuw product' : 'Product bewerken'}</h3>
      <div class="frow">${n ? `<div class="fld"><label>Categorie</label><select class="sel" data-af="cat">${B.categories.map(x => `<option value="${x.id}" ${v.cat === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>` : ''}${f('brand', 'Merk')}</div>
      ${f('name', 'Naam', 'required maxlength="80"')}
      ${f('q', 'Zoekterm voor bol.com', 'maxlength="120" placeholder="Bijv. Winmau Blade 6 dartbord"')}
      <p class="mute adm-note">Met deze zoekterm zoekt de site de foto, prijs en directe link op bol.com.</p>
      <div class="fld"><label>Korte omschrijving</label><textarea class="in" data-af="desc" maxlength="240">${esc(v.desc || '')}</textarea></div>
      <div class="frow">${f('type', 'Type (filter)', 'maxlength="30"')}${f('tag', 'Label (bijv. Nieuw)', 'maxlength="20"')}</div>
      ${n ? '' : `<label class="adm-chk"><input type="checkbox" data-af="nophoto" ${v.nophoto ? 'checked' : ''}> Geen bol-foto tonen (gebruik de illustratie)</label>`}
      <div class="adm-fa">${!n && p.added ? `<button type="button" class="btn btn-line btn-sm danger" data-adm="del" data-id="${esc(p.id)}">Verwijderen</button>` : ''}${!n && !p.added && C().products.edit[p.id] ? `<button type="button" class="btn btn-line btn-sm" data-adm="reset" data-id="${esc(p.id)}">Terug naar origineel</button>` : ''}<span></span><button type="button" class="btn btn-line btn-sm" data-adm="close">Annuleren</button><button class="btn btn-gold btn-sm" type="submit">Klaar</button></div></form>`;
  }

  /* ---------- WK ---------- */
  function wkView() {
    const c = C(), base = B.wkBase.map(s => ({ ...s, src: 'b' })), ex = c.wk.extra.map((s, k) => ({ ...s, src: 'e', k }));
    const ses = base.concat(ex).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    return `<p class="mute adm-note">Vul de sets in en druk op <b>Opslaan en live zetten</b>. Laat beide vakjes leeg als een partij nog niet gespeeld is.</p>
      <div class="frow adm-wkt"><div class="fld"><label>Bijgewerkt op</label><input class="in" type="datetime-local" id="admUpd" value="${esc(c.wk.updated || W.updated)}"></div></div>
      ${ses.map(s => `<article class="card adm-sess"><div class="adm-sh"><b>${esc(s.date)} · ${esc(s.time)}</b><span class="mute">${esc(s.round)}${s.src === 'e' ? ' · zelf toegevoegd' : ''}</span>${s.src === 'e' ? `<button class="btn btn-line btn-sm danger" data-adm="delsess" data-k="${s.k}">Verwijderen</button>` : ''}</div>
        ${s.m.map((m, i) => { const key = `${s.date}|${s.time}|${i}`, sc = c.wk.scores[key] || (m.length > 2 ? [m[2], m[3]] : ['', '']); return `<div class="adm-m"><span class="r">${esc(m[0])}</span><input class="in sc" inputmode="numeric" maxlength="1" data-sc="${esc(key)}" data-i="0" value="${esc(sc[0])}" aria-label="Sets ${esc(m[0])}"><i>–</i><input class="in sc" inputmode="numeric" maxlength="1" data-sc="${esc(key)}" data-i="1" value="${esc(sc[1])}" aria-label="Sets ${esc(m[1])}"><span>${esc(m[1])}</span></div>`; }).join('')}</article>`).join('')}
      <form class="card adm-edit" id="admNewSess"><h3>Nieuwe sessie toevoegen</h3><div class="frow"><div class="fld"><label>Datum</label><input class="in" type="date" name="date" required></div><div class="fld"><label>Tijd</label><input class="in" type="time" name="time" value="20:00" required></div></div>
        <div class="fld"><label>Ronde</label><input class="in" name="round" placeholder="Bijv. Ronde 2" required></div>
        <div class="fld"><label>Wedstrijden (één per regel: Speler A - Speler B)</label><textarea class="in" name="m" rows="4" placeholder="(1) Luke Littler - Gian van Veen" required></textarea></div>
        <button class="btn btn-gold btn-sm" type="submit">${I('plus')} Sessie toevoegen</button></form>`;
  }

  /* ---------- Berichten en nieuwsbrief ---------- */
  async function loadInbox() {
    try { inbox = await api('inbox'); } catch (e) { inbox = { error: e.message }; }
    if (tab === 'm') $('#admBody').innerHTML = inboxView();
  }
  function inboxView() {
    if (!inbox) return '<p class="mute">Berichten laden…</p>';
    if (inbox.error) return `<p class="adm-err">${esc(inbox.error)}</p>`;
    const d = s => new Date(s).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    return `<div class="card"><h3>Contactberichten (${inbox.msgs.length})</h3>${inbox.msgs.length ? inbox.msgs.map(m => `<article class="adm-msg"><div class="adm-mh"><b>${esc(m.naam)}</b><span class="mute">${esc(m.onderwerp)} · ${d(m.at)}</span></div>
        <p>${esc(m.bericht).replace(/\n/g, '<br>')}</p><div class="adm-fa"><a class="btn btn-gold btn-sm" href="mailto:${esc(m.email)}?subject=${encodeURIComponent('Re: ' + m.onderwerp)}">Beantwoorden (${esc(m.email)})</a><span></span><button class="btn btn-line btn-sm danger" data-adm="delmsg" data-id="${esc(m.id)}">Verwijderen</button></div></article>`).join('') : '<p class="mute">Nog geen berichten.</p>'}</div>
      <div class="card"><h3>Nieuwsbrief (${inbox.news.length} aanmeldingen)</h3>${inbox.news.length ? `<div class="adm-news">${inbox.news.map(e => `<div><span>${esc(e)}</span><button class="btn btn-line btn-sm danger" data-adm="delnews" data-email="${esc(e)}">Verwijderen</button></div>`).join('')}</div><button class="btn btn-line btn-sm" data-adm="copynews" style="margin-top:10px">Alle adressen kopiëren</button>` : '<p class="mute">Nog geen aanmeldingen.</p>'}</div>
      <button class="btn btn-line btn-sm" data-adm="reinbox">Vernieuwen</button>`;
  }

  /* ---------- Statistieken ---------- */
  async function loadStats() {
    try { stats = await api('stats'); } catch (e) { stats = { error: e.message }; }
    if (tab === 's') $('#admBody').innerHTML = statsView();
  }
  function statsView() {
    if (!stats) return '<p class="mute">Statistieken laden…</p>';
    if (stats.error) return `<p class="adm-err">${esc(stats.error)}</p>`;
    const per = {}, shops = {};
    Object.entries(stats.clicks).forEach(([k, n]) => { const [id, sh] = k.split('|'); per[id] = per[id] || { t: 0 }; per[id][sh] = (per[id][sh] || 0) + n; per[id].t += n; shops[sh] = (shops[sh] || 0) + n; });
    const total = Object.values(shops).reduce((a, b) => a + b, 0);
    const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); let n = 0; Object.entries(stats.days).forEach(([k, v]) => { if (k.startsWith(d)) n += v; }); days.push([d, n]); }
    const max = Math.max(1, ...days.map(d => d[1])), top = Object.entries(per).sort((a, b) => b[1].t - a[1].t).slice(0, 25), byId = Object.fromEntries(all().map(p => [p.id, p]));
    return `<div class="adm-kpi"><div><b>${total}</b><span>Kliks totaal</span></div>${Object.entries(shops).sort((a, b) => b[1] - a[1]).map(([s, n]) => `<div><b>${n}</b><span>naar ${esc(s)}</span></div>`).join('')}<div><b>${days.slice(-7).reduce((a, d) => a + d[1], 0)}</b><span>Afgelopen 7 dagen</span></div></div>
      <div class="card"><h3>Kliks per dag</h3><div class="adm-days">${days.map(([d, n]) => `<div title="${d}: ${n}"><i style="height:${Math.round(n / max * 100)}%"></i><span>${+d.slice(8)}</span></div>`).join('')}</div></div>
      <div class="card"><h3>Meest geklikte producten</h3>${top.length ? `<div class="adm-top25">${top.map(([id, v], i) => { const p = byId[id]; return `<div><span class="rk">${i + 1}</span><span class="nm">${esc(p ? (p.brand === 'Diverse merken' ? '' : p.brand + ' ') + p.name : id)}</span><span class="mute">bol ${v.bol || 0} · Amazon ${v.amazon || 0}</span><b>${v.t}</b></div>`; }).join('')}</div>` : '<p class="mute">Nog geen kliks. Zodra bezoekers doorklikken naar bol.com of Amazon, zie je het hier.</p>'}</div>
      <button class="btn btn-line btn-sm" data-adm="refresh">Vernieuwen</button>`;
  }

  /* ---------- Events ---------- */
  function onClick(e) {
    const a = e.target.closest('[data-adm]'); if (!a || !host.contains(a)) return;
    e.preventDefault();
    const c = C(), id = a.dataset.id, k = a.dataset.adm, ed = id && k === 'vis' ? (c.products.edit[id] = c.products.edit[id] || {}) : null;
    if (k === 'tab') { tab = a.dataset.t; openId = null; render(); return; }
    if (k === 'logout') { try { sessionStorage.removeItem(KEY); } catch (er) { } pass = ''; content = null; loginView(); return; }
    if (k === 'reinbox') { inbox = null; refresh(); loadInbox(); return; }
    if (k === 'delmsg') { if (!confirm('Dit bericht verwijderen?')) return; api('delmsg', { id }).then(() => { inbox.msgs = inbox.msgs.filter(m => m.id !== id); refresh(); B.toast('Bericht verwijderd'); }).catch(er => B.toast(er.message)); return; }
    if (k === 'delnews') { const em = a.dataset.email; if (!confirm(em + ' van de nieuwsbrief halen?')) return; api('delnews', { email: em }).then(() => { inbox.news = inbox.news.filter(x => x !== em); refresh(); B.toast('Adres verwijderd'); }).catch(er => B.toast(er.message)); return; }
    if (k === 'copynews') { navigator.clipboard.writeText(inbox.news.join(', ')).then(() => B.toast('Adressen gekopieerd'), () => B.toast('Kopiëren lukt niet in deze browser')); return; }
    if (k === 'refresh') { stats = null; $('#admBody').innerHTML = statsView(); loadStats(); return; }
    if (k === 'vis') { ed.hidden = !ed.hidden; if (!ed.hidden) delete ed.hidden; cleanup(id); mark(); refresh(); return; }
    if (k === 'feat') { const f = c.products.featured, i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else { if (f.length >= 4) f.shift(); f.push(id); } mark(); refresh(); return; }
    if (k === 'edit') { openId = openId === id ? null : id; refresh(); return; }
    if (k === 'new') { openId = '__new'; refresh(); return; }
    if (k === 'close') { openId = null; refresh(); return; }
    if (k === 'reset') { delete c.products.edit[id]; openId = null; mark(); refresh(); return; }
    if (k === 'del') { c.products.added = c.products.added.filter(x => x.id !== id); delete c.products.edit[id]; c.products.featured = c.products.featured.filter(x => x !== id); openId = null; mark(); refresh(); return; }
    if (k === 'delsess') { c.wk.extra.splice(+a.dataset.k, 1); mark(); refresh(); return; }
  }
  const cleanup = id => { const e = C().products.edit[id]; if (e && !Object.keys(e).length) delete C().products.edit[id]; };
  const view = () => tab === 'p' ? productsView() : tab === 'w' ? wkView() : tab === 'm' ? inboxView() : statsView();
  function refresh() { const y = scrollY; $('#admBody').innerHTML = view(); scrollTo(0, y); }
  function onSubmit(e) {
    const f = e.target; if (!host.contains(f)) return;
    e.preventDefault();
    if (f.id === 'admLogin') { const v = $('#admPass').value; if (v) login(v); return; }
    const c = C();
    if (f.id === 'admNewSess') {
      const fd = Object.fromEntries(new FormData(f));
      const m = String(fd.m).split('\n').map(l => l.split(/\s+[-–]\s+/).map(x => x.trim())).filter(x => x.length === 2 && x[0] && x[1]);
      if (!m.length) { B.toast('Zet per regel: Speler A - Speler B'); return; }
      c.wk.extra.push({ date: fd.date, time: fd.time, round: fd.round, m }); mark(); refresh(); B.toast('Sessie toegevoegd. Vergeet niet op te slaan.'); return;
    }
    if (f.classList.contains('adm-edit')) {
      const v = {}; $$('[data-af]', f).forEach(x => v[x.dataset.af] = x.type === 'checkbox' ? x.checked : x.value.trim());
      if (!v.name) { B.toast('Vul een naam in'); return; }
      const id = f.dataset.id;
      if (!id) {
        let nid = slug((v.brand && v.brand !== 'Diverse merken' ? v.brand + '-' : '') + v.name).slice(0, 80) || 'product';
        while (all().some(p => p.id === nid)) nid += '-2';
        c.products.added.push({ id: nid, cat: v.cat, brand: v.brand || 'Diverse merken', name: v.name, q: v.q || v.name, desc: v.desc, type: v.type, tag: v.tag });
        B.toast('Product toegevoegd. Vergeet niet op te slaan.');
      } else {
        const ad = c.products.added.find(x => x.id === id);
        if (ad) { Object.assign(ad, { brand: v.brand, name: v.name, q: v.q, desc: v.desc, type: v.type, tag: v.tag }); const ed = c.products.edit[id] = c.products.edit[id] || {}; if (v.nophoto) ed.nophoto = true; else delete ed.nophoto; cleanup(id); }
        else { const base = B.baseProducts.find(x => x.id === id), ed = c.products.edit[id] = c.products.edit[id] || {};
          ['brand', 'name', 'q', 'desc', 'type', 'tag'].forEach(k => { if ((base[k] || '') !== v[k]) ed[k] = v[k]; else delete ed[k]; }); if (v.nophoto) ed.nophoto = true; else delete ed.nophoto; cleanup(id); }
      }
      openId = null; mark(); refresh();
    }
  }
  function onInput(e) {
    const t = e.target; if (!host.contains(t)) return;
    if (t.id === 'admQ') { q = t.value; const pos = t.selectionStart; refresh(); const n = $('#admQ'); n.focus(); n.setSelectionRange(pos, pos); }
    if (t.id === 'admQc') { qc = t.value; refresh(); }
    if (t.id === 'admUpd') { C().wk.updated = t.value; mark(); }
    if (t.dataset.sc) {
      t.value = t.value.replace(/\D/g, '');
      const c = C(), key = t.dataset.sc, row = $$(`[data-sc="${CSS.escape(key)}"]`, host).map(x => x.value);
      c.wk.scores[key] = [row[0] === '' ? '' : +row[0], row[1] === '' ? '' : +row[1]]; mark();
    }
  }
  async function save() {
    const b = $('#admSave'); b.disabled = true; b.textContent = 'Bezig met opslaan…';
    try {
      const c = C(); Object.keys(c.wk.scores).forEach(k => { const s = c.wk.scores[k]; if (s[0] === '' && s[1] === '') c.wk.scores[k] = ['', '']; });
      await api('save', { content: c }); dirty = false; b.textContent = 'Opgeslagen'; ctx.applyContent(c);
      B.toast('Opgeslagen. Binnen een halve minuut zien bezoekers het.');
    } catch (e) { b.disabled = false; b.textContent = 'Opslaan en live zetten'; B.toast('Opslaan mislukt: ' + e.message); }
  }

  document.addEventListener('b180:route', e => { if (e.detail !== 'beheer') window.onbeforeunload = null; });
  B.admin = {
    mount(el, c) {
      host = el; ctx = c;
      if (!host.dataset.bound) {
        host.dataset.bound = '1';
        host.addEventListener('click', e => { if (e.target.closest('#admSave')) { save(); return; } onClick(e); });
        host.addEventListener('submit', onSubmit);
        host.addEventListener('input', onInput);
        host.addEventListener('change', e => { if (e.target.id === 'admQc') onInput(e); });
      }
      window.onbeforeunload = () => dirty ? true : undefined;
      let saved = ''; try { saved = sessionStorage.getItem(KEY) || ''; } catch (e) { }
      if (content && pass) render(); else if (saved) { host.innerHTML = '<p class="mute" style="padding:60px 0">Inloggen…</p>'; login(saved); } else loginView();
    }
  };
})();
