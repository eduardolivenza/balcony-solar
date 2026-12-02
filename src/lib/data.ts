// Build-time access to the YAML data in data/. Use from page frontmatter only
// (astro:content isn't available in the browser); pages pass the result to
// client scripts as embedded JSON.
import { getCollection } from "astro:content";
import { countryCodes, type Country, type CountryCode } from "./country";
import type { Product } from "./product";
import { trackedUrl, type Merchant, type Network } from "./affiliate";
import type { Operator } from "./operator";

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

/** The site operator, or null while data/operator.yaml has ready: false. */
export async function getOperator(): Promise<Operator | null> {
  const entry = (await getCollection("operator"))[0];
  return entry?.data.ready ? (entry.data as Operator) : null;
}

export async function getAffiliateNetworks(): Promise<Network[]> {
  return (await getCollection("affiliateNetworks")).map((e) => ({ id: e.id, ...e.data }));
}

export async function getAffiliateMerchants(): Promise<Merchant[]> {
  const networks = new Set((await getAffiliateNetworks()).map((n) => n.id));
  const merchants = (await getCollection("affiliateMerchants")).map((e) => ({ id: e.id, ...e.data }));
  for (const m of merchants) {
    if (!networks.has(m.network)) {
      throw new Error(
        `data/affiliate-merchants.yaml: merchant "${m.id}" uses network "${m.network}", which is not in data/affiliate-networks.yaml.`,
      );
    }
  }
  return merchants;
}

/**
 * True once an Amazon network (id starting with "amazon") is joined in
 * data/affiliate-networks.yaml. The Amazon Associate notice is shown only then:
 * the Associates agreement (cl. 5) requires it on the site, and claiming to be an
 * Amazon partner without an account would be inaccurate.
 */
export async function isAmazonAssociate(): Promise<boolean> {
  return (await getAffiliateNetworks()).some((n) => n.id.startsWith("amazon") && n.joined);
}

/**
 * Products with each offer's `url` replaced by the tracked affiliate link where the
 * merchant is set up. Fails the build if an offer names an unknown merchant.
 */
export async function getProducts(): Promise<Product[]> {
  const networks = new Map((await getAffiliateNetworks()).map((n) => [n.id, n]));
  const merchants = new Map((await getAffiliateMerchants()).map((m) => [m.id, m]));
  return (await getCollection("products")).map((e) => {
    const offers: Product["offers"] = {};
    for (const [code, offer] of Object.entries(e.data.offers) as [CountryCode, NonNullable<Product["offers"][CountryCode]>][]) {
      if (offer.merchant && !merchants.has(offer.merchant)) {
        throw new Error(
          `data/products/${e.id}.yaml: offer ${code} uses merchant "${offer.merchant}", which is not in data/affiliate-merchants.yaml.`,
        );
      }
      const merchant = offer.merchant ? merchants.get(offer.merchant) : undefined;
      offers[code] = { ...offer, url: trackedUrl(offer.url, merchant, merchant && networks.get(merchant.network)) };
    }
    return { id: e.id, ...e.data, offers };
  });
}
