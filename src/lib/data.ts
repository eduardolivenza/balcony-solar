// Build-time access to the YAML data in data/. Use from page frontmatter only
// (astro:content isn't available in the browser); pages pass the result to
// client scripts as embedded JSON.
import { getCollection } from "astro:content";
import { countryCodes, type Country, type CountryCode } from "./country";
import type { Product } from "./product";

/** Countries in YAML order, keyed by code. Fails the build if YAML and countryCodes differ. */
export async function getCountries(): Promise<Record<CountryCode, Country>> {
  const entries = await getCollection("countries");
  const ids = entries.map((e) => e.id).sort();
  const expected = [...countryCodes].sort();
  if (ids.join() !== expected.join()) {
    throw new Error(
      `data/countries.yaml has [${ids.join(", ")}] but src/lib/country.ts countryCodes has [${expected.join(", ")}]. Keep them in sync.`,
    );
  }
  // Order follows countryCodes (the collection itself comes back unordered).
  const byId = new Map(entries.map((e) => [e.id, e.data]));
  return Object.fromEntries(
    countryCodes.map((code) => [code, { code, ...byId.get(code)! }]),
  ) as Record<CountryCode, Country>;
}

export async function getProducts(): Promise<Product[]> {
  return (await getCollection("products")).map((e) => ({ id: e.id, ...e.data }));
}
