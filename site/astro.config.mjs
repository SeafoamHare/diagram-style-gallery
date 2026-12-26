import { defineConfig } from "astro/config";
import { SITE } from "../core/project.js";

const { origin, pathname } = new URL(SITE);

export default defineConfig({
  site: origin,
  base: pathname,
  build: { format: "preserve" },
  devToolbar: { enabled: false },
});
