/* ==========================================================
   Bullseye180.nl — partnercodes (affiliate)
   Vul hier je codes in. Leeg = gewone links zonder partnercode.
   Je kunt dezelfde codes gebruiken als bij De Feestplanner, en ze
   later altijd hier aanpassen: alle knoppen op de site veranderen mee.
   ========================================================== */
window.B180 = window.B180 || {};

B180.partners = {
  /* bol.com Partnerprogramma: je site-ID (alleen cijfers).
     Tip: maak in je bol-partneraccount een aparte site voor Bullseye180,
     dan zie je de kliks en verdiensten los van De Feestplanner. */
  bol: { siteId: '1567929' }, // tijdelijk: site-ID van De Feestplanner (www.defeestplanners.nl)

  /* Amazon PartnerNet: je tracking-ID, bijvoorbeeld 'bullseye180-21'.
     Ook hier kun je een extra tracking-ID naast die van De Feestplanner aanmaken. */
  amazon: { tag: 'defeestplanne-21' }, // tijdelijk: tracking-ID van De Feestplanner

  /* Optioneel: extra winkels als derde knop, per categorie.
     Voorbeeld (haal de // weg en vul je eigen gegevens in):
     { name: 'Feestwinkel', color: '#7C3AED', cats: ['feest', 'cadeaus'], url: q => 'https://www.voorbeeld.nl/zoeken?q=' + encodeURIComponent(q) + '&partner=JOUWCODE' }
  */
  extra: [
    // { name: 'Feestwinkel', color: '#7C3AED', cats: ['feest'], url: q => 'https://www.voorbeeld.nl/zoeken?q=' + encodeURIComponent(q) }
  ]
};
