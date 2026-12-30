import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://basola.de",
  output: "static",
  i18n: {
    defaultLocale: "de",
    locales: ["de", "en", "es", "fr"],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
