// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://radiokociamuzyka.github.io",
	i18n: { locales: ["en", "pl"], defaultLocale: "en" },
	// the organization's .github repository holds JSON and Markdown: Vite reads them, not Node
	vite: { ssr: { noExternal: ["@rkm/on-air"] } },
	// error pages are not for search engines
	integrations: [
		sitemap({
			filter: (page) => !page.includes("/error/"),
			i18n: { defaultLocale: "en", locales: { en: "en", pl: "pl" } },
		}),
	],
});
