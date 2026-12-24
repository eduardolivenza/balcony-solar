# Decisions

Format: date · decision · why · alternatives considered. Add new entries at the bottom.

## 2026-12-01 · Niche: balcony solar
**Why:** expensive products (€400–3,000), growing demand in Europe, confused buyers (rules, wattage, batteries) where a quiz adds real value, fewer strong comparison sites than mattresses or hosting. Can also earn from installer leads later.
**Alternatives:** freelancer software (recurring commissions), espresso gear, 3D printers, mattresses (rejected: too competitive).

## 2026-12-01 · Honest "AI research tool", not "AI reviews"
**Why:** Google's scaled-content policy penalises mass AI review sites; the US FTC (2024) and EU consumer rules prohibit fake reviews, including AI reviews implying hands-on testing (unverified, from training; check the exact rules before launch). Our recommendations come from a transparent calculation plus specs.

## 2026-12-01 · Astro static site, no runtime AI
**Why:** best SEO (pre-rendered HTML), free hosting, nothing to run or pay for per visitor, which keeps it passive. The Claude API may be used at **build or authoring time** to draft summaries, always reviewed by a human.
**Alternatives:** Next.js (heavier, not needed yet).

## 2026-12-01 · Quiz runs client-side with deterministic maths
**Why:** results are instant and explainable, with no API cost. Logic is in `src/lib/estimate.ts`.
**Assumptions (unverified, from training):** orientation factors south 1.0 / east-west 0.8 / north 0.5; mounting factors railing and wall 0.75, ground and flat roof 0.95; self-consumption 60% without battery, 85% with; modules counted up to 1.25× inverter power.

## 2026-12-01 · TypeScript pinned to 6.x
**Why:** `astro check` (0.9.12) prints "does not currently support TypeScript 7.0" and exits. Revisit when Astro supports TS 7.

## 2026-12-01 · Specialist shops first, Amazon secondary
**Why:** Amazon.de pays 2.5–5% depending on the category Amazon picks (solar isn't listed), tracks for only 24 h, and its policies (verified 2026-12-01) forbid showing prices, ratings or images without API access and forbid price alerts without consent. Specialist shops pay 5–10% with 30-day cookies (secondary sources). See `docs/AFFILIATE-PROGRAMS.md`.
**Alternatives:** Amazon only (simpler, one account), rejected for low pay and display limits.

## 2026-12-01 · Markets: DE, AT, CH first
**Why:** large German-speaking balcony-solar market. Inverter limits in code (DE 800 W, AT 800 W, CH 600 W) are **unverified, from training**.

## 2026-12-01 · Language in the URL, country chosen in the quiz
**Why:** language and country are different things (e.g. an English speaker in Spain, a German speaker in Switzerland). URL prefixes (`/de/`, `/en/`, `/es/`) give each language its own indexable pages with `hreflang`. The quiz preselects a country per language. German is the default (`/` redirects by browser language, fallback `/de/`).
**Alternatives:** one URL per country (`/de-ch/`…), rejected as too many pages for now; domains per country, maybe later via Astro `i18n.domains`.

## 2026-12-01 · Spain added (ES, Spanish)
**Why:** user request. Spain has high solar yield, which makes the payback attractive. Values (800 W limit, €0.18/kWh, 1,400 kWh/kWp, registration note) are **unverified, from training**. Amazon.es disclosure wording is from training and needs checking against Amazon Afiliados terms.

## 2026-12-01 · Offers per country; Amazon offers carry no price
**Why:** availability, shop and price differ by country. Amazon policy forbids showing prices without its API, so the `Offer` type makes a price impossible for `shop: "amazon"`, and payback is shown as "depends on current price".

## 2026-12-01 · Products as YAML files in data/products/ (no database)
**Why:** keep data separate from code; one readable file per product is easy to edit and review, and git keeps the history. Astro content collections validate each file at build time (`src/lib/product.ts`), so an Amazon offer with a price or a missing translation fails the build. Still free and static, with no database to host.
**Alternatives:** TypeScript file (mixes data and code); headless CMS or database (Supabase / Cloudflare D1), to revisit if non-developers edit data or prices must update automatically.

## 2026-12-01 · Countries also as YAML (data/countries.yaml)
**Why:** same principle as products: data separate from code, sources kept as YAML comments next to each value. Only the list of country codes stays in code (`src/lib/country.ts`) so TypeScript can check product offers; `getCountries()` fails the build if the two differ.

## 2026-12-01 · Hosting: Cloudflare Workers static assets via GitHub Actions
**Why:** the site is static HTML, so a CDN is free, fast worldwide (good for SEO), and needs no upkeep. Cloudflare recommends Workers static assets for new projects (Pages still works). Deploying from GitHub Actions pins Node 24 and pnpm from `packageManager`; Cloudflare's own build image documents older default Node/pnpm versions (secondary sources, 2026-12-01).
**Alternatives:** Helm chart + Docker on the homelab, rejected for the public site (uptime depends on home internet and power, exposes the home network, maintenance). May still be added later as a staging copy or for a future backend.

## 2026-12-02 · Guide pages: shared English slug under /[lang]/guides/, text in TS modules
**Why:** the language switcher and `hreflang` links rely on the same path in every language (`guides/germany-rules`). Text lives in `src/i18n/guides/<slug>.ts`, typed so every language has the same sections, with `{placeholders}` filled from `data/countries.yaml` so limits and prices never drift from the quiz.
**Alternatives:** localized slugs (slightly better SEO, needs a path map for the switcher; revisit with more guides); Markdown content collection (no typed placeholders).

## 2026-12-02 · Link checks: internal blocks deploys, external only warns weekly
**Why:** internal links are fully under our control, so a broken one should stop the deploy. External shops go down or block bots, which must not block deploys; a weekly scheduled run reports them instead.

## 2026-12-02 · Self-consumption depends on kit size vs consumption (ADAC/HTW points)
**Why:** the fixed 60 % (no battery) / 85 % (battery) were unverified and ignored household consumption, so the quiz gave identical results for 1,200 and 4,000 kWh households. The ADAC examples (HTW Berlin simulator) show 33–51 % without and 73–88 % with a 2 kWh battery for an 880 Wp kit. `selfUseShare()` interpolates linearly between those points by production/consumption ratio and does not extrapolate beyond them (`src/lib/estimate.ts`, unit tests in `estimate.test.ts`).
**Effect:** savings without a battery drop by roughly 15–45 %, paybacks get longer, and kits with batteries rank relatively better for small households.
**Alternatives:** a curve fitted beyond the source data (rejected: invented numbers); asking about daytime presence in the quiz (maybe later, needs a source for its effect).

## 2026-12-02 · Affiliate links built from deep-link templates at build time
**Why:** product YAML keeps the plain, readable shop URL; one merchant entry per shop turns all its offers into tracked links once approved. Templates are pasted from the network dashboard (with `{url}`), so we don't hard-code network link formats we haven't verified. Until a network is joined the plain URL is used, so the change is safe to ship before approval.
**Alternatives:** editing each product URL by hand (error-prone, mixes tracking into data); a redirect worker (`/go/<id>`) for click counting, maybe later with analytics.

## 2026-12-02 · Legal pages generated from data/operator.yaml, hidden until ready
**Why:** the operator lives in Spain (LSSI art. 10 applies) and the site targets DE/AT (German networks and advertisers expect an Impressum per § 5 DDG), so one page covers both. Personal data stays in one data file, and the pages are not built until it is complete, so a placeholder can never be published.


## 2026-12-02 · Amazon kits get their own results block
**Why:** results rank kits with a known payback first, and Amazon offers have no price (Amazon policy), so with three or more priced matches Amazon kits never showed (in Spain: whenever the budget was above about €540). Now the top 3 stay ranked as before, and up to 2 further matching Amazon kits appear below under "Also available on Amazon", kits with the chosen mounting first, then by estimated savings, with a note that they aren't compared on payback (`recommend()` in `src/lib/estimate.ts`, unit tests). Chosen by the user.
**Alternatives:** reserving the 3rd top slot for Amazon (rejected: mixes a kit without payback into a payback ranking); leaving it (Amazon links would hardly ever be shown).

## 2026-12-02 · Weekly AI product recheck runs locally and only opens PRs
**Why:** Amazon and several shops block plain HTTP downloads (curl got a 404 on amazon.de), while the Claude desktop app's built-in browser read the listings fine. A weekly scheduled task in the desktop app on the user's PC follows the `recheck-products` skill: checks stock, specs, specialist prices and source links, edits the YAML only on evidence read in that run, and opens a PR that the user reviews and merges. Amazon prices are never recorded (Amazon needs consent for price tracking, `docs/AFFILIATE-PROGRAMS.md`). Chosen by the user.
**Trade-offs:** runs only while the PC is on and the desktop app is open; unattended runs may stop at permission or site-approval prompts.
**Alternatives:** GitHub Actions with Claude Code and an API key (runs without the PC, but API cost and shops would likely block GitHub's servers); report-only without edits (rejected: the user wanted ready-to-review changes).

## 2026-12-02 · Switzerland dropped; focus on DE, AT and ES
**Why:** the only earning channel so far is Amazon (amazon.de, amazon.es). Amazon doesn't serve Switzerland well: many amazon.de sellers don't ship there, Swiss buyers pay import VAT and fees, almost every amazon.de kit has an 800 W inverter (CH limit 600 W), and commission on Swiss sales is unconfirmed. The four Swiss kits came from shops with no affiliate program, so they earned nothing. Removed: `CH` from `countryCodes`, its block in `data/countries.yaml`, the four CH-only kits. The research stays in `docs/RESEARCH.md` for a later return.
**Alternatives:** keep CH with the non-earning shops (rejected: upkeep in the weekly recheck for no income); a Swiss shop with an affiliate program (Digitec/Galaxus or a specialist via Awin), possible later.
**To bring CH back:** restore the CH block from git history (this commit's parent) and re-add `CH` to `countryCodes`; the `CHF` currency is still allowed in the schema.

## 2026-12-02 · Austria is served through amazon.de, checked per listing
**Why:** Amazon has no Austrian store; Austrians buy on amazon.de, and our amazon.de tag (`solarbalcon01-21`) is the same account. Stock differs by delivery country (Solakon's amazon.de listings deliver to DE but not AT), so an amazon.de kit gets an `AT` offer only after its listing showed it in stock with the delivery address set to Austria. The weekly recheck repeats that per country.
**Unverified:** whether Amazon pays commission on Austrian orders; the agreement doesn't mention visitor countries (see `docs/AFFILIATE-PROGRAMS.md`).

## 2026-12-02 · Specialist prices: the shop's price for that country, without shipping
**Why:** shops can price per country (solakon.de: €349.99 for Germany at 0 % VAT, €419.99 for Austria). The offer uses the price the shop shows for the offer's country (Shopify: `/products/<handle>.js?country=AT`) and links to that exact variant (`?variant=<id>`). Shipping isn't added to `price`, the same as for the existing specialist offers; when shipping costs extra (Solakon to AT: €99.99), it's listed as a con.
**Alternatives:** price including shipping (rejected: payback would mix two definitions across shops).

## 2026-12-02 · New kits come from shops with a live affiliate program first
**Why:** so far only Amazon pays. Specialist programs pay more (5–10 %) with longer cookies, and most of the live ones run on **Awin** (EcoFlow ES, Sunshare; Zendure, Indevolt reportedly). Kits from shops without a program are added only to fill a real gap (e.g. Solakon onBasic for an Austrian railing kit). Program status is checked on the shop or network page before relying on it (status table in `docs/AFFILIATE-PROGRAMS.md`); Solakon's Awin profile and balkonkraftwerk-shop.at's program turned out to be gone.
**Consequence:** joining Awin is the top revenue task. Until a network is joined, offers with `merchant:` link plainly.

### 2026-12-10 · Structured data without ratings; Austria guide shows the connection conflict

- **Decision:** JSON-LD only describes what is on the page (WebSite, free WebApplication, Article, BreadcrumbList). No `Review`, `AggregateRating` or `Product` markup. The Austria guide presents the E-Control and WKO positions on socket vs fixed connection side by side and recommends an electrician, instead of picking one.
- **Why:** we haven't tested anything and Amazon forbids showing ratings (hard rules 2 and 6); fake review markup also risks a Google manual action. On the connection question, the official sources disagree.
- **Alternatives:** FAQPage markup (Google shows FAQ rich results almost only for government/health sites since 2023, so it isn't worth it, unverified, from training); stating "plug-in is allowed" (contradicts WKO).

### 2026-12-10 · Yield factors from PVGIS instead of guesses

- **Decision:** replace `ORIENTATION_FACTOR` × `MOUNTING_FACTOR` (unverified) with `YIELD_FACTOR[vertical|tilted][direction]`, averaged from PVGIS for 11 DE/AT/ES cities (`src/lib/pvgis.ts`). Railing and wall count as vertical (90°), ground and flat roof as tilted (35°).
- **Why:** the old factors overstated east/west and especially north balconies (vertical north 38 % vs PVGIS 15 %), so the quiz and the new orientation guide would have contradicted each other.
- **Effect:** lower estimates for east/west and north railings; slightly lower for vertical south; slightly higher for tilted south.
- **Alternatives:** per-country factors (spread between cities is small, ±0.05); modelling railing tilt brackets (no data on which kits allow it).

### 2026-12-10 · Guide titles carry the year of their last check

- **Decision:** guide titles use `{year}`, filled from the guide's `updated` date in `src/lib/guides.ts`, not from the build date. The build prints a warning once that year is behind.
- **Why:** "2027" in a title should mean someone rechecked the sources in 2027, not just that the site was rebuilt. Kit comparison pages use the build year, because their data comes from the weekly product recheck.

### 2026-12-10 · Page views only, no click tracking yet

- **Decision (user):** count page views with Cloudflare Web Analytics (beacon snippet, token in `src/lib/analytics.ts`); no click tracking for now. "No backend" stays.
- **Why:** cookieless, no consent banner needed per Cloudflare's description; clicks would need a Worker endpoint (reverses "no backend") or extra Amazon tracking IDs.
- **Alternatives considered:** Worker + Analytics Engine `/api/click`; one Amazon tracking ID per page type (zero code, Amazon reports only). Redirect links (`/go/...`) ruled out: Amazon forbids cloaking.

### 2026-12-10 · Shared answers live in the URL fragment

- **Decision:** shared quiz links and the widget's button use `#c=…&o=…`, never `?c=…`.
- **Why:** browsers don't send the fragment to the server, so the privacy statement "your answers are not sent anywhere" stays true, and the canonical URL stays clean.

### 2026-12-10 · Embeddable widget without affiliate links

- **Decision:** `/[lang]/embed/` shows yield and savings for a typical 800 Wp kit, no products, no prices, no affiliate links, no analytics; its button opens our quiz with the answers prefilled. The embed code includes a plain text link under the iframe.
- **Why:** bloggers can embed it without having to disclose affiliate links; the text link is what earns a backlink (links inside an iframe don't count for the host page).

### 2026-12-10 · Link colour `--link` for contrast

- **Decision:** text links use `--link` (#b1480a light, #f0883e dark) instead of `--accent-strong` (#e8610c), which is only 3.2:1 on the cream background. `--accent-strong` stays for icons, gradients and borders.
- **Why:** Lighthouse/WCAG AA needs 4.5:1 for normal text; the new colour is ≥ 4.9:1 on bg, band and card.

### 2026-12-10 · House banner now, ad network later

- **Decision (user):** guides get our own banner (quiz + the country's kit comparison), built into the page. No ad network (AdSense etc.) for now. Promotion on other sites is done by the operator from their own accounts, with texts from `docs/PROMOTION.md` that disclose ownership and affiliate links; no bought links.
- **Why:** ads in the EU need a consent banner (the site sets no cookies today), a privacy-policy rewrite and third-party scripts that would cost page speed; at current traffic they'd earn cents (`docs/BUSINESS.md`: about €50–200/month even at 10k visits) and could send readers to competing shops. The house banner moves readers toward the pages that earn affiliate commission.
- **Revisit:** at roughly 10k visits a month: an off-by-default ads switch like `src/lib/analytics.ts`, with a consent banner. After joining Awin, shop banners (affiliate creatives, images from Awin's servers: privacy page needs a line).

### 2026-12-10 · Rebase merges, update only on conflict

- **Decision (user):** GitHub allows only "Rebase and merge" (merge commits and squash off; "Update branch" button on). Branch protection no longer requires the branch to be up to date before merging (`strict: false`); the `build` check stays required, admins included.
- **Why:** linear history with the original commits, without forced branch updates when `main` moved but nothing conflicts. Conflicting PRs can't be merged anyway, so they get rebased then.
- **Trade-off:** the PR's CI ran against an older `main`, so a combination could break without a conflict. The deploy workflow on `main` runs check, build and test again before deploying, so a broken combination fails to deploy instead of going live.

### 2026-12-10 · Kit pages, share images, battery calculator

- **Kit pages** live at `/[lang]/kit/<product id>/` (singular), because `/[lang]/kits/<country>/` already uses that level and two dynamic routes there would clash. No `Product` structured data: Google's product snippets expect ratings or prices, and Amazon offers may show neither.
- **Share images** are rendered at build time with satori + resvg and a font file in the repo (DejaVu Sans, Bitstream Vera licence in `src/assets/fonts`), not with system fonts, so local and CI builds produce the same images. Cost: the build takes about 30 s instead of 3 s (about 120 images).
- **Battery calculator** reuses the quiz model (PVGIS factors, 800 W inverter cap, ADAC/HTW self-use points); battery size is not modelled. The default extra price (600 €) is the ADAC example's difference (950 € vs 350 €); readers change it to the kits they compare. Above 10 years' payback it quotes the ADAC's 10–15-year battery lifetime.

### 2026-12-10 · City yield pages from a committed fetch script; grants guide lists only official pages

- **City pages** live at `/[lang]/yield/<slug>/` with local ASCII slugs (`muenchen`, `wien`, `sevilla`), English path segment like `guides`/`kits`. Data comes from `scripts/fetch-city-yields.mjs` → `src/lib/city-yields.ts` (generated, committed), so the numbers are reproducible and nobody types them by hand. Each page compares the city with the country figure the quiz uses, so readers know whether the quiz is cautious or optimistic for them.
- **Grants guide** (`guides/germany-grants`): a programme is named only if its status was read on an official page; snippet-only facts are left out (list in RESEARCH). Most programmes have ended, and the guide says so instead of implying money is widely available. Needs a monthly recheck.

### 2026-12-23 · Renovate for dependency updates, weekly, never automerge

**Why:** security fixes arrive without someone remembering, and the `build` check gates every PR. Same setup as homelab and fest-page: Mend-hosted app, `renovate.json`, Saturdays before 10:00 Europe/Madrid, max 5 open PRs, npm releases wait 3 days (security fixes 1 day), majors only after ticking them in the Dependency Dashboard issue. No automerge, because merging to `main` deploys to production. TypeScript stays below 7 until `astro check` supports it.

### 2026-12-23 · Merge settings as in fest-page, `main` stays protected

Merge commits, squash and rebase are all allowed and the "Update branch" button is off (owner's request). `main` stays protected: a pull request and a passing `build` check, admins included. Replaces the rebase-only rule of 2026-12-10.

### 2026-12-24 · Kit and city pages indexed only in languages of their market

- **Decision (user):** German pages are indexed for kits and cities in DE/AT, Spanish ones for ES, English ones for all (`src/lib/market.ts`). The others stay reachable but are `noindex`, without `hreflang`, and not in the sitemap.
- **Why:** the site is new and three quarters of its pages are templates; pages such as A Coruña in German have hardly any audience and could look like mass-produced content to Google.
- **Alternatives:** deleting them (breaks the language switcher and existing links).
