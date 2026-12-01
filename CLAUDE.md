# Balcony Solar Guide: project context

A static affiliate website for passive income. Visitors answer a buying quiz
about their balcony solar setup and get kit recommendations with an estimated
yield, savings and payback time. "Check price" buttons link to shops with
affiliate tags.

**Read these first in a new session:**
- `docs/PROGRESS.md`: what has been done, what's next. Update it at the end of every session (use the `session-log` skill).
- `docs/DECISIONS.md`: why things are the way they are. Don't reverse a decision without discussing it.
- `docs/BUSINESS.md`: niche choice, monetization model, legal constraints.

## Stack

- Astro 7 (static output), TypeScript, pnpm. No backend, no runtime AI calls.
- TypeScript is pinned to **6.x** because `astro check` does not support TS 7.
- Commands: `pnpm dev` (http://localhost:4321), `pnpm build`, `pnpm check`. See the `dev-server` skill.

## Layout

| Path | Purpose |
|---|---|
| `src/data/countries.ts` | Per-country rules: inverter limit, electricity price, yield per kWp |
| `src/data/products.ts` | Product catalogue (currently **placeholders**) |
| `src/lib/estimate.ts` | Yield, savings and payback maths, plus the filter and ranking for the quiz |
| `src/layouts/Base.astro` | Shared layout, header and footer (with affiliate notice), CSS tokens incl. dark mode |
| `src/pages/index.astro` | Quiz page; client-side script calls `recommend()` |
| `src/pages/disclosure.astro` | Affiliate and AI disclosure (legally required, keep it accurate) |

## Hard rules (honesty and legal)

1. **Never invent product specs, prices or test results.** Use only data from the manufacturer or shop, and note the source. See the `add-product` skill.
2. **Never write content that claims hands-on testing.** We haven't tested anything, so fake or AI "reviews" break FTC and EU consumer rules. Say "based on specifications" or "AI-assisted summary".
3. **Every affiliate link** uses `rel="sponsored nofollow noopener"`, and the disclosure stays visible.
4. **Country rules and yield assumptions are unverified** (marked in code). Verify them against an official source before changing or publishing, and record the source in `docs/DECISIONS.md`.
5. Estimates are labelled as approximate, not financial advice.

## Skills in this repo

- `dev-server`: start, stop and check the local server; build and type-check.
- `add-product`: add or update a kit in the catalogue safely.
- `write-guide-page`: create an SEO guide or comparison page following the honesty rules.
- `session-log`: record what was done in `docs/PROGRESS.md` at the end of a session.
