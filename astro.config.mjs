import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://basola.de",
  output: "static",
  i18n: {
    defaultLocale: "de",
    locales: ["de", "en", "es"],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
