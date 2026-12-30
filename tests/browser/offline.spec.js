// The scenarios of openspec's offline.
import { expect, test } from "./page";

test.use({ serviceWorkers: "allow" });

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
	context,
}) => {
	await page.goto("/pl/");
	const online = await look(page);
	await page.goto("/error/418/");
	await ready(page);
	await context.setOffline(true);

	await page.reload();
	await expect(page.locator("h1")).toHaveText("418 I'm a teapot");

	await page.goto("/pl/");
	await expect(
		page.getByRole("heading", { name: "Repozytoria" }),
	).toBeVisible();
	// with its look and its scripts
	expect(await look(page)).toEqual(online);
	await page.fill("#repositories input", "zzzz");
	await expect(page.locator("#repositories .none")).toBeVisible();

	await page.goto("/never/visited/");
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
