/* ==========================================================
   Bullseye180.nl — voorbeelddata
   Vervang deze data later door een echte backend / CMS / API.
   ========================================================== */
window.B180 = window.B180 || {};

B180.categories = [
  { id: 'dartpijlen',  name: 'Dartpijlen',  blurb: 'Tungsten & messing, 18–26 gram', art: 'dart' },
  { id: 'flights',     name: 'Flights',     blurb: 'Standard, kite, slim & pear',     art: 'flight' },
  { id: 'shafts',      name: 'Shafts',      blurb: 'Nylon, aluminium & carbon',       art: 'shaft' },
  { id: 'dartborden',  name: 'Dartborden',  blurb: 'Sisal bristle & elektronisch',    art: 'board' },
  { id: 'accessoires', name: 'Accessoires', blurb: 'Verlichting, cases & oche-matten', art: 'case' }
];

/* img: type + kleuren voor de SVG-productweergave */
B180.products = [
  // Dartpijlen
  { id: 'apex-phantom-22', cat: 'dartpijlen', name: 'Phantom 90% Tungsten', brand: 'Apex', price: 89.95, weight: 22, material: '90% Tungsten', grip: 'Ring grip', rating: 4.8, reviews: 126, stock: 18, tag: 'Bestseller',
    img: { t: 'dart', barrel: '#9AA3AD', ring: '#DC2626', flight: '#DC2626', shaft: '#111' },
    desc: 'Slanke, rechte barrel met diepe ringgrip voor een consistente release. De favoriet van competitiespelers die een strakke, voorspelbare worp zoeken.' },
  { id: 'apex-phantom-24', cat: 'dartpijlen', name: 'Phantom 90% Tungsten', brand: 'Apex', price: 89.95, weight: 24, material: '90% Tungsten', grip: 'Ring grip', rating: 4.7, reviews: 84, stock: 11,
    img: { t: 'dart', barrel: '#9AA3AD', ring: '#DC2626', flight: '#111', shaft: '#DC2626' },
    desc: 'Dezelfde Phantom-barrel in 24 gram: iets meer massa naar voren voor spelers met een rustige, vloeiende worp.' },
  { id: 'nordline-storm-21', cat: 'dartpijlen', name: 'Storm 95% Tungsten', brand: 'Nordline', price: 119.95, weight: 21, material: '95% Tungsten', grip: 'Micro grip', rating: 4.9, reviews: 52, stock: 6, tag: 'Nieuw',
    img: { t: 'dart', barrel: '#6B7380', ring: '#3B82F6', flight: '#1E3A8A', shaft: '#E5E7EB' },
    desc: 'Ultradunne 95% tungsten barrel voor strakke groepering op de triple 20. De micro-grip geeft houvast zonder dat de pijl blijft plakken.' },
  { id: 'vortex-pulse-23', cat: 'dartpijlen', name: 'Pulse 80% Tungsten', brand: 'Vortex', price: 54.95, oldPrice: 64.95, weight: 23, material: '80% Tungsten', grip: 'Shark grip', rating: 4.5, reviews: 203, stock: 34, tag: 'Sale',
    img: { t: 'dart', barrel: '#A8A29E', ring: '#F59E0B', flight: '#F59E0B', shaft: '#111' },
    desc: 'Agressieve shark-grip met een uitstekende prijs-kwaliteitverhouding. Ideaal voor de amateur die de stap naar tungsten zet.' },
  { id: 'kronos-titan-26', cat: 'dartpijlen', name: 'Titan 90% Tungsten', brand: 'Kronos', price: 74.95, weight: 26, material: '90% Tungsten', grip: 'Knurled', rating: 4.6, reviews: 61, stock: 9,
    img: { t: 'dart', barrel: '#4B5563', ring: '#9CA3AF', flight: '#16A34A', shaft: '#111' },
    desc: 'Zware, torpedo-vormige barrel met fijne knurling over de hele lengte. Voor spelers die van een stevige pijl in de hand houden.' },
  { id: 'b180-pro-20', cat: 'dartpijlen', name: 'Pro Series 95% Tungsten', brand: 'Bullseye180', price: 109.95, weight: 20, material: '95% Tungsten', grip: 'Ring grip', rating: 4.9, reviews: 38, stock: 4, tag: 'Nieuw',
    img: { t: 'dart', barrel: '#C9A24A', ring: '#0F1115', flight: '#F59E0B', shaft: '#0F1115' },
    desc: 'Ons eigen topmodel: titanium-nitride coating in goud, precisiegefreesde ringen en een perfecte balans in 20 gram.' },
  { id: 'vortex-junior-18', cat: 'dartpijlen', name: 'Junior Brass Starter', brand: 'Vortex', price: 19.95, weight: 18, material: 'Messing', grip: 'Smooth', rating: 4.2, reviews: 97, stock: 50,
    img: { t: 'dart', barrel: '#D4A84B', ring: '#B45309', flight: '#8B5CF6', shaft: '#E5E7EB' },
    desc: 'Lichte messing set om mee te beginnen. Inclusief extra flights en shafts. Perfect voor jeugd en de eerste avondjes darten.' },
  { id: 'nordline-glacier-25', cat: 'dartpijlen', name: 'Glacier 90% Tungsten', brand: 'Nordline', price: 84.95, weight: 25, material: '90% Tungsten', grip: 'Micro grip', rating: 4.6, reviews: 44, stock: 13,
    img: { t: 'dart', barrel: '#CBD5E1', ring: '#38BDF8', flight: '#E0F2FE', shaft: '#0EA5E9' },
    desc: 'Lichtgrijze PVD-coating met ijsblauwe accenten. Gelijkmatige gewichtsverdeling en een fijne micro-grip.' },

  // Flights
  { id: 'b180-flights-std', cat: 'flights', name: 'Logo Flights Standard (3 sets)', brand: 'Bullseye180', price: 6.95, material: 'Polyester 100 micron', rating: 4.7, reviews: 211, stock: 120, tag: 'Bestseller',
    img: { t: 'flight', c1: '#0F1115', c2: '#F59E0B', shape: 'std' },
    desc: 'Stevige 100 micron flights met het Bullseye180-logo. Standaardvorm voor maximale stabiliteit.' },
  { id: 'apex-ultrax-kite', cat: 'flights', name: 'Ultra-X Kite Flights', brand: 'Apex', price: 4.95, material: 'Polyester 100 micron', rating: 4.4, reviews: 58, stock: 80,
    img: { t: 'flight', c1: '#DC2626', c2: '#111', shape: 'kite' },
    desc: 'Kite-vorm voor een iets snellere vlucht met behoud van stabiliteit.' },
  { id: 'vortex-slim-neon', cat: 'flights', name: 'Slim Neon Flights', brand: 'Vortex', price: 3.95, material: 'Nylon', rating: 4.3, reviews: 77, stock: 65,
    img: { t: 'flight', c1: '#84CC16', c2: '#111', shape: 'slim' },
    desc: 'Slanke nylon flights in neon. Minder luchtweerstand, ideaal voor strakke groeperingen.' },
  { id: 'nordline-pear-pro', cat: 'flights', name: 'Pear Pro Flights', brand: 'Nordline', price: 5.49, material: 'Polyester 100 micron', rating: 4.5, reviews: 31, stock: 40,
    img: { t: 'flight', c1: '#1E3A8A', c2: '#93C5FD', shape: 'pear' },
    desc: 'Peervorm: het midden tussen standard en slim. Populair bij spelers met een vlakke worp.' },

  // Shafts
  { id: 'kronos-carbon-m', cat: 'shafts', name: 'Carbon Shafts Medium', brand: 'Kronos', price: 9.95, material: 'Carbon', rating: 4.6, reviews: 49, stock: 30,
    img: { t: 'shaft', c: '#1F2937', a: '#F59E0B' },
    desc: 'Lichte en buigzame carbon shafts met aluminium top. Lange levensduur en strakke flightgrip.' },
  { id: 'apex-alu-short', cat: 'shafts', name: 'Aluminium 2BA Short', brand: 'Apex', price: 7.95, material: 'Aluminium', rating: 4.3, reviews: 66, stock: 44,
    img: { t: 'shaft', c: '#DC2626', a: '#E5E7EB' },
    desc: 'Geanodiseerd aluminium in matrood. Inclusief O-ringen tegen het losdraaien.' },
  { id: 'vortex-nylon-5', cat: 'shafts', name: 'Nylon Shafts (5 sets)', brand: 'Vortex', price: 4.95, material: 'Nylon', rating: 4.1, reviews: 150, stock: 90,
    img: { t: 'shaft', c: '#E5E7EB', a: '#9CA3AF' },
    desc: 'Voordelige voorraadverpakking nylon shafts in medium lengte.' },
  { id: 'nordline-spin-ti', cat: 'shafts', name: 'Spinning Titanium Shafts', brand: 'Nordline', price: 24.95, material: 'Titanium', rating: 4.8, reviews: 22, stock: 7, tag: 'Nieuw',
    img: { t: 'shaft', c: '#94A3B8', a: '#38BDF8' },
    desc: 'Titanium shafts met spinning top: de flight draait weg bij contact, minder deflecties.' },

  // Dartborden
  { id: 'b180-arena-pro', cat: 'dartborden', name: 'Arena Pro Bristle Dartbord', brand: 'Bullseye180', price: 64.95, material: 'Sisal', rating: 4.9, reviews: 172, stock: 22, tag: 'Bestseller',
    img: { t: 'board' },
    desc: 'Toernooikwaliteit Keniaans sisal met ultradunne bladspider voor minder bounce-outs. Draaibare nummerring voor een langere levensduur.' },
  { id: 'nordline-blade', cat: 'dartborden', name: 'Blade Elite Dartbord', brand: 'Nordline', price: 79.95, material: 'Sisal', rating: 4.8, reviews: 95, stock: 15,
    img: { t: 'board' },
    desc: 'Extra dichte sisal en een geïntegreerde spider zonder nietjes. Gebouwd voor intensief clubgebruik.' },
  { id: 'vortex-starter', cat: 'dartborden', name: 'Starter Dartbord', brand: 'Vortex', price: 34.95, oldPrice: 39.95, material: 'Sisal', rating: 4.2, reviews: 140, stock: 40, tag: 'Sale',
    img: { t: 'board' },
    desc: 'Degelijk instapbord voor thuis, inclusief ophangset en checkout-tabel.' },
  { id: 'kronos-eboard', cat: 'dartborden', name: 'E-Board Elektronisch', brand: 'Kronos', price: 149.95, material: 'Kunststof', rating: 4.4, reviews: 36, stock: 8,
    img: { t: 'eboard' },
    desc: 'Elektronisch softtip-bord met 40+ spellen, automatische score en online play via de app.' },

  // Accessoires
  { id: 'b180-led-ring', cat: 'accessoires', name: 'LED Verlichtingsring 360°', brand: 'Bullseye180', price: 59.95, material: 'Aluminium', rating: 4.8, reviews: 88, stock: 19,
    img: { t: 'led' },
    desc: 'Schaduwvrije verlichting rondom je bord. Eenvoudige montage, past op alle standaard dartborden.' },
  { id: 'apex-case-pro', cat: 'accessoires', name: 'Dartcase Pro', brand: 'Apex', price: 29.95, material: 'Kunststof', rating: 4.6, reviews: 54, stock: 27,
    img: { t: 'case', c: '#111827', a: '#DC2626' },
    desc: 'Hard-shell case met ruimte voor twee sets, extra flights, shafts en een checkoutkaart.' },
  { id: 'b180-oche-mat', cat: 'accessoires', name: 'Oche-mat met afstandsmarkering', brand: 'Bullseye180', price: 39.95, material: 'Rubber', rating: 4.7, reviews: 63, stock: 14,
    img: { t: 'mat' },
    desc: 'Antislip dartmat van 300 × 60 cm met officiële werplijn op 237 cm. Beschermt je vloer tegen vallende pijlen.' },
  { id: 'kronos-scoreboard', cat: 'accessoires', name: 'Krijtscorebord 501', brand: 'Kronos', price: 24.95, material: 'Hout', rating: 4.3, reviews: 29, stock: 21,
    img: { t: 'score' },
    desc: 'Klassiek krijtbord met voorgedrukte kolommen voor 501 en cricket, inclusief krijt en wisser.' },
  { id: 'vortex-sharpener', cat: 'accessoires', name: 'Puntenslijper', brand: 'Vortex', price: 5.95, material: 'Steen', rating: 4.4, reviews: 71, stock: 60,
    img: { t: 'sharp' },
    desc: 'Compacte slijpsteen om je steeltips scherp en grijpvast te houden.' }
];

/* ---------- Amateur competitie ---------- */
B180.divisions = [
  { id: 'hoofdklasse', name: 'Hoofdklasse', teams: [
    ['De Dubbel Tops', 'Utrecht', .82], ['Triple Twenty Tilburg', 'Tilburg', .78], ["Bull's Inn", 'Breda', .7],
    ['Checkout Kings', 'Eindhoven', .66], ['DC De Pijl', 'Zwolle', .6], ['The Oche Brothers', 'Arnhem', .52],
    ["Café 't Hoekje", 'Amersfoort', .45], ['Darts Club Noord', 'Groningen', .38]
  ]},
  { id: '1e-klasse', name: '1e Klasse', teams: [
    ['Shanghai Shooters', 'Nijmegen', .75], ['DV De Treble', 'Apeldoorn', .66], ['Busted!', 'Den Bosch', .58],
    ['Madhouse Darts', 'Leiden', .5], ['Pijl & Boog', 'Deventer', .42], ['Dartsteam Oost', 'Enschede', .35]
  ]}
];

/* Spelersnamen worden per team samengesteld uit deze lijsten (fictief) */
B180.firsts = ['Mark','Kevin','Jeroen','Sanne','Danny','Rick','Tom','Lisa','Bas','Niels','Joost','Peter','Ruud','Femke','Stefan','Wesley','Martijn','Robin','Gert','Anouk','Erik','Mike','Yvonne'];
B180.lasts = ['de Vries','Jansen','Bakker','Visser','Smit','Meijer','de Boer','Mulder','de Groot','Bos','Vos','Peters','Hendriks','van Dijk','Dekker','Brouwer','de Wit','Dijkstra','Smits','de Graaf','van der Meer','Kok'];

B180.tournaments = [
  { id: 'kerst-utrecht', name: 'Kersttoernooi Utrecht', date: '2026-12-19', time: '13:00', city: 'Utrecht', venue: 'Dartcafé De Dubbel Top', fee: 10, spots: 64, taken: 57, format: 'Singles · 501 · best of 5', level: 'Open', region: 'Midden' },
  { id: 'oliebollen-tilburg', name: 'Oliebollen Koppeltoernooi', date: '2026-12-27', time: '12:30', city: 'Tilburg', venue: 'Sportcafé De Triple', fee: 15, feeNote: 'per koppel', spots: 32, taken: 30, format: 'Koppels · 501 · best of 3', level: 'Open', region: 'Zuid', pairs: true },
  { id: 'nieuwjaar-zwolle', name: 'Nieuwjaars Open', date: '2027-01-10', time: '11:00', city: 'Zwolle', venue: 'Sporthal Het Oche', fee: 12.5, spots: 96, taken: 41, format: 'Singles · 501 · best of 5', level: 'Open', region: 'Oost' },
  { id: 'dames-breda', name: 'Dames Masters', date: '2027-01-24', time: '13:00', city: 'Breda', venue: "Bull's Inn", fee: 10, spots: 32, taken: 12, format: 'Dames · 501 · best of 5', level: 'Dames', region: 'Zuid' },
  { id: 'jeugd-amersfoort', name: 'Jeugd Dartsdag', date: '2027-02-07', time: '10:00', city: 'Amersfoort', venue: "Café 't Hoekje", fee: 5, spots: 48, taken: 9, format: 'Jeugd t/m 17 jaar · 301', level: 'Jeugd', region: 'Midden' },
  { id: 'cup-noord', name: 'Bullseye180 Amateur Cup · Kwalificatie Noord', date: '2027-02-21', time: '11:00', city: 'Groningen', venue: 'Darts Club Noord', fee: 15, spots: 128, taken: 77, format: 'Singles · 501 · best of 7', level: 'Open', region: 'Noord' },
  { id: 'cup-zuid', name: 'Bullseye180 Amateur Cup · Kwalificatie Zuid', date: '2027-03-07', time: '11:00', city: 'Eindhoven', venue: 'Checkout Kings Arena', fee: 15, spots: 128, taken: 64, format: 'Singles · 501 · best of 7', level: 'Open', region: 'Zuid' },
  { id: 'voorjaar-arnhem', name: 'Voorjaarstoernooi Arnhem', date: '2027-03-20', time: '12:00', city: 'Arnhem', venue: 'The Oche Brothers', fee: 10, spots: 64, taken: 18, format: 'Singles · 501 · best of 5', level: 'Open', region: 'Oost' }
];
