// The scenarios of openspec's offline.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { expect, test } from "./page";

test.use({ serviceWorkers: "allow" });

const types = { ".js": "text/javascript", ".css": "text/css" };

// The site on a server of its own, which can be stopped: what every browser meets without a
// network. The browsers' own offline switch is not the same thing in each of them.
// `slow`: the milliseconds the worker waits for a page it asks for.
async function serve(slow = 0) {
	const server = createServer(async ({ url, headers }, response) => {
		const { pathname } = new URL(url, "http://localhost");
		if (headers["sec-fetch-mode"] !== "navigate" && pathname.endsWith("/"))
			await new Promise((resolve) => setTimeout(resolve, slow));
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

// the worker sees this page and has kept it
const ready = (page) =>
	expect
		.poll(() =>
			page.evaluate(
				async () =>
					Boolean(navigator.serviceWorker.controller) &&
					Boolean(await caches.match(location.pathname)),
			),
		)
		.toBe(true);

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

test("a page opened while the worker is still being installed is kept", async ({
	page,
}) => {
	const { at, stop } = await serve(1500);
	await page.goto(`${at}/pl/`);
	await page.goto(`${at}/error/418/`);
	await ready(page);
	await stop();
	await page.reload();
	await expect(page.locator("h1")).toHaveText("418 I'm a teapot");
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
