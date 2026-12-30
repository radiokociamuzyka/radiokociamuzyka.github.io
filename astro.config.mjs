// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://radiokociamuzyka.github.io",
	// error pages are not for search engines
	integrations: [sitemap({ filter: (page) => !page.includes("/error/") })],
});
