---
name: add-product
description: Add, update or remove a balcony solar kit (YAML files in data/products/). Use whenever product data, prices, specs, per-country offers or affiliate links change, or when replacing the placeholder products.
---

# Add or update a product

Catalogue: one YAML file per product in `data/products/`. The file name (kebab-case, e.g. `anker-solix-solarbank-2-pro.yaml`) is the product id. The schema in `src/lib/product.ts` defines the allowed fields; read it first. Read `docs/AFFILIATE-PROGRAMS.md` before adding links.

Template:

```yaml
# Source: https://manufacturer.example/product (checked 2026-12-05)
name: Exact Product Name
shortName: "Short Name" # only if name is over 40 characters; unique, max 40, used in search titles
modulesWp: 1000
inverterW: 800
batteryKwh: 0
mounting: [railing, wall]          # railing | wall | ground | flat-roof
offers:
  DE:
    shop: specialist
    shopName: Shop Name
    url: "https://…"               # plain product URL; add merchant: <id> if it has a program
    price: 499
    priceCheckedAt: 2026-12-05
  ES: { shop: amazon, url: "https://www.amazon.es/dp/ASIN", merchant: amazon-es }   # no price for Amazon!
pros:                              # always quoted block lists (see rule 10)
  en:
    - "Short fact"
    - "Short fact"
  de:
    - "Kurzer Fakt mit 2,5 kWh"
    - "Kurzer Fakt"
  es:
    - "Dato breve"
    - "Dato breve"
cons:
  en:
    - "Short fact"
  de:
    - "Kurzer Fakt"
  es:
    - "Dato breve"
```

## Rules

1. **Only real data.** Every spec (modules Wp, inverter W, battery kWh, mounting) must come from the manufacturer or shop page. Never guess or let AI fill gaps. If a value is unknown, ask the user or leave the product out.
2. **Record the source.** Put a YAML comment at the top of the file with the source URL(s) and the date checked, e.g. `# Source: https://… (checked 2026-12-05)`.
3. **One offer per country** in `offers` (`DE`, `AT`, `ES`). No entry means not shown in that country. Check the shop actually delivers there.
4. **Amazon offers** (`shop: "amazon"`) have **no price**: Amazon policy forbids showing prices, ratings or images without its API. The schema rejects a price. Use the right store per country (amazon.de for DE/AT, amazon.es for ES) and the matching partner tag.
5. **Specialist offers** (`shop: "specialist"`) need `shopName`, `price` in the country's currency (see `data/countries.yaml`), and `priceCheckedAt` (ISO date). The UI shows the date next to the price.
6. **Inverter limits:** a kit whose `inverterW` is above a country's `maxInverterW` is filtered out for that country automatically. Don't change limits to make a product appear.
7. **Affiliate link:** keep the plain product URL in `url` (canonical, e.g. `https://www.amazon.es/dp/<ASIN>`) and set `merchant: <id>` if the shop is in `data/affiliate-merchants.yaml`. The build turns it into the tracked link once the network is joined and the merchant has a `deeplink` or `params` (Amazon tag). Never paste tracking links into product files.
8. **Pros and cons in every language** (`en`, `de`, `es`, …; the schema requires all). Short, factual, based on specs (e.g. "No battery"). No claims of testing.
9. **Mounting:** list only types supported by included hardware or a listed official accessory. If none is included, use `mounting: []` and add a con like "No mounting hardware included".
10. **Quote every pros/cons item** and use block lists (`- "…"`). In `[a, b]` lists, a decimal comma ("2,24 kWh") silently splits one item into two. The schema fails if languages have different item counts.
11. Kits with missing or conflicting data go into the "Not included" table in `docs/RESEARCH.md`, not into `data/products/`.

## After editing

1. `pnpm check` (0 errors) and `pnpm build`.
2. Try the quiz in each country the product has an offer for, and confirm it shows up.
3. Update `docs/PROGRESS.md` (status table: "Real product data").
