/* ==========================================================
   WK Darts 2027 (PDC World Darts Championship 2026/27)
   Alexandra Palace, Londen · 11 december 2026 t/m 3 januari 2027
   Handmatig bijgewerkt: pas `updated`, `sessions` en `notes` aan.
   Tijden in Nederlandse tijd. Score leeg = nog niet gespeeld.
   Formaat wedstrijd: [thuis, uit, sets thuis, sets uit]; seed tussen haakjes in de naam.
   ========================================================== */
window.B180 = window.B180 || {};

B180.wk = {
  updated: '2026-12-13T20:00',
  venue: 'Alexandra Palace (Great Hall), Londen',
  dates: '11 december 2026 – 3 januari 2027',
  champion: 'Luke Littler (2025 & 2026)',
  sources: 'Uitslagen via Sky Sports, ESPN, Sporting Life en NOS',

  sessions: [
    { date: '2026-12-11', time: '20:00', round: 'Ronde 1', m: [
      ['(32) Joe Cullen', 'Tommy Morris', 3, 1], ['Max Hopp', 'Greg Ritchie', 3, 2],
      ['(1) Luke Littler', 'Christian Kist', 3, 0], ['Jeffrey de Graaf', 'David Fidler', 3, 0]] },
    { date: '2026-12-12', time: '13:30', round: 'Ronde 1', m: [
      ['Scott Williams', 'Jeffrey de Zwaan', 3, 0], ['(25) Cameron Menzies', 'Jack Drayton', 0, 3],
      ['Callan Rydz', 'Kaya Baysal', 3, 0], ['(11) Wessel Nijman', 'Jamai van den Herik', 3, 2]] },
    { date: '2026-12-12', time: '20:00', round: 'Ronde 1', m: [
      ['Maik Kuivenhoven', 'Adam Sevada', 2, 3], ['(26) Niels Zonneveld', 'Gary Mawson', 3, 0],
      ['(8) James Wade', 'Beau Greaves', 0, 3], ['Gabriel Clemens', 'Mal Cuming', 3, 2]] },
    { date: '2026-12-13', time: '13:30', round: 'Ronde 1', m: [
      ['Ian White', 'Kam Weng Cheng', 3, 0], ['Connor Scutt', 'Carl Wilson', 3, 1],
      ['(28) Andrew Gilding', 'Lok Yin Lee', 3, 0], ['(16) Chris Dobey', 'Cor Dekker', 2, 3]] },
    { date: '2026-12-13', time: '20:00', round: 'Ronde 1', m: [
      ['Madars Razma', 'Paolo Nebrida'], ['Lukas Wenig', 'Vicky Pruim'],
      ['(2) Gian van Veen', 'Fred Krueger'], ['(18) Gary Anderson', 'Jurjen van der Velde']] },
    { date: '2026-12-14', time: '13:30', round: 'Ronde 1', m: [
      ['Kim Huybrechts', 'Haruki Muramatsu'], ['(24) Rob Cross', 'Derek Coulson'],
      ['(7) Ross Smith', 'Rusty-Jake Rodriguez'], ['Michael Smith', 'Brody Klinge']] },
    { date: '2026-12-14', time: '20:00', round: 'Ronde 1', m: [
      ['Justin Hood', 'Daniel Larsson'], ['(31) Daryl Gurney', 'Andras Borbely'],
      ['Alan Soutar', 'Alexander Merkx'], ['(14) Ryan Searle', 'Tom Sykes']] },
    { date: '2026-12-15', time: '13:30', round: 'Ronde 1', m: [
      ['Cristo Reyes', 'Archie Self'], ['James Hurrell', 'Charlie Manby'],
      ['(5) Jonny Clayton', 'Joe Hunt'], ['(22) Damon Heta', 'Anton Ostlund']] },
    { date: '2026-12-15', time: '20:00', round: 'Ronde 1', m: [
      ['Sebastian Bialecki', 'Christian Perez'], ['Rob Owen', 'David Cameron'],
      ['(17) Kevin Doets', 'Dawid Herberg'], ['(13) Josh Rock', 'Adam Gawlas']] },
    { date: '2026-12-16', time: '13:30', round: 'Ronde 1', m: [
      ['Karel Sedlacek', 'David Munyua'], ['Raymond van Barneveld', 'Gemma Hayter'],
      ['(4) Luke Humphries', 'Owen Bates'], ['(30) Niko Springer', 'Tom Bissell']] },
    { date: '2026-12-16', time: '20:00', round: 'Ronde 1', m: [
      ['Mensur Suljovic', 'Stef Kosters'], ['Ritchie Edhouse', 'Darius Labanauskas'],
      ['(23) Dirk van Duijvenbode', 'Rudie van Staden'], ['(10) Stephen Bunting', 'Motomu Sakai']] },
    { date: '2026-12-17', time: '20:00', round: 'Ronde 1', m: [
      ['Bradley Brooks', 'Paul Krohne'], ['(20) Jermaine Wattimena', 'Jesus Salate'],
      ['(3) Gerwyn Price', 'Raymond Smith'], ['Ricky Evans', 'Darryl Pilgrim']] },
    { date: '2026-12-18', time: '13:30', round: 'Ronde 1', m: [
      ['Brendan Dolan', 'Ryuta Arihara'], ['(27) Ryan Joyce', 'Leon Weber'],
      ['Peter Wright', 'Henry Coates'], ['(12) Martin Schindler', 'Mario Vandenbogaerde']] },
    { date: '2026-12-18', time: '20:00', round: 'Ronde 1', m: [
      ['Mickey Mansell', 'Cam Crabtree'], ['Keane Barry', 'Fallon Sherrock'],
      ['(6) Michael van Gerwen', 'Jose Marques'], ['(29) William O\'Connor', 'Lihao Wen']] },
    { date: '2026-12-19', time: '13:30', round: 'Ronde 1', m: [
      ['Richard Veenstra', 'Man Lok Leung'], ['Dave Chisnall', 'Lisa Ashton'],
      ['(21) Krzysztof Ratajski', 'Jim Long'], ['(15) Danny Noppert', 'Brayden Hall']] },
    { date: '2026-12-19', time: '20:00', round: 'Ronde 1', m: [
      ['Mike De Decker', 'Nitin Kumar'], ['Ricardo Pietreczko', 'Daniel Klose'],
      ['(9) Nathan Aspinall', 'Jimmy van Schie'], ['(19) Luke Woodhouse', 'Ben Robb']] }
  ],

  /* Verdere rondes: wedstrijden worden bekend zodra de vorige ronde klaar is */
  later: [
    { from: '2026-12-20', to: '2026-12-23', round: 'Ronde 2', format: 'Best of 5 sets', info: '32 wedstrijden, middag (13:30) en avond (20:00)' },
    { from: '2026-12-27', to: '2026-12-29', round: 'Ronde 3', format: 'Best of 7 sets', info: '16 wedstrijden' },
    { from: '2026-12-29', to: '2026-12-30', round: 'Ronde 4', format: 'Best of 7 sets', info: 'Laatste 16' },
    { from: '2027-01-01', to: '2027-01-01', round: 'Kwartfinales', format: 'Best of 9 sets', info: '13:30 en 20:00' },
    { from: '2027-01-02', to: '2027-01-02', round: 'Halve finales', format: 'Best of 11 sets', info: 'Vanaf 20:30' },
    { from: '2027-01-03', to: '2027-01-03', round: 'Finale', format: 'Best of 13 sets', info: 'Vanaf 21:00' }
  ],

  prize: [['Winnaar', 1000000], ['Finalist', 400000], ['Halve finale', 200000], ['Kwartfinale', 100000], ['Ronde 4', 60000], ['Ronde 3', 35000], ['Ronde 2', 25000], ['Ronde 1', 15000]],
  prizeTotal: 5000000,

  notes: [
    'Beau Greaves wint met 3-0 van achtste reekshoofd James Wade en is pas de tweede vrouw die een WK-wedstrijd wint.',
    'Cor Dekker schakelt zestiende reekshoofd Chris Dobey uit in een beslissende vijfde set.',
    'Titelverdediger Luke Littler opent met 3-0 tegen Christian Kist, met een gemiddelde van 102,10.',
    'Jack Drayton verrast met 3-0 tegen reekshoofd Cameron Menzies.'
  ]
};
