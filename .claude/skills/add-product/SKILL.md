---
name: add-product
description: Add, update or remove a balcony solar kit in src/data/products.ts. Use whenever product data, prices, specs or affiliate links change, or when replacing the placeholder products.
---

# Add or update a product

Catalogue: `src/data/products.ts` (the `Product` interface is defined there; read it first).

## Rules

1. **Only real data.** Every spec (modules Wp, inverter W, battery kWh, mounting, ships-to countries) must come from the manufacturer or shop page. Never guess or let AI fill gaps. If a value is unknown, ask the user or leave the product out.
2. **Record the source.** Put a comment above each product with its source URL(s) and the date checked, e.g. `// Source: https://… (checked 2026-12-05)`.
3. **Prices are approximate** and change often. Store the typical price and the check date; the UI shows it with `~`.
4. **Inverter limits:** a kit whose `inverterW` is above a country's `maxInverterW` is filtered out for that country automatically. Don't change limits to make a product appear.
5. **Affiliate link:** use the exact tracking link from the affiliate dashboard. If the user hasn't joined the program yet, leave `"#"` with `// TODO: affiliate link`.
6. **Pros and cons:** short, factual, based on specs (e.g. "No battery", "Uses full 800 W limit"). No claims of testing ("we loved…", "in our test…").
7. Remove any `example-*` placeholder once real products cover the same use case.

## After editing

1. `pnpm check` (0 errors) and `pnpm build`.
2. Try the quiz with answers that should match the new product and confirm it shows up.
3. Update `docs/PROGRESS.md` (status table: "Real product data").
