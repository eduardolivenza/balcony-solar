# Balcony Solar Guide

Static Astro site: a buying quiz that recommends balcony solar kits, with
estimated yield and payback, linked to affiliate shops.

## Run

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
```

## Structure

- `data/countries.yaml`: country rules (inverter limit, electricity price, yield), verified 2026-12-01 with sources in `docs/RESEARCH.md`.
- `data/products/*.yaml`: product catalogue, one file per product (data kept separate from code). **Placeholder data, so replace with real kits and affiliate links.** Validated by `src/lib/product.ts` at build time.
- `src/lib/estimate.ts`: yield, savings and payback calculation, plus the filter and ranking logic.
- `src/i18n/`: languages (de, en, es) and all UI text.
- `src/pages/[lang]/index.astro`: quiz page per language (`/` redirects by browser language).
- `src/pages/[lang]/disclosure.astro`: affiliate and AI disclosure.

## Next steps

1. Apply to affiliate programs (Amazon plus solar shops and brand programs) and add real products.
2. Verify the country rules and yield assumptions against official sources.
3. Add comparison and guide pages for SEO (e.g. "best balcony solar with battery").
4. Optional: use the Claude API at build time to draft product summaries, then review them by hand.
