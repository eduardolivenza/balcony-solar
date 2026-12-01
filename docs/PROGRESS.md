# Progress log

Newest first. Each session adds an entry (see the `session-log` skill).

## Status at a glance

| Area | State |
|---|---|
| Site skeleton (quiz, estimate, disclosure) | ✅ Done |
| Real product data | ❌ Placeholders only |
| Country rules verified | ❌ Unverified, from training |
| Affiliate programs | ❌ Not applied yet |
| SEO guide pages | ❌ None yet |
| Hosting and domain | ❌ Not set up (`site` in `astro.config.mjs` is `https://example.com`) |
| Analytics and click tracking | ❌ Not set up |
| Git repository | ✅ https://github.com/eduardolivenza/balcony-solar (public, `main`) |

## Next steps (ordered)

1. Research and apply to affiliate programs: Amazon plus solar shops and brand programs (which usually pay more than Amazon's ~1–4%, unverified).
2. Replace the 3 placeholder products with 10–20 real kits (`add-product` skill).
3. Verify the country rules in `src/data/countries.ts` (inverter limits DE/AT/CH, prices, yields) and record the sources.
4. Write the first guide pages, e.g. "balcony solar rules in Germany", "best balcony solar with battery" (`write-guide-page` skill).
5. Deploy to free static hosting (Cloudflare Pages or Vercel), buy a domain, set `site` in `astro.config.mjs`.
6. Add privacy-friendly analytics and affiliate click tracking.
7. Later: email list for price-drop alerts; installer lead generation (€50–150/lead, unverified).

## Sessions

### 2026-12-01: idea, niche choice, skeleton

- Brainstormed passive-income web ideas, then compared monetization models (see `docs/BUSINESS.md`).
- Rejected a generic "AI reviews + Amazon links" site: Google penalises mass AI content, fake reviews are illegal, Amazon commissions are low.
- Chose the **balcony solar** niche with an honest AI-assisted buying quiz.
- Renamed the folder `new` → `balcony-solar`.
- Scaffolded Astro 7 + TypeScript + pnpm: quiz page, estimate logic, disclosure page, dark mode.
- Pinned TypeScript to 6.x (`astro check` refuses TS 7).
- `pnpm check` gives 0 errors; `pnpm build` produces 2 pages; dev server verified (HTTP 200).
- Added `CLAUDE.md`, `docs/`, and project skills in `.claude/skills/`.
