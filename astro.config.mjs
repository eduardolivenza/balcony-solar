import { defineConfig } from "astro/config";

export default defineConfig({
  // Public URL, used for hreflang/canonical links. SITE_URL (env) overrides it,
  // e.g. for a preview deployment.
  site: process.env.SITE_URL || "https://solarbalcon.com",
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
});
