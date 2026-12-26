import { defineConfig } from "astro/config";
import { SITE } from "../core/project.js";

const { origin, pathname } = new URL(SITE);

export default defineConfig({
  site: origin,
  base: pathname,
  build: { format: "preserve" },
  devToolbar: { enabled: false },
  vite: {
    build: { cssMinify: false },
    environments: { client: { build: { rolldownOptions: { output: { chunkFileNames: "_astro/[hash].js", entryFileNames: "_astro/[hash].js" } } } } },
  },
});
