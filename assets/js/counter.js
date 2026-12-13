/* ==========================================================
   Bullseye180 Dartcounter — X01 scorer voor thuis, club en stream
   301 / 501 / 701 · legs & sets · double out · checkout-tips
   gemiddelden · 180's · undo · caller-stem · streammodus
   ========================================================== */
(function () {
  const B = window.B180, I = B.icon;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'b180.counter', HKEY = 'b180.history';
  B.counterHistory = () => { try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { return []; } };
  B.saveCounterHistory = h => { try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch (e) { } };
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } }
  };
  const IMPOSSIBLE = new Set([179, 178, 176, 175, 173, 172, 169, 166, 163]);

  /* ---------- Checkout-tabel (double out) ---------- */
  const SETUP = [];
  ['T20', 'T19', 'S20', 'T18', 'S19', 'T17', 'S18', 'T16', 'S17', 'T15', 'S16', '25', 'S15', 'T14', 'S14', 'T13', 'S13', 'T12', 'S12', 'T11', 'S11', 'T10', 'S10',
    'S9', 'S8', 'S7', 'S6', 'S5', 'S4', 'S3', 'S2', 'S1', 'T9', 'T8', 'T7', 'T6', 'T5', 'T4', 'T3', 'T2', 'T1', 'Bull'].forEach((d, i) => SETUP.push([d, i]));
  const FIN = ['D20', 'D16', 'D18', 'D10', 'D8', 'D12', 'D14', 'D6', 'D4', 'Bull', 'D19', 'D17', 'D15', 'D13', 'D11', 'D9', 'D7', 'D5', 'D3', 'D2', 'D1'].map((d, i) => [d, i]);
  const val = d => d === 'Bull' ? 50 : d === '25' ? 25 : (+d.slice(1)) * ({ S: 1, D: 2, T: 3 }[d[0]]);
  const CO = {};
  const consider = (route, cost) => {
    const t = route.reduce((s, d) => s + val(d), 0); if (t > 170) return;
    const cur = CO[t];
    if (!cur || route.length < cur.r.length || (route.length === cur.r.length && cost < cur.c)) CO[t] = { r: route, c: cost };
  };
  FIN.forEach(([f, fr]) => {
    consider([f], fr * 2);
    SETUP.forEach(([a, ar]) => {
      consider([a, f], ar + fr * 2);
      SETUP.forEach(([b, br]) => consider([a, b, f], ar + br + fr * 2));
    });
  });
  B.checkout = n => CO[n] ? CO[n].r : null;
  const minDarts = n => CO[n] ? CO[n].r.length : 4;

  /* ---------- Spelstatus ---------- */
  let G = store.get();
  let input = '';
  let pendingFinish = null;
  let darts = []; // pijlen van de huidige beurt bij invoer via het dartbord
  let inputMode = (() => { try { return localStorage.getItem('b180.ctrInput') || 'keys'; } catch (e) { return 'keys'; } })();
  const snd = () => G && G.cfg.sound !== false;
  const hist = [];

  function newGame(cfg) {
    darts = [];
    if (cfg.mode && cfg.mode !== 'x01') { G = B.games.init(cfg); hist.length = 0; save(); return; }
    G = {
      cfg, started: Date.now(), over: false, legStarter: 0, setStarter: 0, turn: 0,
      p: cfg.names.map(n => ({ name: n, rem: cfg.start, legs: 0, sets: 0, pts: 0, darts: 0, n180: 0, n140: 0, n100: 0, hiCo: 0, last: [], legPts: 0, legDarts: 0, f9pts: 0, f9darts: 0, bestLeg: 0, legsWon: 0, coSum: 0 })),
      log: []
    };
    hist.length = 0; save();
  }
  const save = () => store.set(G);
  const snap = () => hist.push(JSON.stringify(G));
  const avg = (pts, darts) => darts ? (pts / darts * 3).toFixed(2).replace('.', ',') : '–';

  /* ---------- Caller ---------- */
  function call(text) {
    if (!G || !G.cfg.caller || !('speechSynthesis' in window)) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = G.cfg.callerLang || 'en-GB'; u.rate = .95; speechSynthesis.speak(u); } catch (e) { }
  }
  const callScore = n => call(n === 180 ? (G.cfg.callerLang === 'nl-NL' ? 'Honderdtachtig!' : 'One hundred and eighty!') : n === 0 ? (G.cfg.callerLang === 'nl-NL' ? 'Geen score' : 'No score') : String(n));

  /* ---------- Beurt verwerken ---------- */
  function submit(score, dartsUsed) {
    if (!G || G.over) return;
    const pl = G.p[G.turn], d = G.cfg.doubleOut;
    if (score > 180 || score < 0 || IMPOSSIBLE.has(score)) { flash('Die score kan niet met drie pijlen'); return; }
    const left = pl.rem - score;
    if (left === 0 && dartsUsed == null) {
      const md = d ? minDarts(pl.rem) : 1;
      if (d && md > 3) { bust(pl, score); return; }
      pendingFinish = { score, md }; render(); return;
    }
    snap();
    if (left < 0 || (d && left === 1)) { bust(pl, score, true); return; }
    const darts = left === 0 ? dartsUsed : 3;
    if (pl.legDarts < 9) { pl.f9pts = (pl.f9pts || 0) + score; pl.f9darts = (pl.f9darts || 0) + darts; }
    pl.rem = left; pl.pts += score; pl.darts += darts; pl.legPts += score; pl.legDarts += darts;
    if (score === 180) pl.n180++; else if (score >= 140) pl.n140++; else if (score >= 100) pl.n100++;
    if (left !== 0) { if (score === 180) B.celebrate('180', '180!', pl.name, snd()); else if (score >= 100) B.celebrate('ton', String(score), pl.name + ' gooit ' + score, snd()); }
    pl.last = [score].concat(pl.last).slice(0, 6);
    G.log.push({ p: G.turn, s: score });
    if (left === 0) { pl.hiCo = Math.max(pl.hiCo, score); pl.legsWon = (pl.legsWon || 0) + 1; pl.coSum = (pl.coSum || 0) + score; pl.bestLeg = pl.bestLeg ? Math.min(pl.bestLeg, pl.legDarts) : pl.legDarts; call(G.cfg.callerLang === 'nl-NL' ? 'Game shot, en de leg!' : 'Game shot, and the leg!'); const lp = pl.name; legWon(G.turn); if (!G.over) B.celebrate('finish', 'Game shot!', `${lp} gooit ${score} uit${dartsUsed ? ` in ${dartsUsed} ${dartsUsed === 1 ? 'pijl' : 'pijlen'}` : ''}`, snd()); }
    else { callScore(score); next(); }
    save(); render();
  }
  function bust(pl, score, snapped) {
    if (!snapped) snap();
    if (pl.legDarts < 9) pl.f9darts = (pl.f9darts || 0) + 3;
    pl.darts += 3; pl.legDarts += 3; pl.last = ['BUST'].concat(pl.last).slice(0, 6);
    G.log.push({ p: G.turn, s: 0, bust: true });
    call(G.cfg.callerLang === 'nl-NL' ? 'Bust' : 'Bust'); flash('Bust! Geen score.'); snd() && B.sound('bust');
    next(); save(); render();
  }
  const next = () => { G.turn = (G.turn + 1) % G.p.length; };
  function legWon(i) {
    const c = G.cfg, pl = G.p[i];
    pl.legs++;
    let msg = `${pl.name} wint de leg`;
    if (c.sets > 0 && pl.legs >= c.legs) {
      pl.sets++; G.p.forEach(p => p.legs = 0); msg = `${pl.name} wint de set`;
      if (pl.sets >= c.sets) return matchWon(i);
      G.setStarter = (G.setStarter + 1) % G.p.length; G.legStarter = G.setStarter;
    } else if (c.sets === 0 && pl.legs >= c.legs) return matchWon(i);
    else G.legStarter = (G.legStarter + 1) % G.p.length;
    G.p.forEach(p => { p.rem = c.start; p.legPts = 0; p.legDarts = 0; });
    G.turn = G.legStarter; flash(msg + '!', true);
  }
  function matchWon(i) {
    G.over = true; G.winner = i; save();
    // Wedstrijd bewaren in de geschiedenis (alleen op dit apparaat)
    try {
      const h = B.counterHistory(); G.histId = Date.now();
      h.unshift({ id: G.histId, date: new Date().toISOString(), start: G.cfg.start, sets: G.cfg.sets, legs: G.cfg.legs,
        players: G.p.map((p, k) => ({ name: p.name, won: k === i, avg: p.darts ? p.pts / p.darts * 3 : 0, f9: p.f9darts ? p.f9pts / p.f9darts * 3 : 0, darts: p.darts, pts: p.pts,
          n180: p.n180, n140: p.n140, n100: p.n100, hiCo: p.hiCo, bestLeg: p.bestLeg || 0, legsWon: p.legsWon || 0, sets: p.sets })) });
      localStorage.setItem(HKEY, JSON.stringify(h.slice(0, 200)));
    } catch (e) { }
    render();
    B.celebrate('win', `${G.p[i].name} wint!`, 'Gefeliciteerd met de wedstrijd', snd());
    B.toast && B.toast(`${G.p[i].name} wint! De uitslag staat bij Favorieten.`);
  }
  function undo() {
    if (!hist.length) { flash('Niets om terug te zetten'); return; }
    if (G.over && G.histId) B.saveCounterHistory(B.counterHistory().filter(x => x.id !== G.histId));
    G = JSON.parse(hist.pop()); pendingFinish = null; darts = []; save(); render();
  }

  let flashT;
  function flash(msg, good) {
    const f = $('#ctr-flash'); if (!f) return;
    f.textContent = msg; f.className = 'ctr-flash show' + (good ? ' good' : ''); clearTimeout(flashT); flashT = setTimeout(() => f.className = 'ctr-flash', 1800);
  }

  /* ---------- Weergave ---------- */
  const QUICK = [26, 41, 45, 60, 81, 85, 100, 140, 180];
  let moreOpen = false;
  function setupHtml() {
    const c = draft();
    const mode = c.mode || 'x01';
    const opt = (name, vals, cur, lab) => `<div class="seg">${vals.map(v => `<button type="button" data-a="cfg" data-k="${name}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${lab ? lab(v) : v}</button>`).join('')}</div>`;
    return `<form class="ctr-setup card" data-form="ctr" novalidate>
      <div class="fld"><span class="lbl">Spelers</span><div id="ctr-names" class="ctr-names">${c.names.map((n, i) => `<div class="cn"><input class="in" name="n${i}" value="${esc(n)}" maxlength="20" aria-label="Naam speler ${i + 1}">${i > 0 ? `<button type="button" class="ibtn" data-a="rmPlayer" data-i="${i}" aria-label="Verwijder speler">${I('x')}</button>` : ''}</div>`).join('')}</div>
        ${c.names.length < 4 ? `<button type="button" class="btn btn-line btn-sm" data-a="addPlayer">${I('plus')} Speler toevoegen</button>` : ''}</div>
      <div class="fld"><span class="lbl">Spel</span>${opt('mode', ['x01', 'atc', 'cricket', 'killer'], mode, v => v === 'x01' ? '501' : B.gameModes[v].name)}</div>
      ${mode !== 'x01' ? `<div class="ctr-opts"><p class="rule">${I('info')} ${B.gameModes[mode].rule}</p>
        ${mode === 'killer' ? `<div class="fld"><span class="lbl">Levens</span>${opt('lives', [3, 5], c.lives || 3)}</div>` : ''}
        <div class="fld"><span class="lbl">Geluid</span>${opt('sound', [true, false], c.sound !== false, v => v ? 'Aan' : 'Uit')}</div></div>` : `
      <div class="ctr-opts">
        <div class="fld"><span class="lbl">Startscore</span>${opt('start', [301, 501, 701], c.start)}</div>
        <div class="fld"><span class="lbl">Legs om te winnen${c.sets ? ' (per set)' : ''}</span>${opt('legs', [1, 2, 3, 4, 5, 6, 7], c.legs)}</div>
        <details class="more"${moreOpen || c.sets || !c.doubleOut || c.caller ? ' open' : ''}><summary>${I('plus')} Meer opties <small>sets, uitgooien, stem, geluid</small></summary>
        <div class="fld"><span class="lbl">Sets om te winnen</span>${opt('sets', [0, 1, 2, 3, 4, 7], c.sets, v => v ? v : 'Geen')}</div>
        <div class="fld"><span class="lbl">Uitgooien</span>${opt('doubleOut', [true, false], c.doubleOut, v => v ? 'Op een dubbel' : 'Op elk vak')}</div>
        <div class="fld"><span class="lbl">Caller-stem</span>${opt('caller', [false, 'en-GB', 'nl-NL'], c.caller ? c.callerLang : false, v => v === false ? 'Uit' : v === 'en-GB' ? 'Engels' : 'Nederlands')}</div>
        <div class="fld"><span class="lbl">Geluid en feest</span>${opt('sound', [true, false], c.sound !== false, v => v ? 'Aan' : 'Uit')}</div>
        </details>
      </div>`}
      <button class="btn btn-gold btn-lg btn-block" type="submit">${I('target')} Start wedstrijd</button>
      <p class="note">De stand wordt in deze browser bewaard, dus je raakt niets kwijt als je de pagina ververst.</p>
    </form>`;
  }
  let cfgDraft = null;
  const draft = () => cfgDraft || (cfgDraft = JSON.parse(JSON.stringify((store.get() || {}).cfg || { names: ['Speler 1', 'Speler 2'], start: 501, legs: 3, sets: 0, doubleOut: true, caller: false, callerLang: 'en-GB' })));

  const topBar = label => `<div class="ctr-top"><span class="pill">${label}</span>
        <div class="ctr-tools"><button class="btn btn-line btn-sm" data-a="newgame">Nieuw spel</button><details class="ctr-more"><summary class="btn btn-line btn-sm">${I('grid')} Voor livestream</summary><div><button class="btn btn-line btn-sm" data-a="stream">Groot scherm (stream)</button><button class="btn btn-line btn-sm" data-a="green">Groene achtergrond</button><button class="btn btn-line btn-sm" data-a="fs">Volledig scherm</button></div></details><button class="btn btn-line btn-sm only-stream" data-a="nopad">Invoer tonen/verbergen</button></div></div>`;
  function boardHtml() {
    const c = G.cfg;
    if (c.mode && c.mode !== 'x01') return B.games.html(G, topBar);
    const players = G.p.map((p, i) => {
      const co = c.doubleOut && p.rem <= 170 ? B.checkout(p.rem) : null;
      return `<div class="cp ${i === G.turn && !G.over ? 'on' : ''}">
        <div class="cp-h"><span class="cp-n">${i === G.legStarter ? '<i class="throw" title="Gooit als eerste"></i>' : ''}${esc(p.name)}</span><span class="cp-ls">${c.sets ? `<b>${p.sets}</b><small>sets</small>` : ''}<b>${p.legs}</b><small>legs</small></span></div>
        <div class="cp-rem">${p.rem}</div>
        <div class="cp-co">${co ? co.join(' · ') : c.doubleOut && p.rem <= 170 && p.rem > 1 ? '<span class="mute">Geen finish</span>' : '&nbsp;'}</div>
        <div class="cp-st"><span>Gem. <b>${avg(p.pts, p.darts)}</b></span><span>Leg <b>${avg(p.legPts, p.legDarts)}</b></span><span>Pijlen <b>${p.legDarts}</b></span></div>
        <div class="cp-last">${p.last.map(s => `<i class="${s === 'BUST' ? 'b' : s === 180 ? 'x' : s >= 100 ? 't' : ''}">${s}</i>`).join('')}</div>
      </div>`;
    }).join('');
    const cur = G.p[G.turn];
    const pad = pendingFinish
      ? `<div class="ctr-fin"><p>Uitgegooid met <b>${pendingFinish.score}</b>! Met hoeveel pijlen?</p><div>${[1, 2, 3].map(n => `<button class="btn ${n >= pendingFinish.md ? 'btn-gold' : 'btn-line'}" data-a="fin" data-n="${n}" ${n < pendingFinish.md ? 'disabled' : ''}>${n}</button>`).join('')}</div><button class="btn btn-line btn-sm" data-a="finCancel">Annuleren</button></div>`
      : `<div class="imode seg"><button data-a="imode" data-v="keys" class="${inputMode === 'keys' ? 'on' : ''}">Totaal intikken</button><button data-a="imode" data-v="board" class="${inputMode === 'board' ? 'on' : ''}">Per pijl op het bord</button></div>`
      + (inputMode === 'board' ? `<div class="ctr-in"><span class="ctr-who">${esc(cur.name)} gooit</span><span class="dchips">${[0, 1, 2].map(i => `<i class="${darts[i] ? 'on' : ''}">${darts[i] ? B.seg.label(darts[i]) : i + 1}</i>`).join('')}</span><span class="ctr-val">${darts.reduce((t, d) => t + B.seg.val(d), 0)}</span></div>
        ${B.tapBoard()}
        <div class="tap-row"><button class="btn btn-line btn-sm" data-a="seg" data-seg="M">Mis</button><button class="btn btn-line btn-sm" data-a="bback">Pijl terug</button><button class="btn btn-line btn-sm" data-a="undo">${I('ret')} Beurt terug</button></div>`
      : `<div class="ctr-in"><span class="ctr-who">${esc(cur.name)} gooit</span><span class="ctr-val">${input || '<span class="mute">0</span>'}</span></div>
        <div class="ctr-quick">${QUICK.map(q => `<button data-a="quick" data-v="${q}">${q}</button>`).join('')}<button data-a="quick" data-v="0" class="bz">Bust / 0</button></div>
        <div class="ctr-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-a="key" data-v="${n}">${n}</button>`).join('')}<button data-a="undo" class="u" aria-label="Laatste beurt terugzetten">${I('ret')}</button><button data-a="key" data-v="0">0</button><button data-a="del" class="u" aria-label="Wissen">⌫</button></div>
        <button class="btn btn-gold btn-lg btn-block ctr-ok" data-a="ok">Invoeren ${I('check')}</button>`);
    return `<div class="ctr-game">
      ${topBar(`${c.start} · ${c.sets ? `eerst ${c.sets} ${c.sets === 1 ? 'set' : 'sets'} wint (${c.legs} legs per set)` : `eerst ${c.legs} ${c.legs === 1 ? 'leg' : 'legs'} wint`} · ${c.doubleOut ? 'uitgooien op een dubbel' : 'uitgooien op elk vak'}`)}
      <div class="ctr-players n${G.p.length}">${players}</div>
      <div id="ctr-flash" class="ctr-flash" aria-live="assertive"></div>
      ${G.over ? overHtml() : `<div class="ctr-input">${pad}</div>`}
    </div>`;
  }
  function overHtml() {
    const w = G.p[G.winner];
    return `<div class="ctr-over card"><div class="over-trophy">${I('trophy')}</div><span class="pill gold">Wedstrijd voorbij · ${G.p.map(p => G.cfg.sets ? p.sets : p.legs).join(' – ')}</span><h2>${esc(w.name)} wint!</h2>
      <div class="ctr-stats">${G.p.map((p, i) => `<div class="${i === G.winner ? 'win' : ''}"><b>${esc(p.name)}</b>${[['Gemiddelde', avg(p.pts, p.darts)], ['Eerste 9 pijlen', avg(p.f9pts || 0, p.f9darts || 0)], ['Beste leg', p.bestLeg ? p.bestLeg + ' pijlen' : '–'], ['180\'s', p.n180], ['140+', p.n140], ['100+', p.n100], ['Hoogste finish', p.hiCo || '–'], [G.cfg.sets ? 'Sets' : 'Legs', G.cfg.sets ? p.sets : p.legs]].map(([k, v]) => `<span>${k}<i>${v}</i></span>`).join('')}</div>`).join('')}</div>
      <div class="hero-cta" style="margin-top:18px"><button class="btn btn-gold" data-a="rematch">${I('ret')} Nog een keer</button><button class="btn btn-line" data-a="share">Deel uitslag</button><a class="btn btn-line" href="/mijn">Je statistieken</a><button class="btn btn-line" data-a="newgame">Nieuw spel</button><button class="btn btn-line" data-a="undo">Laatste beurt terug</button></div></div>`;
  }
  function render() {
    const host = $('#ctr'); if (!host) return;
    const playing = !!(G && !G.setup);
    if (playing && !document.body.classList.contains('ctr-on')) window.scrollTo(0, 0);
    document.body.classList.toggle('ctr-on', playing);
    host.innerHTML = playing ? boardHtml() : setupHtml();
  }

  /* ---------- Pagina ---------- */
  B.pageCounter = function () {
    setTimeout(render);
    return `<section class="phead"><svg class="wm" viewBox="-210 -210 420 420" aria-hidden="true">${B.boardG({ nums: false })}</svg><div class="wrap">
      <nav class="crumb"><a href="#home">Home</a>${I('chevR')}<span>Dartcounter</span></nav>
      <h1>Dart<span class="gt">counter</span></h1><p>Houd de stand bij voor 301, 501 of 701, met checkout-tips, gemiddelden en een streammodus voor je livestream.</p></div></section>
      <div class="wrap ctr-wrap"><div id="ctr"></div>
      <details class="ctr-help"><summary>${I('info')} Zo werkt het</summary><ul>
        <li>Typ de score van de beurt (alle drie pijlen samen) en druk op <b>Invoeren</b>. Snelknoppen geven veelgebruikte scores.</li>
        <li>Gooi je precies uit, dan vraagt de counter met hoeveel pijlen. Zo kloppen de gemiddelden.</li>
        <li>Te veel gegooid, of bij double out op 1 geëindigd? Dan is het automatisch een bust.</li>
        <li><b>Gemiddelde</b> is je gemiddelde score per beurt van 3 pijlen. Een <b>leg</b> is één potje van 501 naar 0.</li>
        <li>Onder <b>Voor livestream</b> zet je de stand groot in beeld. Met <b>Groene achtergrond</b> kun je de achtergrond wegfilteren in OBS of Streamlabs.</li>
        <li>In de streammodus kun je de invoer verbergen en met het toetsenbord blijven scoren, zodat alleen de stand in beeld is.</li>
        <li>Op een toetsenbord: cijfers, Enter om in te voeren, Backspace om te wissen en U om terug te zetten.</li></ul></details></div>`;
  };

  /* ---------- Invoer per pijl (dartbord) ---------- */
  function boardDart(seg) {
    if (!G || G.over || pendingFinish) return;
    const pl = G.p[G.turn], dOut = G.cfg.doubleOut;
    darts.push(seg);
    const total = darts.reduce((t, x) => t + B.seg.val(x), 0), left = pl.rem - total;
    if (left < 0 || (dOut && left === 1) || (left === 0 && dOut && !B.seg.isDouble(seg))) { darts = []; bust(pl, total); return; }
    if (left === 0) { const n = darts.length; darts = []; submit(total, n); return; }
    if (darts.length >= 3) { darts = []; submit(total); return; }
    snd() && B.sound('hit'); render();
  }
  function shareX01(btn) {
    btn.disabled = true;
    const mini = G.cfg.mode && G.cfg.mode !== 'x01';
    const rows = mini ? B.games.rows(G) : G.p.map((p, i) => ({ name: p.name, win: i === G.winner, vals: [G.cfg.sets ? p.sets : p.legs, avg(p.pts, p.darts), p.n180, p.hiCo || '–'] }));
    (mini ? B.shareResult(`${G.p[G.winner].name} wint!`, B.gameModes[G.cfg.mode].name + ' · ' + G.round + ' rondes', rows, B.games.cols(G)) : B.shareResult(`${G.p[G.winner].name} wint!`, `${G.cfg.start} · ${G.p.map(p => G.cfg.sets ? p.sets : p.legs).join(' – ')} in ${G.cfg.sets ? 'sets' : 'legs'}`, rows, [G.cfg.sets ? 'Sets' : 'Legs', 'Gem.', "180's", 'Finish']))
      .then(r => { btn.disabled = false; if (r === 'download') B.toast && B.toast('Uitslag opgeslagen als plaatje'); }).catch(() => { btn.disabled = false; });
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('#ctr [data-a], .ctr-exit'); if (!a) return;
    const k = a.dataset.a;
    if (a.classList.contains('ctr-exit')) { document.body.classList.remove('stream', 'green', 'nopad'); return; }
    const d = draft();
    if (G && !G.setup && G.cfg.mode && G.cfg.mode !== 'x01' && B.games.act(G, k, a, flash)) { save(); render(); return; }
    switch (k) {
      case 'imode': inputMode = a.dataset.v; darts = []; try { localStorage.setItem('b180.ctrInput', inputMode); } catch (err) { } render(); break;
      case 'seg': boardDart(a.dataset.seg); break;
      case 'bback': darts.pop(); render(); break;
      case 'share': shareX01(a); break;
      case 'cfg': { if (a.closest('.more')) moreOpen = true; let v = a.dataset.v; v = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v;
        if (a.dataset.k === 'caller') { d.caller = v !== false; if (v) d.callerLang = v; } else d[a.dataset.k] = v;
        readNames(); G = { setup: true, cfg: d }; store.set(G); render(); break; }
      case 'addPlayer': readNames(); d.names.push('Speler ' + (d.names.length + 1)); G = { setup: true, cfg: d }; store.set(G); render(); break;
      case 'rmPlayer': readNames(); d.names.splice(+a.dataset.i, 1); G = { setup: true, cfg: d }; store.set(G); render(); break;
      case 'key': if (input.length < 3) input = (input + a.dataset.v).replace(/^0+(?=\d)/, ''); render(); break;
      case 'del': input = input.slice(0, -1); render(); break;
      case 'quick': input = ''; submit(+a.dataset.v); break;
      case 'ok': { const v = +(input || 0); input = ''; submit(v); break; }
      case 'fin': { const s = pendingFinish.score; pendingFinish = null; submit(s, +a.dataset.n); break; }
      case 'finCancel': pendingFinish = null; render(); break;
      case 'undo': input = ''; undo(); break;
      case 'newgame': cfgDraft = JSON.parse(JSON.stringify(G.cfg)); G = { setup: true, cfg: cfgDraft }; store.set(G); render(); break;
      case 'rematch': { const c = G.cfg; c.names = c.names.slice(1).concat(c.names[0]); newGame(c); render(); break; }
      case 'stream': document.body.classList.toggle('stream'); if (!$('.ctr-exit')) document.body.insertAdjacentHTML('beforeend', `<button class="ctr-exit btn btn-line btn-sm">${I('x')} Streammodus uit</button>`); break;
      case 'green': document.body.classList.toggle('green'); document.body.classList.add('stream'); if (!$('.ctr-exit')) document.body.insertAdjacentHTML('beforeend', `<button class="ctr-exit btn btn-line btn-sm">${I('x')} Streammodus uit</button>`); break;
      case 'nopad': document.body.classList.toggle('nopad'); break;
      case 'fs': try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (err) { flash('Volledig scherm wordt hier niet ondersteund'); } break;
    }
  });
  function readNames() { const d = draft(); const ins = [...document.querySelectorAll('#ctr-names input')]; if (ins.length) d.names = ins.map((x, i) => x.value.trim() || 'Speler ' + (i + 1)); }
  document.addEventListener('submit', e => {
    if (e.target.dataset.form !== 'ctr') return;
    e.preventDefault(); readNames(); const c = draft(); cfgDraft = null; newGame(c); input = ''; render();
  });
  document.addEventListener('keydown', e => {
    if (!$('#ctr') || !G || G.setup || G.over || (G.cfg.mode && G.cfg.mode !== 'x01') || e.target.closest('input,textarea,select')) return;
    if (pendingFinish) { if (['1', '2', '3'].includes(e.key) && +e.key >= pendingFinish.md) { const s = pendingFinish.score; pendingFinish = null; submit(s, +e.key); } else if (e.key === 'Escape') { pendingFinish = null; render(); } return; }
    if (/^\d$/.test(e.key)) { if (input.length < 3) input = (input + e.key).replace(/^0+(?=\d)/, ''); render(); }
    else if (e.key === 'Backspace') { input = input.slice(0, -1); render(); }
    else if (e.key === 'Enter') { if (pendingFinish) return; const v = +(input || 0); input = ''; submit(v); }
    else if (e.key.toLowerCase() === 'u') { input = ''; undo(); }
  });
  document.addEventListener('b180:route', e => { if (e.detail !== 'dartcounter') document.body.classList.remove('stream', 'green', 'ctr-on', 'nopad'); });
})();
