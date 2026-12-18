import react from "@astrojs/react";
import { defineConfig } from "astro/config";

const site = process.env.SITE_ORIGIN || "https://styleguide.crittercorp.app";
const base = process.env.SITE_BASE || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [react()],
});
