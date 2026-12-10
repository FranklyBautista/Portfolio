// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  // Set this to the production URL after the first deploy (e.g. https://frankly.vercel.app).
  // It turns the hreflang links in <head> into absolute URLs.
  // site: "https://<your-domain>",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: { prefixDefaultLocale: false },
  },
});
