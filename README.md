# Bullseye180.nl

Webshop en communityplatform voor de dartsport: professionele dartartikelen plus uitslagen, standen en een toernooiplanner voor amateurdarters.

## Wat zit erin

- **Homepage**: arena-hero, USP-balk, categoriekaarten, WK-banner, WK Darts live-blok en populaire producten
- **Webshop (productoverzicht)**: producten van topmerken met filters op merk en type. Elke kaart heeft knoppen naar **bol.com** en **Amazon.nl** (zoeklinks, nog zonder affiliate). Bullseye180 verkoopt zelf niet
- **WK Darts 2027**: overzicht (info, highlights, prijzengeld), uitslagen met spelerzoeker, programma per sessie en alle 128 spelers per land met hun status
- **Dartcounter** (`#dartcounter`): X01-scorer voor 301/501/701 met legs/sets, double out, checkout-tips, gemiddelden, 180's, undo, caller-stem en streammodus met greenscreen voor OBS/Streamlabs
- Over ons, Contact, FAQ, Disclaimer en Privacy

## Techniek

Een statische site in plain HTML, CSS en JavaScript zonder build-stap. Je kunt hem direct hosten op GitHub Pages, Netlify of Vercel.

```
index.html
assets/css/styles.css   design system en alle componenten
assets/js/data.js       producten + zoektermen voor bol/Amazon (B180.shops)
assets/js/wk.js         WK Darts: sessies, uitslagen, programma, prijzengeld, spelers per land
assets/js/counter.js    dartcounter (X01) met checkout-tabel
assets/js/art.js        iconen, logo en SVG-illustraties (dartbord, pijlen, enz.)
assets/js/app.js        routing (#hash), productoverzicht, WK-pagina's, zoeken en formulieren
```

Lokaal bekijken: `python3 -m http.server` in deze map, daarna http://localhost:8000 openen.

### Design system
- Zwart `#08090B` / `#111215` als basis, wit voor tekst
- Metallic goud (verloop `#FFEAA8` → `#F8C84D` → `#D8961D`, kern `#F5B82E`) voor knoppen, randen en accenten; dartbord-rood `#DC2626`
- Lettertypes: Barlow Condensed 800 *cursief en in hoofdletters* voor koppen, Inter voor tekst
- Stijl: arena-sfeer met podiumlicht, gouden kaders rond de categoriekaarten en een gedeelde banner voor toernooien en de slogan
- Beelden: `assets/img/hero.jpg` (hero) en `assets/img/crowd.jpg` (toernooibanner) zijn gesneden uit het voorbeeldontwerp. Vervang ze door foto's in hoge resolutie voor de scherpste weergave

## Bijwerken

- **WK-uitslagen**: zet in `assets/js/wk.js` de score achter een wedstrijd (`['Speler A', 'Speler B', 3, 1]`), voeg nieuwe sessies toe en pas `updated` en `notes` aan.
- **Partnercodes (affiliate)**: vul in `assets/js/partners.js` je bol-site-ID en Amazon-tracking-ID in. Alle knoppen gebruiken ze automatisch. Extra winkels (bijv. een feestwinkel) voeg je daar toe als derde knop per categorie.
- **Producten**: voeg een regel `mk(categorie, merk, naam, zoekterm, omschrijving, {extra})` toe aan `B180.products`.
- **Echte productfoto's van bol**: maak in je bol-partneraccount API-gegevens aan (Account → Open API → Toevoegen) en zet ze in Vercel bij Settings → Environment Variables als `BOL_CLIENT_ID` en `BOL_CLIENT_SECRET`. Doe daarna een nieuwe deploy. De functie `api/bol.js` haalt dan per product de foto, de directe productlink (met je partnercode) en de prijs op. Zonder die gegevens toont de site illustraties.
- **Eigen productfoto's**: zet `foto: 'assets/img/producten/bestand.jpg'` (eigen foto) of een afbeeldings-URL uit de bol- of Amazon-partnerfeed bij een product. Zonder foto toont de site een illustratie.

## Beheer (/beheer)

Op `/beheer` beheer je zonder code:
- **Producten:** toevoegen, bewerken (naam, bol-zoekterm, omschrijving, label), verbergen en uitlichten op de homepage (max. 4).
- **WK-uitslagen:** sets invullen en nieuwe sessies toevoegen ("Speler A - Speler B" per regel).
- **Statistieken:** kliks naar bol.com/Amazon per product en per dag (alleen product, winkel en dag: geen persoonsgegevens).

Eenmalig instellen in Vercel:
1. Storage → Create Database → **Upstash for Redis** (gratis) → koppelen aan `bullseye180`.
2. Settings → Environment Variables → **ADMIN_PASSWORD** (sterk wachtwoord, nooit delen).
3. Redeploy.

Technisch: `api/admin.js` (beveiligd), `api/content.js` (openbaar, 15 s cache), `api/click.js`, opslag-helper `api/_store.js`. De site past de opgeslagen wijzigingen toe bovenop `data.js` en `wk.js`.

## Dartcounter
- 501/301/701 met invoer per beurt of **per pijl op een tikbaar dartbord**.
- Feest-animatie en geluid bij 180, ton+, finish en winst (uit te zetten).
- Extra spellen: **Rond de klok, Cricket en Killer**.
- Uitslagscherm met statistieken en **Deel uitslag** (plaatje voor WhatsApp/socials).

**Na elke wijziging aan CSS/JS:** verhoog `?v=` in `index.html` (alle regels tegelijk), zodat telefoons direct de nieuwe versie laden.

## Dartgids
Inhoud staat in `assets/js/gids.js` (artikelen, begrippen, darttips, quizvragen). Pagina's: `/gids`, `/gids/<artikel>`, `/gids/cat-<onderwerp>`, `/gids/begrippen`, `/gids/quiz`, `/gids/keuzehulp`, `/gids/checkout-uitdaging`.

## SEO en prerender
Zie `SEO-EN-MIGRATIE.md`. Na wijzigingen aan inhoud: `node scripts/sitemap.js` en `python3 scripts/prerender.py` (lokale server op poort 8802).
