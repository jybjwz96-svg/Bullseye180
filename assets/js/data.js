/* ==========================================================
   Bullseye180.nl — productoverzicht
   Elk product linkt naar een zoekopdracht op bol.com en Amazon.nl.
   Partnercodes (affiliate) vul je in via assets/js/partners.js.
   Eigen productfoto? Zet `foto: 'assets/img/producten/naam.jpg'`
   (of een toegestane URL uit een partnerfeed) bij het product.
   ========================================================== */
window.B180 = window.B180 || {};

/* Links naar de winkels. Partnercodes staan in assets/js/partners.js */
B180.shops = {
  /* Elke bol-URL (zoekpagina of productpagina) via je partnercode */
  bolLink: (url, name) => {
    const id = ((B180.partners || {}).bol || {}).siteId;
    return id ? 'https://partner.bol.com/click/click?p=2&t=url&s=' + encodeURIComponent(id) + '&f=TXL&url=' + encodeURIComponent(url) + '&name=' + encodeURIComponent(name || '') : url;
  },
  bol: q => B180.shops.bolLink('https://www.bol.com/nl/nl/s/?searchtext=' + encodeURIComponent(q), q),
  amazon: q => {
    const tag = ((B180.partners || {}).amazon || {}).tag;
    return 'https://www.amazon.nl/s?k=' + encodeURIComponent(q) + (tag ? '&tag=' + encodeURIComponent(tag) : '');
  },
  extra: cat => ((B180.partners || {}).extra || []).filter(x => !x.cats || x.cats.includes(cat))
};

B180.groups = [
  { name: 'Darts & onderdelen', cats: ['dartpijlen', 'sets', 'softtip', 'flights', 'shafts', 'punten'] },
  { name: 'Borden & opstelling', cats: ['dartborden', 'elektronisch', 'cabinets', 'verlichting', 'matten'] },
  { name: 'Scoren & oefenen', cats: ['training', 'score', 'boeken', 'kids'] },
  { name: 'Kleding & cadeaus', cats: ['kleding', 'feest', 'cases', 'cadeaus'] }
];

B180.categories = [
  { id: 'dartpijlen', name: 'Dartpijlen', blurb: 'Van beginnersset tot spelersset', art: 'dart' },
  { id: 'sets', name: 'Complete sets', blurb: 'Starterspakketten en sets met bord', art: 'dart' },
  { id: 'flights', name: 'Flights', blurb: 'Standard, slim en bedrukt', art: 'flight' },
  { id: 'shafts', name: 'Shafts', blurb: 'Nylon, aluminium en carbon', art: 'shaft' },
  { id: 'dartborden', name: 'Dartborden', blurb: 'Bristle borden van sisal', art: 'board' },
  { id: 'accessoires', name: 'Accessoires', blurb: 'Alles rond je bord', art: 'case', hidden: true },
  { id: 'softtip', name: 'Softtip darts', blurb: 'Voor elektronische borden', art: 'softtip' },
  { id: 'punten', name: 'Punten & onderhoud', blurb: 'Punten, slijpers en tools', art: 'points' },
  { id: 'elektronisch', name: 'Elektronische borden', blurb: 'Automatisch scoren', art: 'eboard' },
  { id: 'cabinets', name: 'Cabinets & surrounds', blurb: 'Bescherm je muur in stijl', art: 'cabinet' },
  { id: 'verlichting', name: 'Verlichting', blurb: 'Schaduwvrij darten', art: 'led' },
  { id: 'matten', name: 'Matten & standaards', blurb: 'Oche, mat en statief', art: 'stand' },
  { id: 'training', name: 'Training & elektronica', blurb: 'Camerasystemen, scorers en oefenhulp', art: 'eboard' },
  { id: 'score', name: 'Scoreborden & blokken', blurb: 'Krijt, whiteboard en scoreblokken', art: 'pad' },
  { id: 'kleding', name: 'Shirts & kleding', blurb: 'Dartshirts, polo\'s en petten', art: 'shirt' },
  { id: 'feest', name: 'Ally Pally-feest', blurb: 'Verkleden en WK-sfeer thuis', art: 'party' },
  { id: 'cases', name: 'Cases & tassen', blurb: 'Je set veilig mee', art: 'case' },
  { id: 'cadeaus', name: 'Cadeaus & gadgets', blurb: 'Voor elke dartsfan', art: 'mug' },
  { id: 'boeken', name: 'Boeken & training', blurb: 'Leer van de besten', art: 'book' },
  { id: 'kids', name: 'Darts voor kinderen', blurb: 'Veilig beginnen', art: 'kids' }
].filter(c => !c.hidden);

/* Snelle notatie: [categorie, merk, naam, zoekterm, omschrijving, extra] */
const mk = (cat, brand, name, q, desc, x = {}) => ({ id: (brand === 'Diverse merken' ? '' : brand + '-') + name, cat, brand, name, q, desc, type: x.type || '', ...x });

B180.products = [
  // ---------- Dartpijlen ----------
  mk('dartpijlen', 'Target', 'Luke Littler steeltip darts', 'Target Luke Littler steeltip darts', 'De signature-darts van de tweevoudig wereldkampioen, in meerdere gewichten.', { type: 'Tungsten', player: 'Luke Littler', tag: 'WK-favoriet', img: { t: 'dart', barrel: '#C9A24A', ring: '#14532D', flight: '#16A34A', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Winmau', 'Michael van Gerwen darts', 'Winmau Michael van Gerwen darts', 'De sets van "Mighty Mike" in het kenmerkende groen.', { type: 'Tungsten', player: 'Michael van Gerwen', img: { t: 'dart', barrel: '#9AA3AD', ring: '#16A34A', flight: '#22C55E', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Winmau', 'Gian van Veen darts', 'Winmau Gian van Veen darts', 'De signature-darts van de nummer twee van de wereld.', { type: 'Tungsten', player: 'Gian van Veen', tag: 'Nieuw', img: { t: 'dart', barrel: '#B8BEC7', ring: '#EA580C', flight: '#F97316', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Winmau', 'Luke Humphries darts', 'Winmau Luke Humphries darts', 'De nieuwe range van "Cool Hand Luke", die hij zelf mee ontwierp.', { type: 'Tungsten', player: 'Luke Humphries', img: { t: 'dart', barrel: '#6B7280', ring: '#2563EB', flight: '#1D4ED8', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Red Dragon', 'Gerwyn Price darts', 'Red Dragon Gerwyn Price darts', 'Signature-darts van "The Iceman", wereldkampioen in 2021.', { type: 'Tungsten', player: 'Gerwyn Price', img: { t: 'dart', barrel: '#4B5563', ring: '#DC2626', flight: '#B91C1C', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Red Dragon', 'Peter Wright Snakebite darts', 'Red Dragon Peter Wright Snakebite darts', 'De kleurrijke sets van "Snakebite", tweevoudig wereldkampioen.', { type: 'Tungsten', player: 'Peter Wright', img: { t: 'dart', barrel: '#A3E635', ring: '#7C3AED', flight: '#22C55E', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Target', 'Phil Taylor Power 9Five', 'Target Power 9Five darts', 'De klassieke serie van zestienvoudig wereldkampioen Phil "The Power" Taylor.', { type: 'Tungsten', player: 'Phil Taylor', img: { t: 'dart', barrel: '#9CA3AF', ring: '#111827', flight: '#111827', shaft: '#9CA3AF' } }),
  mk('dartpijlen', 'Unicorn', 'Gary Anderson darts', 'Unicorn Gary Anderson darts', 'De sets van "The Flying Scotsman", tweevoudig PDC-wereldkampioen.', { type: 'Tungsten', player: 'Gary Anderson', img: { t: 'dart', barrel: '#CBD5E1', ring: '#1E3A8A', flight: '#1E40AF', shaft: '#0B0C0E' } }),
  mk('dartpijlen', 'Harrows', 'Supergrip steeltip darts', 'Harrows Supergrip darts', 'Populaire allround-set met veel grip.', { type: 'Tungsten', img: { t: 'dart', barrel: '#A8A29E', ring: '#DC2626', flight: '#DC2626', shaft: '#111' } }),
  mk('dartpijlen', 'Harrows', 'Club Brass darts', 'Harrows messing darts', 'Betaalbare messing darts voor de kroeg of als reserveset.', { type: 'Messing', img: { t: 'dart', barrel: '#D4A84B', ring: '#92400E', flight: '#111', shaft: '#E5E7EB' } }),
  mk('dartpijlen', 'Diverse merken', '90% tungsten darts 22 gram', 'tungsten darts 22 gram 90%', 'Veel keus in slanke 90% tungsten sets rond de 22 gram.', { type: 'Tungsten', img: { t: 'dart', barrel: '#6B7280', ring: '#DC2626', flight: '#111', shaft: '#0B0C0E' } }),

  // ---------- Softtip ----------
  mk('softtip', 'Target', 'Softtip darts', 'Target softtip darts', 'Lichte darts met kunststof punten voor elektronische borden.', { type: 'Softtip' }),
  mk('softtip', 'Winmau', 'Softtip darts', 'Winmau softtip darts', 'Softtip-sets van Winmau, ook in spelersuitvoering.', { type: 'Softtip', img: { t: 'softtip', c: '#16A34A' } }),
  mk('softtip', 'Diverse merken', 'Softtip punten (100 stuks)', 'softtip punten 2BA', 'Reservepunten voor softtip darts. Altijd handig om op voorraad te hebben.', { type: 'Punten', img: { t: 'points', c: '#DC2626' } }),
  mk('softtip', 'Diverse merken', 'Softtip darts set voor beginners', 'softtip darts set', 'Complete instapset voor het elektronische bord.', { type: 'Softtip', img: { t: 'softtip', c: '#2563EB' } }),

  // ---------- Flights ----------
  mk('flights', 'Harrows', 'Marathon flights', 'Harrows Marathon flights', 'Extra stevige flights die lang meegaan.', { type: 'Polyester', img: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'std' } }),
  mk('flights', 'Target', 'Pro Ultra flights', 'Target Pro Ultra flights', 'Populaire flights in veel vormen en kleuren.', { type: 'Polyester', img: { t: 'flight', c1: '#111827', c2: '#16A34A', shape: 'kite' } }),
  mk('flights', 'Winmau', 'Prism Alpha flights', 'Winmau Prism Alpha flights', 'Dikke, duurzame flights van Winmau.', { type: 'Polyester', img: { t: 'flight', c1: '#16A34A', c2: '#F8FAFC', shape: 'std' } }),
  mk('flights', 'Red Dragon', 'Hardcore flights', 'Red Dragon Hardcore flights', 'Robuuste flights in standaard- en slimvorm.', { type: 'Polyester', img: { t: 'flight', c1: '#7F1D1D', c2: '#F87171', shape: 'slim' } }),
  mk('flights', 'Diverse merken', 'Flights met eigen tekst of foto', 'darts flights bedrukken eigen tekst', 'Laat je naam, teamlogo of foto op je flights drukken.', { type: 'Bedrukt', tag: 'Uniek', img: { t: 'flight', c1: '#F5B82E', c2: '#111', shape: 'std' } }),
  mk('flights', 'Diverse merken', 'Flight protectors', 'darts flight protector', 'Beschermt de achterkant van je flights tegen inslagen.', { type: 'Accessoire', img: { t: 'flight', c1: '#374151', c2: '#9CA3AF', shape: 'slim' } }),

  // ---------- Shafts ----------
  mk('shafts', 'Target', 'Pro Grip shafts', 'Target Pro Grip shafts', 'Sterke shafts die niet snel losdraaien.', { type: 'Nylon', img: { t: 'shaft', c: '#111827', a: '#16A34A' } }),
  mk('shafts', 'Harrows', 'Supergrip shafts', 'Harrows Supergrip shafts', 'Betaalbare shafts in meerdere lengtes en kleuren.', { type: 'Nylon', img: { t: 'shaft', c: '#DC2626', a: '#E5E7EB' } }),
  mk('shafts', 'Red Dragon', 'Nitrotech shafts', 'Red Dragon Nitrotech shafts', 'Aluminium shafts met een harde coating.', { type: 'Aluminium', img: { t: 'shaft', c: '#9CA3AF', a: '#DC2626' } }),
  mk('shafts', 'Winmau', 'Vecta shafts', 'Winmau Vecta shafts', 'Composiet shafts van Winmau: licht en stevig.', { type: 'Composiet', img: { t: 'shaft', c: '#14532D', a: '#22C55E' } }),
  mk('shafts', 'Diverse merken', 'Carbon shafts', 'carbon darts shafts', 'Lichte, buigzame carbon shafts.', { type: 'Carbon', img: { t: 'shaft', c: '#1F2937', a: '#F5B82E' } }),

  // ---------- Punten & onderhoud ----------
  mk('punten', 'Diverse merken', 'Steeltip vervangpunten', 'darts steeltip punten vervangen', 'Nieuwe punten voor je tungsten set, met of zonder grip.', { type: 'Punten' }),
  mk('punten', 'Diverse merken', 'Puntenslijper', 'darts puntenslijper', 'Houd je punten scherp en grijpvast.', { type: 'Onderhoud', img: { t: 'sharp' } }),
  mk('punten', 'Diverse merken', 'Darts tool (puntentrekker)', 'darts tool point remover', 'Om punten te verwisselen en vastzittende shafts los te krijgen.', { type: 'Onderhoud', img: { t: 'points', c: '#F5B82E' } }),
  mk('punten', 'Diverse merken', 'O-ringen voor shafts', 'darts o-ringen shafts', 'Voorkomt dat je shafts losdraaien tijdens het gooien.', { type: 'Onderhoud', img: { t: 'points', c: '#16A34A' } }),

  // ---------- Dartborden ----------
  mk('dartborden', 'Winmau', 'Blade 6 dartbord', 'Winmau Blade 6 dartbord', 'Het bekende toernooibord, met dunne spider voor minder bounce-outs.', { type: 'Sisal', tag: 'Toernooibord', img: { t: 'board' } }),
  mk('dartborden', 'Winmau', 'Blade 6 Triple Core', 'Winmau Blade 6 Triple Core dartbord', 'Variant met een extra dichte kern voor een langere levensduur.', { type: 'Sisal', img: { t: 'board' } }),
  mk('dartborden', 'Winmau', 'Blade 6 Dual Core', 'Winmau Blade 6 Dual Core dartbord', 'Twee lagen sisal voor betere grip van je pijlen.', { type: 'Sisal', img: { t: 'board' } }),
  mk('dartborden', 'Unicorn', 'Eclipse Pro 2 dartbord', 'Unicorn Eclipse Pro 2 dartbord', 'Professioneel bristle bord met dunne bedrading.', { type: 'Sisal', img: { t: 'board' } }),
  mk('dartborden', 'Target', 'Pro Tour dartbord', 'Target Pro Tour dartbord', 'Degelijk sisal bord voor thuis en in de club.', { type: 'Sisal', img: { t: 'board' } }),
  mk('dartborden', 'Harrows', 'Dartbord', 'Harrows dartbord sisal', 'Sisal borden van Harrows in verschillende prijsklassen.', { type: 'Sisal', img: { t: 'board' } }),

  // ---------- Elektronisch ----------
  mk('elektronisch', 'Diverse merken', 'Elektronisch dartbord met display', 'elektronisch dartbord', 'Houdt automatisch de score bij, met tientallen spellen.', { type: 'Elektronisch' }),
  mk('elektronisch', 'Granboard', 'Smart dartbord met app', 'Granboard dartbord', 'Speel online tegen anderen via de app.', { type: 'Elektronisch', tag: 'Online spelen' }),
  mk('elektronisch', 'Diverse merken', 'Elektronisch dartbord met cabinet', 'elektronisch dartbord cabinet', 'Bord en kast in één, ideaal voor de mancave.', { type: 'Elektronisch' }),

  // ---------- Cabinets & surrounds ----------
  mk('cabinets', 'Diverse merken', 'Houten dartbord cabinet', 'dartbord cabinet hout', 'Een kast met deurtjes rond je bord, vaak met krijtbord erin.', { type: 'Cabinet' }),
  mk('cabinets', 'Winmau', 'Dartbord surround', 'Winmau dartbord surround', 'Ring om je bord die je muur en pijlen beschermt.', { type: 'Surround', img: { t: 'led', off: true } }),
  mk('cabinets', 'Diverse merken', 'Complete dartset met cabinet', 'dartbord set compleet cabinet pijlen', 'Bord, kast en pijlen in één pakket. Direct beginnen.', { type: 'Set', tag: 'Compleet' }),
  mk('cabinets', 'Diverse merken', 'Muurbescherming', 'dartbord muurbescherming', 'Bescherm je muur tegen missers buiten het bord.', { type: 'Bescherming' }),

  // ---------- Verlichting ----------
  mk('verlichting', 'Target', 'Corona Vision LED-verlichting', 'Target Corona Vision dartbord verlichting', 'Ringverlichting rond je bord voor schaduwvrij darten.', { type: 'LED-ring' }),
  mk('verlichting', 'Winmau', 'Plasma dartbordverlichting', 'Winmau Plasma dartbord verlichting', 'LED-verlichting die om het bord heen valt.', { type: 'LED-ring' }),
  mk('verlichting', 'Diverse merken', 'LED-ring voor dartbord', 'dartbord verlichting led ring', 'Betaalbare LED-ringen in allerlei uitvoeringen.', { type: 'LED-ring' }),
  mk('verlichting', 'Diverse merken', 'Dartbord spot', 'dartbord lamp spot', 'Losse spot boven je bord.', { type: 'Spot' }),

  // ---------- Matten & standaards ----------
  mk('matten', 'Diverse merken', 'Dartmat met oche', 'dartmat met oche', 'Beschermt je vloer en geeft meteen de juiste werpafstand aan.', { type: 'Mat', img: { t: 'mat' } }),
  mk('matten', 'Diverse merken', 'Mobiele dartstandaard', 'dartbord standaard verrijdbaar', 'Darten zonder te boren: zet je bord op een standaard.', { type: 'Standaard', tag: 'Zonder boren' }),
  mk('matten', 'Diverse merken', 'Oche-lijn sticker', 'darts oche sticker werplijn', 'Werplijn om op de vloer te plakken.', { type: 'Oche', img: { t: 'mat' } }),

  // ---------- Scoren ----------
  mk('score', 'Diverse merken', 'Darts scoreblok', 'darts scoreblok', 'Schrijfblokken met kolommen voor 501 en andere spellen.', { type: 'Schrijfblok', tag: 'Populair' }),
  mk('score', 'Diverse merken', 'Scorekaarten 501', 'darts scorekaarten 501', 'Losse scorekaarten voor competitie en toernooien.', { type: 'Schrijfblok' }),
  mk('score', 'Diverse merken', 'Krijtscorebord', 'darts scorebord krijt', 'Klassiek krijtbord voor 501 en cricket.', { type: 'Krijtbord', img: { t: 'score' } }),
  mk('score', 'Diverse merken', 'Whiteboard scorebord', 'darts whiteboard scorebord', 'Uitwisbaar scorebord met stiften, zonder krijtstof.', { type: 'Whiteboard', img: { t: 'score', w: true } }),
  mk('score', 'Diverse merken', 'Elektronisch scorebord', 'elektronisch darts scorebord', 'Digitaal scorebord dat zelf aftelt.', { type: 'Elektronisch' }),
  mk('score', 'Diverse merken', 'Checkout-tabel poster', 'darts checkout poster', 'Alle finishes van 170 tot 2 aan de muur.', { type: 'Poster' }),
  mk('score', 'Diverse merken', 'Krijt en stiften', 'krijt voor krijtbord', 'Voorraad voor je scorebord.', { type: 'Toebehoren' }),

  // ---------- Kleding ----------
  mk('kleding', 'Diverse merken', 'Dartshirt heren', 'darts shirt heren', 'Sportieve dartshirts in de stijl van de profs.', { type: 'Shirt', img: { t: 'shirt', c: '#111827', a: '#DC2626' } }),
  mk('kleding', 'Diverse merken', 'Dartshirt dames', 'darts shirt dames', 'Dartshirts in dameslijn.', { type: 'Shirt', img: { t: 'shirt', c: '#14532D', a: '#F5B82E' } }),
  mk('kleding', 'Diverse merken', 'Darts polo', 'darts polo shirt', 'Nette polo voor competitie of toernooi.', { type: 'Polo', img: { t: 'shirt', c: '#1E3A8A', a: '#F8FAFC', polo: true } }),
  mk('kleding', 'Diverse merken', 'Teamshirts laten bedrukken', 'darts teamshirt bedrukken', 'Zet je teamnaam en bijnamen op de rug.', { type: 'Teamshirt', tag: 'Voor teams', img: { t: 'shirt', c: '#7F1D1D', a: '#F5B82E' } }),
  mk('kleding', 'Diverse merken', 'Grappig darts T-shirt', 'darts t-shirt grappig', 'Voor op de dartsavond of als cadeau.', { type: 'T-shirt', img: { t: 'shirt', c: '#F5B82E', a: '#111' } }),
  mk('kleding', 'Diverse merken', 'Darts hoodie', 'darts hoodie', 'Lekker warm in de kroeg of op de tribune.', { type: 'Hoodie', img: { t: 'shirt', c: '#1F2937', a: '#16A34A', hood: true } }),
  mk('kleding', 'Diverse merken', 'Darts pet', 'darts pet cap', 'Petten met dartsprint.', { type: 'Pet', img: { t: 'cap' } }),

  // ---------- Ally Pally-feest ----------
  mk('feest', 'Diverse merken', 'Opblaasbaar kostuum', 'opblaasbaar kostuum volwassenen', 'Het echte Ally Pally-gevoel: hoe gekker, hoe beter.', { type: 'Verkleden', tag: 'WK-sfeer' }),
  mk('feest', 'Diverse merken', 'Verkleedpak heren', 'verkleedkleding heren', 'Superhelden, bananen of kerstmannen: kies je outfit voor de WK-avond.', { type: 'Verkleden' }),
  mk('feest', 'Diverse merken', '180-bordjes voor supporters', 'darts 180 bord supporter', 'Houd ze omhoog bij elke maximum.', { type: 'Supporter' }),
  mk('feest', 'Diverse merken', 'Darts feestversiering', 'darts feest versiering', 'Slingers, ballonnen en meer voor een dartsfeest.', { type: 'Versiering' }),
  mk('feest', 'Diverse merken', 'Kerstmuts met lampjes', 'kerstmuts met lampjes', 'Onmisbaar tijdens het WK rond de kerst.', { type: 'Verkleden' }),

  // ---------- Cases & tassen ----------
  mk('cases', 'Diverse merken', 'Dartcase', 'dartcase darts etui', 'Bewaar je pijlen, flights en shafts veilig onderweg.', { type: 'Case', img: { t: 'case', c: '#111827', a: '#DC2626' } }),
  mk('cases', 'Diverse merken', 'Darts koffer', 'darts koffer', 'Ruime koffer voor meerdere sets en accessoires.', { type: 'Koffer', img: { t: 'case', c: '#1F2937', a: '#F5B82E' } }),
  mk('cases', 'Diverse merken', 'Darts wallet', 'darts wallet', 'Plat etui dat in je jaszak past.', { type: 'Wallet', img: { t: 'case', c: '#14532D', a: '#22C55E' } }),
  mk('cases', 'Diverse merken', 'Darts rugzak', 'darts tas rugzak', 'Neem je spullen mee naar de club.', { type: 'Tas' }),

  // ---------- Cadeaus ----------
  mk('cadeaus', 'Diverse merken', 'Darts mok', 'darts mok', 'Je koffie in dartsstijl.', { type: 'Mok' }),
  mk('cadeaus', 'Diverse merken', 'Dartbord klok', 'dartbord klok', 'Wandklok in de vorm van een dartbord.', { type: 'Klok', img: { t: 'clock' } }),
  mk('cadeaus', 'Diverse merken', 'Darts bierglas', 'darts bierglas', 'Proost op je volgende 180.', { type: 'Glas', img: { t: 'mug', glass: true } }),
  mk('cadeaus', 'Diverse merken', 'Darts sleutelhanger', 'darts sleutelhanger', 'Kleine pijl of mini-dartbord aan je sleutels.', { type: 'Gadget' }),
  mk('cadeaus', 'Diverse merken', 'Darts trofee', 'darts trofee', 'Prijzen voor je eigen toernooi of competitie.', { type: 'Trofee', img: { t: 'cup' } }),
  mk('cadeaus', 'Diverse merken', 'Darts medailles', 'darts medaille', 'Medailles voor winnaars en kampioenen.', { type: 'Trofee', img: { t: 'cup', medal: true } }),
  mk('cadeaus', 'Diverse merken', 'Darts cadeaupakket', 'darts cadeau', 'Leuke cadeaus voor elke dartsliefhebber.', { type: 'Cadeau', tag: 'Cadeautip' }),

  // ---------- Boeken & training ----------
  mk('boeken', 'Diverse merken', 'Boeken over darts', 'darts boek', 'Biografieën en verhalen uit de dartswereld.', { type: 'Boek' }),
  mk('boeken', 'Diverse merken', 'Phil Taylor boek', 'Phil Taylor boek', 'Het verhaal van de grootste darter aller tijden.', { type: 'Boek', player: 'Phil Taylor' }),
  mk('boeken', 'Diverse merken', 'Darts trainingsboek', 'darts training boek', 'Oefeningen en tips om beter te worden.', { type: 'Training' }),
  mk('boeken', 'Diverse merken', 'Oefenring voor de triple', 'darts oefenring', 'Ring die het bord verkleint: dwingt je om precies te gooien.', { type: 'Training', img: { t: 'led', off: true } }),

  // ---------- Kinderen ----------
  mk('kids', 'Diverse merken', 'Magnetisch dartbord', 'magnetisch dartbord kinderen', 'Veilig darten met magnetische pijlen.', { type: 'Magnetisch', tag: 'Veilig' }),
  mk('kids', 'Diverse merken', 'Klittenband dartbord', 'klittenband dartbord', 'Ballen die blijven plakken: leuk voor de kleinsten.', { type: 'Klittenband', img: { t: 'kids', alt: true } }),
  mk('kids', 'Diverse merken', 'Elektronisch dartbord voor kinderen', 'elektronisch dartbord kinderen', 'Softtip-bord met geluidjes en automatische score.', { type: 'Elektronisch', img: { t: 'eboard' } }),
  mk('kids', 'Diverse merken', 'Dartpijlen voor kinderen', 'dartpijlen kinderen', 'Lichte sets voor jonge darters.', { type: 'Softtip', img: { t: 'softtip', c: '#F59E0B' } }),
  // ---------- Gewone dartproducten voor elke darter (dec 2026) ----------
  mk('dartpijlen', "Diverse merken", "Tungsten darts 18 gram", "tungsten darts 18 gram steeltip", "Lichte set voor spelers met een snelle, vlotte worp.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#2563EB', flight: '#1D4ED8', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 20 gram", "tungsten darts 20 gram steeltip", "Een veelgekozen gewicht voor de gemiddelde darter.", { type: "Tungsten", img: { t: 'dart', barrel: '#A8A29E', ring: '#DC2626', flight: '#B91C1C', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 24 gram", "tungsten darts 24 gram steeltip", "Iets zwaarder, voor een rustige en rechte vlucht.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#16A34A', flight: '#15803D', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 26 gram", "tungsten darts 26 gram steeltip", "Zware set voor spelers die graag met kracht gooien.", { type: "Tungsten", img: { t: 'dart', barrel: '#4B5563', ring: '#F5B82E', flight: '#D97706', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Zware darts 28 gram", "darts 28 gram steeltip", "Extra zwaar, voor een stabiele worp met weinig kracht.", { type: "Tungsten", img: { t: 'dart', barrel: '#374151', ring: '#7C3AED', flight: '#6D28D9', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Lichte darts 16 gram", "darts 16 gram steeltip", "Lichte pijlen, prettig voor jongere of nieuwe spelers.", { type: "Tungsten", img: { t: 'dart', barrel: '#CBD5E1', ring: '#0EA5E9', flight: '#0284C7', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "80% tungsten darts", "80% tungsten darts steeltip", "Goede verhouding tussen prijs en dunne barrel.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#111827', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "95% tungsten darts", "95% tungsten darts steeltip", "Heel dunne barrels, zodat je pijlen dicht bij elkaar passen.", { type: "Tungsten", img: { t: 'dart', barrel: '#71717A', ring: '#DC2626', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Messing darts voor beginners", "messing darts steeltip beginners", "Betaalbare set om te ontdekken wat bij je past.", { type: "Messing", tag: 'Beginner', img: { t: 'dart', barrel: '#D4A73C', ring: '#DC2626', flight: '#DC2626', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Nikkel-zilver darts", "nikkel zilver darts steeltip", "Duurzamer dan messing en nog steeds voordelig.", { type: "Nikkel-zilver", img: { t: 'dart', barrel: '#D1D5DB', ring: '#16A34A', flight: '#16A34A', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Darts starterset", "darts starterset steeltip flights shafts", "Pijlen met extra flights, shafts en een etui: alles om te beginnen.", { type: "Set", tag: 'Beginner', img: { t: 'dart', barrel: '#C9A24A', ring: '#F5B82E', flight: '#16A34A', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Darts set 12 stuks", "darts set 12 stuks", "Vier sets van drie, handig voor café, club of feest.", { type: "Messing", img: { t: 'dart', barrel: '#D4A73C', ring: '#2563EB', flight: '#F59E0B', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Straight barrel darts", "straight barrel darts tungsten", "Rechte barrels met overal dezelfde grip.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#EA580C', flight: '#EA580C', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Torpedo darts", "torpedo darts tungsten", "Het gewicht zit voorin, voor een vlakke vlucht.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#22C55E', flight: '#22C55E', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Target", "Agora darts", "Target Agora darts", "Betaalbare tungsten-serie van Target in veel uitvoeringen.", { type: "Tungsten", img: { t: 'dart', barrel: '#A1A1AA', ring: '#0EA5E9', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Red Dragon", "Razor Edge darts", "Red Dragon Razor Edge darts", "Klassieker met scherpe grip, al jaren populair in clubs.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#DC2626', flight: '#DC2626', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Unicorn", "Core Plus darts", "Unicorn Core Plus darts", "Voordelige set van Unicorn, ook in messing.", { type: "Tungsten", img: { t: 'dart', barrel: '#CBD5E1', ring: '#7C3AED', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Winmau", "Firestorm darts", "Winmau Firestorm darts", "Felgekleurde sets met een sterke grip.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#F97316', flight: '#EA580C', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Harrows", "Silica darts", "Harrows Silica darts", "Tungsten-set met een grip die niet glipt.", { type: "Tungsten", img: { t: 'dart', barrel: '#71717A', ring: '#16A34A', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "One80", "Steeltip darts", "One80 steeltip darts", "Sets van het Oostenrijkse One80, voor club en thuis.", { type: "Tungsten", img: { t: 'dart', barrel: '#A8A29E', ring: '#2563EB', flight: '#2563EB', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Bull's", "Steeltip darts", "Bull's steeltip darts", "Duitse sets in elke prijsklasse.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#DC2626', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Datadart", "Steeltip darts", "Datadart steeltip darts", "Engelse sets met veel keuze in gewicht en vorm.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#F5B82E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('softtip', "Diverse merken", "Tungsten softtip darts 18 gram", "tungsten softtip darts 18 gram", "Een dunne tungsten-set voor elektronische borden.", { type: "Softtip", img: { t: 'softtip', c: '#2563EB' } }),
  mk('softtip', "Diverse merken", "Messing softtip darts", "messing softtip darts", "Voordelige softtip-set voor thuis en in het café.", { type: "Softtip", img: { t: 'softtip', c: '#F5B82E' } }),
  mk('softtip', "Harrows", "Softtip darts", "Harrows softtip darts", "Softtip-sets van Harrows in diverse gewichten.", { type: "Softtip", img: { t: 'softtip', c: '#DC2626' } }),
  mk('flights', "Diverse merken", "Standaard flights", "standaard flights darts set", "De bekende brede vorm, voor de meeste spelers een goede keuze.", { type: "Polyester", img: { t: 'flight', c1: '#16A34A', c2: '#111', shape: 'std' } }),
  mk('flights', "Diverse merken", "Slim flights", "slim flights darts", "Smalle flights voor een snellere vlucht en minder botsingen.", { type: "Polyester", img: { t: 'flight', c1: '#2563EB', c2: '#111', shape: 'kite' } }),
  mk('flights', "Diverse merken", "Flights assortiment", "flights assortiment darts", "Veel vormen en kleuren in één doos, handig om te testen.", { type: "Polyester", img: { t: 'flight', c1: '#F5B82E', c2: '#DC2626', shape: 'std' } }),
  mk('flights', "L-Style", "Champagne flights", "L-Style champagne flights", "Flights met vaste ring, die in één klik op de shaft vallen.", { type: "Kunststof", img: { t: 'flight', c1: '#111827', c2: '#F5B82E', shape: 'kite' } }),
  mk('flights', "Cosmo", "Fit Flight", "Cosmo Fit Flight", "Japanse flights die vast blijven zitten en lang meegaan.", { type: "Kunststof", img: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'std' } }),
  mk('shafts', "Diverse merken", "Aluminium shafts", "aluminium shafts darts", "Lichte metalen shafts in veel kleuren.", { type: "Aluminium", img: { t: 'shaft', c: '#9CA3AF', a: '#2563EB' } }),
  mk('shafts', "Diverse merken", "Spinning shafts", "spinning shafts darts", "Draaiende kop, zodat pijlen elkaar minder raken.", { type: "Aluminium", img: { t: 'shaft', c: '#D1D5DB', a: '#DC2626' } }),
  mk('shafts', "Diverse merken", "Shafts set kort, medium en lang", "darts shafts set lengtes", "Probeer verschillende lengtes en voel het verschil.", { type: "Nylon", img: { t: 'shaft', c: '#111827', a: '#F5B82E' } }),
  mk('shafts', "L-Style", "Carbon shafts", "L-Style carbon shafts", "Stevige shafts die goed samengaan met L-Style flights.", { type: "Carbon", img: { t: 'shaft', c: '#1F2937', a: '#16A34A' } }),
  mk('punten', "Diverse merken", "Grip wax voor darts", "darts grip wax vingers", "Meer grip op je vingers tijdens lange wedstrijden.", { type: "Onderhoud" }),
  mk('punten', "Diverse merken", "Darts weegschaal", "darts weegschaal digitaal", "Weeg je pijlen tot op de tiende gram.", { type: "Onderhoud" }),
  mk('punten', "Diverse merken", "Conversiepunten", "darts conversiepunten softtip steeltip", "Speel met dezelfde set op een sisal én een elektronisch bord.", { type: "Punten" }),
  mk('dartborden', "Diverse merken", "Dartbord voor beginners", "dartbord beginners sisal", "Voordelig sisal bord om thuis mee te starten.", { type: "Sisal", tag: 'Beginner', img: { t: 'board' } }),
  mk('dartborden', "Diverse merken", "Dartbord met pijlen", "dartbord set met pijlen", "Bord en twee sets pijlen in één doos.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "One80", "Dartbord", "One80 dartbord sisal", "Wedstrijdbord van One80 met dunne spider.", { type: "Sisal", img: { t: 'board' } }),
  mk('matten', "Diverse merken", "Rubberen dartmat", "rubberen dartmat", "Zware mat die blijft liggen en je vloer beschermt.", { type: "Mat", img: { t: 'mat' } }),
  mk('matten', "Diverse merken", "Opvouwbare dartbordstandaard", "dartbord standaard opvouwbaar", "Klap hem uit, hang je bord op en speel. Daarna klap je hem weer in.", { type: "Standaard" }),
  mk('score', "Diverse merken", "Darts scoreboek", "darts scoreboek", "Een boekje om je scores en gemiddelden per avond bij te houden.", { type: "Schrijfblok" }),
  mk('kleding', "Diverse merken", "Darts sokken", "darts sokken", "Grappige sokken met dartborden of 180-print.", { type: "Sokken" }),
  mk('kleding', "Diverse merken", "Dartshirt met eigen naam", "dartshirt bedrukken met naam", "Een shirt met je naam of bijnaam op de rug, net als de profs.", { type: "Shirt", img: { t: 'shirt', c: '#111827', a: '#F5B82E' } }),
  mk('kleding', "Diverse merken", "Dartshirt kinderen", "darts shirt kinderen", "Dartshirts in kindermaten.", { type: "Shirt", img: { t: 'shirt', c: '#1E3A8A', a: '#DC2626' } }),
  mk('cases', "Diverse merken", "Dartcase voor 2 sets", "dartcase 2 sets", "Ruimte voor twee sets plus losse flights en shafts.", { type: "Case", img: { t: 'case', c: '#14532D', a: '#F5B82E' } }),
  mk('cases', "Diverse merken", "Hardcase voor darts", "darts hardcase", "Harde schaal die je pijlen goed beschermt in je tas.", { type: "Case", img: { t: 'case', c: '#111827', a: '#9CA3AF' } }),
  mk('cadeaus', "Diverse merken", "Dartbord onderzetters", "dartbord onderzetters", "Onderzetters in de vorm van een dartbord.", { type: "Cadeau" }),
  mk('cadeaus', "Diverse merken", "Darts flesopener", "darts flesopener", "Flesopener in dartvorm, leuk voor de dartkamer.", { type: "Cadeau" }),
  mk('cadeaus', "Diverse merken", "Darts poster", "darts poster", "Een poster voor aan de muur van je dartkamer.", { type: "Cadeau" }),
  mk('boeken', "Diverse merken", "Darts oefenboek", "darts oefenboek training", "Oefeningen en schema’s om je scores en finishes te verbeteren.", { type: "Boek" }),
  mk('boeken', "Diverse merken", "Darts boek voor beginners", "darts boek beginners", "Uitleg over stand, worp, gewicht en spelregels.", { type: "Boek" }),
  mk('kids', "Diverse merken", "Kinderdarts set", "darts set kinderen messing", "Lichte messing pijlen voor jonge spelers, met begeleiding.", { type: "Kids" }),
  // ---------- Extra bol.com-artikelen (dec 2026) ----------
  mk('dartpijlen', "Target", "Rob Cross darts", "Target Rob Cross darts", "Sets van \"Voltage\", wereldkampioen in 2018.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#FACC15', flight: '#EAB308', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Target", "Nathan Aspinall darts", "Target Nathan Aspinall darts", "De sets van \"The Asp\".", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#DC2626', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Winmau", "Danny Noppert darts", "Winmau Danny Noppert darts", "De sets van de Friese \"Freeze\".", { type: "Tungsten", img: { t: 'dart', barrel: '#A1A1AA', ring: '#F97316', flight: '#F97316', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Harrows", "Dimitri Van den Bergh darts", "Harrows Dimitri Van den Bergh darts", "Signature-sets van \"The DreamMaker\".", { type: "Tungsten", img: { t: 'dart', barrel: '#CBD5E1', ring: '#7C3AED', flight: '#7C3AED', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Red Dragon", "Jonny Clayton darts", "Red Dragon Jonny Clayton darts", "De sets van \"The Ferret\".", { type: "Tungsten", img: { t: 'dart', barrel: '#4B5563', ring: '#16A34A', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Target", "Swiss Point darts", "Target Swiss Point darts", "Sets met verwisselbare Swiss punten.", { type: "Tungsten", img: { t: 'dart', barrel: '#71717A', ring: '#0EA5E9', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Winmau", "Blackout darts", "Winmau Blackout darts", "Zwart gecoate tungsten-set met veel grip.", { type: "Tungsten", img: { t: 'dart', barrel: '#1F2937', ring: '#DC2626', flight: '#DC2626', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Harrows", "Paragon darts", "Harrows Paragon darts", "Populaire 95% tungsten-serie.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#F5B82E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Unicorn", "Purist darts", "Unicorn Purist darts", "Strak, rustig ontwerp met fijne grip.", { type: "Tungsten", img: { t: 'dart', barrel: '#D1D5DB', ring: '#111827', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 22 gram met grip", "tungsten darts 22 gram grip", "Allrounder: het meest gekozen gewicht, met stevige grip.", { type: "Tungsten", tag: 'Populair', img: { t: 'dart', barrel: '#A8A29E', ring: '#2563EB', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 23 gram", "tungsten darts 23 gram", "Net iets zwaarder dan de standaard.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#22C55E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Barrels los (zonder shaft)", "dart barrels tungsten los", "Alleen barrels, zodat je zelf shafts en flights kiest.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#9CA3AF', flight: '#9CA3AF', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Darts cadeauset in doos", "darts cadeauset", "Mooi verpakte set, leuk als cadeau.", { type: "Set", img: { t: 'dart', barrel: '#C9A24A', ring: '#111827', flight: '#DC2626', shaft: '#0B0C0E' } }),
  mk('softtip', "Target", "Softtip set voor beginners", "Target softtip darts set beginners", "Softtip-set om mee te starten op een elektronisch bord.", { type: "Softtip", tag: 'Beginner', img: { t: 'softtip', c: '#16A34A' } }),
  mk('softtip', "Diverse merken", "Softtip darts 16 gram", "softtip darts 16 gram", "Lichte softtip-pijlen voor elektronische borden.", { type: "Softtip", img: { t: 'softtip', c: '#0EA5E9' } }),
  mk('softtip', "Diverse merken", "Softtip punten 2BA", "softtip punten 2BA", "Veelgebruikte schroefdraad, past op de meeste softtip barrels.", { type: "Softtip" }),
  mk('elektronisch', "Winmau", "Ton Machine elektronisch dartbord", "Winmau Ton Machine elektronisch dartbord", "Elektronisch bord met veel spellen en tot 8 spelers.", { type: "Elektronisch" }),
  mk('elektronisch', "Target", "Elektronisch dartbord", "Target elektronisch dartbord", "Elektronische borden van Target.", { type: "Elektronisch" }),
  mk('elektronisch', "Diverse merken", "Elektronisch dartbord met 6 pijlen", "elektronisch dartbord met pijlen", "Complete set om meteen te spelen.", { type: "Elektronisch" }),
  mk('elektronisch', "Diverse merken", "Bluetooth dartbord", "bluetooth dartbord app", "Speel via een app op je telefoon of tablet.", { type: "Elektronisch" }),
  mk('dartborden', "Winmau", "Blade 6 met surround", "Winmau Blade 6 dartbord surround set", "Toernooibord met surround in één keer.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Target", "Pro Tour Plus dartbord", "Target dartbord Pro Tour", "Wedstrijdbord met dunne draden.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Red Dragon", "Pro dartbord", "Red Dragon dartbord", "Sisal wedstrijdbord van Red Dragon.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Diverse merken", "Dartbord ophangset", "dartbord ophangset", "Beugel en schroeven om je bord op de juiste hoogte te hangen.", { type: "Onderdeel" }),
  mk('cabinets', "Diverse merken", "Dartbord cabinet met scorebord", "dartbord kast met scorebord", "Kast met krijtbordjes aan de binnenkant van de deurtjes.", { type: "Cabinet" }),
  mk('cabinets', "Target", "Dartbord cabinet", "Target dartbord cabinet", "Cabinet van Target om je muur te beschermen.", { type: "Cabinet" }),
  mk('cabinets', "Diverse merken", "Surround ring", "dartbord surround ring", "Ring rond je bord die missers opvangt.", { type: "Surround" }),
  mk('verlichting', "Winmau", "Polaris dartbordverlichting", "Winmau Polaris verlichting", "Verlichting die om het bord vouwt, zonder schaduw.", { type: "LED-ring" }),
  mk('verlichting', "Diverse merken", "Dartbord verlichting op batterij", "dartbord verlichting batterij", "Verlichting zonder stopcontact in de buurt.", { type: "LED-ring" }),
  mk('verlichting', "Diverse merken", "LED-lichtbalk voor dartbord", "dartbord lamp led", "Lamp die je boven het bord bevestigt.", { type: "Lamp" }),
  mk('matten', "Winmau", "Dartmat", "Winmau dartmat", "Mat met oche-lijn en officiële afstanden.", { type: "Mat", img: { t: 'mat' } }),
  mk('matten', "Diverse merken", "Dartmat met bord-standaard", "dartmat met standaard", "Mat en standaard in één, ideaal voor feestjes.", { type: "Standaard" }),
  mk('matten', "Diverse merken", "Laser oche", "laser oche darts", "Laserlijn die de werpafstand op de vloer laat zien.", { type: "Oche" }),
  mk('score', "Diverse merken", "Krijtbord met wisser", "darts krijtbord", "Klassiek krijtbord voor naast het dartbord.", { type: "Scorebord" }),
  mk('score', "Diverse merken", "Darts scorebord magnetisch", "magnetisch scorebord darts", "Scorebord met magneten en markers.", { type: "Scorebord" }),
  mk('score', "Diverse merken", "Uitgooitabel sticker", "darts uitgooitabel", "Alle finishes van 170 tot 2 op een overzicht.", { type: "Tabel" }),
  mk('kleding', "Target", "Dartshirt", "Target dartshirt", "Officiële dartshirts van Target.", { type: "Shirt", img: { t: 'shirt', c: '#111827', a: '#0EA5E9' } }),
  mk('kleding', "Winmau", "Dartshirt", "Winmau dartshirt", "Officiële dartshirts van Winmau.", { type: "Shirt", img: { t: 'shirt', c: '#14532D', a: '#22C55E' } }),
  mk('kleding', "Red Dragon", "Dartshirt", "Red Dragon dartshirt", "Officiële dartshirts van Red Dragon.", { type: "Shirt", img: { t: 'shirt', c: '#7F1D1D', a: '#111' } }),
  mk('kleding', "Diverse merken", "Darts trainingspak", "darts trainingspak", "Comfortabel pak voor training en toernooien.", { type: "Kleding" }),
  mk('kleding', "Diverse merken", "Darts muts", "darts muts", "Warme muts met dartsprint.", { type: "Pet", img: { t: 'cap' } }),
  mk('cases', "Target", "Dartcase", "Target dartcase", "Cases van Target in veel maten.", { type: "Case", img: { t: 'case', c: '#111827', a: '#0EA5E9' } }),
  mk('cases', "Winmau", "Dartcase", "Winmau dartcase", "Cases van Winmau.", { type: "Case", img: { t: 'case', c: '#14532D', a: '#F5B82E' } }),
  mk('cases', "Diverse merken", "Darts toernooitas", "darts tas", "Grote tas voor shirt, sets en accessoires.", { type: "Tas" }),
  mk('punten', "Target", "Storm punten", "Target Storm punten", "Steeltip punten met extra grip.", { type: "Punten" }),
  mk('punten', "Diverse merken", "Dart reparatie set", "darts reparatie set", "Punten, O-ringen en een tool voor snel herstel.", { type: "Onderhoud" }),
  mk('punten', "Diverse merken", "Flight punch (ringen plaatsen)", "darts flight punch", "Plaatst ringen in flights, zodat ze niet loslaten.", { type: "Onderhoud" }),
  mk('flights', "Winmau", "Rhino flights", "Winmau Rhino flights", "Extra dikke flights die lang mooi blijven.", { type: "Polyester", img: { t: 'flight', c1: '#111827', c2: '#22C55E', shape: 'std' } }),
  mk('flights', "Diverse merken", "Flights met landvlag", "darts flights vlag", "Flights met de Nederlandse of Belgische vlag.", { type: "Polyester", img: { t: 'flight', c1: '#DC2626', c2: '#1D4ED8', shape: 'std' } }),
  mk('shafts', "Target", "Top Spin shafts", "Target Top Spin shafts", "Draaiende shafts van Target.", { type: "Aluminium", img: { t: 'shaft', c: '#9CA3AF', a: '#111827' } }),
  mk('shafts', "Diverse merken", "Titanium shafts", "titanium shafts darts", "Lichte, bijna onverwoestbare shafts.", { type: "Titanium", img: { t: 'shaft', c: '#71717A', a: '#F5B82E' } }),
  mk('cadeaus', "Diverse merken", "Darts kerstbal", "darts kerstbal", "Kerstbal in dartbordstijl.", { type: "Cadeau" }),
  mk('cadeaus', "Diverse merken", "Darts puzzel", "darts puzzel", "Puzzel met een dartsthema.", { type: "Cadeau" }),
  mk('cadeaus', "Diverse merken", "Darts bordspel", "darts bordspel", "Gezelschapsspel voor dartsfans.", { type: "Cadeau" }),
  mk('cadeaus', "Diverse merken", "Darts kussen", "darts kussen", "Sierkussen met dartbord.", { type: "Cadeau" }),
  mk('feest', "Diverse merken", "Darts taart decoratie", "darts taart decoratie", "Taarttopper en versiering voor een dartsfeest.", { type: "Feest" }),
  mk('feest', "Diverse merken", "Ballonnen 180", "ballonnen 180", "Ballonnen voor een echt Ally Pally-gevoel.", { type: "Feest" }),
  mk('kids', "Diverse merken", "Magnetisch dartbord groot", "magnetisch dartbord", "Groot magnetisch bord, veilig voor binnen.", { type: "Kids" }),
  mk('kids', "Diverse merken", "Kinder dartshirt", "darts shirt kind", "Een eigen dartshirt voor de kleine kampioen.", { type: "Kids" }),
  mk('boeken', "Diverse merken", "Darts biografie", "darts biografie boek", "Lees het verhaal achter de grote namen.", { type: "Boek" }),
  mk('boeken', "Diverse merken", "Darts quizboek", "darts quiz boek", "Test je kennis van spelers en records.", { type: "Boek" }),
  // ---------- Uitbreiding met echte merkproducten (dec 2026) ----------
  mk('dartpijlen', "Target", "975 darts", "Target 975 darts", "Bekende serie van Target met een strakke, rechte barrel.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#0EA5E9', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Target", "Vapor 8 darts", "Target Vapor 8 darts", "Serie van Target met zwarte coating en veel grip.", { type: "Tungsten", img: { t: 'dart', barrel: '#1F2937', ring: '#22C55E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Target", "Daytona Fire darts", "Target Daytona Fire darts", "Betaalbare tungsten-set van Target in felle kleuren.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#F97316', flight: '#F97316', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Winmau", "Sniper darts", "Winmau Sniper darts", "Populaire, betaalbare serie van Winmau.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#22C55E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Winmau", "Navigator darts", "Winmau Navigator darts", "Tungsten-serie van Winmau met fijne grip.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#2563EB', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Winmau", "Simon Whitlock darts", "Winmau Simon Whitlock darts", "De sets van \"The Wizard\".", { type: "Tungsten", img: { t: 'dart', barrel: '#A8A29E', ring: '#16A34A', flight: '#16A34A', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Harrows", "Assassin darts", "Harrows Assassin darts", "Tungsten-serie van Harrows met een slanke barrel.", { type: "Tungsten", img: { t: 'dart', barrel: '#4B5563', ring: '#DC2626', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Harrows", "Noble darts", "Harrows Noble darts", "Strak vormgegeven tungsten-set van Harrows.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#F5B82E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Harrows", "Rapide darts", "Harrows Rapide darts", "Voordelige set van Harrows voor thuis en de club.", { type: "Tungsten", img: { t: 'dart', barrel: '#A1A1AA', ring: '#0EA5E9', flight: '#0EA5E9', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Unicorn", "Silver Star darts", "Unicorn Silver Star darts", "Bekende serie van Unicorn.", { type: "Tungsten", img: { t: 'dart', barrel: '#D1D5DB', ring: '#111827', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Unicorn", "Maestro darts", "Unicorn Maestro darts", "Serie van Unicorn met bijpassende Maestro-onderdelen.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#7C3AED', flight: '#7C3AED', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Red Dragon", "Amberjack darts", "Red Dragon Amberjack darts", "Populaire serie van Red Dragon.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#F97316', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Red Dragon", "Javelin darts", "Red Dragon Javelin darts", "Tungsten-set van Red Dragon met rechte barrel.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#DC2626', flight: '#DC2626', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Mission", "Kuro darts", "Mission Kuro darts", "Zwart gecoate tungsten-serie van Mission.", { type: "Tungsten", img: { t: 'dart', barrel: '#1F2937', ring: '#DC2626', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Mission", "Komodo darts", "Mission Komodo darts", "Tungsten-serie van Mission in veel gewichten.", { type: "Tungsten", img: { t: 'dart', barrel: '#6B7280', ring: '#16A34A', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Shot", "Tribal Weapon darts", "Shot Tribal Weapon darts", "Serie van het Nieuw-Zeelandse Shot met Maori-patronen.", { type: "Tungsten", img: { t: 'dart', barrel: '#4B5563', ring: '#F5B82E', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Shot", "Zen darts", "Shot Zen darts", "Rustig vormgegeven tungsten-serie van Shot.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#0EA5E9', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Cosmo", "Discovery darts", "Cosmo Discovery darts", "Japanse darts van Cosmo, passend bij Fit Flight en Fit Shaft.", { type: "Tungsten", img: { t: 'dart', barrel: '#A1A1AA', ring: '#DC2626', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 21 gram", "tungsten darts 21 gram steeltip", "Tussen 20 en 22 gram in: voor wie net iets anders zoekt.", { type: "Tungsten", img: { t: 'dart', barrel: '#9CA3AF', ring: '#16A34A', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('dartpijlen', "Diverse merken", "Tungsten darts 25 gram", "tungsten darts 25 gram steeltip", "Zwaarder gewicht voor een rustige, stabiele worp.", { type: "Tungsten", img: { t: 'dart', barrel: '#4B5563', ring: '#2563EB', flight: '#111827', shaft: '#0B0C0E' } }),
  mk('softtip', "Target", "Agora softtip darts", "Target Agora softtip darts", "De Agora-serie in softtip-uitvoering.", { type: "Softtip", img: { t: 'softtip', c: '#0EA5E9' } }),
  mk('softtip', "Harrows", "Club Brass softtip darts", "Harrows Club Brass softtip", "Voordelige messing softtip-set van Harrows.", { type: "Softtip", tag: 'Beginner', img: { t: 'softtip', c: '#F5B82E' } }),
  mk('softtip', "Unicorn", "Softtip darts", "Unicorn softtip darts", "Softtip-sets van Unicorn.", { type: "Softtip", img: { t: 'softtip', c: '#7C3AED' } }),
  mk('softtip', "Red Dragon", "Softtip darts", "Red Dragon softtip darts", "Softtip-sets van Red Dragon.", { type: "Softtip", img: { t: 'softtip', c: '#DC2626' } }),
  mk('softtip', "Cosmo", "Softtip darts", "Cosmo softtip darts", "Japanse softtip-darts, populair op elektronische borden.", { type: "Softtip", img: { t: 'softtip', c: '#111827' } }),
  mk('flights', "Target", "Vision Ultra flights", "Target Vision Ultra flights", "Stevige flights van Target in veel designs.", { type: "Polyester", img: { t: 'flight', c1: '#0EA5E9', c2: '#111', shape: 'std' } }),
  mk('flights', "Winmau", "Prism Delta flights", "Winmau Prism Delta flights", "Dikke, stevige flights van Winmau.", { type: "Polyester", img: { t: 'flight', c1: '#16A34A', c2: '#111', shape: 'std' } }),
  mk('flights', "Winmau", "Mega Standard flights", "Winmau Mega Standard flights", "Grote standaardvorm voor extra stabiliteit.", { type: "Polyester", img: { t: 'flight', c1: '#111827', c2: '#16A34A', shape: 'std' } }),
  mk('flights', "Harrows", "Prime flights", "Harrows Prime flights", "Stevige flights van Harrows.", { type: "Polyester", img: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'std' } }),
  mk('flights', "Harrows", "Retina flights", "Harrows Retina flights", "Flights met opvallende hologram-designs.", { type: "Polyester", img: { t: 'flight', c1: '#7C3AED', c2: '#0EA5E9', shape: 'std' } }),
  mk('flights', "Unicorn", "Ultrafly flights", "Unicorn Ultrafly flights", "Flights van Unicorn in veel vormen.", { type: "Polyester", img: { t: 'flight', c1: '#111827', c2: '#7C3AED', shape: 'kite' } }),
  mk('flights', "Unicorn", "Maestro flights", "Unicorn Maestro flights", "Onderdeel van het Maestro-systeem van Unicorn.", { type: "Polyester", img: { t: 'flight', c1: '#7C3AED', c2: '#111', shape: 'std' } }),
  mk('flights', "Red Dragon", "Snakebite flights", "Red Dragon Snakebite flights", "Kleurrijke flights in de stijl van Peter Wright.", { type: "Polyester", img: { t: 'flight', c1: '#A3E635', c2: '#7C3AED', shape: 'std' } }),
  mk('flights', "Mission", "Flights", "Mission darts flights", "Flights van Mission.", { type: "Polyester", img: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'kite' } }),
  mk('flights', "Shot", "Flights", "Shot darts flights", "Flights van Shot, vaak met tribal-design.", { type: "Polyester", img: { t: 'flight', c1: '#F5B82E', c2: '#111', shape: 'std' } }),
  mk('flights', "Pentathlon", "Flights", "Pentathlon flights", "Bekende flights in veel designs.", { type: "Polyester", img: { t: 'flight', c1: '#2563EB', c2: '#DC2626', shape: 'std' } }),
  mk('flights', "Cosmo", "Fit Flight Air", "Cosmo Fit Flight Air", "Lichte variant van de Fit Flight.", { type: "Kunststof", img: { t: 'flight', c1: '#E5E7EB', c2: '#111', shape: 'std' } }),
  mk('flights', "L-Style", "Premium flights", "L-Style flights", "Flights van L-Style met vaste ring.", { type: "Kunststof", img: { t: 'flight', c1: '#111827', c2: '#DC2626', shape: 'std' } }),
  mk('shafts', "Target", "Pro Grip Spin shafts", "Target Pro Grip Spin shafts", "Pro Grip-shafts met draaiende kop.", { type: "Nylon", img: { t: 'shaft', c: '#111827', a: '#0EA5E9' } }),
  mk('shafts', "Harrows", "Clic shafts", "Harrows Clic shafts", "Shafts waarbij je de bovenkant wisselt zonder de flight los te halen.", { type: "Nylon", img: { t: 'shaft', c: '#DC2626', a: '#111' } }),
  mk('shafts', "Harrows", "Carbon 360 shafts", "Harrows Carbon 360 shafts", "Carbon shafts met draaiende kop.", { type: "Carbon", img: { t: 'shaft', c: '#1F2937', a: '#DC2626' } }),
  mk('shafts', "Unicorn", "Gripper shafts", "Unicorn Gripper shafts", "Populaire shafts van Unicorn.", { type: "Nylon", img: { t: 'shaft', c: '#7C3AED', a: '#111' } }),
  mk('shafts', "Cosmo", "Fit Shaft", "Cosmo Fit Shaft", "Shafts die samen met Fit Flights een vast systeem vormen.", { type: "Kunststof", img: { t: 'shaft', c: '#E5E7EB', a: '#111' } }),
  mk('shafts', "L-Style", "L-Shaft Carbon Lock", "L-Style L-Shaft carbon", "Shafts die vastklikken in L-Style flights.", { type: "Carbon", img: { t: 'shaft', c: '#111827', a: '#F5B82E' } }),
  mk('shafts', "Diverse merken", "Korte shafts", "darts shafts short kort", "Korte shafts voor een strakke, snelle vlucht.", { type: "Nylon", img: { t: 'shaft', c: '#111827', a: '#22C55E' } }),
  mk('shafts', "Diverse merken", "Lange shafts", "darts shafts long lang", "Lange shafts voor meer stabiliteit achter de pijl.", { type: "Nylon", img: { t: 'shaft', c: '#111827', a: '#0EA5E9' } }),
  mk('dartborden', "Harrows", "Pro Matchplay dartbord", "Harrows Pro Matchplay dartbord", "Sisal wedstrijdbord van Harrows.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Harrows", "Official Competition dartbord", "Harrows Official Competition dartbord", "Officieel wedstrijdbord van Harrows.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Mission", "Axis dartbord", "Mission Axis dartbord", "Sisal dartbord van Mission.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Winmau", "Pro SFB dartbord", "Winmau Pro SFB dartbord", "Voordelig sisal bord van Winmau.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Winmau", "Diamond Plus dartbord", "Winmau Diamond Plus dartbord", "Sisal bord van Winmau voor thuis en de club.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Unicorn", "Eclipse HD2 dartbord", "Unicorn Eclipse HD2 dartbord", "Wedstrijdbord van Unicorn.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Target", "Pro Tour 2 dartbord", "Target Pro Tour 2 dartbord", "Sisal wedstrijdbord van Target.", { type: "Sisal", img: { t: 'board' } }),
  mk('dartborden', "Diverse merken", "Trainingsdartbord", "trainingsdartbord darts training", "Oefenbord om gericht op dubbels en triples te trainen.", { type: "Training", img: { t: 'board' } }),
  mk('training', "Scolia", "Home camerasysteem", "Scolia Home", "Camerasysteem dat je scores automatisch herkent op een gewoon sisal bord.", { type: "Camerasysteem" }),
  mk('training', "Target", "Omni camerasysteem", "Target Omni", "Automatisch scoren met camera’s rond je bord.", { type: "Camerasysteem" }),
  mk('training', "Granboard", "Granboard 3s", "Granboard 3s", "Elektronisch bord dat je met een app op je telefoon koppelt.", { type: "Elektronisch" }),
  mk('training', "Diverse merken", "Elektronische dart scorer", "elektronische dart scorer", "Scorer met display die de stand voor je bijhoudt.", { type: "Scorer" }),
  mk('training', "Diverse merken", "Darts oefenkaarten", "darts oefenkaarten training", "Kaarten met oefeningen en checkouts voor je training.", { type: "Training" }),
  mk('training', "Diverse merken", "Dartbord oefenring", "dartbord oefenring triples", "Ring over je bord waardoor de vakken kleiner worden: goede training voor precisie.", { type: "Training" }),
  mk('training', "Diverse merken", "Tablethouder voor dartcounter", "tablet houder statief", "Zet je telefoon of tablet naast het bord voor de dartcounter.", { type: "Accessoire" }),
  mk('cabinets', "Target", "Dartbord surround", "Target dartbord surround", "Surround van Target die missers opvangt.", { type: "Surround" }),
  mk('cabinets', "Unicorn", "Dartbord surround", "Unicorn dartbord surround", "Surround van Unicorn.", { type: "Surround" }),
  mk('cabinets', "Harrows", "Dartbord surround", "Harrows dartbord surround", "Surround van Harrows.", { type: "Surround" }),
  mk('cabinets', "Winmau", "Dartbord cabinet", "Winmau dartbord cabinet", "Cabinet van Winmau om je muur te beschermen.", { type: "Cabinet" }),
  mk('matten', "Target", "Dartmat", "Target dartmat", "Dartmat van Target met werplijn.", { type: "Mat", img: { t: 'mat' } }),
  mk('matten', "Unicorn", "Dartmat", "Unicorn dartmat", "Dartmat van Unicorn.", { type: "Mat", img: { t: 'mat' } }),
  mk('matten', "Target", "Dartbord standaard", "Target dartbord standaard", "Standaard van Target: darten zonder te boren.", { type: "Standaard" }),
  mk('verlichting', "Target", "Arc dartbordverlichting", "Target Arc dartbord verlichting", "Verlichting van Target die boven het bord hangt.", { type: "Lamp" }),
  mk('verlichting', "Unicorn", "Dartbordverlichting", "Unicorn dartbord verlichting", "Verlichting van Unicorn.", { type: "LED-ring" }),
  mk('verlichting', "Harrows", "Dartbordverlichting", "Harrows dartbord verlichting", "Verlichting van Harrows.", { type: "LED-ring" }),
  mk('cases', "Target", "Takoma dartcase", "Target Takoma dartcase", "Compacte case van Target.", { type: "Case", img: { t: 'case', c: '#111827', a: '#0EA5E9' } }),
  mk('cases', "Winmau", "Pro-Line dartcase", "Winmau Pro-Line dartcase", "Case van Winmau voor je set en onderdelen.", { type: "Case", img: { t: 'case', c: '#14532D', a: '#22C55E' } }),
  mk('cases', "Harrows", "Blaze dartcase", "Harrows Blaze dartcase", "Case van Harrows.", { type: "Case", img: { t: 'case', c: '#7F1D1D', a: '#111' } }),
  mk('cases', "Red Dragon", "Monza dartcase", "Red Dragon Monza dartcase", "Case van Red Dragon.", { type: "Case", img: { t: 'case', c: '#111827', a: '#DC2626' } }),
  mk('cases', "Cosmo", "Dartcase", "Cosmo darts case", "Case van Cosmo.", { type: "Case", img: { t: 'case', c: '#111827', a: '#F5B82E' } }),
  mk('cases', "Unicorn", "Dartcase", "Unicorn dartcase", "Case van Unicorn.", { type: "Case", img: { t: 'case', c: '#4C1D95', a: '#111' } }),
  mk('punten', "Target", "Swiss Point punten", "Target Swiss Point punten", "Verwisselbare punten voor Target Swiss Point-sets.", { type: "Punten" }),
  mk('punten', "Harrows", "Dimplex punten", "Harrows Dimplex punten", "Steeltip punten met groeven voor meer grip.", { type: "Punten" }),
  mk('punten', "Winmau", "Puntenslijper", "Winmau dart sharpener", "Slijper van Winmau voor scherpe punten.", { type: "Onderhoud" }),
  mk('punten', "Diverse merken", "Dart tool set", "darts tool set", "Tool om punten en shafts vast en los te draaien.", { type: "Onderhoud" }),
  mk('kleding', "Harrows", "Dartshirt", "Harrows dartshirt", "Officiële dartshirts van Harrows.", { type: "Shirt", img: { t: 'shirt', c: '#7F1D1D', a: '#F5B82E' } }),
  mk('kleding', "Unicorn", "Dartshirt", "Unicorn dartshirt", "Officiële dartshirts van Unicorn.", { type: "Shirt", img: { t: 'shirt', c: '#4C1D95', a: '#fff' } }),
  mk('kleding', "Winmau", "Polo", "Winmau polo", "Polo van Winmau.", { type: "Polo", img: { t: 'shirt', c: '#14532D', a: '#fff' } }),
  mk('kleding', "Diverse merken", "Darts jas", "darts jas", "Jas met dartsprint.", { type: "Kleding" }),
  mk('kleding', "Diverse merken", "Darts T-shirt 180", "darts t-shirt 180", "T-shirt met 180-print.", { type: "Shirt", img: { t: 'shirt', c: '#111827', a: '#F5B82E' } }),
  mk('sets', "Winmau", "Dartbord set met pijlen", "Winmau dartbord set", "Winmau-bord met pijlen: meteen klaar om te spelen.", { type: "Set", img: { t: 'board' } }),
  mk('sets', "Target", "Dartbord set", "Target dartbord set", "Set van Target met bord en pijlen.", { type: "Set", img: { t: 'board' } }),
  mk('sets', "Harrows", "Dartbord set", "Harrows dartbord set", "Set van Harrows met bord en pijlen.", { type: "Set", img: { t: 'board' } }),
  mk('sets', "Unicorn", "Dartbord set", "Unicorn dartbord set", "Set van Unicorn met bord en pijlen.", { type: "Set", img: { t: 'board' } }),
  mk('sets', "Diverse merken", "Dartbord set met verlichting", "dartbord set met verlichting", "Bord met verlichting in één keer.", { type: "Set" }),
  mk('sets', "Diverse merken", "Dartbord set met surround", "dartbord set met surround", "Bord en surround samen: meteen je muur beschermd.", { type: "Set" }),
  mk('sets', "Diverse merken", "Starterspakket darts", "darts starterspakket", "Pijlen, flights, shafts en een case voor wie net begint.", { type: "Set", tag: 'Beginner', img: { t: 'dart', barrel: '#C9A24A', ring: '#DC2626', flight: '#DC2626', shaft: '#0B0C0E' } }),
  mk('sets', "Diverse merken", "Dartbord kast compleet", "dartbord kast compleet set", "Kast met bord, pijlen en scorebordjes.", { type: "Set" }),
  mk('sets', "Diverse merken", "Elektronisch dartbord set", "elektronisch dartbord set compleet", "Elektronisch bord met softtip-pijlen.", { type: "Set" }),
].map(p => ({ ...p, id: p.id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }));

/* Afgeleide kenmerken voor filters. Alleen wat zeker is:
   - gewicht: alleen als het in de productnaam staat (bijv. "22 gram");
   - niveau: messing/nikkel-zilver, starters- en kindersets = Beginner; tungsten = Gevorderd. */
B180.products.forEach(p => {
  const g = /(\d{2}) gram/.exec(p.name); if (g) p.weight = +g[1];
  if (['dartpijlen', 'softtip', 'sets'].includes(p.cat)) {
    const beg = p.tag === 'Beginner' || /messing|nikkel/i.test(p.type) || /beginner|starter|kinder/i.test(p.name);
    p.level = beg ? 'Beginner' : /tungsten/i.test(p.type) || p.cat === 'dartpijlen' ? 'Gevorderd' : '';
  }
});
