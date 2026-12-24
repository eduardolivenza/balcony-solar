# Progress log

Newest first. Each session adds an entry (see the `session-log` skill).

## Status at a glance

| Area | State |
|---|---|
| Site skeleton (quiz, estimate, disclosure) | ✅ Done; visual redesign live (warm palette, hero, picture-tile quiz, richer result cards) |
| Languages (de, en, es) and countries (DE, AT, ES; CH dropped 2026-12-02) | ✅ Done (Spanish texts and Amazon.es wording need a native/terms check) |
| Amazon-compliant price display | ✅ Amazon offers show no price; mandatory notice in footer and disclosure |
| Real product data | 🟡 31 real kits (DE 14 incl. 11 on amazon.de, ES 15 incl. 8 on amazon.es and 2 from EcoFlow ES, AT 7: 5 via amazon.de + Solakon shop + Anker SOLIX) |
| Country rules verified | ✅ Verified 2026-12-01 (`docs/RESEARCH.md`), open questions for AT and ES |
| Affiliate programs | 🟡 **Amazon.es** (`solarbalcon-21`, 8 kits) and **amazon.de** (`solarbalcon01-21`, 11 kits, DE + AT) joined; Awin/ADCELL not applied |
| Legal notice and privacy policy | ✅ Live at `/[lang]/legal-notice/` and `/[lang]/privacy/` (texts not yet reviewed by a professional) |
| SEO guide pages | 🟡 105 city yield pages + city list, German grants guide, 93 kit pages (`/[lang]/kit/<id>/`), share images for all main pages, battery calculator; 8 guides (DE rules, DE tenants/WEG, AT rules, ES rules, ES comunidad/alquiler, battery, orientation, monthly yield), each with a house banner to the quiz and kits, + 3 kit comparison pages (`/[lang]/kits/germany|austria|spain/`); registry in `src/lib/guides.ts` |
| SEO basics | ✅ Sitemap, `robots.txt`, canonical + `x-default`, Open Graph tags, JSON-LD (WebSite/WebApplication on home, Article + BreadcrumbList on guides), guide list on home and under each guide; sitemap submitted in Google Search Console (Domain property, 2026-12-02). Few impressions, no clicks as of 2026-12-10 (site ~8 days old) |
| Automated checks | ✅ `pnpm test` (unit, data files, internal links, every build), `pnpm test:e2e` (quiz and calculators in Chrome, phone width), live smoke test after deploy, weekly external-link workflow; weekly AI product recheck (`recheck-products` skill, desktop scheduled task, opens PRs) |
| Hosting and domain | ✅ **Live at https://solarbalcon.com** (Cloudflare Registrar + Worker custom domain in `wrangler.jsonc`), auto-deploy on push to `main`. `www` and `http` redirect to `https://solarbalcon.com` (one 301) |
| Analytics and click tracking | 🟡 Cloudflare Web Analytics wired in, **waiting for the token** (`src/lib/analytics.ts`); no click tracking (decision 2026-12-10) |
| Git repository | ✅ https://github.com/eduardolivenza/balcony-solar (public, `main`) |

## Next steps (ordered)

0. **SEO (started 2026-12-10):** check Search Console indexing (Pages report, request indexing for home, guides and `/kits/*`) and note real queries; more long-tail guides driven by those queries; Bing Webmaster Tools; shareable quiz results / embeddable calculator; forum answers and blogger outreach for first backlinks: texts in `docs/PROMOTION.md`, posted by the operator (log at the end of that file). **January 2027:** recheck each guide's sources and bump its date in `src/lib/guides.ts` (build warns until then).
0b. **Grants guide:** recheck the programmes monthly (first: early January 2027: Munich new applications? Leipzig 2027 budget? M-V tenants' quota) and update `germany-grants.ts` + RESEARCH.
1. **Join Awin** (needs the operator details for the legal pages, see 2): apply to EcoFlow ES (merchant 59181) and Sunshare, then paste each deep-link template into `data/affiliate-merchants.yaml` so `ecoflow-es` offers become tracked links. Check Zendure and Indevolt on Awin while there. Also ADCELL (MyVoltaics 6 %, Tepto, Sicatron).
2. Have the legal texts reviewed; ask a gestor about registering the activity in Spain (`docs/APPLICATION-KIT.md` has the application texts).
3. **More battery kits (AT/DE):** Zendure, Solakon and Yuma product pages only open in a real browser (bot block, see RESEARCH "Not included"); check them by hand or in the desktop app's built-in browser. Leads: Zendure 800 Pro 2 sets (sold out on 2026-12-10), Solakon onPower (module details missing), Yuma x Hoymiles 1000 W + HiBattery 1920 AC.
4. **Product gaps from affiliate shops** (`docs/RESEARCH.md` "Not included"): Sunshare (DE only; read the PDF manuals for grid output, e.g. with `pdftotext`, not installed yet), Zendure, EcoFlow STREAM Ultra X (grid limit), Anker panel bundles, Indevolt. Research Spanish specialist shops with programs.
5. Watch the two EcoFlow ES kits: only one variant of each was in stock on 2026-12-02 (the weekly recheck covers this).
6. Re-check Kleines Kraftwerk prices after 2026-12-07; re-check unavailable amazon.es kits (EcoFlow 2-panel, Anker, Zendure).
7. Confirm with Amazon whether Austrian orders on amazon.de earn commission, and whether there is a first-sales deadline (the "3 sales in 180 days" rule is not in the written terms).
8. Resolve open country questions (ES registration; AT exactly-800-W resolved 2026-12-10 by the ElWG) and verify the Amazon.es disclosure wording.
9. Paste the Cloudflare Web Analytics token into `src/lib/analytics.ts` (privacy page switches automatically). Click tracking: revisit once there is traffic (options in DECISIONS).
10. Later: email list for price-drop alerts (specialist shops only); installer lead generation (€50–150/lead, unverified). Switzerland only with a Swiss shop that has a program.

## Sessions

### 2026-12-24: SEO and clicks

- Kit comparison: one card per kit with price, payback and a shop button; as a table these were off-screen on phones and desktop.
- Every guide ends with three kits for its country (`GuideKits.astro`).
- 66 kit and city pages in a language that isn't spoken in their market are `noindex` and out of the sitemap (255 → 189 URLs), see DECISIONS.
- Titles ≤ 60 and descriptions ≤ 160 characters on indexed pages, checked by `pnpm test`; kits with long names have a `shortName`.
- Next: compare Search Console impressions and CTR after 4 weeks.

### 2026-12-23: more tests, merge settings

- Browser tests (`e2e/`, Playwright, `pnpm test:e2e`, in CI before the deploy): quiz per language and country, tracking tags, no Amazon prices, shared links, battery calculator, embed, language redirect, page width at 360 px.
- `src/lib/data.test.ts` checks the real YAML files, guide registry and city yields; more cases for `estimate()` and `recommend()`.
- Fixed: 7 pages were wider than a phone screen because of long words and URLs (`overflow-wrap` on `body`).
- GitHub merge settings now match fest-page (see DECISIONS).

### 2026-12-23: Renovate

- Added `renovate.json` (weekly dependency PRs, see DECISIONS). Config checked with `renovate-config-validator`.

### 2026-12-21: external link check, more Amazon kits

- Weekly "Check external links" workflow failed on false alarms: German government sites (gesetze-im-internet.de, bundesfinanzministerium.de, bonn.de) time out or 503 when all 88 URLs are fetched at once from GitHub runners. `checkExternal()` now checks max 8 hosts at once, one request per host, retries timeouts/5xx after 5 s and 15 s; only dead links (404/410, other 4xx, unknown host) fail the run, the rest are warnings (PR #31, merged).
- Removed `solarway-920-deye`: amazon.de B0CR8HHLXM is gone (Amazon 404).
- Added five Amazon kits (specs from the listings, details in RESEARCH): DE `basba-900-anker-solix-e1600` (1.6 kWh) and `basba-900-growatt-noah-2000` (2.048 kWh), both without mount; ES `svan-800-2x410-balcon` (sold by Amazon), `robinsun-eco-500-465` and `robinsun-performance-500-485` (1 panel, Hoymiles HF-800-WB, railing mount). Austrian delivery for the BaSBa kits not checked (the delivery country couldn't be set outside a browser), so DE offers only.
- Seen while searching: VALE Pro-Set 900 (`vale-pro-set-900-hoymiles`, B0GVFXKZHB) showed "Derzeit nicht verfügbar" with the default German address; left for the weekly recheck.
### 2026-12-10 (26): live check of #29, city yield pages, German grants guide

- PR #29 live: deploy OK; `pnpm test:live` 133 URLs OK; kit pages 200, 81 in the sitemap; share images served as PNG (the CI-built ES monthly-yield card matches the local one); battery calculator live.
- **City yield pages:** `scripts/fetch-city-yields.mjs` (PVGIS, 35 cities, ~300 requests, retries) → `src/lib/city-yields.ts`; `src/lib/city.ts`; pages `/[lang]/yield/` (list by country) and `/[lang]/yield/<slug>/` (lead with vertical/tilted/east-west kWh and savings for 800 Wp, direction × mounting table, paired monthly charts, comparison with the quiz's country figure, links to kits, rules, orientation and monthly guides, other cities). Text `src/i18n/city.ts`; share cards for all; city list linked in every guide list. 108 new pages.
- **German grants guide** `guides/germany-grants` (SimpleGuide, `src/i18n/guides/germany-grants.ts`): no federal grant, 0 % VAT; open: M-V tenants (500 €, apply after buying), Hamburg low-income (up to 90 %); unclear: Munich; paused: Leipzig 2027; ended list. 17 official sources (all return 200). Linked from the battery guide's cost section. Research table in RESEARCH "Grants in Germany".
- Shared guide layout: more space between source links (Lighthouse target-size on the grants guide).
- Verified: `pnpm check` 0 errors; build 248 pages; `pnpm test` OK (7,921 internal links, 243 sitemap URLs); screenshots DE Munich (desktop), ES Seville (phone), EN city list, DE grants guide (phone), city share card; Lighthouse mobile 100/100/100/100 on `/es/yield/sevilla/`, `/en/yield/`, `/de/guides/germany-grants/` (local server).

### 2026-12-10 (25): kit pages, share images, battery calculator

- **Kit pages** (`src/pages/[lang]/kit/[id].astro`, text `src/i18n/kit.ts`, helpers `src/lib/kit.ts`): 27 kits × 3 languages = 81 pages. Specs table, offers per country (Amazon without price), estimated yield/savings/payback for south, east/west and north at the kit's designed mounting (2,500 kWh household), monthly chart, pros/cons, link to the country comparison and (battery kits) the battery calculator. Linked from the kits tables (names) and the quiz cards ("Specs, monthly yield and details").
- **Share images** (`src/lib/og.ts`, endpoint `src/pages/og/[lang]/[...slug].png.ts`): 1200×630 PNG per home, how-it-works, guide, kit comparison and kit page and language (120 images, 5.8 MB); other pages use the home card. `og:image` (+ size, alt) and `twitter:card` in `Base`. Deps `satori` 0.64.3 and `@resvg/resvg-js` 2.6.2 (dev); fonts bundled. `scripts/check-site.mjs` now fails if an indexed page has no `og:image` or the file is missing (tested by removing one).
- **Battery calculator** (`src/components/BatteryCalculator.astro`) inside the battery guide after "What it costs": country, Wp, direction, vertical/tilted, consumption, price per kWh, extra price of the battery → production, used at home, savings with and without, extra savings, payback, lifetime note above 10 years, and a quiz link with these answers and "battery" ticked. Defaults (880 Wp, 2,400 kWh, 600 €) follow the ADAC example. The old text section became "How the calculator works".
- Verified: `pnpm check` 0 errors; build 137 pages (~30 s); `pnpm test` OK (2,719 internal links, 132 sitemap URLs); share images viewed (home EN, guides DE/ES, kit DE/ES, comparison DE); screenshots kit page DE desktop and ES/DE phone (estimate table fits after header changes), calculator DE phone (defaults: 87 € more per year, ~6.9 years); quiz card details link in the DOM; Lighthouse mobile 100/100/100/100 on `/es/kit/autosolar-balcon-1020-ecoflow-stream/` and `/de/guides/battery/` (local server).

### 2026-12-10 (24): live check of #26, house banner on guides, promotion texts

- PR #26 live: deploy OK; `pnpm test:live` 52 URLs OK; monthly-yield guide in de/en/es (6 charts each) and in the sitemap; header "Kits" link (`/es/` → `/es/kits/spain/`); country tabs on `/de/kits/austria/`; quiz bundle contains the monthly chart.
- **House banner** (`src/components/PromoBanner.astro`, texts `promo.*` in `ui.ts`) under the disclaimer of all 8 guides: "Which kit fits your balcony?", quiz button and "Compare all N kits for {country}". Country = the guide's country (AT/DE/ES rules, tenants, comunidad), else the language's default. No third-party scripts or images.
- Quiz preselects the country from a country-only fragment (`/en/#c=AT`), without showing results. `scripts/check-site.mjs` skips fragments containing `=` (quiz answers, not ids).
- No ad network yet (decision below). `docs/PROMOTION.md`: posting rules, candidate communities (unverified), forum answers DE/ES/EN, blogger emails for the widget DE/ES/EN, social posts, a posting log. All numbers taken from the built guides.
- Live after merge (#27): deploy OK, `pnpm test:live` 52 URLs OK; banner live on DE Austria (`/de/#c=AT`, 8 Sets), ES comunidad (`/es/#c=ES`, 12 kits), EN monthly yield (`/en/#c=DE`, 13 kits); quiz bundle has the country preselect.
- GitHub: only "Rebase and merge" allowed, "Update branch" button on, branch no longer has to be up to date (`strict: false`); `build` still required. #27 itself was squash-merged before the switch.
- Verified: `pnpm check` 0 errors, build 56 pages, `pnpm test` OK (1,351 links); screenshots EN Austria guide (desktop), DE battery and ES comunidad guides (phone), `/en/#c=AT` shows Austria selected; Lighthouse mobile on `/de/guides/battery/` 100/100/100/100 (local server).

### 2026-12-10 (23): monthly yield, kits in the menu, Lighthouse on guides

- Monthly yield: PVGIS monthly data for the 11 cities (`src/lib/monthly.ts`, RESEARCH "Monthly yield"); bar chart component `src/lib/month-chart.ts` (one series, accent-strong ≥ 3:1, hover/focus values, min/max labels, table view, one-letter months on phones). Quiz: chart under the first result. New guide `/[lang]/guides/monthly-yield/` (charts for Berlin, Vienna, Madrid; Dec/Jun table for 11 cities). Finding: vertical south modules spread the year evenly, in Spain more in winter than summer.
- Kits in the header ("Kits"/"Sets", opens the language's default country) and country tabs with kit counts at the top of each kits page (replace the bottom "other countries" list), requested by the user.
- Lighthouse (mobile) on battery, orientation, germany-rules, spain-community, how-it-works, kits/austria, monthly-yield: all 100/100/100/100 after fixing `role="img"` on chart bars and trimming the DOM (888 → 744 elements). Remaining flags (text compression, cache headers) are from the local test server only.
- Shop retry (Zendure, Solakon, Yuma): no kit added; product pages blocked for bots. Findings in RESEARCH.
- Verified: check 0 errors, build 56 pages, test 15 unit + links OK; screenshots of the guide (desktop, phone), quiz chart (phone), kits tabs (phone), header (desktop).

### 2026-12-10 (22): Lighthouse fixes, Austria battery kit, battery guide for AT/ES, ElWG

- Lighthouse (de/, es/kits/spain/, en/calculator-widget/): before 92–100, after 99–100 in all four categories. Fixes: link colour `--link` (#b1480a / dark #f0883e) for 4.5:1 contrast, labels for the two range inputs (`aria-labelledby`), favicon `public/favicon.svg` (was a console 404), footer link text "How this site earns money" instead of "Learn more".
- Austria rules: the new ElWG (BGBl. I Nr. 91/2025, 23.12.2025) replaced the ElWOG 2010; § 6 Z 78 says "höchstens 0,8 kW" at the handover point, so exactly-800-W kits qualify (open question closed). Guide text, `countries.yaml` comment and RESEARCH updated; "no contract" claim (old § 66a) replaced by § 77 (no own metering point).
- Battery guide: new sections for Austria (no battery-specific rules found, EAG grant only with a new PV plant and 2026 calls over, price per kWh) and Spain (IDAE FAQ Q89–91, antivertido stays, RD 477/2021 aid ended 2023); German registration section renamed; 4 new sources; date 2026-12-10.
- New kit `anker-solix-solarbank-2-e1600-plus-910` (AT, €1,499): closes the empty AT + battery + railing quiz result. Rejected candidates in RESEARCH "Not included".
- Verified: check 0 errors, build 53 pages, test pass; headless Chrome quiz `#c=AT&m=railing&b=2000&bat=1` shows the Anker kit (payback ~7.1 years). Not checked: Lighthouse on the battery guide page; the Anker kit's real stock date.
- After merge (#24): `pnpm test:live` OK (49 URLs); live quiz shows the Anker kit for AT + battery + railing; favicon 200.
- User set up in Cloudflare: `www` → apex redirect rule and "Always Use HTTPS". Checked: `http://`, `http://www.` and `https://www.` all 301 to `https://solarbalcon.com/<path>` in one hop (query strings are dropped by the www rule, harmless).

### 2026-12-10 (21): analytics switch, shareable results, embeddable calculator

- Cloudflare Web Analytics: beacon in `Base` only when `CLOUDFLARE_ANALYTICS_TOKEN` is set (empty for now); privacy page then shows a "Visitor statistics" section and a summary without "no analytics" (facts from Cloudflare's product page and docs, attributed). User chose page views only, no click tracking.
- Shareable results: "Share this result" button (native share sheet or copy link); answers in the URL fragment (`src/lib/share.ts`, 3 unit tests); opening such a link fills the quiz and shows results. Privacy page: new "Shared results" section (always shown); date 2026-12-10.
- Embeddable calculator `/[lang]/embed/` (noindex, excluded from sitemap, no analytics/affiliate links) and `/[lang]/calculator-widget/` with preview, copy-code button and a text credit link; linked from the guide lists.
- Also: `www.solarbalcon.com` does not resolve (DNS), found while checking the live site after PR #22.
- Verified: check 0 errors, build 53 pages, test 14 unit + 1,073 internal links / 48 sitemap URLs; headless Chrome: shared link `#c=AT&…&bat=1` shows Austrian battery results, `/es/embed/` computes 856 kWh / 108 €/year with the button carrying the answers, widget page screenshot. Not checked: native share sheet on a phone, clipboard in Safari/Firefox, the widget inside a real third-party page.

### 2026-12-10 (20): more guides, kit comparisons, PVGIS yield factors

- New guides (en/de/es): `guides/orientation` (PVGIS tables for 11 cities, vertical and 35°), `guides/germany-tenants` (BGB § 554, WEG §§ 20–21, VZ), `guides/spain-community` (LPH art. 7.1 and 17.1 as amended by RDL 7/2026, LAU art. 23, EU Rec. 2026/1007). Law texts read in full on 2026-12-10, key quotes checked in the downloaded BOE / gesetze-im-internet texts.
- New kit comparison pages `/[lang]/kits/{germany,austria,spain}/`: table + per-kit pros/cons and affiliate link (`rel="sponsored nofollow noopener"`), estimates from `estimate()` for south-facing modules as mounted by the kit, 2,500 kWh. Amazon rows show "see Amazon", no price.
- **Estimate change:** `YIELD_FACTOR` from PVGIS replaces the unverified orientation × mounting factors (see DECISIONS). How-it-works text updated; unit test added.
- `{year}` in guide titles from each guide's `updated` date; build warning when stale. `SimpleGuide` component for text-only guides. Guide list now includes the comparison pages; fixed the list inheriting the header `nav` flex style.
- Verified: `pnpm check` 0 errors, `pnpm build` 47 pages, `pnpm test` 11 unit tests + 1,004 internal links / 45 sitemap URLs OK; screenshots of `/en/` (desktop), `/de/guides/orientation/` (desktop), `/es/kits/spain/` and `/de/kits/austria/` (phone width). Not checked: Spanish text by a native speaker, legal review of the tenancy/condominium guides.

### 2026-12-10 (19): SEO basics and Austria rules guide

- Reason: Search Console shows few impressions and no clicks ~8 days after launch.
- Base layout: optional `jsonLd` prop and Open Graph tags (`og:type/site_name/title/description/url/locale`). New `src/lib/seo.ts`: `homeLd()` (WebSite + free WebApplication) and `articleLd()` (Article + BreadcrumbList). No ratings or reviews in structured data.
- New `src/lib/guides.ts` registry (slug, text, last-updated date; pages read `UPDATED` from it) and `src/components/GuideList.astro`: "Guides" section on the quiz page, "More guides" under every guide. How-it-works links the Austria guide.
- New guide `guides/austria-rules` (en/de/es, text in `src/i18n/guides/austria-rules.ts`): sources re-read 2026-12-10: E-Control FAQ PDF, oesterreich.gv.at (updated 01.10.2026), WKO (13.09.2024). Presents the "below 800 W" vs "max 800 W" wording and the socket-vs-fixed-connection conflict openly; batteries, subsidies, building rules left out (not in the sources).
- Verified: `pnpm check` (0 errors), `pnpm build` (29 pages), `pnpm test` (392 internal links, 27 sitemap URLs OK); JSON-LD parses and OG tags present in built HTML. Not checked: visual rendering in a browser, Google Rich Results Test (needs the live URL).

### 2026-12-02 (18): kits from shops with affiliate programs

- Checked programs: **EcoFlow ES** live (Awin/CJ) and **Sunshare** live (Awin/GoAffPro); **Solakon** Awin profile inactive; **balkonkraftwerk-shop.at** affiliate page gone. Table in `docs/AFFILIATE-PROGRAMS.md`.
- Added 2 ES kits from es.ecoflow.com (STREAM 4 × 250 W, railing €1,099 and facade €799) with new merchant `ecoflow-es` (network Awin, not joined yet, so plain links for now). Only one variant of each was in stock.
- Not added: Sunshare (ships only to DE, specs in PDFs), Zendure 800 Pro 2 (specs not readable), EcoFlow Ultra X (grid limit not stated).
- Merged as PR #19; deploy succeeded and both EcoFlow links are on the live `/es/` page (2026-12-03).

### 2026-12-02 (17): Switzerland dropped

- Focus on DE, AT and ES (decision in `docs/DECISIONS.md`): Amazon, the only earning channel, doesn't serve Switzerland well (shipping, import VAT, 600 W limit, unconfirmed commission), and the Swiss shops had no affiliate program.
- Removed `CH` from `countryCodes`, its block in `data/countries.yaml` and the four CH-only kits (tip-top24 ×2, voltaikshop ×2). Guide intro text no longer mentions Switzerland. Research kept in `docs/RESEARCH.md`.
- Merged as PR #18 (by hand; GitHub only started the PR build after the PR was closed and reopened); live site has no CH.

### 2026-12-02 (16): more Austrian kits

- Five amazon.de kits with DE + AT offers (in stock with delivery to Austria and to Berlin): VALE Pro-Set 900 Wp (Hoymiles), Solarway 920 Wp (Deye), 920 W + Marstek B2500D 2.24 kWh (universal mounts), Haier 880 Wp (sold by Amazon, model HMK1P-800Y-NT440X2), BENY 430 W / 600 W with railing bracket.
- Solakon onBasic Balkon on solakon.de as AT specialist offer: €419.99 Austrian price (Shopify data with `?country=AT`), €99.99 shipping to AT as a con.
- `recommend()` for AT (south, 2,500 kWh, €1,500): results for every mounting; Solakon onBasic tops railing (≈2.9 years payback). Railing + battery still returns no kit.
- Left out: VALE + EcoFlow Stream (mount not stated), ARCTECH Harmony (mount unclear); see RESEARCH "Not included".
- Merged as PR #17; live site checked.

### 2026-12-02 (15): visual redesign of the quiz page

- Warm cream/amber palette with matching dark mode and a sun logo (`Base.astro`); all pages use the same tokens.
- Hero with inline SVG illustration (`src/components/HeroIllustration.astro`), three key points and a "Start the quiz" button.
- Quiz with picture tiles (country, compass for direction, mounting icons), sliders with live values (budget in the chosen country's currency) and a battery switch.
- Result cards: "Best payback" badge (only if the first kit has a known payback), "With battery" badge, spec chips, a labelled "Mounting options" row (mounting includes accessories sold separately), stat tiles, payback bar on a 10-year scale, pros ✓ / cons – lists. Amazon cards still show no price, rating or image.
- Icons inline in `src/lib/icons.ts`; no external fonts, scripts or images (privacy page unchanged).
- Verified: check, build, tests; screenshots DE desktop light, ES phone dark, how-it-works page; live after merge (PR #15). Not checked: Safari/Firefox rendering of sliders and switch.

### 2026-12-02 (14): Schuko-limit con

- Con "Over 960 Wp: in Germany the product norm requires a special feed-in plug instead of a Schuko plug" (en/de/es) added to the six DE kits above 960 Wp (four Solakon, Kleines Kraftwerk Duo ABC and Quattro XL). It's hand-written per kit: new DE kits above 960 Wp need it too.

### 2026-12-02 (13): weekly AI product recheck

- New skill `recheck-products`: for every offer, read the listing in the built-in browser (Amazon delivery address set per country), check stock, specs, specialist price and source links; edit YAML only on evidence from that run; never record Amazon prices; open a PR with a per-offer report, never merge. Decision in `docs/DECISIONS.md`.
- New `scripts/list-offers.mjs` (`pnpm recheck:list`, `--json`): checklist of all products, offers, price ages and source URLs from the YAML comments. Added `yaml` as a dev dependency.
- Weekly scheduled task "Balcony Solar: weekly product recheck" in the Claude desktop app (Mondays 09:00 local, saved in Auto mode) runs the skill. Runs only while the app is open; a missed run starts at the next launch. First full run not done yet.
- Amazon redirects visitors from Spain on amazon.de links to an amazon.es search (`linkCode=gt3`, original link in `ar_su`); the skill sets the delivery country first and marks such offers "not checked: redirected". Visitors in DE/AT are not affected. Whether amazon.es credits the DE tag after this redirect is unknown.

### 2026-12-02 (12): amazon.de kits

- Added 5 kits sold on amazon.de with `merchant: amazon-de`: Solakon 1000 W (2 × 500 W bifacial, 800 W) with balcony, wall, or garden/flat-roof brackets, Solakon 1000 W + Solakon ONE 2.11 kWh (no mount), and pro.tec Brusson 800 W with railing/wall/standing kit (third-party seller). Specs only from the listings; sources as YAML comments and in `docs/RESEARCH.md`.
- Availability checked with amazon.de delivery set to Berlin and to Austria: all in stock for DE; only pro.tec available for AT, so **Austria now has its first kit**. Solakon and the Kleines Kraftwerk amazon.de listing are "Derzeit nicht verfügbar" for AT.
- Left out (RESEARCH "Not included"): Haier 880 W (inverter "600 W upgradable to 800 W"), Kleines Kraftwerk Duo ABC on amazon.de (duplicate of the DE shop offer), other Solakon sizes (not checked).
- Verified: `pnpm check` 0 errors, build (26 pages), 10 unit tests, site check OK; built DE page has the `solarbalcon01-21` tag 6 times; `recommend()` on the built quiz data: DE railing/wall/flat-roof each show the matching Solakon kit in "Also on Amazon", DE + battery shows the Solakon ONE kit in the top list, AT railing/ground shows pro.tec.
- Not checked: the inverter models (no listing names them); Solakon kits are 1,000 Wp, above the 960 Wp Schuko note for DE.

### 2026-12-02 (11): amazon.es kits

- Added 5 kits sold on amazon.es with `merchant: amazon-es`: ESUNRA 2 × 430 W (no mount / ground), Svan 2 × 435 W (railing / ground + flat roof), EcoFlow STREAM 4 × 250 W. Specs re-read from the downloaded listings; sources and conflicts as YAML comments and in `docs/RESEARCH.md`.
- Every kit has a con "anti-export device not mentioned" (Spain requires one without surplus export).
- Quiz: Amazon kits pushed out of the top 3 now show in a separate "Also available on Amazon" block (up to 2, matching mounting first, then savings); before, they were hidden in Spain above a ~€540 budget. Decision in `docs/DECISIONS.md`; 3 new unit tests.
- Left out (in RESEARCH "Not included"): unclear mounting (Svan 410 W, Poolex, RC), duplicates, and many big-brand kits that were "No disponible".

### 2026-12-02 (10): Amazon.es and amazon.de store IDs

- User signed up for Amazon Afiliados; store ID `solarbalcon-21`. Network `amazon-es` joined (privacy link `amazon.es/privacidad`), merchant tag set.
- amazon.de (PartnerNet) joined too: store ID `solarbalcon01-21`, network + merchant `amazon-de`, privacy link `amazon.de/privacy`. German notice wording re-checked against the agreement (unchanged). Form texts in `docs/APPLICATION-KIT.md` §3c.
- The Amazon notice is now tied to a joined Amazon network (`isAmazonAssociate()`, replaces `hasAmazonOffers()`): the agreement requires it on the site and it's now true.
- Verified: build, 7 unit tests, site check; notice in ES/DE footer and ES disclosure; privacy page lists Amazon Afiliados; a temporary amazon.es test offer got `?tag=solarbalcon-21` (removed again).

### 2026-12-02 (9): Amazon.es preparation

- User submitted the sitemap in Google Search Console (Domain property needs the full sitemap URL).
- User chose to start monetization with Amazon Afiliados (amazon.es). Official ES agreement, policies and commission table read: the Spanish disclosure in `ui.ts` matches clause 5 verbatim (now marked verified); 5 % Bricolaje/Hogar, 3 % other; 24 h / 89 days; no "3 sales in 180 days" rule in the official texts; payout from 25 €. Details in `docs/AFFILIATE-PROGRAMS.md`.
- Merchants can now use `params` (query parameters) instead of a deep-link template, for Amazon's `tag`. Network `amazon-es` and merchant `amazon-es` added (not joined, no tag yet). Unit test added (7 total).
- `docs/APPLICATION-KIT.md` §3b: Amazon sign-up texts (ES); `add-product` skill: keep plain URLs + `merchant:` instead of tracking links.

### 2026-12-02 (8): live check no longer misses new pages

- After PR #7 the post-deploy live check counted 19 URLs instead of 25: it read a cached live sitemap and silently skipped the six new legal pages.
- `--live` now checks the union of the local build's sitemap (`dist/`, i.e. what was just deployed in CI) and the live sitemap, fetches with a cache-busting query and `no-cache` headers, and retries non-200 responses (4 tries, 5 s apart) for edge propagation.
- Verified: live check OK (25 URLs, 24 local + 24 live); a fake page added to the local sitemap fails after retries (~16 s).

### 2026-12-02 (7): legal pages published

- Operator details entered by the user in `data/operator.yaml`; set `ready: true`. Legal notice and privacy policy built in de/en/es and linked from the footer.
- Verified: check 0 errors, 6 unit tests, site check (26 pages, 284 links, 24 sitemap URLs); ES legal notice screenshot.

### 2026-12-02 (6): Amazon notice only with Amazon offers

- The Amazon Associate sentence (footer) and the Amazon section of `/disclosure` are shown only when a product has an Amazon offer (`hasAmazonOffers()` in `src/lib/data.ts`). Currently none, so they're hidden.
- Verified: build, tests (6 unit, 20 pages); with a temporary Amazon test product the notice appears in the DE footer and the ES disclosure, and disappears again after removing it. The quiz JS bundle still contains the strings (whole dictionary), but they aren't displayed.

### 2026-12-02 (5): monetization setup

- Operator lives in Spain (user, 2026-12-02), will publish a business address. Read LSSI art. 10 / art. 2 (BOE) and § 5 DDG.
- Legal notice (`/[lang]/legal-notice/`) and privacy policy (`/[lang]/privacy/`) in de/en/es, from `data/operator.yaml` (schema `src/lib/operator.ts`). Built and linked in the footer only when `ready: true`; currently false, so the live site is unchanged. Privacy text matches the code: no cookies, storage, analytics or third-party resources; Cloudflare hosting; joined affiliate networks listed with their privacy links (Awin's terms require this).
- Affiliate link infrastructure: `data/affiliate-networks.yaml`, `data/affiliate-merchants.yaml`, `src/lib/affiliate.ts`; offers get optional `merchant:`; `getProducts()` builds tracked links from deep-link templates. Build fails for unknown merchants/networks, templates without `{url}`, or a joined network without `privacyUrl`.
- `docs/APPLICATION-KIT.md`: blockers, network order, ready-to-paste texts (DE/EN), steps after approval.
- Verified: check 0 errors; 6 unit tests (2 new for `trackedUrl`); site check OK with `ready: false` (20 pages) and with fake operator data (26 pages, 284 links); end-to-end tracked link in the quiz page with a fake merchant; three build-failure cases; DE legal notice screenshot. All test data reverted.
- Noticed: the footer showed the Amazon partner sentence although there's no Amazon account or Amazon offer (fixed in session 6).

### 2026-12-02 (4): Spain rules guide

- New guide `/[lang]/guides/spain-rules/` (es/en/de): no dedicated plug-in law; cases table (below 800 VA without export / with dedicated circuit / with export / above 800 VA → installer, CIE, anti-export device), antivertido, the exactly-800-VA gap, registration, permits, taxes, checklist. Price and yield from `data/countries.yaml`.
- Source: IDAE FAQ v2 (March 2023), text extracted from the PDF this session (questions 3, 17, 22–24, 31, 32, 39, 40, 92, 93). Search for an approved RD 244/2019 reform: none found. Left out (no official source read): owners' association rules, income-tax deduction, Schuko rules.
- "How it works" now links both rules guides.
- Verified: `pnpm check` 0 errors, build, unit tests, site check (20 pages, 185 links, 18 sitemap URLs); titles/descriptions within limits; ES phone-width screenshot.

### 2026-12-02 (3): consumption-based self-consumption

- Replaced the fixed 60 % / 85 % self-consumption in `src/lib/estimate.ts` with `selfUseShare()` (ADAC/HTW points, interpolated by production/consumption ratio). Decision in `docs/DECISIONS.md`.
- First unit tests (`src/lib/estimate.test.ts`, `node --test`); `pnpm test` now runs them before the site check, so CI runs them too.
- "How it works" and the battery guide now describe the ranges (33–51 % / 73–88 %), filled from the code.
- Before/after quiz comparison (south, railing, budget 5,000): results now change with consumption. Example DE 1,200 kWh: Duo ABC 1000 savings 175 → 99 €/yr, payback 1.8 → 3.2 years; Quattro XL with battery 248 → 215 €/yr. DE 2,500 kWh: Duo 175 → 149 €/yr.
- Verified: `pnpm check` 0 errors, build OK, 4 unit tests pass, site check OK; new logic present in the quiz bundle.

### 2026-12-02 (2): battery guide

- New guide `/[lang]/guides/battery/` (de/en/es): when a battery pays off, ADAC example table (880 Wp, 1,200 and 2,400 kWh households, with/without 2 kWh), sizing rules (≤ 1.5 kWh per kWp, HTW via ADAC; ~1 kWh per 1,000 kWh consumption, VZ Niedersachsen), costs, lifetime/safety, registration. Kit table generated from `data/products/` flags batteries above the sizing rule (3 of 4 catalogue kits; the ES kit has 9.1 kWh/kWp).
- Sources read this session: VZ Niedersachsen (Stand 01.07.2026), ADAC (17.09.2026), plus the VZ Bundesverband page. The HTW simulator PDF could not be read as text, so HTW numbers are only cited via the ADAC. Conflict stated on the page: VZB says storage needs grid-operator registration (F.1.2), ADAC says it doesn't since May 2024.
- Finding: the ADAC examples show much lower self-consumption without battery (33–51 %) than `estimate.ts` assumes (60 %). Not changed yet; the page says the calculator is simplified.
- `fill()` moved to `src/i18n/utils.ts` (shared by guides). Cross-links: German rules ↔ battery guide, "How it works" → battery guide.
- Verified: `pnpm check` 0 errors, `pnpm build`, `pnpm test` (17 pages, 152 links, 15 sitemap URLs). Screenshots: DE phone width (table fits after compacting), ES desktop dark mode.

### 2026-12-02: sitemap, German rules guide, site checks

- Added `@astrojs/sitemap` (with hreflang alternates; `/` and 404 excluded), `public/robots.txt`, canonical and `hreflang="x-default"` links in `Base.astro`.
- New guide `/[lang]/guides/germany-rules/` (de/en/es): limits, MaStR registration, battery (F.1.2), Schuko up to 960 Wp, meters, VDE V 0126-95, landlord/WEG, feed-in, mounting height and insurance, checklist. Facts only from Verbraucherzentrale (Stand 21.10.2026) and the MaStR help page, both read this session; limits/price/yield filled from `data/countries.yaml`. Left out (not in sources): what happens above the limits, electrician requirement, who pays for the meter swap, taxes. Text in `src/i18n/guides/germany-rules.ts`; linked from the "How it works" rules table.
- `formatMoney()` takes an optional number of fraction digits (price per kWh showed as "€0").
- New `scripts/check-site.mjs`: `pnpm test` (internal links, #anchors, titles/descriptions/canonicals, sitemap URLs exist), `pnpm test:live` (sitemap URLs 200, unknown 404), `pnpm test:external` (shop and source URLs; 403/429/TLS-certificate errors are warnings). Wired into `deploy.yml` (test before deploy, live check after) and a new weekly `links.yml`.
- Verified: `pnpm check` 0 errors, `pnpm build` OK, `pnpm test` OK (14 pages, 116 links, 12 sitemap URLs); a deliberately broken link and anchor were caught; external check: 16 URLs OK except PVGIS TLS chain warning. `test:live` currently fails because the sitemap isn't deployed yet. Phone-width screenshot of the DE guide checked.

### 2026-12-01 (8): "How it works" page

- New page `/[lang]/how-it-works/` (de/en/es): inline SVG diagram (`src/components/KitDiagram.astro`, light/dark), parts explained, self-consumption and orientation text using the constants from `src/lib/estimate.ts`, rules table generated from `data/countries.yaml`. Text in `src/i18n/guide.ts`.
- Linked from the menu and the quiz intro; menu no longer wraps mid-item on phones.
- Checked with headless Chrome screenshots (phone width DE/ES, desktop dark mode).

### 2026-12-01 (7): live

- Domain solarbalcon.com bought on Cloudflare Registrar; GitHub secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` added.
- First deploy via GitHub Actions succeeded; custom domain attached from `wrangler.jsonc` (the "Edit Cloudflare Workers" token was sufficient).
- Verified live over HTTPS: all pages 200, unknown URL 404, 12 products in the quiz.

### 2026-12-01 (6): deployment setup

- Fixed a split Spanish con the cache had hidden; `pnpm build` now runs `astro build --force` (no content cache).
- Chose Cloudflare Workers static assets (Cloudflare's current recommendation over Pages) + GitHub Actions deploy; rejected Helm/Docker on the homelab for the public site (cost, uptime, upkeep).
- Added `wrangler.jsonc`, `src/pages/404.astro`, `.github/workflows/deploy.yml`, `SITE_URL` env in `astro.config.mjs`, wrangler devDependency (approved `esbuild`, `workerd` build scripts).
- Verified locally: build OK, `wrangler deploy --dry-run` OK, `wrangler dev` serves pages (200) and unknown URLs (404 page).
- Domain candidates checked (likely free): solarbalcon.com (recommended), solarbalkon.eu, plugandsun.eu, solarkompass.eu.

### 2026-12-01 (5): real products

- Replaced placeholders with 12 researched kits (DE 3, ES 5, CH 4), sources in each YAML and `docs/RESEARCH.md`; gaps listed there.
- `mounting` may now be empty (no hardware included); such kits show for every mounting choice with a con.
- Found YAML flow lists split German/Spanish decimal commas ("2,24 kWh") into separate items; converted pros/cons to quoted block lists and added a schema check that every language has the same number of items (tested).
- Affiliate programs of brands found (Anker, Zendure, EcoFlow, Yuma); see `docs/AFFILIATE-PROGRAMS.md`.

### 2026-12-01 (4): country rules verified, countries moved to YAML

- Verified country rules with official sources and PVGIS (`docs/RESEARCH.md`). Big corrections: ES price €0.18 → €0.25, ES has no 800 W plug-in regime; DE 2,000 Wp module limit added (new filter in `recommend()`); yields raised for all countries.
- Countries moved from `src/data/countries.ts` to `data/countries.yaml` (content collection, schema in `src/lib/country.ts`); `src/data/` removed. Build fails if YAML and `countryCodes` differ (tested).
- `recommend()` and `estimate()` now take the country as an argument; the quiz embeds `{ products, countries }` as JSON.
- Real DE/AT kit research done (9 kits); ES/CH pending. Not yet in `data/products/`.

### 2026-12-01 (3): products moved to YAML

- Products moved from `src/data/products.ts` to `data/products/*.yaml` (one file per product, outside `src/`), loaded as an Astro content collection with a schema in `src/lib/product.ts`.
- Verified: an Amazon offer with `price` or a missing `es` translation fails the build with a clear message.
- Quiz now gets products embedded as JSON at build time; results identical to before for DE/AT/CH/ES.
- Research on real kits and country rules started (results pending).

### 2026-12-01 (2): multi-language, multi-country, Amazon compliance

- Products now have one `offer` per country: `amazon` (no price, per Amazon policy) or `specialist` (price + date checked). Payback shows "depends on current price" for Amazon.
- Added i18n: `/de/` (default), `/en/`, `/es/` via Astro i18n routing; `/` redirects by browser language. All texts in `src/i18n/ui.ts`; money, numbers, dates and country names via `Intl`.
- Added Spain (ES) as a country (values unverified, from training) and Spanish translations.
- Mandatory Amazon notice in footer and disclosure in all languages.
- `pnpm check` gives 0 errors; `pnpm build` produces 7 pages; quiz logic run for DE/AT/CH/ES returns expected results.

### 2026-12-01: idea, niche choice, skeleton

- Brainstormed passive-income web ideas, then compared monetization models (see `docs/BUSINESS.md`).
- Rejected a generic "AI reviews + Amazon links" site: Google penalises mass AI content, fake reviews are illegal, Amazon commissions are low.
- Chose the **balcony solar** niche with an honest AI-assisted buying quiz.
- Renamed the folder `new` → `balcony-solar`.
- Scaffolded Astro 7 + TypeScript + pnpm: quiz page, estimate logic, disclosure page, dark mode.
- Pinned TypeScript to 6.x (`astro check` refuses TS 7).
- `pnpm check` gives 0 errors; `pnpm build` produces 2 pages; dev server verified (HTTP 200).
- Added `CLAUDE.md`, `docs/`, and project skills in `.claude/skills/`.
- `git init`, pushed to https://github.com/eduardolivenza/balcony-solar (commit email set to the personal address, repo-local).
- Researched affiliate programs, focused on Amazon.de (official terms read): see `docs/AFFILIATE-PROGRAMS.md`. Decided specialist shops first, Amazon secondary.
