# Affiliate application kit

Steps and ready-to-paste texts for applying to affiliate networks. Written 2026-12-02.
Program details and sources: `docs/AFFILIATE-PROGRAMS.md`.

## 1. Before applying (blockers)

- [x] **Legal notice and privacy policy live** (2026-12-02). Fill in `data/operator.yaml` (name, business address, email, NIF; VAT ID and register only if you have them), set `ready: true`, merge. This publishes `/[lang]/legal-notice/` and `/[lang]/privacy/` and links them in the footer. Advertisers such as United Kiosk and ration1.de (Awin) reject sites without a valid Impressum and privacy policy, and Awin's terms require linking Awin's privacy policy from ours.
- [ ] **Have the legal texts reviewed.** `src/i18n/legal.ts` is an AI-assisted draft based on LSSI art. 10, § 5 DDG and the site's actual data processing (no cookies, no analytics, Cloudflare hosting). It is not legal advice.
- [ ] **Tax and registration in Spain.** Commission income is usually an economic activity. Ask a gestor whether you need to register with Hacienda (modelo 036/037) and as autónomo, and how to invoice foreign networks (VAT). The networks will ask for your tax details for payouts. Not verified here.
- [ ] **A contact email on the domain** (e.g. `contact@solarbalcon.com`, Cloudflare Email Routing can forward it for free; not set up yet).

## 2. Networks, in order

| Network | Why | Programs we want there |
|---|---|---|
| Awin | Anker SOLIX (ID 32623), Solakon (5 %), Zendure, EcoFlow ES (59181) | Anker SOLIX, Zendure, Solakon, EcoFlow |
| ADCELL | MyVoltaics (6 %), Tepto (up to 5 %) | MyVoltaics, Tepto |

Amazon.es: started first by choice (2026-12-02); see section 3b. amazon.de: joined 2026-12-02 (`solarbalcon01-21`), separate account; German form texts in section 3c.

Awin says it aims to review publisher applications within 2 working days (Awin publisher FAQ). Joining a network is only the first step: each advertiser program must then accept you separately.

## 3. Texts for the forms

Use honest numbers: the site went live on 2026-12-01 and has no meaningful traffic yet.

**Website:** https://solarbalcon.com

**Short description (DE)**
> Unabhängiger Ratgeber für Balkonkraftwerke in Deutschland, Österreich, der Schweiz und Spanien. Kern ist ein Kaufberater-Quiz, das passende Sets nach Ausrichtung, Montage, Verbrauch und Budget empfiehlt und Ertrag, Ersparnis und Amortisation abschätzt. Dazu kommen Ratgeber zu den Regeln in Deutschland und Spanien und zur Frage, ob sich ein Speicher lohnt, jeweils mit offiziellen Quellen. Inhalte auf Deutsch, Englisch und Spanisch.

**Short description (EN)**
> Independent buying guide for balcony solar kits in Germany, Austria, Switzerland and Spain. Its core is a quiz that recommends kits based on orientation, mounting, consumption and budget and estimates yield, savings and payback. Guides cover the rules in Germany and Spain and whether a battery pays off, each based on official sources. Content in German, English and Spanish.

**Promotion type / Werbeform:** Content site with comparison and calculator (Ratgeber / Vergleichsrechner). Text links in product recommendations, no coupons, no cashback, no paid search on brand terms, no email marketing yet.

**Audience:** Tenants and home owners in DE/AT/CH/ES researching a balcony solar kit before buying.

**Traffic:** New site (live since December 2026), organic search only, no figures yet.

**Categories:** Energy / Solar / Home & Garden / Electronics.

## 3b. Amazon Afiliados (amazon.es)

Sign up at https://afiliados.amazon.es with your Amazon.es customer account. The form asks for the websites, a preferred store ID (it gets `-21` appended), a description, topics and how you get traffic. Official terms: `docs/AFFILIATE-PROGRAMS.md`.

- **Websites:** `https://solarbalcon.com` (Amazon only pays on amazon.es purchases; the Spanish pages are `/es/`).
- **Preferred store ID:** e.g. `solarbalcon` → `solarbalcon-21`.
- **Description (ES):**
  > Guía independiente sobre kits solares de balcón. Un test recomienda kits según orientación, montaje, consumo y presupuesto y estima producción, ahorro y amortización. Incluye guías sobre la normativa en España y Alemania y sobre si compensa una batería, basadas en fuentes oficiales. Contenido en español, alemán e inglés.
- **Topics:** Hogar y jardín / Bricolaje / Electrónica.
- **Site type:** Content / comparison site.
- **Traffic:** organic search (SEO); new site, no figures yet.
- **How you use links:** text links in product recommendations; no prices, ratings or Amazon images; no paid search on Amazon brand terms; no email.

After sign-up:
1. Send the store ID (e.g. `solarbalcon-21`) so it goes into `data/affiliate-merchants.yaml` (`amazon-es` → `params: { tag: … }`), and `amazon-es` in `data/affiliate-networks.yaml` gets `joined: true` and `privacyUrl`.
2. Spanish kits sold on amazon.es get `ES: { shop: amazon, url: https://www.amazon.es/dp/<ASIN>, merchant: amazon-es }`. The Amazon notice then appears automatically in the footer and on `/disclosure`.
3. Check the first tracked link in Amazon's "Link checker" (Herramientas) inside Associates Central.

## 3c. Amazon PartnerNet (amazon.de)

Used on 2026-12-02. Store ID received: `solarbalcon01-21`.

- **Websites:** `https://solarbalcon.com` (German pages under `/de/`).
- **Beschreibung:**
  > Unabhängiger Ratgeber für Balkonkraftwerke in Deutschland, Österreich und der Schweiz. Ein Kaufberater-Quiz empfiehlt passende Sets nach Ausrichtung, Montage, Stromverbrauch und Budget und schätzt Ertrag, Ersparnis und Amortisation. Dazu gibt es Ratgeber zu den Regeln für Balkonkraftwerke in Deutschland und zur Frage, ob sich ein Speicher lohnt, jeweils mit offiziellen Quellen. Inhalte auf Deutsch, Englisch und Spanisch.
- **Themen:** Baumarkt / Garten / Elektronik. **Traffic:** organic search, new site. **Links:** text links, no prices, ratings or Amazon images, no paid search on Amazon brands, no email.

## 4. After approval

1. In `data/affiliate-networks.yaml`: set `joined: true` and `privacyUrl` (copy the network's privacy policy link from its website).
2. Apply to the individual programs (table above) inside the network.
3. For each accepted program: add or complete the merchant in `data/affiliate-merchants.yaml` and paste the deep-link template from the network dashboard into `deeplink`, with the product URL replaced by `{url}`.
4. Add `merchant: <id>` to the matching offers in `data/products/*.yaml`, or add products from that shop (use the `add-product` skill).
5. Run `pnpm dev`, run the quiz and check that the shop button opens the network's tracking URL; then open a PR.
