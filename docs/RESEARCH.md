# Research notes

Raw findings behind the values in `data/countries.yaml` and `data/products/`.
Each figure lists its source and how sure we are. **Re-check yearly** (prices,
rules) and whenever a law change is announced.

Confidence: **verified** = read on the official page / API · **secondary** = blog, news, shop · **open** = not resolved.

## Country rules (checked 2026-12-01)

### Yield method (all countries)

EU JRC PVGIS v5.3 API (SARAH3, optimal tilt, south, 14% system losses), run for sample cities:
https://re.jrc.ec.europa.eu/api/v5_3/PVcalc. **Verified** model output.
The value in code is a representative pick from the city range. Railing and wall mounts (near-vertical) produce much less; `src/lib/estimate.ts` applies a mounting factor (assumption, unverified).

### Germany (DE)

| Item | Value in code | Source | Confidence |
|---|---|---|---|
| Inverter limit | 800 W | Verbraucherzentrale, Stand 21.10.2026: https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740 | verified |
| Module limit | 2,000 Wp | same | verified (pv magazine 8.4.2026 reports a disputed claim that more is possible via form F.1.2) |
| Registration | Marktstammdatenregister within 1 month; no separate grid-operator notice since Solarpaket I (May 2024). With battery: also form F.1.2 to the grid operator | https://www.marktstammdatenregister.de/MaStRHilfe/subpages/registrierungVerpflichtendFristen.html | verified |
| Schuko plug | allowed up to 960 Wp modules; above that a special feed-in plug | Verbraucherzentrale (above) | verified |
| Other | DIN VDE V 0126-95 product norm applies since 1.12.2025 (systems without storage); old backward-running meters tolerated until replaced; landlord / owners' association can refuse only if unreasonable ("privilegierte Maßnahme" since Oct 2024) | Verbraucherzentrale (above) | verified |
| Electricity price | €0.37/kWh | BDEW 2026 average 37.3 ct, page 28.10.2026: https://www.bdew.de/service/daten-und-grafiken/bdew-strompreisanalyse/ ; Eurostat H1 2026 (2,500–4,999 kWh band, incl. taxes, dataset nrg_pc_204): €0.3618 | verified |
| Yield | 1,050 kWh/kWp | PVGIS: Hamburg 990, Kassel 1,014, Munich 1,141 | verified |

### Austria (AT)

| Item | Value in code | Source | Confidence |
|---|---|---|---|
| Limit | 800 W in code | **Since the ElWG** (BGBl. I Nr. 91/2025, published 23.12.2025; § 188(1) repeals ElWOG 2010 the day after publication): § 6 Z 78 "Maximalkapazität in Summe **höchstens** 0,8 kW pro Anlage an der Übergabestelle"; § 77(1) no own Zählpunkt. https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_I_91/BGBLA_2025_I_91.html (read 2026-12-10). Old ElWOG / E-Control FAQ said "weniger als 800 W" | verified; exactly-800-W question **resolved: included** |
| Registration | Notify grid operator ≥ 2 weeks before commissioning; no permit | oesterreich.gv.at, updated 01.10.2026: https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/selbsterzeugung-von-strom-mit-erneuerbaren-energietraegern | verified |
| Other | No extra metering point; no extension cords or power strips; socket feed-in only if the manufacturer's risk analysis allows it; condominium: consent assumed if no objection within 2 months (since 1.9.2024) | E-Control FAQ, oesterreich.gv.at | verified. **Conflict:** WKO (13.09.2024) says plug-in connection is not permitted under OVE E 8101: https://www.wko.at/gewerbe-handwerk/elektro-gebaeude-alarm-kommunikation/zulaessigkeit-von-plug-in-photovoltaik-anlagen |
| Electricity price | €0.33/kWh | Eurostat H1 2026: €0.3260 (H2 2025: €0.3272) | verified |
| Re-read 2026-12-10 (for `guides/austria-rules`) | E-Control FAQ (PDF file dated 2024-09-12): ≥ 800 W needs a Netzzugangsvertrag (simplified procedure up to 20 kW, § 17a ElWOG); automatic disconnection device (TOR Stromerzeugungsanlagen Typ A) and conformity certificate from a certified test body; CE + manual; electrician check of the wiring recommended (cable reserve); notification usually via the grid operator's online portal. oesterreich.gv.at (01.10.2026): "Maximalleistung beträgt 800 Watt"; objection in condominium needs no reason; no ElWG change mentioned. WKO page unchanged (13.09.2024, OVE E 8101:2019, fixed connection by electrician, no blackout supply) | E-Control, oesterreich.gv.at, WKO (above) | verified; exactly-800-W question still open |
| Yield | 1,150 kWh/kWp | PVGIS: Vienna 1,177, Innsbruck 1,363 (Alpine, high) | verified |

### Switzerland (CH): dropped 2026-12-02 (see DECISIONS), kept for reference

| Item | Value in code | Source | Confidence |
|---|---|---|---|
| Inverter limit | 600 W | Swissolar (undated): https://www.swissolar.ch/de/wissen/solartechnologien/photovoltaik/anwendung ; EnergieSchweiz (undated, "1–2 modules"): https://www.energieschweiz.ch/wohnen/balkonkraftwerk-solaranlage-fuer-balkon/ | verified. Shop blogs claiming 800 W: no official source found |
| Registration | Inform grid operator in writing before commissioning | same | verified |
| Other | Type B RCD (or all-current-sensitive RCD in inverter); system must be mobile and pluggable; landlord / STWEG consent; grid operator unlocks or swaps meter | same | verified |
| Electricity price | CHF 0.277/kWh (2026) | ElCom / Federal Council 8.9.2026: 2027 median H4 = 26.5 Rp., "1.2 Rp. lower than the previous year": https://www.admin.ch/de/newnsb/1miE201yRzoA | verified (2026 value derived) |
| Yield | 1,150 kWh/kWp | PVGIS: Zurich 1,151, Lugano 1,327 | verified |
| Open | Current ESTI rule text (2014 bulletin is outdated) | | open |

### Spain (ES)

| Item | Value in code | Source | Confidence |
|---|---|---|---|
| Limit | 800 W in code (**not** a legal cap) | Spain has **no dedicated plug-in regime**. IDAE FAQ v2, 31.03.2023: https://www.idae.es/sites/default/files/documentos/idae/tecnologias/energias_renovables/OFICINA-de-AUTOCONSUMO/2023-03-31-99_preguntas_FAQ_v2.pdf. ≤ 800 VA, no surplus export, existing circuit: no installer or CIE needed, but an anti-export device (antivertido) is required. > 800 VA: dedicated circuit, licensed installer, CIE. Any surplus export: dedicated circuit with type A RCD, installer, CIE | verified |
| Registration | Via autonomous community to national register (RADNE), linked to the CIE. With a (voluntary) dedicated circuit registration is mandatory (FAQ Q39, re-read 2026-12-02). Whether a no-CIE plug-in kit must register: **not clearly stated** | IDAE FAQ | open |
| Exactly 800 VA | FAQ says "superior a 800 VA" and "menores de 800 VA"; exactly 800 VA not addressed. Most kits have 800 W inverters | IDAE FAQ Q39 | **open** |
| Other (FAQ, re-read 2026-12-02) | No-export installations exempt from access/connection permits (Q40); ≤ 100 kW LV exempt from prior administrative authorisation (Q22); building permit is municipal, mostly simplified to comunicación previa, fees possible (Q23–24); CE marking (Q32); VAT applies, no producer tax duties without sale (Q92); municipal tax bonuses up to 95 % at council discretion (Q93) | IDAE FAQ | verified |
| Pending | Reform of RD 244/2019 in draft since Oct 2025, not approved as of Nov 2026. Search 2026-12-02: no approved change found (only commercial sites, contradicting each other) | energias-renovables.com; web search | secondary |
| Electricity price | €0.25/kWh | Eurostat H1 2026: €0.2509 | verified |
| Yield | 1,550 kWh/kWp | PVGIS: Bilbao 1,171, Madrid 1,620, Seville 1,672 | verified |
| Not found | Official rule on Schuko plugs; condominium consent specific to plug-in kits | | open |

### Changes made to code on 2026-12-01

| | Before (from training) | After (verified) |
|---|---|---|
| DE price / yield | €0.35 / 950 | €0.37 / 1,050 |
| DE module limit | none | 2,000 Wp (new filter in `recommend()`) |
| AT price / yield | €0.30 / 1,000 | €0.33 / 1,150 |
| CH price / yield | CHF 0.30 / 1,000 | CHF 0.277 / 1,150 |
| ES price / yield | €0.18 / 1,400 | €0.25 / 1,550 |
| ES rules | "800 W limit, register with autonomous community" | no plug-in regime; 800 VA no-export threshold; installer + CIE otherwise |

## Orientation and tilt (PVGIS, 2026-12-10)

Source: PVGIS 5.3 API (EU JRC), `PVcalc`, `peakpower=1`, `loss=14`, SARAH3 2005–2023, terrain horizon on; aspect 0 = south, −90 = east, 90 = west, 180 = north. kWh per kWp per year. Data in `src/lib/pvgis.ts`.

| City | Ideal (tilt) | 90° S / E / W / N | 60° S / E / W / N | 35° S / E / W / N |
|---|---|---|---|---|
| Hamburg | 990 (40°) | 713 / 506 / 491 / 188 | 943 / 698 / 681 / 325 | 987 / 787 / 773 / 511 |
| Berlin | 1061 (40°) | 766 / 533 / 520 / 193 | 1013 / 742 / 718 / 335 | 1058 / 838 / 816 / 536 |
| Munich | 1141 (39°) | 812 / 557 / 556 / 198 | 1085 / 780 / 779 / 358 | 1139 / 893 / 890 / 583 |
| Vienna | 1177 (39°) | 822 / 562 / 568 / 194 | 1114 / 800 / 795 / 354 | 1175 / 920 / 915 / 596 |
| Graz | 1226 (40°) | 880 / 586 / 569 / 195 | 1171 / 830 / 799 / 360 | 1222 / 950 / 924 / 600 |
| Innsbruck | 1363 (42°) | 1000 / 626 / 603 / 197 | 1311 / 884 / 860 / 364 | 1355 / 1018 / 999 / 618 |
| Madrid | 1620 (37°) | 1078 / 795 / 741 / 200 | 1517 / 1116 / 1062 / 436 | 1619 / 1283 / 1239 / 792 |
| Barcelona | 1571 (38°) | 1058 / 698 / 742 / 201 | 1476 / 1011 / 1058 / 422 | 1569 / 1187 / 1225 / 758 |
| Seville | 1672 (35°) | 1069 / 795 / 793 / 206 | 1545 / 1134 / 1139 / 476 | 1672 / 1321 / 1326 / 849 |
| Valencia | 1632 (37°) | 1081 / 727 / 772 / 201 | 1527 / 1058 / 1103 / 440 | 1631 / 1243 / 1281 / 794 |
| Bilbao | 1171 (36°) | 804 / 560 / 559 / 206 | 1099 / 800 / 802 / 394 | 1170 / 929 / 930 / 631 |

Averages relative to each city's optimum: 90° south 0.69 (0.64–0.73), east/west 0.48 (0.45–0.50), north 0.15 (0.12–0.19); 60° 0.95 / 0.67 / 0.30; 35° 1.00 / 0.78 / 0.50. These replace the old unverified factors (south 1 / east-west 0.8 / north 0.5 × railing 0.75 / ground 0.95) as `YIELD_FACTOR` in `src/lib/estimate.ts`. Effect: vertical east/west estimates drop from 60 % to 48 % of ideal, vertical north from 38 % to 15 %, vertical south from 75 % to 69 %; tilted south rises from 95 % to 100 %. Not modelled: shade, tilt brackets on railings.

## Monthly yield (PVGIS, 2026-12-10)

Same API and settings as above (`PVcalc`, SARAH3 2005–2023, `loss=14`, `peakpower=1`), monthly `E_m` for 90° and 35° × south/east/west/north in the same 11 cities; coordinates in `src/lib/monthly.ts`. Annual totals match the orientation table within ~1 % (slightly different city-centre coordinates). Used as shares (% of the year per month) so the quiz's annual estimate is only redistributed, not changed.

| Share of the year in Oct–Mar | DE | AT | ES |
|---|---|---|---|
| 90° south | 42 % | 50 % | 59 % |
| 35° south | 31 % | 38 % | 42 % |
| 90° east/west | 26 % | 32 % | 36 % |
| 90° north | 21 % | 25 % | 28 % |

Notable: 90° south in Spain produces more in winter than in summer (Madrid per kWp: Dec 110, Jun 55 kWh). Not modelled: snow, year-to-year variation.

## Ownership and tenancy law (read 2026-12-10)

| Country | Rule | Source | Confidence |
|---|---|---|---|
| DE | Tenant can demand permission for Steckersolargeräte; no claim if "nicht zugemutet"; optional extra deposit (§ 551(3) applies); clauses to the tenant's disadvantage void | BGB § 554, § 551 (gesetze-im-internet.de) | verified |
| DE | WEG owner can demand "angemessene" changes for Steckersolar; WEG decides the Durchführung by resolution; no fundamental redesign / unfair disadvantage (§ 20(4)); requesting owner pays and keeps the benefit (§ 21(1)) | WEG §§ 20, 21 | verified |
| DE | In force 17.10.2024 (BGBl. 2024 I Nr. 306 of 16.10.2024; Art. 4: day after publication, per Bundesrat Drs. 419/24) | recht.bund.de, BR-Drs. 419/24 | verified (final BGBl PDF not opened) |
| DE | Refusal without reason or only for looks no longer allowed; tell insurers | Verbraucherzentrale FAQ (Stand 30.11.2026), VZ Gesetze und Normen (Stand 21.10.2026) | secondary |
| DE | Not covered: removal at move-out, landlord response time, written form, mounting requirements | — | open |
| ES | Owner may change own flat if it doesn't alter "configuración o estado exteriores", must inform the comunidad first (LPH art. 7.1) | BOE consolidated LPH (version 03/10/2026) | verified |
| ES | Private renewable systems: approved at any owner's request by 1/3 of owners holding 1/3 of cuotas; non-voters don't pay (LPH art. 17.1, as amended by RDL 7/2026, 20.3.2026) | BOE LPH; BOE-A-2026-6544 | verified |
| ES | Tenant needs landlord's written consent for works changing the dwelling's configuration; else restoration at the end (LAU art. 23) | BOE consolidated LAU | verified |
| ES | EU Recommendation 2026/1007 (30.4.2026) asks to remove obstacles for balcony PV up to 800 W (non-binding) | DOUE-L-2026-80665 | verified |
| ES | Open: whether a removable railing kit "alters the exterior" or uses a common element (no case law checked); building statutes may be stricter | — | open |

## Products

Research 2026-12-01: specs and prices read on the shop or manufacturer page (not search snippets).
Many sites blocked automated reading (HTTP 403/429), which explains most gaps.

**Inclusion rule:** a kit goes into `data/products/` only if modules Wp, inverter W, battery kWh and price were read on the shop page (Amazon: no price allowed; the listing must be in stock instead). Mounting may be empty (= no hardware included; shown as a con). Everything else is listed under "Not included" for manual follow-up.

### Included (27 kits; the 4 struck-through CH rows were removed 2026-12-02)

| Country | File | Price | Notes |
|---|---|---|---|
| DE | `kleines-kraftwerk-single-xl-500` | €159 | Black Friday price until 2026-12-07 |
| DE | `kleines-kraftwerk-duo-abc-1000` | €319 | Black Friday price until 2026-12-07; mount +99 € |
| DE | `kleines-kraftwerk-quattro-xl-solarbank-3-pro` | €1,199 | Black Friday price until 2026-12-07; 2.7 kWh Anker battery |
| ES | `autosolar-balcon-450-hoymiles` | €199.03 | no mount included |
| ES | `autosolar-balcon-1020-aps-800` | €542.63 | title says 1020 W, components 2 × 500 W (used) |
| ES | `autosolar-balcon-1020-ecoflow-stream` | €629.80 | as above; smart meter |
| ES | `teknosolar-balcon-flexible-800` | €960 | mount type and inverter model not stated |
| ES | `todoensolar-balcon-800-bateria` | €1,899 | battery kWh calculated: 51.2 V × 142 Ah ≈ 7.27 |
| ~~CH~~ removed | `tip-top24-ja-solar-460-nep-600` | CHF 239 | mount optional |
| ~~CH~~ removed | `voltaikshop-600-trina-balkon` | CHF 638 | page shows 638–738, range not explained |
| ~~CH~~ removed | `voltaikshop-890-nep-marstek-2-24` | CHF 1,064 | page shows 1,064–1,164; mount not specified |
| ~~CH~~ removed | `tip-top24-ja-solar-920-growatt-noah` | CHF 1,350.96 | sale price (was 1,870.96) |
| ES | `esunra-800-2x430-bifacial` | Amazon (no price) | amazon.es B0D4F1JTPJ; no mount |
| ES | `esunra-800-2x430-bifacial-suelo` | Amazon | amazon.es B0H4NR16XS; ground supports |
| ES | `svan-800-2x435-balcon` | Amazon | amazon.es B0FHHYBH24; railing hooks |
| ES | `svan-800-2x435-jardin` | Amazon | amazon.es B0FHHX3973; ballasted ground / flat roof |
| ES | `ecoflow-stream-800-4x250` | Amazon | amazon.es B0F1CYN4RY; 1000 Wp vs 860 W solar input |
| DE | `solakon-1000-balkon` | Amazon | amazon.de B0HD8THXQ5; railing brackets 0–30° |
| DE | `solakon-1000-wand` | Amazon | amazon.de B0HD8R5R78; wall/facade brackets 0–30° |
| DE | `solakon-1000-garten-flachdach` | Amazon | amazon.de B0HD88GNB5; ballasted stands 20° |
| DE | `solakon-1000-one-2-11-kwh` | Amazon | amazon.de B0HFGVN4TN; Solakon ONE 2.11 kWh, integrated 800 W hybrid inverter, no mount |
| DE, AT | `protec-brusson-800-halterung` | Amazon | amazon.de B0DGPYXHR5; third-party seller; railing / wall / standing |
| DE, AT | `vale-pro-set-900-hoymiles` | Amazon | amazon.de B0GVFXKZHB; seller VALE GmbH; Hoymiles HMS-800-2WB, no mount |
| ~~DE, AT~~ removed | `solarway-920-deye` | Amazon | amazon.de B0CR8HHLXM: listing gone (Amazon 404 "Seite wurde nicht gefunden", 2026-12-21) |
| DE, AT | `marstek-920-b2500d-2-24-kwh` | Amazon | amazon.de B0H33DGC1B; third-party seller; Marstek B2500D 2.24 kWh + M2-800; universal mounts (flat roof / wall / ground) |
| DE, AT | `haier-880-hmk1p-800` | Amazon | amazon.de B0DJPMD5XF; sold by Amazon; 800 W, mount separate |
| DE, AT | `beny-430-600-balkon` | Amazon | amazon.de B0DH1YL5PP; third-party seller; 1 × 430 W, 600 W, railing bracket |
| DE | `basba-900-anker-solix-e1600` | Amazon | amazon.de B0GSS4VZW3; seller BaSBa; 2 × 450 W bifacial, Anker Solix E1600 1.6 kWh, HMS-800-2T; no mount (2026-12-21) |
| DE | `basba-900-growatt-noah-2000` | Amazon | amazon.de B0GT4SGJZ2; seller BaSBa; 2 × 450 W bifacial, Growatt NOAH 2000 2.048 kWh, Growatt 800 W; no mount (2026-12-21) |
| ES | `svan-800-2x410-balcon` | Amazon | amazon.es B0HR9SJG78; sold by Amazon; 2 × 410 W, 800 W, balcony railing mount (2026-12-21) |
| ES | `robinsun-eco-500-465` | Amazon | amazon.es B0HTHB9KXW; seller Robinsun Energy; 1 × 465 Wp, Hoymiles HF-800-WB, railing mount (2026-12-21) |
| ES | `robinsun-performance-500-485` | Amazon | amazon.es B0HTHFXKBT; seller Robinsun Energy; 1 × 485 Wp, Hoymiles HF-800-WB, railing mount (2026-12-21) |
| AT | `solakon-onbasic-1000-balkon` | solakon.de | €419.99 (AT price) + €99.99 shipping; 2 × 500 W, Marstek 800 W, railing |
| ES | `ecoflow-stream-1000-balcon-ecoflow-es` | EcoFlow ES €1,099 | lattice-railing mount; only in-stock variant; affiliate program |
| ES | `ecoflow-stream-1000-fachada-ecoflow-es` | EcoFlow ES €799 | 90° facade mount; only in-stock variant; affiliate program |
| AT | `anker-solix-solarbank-2-e1600-plus-910` | Anker SOLIX €1,499 | 2026-12-10. Battery 1.6 kWh + railing via official accessory (€149, separate); name says 920 Wp, spec table 2 × 455 W → 910 used; backorder; affiliate program (Awin) |

**amazon.es kits (checked 2026-12-02):** specs come only from the Amazon listings (title, bullets, "Componentes incluidos"); manufacturer pages were blocked (EcoFlow 429) or not found (ESUNRA, Svan). None of the listings mentions an anti-export device (required in Spain without surplus export), so every kit lists that as a con. ESUNRA's NEP BDM-800 inverter: datasheet excerpts in search results give 750–768 W rated vs 800 W on the listing; datasheets not readable, listing value used.

**amazon.de kits (checked 2026-12-02):** specs only from the Amazon listings (title, bullets, part numbers, "Lieferumfang"). Availability checked with delivery set to Berlin 10115 and to Austria: all five in stock for DE; only pro.tec available for AT (Solakon and Kleines Kraftwerk listings "Derzeit nicht verfügbar" for AT). No listing names the inverter model. Solakon kits are 1,000 Wp, above the 960 Wp Schuko note in `countries.yaml`.

**More AT kits (checked 2026-12-02):** amazon.de searched with delivery set to Austria; each candidate rechecked with delivery to Berlin 10115. The five added amazon.de kits are in stock for both, so they carry DE and AT offers. All are ≤ 920 Wp (no Schuko con needed). Solakon onBasic on solakon.de: the Shopify product data with `?country=AT` gives Austrian prices (ohne Halterung €299.99, Balkon €419.99; Germany €249.99 / €349.99 at 0 % VAT); the product page names "1x Wechselrichter 800W (Marstek)". Shipping to AT €99.99 per set (shipping policy), shown as a con, not added to the price (same as other specialist offers).

**More Amazon kits (checked 2026-12-21):** amazon.de and amazon.es searched; specs only from the listings (title, bullets, "Technische Daten" / "Componentes incluidos"). Only listings with an add-to-cart button and stock were added. amazon.de checked with Amazon's default (German) delivery address only: Austrian delivery not verified, so the two BaSBa kits have DE offers only. Not added: Offgridtec 860 W HMS-800W-2T with railing mount (B0BVB5X2RQ) and Sunshare Ray Lite with mount (B0FDVJXTHM), Marstek 900 W (B0HT61P8G1), BaSBa 900 Wp without battery (B0GS5ZR3FW): no add-to-cart button on 2026-12-21; Entratek 4 × 200 Wp "Beton Balkon Halterung" (B0GYCZPYTS): mount type unclear; Poolex 900 W TSUN (B0GR6GLP5M): "estructura" type not stated; DSK 405 W + Enphase IQ7+ (B096XHYM72): AC output not stated.

Source URLs are in each YAML file.

### Not included (gaps; fill by hand)

**Shopify shops (Zendure, Solakon, Yuma) block automated product-page requests** (HTTP 429 `local_rate_limited` with a "web-bot-auth" signature requirement), so their product pages can only be read in a real browser; homepages, policies and sitemaps still load.

| Kit | Shop / price seen | Missing or conflicting |
|---|---|---|
| Yuma x Anker 920 W + Solarbank 3 Pro (AT battery + railing search, 2026-12-10) | yuma.de, delivers to AT (shipping €89); railing option "2x Gitterbalkon" +90 €; DE price €1,159 at 0 % VAT | battery output "max. 1200 W" (above 800 W); AT price not readable (HTTP 429) |
| Zendure SolarFlow 800 Pro / Pro 2 / Plus sets (rechecked 2026-12-10) | zendure.de, at.zendure.com homepage cards: e.g. AT "800 Pro 2 + 4*450W" €1,199, DE "800 Pro 2 + 4*515W" €1,099; 1.92 kWh, "800W bidirektionale AC-Leistung" | all 800-class sets "Ausverkauft" (DE and AT); mounting and VAT not readable. 1,170 Wp = "Wp Max" of 800 Plus + 2 × 450 W (nominal 900 Wp, "Max" ≈ 1.3 × nominal, probably bifacial gain) |
| Solakon onPower (2026-12-10) | solakon.de homepage: "onPower 2000 Watt Balkonkraftwerk + 2,11 kWh Speicher 949,99 €"; Solakon ONE datasheet: AC 800 W / 800 VA, 2.11 kWh; ships to AT (€99.99, freight) | module count/power and mounting not stated for the set; no AT price. **onPower Plus rejected:** the shop's own guide says it "gilt nicht mehr als Balkonkraftwerk" (8 modules) |
| Yuma sets with battery (2026-12-10) | yuma.de homepage (DE, 0 % VAT): Anker SB3 Pro, Jackery SolarVault 3 Pro, Hoymiles 4020 X, EcoFlow STREAM 5000 sets | stated output 1,200–3,000 W, no 800 W limit visible; AT prices not readable. Candidate to check by hand: "Yuma x Hoymiles 1000W mit HiBattery 1920 AC" |
| priwatt (2026-12-10) | priwatt.de FAQ: "Aktuell ist eine Bestellung nach Österreich nicht möglich." | no AT delivery |
| Anker Solarbank 3 Pro sets (2026-12-10) | ankersolix.com | "max. 1200 W" output |
| Sunshare Glory (battery) and Ray kits | de.sunsharetek.com, e.g. Glory 2 kWh + 4 × 200 W €735–915, Ray 4 × 200 W €499 (2026-12-02) | ships only to Germany; grid output / microinverter rating only in PDF manuals (not readable here) |
| Zendure SolarFlow 800 Pro 2 + 2 × 450 W | zendure.de €749, with AB2000L €1,178 (DE and AT) | specs load client-side: integrated battery and grid output not readable |
| EcoFlow STREAM Ultra X + 4 × 500 W (ES) | es.ecoflow.com €1,899, 3.84 kWh | grid feed-in limit not stated (title says 800 W) |
| Solakon onBasic on solakon.de for DE, other mounts and battery variants | solakon.de, DE €349.99 Balkon (0 % VAT) + €59.99 shipping | DE already has the Solakon amazon.de kits; AT added only for the Balkon variant |
| VALE 900 Wp + EcoFlow Stream + Universalhalterung | amazon.de B0GHZ1Z5Y7 | mount type not stated |
| ARCTECH Harmony 4 × 200 W | amazon.de B0H9WPG5R8 | mounting unclear |
| Solakon 900 W / 2000 W and other Solakon variants (garden-shed, tiled roof, 4 kWh) | amazon.de B0HRVPNPJ5, B0H6QTNMRD, B0HFGLXXH6 | not checked yet; 1000 W variants added instead |
| Kleines Kraftwerk Duo ABC 1000 W on amazon.de | amazon.de B0HQ4MV1TW (seller Kleines Kraftwerk), in stock DE | same kit as `kleines-kraftwerk-duo-abc-1000` (DE already has the shop offer); not available for AT |
| Haier 880 W, 2 × 440 W + facade/fence mount | amazon.de B0F5X6GJSL, sold by Amazon, 1 left | inverter "600 W (upgradable to 800 W)": output ambiguous |
| Anker SOLIX Solarbank 3 E2700 Pro | ankersolix.com €999 **without panels**, DE + AT; amazon.de/dp/B0F66YQJGW | panel bundle prices not shown |
| Zendure SolarFlow 800 Pro 2 + 2 × 450 W | zendure.com €899, AT + DE; amazon.de/dp/B0H7J5F7TC | Wp label conflict (900 vs "1 170 Wp"), mounting not stated |
| Yuma × EcoFlow 2000 W + STREAM 5000 | yuma.de €1,499, DE + AT | modules and inverter unverified |
| priwatt priBalcony | — | pages blocked; search says 455 Wp, FoxEss 800 W, 70° railing |
| Engel PS0800F 800 W (ES) | MediaMarkt marketplace €689 | inverter not stated; third-party seller |
| Sunology PLAY/PLAYMax, Robinsun Performance 800 (ES) | — | pages blocked |
| Technaxx TX-355 600 W (CH) | Post shop CHF 799 | no component details |
| Digitec/Galaxus listings (CH) | — | blocked |
| Svan Balcón 800 W, 2 × 410 W Full Black (ES) | amazon.es B0HR9SJG78, in stock | mount type unclear ("soporte de montaje para balcón") |
| Svan 800 W, 2 × 435 W sin soporte (ES) | amazon.es B0FHHXSZJ2, in stock | complete; left out as near-duplicate of `svan-800-2x435-balcon` without mount |
| ESUNRA 800 W, 2 × 430 W (ES), model KS00W26 | amazon.es B0HK3T9CK8, in stock | duplicate of `esunra-800-2x430-bifacial` |
| Poolex Plug&Play 900 W, TSUN 800 W (ES) | amazon.es B0GR6GLP5M, third-party seller | mounting type unclear (tilting frame) |
| RC MI2S-800D + 4 × 200 W flexible (ES) | amazon.es B0DV5N6PDY | mounting unclear (steel straps only) |
| EcoFlow STREAM 2-panel kits, Anker Solarbank 2 E1600 Plus kit, Zendure SolarFlow 800 kits, Robinsun, Engel PS0800R, Sunology PLAY, Tornasol, Kaiser (ES) | amazon.es, e.g. B0F37SV74D, B0DF2GV12G, B0DXF8HKKL | "No disponible" on 2026-12-02; re-check later |
| EcoFlow STREAM Ultra + AC Pro + 4 × 500 W (ES) | amazon.es B0F5WPTPRM | AC output 1200–2300 W, grid feed-in limit not stated |

### Market observations

- No current 600 W kits in DE: the market is 800 W inverters with 1,000–2,000 Wp modules.
- 2,000 W inverter kits are on sale (e.g. Solarway Envertech EVT 2000); legal status not checked, excluded.
- **Austria has seven products** (2026-12-02): six on amazon.de (pro.tec plus five above) and Solakon onBasic on solakon.de. Gap: no AT kit with battery **and** railing mount, so that quiz combination returns no kit. Solakon's amazon.de listings don't deliver to AT. Anker, Zendure and Yuma deliver to AT but have gaps.
- Deal prices: Kleines Kraftwerk prices end 2026-12-07. **Re-check prices after that date.**

## Batteries (checked 2026-12-02)

| Item | Value | Source |
|---|---|---|
| Extra self-use | "meistens ein Drittel mehr" of the solar power | ADAC, 17.09.2026: https://www.adac.de/rund-ums-haus/energie/versorgung/balkonkraftwerk-speicher/ |
| Example (HTW simulator) | 880 Wp, 808 kWh/yr, 35 ct +1 %/yr, 15 yrs, kit 350 € vs 950 € with 2 kWh. 1,200 kWh household: use rate 33 % → 73 %, savings 92 → 206 €/yr, payback 4 → 5 yrs. 2,400 kWh: 51 % → 88 %, 145 → 248 €/yr, 3 → 4 yrs | ADAC (above) |
| Sizing | ≤ 1.5 kWh per kWp (HTW, quoted by ADAC); ~1 kWh per 1,000 kWh annual consumption | ADAC; VZ Niedersachsen, Stand 01.07.2026: https://www.verbraucherzentrale-niedersachsen.de/wissen/energie/erneuerbare-energien/batteriespeicher-fuer-balkonkraftwerke-lohnt-sich-das-123659 |
| Prices | 200–400 €/kWh, simple from < 300 € (VZ NDS); set with 1.5–2 kWh 700–1,700 € (ADAC) | both |
| Lifetime | LFP, > 6,000 cycles, 10-yr warranty (VZ NDS); 10–15 yrs (ADAC) | both |
| Registration | MaStR (both). Grid operator: VZ Bundesverband says F.1.2 required; ADAC says not since May 2024 | **conflict, open** |
| Not read | HTW Stecker-Solar-Simulator documentation PDF (not extractable as text) | open |

**Impact on code (2026-12-02):** the fixed 60 % / 85 % self-consumption in `src/lib/estimate.ts` was replaced by `selfUseShare()`, interpolated from the four ADAC points by production/consumption ratio (`SELF_USE_POINTS`), held constant outside the range. Limitations: one source scenario (880 Wp, south, 60°, 2 kWh battery); battery size and daytime presence are ignored; large kits in small households stay somewhat optimistic.

## City yields (PVGIS, 2026-12-10)

`scripts/fetch-city-yields.mjs` queries PVGIS 5.3 `PVcalc` (1 kWp, `loss=14`, PVGIS-SARAH3 2005–2023, terrain horizon on, free-standing) for 35 city centres (16 DE, 6 AT, 13 ES; coordinates in the script): optimum angle, 90° and 35° for south/east/west/north, and monthly values for south. Output: `src/lib/city-yields.ts` (generated), used by `/[lang]/yield/` pages (800 Wp kit = values × 0.8). The script fails if PVGIS answers with another radiation database.

Re-queried values match the earlier `src/lib/pvgis.ts` exactly for Vienna, Graz, Madrid, Barcelona, Valencia, Seville and Bilbao, but some German cities came out about 1 % lower (Berlin optimum 1,053 vs 1,061 kWh/kWp, vertical south 758 vs 766; Hamburg 980 vs 990). Same coordinates and settings as far as recorded; the cause is unknown. `YIELD_FACTOR` (ratios) is not affected in any meaningful way; `pvgis.ts` and `monthly.ts` were left as they are.

City vs quiz: each city page compares the city's optimum with the country's `yieldPerKwp`, e.g. Munich +9 %, Hamburg −7 %, Innsbruck +19 %, Las Palmas +4 %, A Coruña −17 %.

## Grants in Germany (2026-12-10)

Official pages read on 2026-12-10 (research by a sub-agent, Munich, Mecklenburg-Vorpommern and Hamburg re-read separately). Used in `src/i18n/guides/germany-grants.ts`; source URLs there.

| Level | Programme | Status 2026-12-10 | Key facts |
|---|---|---|---|
| Federal | none | – | "Für die Mini-Solaranlagen gibt es keine Bundesförderung" (Hannover info sheet 2026) |
| Federal | 0 % VAT, § 12 Abs. 3 UStG | in force | BMF FAQ (Stand 23.06.2023): covers "Balkonkraftwerke mit einer Leistung von 300 Watt und mehr", "nicht zeitlich befristet"; a shop blog claims "bis Ende 2026", contradicted by BMF |
| State | Mecklenburg-Vorpommern (LFI) | tenants open, owners exhausted | max. 500 € per kit and flat; apply after purchase and installation; bought after 07.11.2022; Erstwohnsitz M-V. End date "bis Ende 2027" seen only in a search snippet: not used |
| State | Hamburg (BUKEA + Caritas) | open since Oct 2025, no end/budget stated | up to 90 % of purchase price; low-income households (benefit list or income below Pfändungsfreibetrag); Caritas phone pre-check; proof: invoice, payment, MaStR extract; TÜV-tested modules, max. 800 W with two modules; no euro cap stated |
| State | Sachsen (SAB) | ended (deadline 30.06.2026) | was 300 € |
| State | Berlin (SolarPLUS) | ended for plug-in devices (press release 16.12.2025) | |
| City | München (FKG) | unclear | 0.40 €/Wp to 800 Wp per flat, max. 50 %; München-Pass 95 %; apply before order or purchase; banner refers to applications made by 10.11.2026, nothing on new ones |
| City | Leipzig | no new 2027 applications for now | Leipzig-Pass only, max. 500 €, apply before buying |
| City | Köln, Stuttgart, Düsseldorf, Bochum, Bonn, Freiburg, Kiel, Essen, Dortmund | ended / exhausted / paused | dates in the guide |
| City | Hannover | none | no city, regional or state grant |
| City | Bremen, Dresden, Nürnberg, Heidelberg | none found | |

Not used (no official page read): Frankfurt and Mannheim (HTTP 403), Augsburg (PDF not readable), Schleswig-Holstein, Thüringen, Köln amounts, Bremen "SolidarStrom", Wuppertal. Recheck monthly: programmes open and close at short notice.

