import { defineConfig } from "@solidjs/start/config";

const pages = process.env.GITHUB_PAGES === "1";

export default defineConfig({
  ssr: false,
  vite: {
    base: pages ? "/tastebuds/" : "/",
  },
});
