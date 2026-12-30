// The scenarios of openspec's lost-page.
import errors from "../../src/data/errors.json" with { type: "json" };
import { expect, fitsTheScreen, openMenu, phone, test } from "./page";

test("an unknown address says so and leads back", async ({ page }) => {
	const answer = await page.goto("/no/such/address");
	expect(answer.status()).toBe(404);
	await expect(page.locator("blockquote")).toContainText("Plato");
	await page.getByRole("link", { name: "Back to the front page" }).click();
	await expect(page).toHaveURL(/\/$/);
});

test("every code has its page, its picture's source and links to the others", async ({
	request,
}) => {
	for (const { code } of errors) {
		const answer = await request.get(`/error/${code}/`);
		expect(answer.status(), String(code)).toBe(200);
		const html = await answer.text();
		expect(html).toContain(`href="https://http.cat/status/${code}"`);
		for (const other of errors)
			expect(html).toContain(`href="/error/${other.code}/"`);
	}
});

test("dark for someone who chose light, who finds the front page light again", async ({
	page,
}) => {
	await page.goto("/");
	await openMenu(page);
	await page.locator(".theme-switch:visible").click();
	await page.goto("/error/418/");
	await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
	await expect(page.locator(".theme-switch:visible")).toHaveCount(0);
	await page.goto("/");
	await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test.describe("without scripts, on a phone, without http.cat", () => {
	test.use({ javaScriptEnabled: false, viewport: phone });
	test("the words are there, the screen is black", async ({ page }) => {
		await page.route("https://http.cat/**", (route) => route.abort());
		await page.goto("/error/503/");
		await expect(page.locator("h1")).toHaveText("503 Service Unavailable");
		await expect(page.locator("blockquote")).toBeVisible();
		await expect(page.locator("#cat")).toHaveCSS(
			"background-color",
			"rgb(0, 0, 0)",
		);
	});
});

test.describe("the cats in letters", () => {
	test.use({ cat: true, viewport: phone });
	const letters = (page) => page.locator("#cat td").innerText();

	test("move, in green, inside the screen", async ({ page }) => {
		test.slow();
		await page.goto("/error/404/");
		await expect(page.locator("#cat[data-ready] td")).toBeAttached({
			timeout: 60_000,
		});
		await expect(page.locator("#cat td")).toHaveCSS(
			"color",
			"rgb(53, 255, 107)",
		);
		const before = await letters(page);
		expect(before.replace(/\s/g, "").length).toBeGreaterThan(100);
		await expect.poll(() => letters(page)).not.toBe(before);
		expect(await fitsTheScreen(page)).toBe(true);
	});

	test("stand still for those who asked for less motion", async ({ page }) => {
		test.slow();
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.goto("/error/404/");
		await expect(page.locator("#cat[data-ready] td")).toBeAttached({
			timeout: 60_000,
		});
		const before = await letters(page);
		await page.waitForTimeout(600);
		expect(await letters(page)).toBe(before);
	});
});
