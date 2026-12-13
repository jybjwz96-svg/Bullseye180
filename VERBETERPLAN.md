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
