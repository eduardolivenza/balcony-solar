import { defineConfig } from "astro/config";

export default defineConfig({
  // Public URL, used for hreflang/canonical links. Set SITE_URL in the deploy
  // workflow (GitHub repository variable) once the domain is known.
  site: process.env.SITE_URL || "https://example.com",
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
