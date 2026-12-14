/* ==========================================================
   De Bullseye180 Dartgids — kennisbank over darts.
   Artikel: { id, cat, title, level, intro, s: [[kop, html], …], shop: [[route, label]], rel: [ids], game?: {spelers, tijd} }
   Houd artikelen kort en feitelijk. Actuele toernooi-informatie (data, deelnemers, uitslagen)
   staat niet hier maar in wk.js / het beheer.
   ========================================================== */
window.B180 = window.B180 || {};
(function () {
  const G = B180.gids = {};

  G.cats = [
    { id: 'beginnen', name: 'Beginnen met darten', blurb: 'Alles voor je eerste pijlen', icon: 'target' },
    { id: 'regels', name: 'Regels en puntentelling', blurb: '501, doubles, legs en sets', icon: 'list' },
    { id: 'materiaal', name: 'Dartmateriaal', blurb: 'Pijlen, flights, shafts en borden', icon: 'tag' },
    { id: 'beter', name: 'Beter leren darten', blurb: 'Training en tips', icon: 'chart' },
    { id: 'spellen', name: 'Dartspellen', blurb: 'Tien spellen uitgelegd', icon: 'grid' },
    { id: 'wk', name: 'WK en toernooien', blurb: 'Zo werkt darts op tv', icon: 'trophy' }
  ];

  const tip = t => `<div class="g-tip"><b>Tip</b><span>${t}</span></div>`;
  const ex = t => `<div class="g-ex"><b>Voorbeeld</b><span>${t}</span></div>`;

  G.articles = [
    /* ---------------- A. Beginnen ---------------- */
    { id: 'beginnen-met-darten', cat: 'beginnen', level: 'Beginner', title: 'Beginnen met darten: wat heb je nodig?',
      intro: 'Darten kun je bijna overal beginnen: thuis, in het café of bij een club. Dit heb je nodig en hier let je op.',
      s: [
        ['Wat heb je nodig?', '<ul><li><b>Een set dartpijlen</b> (drie stuks).</li><li><b>Een dartbord</b> van sisal, voor pijlen met een stalen punt.</li><li><b>Ruimte:</b> minstens zo’n 3 meter vrij vanaf de muur en een plek voor de werplijn (oche).</li><li>Handig maar niet nodig: een <b>surround</b> om je muur te beschermen, <b>verlichting</b> en een <b>dartmat</b>.</li></ul>'],
        ['Hoe begin je?', '<ol><li>Hang het bord op de juiste hoogte (de bull op 1,73 meter).</li><li>Markeer de werplijn op 2,37 meter van de voorkant van het bord.</li><li>Gooi eerst rustig op de 20 en daarna op de bull, zonder op de score te letten.</li><li>Speel daarna een potje <a href="#gids-501">501</a> of <a href="#gids-around-the-clock">Rond de klok</a>.</li></ol>'],
        ['Wat kost het ongeveer?', '<p>Met een eenvoudige set pijlen en een sisal bord ben je al snel klaar. Een surround, verlichting of een betere tungsten set kun je later toevoegen. De actuele prijzen zie je bij de producten in onze webshop: die komen live van bol.com.</p>' + tip('Koop niet meteen de duurste set. Gooi eerst een paar weken, dan weet je beter welk gewicht en welke grip je fijn vindt.')]
      ],
      shop: [['webshop-sets', 'Complete sets'], ['webshop-dartborden', 'Dartborden'], ['webshop-dartpijlen', 'Dartpijlen']], rel: ['steeltip-of-softtip', 'dartpijlen-voor-beginners', 'afstanden-en-hoogtes'] },

    { id: 'steeltip-of-softtip', cat: 'beginnen', level: 'Beginner', title: 'Steeltip of softtip: wat is het verschil?',
      intro: 'Er zijn twee soorten darts. Welke je nodig hebt, hangt af van je bord.',
      s: [
        ['Steeltip', '<p>Pijlen met een <b>stalen punt</b>. Je gooit ze op een bord van <b>sisal</b>, zoals bij het WK. Je houdt de score zelf bij, met een scoreblok, krijtbord of een app zoals onze <a href="#dartcounter">dartcounter</a>.</p>'],
        ['Softtip', '<p>Pijlen met een <b>kunststof punt</b>. Je gooit ze op een <b>elektronisch bord</b> met kleine gaatjes. Het bord telt automatisch. Softtip zie je veel in cafés en is fijn als je kinderen hebt of geen gaten in de muur wilt.</p>'],
        ['Wat kies je?', '<p>Wil je darten zoals op tv, kies dan steeltip. Wil je vooral gezellig spelen met automatische telling, kies dan softtip. Met <b>conversiepunten</b> kun je soms één set op beide borden gebruiken.</p>' + tip('Gooi nooit met stalen punten op een elektronisch bord: dat gaat kapot.')]
      ],
      shop: [['webshop-dartpijlen', 'Steeltip dartpijlen'], ['webshop-softtip', 'Softtip darts'], ['webshop-elektronisch', 'Elektronische borden']], rel: ['beginnen-met-darten', 'dartpunten', 'dartborden-en-opstelling'] },

    { id: 'dartpijlen-voor-beginners', cat: 'beginnen', level: 'Beginner', title: 'Welke dartpijlen en welk gewicht passen bij jou?',
      intro: 'Het juiste gewicht en een fijne grip maken het verschil. Zo kies je je eerste set.',
      s: [
        ['Welk gewicht?', '<p>De meeste darters gooien met pijlen tussen <b>20 en 24 gram</b>. Een goede start is <b>22 gram</b>.</p><ul><li><b>Lichter (18–20 g):</b> voor een snelle, vlotte worp.</li><li><b>Zwaarder (24–26 g):</b> voor een rustige worp met wat meer kracht.</li></ul>'],
        ['Messing, nikkel of tungsten?', '<p><b>Messing</b> is goedkoop en goed om te beginnen, maar de pijlen zijn dik. <b>Tungsten</b> is zwaarder per centimeter, dus de pijl is dunner bij hetzelfde gewicht. Daardoor passen je pijlen beter naast elkaar in de triple 20.</p>'],
        ['Probeer het uit', '<p>Gooi als het kan met de set van een vriend of in een club. Let op wat prettig voelt: waar pak je de pijl vast, en vliegt hij recht?</p>' + tip('Doe onze <a href="#gids-keuzehulp">keuzehulp</a>: in drie vragen een advies voor jouw eerste set.')]
      ],
      shop: [['webshop-dartpijlen', 'Alle dartpijlen'], ['webshop-sets', 'Startersets']], rel: ['dartpijlen-uitgelegd', 'grip-en-stand', 'beginnen-met-darten'] },

    { id: 'grip-en-stand', cat: 'beginnen', level: 'Beginner', title: 'Zo houd je een dartpijl vast en sta je achter de oche',
      intro: 'Een goede grip en stand zorgen voor een rechte, herhaalbare worp.',
      s: [
        ['De grip', '<ul><li>Houd de pijl vast met <b>duim en twee of drie vingers</b>, rond het zwaartepunt van de barrel.</li><li>Knijp niet: houd hem stevig genoeg om controle te hebben, maar ontspannen.</li><li>De punt wijst iets omhoog.</li></ul>'],
        ['De stand', '<ul><li>Gooi je rechts, zet dan je <b>rechtervoet</b> voor tegen de werplijn (oche), iets schuin.</li><li>Je gewicht staat vooral op je voorste voet. Je bovenlichaam blijft stil.</li><li>Leun licht naar voren, maar blijf in balans.</li></ul>'],
        ['De worp', '<p>Alleen je onderarm beweegt, je elleboog blijft zo stil mogelijk. Breng de pijl rustig terug, gooi soepel naar voren en <b>maak de beweging af</b>: je hand wijst na de worp naar het doel.</p>' + tip('Doe elke worp op dezelfde manier. Herhaling is belangrijker dan de “perfecte” techniek.')]
      ],
      rel: ['consistente-worp', 'afstanden-en-hoogtes', 'dartpijlen-voor-beginners'] },

    /* ---------------- B. Regels ---------------- */
    { id: 'het-dartbord', cat: 'regels', level: 'Beginner', title: 'Het dartbord uitgelegd: single, double, triple en bullseye',
      intro: 'Een dartbord heeft 20 vakken. Waar je pijl landt, bepaalt de score.', board: true,
      s: [
        ['De vakken', '<ul><li><b>Single:</b> de grote vlakken. Je krijgt het getal dat erbij staat.</li><li><b>Double:</b> de smalle buitenste ring. Telt <b>dubbel</b>, bijvoorbeeld double 20 = 40.</li><li><b>Triple:</b> de smalle binnenste ring. Telt <b>drie keer</b>, bijvoorbeeld triple 20 = 60.</li></ul>'],
        ['De bull', '<ul><li><b>Bullseye</b> (het rode middelpunt): 50 punten. Telt ook als double.</li><li><b>Outer bull</b> (de groene ring eromheen): 25 punten.</li></ul>'],
        ['De maximale score', '<p>Met drie pijlen in de triple 20 gooi je <b>180</b>, de hoogste score in één beurt.</p>' + ex('Triple 20 + triple 19 + single 5 = 60 + 57 + 5 = 122.')]
      ],
      rel: ['hoe-werkt-501', 'checkouts', 'begrippen'] },

    { id: 'hoe-werkt-501', cat: 'regels', level: 'Beginner', title: 'Hoe werkt 501? Legs, sets en uitgooien',
      intro: '501 is het bekendste dartspel en wordt ook op het WK gespeeld.',
      s: [
        ['Het doel', '<p>Je begint op <b>501</b> en telt elke beurt je score af. Wie als eerste precies op <b>0</b> uitkomt, wint.</p>'],
        ['Uitgooien op een dubbel', '<p>De laatste pijl moet in een <b>double</b> of de <b>bullseye</b>. Staat er 40, dan gooi je double 20.</p>'],
        ['Bust', '<p>Gooi je te veel, kom je op 1 uit, of eindig je op 0 zonder double? Dan is het <b>bust</b>: de beurt telt niet en je gaat terug naar de stand van voor die beurt.</p>' + ex('Je staat op 32 en gooit 20 en 14. Dat is 34: bust, je blijft op 32.')],
        ['Legs en sets', '<p>Eén potje van 501 naar 0 heet een <b>leg</b>. Bij grote toernooien speel je in <b>sets</b>: wie als eerste 3 legs wint, wint de set. De wedstrijd gaat dan om een aantal sets.</p>'],
        ['En 301?', '<p><a href="#gids-301">301</a> werkt hetzelfde, maar je begint lager. Dat is fijn voor kortere potjes.</p>' + tip('Laat onze <a href="#dartcounter">dartcounter</a> de stand bijhouden. Hij laat ook zien hoe je kunt uitgooien.')]
      ],
      shop: [['webshop-score', 'Scoreborden en scoreblokken']], rel: ['checkouts', '501', 'het-dartbord'] },

    { id: 'checkouts', cat: 'regels', level: 'Gevorderd', title: 'Checkouts: zo gooi je uit',
      intro: 'Een checkout is de combinatie waarmee je precies op 0 uitkomt, eindigend op een double.',
      s: [
        ['Hoe werkt het?', '<p>Je kunt in één beurt (drie pijlen) uitgooien vanaf <b>170</b> of lager. De hoogste checkout is <b>170</b>: triple 20, triple 20, bullseye.</p>'],
        ['Scores die niet kunnen', '<p>Sommige scores kun je niet in één beurt uitgooien: <b>169, 168, 166, 165, 163, 162 en 159</b>. Dan gooi je eerst naar een makkelijke rest.</p>'],
        ['Favoriete doubles', '<p>Veel spelers willen eindigen op <b>double 20, double 16 of double 8</b>. Mis je double 16 naar binnen, dan sta je op 16: dan kun je nog double 8 gooien.</p>' + ex('Je staat op 100: triple 20 (60) en dan double 20 (40).')],
        ['Oefenen', '<p>Speel de <a href="#gids-checkout-challenge">Checkout Challenge</a> of <a href="#gids-121-challenge">121</a>, of probeer onze <a href="#gids-checkout-uitdaging">checkout-uitdaging</a>.</p>']
      ],
      rel: ['dubbels-trainen', 'hoe-werkt-501', 'checkout-challenge'] },

    { id: 'afstanden-en-hoogtes', cat: 'regels', level: 'Iedereen', title: 'Hoe hoog hangt een dartbord en hoe ver sta je ervan?',
      intro: 'Met de officiële maten oefen je thuis net als de profs.', oche: true,
      s: [
        ['Steeltip (sisal bord)', '<ul><li><b>Hoogte:</b> het midden van de bull hangt op <b>1,73 meter</b> boven de vloer.</li><li><b>Afstand:</b> de werplijn (oche) ligt <b>2,37 meter</b> van de voorkant van het bord, gemeten over de vloer.</li><li><b>Controle:</b> van de bull schuin naar de oche is het <b>2,93 meter</b>.</li></ul>'],
        ['Softtip (elektronisch bord)', '<p>De bull hangt ook op 1,73 meter. De werplijn ligt meestal op <b>2,44 meter</b>. Kijk voor de zekerheid in de handleiding van je bord.</p>'],
        ['Ophangen', '<p>Zorg dat de <b>20 bovenaan</b> staat en dat het bord stevig vastzit. Een dartmat met een vaste werplijn maakt het meten makkelijk.</p>' + tip('Hang het bord niet naast een deur of een looproute.')]
      ],
      shop: [['webshop-matten', 'Dartmatten en standaards'], ['webshop-cabinets', 'Surrounds en cabinets']], rel: ['dartborden-en-opstelling', 'beginnen-met-darten'] },

    /* ---------------- C. Materiaal ---------------- */
    { id: 'dartpijlen-uitgelegd', cat: 'materiaal', level: 'Gevorderd', title: 'Dartpijlen uitgelegd: tungsten, barrelvormen en grip', anatomy: true,
      intro: 'Een dartpijl bestaat uit een punt, een barrel, een shaft en een flight. De barrel bepaalt hoe de pijl voelt.',
      s: [
        ['Tungsten', '<p>Tungsten is een zwaar metaal. Een hoger percentage (80%, 90% of 95%) betekent een <b>dunnere barrel</b> bij hetzelfde gewicht. 90% is een veelgekozen middenweg.</p>'],
        ['Barrelvormen', '<ul><li><b>Recht (straight):</b> overal even dik. Je kunt hem overal vastpakken.</li><li><b>Torpedo:</b> dikker naar voren. Het gewicht zit voorin.</li><li><b>Bom of druppel:</b> een dik middenstuk. Je voelt goed waar je hem vasthoudt.</li></ul>'],
        ['Grip', '<ul><li><b>Ringen:</b> fijne groeven rondom, de meest gebruikte grip.</li><li><b>Knurl:</b> een ruw ruitpatroon, voor veel grip.</li><li><b>Shark fin:</b> scherpe tandjes, voor wie veel grip wil.</li><li><b>Glad of micro-grip:</b> subtiel, voor wie de pijl makkelijk wil loslaten.</li></ul>'],
        ['Gewicht', '<p>Zie <a href="#gids-dartpijlen-voor-beginners">welk gewicht past bij jou</a>. Een verschil van 1 à 2 gram merk je al.</p>']
      ],
      shop: [['webshop-dartpijlen', 'Dartpijlen']], rel: ['flights-en-shafts', 'dartpunten', 'pijlen-van-de-profs'] },

    { id: 'flights-en-shafts', cat: 'materiaal', level: 'Iedereen', title: 'Flights en shafts kiezen',
      intro: 'Met flights en shafts stem je de vlucht van je pijl af. Ze zijn goedkoop, dus experimenteer gerust.',
      s: [
        ['Flightvormen', '<ul><li><b>Standaard:</b> groot, veel stabiliteit. Goed om mee te beginnen.</li><li><b>Slim:</b> smal, sneller en minder kans dat pijlen elkaar raken.</li><li><b>Kite en peer:</b> tussenvormen.</li></ul><p>Flights zijn er van dun en dik materiaal. Dikkere flights gaan langer mee.</p>'],
        ['Flightsystemen', '<p>Sommige merken hebben flights die vastklikken op de shaft, zoals <b>Cosmo Fit Flight</b> en <b>L-Style</b>. Ze vallen minder snel los.</p>'],
        ['Shafts', '<ul><li><b>Lengte:</b> extra kort, kort, medium en lang. Korter geeft een snellere vlucht, langer meer stabiliteit achter de pijl.</li><li><b>Materiaal:</b> nylon (goedkoop en sterk), aluminium (licht, kan buigen), carbon (stevig en licht).</li><li><b>Draaiende kop (spinning):</b> de flight draait weg als een andere pijl hem raakt.</li></ul>'],
        ['Hoe kies je?', '<p>Vliegt je pijl met de achterkant omlaag? Probeer een grotere flight of een langere shaft. Komt hij scheef binnen? Probeer korter.</p>']
      ],
      shop: [['webshop-flights', 'Flights'], ['webshop-shafts', 'Shafts']], rel: ['dartpijlen-uitgelegd', 'consistente-worp'] },

    { id: 'dartpunten', cat: 'materiaal', level: 'Iedereen', title: 'Dartpunten: steeltip, softtip en onderhoud',
      intro: 'De punt is klein, maar bepaalt of je pijl blijft zitten.',
      s: [
        ['Soorten punten', '<ul><li><b>Vaste stalen punten:</b> standaard bij steeltip.</li><li><b>Punten met grip:</b> groeven of een ruwe laag, zodat de pijl beter in het bord blijft.</li><li><b>Verwisselbare punten</b>, zoals Swiss Point van Target: je wisselt ze zelf.</li><li><b>Softtip-punten:</b> van kunststof, vaak met schroefdraad (2BA). Ze breken af en toe, dus koop ze per zak.</li></ul>'],
        ['Onderhoud', '<p>Een stalen punt mag niet te scherp zijn, want dan beschadigt hij de draden en het sisal. Met een <b>puntenslijper</b> houd je hem licht ruw. Een <b>dart tool</b> helpt bij het vervangen.</p>']
      ],
      shop: [['webshop-punten', 'Punten en onderhoud']], rel: ['steeltip-of-softtip', 'dartborden-en-opstelling'] },

    { id: 'dartborden-en-opstelling', cat: 'materiaal', level: 'Iedereen', title: 'Dartborden, verlichting, surrounds en matten',
      intro: 'Een goed bord en een goede opstelling maken darten thuis een stuk leuker.',
      s: [
        ['Dartborden', '<p>Wedstrijdborden zijn van <b>sisal</b>. Let op <b>dunne draden</b>, waardoor er minder pijlen terugstuiteren (bounce-outs). Draai het bord af en toe een stukje, dan slijt het gelijkmatig. Bij de meeste borden draai je de nummerring mee.</p>'],
        ['Verlichting', '<p>Een lamp boven je bord maakt schaduwen. Een <b>LED-ring rond het bord</b> geeft gelijkmatig licht zonder schaduwen van je pijlen.</p>'],
        ['Surround en cabinet', '<p>Een <b>surround</b> is een ring rond het bord die missers opvangt. Een <b>cabinet</b> is een kastje met deurtjes, vaak met scorebordjes erin.</p>'],
        ['Dartmat', '<p>Een mat beschermt je vloer tegen vallende pijlen en heeft vaak de werplijn op de juiste afstand.</p>']
      ],
      shop: [['webshop-dartborden', 'Dartborden'], ['webshop-verlichting', 'Verlichting'], ['webshop-cabinets', 'Surrounds en cabinets'], ['webshop-matten', 'Matten']], rel: ['afstanden-en-hoogtes', 'dartpunten'] },

    /* ---------------- D. Beter darten ---------------- */
    { id: 'gemiddelde-verbeteren', cat: 'beter', level: 'Gevorderd', title: 'Je gemiddelde verbeteren (en wat is een goed gemiddelde?)',
      intro: 'Je gemiddelde is je gemiddelde score per beurt van drie pijlen.',
      s: [
        ['Wat is een goed gemiddelde?', '<p>Als ruwe indicatie:</p><table class="g-t"><tbody><tr><th>Net begonnen</th><td>20–35</td></tr><tr><th>Recreant</th><td>35–55</td></tr><tr><th>Clubspeler</th><td>55–75</td></tr><tr><th>Sterke amateur</th><td>75–90</td></tr><tr><th>Profs</th><td>vaak 90 tot boven de 100</td></tr></tbody></table>'],
        ['Zo verbeter je het', '<ul><li><b>Kies één doel:</b> meestal de triple 20. Wijk alleen uit naar de 19 als de 20 dicht zit.</li><li><b>Train scoren:</b> gooi 30 beurten op de 20 en noteer je totaal. Probeer dat elke week te verbeteren.</li><li><b>Speel 501 met een counter</b>, zodat je je gemiddelde echt ziet.</li></ul>' + tip('Onze <a href="#dartcounter">dartcounter</a> bewaart je gemiddelde per wedstrijd onder Favorieten.')]
      ],
      rel: ['trainingsschema', 'consistente-worp', 'dubbels-trainen'] },

    { id: 'dubbels-trainen', cat: 'beter', level: 'Gevorderd', title: 'Dubbels trainen en beter uitgooien',
      intro: 'Wedstrijden win je op de dubbels. Zo train je ze gericht.',
      s: [
        ['Oefeningen', '<ul><li><b>Rond de klok op dubbels:</b> gooi double 1 tot en met double 20.</li><li><b><a href="#gids-bobs-27">Bob’s 27</a>:</b> een klassieke dubbeltraining met een score.</li><li><b>Favoriete dubbel:</b> gooi 30 pijlen op double 16 en tel de raak.</li></ul>'],
        ['Je checkoutpercentage', '<p>Dat is het aantal keren dat je uitgooit, gedeeld door het aantal pijlen op een dubbel. Rond de 30–40% is al heel netjes.</p>'],
        ['Slim uitgooien', '<p>Leer de belangrijkste <a href="#gids-checkouts">checkouts</a> uit je hoofd en kies routes waarbij een misser je nog een tweede kans geeft.</p>']
      ],
      rel: ['checkouts', 'bobs-27', 'checkout-challenge'] },

    { id: 'consistente-worp', cat: 'beter', level: 'Iedereen', title: 'Een consistente worp: als je pijlen alle kanten op vliegen',
      intro: 'Vliegen je pijlen overal heen? Meestal ligt het aan kleine verschillen in je worp.',
      s: [
        ['Veelvoorkomende oorzaken', '<ul><li><b>Bewegende elleboog of schouder:</b> laat alleen je onderarm bewegen.</li><li><b>Niet afmaken:</b> stop je beweging niet halverwege, maar wijs na met je hand.</li><li><b>Te hard knijpen:</b> houd de pijl ontspannen vast.</li><li><b>Steeds een andere stand:</b> zet je voet elke keer op dezelfde plek.</li></ul>'],
        ['Een vaste routine', '<p>Doe voor elke beurt hetzelfde: voet neerzetten, ademen, richten, gooien. Die routine helpt ook onder druk.</p>'],
        ['Materiaal', '<p>Vliegt je pijl vreemd? Probeer een andere <a href="#gids-flights-en-shafts">flight of shaft</a> voordat je een nieuwe set koopt.</p>']
      ],
      rel: ['grip-en-stand', 'concentratie', 'flights-en-shafts'] },

    { id: 'concentratie', cat: 'beter', level: 'Gevorderd', title: 'Concentratie en rust aan de oche',
      intro: 'Darts is voor een groot deel een spel in je hoofd.',
      s: [
        ['Tips', '<ul><li><b>Eén pijl tegelijk:</b> denk niet aan de score, alleen aan deze worp.</li><li><b>Adem rustig uit</b> voordat je gooit.</li><li><b>Neem je tijd</b>, maar blijf in je ritme.</li><li><b>Na een slechte beurt:</b> loop rustig terug en begin opnieuw met je routine.</li></ul>'],
        ['Oefen onder druk', '<p>Speel tijdens het trainen spellen met een doel, zoals <a href="#gids-121-challenge">121</a> of <a href="#gids-halve-it">Halve It</a>. Dan went het gevoel dat een pijl ertoe doet.</p>']
      ],
      rel: ['consistente-worp', 'trainingsschema'] },

    { id: 'trainingsschema', cat: 'beter', level: 'Iedereen', title: 'Thuis trainen: een simpel trainingsschema',
      intro: 'Met 30 minuten een paar keer per week word je al snel beter. Een voorbeeld:',
      s: [
        ['Schema van 30 minuten', '<ol><li><b>Inwerpen (5 min):</b> rustig op de 20 en de bull.</li><li><b>Scoren (10 min):</b> 20 beurten op de triple 20, noteer het totaal.</li><li><b>Dubbels (10 min):</b> <a href="#gids-bobs-27">Bob’s 27</a> of rond de klok op dubbels.</li><li><b>Wedstrijdje (5 min):</b> een leg <a href="#gids-501">501</a> of de <a href="#gids-checkout-challenge">Checkout Challenge</a>.</li></ol>'],
        ['Houd het bij', '<p>Schrijf je scores op of gebruik de <a href="#dartcounter">dartcounter</a>. Zo zie je dat je vooruitgaat, en dat motiveert.</p>' + tip('Liever vaak kort dan één keer lang. Je spieren onthouden de beweging beter.')]
      ],
      shop: [['webshop-training', 'Training en elektronica'], ['webshop-boeken', 'Boeken']], rel: ['gemiddelde-verbeteren', 'dubbels-trainen'] },

    /* ---------------- E. Spellen ---------------- */
    { id: '501', cat: 'spellen', level: 'Iedereen', title: '501', game: { spelers: '2 of meer (ook in teams)', tijd: '5–10 min per leg' },
      intro: 'Het wedstrijdspel van het WK: van 501 naar 0, uitgooien op een double.',
      s: [['Doel', '<p>Als eerste precies op 0 uitkomen.</p>'], ['Zo werkt het', '<p>Om de beurt drie pijlen. Je score gaat van je resterende punten af. De laatste pijl moet een double of de bullseye zijn.</p>'], ['Punten', '<p>Te veel gegooid, op 1 uitgekomen of op 0 zonder double? Dan is het bust en telt de beurt niet.</p>'], ['Variaties', '<p>Spelen zonder dubbel uitgooien (makkelijker), in legs of in sets. Alle details staan in <a href="#gids-hoe-werkt-501">hoe werkt 501</a>.</p>']],
      rel: ['hoe-werkt-501', '301', 'checkouts'] },
    { id: '301', cat: 'spellen', level: 'Beginner', title: '301', game: { spelers: '2 of meer', tijd: '3–6 min per leg' },
      intro: 'Net als 501, maar korter.',
      s: [['Doel', '<p>Als eerste van 301 naar precies 0.</p>'], ['Zo werkt het', '<p>Hetzelfde als 501: aftellen en uitgooien op een double.</p>'], ['Variatie: dubbel in', '<p>In sommige competities moet je ook <b>beginnen</b> met een double: pas als je een double raakt, gaat het tellen.</p>']],
      rel: ['501', 'hoe-werkt-501'] },
    { id: 'cricket', cat: 'spellen', level: 'Iedereen', title: 'Cricket', game: { spelers: '2 (of twee teams)', tijd: '10–20 min' },
      intro: 'Een tactisch spel waarin je nummers moet “sluiten”.',
      s: [['Doel', '<p>Sluit de 15 tot en met 20 en de bull, en heb evenveel of meer punten dan je tegenstander.</p>'], ['Zo werkt het', '<p>Een nummer sluit je met drie raken: een single telt één, een double twee, een triple drie. Bij de bull telt de 25 als één en de bullseye als twee.</p>'], ['Punten', '<p>Heb jij een nummer gesloten en je tegenstander nog niet? Dan krijg je punten voor elke extra raak op dat nummer.</p>' + ex('Jij hebt de 20 dicht en gooit triple 20: je krijgt 60 punten.')], ['Variaties', '<p><b>Cut-throat:</b> je punten gaan juist naar je tegenstanders, en wie de minste punten heeft wint. Speel Cricket ook in onze <a href="#dartcounter">dartcounter</a>.</p>']],
      rel: ['killer', 'shanghai'] },
    { id: 'around-the-clock', cat: 'spellen', level: 'Beginner', title: 'Rond de klok (Around the Clock)', game: { spelers: '1 of meer', tijd: '5–15 min' },
      intro: 'Het ideale spel om te beginnen en om je precisie te trainen.',
      s: [['Doel', '<p>Raak 1 tot en met 20 op volgorde en eindig op de bull.</p>'], ['Zo werkt het', '<p>Om de beurt drie pijlen. Raak je het nummer waar je op staat, dan ga je naar het volgende. Wie het eerst rond is, wint.</p>'], ['Variaties', '<ul><li>Alleen <b>dubbels</b> of alleen <b>triples</b> tellen.</li><li>Een double laat je één nummer overslaan, een triple twee.</li></ul>' + tip('Speel het in onze <a href="#dartcounter">dartcounter</a>.')]],
      rel: ['dubbels-trainen', 'shanghai'] },
    { id: 'shanghai', cat: 'spellen', level: 'Iedereen', title: 'Shanghai', game: { spelers: '2 of meer', tijd: '10 min' },
      intro: 'Een spel met één bijzondere manier om meteen te winnen.',
      s: [['Doel', '<p>De meeste punten na zeven rondes, of meteen winnen met een “Shanghai”.</p>'], ['Zo werkt het', '<p>In ronde 1 gooi je alleen op de 1, in ronde 2 op de 2, enzovoort tot en met de 7. Alleen pijlen op het nummer van die ronde tellen: single × 1, double × 2, triple × 3.</p>'], ['Shanghai!', '<p>Gooi je in één beurt een <b>single, double én triple</b> van het rondenummer, dan win je direct.</p>' + ex('Ronde 4: single 4, double 4 en triple 4 = Shanghai.')], ['Variaties', '<p>Speel tot en met de 20 voor een langer spel.</p>']],
      rel: ['halve-it', 'around-the-clock'] },
    { id: 'killer', cat: 'spellen', level: 'Iedereen', title: 'Killer', game: { spelers: '3 of meer (ook met 2)', tijd: '10–20 min' },
      intro: 'Het gezelligste spel voor een groep.',
      s: [['Doel', '<p>Als laatste overblijven.</p>'], ['Zo werkt het', '<ol><li>Iedereen krijgt een eigen nummer, bijvoorbeeld door met je andere hand te gooien.</li><li>Raak de <b>double van je eigen nummer</b>: dan ben je “killer”.</li><li>Als killer gooi je op de doubles van anderen. Elke raak kost hen een leven.</li></ol>'], ['Punten', '<p>Iedereen begint met drie (of vijf) levens. Raak je als killer je eigen double, dan verlies je zelf een leven.</p>'], ['Speel het', '<p>Killer zit in onze <a href="#dartcounter">dartcounter</a>.</p>']],
      rel: ['cricket', 'halve-it'] },
    { id: 'bobs-27', cat: 'spellen', level: 'Gevorderd', title: 'Bob’s 27', game: { spelers: '1 (training)', tijd: '10 min' },
      intro: 'Een bekende dubbeltraining, bedacht door oud-wereldkampioen Bob Anderson.',
      s: [['Doel', '<p>Zo veel mogelijk punten halen zonder onder nul te komen.</p>'], ['Zo werkt het', '<p>Je begint met <b>27 punten</b>. Elke ronde gooi je drie pijlen op één double: eerst double 1, dan double 2, enzovoort tot double 20 (en eventueel de bull).</p>'], ['Punten', '<ul><li>Elke raak telt de waarde van de double erbij (double 1 = 2, double 2 = 4).</li><li>Raak je niets, dan gaat de waarde van die double eraf.</li><li>Kom je onder nul, dan is het spel voorbij.</li></ul>' + ex('Je begint op 27 en raakt double 1 twee keer: 27 + 2 + 2 = 31.')]],
      rel: ['dubbels-trainen', 'checkout-challenge'] },
    { id: 'halve-it', cat: 'spellen', level: 'Iedereen', title: 'Halve It', game: { spelers: '2 of meer', tijd: '10–15 min' },
      intro: 'Een spannend spel waarin één slechte beurt je de helft van je punten kost.',
      s: [['Doel', '<p>De meeste punten aan het eind.</p>'], ['Zo werkt het', '<p>Spreek vooraf een rij doelen af, bijvoorbeeld: 20, 16, een willekeurige double, 17, een willekeurige triple, 19 en de bull. Elke ronde gooi je op het volgende doel.</p>'], ['Punten', '<p>Je telt de punten van de pijlen die het doel raken. Raak je het doel <b>helemaal niet</b>, dan wordt je totaal <b>gehalveerd</b>.</p>'], ['Variaties', '<p>Kies zelf andere doelen, bijvoorbeeld alleen dubbels.</p>']],
      rel: ['shanghai', 'concentratie'] },
    { id: 'checkout-challenge', cat: 'spellen', level: 'Gevorderd', title: 'Checkout Challenge', game: { spelers: '1 of meer', tijd: '10 min' },
      intro: 'Train uitgooien onder druk.',
      s: [['Doel', '<p>Zo veel mogelijk checkouts afmaken.</p>'], ['Zo werkt het', '<p>Kies (of laat de computer kiezen) een score tussen 2 en 170. Je hebt <b>drie beurten</b> (negen pijlen) om die precies uit te gooien. Lukt het, dan krijg je een punt.</p>'], ['Variaties', '<p>Begin met scores tot 60 en maak het steeds moeilijker. Probeer ook onze <a href="#gids-checkout-uitdaging">checkout-uitdaging</a> om routes te leren.</p>']],
      rel: ['121-challenge', 'checkouts'] },
    { id: '121-challenge', cat: 'spellen', level: 'Gevorderd', title: '121 Challenge', game: { spelers: '1 (training)', tijd: '10–15 min' },
      intro: 'Een populaire training om hogere checkouts te oefenen.',
      s: [['Doel', '<p>Zo hoog mogelijk komen.</p>'], ['Zo werkt het', '<p>Je begint op <b>121</b> en hebt negen pijlen om uit te gooien. Lukt het, dan ga je naar 122. Lukt het niet, dan ga je één terug (nooit lager dan 121).</p>'], ['Variaties', '<p>Geef jezelf zes pijlen in plaats van negen, of houd bij wat je hoogste score ooit was.</p>']],
      rel: ['checkout-challenge', 'dubbels-trainen'] },

    /* ---------------- WK en toernooien ---------------- */
    { id: 'wk-darts-uitgelegd', cat: 'wk', level: 'Iedereen', title: 'Het WK Darts uitgelegd',
      intro: 'Elk jaar rond kerst kijkt heel Nederland naar het WK Darts van de PDC in Londen.',
      s: [
        ['Waar en wanneer?', '<p>Het WK wordt gespeeld in <b>Alexandra Palace</b> (“Ally Pally”) in Londen, van half december tot begin januari. De winnaar krijgt de <b>Sid Waddell Trophy</b>.</p>'],
        ['Hoe werkt het format?', '<p>Er wordt <b>501 in sets</b> gespeeld: wie als eerste 3 legs wint, wint de set. In de eerste rondes speel je om een paar sets, en dat aantal loopt op tot de finale. Het actuele schema staat bij <a href="#wk-programma">het programma</a>.</p>'],
        ['Wie doen er mee?', '<p>De beste spelers van de wereldranglijst zijn rechtstreeks geplaatst. De andere plekken gaan naar spelers die zich via toernooien en kwalificaties plaatsen. Bij de loting worden de best geplaatste spelers verdeeld over het schema, zodat ze elkaar niet al vroeg treffen.</p>'],
        ['Volg het hier', '<p>Op onze <a href="#wk">WK-pagina</a> vind je uitslagen, programma, ranglijst en spelers per land. Er is geen officiële samenwerking met de PDC.</p>']
      ],
      rel: ['ranglijst-uitgelegd', 'toernooien-door-het-jaar', 'pijlen-van-de-profs'] },
    { id: 'ranglijst-uitgelegd', cat: 'wk', level: 'Iedereen', title: 'Hoe werkt de wereldranglijst (Order of Merit)?',
      intro: 'Waarom staat de ene speler hoger dan de andere?',
      s: [
        ['Prijzengeld telt', '<p>De PDC-ranglijst heet de <b>Order of Merit</b>. Hij is gebaseerd op het <b>prijzengeld</b> dat spelers in de afgelopen <b>twee jaar</b> verdienden bij erkende toernooien.</p>'],
        ['Wat betekent dat?', '<p>Oud prijzengeld valt na twee jaar af. Wie een groot toernooi wint, stijgt snel, maar moet dat twee jaar later opnieuw “verdedigen”.</p>'],
        ['Op Bullseye180', '<p>Bekijk de <a href="#wk-ranglijst">ranglijst van het WK</a> met de status van elke speler.</p>']
      ],
      rel: ['wk-darts-uitgelegd', 'toernooien-door-het-jaar'] },
    { id: 'toernooien-door-het-jaar', cat: 'wk', level: 'Iedereen', title: 'De grote darttoernooien door het jaar',
      intro: 'Na het WK gaat het dartseizoen gewoon door. De bekendste toernooien op een rij.',
      s: [
        ['Premier League Darts', '<p>Van ongeveer februari tot mei spelen de topspelers elke week op donderdagavond in een andere stad. De beste vier gaan door naar de play-offs.</p>'],
        ['World Matchplay', '<p>Een groot toernooi in de zomer in Blackpool, gespeeld in legs in plaats van sets.</p>'],
        ['World Grand Prix', '<p>In het najaar. Bijzonder: je moet <b>beginnen én eindigen op een double</b> (double in, double out).</p>'],
        ['European Tour', '<p>Een reeks toernooien in Europa, ook in Nederland en Duitsland. Spelers kwalificeren zich per toernooi.</p>'],
        ['En verder', '<p>Bijvoorbeeld de <b>UK Open</b>, de <b>Grand Slam of Darts</b> en de <b>Players Championship Finals</b>. Data en locaties wisselen per jaar: kijk voor het actuele programma op de site van de PDC.</p>']
      ],
      rel: ['wk-darts-uitgelegd', 'ranglijst-uitgelegd'] },
    { id: 'pijlen-van-de-profs', cat: 'wk', level: 'Iedereen', title: 'Met welke dartpijlen gooien de profs?',
      intro: 'Veel topspelers hebben een eigen “signature”-set bij een dartmerk.',
      s: [
        ['Signature-sets', '<p>Een signature-set is een set dartpijlen die een merk samen met een speler maakt, vaak in de kleuren van die speler. Ze zijn er meestal in meerdere gewichten.</p>'],
        ['Is dat iets voor jou?', '<p>Een spelersset is leuk, maar kies vooral op gewicht en grip. Wat bij Michael van Gerwen past, hoeft niet bij jou te passen. Lees ook <a href="#gids-dartpijlen-uitgelegd">dartpijlen uitgelegd</a>.</p>'],
        ['In de webshop', '<p>Je vindt de spelerssets in onze webshop. Sorteer op “Spelerssets eerst”.</p>']
      ],
      shop: [['webshop-dartpijlen', 'Dartpijlen van de profs']], rel: ['dartpijlen-uitgelegd', 'wk-darts-uitgelegd'] }
  ];

  /* ---------------- F. Begrippen ---------------- */
  G.terms = [
    ['180 (maximum)', 'De hoogste score in één beurt: drie pijlen in de triple 20.'],
    ['Average (gemiddelde)', 'De gemiddelde score per beurt van drie pijlen.'],
    ['Barrel', 'Het metalen deel van de pijl waar je hem vasthoudt.'],
    ['Bogey-nummer', 'Een score die je niet in één beurt kunt uitgooien, zoals 169 of 159.'],
    ['Bounce-out', 'Een pijl die terugstuitert en niet in het bord blijft. Telt niet.'],
    ['Bull / bullseye', 'Het midden van het bord. Bullseye = 50, outer bull = 25.'],
    ['Bust', 'Te veel gegooid, op 1 uitgekomen of op 0 zonder double. De beurt telt niet.'],
    ['Checkout', 'De pijlen waarmee je de leg uitgooit, eindigend op een double.'],
    ['Double', 'De smalle buitenring. Telt dubbel.'],
    ['Double in, double out', 'Je moet met een double beginnen én eindigen.'],
    ['Flight', 'Het “veertje” achter op de pijl dat hem stabiel laat vliegen.'],
    ['Leg', 'Eén potje, bijvoorbeeld van 501 naar 0.'],
    ['Madhouse', 'Op double 1 staan: de lastigste finish.'],
    ['Negendarter (nine-darter)', 'Een leg 501 uitgooien met maar negen pijlen, bijvoorbeeld 180, 180 en 141.'],
    ['Oche', 'De werplijn waar je achter staat.'],
    ['Order of Merit', 'De wereldranglijst van de PDC, gebaseerd op prijzengeld van twee jaar.'],
    ['Set', 'Een aantal legs. Op het WK: wie eerst 3 legs wint, wint de set.'],
    ['Shaft', 'Het steeltje tussen barrel en flight.'],
    ['Shanghai', 'Single, double en triple van hetzelfde nummer in één beurt. Ook de naam van een spel.'],
    ['Sisal', 'Het vezelmateriaal waar een steeltip-dartbord van gemaakt is.'],
    ['Spider', 'De metalen draden die de vakken op het bord scheiden.'],
    ['Ton', 'Een score van 100 in één beurt. Ton-plus is meer dan 100, ton-40 is 140.'],
    ['Triple (treble)', 'De smalle binnenring. Telt drie keer.'],
    ['Tungsten', 'Een zwaar metaal voor dunne, zware barrels.'],
    ['Whitewash', 'Een wedstrijd winnen zonder een leg of set af te geven.']
  ];

  /* ---------------- Dagelijkse darttip ---------------- */
  G.tips = [
    'Gooi elke pijl met dezelfde routine. Herhaling wint van kracht.',
    'Mis je de triple 20 steeds naar links? Zet je voet een paar centimeter anders, niet je arm.',
    'Op 32 staan is fijn: mis je double 16 naar binnen, dan heb je nog double 8 en double 4.',
    'Train vaak kort in plaats van één keer lang.',
    'Adem rustig uit voordat je gooit.',
    'Een nieuwe flight kost weinig en kan je pijl al anders laten vliegen.',
    'Draai je dartbord af en toe een stukje. Dan slijt het gelijkmatig.',
    'Speel Rond de klok om alle vakken te leren kennen.',
    'Kijk naar het doel, niet naar je pijl.',
    'Houd je elleboog stil: alleen je onderarm beweegt.',
    'Leer de checkouts van 2 tot 100 uit je hoofd. Daarna gaat het vanzelf.',
    'Na een slechte beurt: loop rustig terug en begin opnieuw met je routine.'
  ];

  /* ---------------- Quizvragen ---------------- */
  G.quiz = [
    ['Hoeveel punten is de bullseye waard?', ['25', '50', '60'], 1, 'het-dartbord'],
    ['Wat is de hoogste score met drie pijlen?', ['150', '170', '180'], 2, 'het-dartbord'],
    ['Op welke hoogte hangt het midden van de bull?', ['1,63 m', '1,73 m', '1,83 m'], 1, 'afstanden-en-hoogtes'],
    ['Hoe ver ligt de oche van het bord bij steeltip?', ['2,37 m', '2,44 m', '2,93 m'], 0, 'afstanden-en-hoogtes'],
    ['Wat is de hoogste checkout?', ['160', '170', '180'], 1, 'checkouts'],
    ['Wat gebeurt er als je in 501 op 1 uitkomt?', ['Je hebt gewonnen', 'Bust: de beurt telt niet', 'Je mag nog een pijl'], 1, 'hoe-werkt-501'],
    ['Wat is een “ton”?', ['Een score van 100', 'Een gemiste pijl', 'Een set van drie legs'], 0, 'begrippen'],
    ['Welke score kun je NIET in één beurt uitgooien?', ['170', '167', '169'], 2, 'checkouts'],
    ['Hoeveel pijlen heb je minimaal nodig voor een leg 501?', ['6', '9', '12'], 1, 'begrippen'],
    ['Welke nummers spelen mee bij Cricket?', ['1 t/m 6', '15 t/m 20 en de bull', 'Alle nummers'], 1, 'cricket'],
    ['Wat betekent “double in, double out”?', ['Twee pijlen per beurt', 'Beginnen en eindigen op een double', 'Dubbele punten'], 1, 'toernooien-door-het-jaar'],
    ['Waar wordt het WK Darts van de PDC gespeeld?', ['Blackpool', 'Alexandra Palace, Londen', 'Ahoy, Rotterdam'], 1, 'wk-darts-uitgelegd']
  ];
})();
