import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example.com", // TODO: replace with real domain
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
