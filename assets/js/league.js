/* ==========================================================
   Bullseye180.nl — amateurcompetitie (voorbeeldgegevens)
   Genereert een reproduceerbaar seizoen: speelschema, uitslagen,
   standen en ranglijsten. Vervang dit later door echte data
   uit je competitie-administratie.
   ========================================================== */
(function () {
  const B = window.B180;
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  B.todayISO = iso(new Date());
  B.parseDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

  function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // Speeldagen: vrijdagen vanaf 18 sep 2026, zonder herfst- en kerstpauze
  const skip = ['2026-10-23', '2026-12-25', '2027-01-01'];
  const dates = [];
  for (let d = new Date(2026, 8, 18); dates.length < 18; d.setDate(d.getDate() + 7)) { const s = iso(d); if (!skip.includes(s)) dates.push(s); }

  function roundRobin(n) {
    const t = [...Array(n).keys()], rounds = [];
    for (let r = 0; r < n - 1; r++) {
      const pairs = [];
      for (let i = 0; i < n / 2; i++) { let a = t[i], b = t[n - 1 - i]; if ((r + i) % 2) [a, b] = [b, a]; pairs.push([a, b]); }
      rounds.push(pairs); t.splice(1, 0, t.pop());
    }
    return rounds;
  }

  const FIN = [170, 167, 164, 161, 160, 158, 156, 150, 144, 141, 136, 132, 130, 127, 124, 121, 120, 116, 110, 107, 104, 100];
  const matches = [], teams = [];
  let pIdx = 0;

  B.divisions.forEach((div, di) => {
    const T = div.teams.map(([name, city, str], ti) => {
      const players = [0, 1, 2].map(() => { const i = pIdx++; return B.firsts[(i * 5) % 23] + ' ' + B.lasts[(i * 7) % 22]; });
      const t = { id: `${div.id}-${ti}`, name, city, str, div: div.id, players };
      teams.push(t); return t;
    });
    const base = roundRobin(T.length), rounds = [];
    while (rounds.length < dates.length) base.forEach(r => rounds.push(rounds.length / base.length % 2 >= 1 ? r.map(([a, b]) => [b, a]) : r));
    rounds.length = dates.length;
    rounds.forEach((pairs, ri) => pairs.forEach(([a, b], mi) => {
      const r = rng(di * 9973 + ri * 131 + mi * 7 + 11), H = T[a], A = T[b];
      const p = 1 / (1 + Math.exp(-((H.str + .04) - A.str) * 4.2));
      let gh = 0, ga = 0, lh = 0, la = 0;
      for (let g = 0; g < 9; g++) {           // 9 partijen, best of 3 legs
        const lose1 = r() < .45 ? 1 : 0;
        if (r() < p) { gh++; lh += 2; la += lose1; } else { ga++; la += 2; lh += lose1; }
      }
      const avg = s => Math.round((50 + s * 27 + (r() - .5) * 9) * 10) / 10;
      const ah = avg(H.str), aa = avg(A.str);
      const n180 = a => Math.max(0, Math.round((a - 52) / 6 + (r() - .6) * 2.2));
      const sh = n180(ah), sa = n180(aa);
      const by180 = (t, n) => { const o = {}; for (let k = 0; k < n; k++) { const pl = t.players[Math.floor(r() * 3)]; o[pl] = (o[pl] || 0) + 1; } return o; };
      const hfTeam = r() < p ? H : A;
      matches.push({
        id: `${div.id}-${ri}-${mi}`, div: div.id, divName: div.name, round: ri + 1, date: dates[ri],
        home: H, away: A, gh, ga, lh, la, ah, aa, sh, sa, s180h: by180(H, sh), s180a: by180(A, sa),
        hf: { v: FIN[Math.floor(Math.pow(r(), 1.6) * FIN.length)], player: hfTeam.players[Math.floor(r() * 3)], team: hfTeam }
      });
    }));
  });

  B.league = {
    dates, teams,
    all: matches,
    played: () => matches.filter(m => m.date <= B.todayISO),
    upcoming: () => matches.filter(m => m.date > B.todayISO),
    standings(divId) {
      const rows = teams.filter(t => t.div === divId).map(t => ({ t, g: 0, w: 0, v: 0, lf: 0, la: 0, pts: 0, form: [], avgSum: 0 }));
      const by = Object.fromEntries(rows.map(r => [r.t.id, r]));
      this.played().filter(m => m.div === divId).sort((a, b) => a.date < b.date ? -1 : 1).forEach(m => {
        const h = by[m.home.id], a = by[m.away.id], hw = m.gh > m.ga;
        h.g++; a.g++; h.lf += m.lh; h.la += m.la; a.lf += m.la; a.la += m.lh; h.avgSum += m.ah; a.avgSum += m.aa;
        if (hw) { h.w++; a.v++; h.pts += 2; h.form.push('W'); a.form.push('V'); } else { a.w++; h.v++; a.pts += 2; a.form.push('W'); h.form.push('V'); }
      });
      rows.forEach(r => { r.avg = r.g ? r.avgSum / r.g : 0; r.form = r.form.slice(-5); });
      return rows.sort((x, y) => y.pts - x.pts || (y.lf - y.la) - (x.lf - x.la) || y.lf - x.lf);
    },
    leaders(divId) {
      const ms = this.played().filter(m => !divId || m.div === divId);
      const c180 = {}, fins = [];
      ms.forEach(m => {
        [[m.s180h, m.home], [m.s180a, m.away]].forEach(([o, t]) => Object.entries(o).forEach(([p, n]) => { c180[p] = c180[p] || { p, t, n: 0 }; c180[p].n += n; }));
        fins.push({ p: m.hf.player, t: m.hf.team, v: m.hf.v, date: m.date });
      });
      const seen = new Set();
      return {
        s180: Object.values(c180).sort((a, b) => b.n - a.n).slice(0, 5),
        fin: fins.sort((a, b) => b.v - a.v).filter(f => { const k = f.p + f.v; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 5)
      };
    }
  };
})();
