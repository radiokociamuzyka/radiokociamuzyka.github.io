import type { APIContext } from "astro";

export const GET = ({ site }: APIContext) =>
	new Response(
		`User-agent: *
Allow: /

Sitemap: ${new URL("sitemap-index.xml", site)}
`,
	);
