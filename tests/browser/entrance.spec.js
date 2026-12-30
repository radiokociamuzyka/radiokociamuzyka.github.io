// The scenarios of openspec's entrance.
import { expect, fitsTheScreen, openMenu, phone, read, test } from "./page";

test.use({ met: false });

const card = (page) => page.locator("#entrance");
const tinted = (page) =>
	page.evaluate(() => "entrance" in document.documentElement.dataset);

for (const [path, word] of [
	["/", "Okidoki"],
	["/", "I accept"],
	["/pl/", "Przyjąłem"],
]) {
	test(`${path}: ${word} lets in, for good`, async ({ page }) => {
		await page.goto(path);
		await expect(card(page)).toBeVisible();
		await expect(page.locator(".sky span")).toHaveCount(81);
		expect(await tinted(page)).toBe(true);
		await page.getByRole("button", { name: word }).click();
		await expect(card(page)).toBeHidden();
		// the dialog tells of its closing a moment after it is gone
		await expect.poll(() => tinted(page)).toBe(false);
		// read in one language is read in the other
		await page.goto(path === "/" ? "/pl/" : "/");
		await expect(page.locator("#repositories")).toBeVisible();
		await expect(card(page)).toBeHidden();
	});
}

test("Escape lets in too", async ({ page }) => {
	await page.goto("/");
	await expect(card(page)).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(card(page)).toBeHidden();
	await expect
		.poll(() => page.evaluate(() => localStorage.getItem("entrance")))
		.toBe(read);
});

test("a changed notice is shown again", async ({ page }) => {
	await page.addInitScript(() => localStorage.setItem("entrance", "older"));
	await page.goto("/");
	await expect(card(page)).toBeVisible();
});

test("no card when the browser keeps nothing", async ({ page }) => {
	await page.addInitScript(() =>
		Object.defineProperty(window, "localStorage", {
			get() {
				throw new Error("refused");
			},
		}),
	);
	await page.goto("/");
	await openMenu(page);
	await expect(page.locator(".theme-switch:visible")).toBeVisible();
	await expect(card(page)).toBeHidden();
});

test("less motion: the emojis stand still", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/");
	const first = page.locator(".sky span").first();
	await expect(first).toHaveAttribute("style", /transform/);
	const before = await first.getAttribute("style");
	await page.waitForTimeout(400);
	expect(await first.getAttribute("style")).toBe(before);
});

test.describe("on a phone", () => {
	test.use({ viewport: { ...phone, height: 500 } });
	test("the buttons are in reach", async ({ page }) => {
		await page.goto("/pl/");
		await expect(
			page.getByRole("button", { name: "Akceptuję" }),
		).toBeInViewport({ ratio: 1 });
		expect(await fitsTheScreen(page)).toBe(true);
	});
});

test.describe("without scripts", () => {
	test.use({ javaScriptEnabled: false });
	test("nobody is stopped", async ({ page }) => {
		await page.goto("/");
		await expect(card(page)).toBeHidden();
		await expect(page.locator("#repositories")).toBeVisible();
	});
});
