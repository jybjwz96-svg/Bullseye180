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
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>',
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
  const boardCache = {};
  B.boardG = function (opt = {}) {
    const key = JSON.stringify(opt);
    return boardCache[key] || (boardCache[key] = drawBoard(opt));
  };
  function drawBoard(opt) {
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
  }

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
  /* ---------- Extra productillustraties ---------- */
  Object.assign(R, {
    softtip: o => wrap(`<g transform="translate(100 100) rotate(-40) scale(.78)">${B.dartG({ barrel: '#9CA3AF', ring: o.c || '#DC2626', flight: o.c || '#DC2626', shaft: '#111' })}<path d="M-124 0 L-82 -3.6 L-82 3.6Z" fill="${o.c || '#DC2626'}"/></g>`),
    points: o => wrap([-30, -15, 0, 15, 30].map((a, i) => `<g transform="rotate(${a} 100 170)"><path d="M100 30 L103 120 L97 120Z" fill="#D8DCE2"/><rect x="95" y="118" width="10" height="34" rx="3" fill="${i % 2 ? '#9CA3AF' : (o.c || '#DC2626')}"/></g>`).join('') + `<circle cx="100" cy="166" r="14" fill="#1A1B1F" stroke="${o.c || '#DC2626'}" stroke-width="3"/>`),
    cabinet: () => wrap(`<rect x="44" y="26" width="112" height="148" rx="6" fill="#5B3416"/><rect x="50" y="32" width="100" height="136" rx="3" fill="#120A05"/>
      <g transform="translate(100 96) scale(.22)">${B.boardG({ nums: false })}</g>
      <path d="M44 26 L10 38 L10 162 L44 174Z" fill="#7A4A22"/><path d="M156 26 L190 38 L190 162 L156 174Z" fill="#7A4A22"/>
      <rect x="16" y="50" width="22" height="100" fill="#1B2A22"/><rect x="162" y="50" width="22" height="100" fill="#1B2A22"/>
      <path d="M20 66h14M20 80h14M20 94h14M166 66h14M166 80h14M166 94h14" stroke="#E5E7EB" stroke-opacity=".5" stroke-width="2"/>`),
    stand: () => wrap(`<g transform="translate(100 62) scale(.2)">${B.boardG({ nums: false })}</g><rect x="96" y="100" width="8" height="70" fill="#4B5563"/>
      <path d="M100 168 L56 188 M100 168 L144 188 M100 168 L100 190" stroke="#6B7280" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="168" r="7" fill="#9CA3AF"/>`),
    pad: () => wrap(`<g transform="rotate(-6 100 100)"><rect x="46" y="24" width="108" height="150" rx="6" fill="#F3EEDF"/><rect x="46" y="24" width="108" height="22" rx="6" fill="#C81E1E"/>
      ${[56, 70, 84, 98, 112].map(x => `<circle cx="${x}" cy="24" r="4" fill="none" stroke="#6B7280" stroke-width="2.5"/>`).join('')}
      <path d="M100 52V164M54 66H146" stroke="#0E7A3C" stroke-width="2"/>${[84, 100, 116, 132, 148].map(y => `<path d="M54 ${y}H146" stroke="#CBD5E1"/>`).join('')}
      <g font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="15" fill="#1F2937" text-anchor="middle"><text x="77" y="62">THUIS</text><text x="123" y="62">UIT</text>
      <text x="77" y="80">501</text><text x="123" y="80">501</text><text x="77" y="96" fill="#C81E1E">321</text><text x="123" y="96">401</text><text x="77" y="112">181</text><text x="123" y="112">261</text></g></g>
      <g transform="rotate(32 150 150)"><rect x="140" y="80" width="10" height="90" rx="2" fill="#F5B82E"/><path d="M140 170 L145 182 L150 170Z" fill="#E9DCBF"/></g>`),
    shirt: o => wrap(`<path d="M70 30 L100 40 L130 30 L170 52 L156 86 L140 80 L140 176 L60 176 L60 80 L44 86 L30 52Z" fill="${o.c || '#111827'}" stroke="rgba(255,255,255,.15)" stroke-width="2"/>
      ${o.hood ? `<path d="M74 30 Q100 6 126 30 Q100 48 74 30Z" fill="${o.c}" stroke="rgba(255,255,255,.2)" stroke-width="2"/>` : o.polo ? `<path d="M84 32 L100 54 L116 32" fill="none" stroke="${o.a}" stroke-width="5"/><circle cx="100" cy="62" r="2.5" fill="${o.a}"/><circle cx="100" cy="72" r="2.5" fill="${o.a}"/>` : `<path d="M84 33 Q100 48 116 33" fill="none" stroke="${o.a || '#DC2626'}" stroke-width="5"/>`}
      <path d="M34 60 L60 72 M166 60 L140 72" stroke="${o.a || '#DC2626'}" stroke-width="6"/><path d="M60 140 L140 108 L140 124 L60 156Z" fill="${o.a || '#DC2626'}" opacity=".9"/>
      <g transform="translate(116 84) scale(.07)">${B.boardG({ nums: false })}</g>`),
    cap: () => wrap(`<path d="M40 120 Q42 52 104 50 Q160 52 164 120Z" fill="#111827"/><path d="M40 120 Q100 108 196 132 Q150 146 40 128Z" fill="#1F2937"/>
      <path d="M100 50 L104 120" stroke="#374151" stroke-width="2"/><circle cx="104" cy="50" r="5" fill="#DC2626"/><g transform="translate(86 92) scale(.1)">${B.boardG({ nums: false })}</g>`),
    party: () => wrap(`${[['1', 56, 78, '#DC2626'], ['8', 100, 62, '#F5B82E'], ['0', 144, 80, '#16A34A']].map(([t, x, y, c]) => `<path d="M${x} ${y + 40} Q${x - 6} ${y + 80} ${100} 188" stroke="#9CA3AF" fill="none" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="28" ry="36" fill="${c}"/><ellipse cx="${x - 9}" cy="${y - 14}" rx="7" ry="10" fill="#fff" opacity=".35"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="40" fill="#0B0C0E">${t}</text>`).join('')}
      ${[[24, 30, '#F5B82E'], [176, 24, '#DC2626'], [30, 150, '#16A34A'], [172, 150, '#F5B82E'], [150, 30, '#16A34A']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="8" height="4" fill="${c}" transform="rotate(30 ${x} ${y})"/>`).join('')}`),
    mug: o => o.glass ? wrap(`<path d="M64 30 L136 30 L128 176 L72 176Z" fill="#F5B82E" opacity=".9"/><path d="M64 30 L136 30 L134 54 L66 54Z" fill="#FFF7E0"/><path d="M64 30 L136 30 L128 176 L72 176Z" fill="none" stroke="#E5E7EB" stroke-width="3"/><g transform="translate(100 116) scale(.12)">${B.boardG({ nums: false })}</g>`)
      : wrap(`<rect x="48" y="48" width="92" height="118" rx="10" fill="#F8FAFC"/><path d="M140 74 Q178 74 178 106 Q178 138 140 138" fill="none" stroke="#F8FAFC" stroke-width="12"/><g transform="translate(94 106) scale(.16)">${B.boardG({ nums: false })}</g><path d="M70 30 q8 -10 0 -20 M94 32 q8 -10 0 -20 M118 30 q8 -10 0 -20" stroke="#9CA3AF" stroke-width="3" fill="none"/>`),
    book: () => wrap(`<g transform="rotate(-8 100 100)"><rect x="50" y="22" width="100" height="150" rx="4" fill="#14532D"/><rect x="50" y="22" width="12" height="150" fill="#0B3B20"/>
      <g transform="translate(106 74) scale(.15)">${B.boardG({ nums: false })}</g><rect x="72" y="118" width="68" height="8" rx="2" fill="#F5B82E"/><rect x="78" y="134" width="56" height="5" rx="2" fill="#E5E7EB" opacity=".7"/><rect x="82" y="146" width="48" height="5" rx="2" fill="#E5E7EB" opacity=".5"/></g>`),
    kids: o => o.alt ? wrap(`<circle cx="100" cy="100" r="80" fill="#2563EB"/><circle cx="100" cy="100" r="60" fill="#F5B82E"/><circle cx="100" cy="100" r="40" fill="#16A34A"/><circle cx="100" cy="100" r="20" fill="#DC2626"/><circle cx="70" cy="70" r="13" fill="#F97316"/><circle cx="132" cy="112" r="13" fill="#A855F7"/><circle cx="96" cy="142" r="13" fill="#F97316"/>`)
      : wrap(`<circle cx="100" cy="100" r="82" fill="#111"/>${['#DC2626', '#F5B82E', '#16A34A', '#2563EB', '#F97316', '#A855F7'].map((c, i) => `<circle cx="100" cy="100" r="${76 - i * 12}" fill="${c}"/>`).join('')}<circle cx="100" cy="100" r="6" fill="#fff"/>
        <g transform="translate(140 60) rotate(135) scale(.32)"><circle cx="-120" cy="0" r="12" fill="#6B7280"/><rect x="-110" y="-6" width="90" height="12" rx="6" fill="#F5B82E"/><path d="M-20 -2 L20 -26 L40 -26 L30 -2Z M-20 2 L20 26 L40 26 L30 2Z" fill="#DC2626"/></g>`),
    clock: () => wrap(`<g transform="translate(100 100) scale(.44)">${B.boardG()}</g><path d="M100 100 L100 52" stroke="#F8FAFC" stroke-width="6" stroke-linecap="round"/><path d="M100 100 L132 116" stroke="#F8FAFC" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#F5B82E"/>`),
    cup: o => o.medal ? wrap(`<path d="M70 20 L100 90 L130 20 L114 20 L100 60 L86 20Z" fill="#DC2626"/><path d="M86 20 L100 60 L114 20" fill="#16A34A"/><circle cx="100" cy="128" r="44" fill="#F5B82E"/><circle cx="100" cy="128" r="34" fill="none" stroke="#B7791F" stroke-width="3"/><g transform="translate(100 128) scale(.14)">${B.boardG({ nums: false })}</g>`)
      : `<svg viewBox="-14 -10 120 130" aria-hidden="true">${B.trophy.replace(/<svg[^>]*>|<\/svg>/g, '')}</svg>`
  });
  const ledOrig = R.led;
  R.led = o => o && o.off ? wrap(`<circle cx="100" cy="100" r="88" fill="#0B0C0E" stroke="#26282D" stroke-width="2"/><g transform="translate(100 100) scale(.36)">${B.boardG({ nums: false })}</g><circle cx="100" cy="100" r="78" fill="none" stroke="#000" stroke-width="10" opacity=".6"/>`) : ledOrig(o);
  const scoreOrig = R.score;
  R.score = o => o && o.w ? wrap(`<rect x="28" y="28" width="144" height="144" rx="8" fill="#9CA3AF"/><rect x="34" y="34" width="132" height="132" rx="4" fill="#F8FAFC"/><path d="M100 42V158M44 62H156" stroke="#1F2937" stroke-width="2"/>
      <g font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="16" text-anchor="middle"><text x="72" y="56" fill="#C81E1E">THUIS</text><text x="128" y="56" fill="#0E7A3C">UIT</text><text x="72" y="84" fill="#111">501</text><text x="128" y="84" fill="#111">501</text><text x="72" y="108" fill="#111">321</text><text x="128" y="108" fill="#111">360</text></g>
      <rect x="128" y="148" width="40" height="8" rx="3" fill="#0E7A3C" transform="rotate(-20 148 152)"/>`) : scoreOrig(o);

  const DEF = {
    dartpijlen: { t: 'dart', barrel: '#9CA3AF', ring: '#DC2626', flight: '#16A34A', shaft: '#111' }, softtip: { t: 'softtip', c: '#DC2626' }, flights: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'std' },
    shafts: { t: 'shaft', c: '#111827', a: '#DC2626' }, punten: { t: 'points' }, dartborden: { t: 'board' }, elektronisch: { t: 'eboard' }, cabinets: { t: 'cabinet' }, verlichting: { t: 'led' },
    matten: { t: 'stand' }, score: { t: 'pad' }, kleding: { t: 'shirt', c: '#111827', a: '#DC2626' }, feest: { t: 'party' }, cases: { t: 'case', c: '#111827', a: '#16A34A' }, cadeaus: { t: 'mug' },
    boeken: { t: 'book' }, kids: { t: 'kids' }, sets: { t: 'dart', barrel: '#C9A24A', ring: '#111', flight: '#DC2626', shaft: '#111' }, training: { t: 'eboard' }
  };
  const escA = v => String(v).replace(/"/g, '&quot;');
  B.productArt = p => {
    if (p.foto) return `<img src="${escA(p.foto)}" alt="${escA(p.name)}" loading="lazy" decoding="async">`;
    const o = p.img || DEF[p.cat] || { t: 'case', c: '#111827', a: '#DC2626' };
    return (R[o.t] || R.case)(o);
  };
  B.catArtOf = id => (R[(DEF[id] || {}).t] || R.case)(DEF[id] || {});
  /* ---------- Categoriebeelden (composities zoals in een productfoto) ---------- */
  const GOLD = { barrel: '#C9A24A', ring: '#2A1E06', shaft: '#0F1115' };
  const flightShape = 'M100 28 L168 70 L160 150 L100 176 L40 150 L32 70 Z';
  B.catArt = id => {
    if (id === 'dartpijlen') {
      const fl = ['#DC2626', '#B91C1C', '#141518', '#1F2125', '#9CA3AF', '#3B82F6'];
      return wrap(fl.map((c, i) => { const a = -24 + i * 9.6, x = 52 + i * 19; return `<g transform="translate(${x} 104) rotate(${-90 + a * .35}) scale(.66)">${B.dartG({ ...GOLD, flight: c })}</g>`; }).join(''));
    }
    if (id === 'flights') {
      const f = (c1, c2, tr) => `<g transform="${tr}"><path d="${flightShape}" fill="${c1}" stroke="rgba(255,255,255,.25)" stroke-width="2"/><path d="M60 60 C90 110 110 120 150 150" stroke="${c2}" stroke-width="8" fill="none" opacity=".7"/><path d="M100 28V176" stroke="#000" stroke-opacity=".35" stroke-width="2"/></g>`;
      return wrap(`${f('#1D4ED8', '#60A5FA', 'translate(8 26) rotate(-24 100 100) scale(.62)')}${f('#B91C1C', '#111', 'translate(66 26) rotate(24 100 100) scale(.62)')}
        <g transform="translate(37 14) scale(.63)"><clipPath id="cfb"><path d="${flightShape}"/></clipPath><path d="${flightShape}" fill="#0B0C0E"/><g clip-path="url(#cfb)"><g transform="translate(100 102) scale(.36)">${B.boardG({ nums: false })}</g></g><path d="${flightShape}" fill="none" stroke="#F5B82E" stroke-width="3"/></g>`);
    }
    if (id === 'shafts') {
      const one = (x, c, a) => `<g transform="translate(${x} 100) rotate(32)"><rect x="-6.5" y="-74" width="13" height="124" rx="3" fill="${c}"/><rect x="-6.5" y="-74" width="13" height="124" rx="3" fill="url(#sh2)"/><rect x="-8" y="-80" width="16" height="12" rx="2" fill="${a}"/><rect x="-1" y="-82" width="2" height="16" fill="#0F1115"/><rect x="-3.4" y="50" width="6.8" height="22" fill="#B8BEC7"/></g>`;
      return wrap(`<defs><linearGradient id="sh2" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset=".4" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs>
        ${one(48, '#16171A', '#2A2D33')}${one(84, '#DC2626', '#991B1B')}${one(120, '#2563EB', '#1E3A8A')}${one(156, '#CBD5E1', '#94A3B8')}`);
    }
    if (id === 'dartborden') return wrap(`<g transform="translate(62 102) scale(.3)">${B.boardG()}</g><g transform="translate(140 102) scale(.3)">${B.boardG()}</g>`);
    return wrap(`<g transform="rotate(-8 80 110)"><rect x="18" y="66" width="106" height="78" rx="14" fill="#141518" stroke="#3A3C42" stroke-width="2"/><rect x="18" y="100" width="106" height="5" fill="#2A2D33"/><path d="M58 66V56a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v10" fill="none" stroke="#3A3C42" stroke-width="5"/><circle cx="71" cy="124" r="7" fill="none" stroke="#F5B82E" stroke-width="2.5"/></g>
      <circle cx="146" cy="118" r="34" fill="none" stroke="#DC2626" stroke-width="16"/><circle cx="146" cy="118" r="34" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2"/>
      <g transform="translate(96 150) rotate(-18) scale(.36)">${B.dartG({ barrel: '#E5E7EB', ring: '#6B7280', flight: '#111', shaft: '#111' })}</g>`);
  };

  /* ---------- Logo: bord met gouden rand en pijl ---------- */
  B.logo = `<svg viewBox="-230 -230 460 460" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".5" stop-color="#D8961D"/><stop offset="1" stop-color="#FFE08A"/></linearGradient></defs>
    <circle r="222" fill="#000"/><circle r="214" fill="none" stroke="url(#lg)" stroke-width="18"/><g transform="scale(.96)">${B.boardG({ nums: false })}</g>
    <g transform="translate(-2 -4) rotate(-135) scale(1.55,1.25) translate(120 0)">${B.dartG({ barrel: '#E7B53C', ring: '#2A1E06', flight: '#F5B82E', shaft: '#111' })}</g></svg>`;
  B.logoHtml = () => `${B.logo}<span class="wm"><b>Bullseye<span>180</span></b></span>`;

  /* ---------- Gouden trofee voor de toernooibanner ---------- */
  B.trophy = `<svg class="cup" viewBox="0 0 92 110" aria-hidden="true"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#9A6A10"/><stop offset=".35" stop-color="#FFE39A"/><stop offset=".6" stop-color="#F2B530"/><stop offset="1" stop-color="#8A5C0C"/></linearGradient></defs>
    <path d="M22 10h48v20c0 16-10 30-24 30S22 46 22 30z" fill="url(#tg)"/><path d="M22 16H8v6c0 12 8 20 18 21M70 16h14v6c0 12-8 20-18 21" fill="none" stroke="url(#tg)" stroke-width="5"/>
    <rect x="40" y="58" width="12" height="18" fill="url(#tg)"/><path d="M28 78h36l4 14H24z" fill="url(#tg)"/><rect x="18" y="92" width="56" height="12" rx="2" fill="url(#tg)"/>
    <path d="m46 20 3.5 7 7.5 1-5.5 5.3 1.3 7.7L46 37.3 39.2 41l1.3-7.7L35 28l7.5-1z" fill="#FFF3CC" opacity=".85"/></svg>`;

  /* ---------- Bord met pijl voor de slogan-banner ---------- */
  B.promoBoard = () => `<svg class="pb" viewBox="-230 -230 460 460" aria-hidden="true"><circle r="222" fill="none" stroke="#F5B82E" stroke-width="5" opacity=".7"/>${B.boardG()}
    <g transform="translate(-6 -4) rotate(150) scale(1.15,.85) translate(120 0)">${B.dartG({ barrel: '#C9A24A', ring: '#2A1E06', flight: '#111', shaft: '#111' })}</g></svg>`;

  /* ---------- Podiumlicht en sfeer bovenop de hero-foto ---------- */
  B.heroFx = function () {
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let lights = '', bokeh = '';
    for (let i = 0; i < 9; i++) { const x = 120 + i * 105 + rnd() * 30, y = 40 + rnd() * 50; lights += `<circle cx="${x}" cy="${y}" r="${4 + rnd() * 4}" fill="#FFF4D6"/><circle cx="${x}" cy="${y}" r="26" fill="#F5B82E" opacity=".35" filter="url(#fb)"/><path d="M${x - 6} ${y} L${x - 120 + rnd() * 80} 700 L${x + 60 + rnd() * 80} 700 L${x + 6} ${y}Z" fill="url(#fbeam)" opacity="${.12 + rnd() * .14}"/>`; }
    for (let i = 0; i < 26; i++) bokeh += `<circle cx="${(rnd() * 900).toFixed(0)}" cy="${(420 + rnd() * 260).toFixed(0)}" r="${(3 + rnd() * 10).toFixed(1)}" fill="${rnd() > .5 ? '#F5B82E' : '#FFFFFF'}" opacity="${(.06 + rnd() * .16).toFixed(2)}"/>`;
    return `<svg viewBox="0 0 1600 700" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs>
      <linearGradient id="fbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD98A"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></linearGradient>
      <radialGradient id="fhaze" cx="420" cy="300" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F5B82E" stop-opacity=".16"/><stop offset="1" stop-color="#F5B82E" stop-opacity="0"/></radialGradient>
      <filter id="fb" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="10"/></filter><filter id="fk"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <rect width="1600" height="700" fill="url(#fhaze)"/>${lights}<g filter="url(#fk)">${bokeh}</g></svg>`;
  };
  /* Categoriebeelden voor alle categorieën */
  const catMain = B.catArt;
  B.catArt = id => ['dartpijlen', 'flights', 'shafts', 'dartborden', 'accessoires'].includes(id) ? catMain(id) : B.catArtOf(id);
})();
