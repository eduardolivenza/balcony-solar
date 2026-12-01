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

- `src/data/countries.ts`: country rules (inverter limit, electricity price, yield). **Unverified, so check before publishing.**
- `src/data/products.ts`: product catalogue. **Placeholder data, so replace with real kits and affiliate links.**
- `src/lib/estimate.ts`: yield, savings and payback calculation, plus the filter and ranking logic.
- `src/pages/index.astro`: quiz page.
- `src/pages/disclosure.astro`: affiliate and AI disclosure.

## Next steps

1. Apply to affiliate programs (Amazon plus solar shops and brand programs) and add real products.
2. Verify the country rules and yield assumptions against official sources.
3. Add comparison and guide pages for SEO (e.g. "best balcony solar with battery").
4. Optional: use the Claude API at build time to draft product summaries, then review them by hand.
