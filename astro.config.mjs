import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { parse } from "yaml";
import { CITY_YIELDS } from "./src/lib/city-yields.ts";
import { indexedLocales } from "./src/lib/market.ts";

const site = process.env.SITE_URL || "https://solarbalcon.com";

// Kit and city pages about a country the language isn't written for are noindex
// (src/lib/market.ts, Base.astro), so they stay out of the sitemap.
const marketPages = [
  ...CITY_YIELDS.map((c) => [`yield/${c.slug}`, [c.country]]),
  ...readdirSync("./data/products")
    .filter((f) => f.endsWith(".yaml"))
    .map((f) => [`kit/${f.replace(/\.yaml$/, "")}`, Object.keys(parse(readFileSync(`./data/products/${f}`, "utf8")).offers)]),
];
const noindex = new Set(
  marketPages.flatMap(([path, countries]) =>
    ["de", "en", "es"].filter((l) => !indexedLocales(countries).includes(l)).map((l) => `/${l}/${path}/`),
  ),
);

export default defineConfig({
  // Public URL, used for hreflang/canonical links and the sitemap. SITE_URL (env)
  // overrides it, e.g. for a preview deployment.
  site,
  i18n: {
    // Keep in sync with src/i18n/locales.ts
    locales: ["de", "en", "es"],
    defaultLocale: "de",
    routing: {
      prefixDefaultLocale: true,
      // "/" is handled by src/pages/index.astro (browser-language redirect).
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // "/" only redirects (noindex), 404 is not a real page, /[lang]/embed/ is the noindex iframe widget.
      filter: (page) => page !== `${site}/` && !page.includes("/404") && !/\/embed\/$/.test(page) && !noindex.has(new URL(page).pathname),
      // Adds hreflang alternates for each page to the sitemap.
      i18n: {
        defaultLocale: "de",
        locales: { de: "de", en: "en", es: "es" },
      },
    }),
  ],
});
