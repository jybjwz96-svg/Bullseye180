/* ==========================================================
   Bullseye180.nl — productoverzicht
   Elk product linkt naar een zoekopdracht op bol.com en Amazon.nl.
   Nog zonder affiliate-code: voeg die later toe in B180.shops.
   ========================================================== */
window.B180 = window.B180 || {};

B180.shops = {
  bol: q => 'https://www.bol.com/nl/nl/s/?searchtext=' + encodeURIComponent(q),
  amazon: q => 'https://www.amazon.nl/s?k=' + encodeURIComponent(q)
};

B180.categories = [
  { id: 'dartpijlen',  name: 'Dartpijlen',  blurb: 'Signature-sets van de toppers' },
  { id: 'flights',     name: 'Flights',     blurb: 'Standard, slim en meer' },
  { id: 'shafts',      name: 'Shafts',      blurb: 'Nylon, aluminium en carbon' },
  { id: 'dartborden',  name: 'Dartborden',  blurb: 'Bristle borden van sisal' },
  { id: 'accessoires', name: 'Accessoires', blurb: 'Verlichting, cases en matten' }
];

/* q = zoekterm voor bol en Amazon; img = kleuren van de illustratie */
B180.products = [
  // Dartpijlen
  { id: 'target-littler', cat: 'dartpijlen', brand: 'Target', name: 'Luke Littler steeltip darts', type: 'Tungsten', player: 'Luke Littler', tag: 'WK-favoriet', q: 'Target Luke Littler steeltip darts',
    img: { t: 'dart', barrel: '#C9A24A', ring: '#14532D', flight: '#16A34A', shaft: '#0B0C0E' },
    desc: 'De signature-darts van de tweevoudig wereldkampioen. Verkrijgbaar in meerdere gewichten en uitvoeringen.' },
  { id: 'winmau-vangerwen', cat: 'dartpijlen', brand: 'Winmau', name: 'Michael van Gerwen darts', type: 'Tungsten', player: 'Michael van Gerwen', q: 'Winmau Michael van Gerwen darts',
    img: { t: 'dart', barrel: '#9AA3AD', ring: '#16A34A', flight: '#22C55E', shaft: '#0B0C0E' },
    desc: 'De sets van "Mighty Mike" in het kenmerkende groen. Een vaste keuze voor veel Nederlandse darters.' },
  { id: 'winmau-vanveen', cat: 'dartpijlen', brand: 'Winmau', name: 'Gian van Veen darts', type: 'Tungsten', player: 'Gian van Veen', tag: 'Nieuw', q: 'Winmau Gian van Veen darts',
    img: { t: 'dart', barrel: '#B8BEC7', ring: '#EA580C', flight: '#F97316', shaft: '#0B0C0E' },
    desc: 'De signature-darts van de nummer twee van de wereld en finalist van het vorige WK.' },
  { id: 'winmau-humphries', cat: 'dartpijlen', brand: 'Winmau', name: 'Luke Humphries darts', type: 'Tungsten', player: 'Luke Humphries', q: 'Winmau Luke Humphries darts',
    img: { t: 'dart', barrel: '#6B7280', ring: '#2563EB', flight: '#1D4ED8', shaft: '#0B0C0E' },
    desc: 'De nieuwe range van "Cool Hand Luke", die hij zelf mee ontwierp.' },
  { id: 'reddragon-price', cat: 'dartpijlen', brand: 'Red Dragon', name: 'Gerwyn Price darts', type: 'Tungsten', player: 'Gerwyn Price', q: 'Red Dragon Gerwyn Price darts',
    img: { t: 'dart', barrel: '#4B5563', ring: '#DC2626', flight: '#B91C1C', shaft: '#0B0C0E' },
    desc: 'Signature-darts van "The Iceman", de wereldkampioen van 2021.' },
  { id: 'target-power9five', cat: 'dartpijlen', brand: 'Target', name: 'Phil Taylor Power 9Five', type: 'Tungsten', player: 'Phil Taylor', q: 'Target Power 9Five darts',
    img: { t: 'dart', barrel: '#9CA3AF', ring: '#111827', flight: '#111827', shaft: '#9CA3AF' },
    desc: 'De klassieke serie van zestienvoudig wereldkampioen Phil "The Power" Taylor.' },
  { id: 'harrows-supergrip', cat: 'dartpijlen', brand: 'Harrows', name: 'Supergrip steeltip darts', type: 'Tungsten', q: 'Harrows Supergrip darts',
    img: { t: 'dart', barrel: '#A8A29E', ring: '#DC2626', flight: '#DC2626', shaft: '#111' },
    desc: 'Populaire allround-set met veel grip. Een goede stap voor wie van messing naar tungsten gaat.' },
  { id: 'unicorn-anderson', cat: 'dartpijlen', brand: 'Unicorn', name: 'Gary Anderson darts', type: 'Tungsten', player: 'Gary Anderson', q: 'Unicorn Gary Anderson darts',
    img: { t: 'dart', barrel: '#CBD5E1', ring: '#1E3A8A', flight: '#1E40AF', shaft: '#0B0C0E' },
    desc: 'De sets van "The Flying Scotsman", tweevoudig PDC-wereldkampioen.' },

  // Flights
  { id: 'harrows-marathon', cat: 'flights', brand: 'Harrows', name: 'Marathon flights', type: 'Polyester', q: 'Harrows Marathon flights',
    img: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'std' },
    desc: 'Extra stevige flights die lang meegaan, ook bij strakke groeperingen.' },
  { id: 'target-proultra', cat: 'flights', brand: 'Target', name: 'Pro Ultra flights', type: 'Polyester', q: 'Target Pro Ultra flights',
    img: { t: 'flight', c1: '#111827', c2: '#16A34A', shape: 'kite' },
    desc: 'Populaire flights in veel vormen en kleuren.' },
  { id: 'winmau-prism', cat: 'flights', brand: 'Winmau', name: 'Prism Alpha flights', type: 'Polyester', q: 'Winmau Prism Alpha flights',
    img: { t: 'flight', c1: '#16A34A', c2: '#F8FAFC', shape: 'std' },
    desc: 'Dikke, duurzame flights van Winmau in diverse designs.' },
  { id: 'reddragon-hardcore', cat: 'flights', brand: 'Red Dragon', name: 'Hardcore flights', type: 'Polyester', q: 'Red Dragon Hardcore flights',
    img: { t: 'flight', c1: '#7F1D1D', c2: '#F87171', shape: 'slim' },
    desc: 'Robuuste flights in standaard- en slimvorm.' },

  // Shafts
  { id: 'target-progrip', cat: 'shafts', brand: 'Target', name: 'Pro Grip shafts', type: 'Nylon', q: 'Target Pro Grip shafts',
    img: { t: 'shaft', c: '#111827', a: '#16A34A' },
    desc: 'Sterke polycarbonaat shafts die niet snel losdraaien.' },
  { id: 'harrows-supergrip-shafts', cat: 'shafts', brand: 'Harrows', name: 'Supergrip shafts', type: 'Nylon', q: 'Harrows Supergrip shafts',
    img: { t: 'shaft', c: '#DC2626', a: '#E5E7EB' },
    desc: 'Betaalbare shafts in meerdere lengtes en kleuren.' },
  { id: 'reddragon-nitrotech', cat: 'shafts', brand: 'Red Dragon', name: 'Nitrotech shafts', type: 'Aluminium', q: 'Red Dragon Nitrotech shafts',
    img: { t: 'shaft', c: '#9CA3AF', a: '#DC2626' },
    desc: 'Aluminium shafts met een harde coating.' },
  { id: 'winmau-vecta', cat: 'shafts', brand: 'Winmau', name: 'Vecta shafts', type: 'Composiet', q: 'Winmau Vecta shafts',
    img: { t: 'shaft', c: '#14532D', a: '#22C55E' },
    desc: 'Composiet shafts van Winmau: licht en stevig.' },

  // Dartborden
  { id: 'winmau-blade6', cat: 'dartborden', brand: 'Winmau', name: 'Blade 6 dartbord', type: 'Sisal', tag: 'Toernooibord', q: 'Winmau Blade 6 dartbord',
    img: { t: 'board' },
    desc: 'Het bekende toernooibord van Winmau, met dunne spider voor minder bounce-outs.' },
  { id: 'winmau-blade6-triple', cat: 'dartborden', brand: 'Winmau', name: 'Blade 6 Triple Core', type: 'Sisal', q: 'Winmau Blade 6 Triple Core dartbord',
    img: { t: 'board' },
    desc: 'Variant van de Blade 6 met een extra dichte kern voor een langere levensduur.' },
  { id: 'unicorn-eclipse', cat: 'dartborden', brand: 'Unicorn', name: 'Eclipse Pro 2 dartbord', type: 'Sisal', q: 'Unicorn Eclipse Pro 2 dartbord',
    img: { t: 'board' },
    desc: 'Professioneel bristle bord van Unicorn met dunne bedrading.' },
  { id: 'target-protour', cat: 'dartborden', brand: 'Target', name: 'Pro Tour dartbord', type: 'Sisal', q: 'Target Pro Tour dartbord',
    img: { t: 'board' },
    desc: 'Degelijk sisal bord van Target voor thuis en in de club.' },

  // Accessoires
  { id: 'target-corona', cat: 'accessoires', brand: 'Target', name: 'Corona Vision LED-verlichting', type: 'Verlichting', q: 'Target Corona Vision dartbord verlichting',
    img: { t: 'led' },
    desc: 'Ringverlichting rond je bord voor schaduwvrij darten.' },
  { id: 'winmau-plasma', cat: 'accessoires', brand: 'Winmau', name: 'Plasma dartbordverlichting', type: 'Verlichting', q: 'Winmau Plasma dartbord verlichting',
    img: { t: 'led' },
    desc: 'LED-verlichting van Winmau die om het bord heen valt.' },
  { id: 'dartmat', cat: 'accessoires', brand: 'Diverse merken', name: 'Dartmat met oche', type: 'Rubber', q: 'dartmat met oche',
    img: { t: 'mat' },
    desc: 'Beschermt je vloer en geeft meteen de juiste werpafstand aan.' },
  { id: 'dartcase', cat: 'accessoires', brand: 'Diverse merken', name: 'Dartcase', type: 'Case', q: 'dartcase darts etui',
    img: { t: 'case', c: '#111827', a: '#DC2626' },
    desc: 'Bewaar je pijlen, flights en shafts veilig onderweg.' },
  { id: 'scorebord', cat: 'accessoires', brand: 'Diverse merken', name: 'Krijtscorebord', type: 'Scorebord', q: 'darts scorebord krijt',
    img: { t: 'score' },
    desc: 'Klassiek krijtbord voor 501 en cricket.' }
];
