# Bullseye180 – SEO-rapport en migratieplan naar bullseye180.nl

_Bijgewerkt: 14 december 2026_

## 1. Belangrijkste zoekwoorden en landingspagina's

| Zoekintentie | Voorbeeldzoekwoorden | Landingspagina |
|---|---|---|
| Beginnen | darten, darts voor beginners, hoe begin je met darten | /gids/beginnen-met-darten |
| Regels | dartregels, hoe werkt 501, wat is een leg, bust darts | /gids/hoe-werkt-501, /gids/501, /gids/301 |
| Dartbord | dartbord uitleg, double triple bullseye | /gids/het-dartbord |
| Ophangen | hoe hoog hangt een dartbord, afstand dartbord oche | /gids/afstanden-en-hoogtes |
| Materiaal kiezen | welke dartpijlen, dartpijlen voor beginners, gewicht dartpijl | /gids/dartpijlen-voor-beginners, /gids/keuzehulp |
| Materiaal uitleg | tungsten dartpijlen, flights shafts kiezen, dartpunten | /gids/dartpijlen-uitgelegd, /gids/flights-en-shafts, /gids/dartpunten |
| Verbeteren | darts gemiddelde verbeteren, goed dartgemiddelde, darttraining, dubbels trainen | /gids/gemiddelde-verbeteren, /gids/dubbels-trainen, /gids/trainingsschema |
| Spellen | cricket darts regels, around the clock, killer darts, shanghai darts, bob's 27, halve it | /gids/cricket … /gids/121-challenge |
| Begrippen | wat is een negendarter, oche betekenis, ton darts | /gids/begrippen |
| WK/seizoen | wk darts uitleg, wk darts format, order of merit, premier league darts | /gids/wk-darts-uitgelegd, /gids/ranglijst-uitgelegd, /gids/toernooien-door-het-jaar, /wk |
| Kopen | dartpijlen kopen, beste dartbord, dartbord verlichting, dart flights, dart shafts | /webshop/dartpijlen, /webshop/dartborden, /webshop/verlichting, /webshop/flights, /webshop/shafts |

Interne links: elk gids-artikel linkt naar bijpassende webshopcategorieën ("In de webshop") en naar 2–4 gerelateerde artikelen ("Lees ook"). De homepage linkt naar de gids, de gids naar de shop en de dartcounter.

## 2. Wat is technisch gedaan

- Unieke `<title>` en meta description per pagina (gids, categorieën, producten, WK, counter).
- Canonical = huidige URL op het huidige domein (wordt automatisch `bullseye180.nl` zodra dat domein actief is).
- `sitemap.xml` met 500 URL's (inclusief alle gidspagina's); `robots.txt` sluit `/api/` en `/beheer` uit.
- Structured data: `WebSite` + `Organization` (alle pagina's), `BreadcrumbList`, `Article` (gids), `Product` met `Offer` (alleen als bol.com een prijs geeft; prijs, merk en foto komen van de pagina zelf).
- **Geen FAQPage**: Google toont FAQ-rich results sinds 2023 vrijwel alleen nog voor overheids- en zorgsites.
- Vooraf gemaakte HTML (prerender) voor 68 pagina's: webshop + categorieën, de hele dartgids, dartcounter en infopagina's. Zoekmachines zien zo direct de inhoud. Opnieuw maken: `python3 scripts/prerender.py` (lokale server op poort 8802).
- `noindex` op 404 en `/beheer`.

## 3. Nog open / aandachtspunten

- WK- en productpagina's worden door de app getoond (niet vooraf gemaakt). Google kan JavaScript uitvoeren, maar dat duurt soms langer.
- Afbeeldingen van bol.com worden live geladen; alt-tekst = productnaam.
- Er zijn geen externe backlinks; content delen (social, forums, clubs) helpt bij vindbaarheid.
- Geen garanties over posities in Google.

## 4. Migratieplan naar bullseye180.nl

**Klaargezet op 14 dec 2026 (branch `naar-nl`):** bullseye180.nl werkt met https (Vercel: geldige configuratie, certificaat uitgegeven). In de branch staan canonical, sitemap, robots.txt, structured data en prerender op `https://bullseye180.nl`, en stuurt `bullseye180.vercel.app` elk pad met een permanente redirect (308) door naar hetzelfde pad op .nl. Live na akkoord van de eigenaar.

**Stand vóór de overstap (13 dec 2026):** `bullseye180.nl` en `www.bullseye180.nl` zijn in Vercel aan het project gekoppeld (www → 308-redirect naar bullseye180.nl). DNS bij Mijndomein is ingevuld (A: 216.198.79.1 en 64.29.17.1; CNAME www → Vercel), maar het domein gaf nog **NXDOMAIN** bij SIDN: de registratie is nog in verwerking. Er is daarom nog níets omgezet.

**Zodra `https://bullseye180.nl` werkt (slotje aanwezig):**

1. Controleer in Vercel → Domains dat beide domeinen "Valid Configuration" tonen.
2. Zet `scripts/SITE` op `https://bullseye180.nl`, draai `node scripts/sitemap.js` en `python3 scripts/prerender.py`, en pas de JSON-LD-URL's in `index.html` aan.
3. Stel in Vercel `bullseye180.vercel.app` in als **301/308-redirect naar `bullseye180.nl`** (Domains → Edit → Redirect to). Elke oude URL gaat dan rechtstreeks naar dezelfde URL op .nl — één stap, geen ketens, geen lussen (paden zijn identiek).
4. Google Search Console: voeg de **domeinproperty** `bullseye180.nl` toe (verificatie via een TXT-record bij Mijndomein), dien `https://bullseye180.nl/sitemap.xml` in. Er was geen eerdere property voor vercel.app, dus "Adreswijziging" is niet nodig.
5. Controleer steekproefsgewijs: `/`, `/webshop/dartpijlen`, `/gids/hoe-werkt-501`, `/product/winmau-blade-6-dartbord`, `/wk` → 200 op .nl, 308 vanaf vercel.app.

**Eerste weken na de overstap:** wekelijks in Search Console kijken naar Indexering (pagina's), Sitemaps (gelezen URL's), Prestaties (vertoningen/klikken) en eventuele 404's; de interne links gebruiken al relatieve paden.
