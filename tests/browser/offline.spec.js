// The scenarios of openspec's offline.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { expect, test } from "./page";

test.use({ serviceWorkers: "allow" });

const types = { ".js": "text/javascript", ".css": "text/css" };

// The site on a server of its own, which can be stopped: what every browser meets without a
// network. The browsers' own offline switch is not the same thing in each of them.
async function serve() {
	const server = createServer(async ({ url }, response) => {
		const { pathname } = new URL(url, "http://localhost");
		const file = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
		try {
			const body = await readFile(
				new URL(`../../dist${file}`, import.meta.url),
			);
			response.setHeader("content-type", types[extname(file)] ?? "text/html");
			response.end(body);
		} catch {
			response.writeHead(404).end();
		}
	});
	await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
	return {
		at: `http://127.0.0.1:${server.address().port}`,
		stop: () =>
			new Promise((resolve) => {
				server.close(resolve);
				server.closeAllConnections();
			}),
	};
}

const ready = (page) =>
	page.evaluate(async () => {
		await navigator.serviceWorker.ready;
		if (!navigator.serviceWorker.controller)
			await new Promise((resolve) =>
				navigator.serviceWorker.addEventListener("controllerchange", resolve),
			);
	});

// a few things only the site's own styles decide
const look = (page) =>
	page.locator(".panel-heading, .navbar, .footer").evaluateAll((all) =>
		all.map((one) => {
			const { padding, backgroundColor, fontFamily, display } =
				getComputedStyle(one);
			return [padding, backgroundColor, fontFamily, display];
		}),
	);

test("visited pages open without a network, others give the front page", async ({
	page,
}) => {
	const { at, stop } = await serve();
	await page.goto(`${at}/pl/`);
	const online = await look(page);
	await page.goto(`${at}/error/418/`);
	await ready(page);
	await stop();

	await page.reload();
	await expect(page.locator("h1")).toHaveText("418 I'm a teapot");

	await page.goto(`${at}/pl/`);
	await expect(
		page.getByRole("heading", { name: "Repozytoria" }),
	).toBeVisible();
	// with its look and its scripts
	expect(await look(page)).toEqual(online);
	await page.fill("#repositories input", "zzzz");
	await expect(page.locator("#repositories .none")).toBeVisible();

	await page.goto(`${at}/never/visited/`);
	await expect(page.locator("#repositories")).toBeVisible();
});

test("online, the newest page and not the kept one", async ({ page }) => {
	await page.goto("/");
	await ready(page);
	await page.evaluate(async () => {
		const cache = await caches.open("rkm-1");
		await cache.put(
			"/",
			new Response("<h1>last week</h1>", {
				headers: { "content-type": "text/html" },
			}),
		);
	});
	await page.reload();
	await expect(page.locator("h1")).toHaveText("Radio Kocia Muzyka");
	await expect
		.poll(() =>
			page.evaluate(async () => (await caches.match("/")).clone().text()),
		)
		.not.toContain("last week");
});
