// The built site as search engines meet it: every page of dist/ against a short list of demands.
//   node scripts/seo.mjs      after a build (release/seo-inquiry)
import { existsSync, readdirSync, readFileSync } from "node:fs";

const SITE = "https://radiokociamuzyka.github.io";

const all = (html, pattern) => [...html.matchAll(pattern)].map((one) => one[1]);
const tags = (html, name) =>
	html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];
const attribute = (tag, name) =>
	new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s/>])`).exec(tag)?.slice(1)[0];

// what a page says about itself
export function read(html) {
	const metas = tags(html, "meta");
	const links = tags(html, "link");
	const meta = (name) =>
		metas
			.filter((tag) => attribute(tag, "name") === name)
			.map((tag) => attribute(tag, "content"))[0];
	return {
		title: all(html, /<title>([^<]*)<\/title>/g),
		description: meta("description"),
		hidden: (meta("robots") ?? "").includes("noindex"),
		language: attribute(tags(html, "html")[0] ?? "", "lang"),
		canonical: links
			.filter((tag) => attribute(tag, "rel") === "canonical")
			.map((tag) => attribute(tag, "href")),
		languages: links
			.filter((tag) => attribute(tag, "hreflang"))
			.map((tag) => [attribute(tag, "hreflang"), attribute(tag, "href")]),
		headings: tags(html, "h1").length,
		wordless: tags(html, "img").filter((tag) => !/\salt[\s=/>]/.test(tag))
			.length,
		links: tags(html, "a")
			.map((tag) => attribute(tag, "href"))
			.filter((href) => /^\/(?!\/)/.test(href ?? "")),
	};
}

// pages: address -> what read() found; listed: the sitemap's addresses; there: does a path exist
export function wrong(pages, listed, there) {
	const found = [];
	const titles = new Map();
	for (const [path, page] of Object.entries(pages)) {
		const say = (text) => found.push(`${path}: ${text}`);
		const address = SITE + path;
		if (page.title.length !== 1 || !page.title[0].trim()) say("not one title");
		if (!page.language) say("no language");
		if (page.headings !== 1) say(`${page.headings} main headings`);
		if (page.wordless) say(`${page.wordless} pictures without alt`);
		for (const link of new Set(page.links))
			if (!there(link)) say(`links to ${link}, which is not there`);
		if (page.hidden) {
			if (listed.includes(address)) say("hidden, yet in the sitemap");
			continue;
		}
		if (!listed.includes(address)) say("not in the sitemap");
		if (page.canonical.join() !== address) say("canonical is not its address");
		const length = page.title[0]?.length ?? 0;
		if (length < 10 || length > 65) say(`a title of ${length} letters`);
		const words = page.description?.length ?? 0;
		if (words < 50 || words > 170) say(`a description of ${words} letters`);
		const same = titles.get(page.title[0]);
		if (same) say(`the same title as ${same}`);
		titles.set(page.title[0], path);
		for (const [language, href] of page.languages) {
			const other = pages[href.replace(SITE, "")];
			if (other?.language !== language) say(`${href} is not in "${language}"`);
			else if (!other.languages.some(([, back]) => back === address))
				say(`${href} does not link back`);
		}
	}
	for (const address of listed)
		if (!pages[address.replace(SITE, "")])
			found.push(`sitemap: ${address} is not there`);
	return found;
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const files = readdirSync("dist", { recursive: true }).filter((file) =>
		file.endsWith(".html"),
	);
	const pages = Object.fromEntries(
		files.map((file) => [
			`/${file}`.replace(/index\.html$/, ""),
			read(readFileSync(`dist/${file}`, "utf8")),
		]),
	);
	const listed = all(
		readFileSync("dist/sitemap-0.xml", "utf8"),
		/<loc>([^<]*)</g,
	);
	const there = (link) => {
		const path = `dist${decodeURI(link.replace(/[#?].*$/, ""))}`;
		return existsSync(path.endsWith("/") ? `${path}index.html` : path);
	};
	const problems = wrong(pages, listed, there);
	if (!readFileSync("dist/robots.txt", "utf8").includes("Sitemap:"))
		problems.push("robots.txt: names no sitemap");
	console.log(
		problems.join("\n") ||
			`${files.length} pages, ${listed.length} for search engines: all right`,
	);
	if (!files.length || problems.length) process.exitCode = 1;
}
