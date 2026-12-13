# Bullseye180.nl

Webshop en communityplatform voor de dartsport: professionele dartartikelen plus uitslagen, standen en een toernooiplanner voor amateurdarters.

## Wat zit erin

- **Homepage**: hero, USP-balk, categorieën, Amateur Darts Hub (uitslagen, stand, toernooien), slogan en footer met nieuwsbrief
- **Webshop**: filters op gewicht, merk, materiaal, grip en prijs, sorteren, productpagina's, winkelwagen en afrekenflow (iDEAL, Bancontact, creditcard)
- **Amateur Competitie**
  - *Uitslagen*: wedstrijden met legs, gemiddelden, 180's en hoogste finish, met filters op divisie, datum en team
  - *Standen*: competitietabel (positie, team, gespeeld, gewonnen, verloren, legs +/-, punten) plus ranglijsten
  - *Toernooiplanner*: lijst- en kalenderweergave met filters op regio en categorie, plus inschrijfformulier dat de vrije plekken bijwerkt
- **Header**: sticky navigatie, mega-menu, live zoeksuggesties, account (koper/speler) en winkelwagen met teller
- Over ons, Contact, Verzending, Retourneren, FAQ, Voorwaarden en Privacy

## Techniek

Een statische site in plain HTML, CSS en JavaScript zonder build-stap. Je kunt hem direct hosten op GitHub Pages, Netlify of Vercel.

```
index.html
assets/css/styles.css   design system en alle componenten
assets/js/data.js       producten, categorieën, teams en toernooien (voorbeelddata)
assets/js/art.js        iconen, logo en SVG-illustraties (dartbord, pijlen, enz.)
assets/js/league.js     competitie: speelschema, uitslagen, standen en ranglijsten
assets/js/app.js        routing (#hash), webshop, winkelwagen, platform en formulieren
```

Lokaal bekijken: `python3 -m http.server` in deze map, daarna http://localhost:8000 openen.

### Design system
- Zwart `#08090B` / `#111215` als basis, wit voor tekst
- Metallic goud (verloop `#FFEAA8` → `#F8C84D` → `#D8961D`, kern `#F5B82E`) voor knoppen, randen en accenten; dartbord-rood `#DC2626`
- Lettertypes: Barlow Condensed 800 *cursief en in hoofdletters* voor koppen, Inter voor tekst
- Stijl: arena-sfeer met podiumlicht, gouden kaders rond de categoriekaarten en een gedeelde banner voor toernooien en de slogan
- Beelden: `assets/img/hero.jpg` (hero) en `assets/img/crowd.jpg` (toernooibanner) zijn gesneden uit het voorbeeldontwerp. Vervang ze door foto's in hoge resolutie voor de scherpste weergave

## Demo-status: nog te koppelen

- **Data**: producten, teams, uitslagen en toernooien zijn fictieve voorbeelddata in `data.js` en `league.js`. Vervang ze door een CMS, database of API.
- **Productfoto's**: nu zijn het getekende SVG's. Vervang `B180.productArt()` door echte foto's.
- **Betalen**: de checkout is een demo. Koppel een betaalprovider zoals Mollie of Stripe.
- **Account, inschrijvingen en winkelwagen** worden in `localStorage` van de browser bewaard. Hiervoor is later een backend nodig.
- **Formulieren** (contact, nieuwsbrief) versturen nog niets.
