// Lists every product offer with its sources, as the checklist for the weekly recheck
// (the `recheck-products` skill). Reads data/products/*.yaml directly, including the
// "# Source:" comments, so it works without a build.
//
//   node scripts/list-offers.mjs          Markdown checklist
//   node scripts/list-offers.mjs --json   JSON (one entry per product)
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

const dir = new URL("../data/products/", import.meta.url);
const today = new Date();

const products = readdirSync(dir)
  .filter((f) => f.endsWith(".yaml"))
  .sort()
  .map((file) => {
    const text = readFileSync(join(dir.pathname, file), "utf8");
    const data = parse(text);
    // Source URLs from comments: "# Source: https://… (checked …)" and similar lines.
    const sources = [
      ...new Set(
        text
          .split("\n")
          .filter((l) => l.trimStart().startsWith("#"))
          .flatMap((l) => l.match(/https?:\/\/[^\s)"']+/g) ?? []),
      ),
    ];
    const offers = Object.entries(data.offers ?? {}).map(([country, o]) => {
      const checked = o.priceCheckedAt instanceof Date ? o.priceCheckedAt.toISOString().slice(0, 10) : o.priceCheckedAt;
      const ageDays = checked ? Math.floor((today - new Date(checked)) / 86_400_000) : null;
      return { country, shop: o.shop, shopName: o.shopName, url: o.url, merchant: o.merchant, price: o.price, priceCheckedAt: checked, ageDays };
    });
    return {
      id: file.replace(/\.yaml$/, ""),
      file: `data/products/${file}`,
      name: data.name,
      modulesWp: data.modulesWp,
      inverterW: data.inverterW,
      batteryKwh: data.batteryKwh,
      mounting: data.mounting,
      sources,
      offers,
    };
  });

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(products, null, 2));
} else {
  const offerCount = products.reduce((n, p) => n + p.offers.length, 0);
  console.log(`# Offers to recheck (${products.length} products, ${offerCount} offers, ${today.toISOString().slice(0, 10)})\n`);
  for (const p of products) {
    const battery = p.batteryKwh ? `, ${p.batteryKwh} kWh` : "";
    console.log(`## ${p.id}\n`);
    console.log(`- ${p.name}: ${p.modulesWp} Wp, ${p.inverterW} W${battery}, mounting [${p.mounting.join(", ")}]`);
    for (const o of p.offers) {
      const price = o.shop === "specialist" ? ` ${o.price} (checked ${o.priceCheckedAt}, ${o.ageDays} days ago)` : " (no price: Amazon)";
      console.log(`- [ ] ${o.country} ${o.shop}${o.shopName ? ` ${o.shopName}` : ""}:${price} ${o.url}`);
    }
    for (const s of p.sources.filter((s) => !p.offers.some((o) => o.url === s))) console.log(`- [ ] source ${s}`);
    console.log("");
  }
}
