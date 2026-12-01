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
| Limit | 800 W in code | "Kleinsterzeugungsanlage": Engpassleistung **below** 0.8 kW per grid user, §7(1) Z 32a ElWOG 2010. E-Control FAQ (~2022): https://www.e-control.at/documents/1785851/1811582/faq-mini-pv-anlagen.pdf | verified. **Open:** whether exactly-800 W kits qualify, and whether the new ElWG (2026) changes this |
| Registration | Notify grid operator ≥ 2 weeks before commissioning; no permit | oesterreich.gv.at, updated 01.10.2026: https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/selbsterzeugung-von-strom-mit-erneuerbaren-energietraegern | verified |
| Other | No extra metering point; no extension cords or power strips; socket feed-in only if the manufacturer's risk analysis allows it; condominium: consent assumed if no objection within 2 months (since 1.9.2024) | E-Control FAQ, oesterreich.gv.at | verified. **Conflict:** WKO (13.09.2024) says plug-in connection is not permitted under OVE E 8101: https://www.wko.at/gewerbe-handwerk/elektro-gebaeude-alarm-kommunikation/zulaessigkeit-von-plug-in-photovoltaik-anlagen |
| Electricity price | €0.33/kWh | Eurostat H1 2026: €0.3260 (H2 2025: €0.3272) | verified |
| Yield | 1,150 kWh/kWp | PVGIS: Vienna 1,177, Innsbruck 1,363 (Alpine, high) | verified |

### Switzerland (CH)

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
| Registration | Via autonomous community to national register (RADNE), linked to the CIE. Whether a no-CIE plug-in kit must register: **not clearly stated** | IDAE FAQ | open |
| Pending | Reform of RD 244/2019 in draft since Oct 2025, not approved as of Nov 2026 | energias-renovables.com | secondary |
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

## Products

Pending: research on real kits for DE/AT and ES/CH is running. Results will be added here and in `data/products/`.
