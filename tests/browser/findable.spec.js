import { expect, test } from "./page";

test("search engines, feed readers and models find their way", async ({
	request,
}) => {
	const text = async (path) => {
		const answer = await request.get(path);
		expect(answer.status(), path).toBe(200);
		return answer.text();
	};
	expect(await text("/robots.txt")).toContain("/sitemap-index.xml");
	expect(await text("/sitemap-index.xml")).toContain("sitemap-0.xml");
	expect(await text("/sitemap-0.xml")).not.toContain("/error/");
	expect(await text("/llms.txt")).toMatch(/^# .+\n\n> .+/);
	expect(await text("/rss.xml")).not.toContain(".git</link>");
	const front = await text("/");
	expect(front).toContain('type="application/rss+xml"');
	expect(front).toContain(
		'rel="canonical" href="https://radiokociamuzyka.github.io/"',
	);
});
