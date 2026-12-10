import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL || "https://solarbalcon.com";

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
      filter: (page) => page !== `${site}/` && !page.includes("/404") && !/\/embed\/$/.test(page),
      // Adds hreflang alternates for each page to the sitemap.
      i18n: {
        defaultLocale: "de",
        locales: { de: "de", en: "en", es: "es" },
      },
    }),
  ],
});
