// Checks the real data files, so a bad YAML file or a missing guide entry fails with a clear message.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { merchantSchema, networkSchema } from "./affiliate.ts";
import { CITY_YIELDS } from "./city-yields.ts";
import { countryCodes, countrySchema, type Country, type CountryCode } from "./country.ts";
import { recommend } from "./estimate.ts";
import { productSchema, type Product } from "./product.ts";

const root = new URL("../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const yaml = (path: string) => parse(read(path)) as Record<string, unknown>;

const files = readdirSync(new URL("data/products/", root)).filter((f) => f.endsWith(".yaml"));
const load = (f: string): Product => {
  const r = productSchema.safeParse(parse(read(`data/products/${f}`)));
  assert.ok(r.success, `${f}: ${r.error?.message}`);
  return { ...r.data, id: f.replace(/\.yaml$/, "") };
};
const loadCountries = () =>
  Object.fromEntries(
    Object.entries(yaml("data/countries.yaml")).map(([code, c]) => [code, { ...countrySchema.parse(c), code }]),
  ) as Record<CountryCode, Country>;

test("every product file is valid, with a URL-safe name and at least one offer", () => {
  assert.ok(files.length > 0);
  for (const f of files) {
    assert.match(f, /^[a-z0-9-]+\.yaml$/);
    assert.ok(Object.keys(load(f).offers).length > 0, `${f}: no offers`);
  }
});

test("the product schema refuses a price on Amazon offers", () => {
  const base = parse(read(`data/products/${files[0]}`));
  const offer = { shop: "amazon", url: "https://www.amazon.de/dp/B000000000" };
  assert.ok(productSchema.safeParse({ ...base, offers: { DE: offer } }).success);
  assert.ok(!productSchema.safeParse({ ...base, offers: { DE: { ...offer, price: 499 } } }).success);
});

test("countries.yaml matches countryCodes and the schema", () => {
  assert.deepEqual(Object.keys(loadCountries()).sort(), [...countryCodes].sort());
});

test("merchants use known networks; offers use known merchants", () => {
  const networks = yaml("data/affiliate-networks.yaml");
  const merchants = yaml("data/affiliate-merchants.yaml");
  for (const n of Object.values(networks)) networkSchema.parse(n);
  for (const [id, m] of Object.entries(merchants)) assert.ok(merchantSchema.parse(m).network in networks, id);
  for (const f of files)
    for (const offer of Object.values(load(f).offers))
      if (offer.merchant) assert.ok(offer.merchant in merchants, `${f}: unknown merchant ${offer.merchant}`);
});

test("offers are https; Amazon links are plain product links with the right shop's merchant", () => {
  for (const f of files) {
    for (const offer of Object.values(load(f).offers)) {
      const url = new URL(offer.url);
      assert.equal(url.protocol, "https:", f);
      const isAmazon = /(^|\.)amazon\./.test(url.host);
      assert.equal(offer.shop === "amazon", isAmazon, `${f}: shop and URL don't match`);
      if (!isAmazon) continue;
      assert.match(url.pathname, /\/dp\/[A-Z0-9]{10}\/?$/, f);
      // Without the merchant (or with the wrong one) the click earns nothing.
      assert.equal(offer.merchant, url.host.replace(/^www\.amazon\./, "amazon-"), f);
    }
  }
});

test("price check dates are not in the future", () => {
  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  for (const f of files)
    for (const offer of Object.values(load(f).offers))
      if (offer.shop === "specialist") assert.ok(offer.priceCheckedAt <= tomorrow, `${f}: ${offer.priceCheckedAt}`);
});

test("every country has kits to recommend, all within its limits", () => {
  const products = files.map(load);
  for (const c of Object.values(loadCountries())) {
    const { top } = recommend(products, c, {
      country: c.code, orientation: "south", mounting: "railing", annualConsumptionKwh: 2500, budget: 5000, wantsBattery: false,
    });
    assert.ok(top.length > 0, `${c.code}: no kits`);
    for (const { product } of top) {
      assert.ok(product.inverterW <= c.maxInverterW, `${c.code}: ${product.id}`);
      assert.ok(product.modulesWp <= (c.maxModulesWp ?? Infinity), `${c.code}: ${product.id}`);
    }
  }
});

test("every guide page is in the guide registry", () => {
  const registry = read("src/lib/guides.ts");
  const keys = [...registry.matchAll(/^ {2}"?([a-z-]+)"?: \{ text:/gm)].map((m) => m[1]).sort();
  const pages = readdirSync(new URL("src/pages/[lang]/guides/", root)).map((f) => f.replace(/\.astro$/, "")).sort();
  assert.deepEqual(keys, pages);
});

test("city yields: unique slugs, 12 months that add up to the south-facing year", () => {
  assert.equal(new Set(CITY_YIELDS.map((c) => c.slug)).size, CITY_YIELDS.length);
  for (const c of CITY_YIELDS) {
    assert.match(c.slug, /^[a-z-]+$/);
    assert.ok(countryCodes.includes(c.country), c.slug);
    for (const [months, year] of [[c.monthsVertical, c.vertical.south], [c.monthsTilted, c.tilted.south]] as const) {
      assert.equal(months.length, 12, c.slug);
      const sum = months.reduce((s, v) => s + v, 0);
      assert.ok(Math.abs(sum - year) <= 2, `${c.slug}: months add up to ${sum}, year is ${year}`);
    }
  }
});
