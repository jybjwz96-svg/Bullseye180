/* ==========================================================
   Bullseye180.nl — iconen & SVG-illustraties
   Productbeelden zijn getekende SVG's: vervang ze later door
   echte productfoto's (zie README).
   ========================================================== */
(function () {
  const B = window.B180;

  /* ---------- Iconen (24×24, lijnstijl) ---------- */
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    cart: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4v4h-4z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .6 3.5 2.3 3.5 5.4"/>',
    euro: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M4 10h9M4 14h9"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    ret: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'
  };
  B.icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

  /* ---------- Dartbord ---------- */
  const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  const pt = (r, a) => [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)];
  function sec(r1, r2, a1, a2) {
    const [x1, y1] = pt(r2, a1), [x2, y2] = pt(r2, a2), [x3, y3] = pt(r1, a2), [x4, y4] = pt(r1, a1);
    return `M${x1} ${y1}A${r2} ${r2} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 0 0 ${x4} ${y4}Z`;
  }
  /* Bord gecentreerd op 0,0 met straal 200 (incl. nummerring) */
  B.boardG = function (opt = {}) {
    const dark = opt.dark || '#16171A', cream = opt.cream || '#E9DCBF', red = opt.red || '#C81E1E', green = opt.green || '#0E7A3C';
    let s = `<circle r="200" fill="#0B0C0E"/><circle r="198" fill="none" stroke="#2A2D33" stroke-width="2"/>`;
    ORDER.forEach((n, i) => {
      const a1 = (i * 18 - 9) * Math.PI / 180, a2 = (i * 18 + 9) * Math.PI / 180, even = i % 2 === 0;
      s += `<path d="${sec(162, 170, a1, a2)}" fill="${even ? red : green}"/>`;
      s += `<path d="${sec(107, 162, a1, a2)}" fill="${even ? dark : cream}"/>`;
      s += `<path d="${sec(99, 107, a1, a2)}" fill="${even ? red : green}"/>`;
      s += `<path d="${sec(16, 99, a1, a2)}" fill="${even ? dark : cream}"/>`;
      if (opt.nums !== false) {
        const [x, y] = pt(185, i * 18 * Math.PI / 180);
        s += `<text x="${x}" y="${y}" fill="#E5E7EB" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="19" text-anchor="middle" dominant-baseline="central">${n}</text>`;
      }
    });
    s += `<circle r="16" fill="${green}"/><circle r="6.4" fill="${red}"/>`;
    // spider (draad)
    let w = '';
    for (let i = 0; i < 20; i++) { const a = (i * 18 - 9) * Math.PI / 180, [x1, y1] = pt(16, a), [x2, y2] = pt(170, a); w += `M${x1} ${y1}L${x2} ${y2}`; }
    s += `<path d="${w}" stroke="#C9CDD3" stroke-opacity=".55" stroke-width=".8"/>`;
    s += [170, 162, 107, 99, 16, 6.4].map(r => `<circle r="${r}" fill="none" stroke="#C9CDD3" stroke-opacity=".55" stroke-width=".8"/>`).join('');
    return s;
  };

  /* ---------- Dartpijl (liggend, punt op x=-120) ---------- */
  B.dartG = function (o) {
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    let rings = '';
    for (let x = -70; x <= -24; x += 6) rings += `<rect x="${x}" y="-7.2" width="2.2" height="14.4" fill="${o.ring}" opacity=".85"/>`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
      <path d="M-120 0 L-82 -2.2 L-82 2.2 Z" fill="#D8DCE2"/><rect x="-84" y="-2.6" width="8" height="5.2" fill="#9CA3AF"/>
      <rect x="-78" y="-7.5" width="68" height="15" rx="6" fill="${o.barrel}"/>${rings}
      <rect x="-78" y="-7.5" width="68" height="15" rx="6" fill="url(#${id})"/>
      <rect x="-12" y="-3.6" width="54" height="7.2" rx="2" fill="${o.shaft}"/><rect x="-12" y="-3.6" width="54" height="7.2" rx="2" fill="url(#${id})"/>
      <rect x="-6" y="-4.2" width="4" height="8.4" rx="1" fill="#9CA3AF"/>
      <path d="M30 -2 L66 -36 L122 -36 L112 -2 Z" fill="${o.flight}"/><path d="M30 2 L66 36 L122 36 L112 2 Z" fill="${o.flight}"/>
      <path d="M30 -2 L66 -36 L122 -36 L112 -2 Z M30 2 L66 36 L122 36 L112 2 Z" fill="#000" opacity=".18"/>
      <path d="M34 -1.5 L118 -1.5 L118 1.5 L34 1.5Z" fill="${o.flight}"/>
      <path d="M44 -10 L104 -10" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  };

  const wrap = (inner, vb = '0 0 200 200') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  /* ---------- Productillustraties ---------- */
  const R = {
    dart: o => wrap(`<g transform="translate(100 100) rotate(-40) scale(.78)">${B.dartG(o)}</g>`),
    flight(o) {
      const shapes = {
        std: 'M100 28 L168 70 L160 150 L100 176 L40 150 L32 70 Z',
        kite: 'M100 22 L162 92 L140 160 L100 178 L60 160 L38 92 Z',
        slim: 'M100 24 L138 96 L130 162 L100 178 L70 162 L62 96 Z',
        pear: 'M100 24 C150 40 170 92 158 138 C150 166 122 178 100 178 C78 178 50 166 42 138 C30 92 50 40 100 24 Z'
      };
      const d = shapes[o.shape] || shapes.std;
      return wrap(`<g transform="rotate(-12 100 100)"><path d="${d}" fill="${o.c1}" stroke="rgba(255,255,255,.25)" stroke-width="1.5"/>
        <clipPath id="fc${o.shape}${o.c1.slice(1)}"><path d="${d}"/></clipPath>
        <g clip-path="url(#fc${o.shape}${o.c1.slice(1)})"><path d="M0 150 L200 40 L200 70 L0 180Z" fill="${o.c2}" opacity=".9"/></g>
        <path d="M100 24 V178" stroke="#000" stroke-opacity=".35" stroke-width="2"/>
        <circle cx="100" cy="98" r="22" fill="none" stroke="${o.c2}" stroke-width="5"/><circle cx="100" cy="98" r="7" fill="${o.c2}"/></g>`);
    },
    shaft(o) {
      const one = (x, r) => `<g transform="translate(${x} 100) rotate(${r})"><rect x="-6" y="-70" width="12" height="118" rx="3" fill="${o.c}"/>
        <rect x="-6" y="-70" width="12" height="118" rx="3" fill="url(#sh)"/><rect x="-7.5" y="-76" width="15" height="12" rx="2" fill="${o.a}"/>
        <rect x="-1" y="-78" width="2" height="16" fill="#0F1115"/><rect x="-3.2" y="48" width="6.4" height="22" fill="#B8BEC7"/>
        ${[52, 56, 60, 64].map(y => `<rect x="-3.2" y="${y}" width="6.4" height="1.2" fill="#6B7280"/>`).join('')}</g>`;
      return wrap(`<defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".4" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>
        ${one(70, -18)}${one(100, 0)}${one(130, 18)}`);
    },
    board: () => wrap(`<g transform="translate(100 100) scale(.46)">${B.boardG()}</g>`),
    eboard: () => wrap(`<rect x="28" y="14" width="144" height="172" rx="22" fill="#15181D" stroke="#2C313A" stroke-width="2"/>
      <g transform="translate(100 88) scale(.29)">${B.boardG({ dark: '#1E3A8A', cream: '#E5E7EB', red: '#DC2626', green: '#2563EB', nums: false })}</g>
      <rect x="54" y="152" width="92" height="20" rx="4" fill="#0B0C0E"/><text x="100" y="166" fill="#F59E0B" font-family="monospace" font-size="13" text-anchor="middle">501</text>
      <circle cx="44" cy="162" r="5" fill="#DC2626"/><circle cx="156" cy="162" r="5" fill="#22C55E"/>`),
    led: () => wrap(`<defs><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <circle cx="100" cy="100" r="84" fill="none" stroke="#FBBF24" stroke-width="10" filter="url(#gl)" opacity=".8"/>
      <circle cx="100" cy="100" r="84" fill="none" stroke="#2A2E35" stroke-width="12"/>
      <circle cx="100" cy="100" r="84" fill="none" stroke="#FEF3C7" stroke-width="3" stroke-dasharray="2 5"/>
      <g transform="translate(100 100) scale(.36)" opacity=".85">${B.boardG({ nums: false })}</g>`),
    case: o => wrap(`<rect x="30" y="52" width="140" height="104" rx="18" fill="${o.c}" stroke="#374151" stroke-width="2"/>
      <rect x="30" y="98" width="140" height="8" fill="${o.a}"/><path d="M80 52 V40 a6 6 0 0 1 6-6 h28 a6 6 0 0 1 6 6 V52" fill="none" stroke="#4B5563" stroke-width="6"/>
      <circle cx="100" cy="128" r="12" fill="none" stroke="${o.a}" stroke-width="3"/><circle cx="100" cy="128" r="3" fill="${o.a}"/>`),
    mat: () => wrap(`<path d="M70 20 L130 20 L176 184 L24 184 Z" fill="#1C1F25" stroke="#333842" stroke-width="2"/>
      <path d="M44 150 L156 150" stroke="#F59E0B" stroke-width="5"/><path d="M56 110 L144 110 M64 80 L136 80" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 5"/>
      <text x="100" y="172" fill="#fff" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="16" text-anchor="middle">237 cm</text>`),
    score: () => wrap(`<rect x="34" y="22" width="132" height="156" rx="8" fill="#7C5A3A"/><rect x="42" y="30" width="116" height="140" rx="4" fill="#1B2A22"/>
      <path d="M100 38 V162 M50 56 H150" stroke="#E5E7EB" stroke-opacity=".7" stroke-width="2"/>
      <g fill="#E5E7EB" font-family="Barlow Condensed,sans-serif" font-size="15" font-weight="700" text-anchor="middle">
      <text x="75" y="50">THUIS</text><text x="125" y="50">UIT</text><text x="75" y="78">501</text><text x="125" y="78">501</text>
      <text x="75" y="100" opacity=".55">441</text><text x="125" y="100" opacity=".55">321</text><text x="75" y="122" opacity=".55">261</text><text x="125" y="122" opacity=".55">141</text></g>`),
    sharp: () => wrap(`<g transform="rotate(-20 100 100)"><rect x="40" y="80" width="120" height="44" rx="10" fill="#6B7280"/><rect x="40" y="80" width="120" height="16" rx="8" fill="#9CA3AF"/>
      <rect x="54" y="66" width="92" height="20" rx="6" fill="#DC2626"/></g>`)
  };
  B.productArt = p => (R[p.img.t] || R.case)(p.img);
  B.catArt = id => {
    if (id === 'dartpijlen') return R.dart({ barrel: '#C9A24A', ring: '#0F1115', flight: '#F59E0B', shaft: '#0F1115' });
    if (id === 'flights') return R.flight({ c1: '#DC2626', c2: '#F8FAFC', shape: 'kite' });
    if (id === 'shafts') return R.shaft({ c: '#1F2937', a: '#F59E0B' });
    if (id === 'dartborden') return R.board();
    return R.case({ c: '#111827', a: '#F59E0B' });
  };

  /* ---------- Logo ---------- */
  B.logo = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
    <circle cx="20" cy="20" r="11.5" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="20" r="5" fill="#DC2626"/>
    <path d="M21.5 18.5 L35 5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M31 4.5 L36 4 L35.5 9 Z M33 2 L38 2 L38 7" fill="#F59E0B" stroke="#F59E0B" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

  /* ---------- Hero: arena met bord en drie pijlen in de triple 20 ---------- */
  B.heroArt = function () {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let bokeh = '';
    for (let i = 0; i < 46; i++) {
      const x = rnd() * 1000, y = 560 + rnd() * 340, r = 3 + rnd() * 13, c = rnd() > .7 ? '#F59E0B' : rnd() > .5 ? '#DC2626' : '#FFFFFF';
      bokeh += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${c}" opacity="${(.08 + rnd() * .22).toFixed(2)}"/>`;
    }
    const cx = 1150, cy = 430, sc = 1.58;
    const hit = [[-9, -101], [7, -104], [1, -97]];
    const darts = hit.map(([x, y], i) => {
      const X = cx + x * sc, Y = cy + y * sc, ang = 142 + i * 9 - 9;
      return `<g transform="translate(${X} ${Y}) rotate(${ang}) scale(.95,.7) translate(120 0)">
        <g transform="translate(14 22)" opacity=".45" filter="url(#hb)"><rect x="-80" y="-6" width="200" height="12" rx="6" fill="#000"/></g>${B.dartG({ barrel: '#C9A24A', ring: '#1A1204', flight: i === 1 ? '#DC2626' : '#F59E0B', shaft: '#0F1115' })}</g>`;
    }).join('');
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="hs" cx="${cx}" cy="${cy - 40}" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".22"/><stop offset=".45" stop-color="#F59E0B" stop-opacity=".07"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <linearGradient id="hbm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <filter id="hb" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
        <filter id="hg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
        <filter id="hk"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <rect width="1600" height="900" fill="#07080A"/>
      <rect width="1600" height="900" fill="url(#hs)"/>
      <path d="M1040 -40 L1260 -40 L1560 900 L760 900 Z" fill="url(#hbm)" opacity=".55"/>
      <path d="M560 -40 L660 -40 L420 900 L120 900 Z" fill="url(#hbm)" opacity=".25"/>
      <path d="M1460 -40 L1560 -40 L1640 900 L1300 900 Z" fill="url(#hbm)" opacity=".3"/>
      <g filter="url(#hk)">${bokeh}</g>
      <circle cx="${cx}" cy="${cy}" r="360" fill="#101216"/>
      <circle cx="${cx}" cy="${cy}" r="342" fill="none" stroke="#F59E0B" stroke-width="10" filter="url(#hg)" opacity=".75"/>
      <circle cx="${cx}" cy="${cy}" r="342" fill="none" stroke="#FDE68A" stroke-width="2.5" opacity=".9"/>
      <g transform="translate(${cx} ${cy}) scale(${sc})">${B.boardG()}</g>
      <circle cx="${cx}" cy="${cy}" r="316" fill="url(#hs)" opacity=".5"/>
      ${darts}
    </svg>`;
  };
})();
