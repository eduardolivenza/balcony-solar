# Affiliate programs

Research done 2026-12-01. **Verified** means read on the official page that day.
Everything else comes from directories or blogs and must be confirmed when signing up.

## Amazon PartnerNet (amazon.de)

Official sources (verified 2026-12-01):
- Commission table: https://partnernet.amazon.de/help/node/topic/GRXPHT8U84RAYDXZ (no date on the page)
- Participation agreement: https://partnernet.amazon.de/help/operating/agreement (last updated 15 Oct 2025)
- Program policies: https://partnernet.amazon.de/help/operating/policies (last updated 14 Apr 2026)

### Commission (verified)

| Rate | Relevant categories |
|---|---|
| 5.0% | Baumarkt, Elektro- & Handwerkzeuge, Wohnen, Küche |
| 4.0% | Sport & Fitness, Beauty |
| 3.0% | All other categories |
| 2.5% | Haushaltsgroßgeräte, Mobile Elektronik |
| 1.0% | Lebensmittel, Videospiele |

**Balcony solar is not listed.** Amazon decides the category per product. It could be 5% (Baumarkt), 2.5% or 3%. Check actual earnings per product in the PartnerNet reports after the first sales.
Example: a €500 kit at 3–5% earns €15–25.

### Tracking (verified)

- A sale counts if bought **within 24 hours** of the click, or if added to the cart within those 24 hours and ordered **within 89 days**.
- Clicking another partner's link ends our session.
- Not counted: purchases via search-engine links, redirects, or paid ads using Amazon trademarks.

### Minimum sales requirement

The official agreement and policies do **not** contain the often-quoted "3 sales in 180 days" rule (checked 2026-12-01). It may appear in the sign-up process. Confirm when applying.

### Mandatory texts (verified)

- Clearly visible on the site (agreement §5): **„Als Amazon-Partner verdiene ich an qualifizierten Verkäufen“** (or substantially similar wording).
- Next to prices, if shown: „Produktpreise und Verfügbarkeit entsprechen dem angegebenen Stand (Datum/Uhrzeit) und können sich ändern.“
- If showing Amazon API content: „BESTIMMTE INHALTE, DIE AUF DIESER WEBSITE ANGEZEIGT WERDEN, STAMMEN VON AMAZON.“

### Restrictions that affect this project (verified, policies of 14 Apr 2026)

| Rule | Impact on us |
|---|---|
| Prices and availability may only be shown via Amazon-served links or the Creators API / PA-API | **We can't hard-code Amazon prices.** For Amazon products show "check price on Amazon" until we have API access. |
| No customer reviews or star ratings unless obtained via the API | Don't copy ratings into our pages. |
| Product images can't be stored or cached; links to images only up to 24 h | Use our own or manufacturer images (with permission), or the API. |
| **Price tracking and price-alert features need Amazon's consent** (§4(y)) | Our planned "price-drop alerts" can't cover Amazon products. |
| Amazon product content can't be shown next to products sold on other sites (§4(z)) | Comparison tables mixing Amazon data (prices, images) with other shops are a risk. Plain text links are probably fine, but get this confirmed with Amazon support. |
| Links in email only when the recipient opted in; no Amazon brand or logo in emails | Newsletter OK with links, without the Amazon name or logo. |
| No pop-ups, framing, or link shorteners hiding the destination | Use plain links. |

### API for prices and images (not verified on Amazon's own pages)

According to several third-party sources, PA-API 5.0 was shut down around April–May 2026 and replaced by the **Creators API** (OAuth credentials in Associates Central). Access reportedly needs about **10 qualifying sales in the last 30 days**. A new site therefore starts **without** live Amazon prices or images.
Sources: https://blog.freshstore.com/amazon-creators-api-pa-api-retirement/ , https://www.keywordrush.com/blog/amazon-creator-api-what-changed-and-how-to-switch/

### Account (2026-12-02)

- Store ID **`solarbalcon01-21`** (`solarbalcon-21` is the amazon.es one). Network `amazon-de` and merchant `amazon-de` in `data/affiliate-*.yaml`; offers on amazon.de use `merchant: amazon-de`.
- Mandatory notice (agreement, "Partner-Status", re-read 2026-12-02): „Als Amazon-Partner verdiene ich an qualifizierten Verkäufen" — matches `footer.amazon` (de).

### Austria and Switzerland (CH dropped 2026-12-02)

The agreement doesn't mention visitor countries. Austrians shop on amazon.de, so this should be fine. Swiss visitors: many kits on amazon.de may not ship to CH, and CH has its own inverter limit. **Unverified.** Plan specialist Swiss shops for CH.

## Amazon Afiliados (amazon.es)

Official sources (verified 2026-12-02):
- Acuerdo Operativo: https://afiliados.amazon.es/help/operating/agreement (updated 15 Oct 2025)
- Políticas del Programa: https://afiliados.amazon.es/help/operating/policies (updated 14 Apr 2026; read verbatim up to Requisitos 3(b), the rest only as a summary)
- Commission table: https://afiliados.amazon.es/help/node/topic/GRXPHT8U84RAYDXZ (no date)

| Item | Value |
|---|---|
| Mandatory sentence (Acuerdo cl. 5, "clara y prominentemente" on the site) | „En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables" — **matches `src/i18n/ui.ts`** |
| Commission | 5 % Bricolaje, Hogar, Herramientas Eléctricas, Cocina; 2.5 % Electrodomésticos, Electrónica Móvil; 3 % all other categories. Amazon picks the category per product; balcony kits likely 3–5 % |
| Attribution | 24 h after the click; 89 days if added to the cart within the session |
| Minimum sales ("3 sales in 180 days") | **Not in the agreement or policies** (only blogs). May appear in sign-up; confirm then |
| Prices / availability | Only via Amazon-provided links or the Creators API / PA API (Requisitos 2(b)). We show no Amazon prices |
| Ratings, images, price alerts, Amazon content next to other shops | Same rules as amazon.de per the summary (Licencia 6(t), 6(y), 6(z)); not read verbatim |
| Payout | ~60 days after month end; bank transfer from 25 €, gift card from 25 € |
| Tag | **`solarbalcon-21`** (signed up 2026-12-02), set for merchant `amazon-es` in `data/affiliate-merchants.yaml` |

A Spanish account only earns on amazon.es. amazon.de (DE/AT) has its own PartnerNet account (`solarbalcon01-21`, see above).
Spanish specialist shops: still to be researched.

## Specialist balcony solar shops (secondary sources, unverified)

All usually pay more than Amazon and often have **30-day cookies** instead of 24 hours.

| Shop | Commission | Network | Source |
|---|---|---|---|
| MyVoltaics | 6% | ADCELL | https://www.affiliate-marketing.de/partnerprogramme/myvoltaics.de |
| solago | up to 6% | — | https://www.affiliate-marketing.de/partnerprogramme/solago.de |
| Solakon | 5% (Awin profile inactive on 2026-12-02) | Awin | https://ui.awin.com/merchant-profile/62623 |
| Solarscouts | 10% balcony kits / 3% solar systems (claimed) | — | https://www.affiliate-marketing.de/partnerprogramme/solarscouts.de |
| Tepto | up to 5% | ADCELL | directory listing |
| Solarway | 3% (another source says up to 10%) | — | https://www.affiliate-marketing.de/partnerprogramme/solarway.shop |
| balkonkraftwerk-shop.at (AT) | 3%, 30-day cookie (page 404 on 2026-12-02) | own | https://balkonkraftwerk-shop.at/partnerbereich/affiliate-register/ |
| BalkonSolar Deutschland | ? | goaffpro | https://balkonsolardeutschland.de/pages/affiliate-programm |
| Sunshare | ? (kits only, not components) | own | https://de.sunsharetek.com/pages/affiliate |
| PVundSO | 1.35% | — | https://www.affiliate-marketing.de/partnerprogramme/pvundso.de |

Overview of 117 PV programs: https://www.affiliate-marketing.de/partnerprogramme/photovoltaik-energieloesungen

## Brand and shop programs found during product research (2026-12-01)

| Brand / shop | Program | Commission / cookie | Confidence |
|---|---|---|---|
| Anker SOLIX | Awin (ID 32623) and impact.com; ankersolix.com/de/jetzt-affiliate-partner-werden | 5%, 30 days (a snippet says 7–10%) | read on Anker page |
| Zendure | Awin; also Webgains "Zendure DE" | up to 8%, 30 days | network profiles only |
| EcoFlow (DE) | own "Partnerprogramm" | 5% | read on EcoFlow page |
| EcoFlow (ES) | CJ, Awin (merchant 59181), Tradedoubler (361163); es.ecoflow.com/pages/affiliate-program | "minimum 5%" / "up to 5%" (page contradicts itself), 7-day cookie | read on EcoFlow page |
| Yuma | own, apply via partner@yuma.de | not stated | read on Yuma page |
| Solakon | only refer-a-friend; goaffpro program per third party | — | unverified |
| Kleines Kraftwerk, Autosolar, Teknosolar, voltaikshop.ch, tip-top24, Solarway | none found | — | checked on their sites |
| MyVoltaics | "Affiliates" in footer, no link; all kits sold out | — | — |

### Status check (2026-12-02)

| Shop | Program status | Usable kits | Result |
|---|---|---|---|
| EcoFlow ES | **Live** (es.ecoflow.com/pages/affiliate-program; Awin 59181, CJ, Tradedoubler) | STREAM 4 × 250 W with railing or facade mount, prices shown | **2 ES kits added** (`merchant: ecoflow-es`) |
| Sunshare (DE) | **Live** (Awin express signup 117777, GoAffPro); 7–10 % on complete kits only (search snippet) | Glory (battery) and Ray kits, prices shown | Not added: ships **only to Germany**; inverter / grid output only in PDF manuals |
| Indevolt DE | Awin 110350, 3/5/10 % after review (search snippet) | not checked | to do |
| Zendure | Awin (unverified) | SolarFlow 800 Pro 2 bundles, AT store exists | Not added: specs load client-side; integrated battery and grid output not readable |
| Solakon | Awin profile 62623 **"not active"**; no program page on solakon.de | — | AT offer stays without a tracked link |
| balkonkraftwerk-shop.at | affiliate page **404** | — | dropped |
| ALLPOWERS (ES) | Impact / Awin ES / GoAffPro, 6 % base (search snippet) | portable stations, not balcony kits | not relevant yet |

**Implication:** the kits with the most complete data (Kleines Kraftwerk, Autosolar, the Swiss shops) currently earn nothing. Earning kits need complete data for Anker, Zendure, EcoFlow, Yuma (see gaps in `docs/RESEARCH.md`).

## Recommendation

1. **Specialist shops are the main revenue source** (5–10%, 30-day cookies; shops can show their own prices and allow price alerts). Join **ADCELL** and **Awin** first, since they cover several shops with one account.
2. **Amazon is secondary**: it converts well (people trust it and already have accounts), but pays 2.5–5%, tracks for only 24 hours, and restricts showing prices.
3. Before the first Amazon link goes live: don't show Amazon prices, ratings or images without the API. The mandatory notice appears in the footer and `/disclosure` while an Amazon network is joined (`isAmazonAssociate()`); the amazon.es wording is verified.
