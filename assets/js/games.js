/* ==========================================================
   Bullseye180 Dartcounter-extra's
   - Tikbaar dartbord (per pijl scoren)
   - Feest bij 180, finish en winst (animatie + geluid)
   - Uitslag als plaatje delen
   - Extra spellen: Rond de klok, Cricket, Killer
   ========================================================== */
(function () {
  const B = window.B180, I = B.icon;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Segmenten ---------- */
  const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  const segVal = s => s === 'M' ? 0 : s === '50' ? 50 : s === '25' ? 25 : (+s.slice(1)) * ({ S: 1, D: 2, T: 3 }[s[0]]);
  const segNum = s => s === '50' || s === '25' ? 25 : s === 'M' ? 0 : +s.slice(1);
  const segMult = s => s === 'M' ? 0 : s === '50' ? 2 : s === '25' ? 1 : ({ S: 1, D: 2, T: 3 }[s[0]]);
  const isDouble = s => s === '50' || s[0] === 'D';
  const segLabel = s => s === 'M' ? 'Mis' : s === '50' ? 'Bull' : s === '25' ? '25' : s;
  B.seg = { val: segVal, num: segNum, mult: segMult, isDouble, label: segLabel };

  /* ---------- Tikbaar dartbord (SVG) ----------
     Ringen zijn wat breder dan op een echt bord, zodat je op een telefoon makkelijk raakt. */
  let boardCache = null;
  B.tapBoard = function (opts = {}) {
    if (!boardCache) {
      const R = { b50: 8, b25: 16, t1: 50, t2: 64, d1: 82, d2: 100 };
      const pt = (r, a) => [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)];
      const arc = (r1, r2, a1, a2) => { const [x1, y1] = pt(r2, a1), [x2, y2] = pt(r2, a2), [x3, y3] = pt(r1, a2), [x4, y4] = pt(r1, a1); return `M${x1} ${y1}A${r2} ${r2} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 0 0 ${x4} ${y4}Z`; };
      let p = '';
      ORDER.forEach((n, i) => {
        const a1 = (i - .5) * Math.PI / 10, a2 = (i + .5) * Math.PI / 10, dark = i % 2 === 0;
        p += `<path class="sg ${dark ? 'k' : 'c'}" data-a="seg" data-seg="S${n}" d="${arc(R.b25, R.t1, a1, a2)}"/>`;
        p += `<path class="sg ${dark ? 'r' : 'g'}" data-a="seg" data-seg="T${n}" d="${arc(R.t1, R.t2, a1, a2)}"/>`;
        p += `<path class="sg ${dark ? 'k' : 'c'}" data-a="seg" data-seg="S${n}" d="${arc(R.t2, R.d1, a1, a2)}"/>`;
        p += `<path class="sg ${dark ? 'r' : 'g'}" data-a="seg" data-seg="D${n}" d="${arc(R.d1, R.d2, a1, a2)}"/>`;
        const [x, y] = pt(110, i * Math.PI / 10);
        p += `<text x="${x}" y="${y}" dy=".35em">${n}</text>`;
      });
      p += `<circle class="sg g" data-a="seg" data-seg="25" r="${R.b25}"/><circle class="sg r" data-a="seg" data-seg="50" r="${R.b50}"/>`;
      boardCache = p;
    }
    return `<div class="tapb"><svg viewBox="-122 -122 244 244" role="group" aria-label="Dartbord: tik waar je pijl zit">${boardCache}</svg></div>`;
  };

  /* ---------- Geluid (geen bestanden nodig) ---------- */
  let ac;
  B.sound = function (kind) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === '180' ? [523, 659, 784, 1047, 1319] : kind === 'win' ? [392, 523, 659, 784, 1047, 784, 1047] : kind === 'finish' ? [659, 784, 1047] : kind === 'hit' ? [880] : [330, 247];
      const step = kind === 'hit' ? .06 : .11;
      notes.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * step;
        o.type = kind === 'bust' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(kind === 'hit' ? .08 : .18, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + (i === notes.length - 1 ? .6 : .25));
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .7);
      });
    } catch (e) { }
  };

  /* ---------- Feest-animatie ---------- */
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  B.celebrate = function (kind, big, small, withSound) {
    document.querySelectorAll('.party').forEach(x => x.remove());
    const el = document.createElement('div');
    el.className = 'party ' + kind; el.setAttribute('aria-hidden', 'true');
    let conf = '';
    if (!reduce() && kind !== 'bust') {
      const cols = ['#F5B82E', '#FFD466', '#DC2626', '#16A34A', '#FFFFFF'];
      for (let i = 0; i < (kind === 'ton' ? 0 : 46); i++) conf += `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-delay:${(Math.random() * .5).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.2).toFixed(2)}s;transform:rotate(${Math.random() * 360 | 0}deg)"></i>`;
    }
    el.innerHTML = `${conf}<div class="party-t"><b>${esc(big)}</b>${small ? `<span>${esc(small)}</span>` : ''}</div>`;
    document.body.appendChild(el);
    if (withSound) B.sound(kind === 'ton' ? 'hit' : kind);
    setTimeout(() => el.remove(), kind === 'win' ? 3200 : 2300);
  };

  /* ---------- Uitslag als plaatje ---------- */
  B.shareResult = async function (title, sub, rows, cols) {
    const c = document.createElement('canvas'), W = 1080, H = 1080, x = c.getContext('2d');
    c.width = W; c.height = H;
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#111215'); g.addColorStop(1, '#050506'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // dartbord als watermerk
    x.save(); x.translate(W - 130, 150); x.globalAlpha = .18;
    for (let i = 0; i < 20; i++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 260, (i - .5) * Math.PI / 10 - Math.PI / 2, (i + .5) * Math.PI / 10 - Math.PI / 2); x.fillStyle = i % 2 ? '#E9DCBF' : '#111'; x.fill(); }
    x.restore();
    const stripe = ['#C81E1E', '#0E7A3C']; for (let i = 0; i * 48 < W; i++) { x.fillStyle = stripe[i % 2]; x.fillRect(i * 48, 0, 44, 10); }
    x.fillStyle = '#F5B82E'; x.font = 'italic 800 44px "Barlow Condensed", "Arial Narrow", Arial, sans-serif'; x.fillText('BULLSEYE180', 70, 100);
    x.fillStyle = '#fff'; x.font = 'italic 800 92px "Barlow Condensed", "Arial Narrow", Arial, sans-serif'; x.fillText(title.toUpperCase(), 70, 230, W - 140);
    x.fillStyle = '#9AA1AD'; x.font = '500 34px Inter, Arial, sans-serif'; x.fillText(sub, 70, 290, W - 140);
    // tabel
    const top = 370, rowH = 74, colW = (W - 140 - 330) / cols.length;
    x.font = '600 28px Inter, Arial, sans-serif'; x.fillStyle = '#9AA1AD';
    cols.forEach((h, i) => x.fillText(h, 70 + 330 + i * colW, top));
    rows.forEach((r, j) => {
      const y = top + 40 + j * rowH;
      x.fillStyle = j % 2 ? 'rgba(255,255,255,.03)' : 'rgba(255,255,255,.07)'; x.fillRect(60, y, W - 120, rowH - 8);
      x.fillStyle = r.win ? '#F5B82E' : '#fff'; x.font = '700 34px Inter, Arial, sans-serif'; x.fillText((r.win ? '🏆 ' : '') + r.name, 80, y + 46, 300);
      x.font = '600 32px Inter, Arial, sans-serif'; x.fillStyle = '#fff';
      r.vals.forEach((v, i) => x.fillText(String(v), 70 + 330 + i * colW, y + 46, colW - 10));
    });
    x.fillStyle = '#9AA1AD'; x.font = '500 26px Inter, Arial, sans-serif';
    x.fillText(new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }) + ' · bullseye180.nl/dartcounter', 70, H - 60);
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    const file = new File([blob], 'bullseye180-uitslag.png', { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Uitslag Bullseye180 dartcounter' }); return 'shared'; }
    } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'bullseye180-uitslag.png'; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return 'download';
  };

  /* ==========================================================
     EXTRA SPELLEN
     G = { cfg:{mode, names, lives, sound}, p:[...], turn, darts:[], over, winner, round }
     ========================================================== */
  const MODES = {
    atc: { name: 'Rond de klok', rule: 'Gooi om de beurt de nummers 1 tot en met 20 en eindig op de bull. Wie het eerst rond is, wint.' },
    cricket: { name: 'Cricket', rule: 'Sluit 15 tot en met 20 en de bull met drie raken (dubbel telt twee, triple drie). Raak je een nummer dat jij hebt gesloten en een ander nog niet, dan krijg je punten.' },
    killer: { name: 'Killer', rule: 'Iedereen krijgt een nummer. Raak de dubbel van je eigen nummer om killer te worden. Daarna kost elke dubbel op het nummer van een ander die speler een leven. Wie overblijft, wint.' }
  };
  B.gameModes = MODES;
  const CR = [20, 19, 18, 17, 16, 15, 25];
  const hist = [];

  B.games = {
    init(cfg) {
      const names = cfg.names.slice();
      if (cfg.mode !== 'atc' && names.length < 2) names.push('Speler 2');
      const nums = ORDER.slice().sort(() => Math.random() - .5);
      const G = { cfg: { ...cfg, names }, turn: 0, darts: [], over: false, round: 1, log: [],
        p: names.map((n, i) => ({ name: n, thrown: 0, hits: 0, target: 1, marks: Object.fromEntries(CR.map(k => [k, 0])), pts: 0, num: nums[i], lives: cfg.lives || 3, killer: false, out: false, kills: 0 })) };
      hist.length = 0;
      return G;
    },
    html(G, top) {
      const m = G.cfg.mode, cur = G.p[G.turn];
      let body = '';
      if (m === 'atc') body = `<div class="ctr-players n${Math.min(G.p.length, 4)}">${G.p.map((p, i) => `<div class="cp ${i === G.turn && !G.over ? 'on' : ''}"><div class="cp-h"><span class="cp-n">${esc(p.name)}</span><span class="cp-ls"><b>${p.target > 21 ? '✓' : p.target - 1}</b><small>/21</small></span></div>
          <div class="cp-rem">${p.target > 21 ? '🏆' : p.target === 21 ? 'Bull' : p.target}</div><div class="atc-bar"><i style="width:${Math.min(100, (p.target - 1) / 21 * 100)}%"></i></div>
          <div class="cp-st"><span>Pijlen <b>${p.thrown}</b></span><span>Raak <b>${p.thrown ? Math.round(p.hits / p.thrown * 100) : 0}%</b></span></div></div>`).join('')}</div>`;
      else if (m === 'cricket') {
        const mk = n => n === 0 ? '' : n === 1 ? '/' : n === 2 ? '✕' : '⊗';
        body = `<div class="cric"><table><thead><tr><th></th>${G.p.map((p, i) => `<th class="${i === G.turn && !G.over ? 'on' : ''}">${esc(p.name)}<b>${p.pts}</b></th>`).join('')}</tr></thead>
          <tbody>${CR.map(k => `<tr class="${G.p.every(p => p.marks[k] >= 3) ? 'dead' : ''}"><td>${k === 25 ? 'Bull' : k}</td>${G.p.map(p => `<td class="mk${p.marks[k] >= 3 ? ' cl' : ''}">${mk(Math.min(3, p.marks[k]))}</td>`).join('')}</tr>`).join('')}</tbody></table>
          <p class="mute cric-mpr">${G.p.map(p => `${esc(p.name)}: ${p.thrown ? (p.hits / p.thrown * 3).toFixed(2).replace('.', ',') : '0'} raak per beurt`).join(' · ')}</p></div>`;
      } else body = `<div class="kill">${G.p.map((p, i) => `<div class="kp ${i === G.turn && !G.over ? 'on' : ''} ${p.out ? 'out' : ''} ${p.killer ? 'kl' : ''}"><span class="kn">D${p.num}</span><b>${esc(p.name)}</b><span class="lv">${'♥'.repeat(Math.max(0, p.lives))}${'<s>♥</s>'.repeat(Math.max(0, (G.cfg.lives || 3) - p.lives))}</span><small>${p.out ? 'Uitgeschakeld' : p.killer ? 'Killer!' : 'Nog geen killer'}</small></div>`).join('')}</div>`;
      const hint = m === 'atc' ? `Gooi op <b>${cur.target === 21 ? 'de bull' : cur.target}</b>` : m === 'cricket' ? 'Tik waar je pijl zit' : cur.killer ? 'Raak de dubbel van een ander' : `Raak <b>dubbel ${cur.num}</b> om killer te worden`;
      const input = G.over ? '' : `<div class="ctr-input"><div class="ctr-in"><span class="ctr-who">${esc(cur.name)} gooit · ${hint}</span><span class="dchips">${[0, 1, 2].map(i => `<i class="${G.darts[i] ? 'on' : ''}">${G.darts[i] ? segLabel(G.darts[i]) : i + 1}</i>`).join('')}</span></div>
        ${m === 'atc' ? `<div class="atc-q"><button class="btn btn-gold" data-a="gq" data-v="hit">${I('check')} Raak</button><button class="btn btn-line" data-a="gq" data-v="miss">Mis</button></div>` : ''}
        ${B.tapBoard()}
        <div class="tap-row"><button class="btn btn-line btn-sm" data-a="seg" data-seg="M">Mis</button><button class="btn btn-line btn-sm" data-a="gback">${I('ret')} Pijl terug</button>${G.darts.length ? `<button class="btn btn-line btn-sm" data-a="gnext">Beurt klaar</button>` : ''}</div></div>`;
      return `<div class="ctr-game">${top(MODES[m].name + ' · ronde ' + G.round)}${body}<div id="ctr-flash" class="ctr-flash" aria-live="assertive"></div>${G.over ? this.overHtml(G) : input}</div>`;
    },
    rows(G) {
      const m = G.cfg.mode;
      return G.p.map((p, i) => ({ name: p.name, win: i === G.winner, vals: m === 'atc' ? [p.thrown, (p.thrown ? Math.round(p.hits / p.thrown * 100) : 0) + '%', p.target > 21 ? 'Rond' : p.target - 1]
        : m === 'cricket' ? [p.pts, (p.thrown ? (p.hits / p.thrown * 3).toFixed(2).replace('.', ',') : '0'), CR.filter(k => p.marks[k] >= 3).length + '/7']
          : [Math.max(0, p.lives), p.kills, p.thrown] }));
    },
    cols(G) { return G.cfg.mode === 'atc' ? ['Pijlen', 'Raak', 'Nummers'] : G.cfg.mode === 'cricket' ? ['Punten', 'Raak/beurt', 'Dicht'] : ['Levens', 'Kills', 'Pijlen']; },
    overHtml(G) {
      const w = G.p[G.winner], cols = this.cols(G);
      return `<div class="ctr-over card"><div class="over-trophy">${I('trophy')}</div><span class="pill gold">${MODES[G.cfg.mode].name} · voorbij</span><h2>${esc(w.name)} wint!</h2>
        <div class="otable"><div class="or oh"><span></span>${cols.map(c => `<span>${c}</span>`).join('')}</div>${this.rows(G).map(r => `<div class="or ${r.win ? 'win' : ''}"><b>${esc(r.name)}</b>${r.vals.map(v => `<span>${v}</span>`).join('')}</div>`).join('')}</div>
        <div class="over-act"><button class="btn btn-gold" data-a="rematch">${I('ret')} Nog een keer</button><button class="btn btn-line" data-a="share">Deel uitslag</button><button class="btn btn-line" data-a="newgame">Ander spel</button><button class="btn btn-line" data-a="gback">Laatste pijl terug</button></div></div>`;
    },
    /* Actie verwerken; geeft true terug als het een spelactie was */
    act(G, k, a, flash) {
      if (k === 'gback') { if (!hist.length) { flash('Niets om terug te zetten'); return true; } Object.assign(G, JSON.parse(hist.pop())); return true; }
      if (G.over) return false;
      if (k === 'gnext') { hist.push(JSON.stringify(G)); this.endTurn(G); return true; }
      if (k === 'gq') { const t = G.p[G.turn].target; return this.act(G, 'seg', { dataset: { seg: a.dataset.v === 'hit' ? (t === 21 ? '25' : 'S' + t) : 'M' } }, flash); }
      if (k !== 'seg') return false;
      const s = a.dataset.seg; hist.push(JSON.stringify(G)); if (hist.length > 300) hist.shift();
      const p = G.p[G.turn], m = G.cfg.mode, snd = G.cfg.sound !== false;
      G.darts.push(s); p.thrown++;
      if (m === 'atc') {
        const want = p.target === 21 ? 25 : p.target;
        if (s !== 'M' && segNum(s) === want) { p.hits++; p.target++; snd && B.sound('hit');
          if (p.target > 21) return this.win(G, G.turn), true; }
      } else if (m === 'cricket') {
        const n = segNum(s);
        if (CR.includes(n)) {
          const add = segMult(s); p.hits += add;
          const before = p.marks[n]; p.marks[n] += add;
          const extra = Math.max(0, p.marks[n] - Math.max(3, before));
          if (extra && G.p.some((o, j) => j !== G.turn && o.marks[n] < 3)) p.pts += extra * n;
          if (before < 3 && p.marks[n] >= 3) { flash(`${n === 25 ? 'Bull' : n} is dicht!`, true); snd && B.sound('hit'); }
          const closed = CR.every(k2 => p.marks[k2] >= 3);
          if (closed && G.p.every((o, j) => j === G.turn || o.pts <= p.pts)) return this.win(G, G.turn), true;
        }
      } else {
        if (isDouble(s) && s !== '50') {
          const n = segNum(s), v = G.p.findIndex(o => o.num === n && !o.out);
          if (v === G.turn) {
            if (!p.killer) { p.killer = true; p.hits++; flash(`${p.name} is nu killer!`, true); snd && B.sound('finish'); }
            else { p.lives--; flash(`Eigen nummer! ${p.name} verliest een leven`); snd && B.sound('bust'); if (p.lives <= 0) p.out = true; }
          } else if (v >= 0 && p.killer) {
            const o = G.p[v]; o.lives--; p.hits++; snd && B.sound('hit');
            if (o.lives <= 0) { o.out = true; p.kills++; flash(`${o.name} is uitgeschakeld!`, true); } else flash(`Raak! ${o.name} verliest een leven`, true);
          }
          const alive = G.p.map((o, j) => [o, j]).filter(([o]) => !o.out);
          if (alive.length === 1) return this.win(G, alive[0][1]), true;
          if (p.out) { this.endTurn(G); return true; }
        }
      }
      if (G.darts.length >= 3) this.endTurn(G);
      return true;
    },
    endTurn(G) {
      G.darts = [];
      let n = G.turn, guard = 0;
      do { n = (n + 1) % G.p.length; guard++; } while (G.p[n].out && guard < 10);
      if (n <= G.turn) G.round++;
      G.turn = n;
    },
    win(G, i) {
      G.over = true; G.winner = i; G.darts = [];
      B.celebrate('win', G.p[i].name + ' wint!', MODES[G.cfg.mode].name, G.cfg.sound !== false);
    }
  };
})();
