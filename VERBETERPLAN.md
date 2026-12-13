# Bullseye180: analyse en verbeterplan (december 2026)

## Fase 1: analyse

| Onderdeel | Bevinding |
|---|---|
| Pagina's | Home, webshop (17 categorieën, 142 producten), productpagina's, WK-overzicht, uitslagen, programma, spelers per land, dartcounter, over ons, contact, FAQ, disclaimer, privacy |
| Werkt goed | Dartcounter, bol-koppeling (foto, prijs, productlink), partnercodes, filters, zoeken, WK-data |
| SEO | Alle pagina's op één URL met `#`-adressen: Google ziet maar één pagina. Geen per-pagina titels, deelafbeelding of sitemap |
| Code | Ongeveer 25% van de CSS was ongebruikt (oude winkelwagen, competitie, modals) |
| Snelheid | Dartbord-SVG voor elk product opnieuw berekend; hero-foto niet vooraf geladen |
| Beveiliging | Geen security-headers |
| Functies | Dartcounter bewaarde geen geschiedenis; geen spelersprofielen, ranglijst, favorieten of feedback na acties |
| Toegankelijkheid | Geen skip-link; verder redelijke focusstijlen en labels |

## Fase 2–6: uitgevoerd

1. **Echte URL's**, zoals `/webshop/dartborden`, `/wk/speler/gian-van-veen` en `/dartcounter`. Oude `#`-links worden automatisch doorgestuurd.
2. **SEO**: titel, beschrijving, canonical en Open Graph per pagina; deelafbeelding `og.jpg`; `sitemap.xml` (246 URL's), `robots.txt` en JSON-LD. Een 404-pagina krijgt `noindex`.
3. **Beveiliging**: CSP, nosniff, referrer- en permissions-policy en frame-bescherming (`vercel.json`).
4. **Snelheid**: CSS opgeschoond (65 → 50 kB), bordtekening gecachet, hero vooraf geladen, assets met cache-headers.
5. **Nieuwe functies**:
   - Dartcounter bewaart wedstrijden: first-9-gemiddelde, beste leg, records
   - *Mijn Bullseye*: statistiekkaarten, voortgangsgrafiek, spelers vergelijken, wedstrijdgeschiedenis, favorieten, back-up en wissen
   - WK-spelersprofielen (128) met plaatsing, wedstrijden en hun signature-darts
   - WK-ranglijst (Order of Merit top 40) met status
   - Favoriete spelers en producten, met een band op de homepage ("speelt vandaag om 20:00")
   - Toast-meldingen na acties, laadanimatie voor productfoto's en een skip-link
6. **Getest**: alle 247 pagina's gecrawld op desktop en mobiel (geen fouten, geen horizontaal scrollen, geen CSP-meldingen); formulieren, zoeken, filters, favorieten, dartcounter en Mijn Bullseye.

## Bewust niet gedaan

- Geen accounts of database: alle persoonlijke gegevens staan op het apparaat van de bezoeker. Een echte community (profielen tussen gebruikers) vraagt om een backend met inloggen.
- Geen checkout-percentage: daarvoor moet je per beurt invoeren hoeveel pijlen je op een dubbel gooide. Dat maakt het invoeren trager.

## Volgende stappen

- `bullseye180.nl` koppelen en `SITE` in `scripts/sitemap.js` aanpassen
- Eigen bol- en Amazon-partnercodes voor Bullseye180
- Automatische WK-updates (geplande taak)

## Vereenvoudiging (13 december 2026)

**Analyse:** de homepage was op mobiel 7.650 px lang, met 10 blokken (hero, USP-balk, 5 grote categorieën + 12 tegels, dartcounter-demo, WK-promo, slogan-banner, WK-hub met tabbladen en 8 producten). Op het scherm stonden veel kleuren tegelijk (rood/groen strepen, goud, blauw en oranje knoppen). Het menu had 6 punten plus 3 iconen, met dubbele links.

**Wat is veranderd:**
- Homepage: korte intro met drie startknoppen (Webshop, WK Darts, Dartcounter), daarna het WK-blok (vandaag + laatste uitslagen), 8 categorieën, 4 populaire producten en een dartcounter-balk. Mobiel nu ongeveer half zo lang.
- Navigatie: desktop-menu met Webshop, WK Darts en Dartcounter. Op mobiel een vaste onderbalk (Webshop, WK Darts, Counter, Favorieten, Meer). Over ons, Contact en Vragen staan onder "Meer" en in de footer.
- Design: één accentkleur (goud), rustige achtergrond, het rood-groene dartbordstreepje alleen nog onder de header. Rood en groen alleen voor 'live' en winst/verlies.
- Productkaarten: zonder labels, met een rustige prijs en twee gelijke knoppen (bol.com en Amazon met een gekleurd stipje).
- Dartcounter: sets, uitgooien en caller-stem achter "Meer opties".
- WK: feiten als één compacte regel, submenu horizontaal scrollbaar op mobiel.

Er is geen functionaliteit verwijderd: alle pagina's, links, favorieten, statistieken, filters en de dartcounter werken zoals voorheen (crawl van 247 pagina's en alle flowtests groen).

## Gebruikerstest en verbeteringen (13 december 2026, avond)

**Kritiek (opgelost)**
- Contactformulier en nieuwsbrief deden alsof ze iets verstuurden, maar er gebeurde niets; een niet-bestaand e-mailadres stond op de contactpagina. → Berichten en aanmeldingen worden nu echt opgeslagen (`api/contact.js`, met spamval en limiet) en staan in /beheer → Berichten (beantwoorden via mail, verwijderen, adressen kopiëren). Foutmeldingen zijn eerlijk als versturen niet lukt.
- Verkeerde bol-foto's (bijv. make-up bij "Darts pet"). → Strengere koppeling; per product "Geen bol-foto" in het beheer.
- Telefoons toonden een oude versie van de vormgeving. → Versienummer op alle CSS/JS.

**Hoog**
- Dartcounter vol Engelse termen (First 9, Rematch, Double out, MPR, Ton-40) en livestream-knoppen die beginners in de weg zitten. → Nederlands ("Eerste 9 pijlen", "Nog een keer", "Uitgooien op een dubbel", "Raak per beurt"), uitleg van gemiddelde en leg, livestream-opties in een uitklapmenu.
- "Mijn Bullseye" vs "Favorieten" door elkaar. → Overal "Favorieten".
- Productpagina zei altijd "zoekresultaten", ook bij een directe productlink. → Tekst klopt nu in beide gevallen.

**Gemiddeld**
- Webshop toonde 200+ producten in één lange lijst. → 24 per keer met "Toon meer producten".
- "Order of Merit" onduidelijk. → Uitgelegd als wereldranglijst.

**Laag**
- Tekst onder 12 px (onderbalk, labels) en kleine tikvlakken ("of bij Amazon", "Volg live"). → Minimaal 12 px en 40 px hoog.
- Thema rustiger: geen rood-groene streep, strak logo, rechte koppen, één goudaccent.

**Behouden:** alle pagina's, webshop met filters en favorieten, WK (uitslagen, programma, ranglijst, landen, spelersprofielen), dartcounter met alle spellen, beheer, zoeken, statistieken.

**Getest:** 340 pagina's mobiel + desktop zonder fouten of horizontaal scrollen, alle 203 productpagina's, scenario's nieuwe bezoeker / darter / mobiel / beginner / terugkerend, formulieren (fout en goed), beheer (inloggen, producten, WK, berichten, statistieken), dartcounter (501, bord, Cricket, Killer, Rond de klok).

**Niet te testen vanuit de ontwikkelomgeving:** echte bol-foto's (bol-API alleen live bereikbaar) en de echte Upstash-opslag; die zijn met een nagebootste opslag getest.

**Open:** nieuwsbrief verzenden gebeurt nog met de hand (adressen kopiëren uit het beheer); eigen bol/Amazon-partnercodes; eigen domein.

## Vervolgfase: assortiment en productpresentatie (13 december 2026)

**Assortiment:** 203 → 298 producten, 2 nieuwe categorieën (Complete sets, Training & elektronica). Nieuwe merken: Mission, Shot, Cosmo (darts/cases/shafts), Pentathlon, Scolia, Granboard (L-Style was er al; uitgebreid). Alleen bestaande producten; prijzen, foto's en specificaties komen live van bol.com — niets verzonnen.

**Productpagina:** foto's (meerdere van bol), prijs en eventuele van-prijs, levertijd, beoordeling, belangrijkste specificaties (materiaal, gewicht, afmetingen, kleur …) plus "Alle specificaties", bol-omschrijving, uitvoeringen (bijv. gewichten) met link naar bol, "Past erbij" (bijpassende accessoires) en "Vergelijkbare producten". Nieuwe API: `api/bolinfo.js` (bol Marketing Catalog API: product, variants, media).

**Vergelijken:** tot 3 producten naast elkaar (/vergelijk) met live specificaties en beoordeling.

**Filters en zoeken:** zoekveld in de webshop, filters Niveau, Merk, Materiaal/soort, Gewicht en Prijs (live bol-prijzen), sorteren op prijs. Filters tonen alleen keuzes die in de selectie voorkomen. Kleur en grip zijn niet als filter toegevoegd: daarvoor is per product geen betrouwbare informatie; die staan wél op de productpagina als bol ze levert.

**Getest:** 400 pagina's mobiel + desktop, alle 298 productpagina's, filters/zoeken/sorteren, vergelijken, plus alle eerdere testsets. Echte bol-specificaties zijn alleen live te controleren (bol-sleutels staan alleen in Production).
