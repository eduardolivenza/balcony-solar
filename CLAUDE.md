# Balcony Solar Guide: project context

A static affiliate website for passive income. Visitors answer a buying quiz
about their balcony solar setup and get kit recommendations with an estimated
yield, savings and payback time. "Check price" buttons link to shops with
affiliate tags.

**Read these first in a new session:**
- `docs/PROGRESS.md`: what has been done, what's next. Update it at the end of every session (use the `session-log` skill).
- `docs/DECISIONS.md`: why things are the way they are. Don't reverse a decision without discussing it.
- `docs/BUSINESS.md`: niche choice, monetization model, legal constraints.
- `docs/AFFILIATE-PROGRAMS.md`: Amazon rules (mandatory disclosure, no hard-coded prices, ratings or price alerts) and specialist shop programs. Read before adding any affiliate link.

## Stack

- Astro 7 (static output), TypeScript, pnpm. No backend, no runtime AI calls.
- TypeScript is pinned to **6.x** because `astro check` does not support TS 7.
- Commands: `pnpm dev` (http://localhost:4321), `pnpm build`, `pnpm check`, `pnpm test` (internal links/sitemap on `dist/`, run after build), `pnpm test:e2e` (Playwright in the installed Chrome at phone size: quiz, calculators, page width; run after build), `pnpm test:live`, `pnpm test:external`, `pnpm recheck:list` (checklist of all offers and sources). See the `dev-server` skill.
- **Hosting:** Cloudflare Workers with static assets (`wrangler.jsonc`, serves `dist/`, unknown URLs get `404.html`). Deployed by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`; PRs only check and build. Needs repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and variable `SITE_URL`.
- pnpm only runs install scripts for packages in `allowBuilds` (`pnpm-workspace.yaml`): currently `esbuild`, `workerd`.

## Git workflow (always)

- **Never commit or push to `main` directly.** `main` is protected on GitHub: changes only land through a pull request.
- For every change: create a branch (`feat/…`, `fix/…`, `docs/…`), commit there, push, open a PR to `main`.
- The PR runs `.github/workflows/deploy.yml` (`pnpm check`, `pnpm build`, `pnpm test`, `pnpm test:e2e`). The `build` check must pass before merging. Run the same four commands locally before pushing.
- GitHub allows merge commits, squash and rebase (same settings as fest-page). The branch doesn't have to be up to date first; only when GitHub reports a conflict, rebase it locally (`git fetch && git rebase origin/main`, fix, `git push --force-with-lease`) and let CI pass again.
- Merging to `main` deploys to production (then `pnpm test:live` runs against the live site). Merge only when the user asks.
- Dependency updates: Renovate (`renovate.json`) opens PRs on Saturdays; majors need a tick in the Dependency Dashboard issue. Never automerged.

## Layout

| Path | Purpose |
|---|---|
| `src/i18n/locales.ts` | Supported languages (`de`, `en`, `es`), default language, number-format tag and default quiz country per language |
| `src/i18n/ui.ts` | All UI text. `en` is the reference; other languages must define every key (enforced by the type) |
| `src/i18n/utils.ts` | `useTranslations()`, money, number and date formatting, translated country names (`Intl`) |
| `data/countries.yaml` | **Data, not code.** Per-country rules (DE, AT, ES): currency, inverter/module limits, electricity price, yield per kWp, translated notes. Sources as YAML comments + `docs/RESEARCH.md` |
| `src/lib/country.ts` | Country codes list (order = quiz order) and schema for `countries.yaml` |
| `src/lib/data.ts` | `getCountries()` / `getProducts()` for page frontmatter; fails the build if YAML and `countryCodes` differ |
| `data/products/*.yaml` | **Data, not code.** One YAML file per product (file name = product id). Currently **placeholders**. One `offer` per country: `amazon` (no price!) or `specialist` (price + check date) |
| `src/lib/product.ts` | Schema for the product YAML files; the build fails with a clear message if a file is invalid |
| `src/content.config.ts` | Registers `data/products/` and `data/countries.yaml` as Astro content collections |
| `src/lib/estimate.ts` | Yield, savings and payback maths, plus the filter and ranking for the quiz. Payback is `null` for Amazon offers |
| `src/layouts/Base.astro` | Shared layout: header with language switcher, `hreflang` links, footer with affiliate + Amazon notice, dark mode |
| `src/pages/index.astro` | `/` redirects to the browser language (fallback `/de/`) |
| `src/pages/[lang]/index.astro` | Quiz page per language. Loads products and countries at build time and embeds them as JSON; the client-side script calls `recommend(products, country, answers)` |
| `src/pages/[lang]/guides/*.astro` | SEO guide pages; text in `src/i18n/guides/<slug>.ts` (`{placeholders}` filled from `data/countries.yaml`). Register every guide (and its last-updated date) in `src/lib/guides.ts` so it shows in the guide lists. Titles use `{year}` = year of that date; the build warns when a guide's year is behind, so recheck its sources and bump the date in January |
| `src/components/SimpleGuide.astro`, `src/i18n/guides/simple.ts` | Layout and text type for text-only guides (sections, checklist, sources); e.g. `germany-tenants`, `spain-community` |
| `src/pages/[lang]/kits/[country].astro` | Kit comparison per country (`/de/kits/austria/` etc.), generated from the product YAML with `estimate()`; text in `src/i18n/kits.ts`. Amazon rows show no price. Header link "Kits" opens the language's default country; country tabs at the top |
| `src/pages/[lang]/kit/[id].astro`, `src/lib/kit.ts` | One page per product (`/de/kit/<product id>/`): specs, offers, estimates per country and direction, monthly chart, pros/cons; text in `src/i18n/kit.ts`. Linked from the kits tables and quiz cards. A new product YAML file gets its page automatically |
| `src/pages/[lang]/yield/`, `src/lib/city.ts`, `src/lib/city-yields.ts` | City yield pages (`/de/yield/muenchen/`) and the city list (`/de/yield/`); text in `src/i18n/city.ts`. `city-yields.ts` is **generated** by `node scripts/fetch-city-yields.mjs` (PVGIS, 35 cities; add a city there and re-run) |
| `src/lib/og.ts`, `src/pages/og/[lang]/[...slug].png.ts` | Share images (1200×630 PNG) for home, guides, kit comparisons and kit pages, made at build time with satori + resvg and the bundled DejaVu Sans (`src/assets/fonts`). `Base` sets `og:image` (home card as fallback); `pnpm test` fails if a page's image is missing |
| `src/components/BatteryCalculator.astro` | Battery calculator in the battery guide (`#calculator`): same kit with and without a battery, quiz model + `SELF_USE_POINTS`; default extra price 600 € from the ADAC example |
| `src/lib/pvgis.ts` | PVGIS yield per city, tilt and direction (source of `YIELD_FACTOR` and the orientation guide) |
| `src/lib/monthly.ts`, `src/lib/month-chart.ts` | PVGIS monthly split per country/tilt/direction and city monthly kWh; HTML bar chart (styles `.mchart` in `Base`) used by the quiz's first result and the `monthly-yield` guide |
| `src/components/PromoBanner.astro` | House banner under each guide's disclaimer: quiz (country preselected via `#c=XX`) and that country's kits. No ad network (DECISIONS 2026-12-10); promotion texts for other sites in `docs/PROMOTION.md` |
| `src/lib/analytics.ts` | Cloudflare Web Analytics token. Empty = no beacon and the privacy page says "no analytics"; set = beacon in `Base` and the privacy page's analytics section |
| `src/lib/market.ts`, `src/lib/snippet.ts` | Which languages index a kit or city page (pass `countries` to `Base`); length limits for search titles and descriptions (checked by `pnpm test`) |
| `src/components/GuideKits.astro` | Three kits at the end of each guide, picked by `recommend()` |
| `src/lib/share.ts` | Quiz answers in the URL fragment (`#c=DE&o=south…`) for shared result links and the widget. Fragment only, never query: keeps "answers are not sent" true |
| `src/pages/[lang]/embed.astro`, `calculator-widget.astro` | Embeddable calculator (iframe, noindex, not in sitemap, no analytics or affiliate links) and the page with the embed code; text in `src/i18n/embed.ts` |
| `src/lib/seo.ts` | JSON-LD structured data passed to `Base` as `jsonLd` (WebSite/WebApplication, Article + BreadcrumbList). Never add ratings or reviews |
| `src/lib/affiliate.ts`, `data/affiliate-networks.yaml`, `data/affiliate-merchants.yaml` | Affiliate setup: offers with `merchant:` get tracked links at build time (`getProducts()`); plain URL until the network is joined and the deep-link template is set |
| `src/lib/operator.ts`, `data/operator.yaml` | Site operator for the legal notice and privacy pages; pages and footer links are built only when `ready: true` |
| `src/pages/[lang]/legal-notice.astro`, `privacy.astro` | Impressum / Aviso legal and privacy policy (text in `src/i18n/legal.ts`; keep the privacy text in sync with what the site actually does) |
| `scripts/check-site.mjs` | Internal link, live smoke and external link checks (used by CI) |
| `src/pages/[lang]/disclosure.astro` | Affiliate, AI and Amazon disclosure (legally required, keep it accurate) |

## Languages and countries

- **Language** comes from the URL (`/de/`, `/en/`, `/es/`). **Country** is chosen in the quiz and preselected per language. They're independent (e.g. English speaker in Spain).
- Add a language: `src/i18n/locales.ts` + `astro.config.mjs` (`i18n.locales`) + a dictionary in `ui.ts` + language name in `Base.astro` + `pros`/`cons`/`notes` in data files (the type checker lists every missing spot).
- Add a country: code in `countryCodes` (`src/lib/country.ts`) + entry in `data/countries.yaml`, then `offers` for it in products. Country names are translated automatically.
- Never hard-code user-facing text in pages or scripts; add a key to `ui.ts`.

## Hard rules (honesty and legal)

1. **Never invent product specs, prices or test results.** Use only data from the manufacturer or shop, and note the source. See the `add-product` skill.
2. **Never write content that claims hands-on testing.** We haven't tested anything, so fake or AI "reviews" break FTC and EU consumer rules. Say "based on specifications" or "AI-assisted summary".
3. **Every affiliate link** uses `rel="sponsored nofollow noopener"`, and the disclosure stays visible.
4. **Country rules** were verified on 2026-12-01 (`docs/RESEARCH.md`; open questions listed there). Any change needs an official source, noted as a YAML comment and in `docs/RESEARCH.md`. The yield factors by mounting and direction (`YIELD_FACTOR` in `src/lib/estimate.ts`) come from PVGIS city data (`src/lib/pvgis.ts`, 2026-12-10); the self-consumption share comes from an ADAC/HTW example (`SELF_USE_POINTS`). Both in `docs/RESEARCH.md`.
5. Estimates are labelled as approximate, not financial advice.
6. **Amazon offers never show a price, rating or Amazon image** (Amazon policy, see `docs/AFFILIATE-PROGRAMS.md`). The `Offer` type enforces "no price" for `shop: "amazon"`.

## Skills in this repo

- `dev-server`: start, stop and check the local server; build and type-check.
- `add-product`: add or update a kit in the catalogue safely.
- `write-guide-page`: create an SEO guide or comparison page following the honesty rules.
- `session-log`: record what was done in `docs/PROGRESS.md` at the end of a session.
- `recheck-products`: weekly recheck of every offer (stock, specs, specialist prices, sources) in the built-in browser; opens a PR, never merges. Runs as a weekly scheduled task in the Claude desktop app on this PC; checklist from `pnpm recheck:list` (`scripts/list-offers.mjs`).
