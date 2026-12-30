import { expect, test } from "vitest";
import { targets } from "../scripts/links.mjs";
import { read, wrong } from "../scripts/seo.mjs";

test("only links to files of the repository are followed", () => {
	expect(
		targets(
			"[a](docs/a.md#part) [b](https://b.example) [c](#here) `[d](d.md)`\n```\n[e](e.md)\n```\n[f](<f.md>)",
		),
	).toEqual(["docs/a.md", "f.md"]);
});

const at = "https://radiokociamuzyka.github.io";
const html = ({ language, title, path, extra = "" }) =>
	`<html lang="${language}"><meta name="description" content="${"word ".repeat(20)}">
	<link rel="canonical" href="${at}${path}"><link rel="alternate" hreflang="en" href="${at}/">
	<link rel="alternate" hreflang="pl" href="${at}/pl/"><title>${title}</title><h1>x</h1>${extra}`;
const site = (more) => ({
	"/": read(html({ language: "en", title: "An English title", path: "/" })),
	"/pl/": read(
		html({ language: "pl", title: "Polski tytuł", path: "/pl/", ...more }),
	),
});
const listed = [`${at}/`, `${at}/pl/`];
const there = (link) => link === "/";

test("a good site passes", () => {
	expect(wrong(site(), listed, there)).toEqual([]);
});

test.each([
	[{ title: "An English title" }, "same title"],
	[{ title: "Short" }, "5 letters"],
	[{ language: "de" }, 'not in "pl"'],
	[{ path: "/" }, "canonical"],
	[{ extra: '<img src="a.png">' }, "without alt"],
	[{ extra: '<a href="/gone/">x</a>' }, "/gone/"],
	[{ extra: "<h1>y</h1>" }, "2 main headings"],
	[{ extra: '<meta name="robots" content="noindex">' }, "yet in the sitemap"],
])("%o is noticed", (more, text) => {
	expect(wrong(site(more), listed, there).join("\n")).toContain(text);
});
