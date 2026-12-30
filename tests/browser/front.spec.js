// The scenarios of openspec/specs/{theme,navigation,repositories}.
import { expect, fitsTheScreen, openMenu, phone, test } from "./page";

const theme = (page) => page.locator("html").getAttribute("data-theme");
const shown = (page) => page.locator("#repositories li:visible");

test.describe("theme", () => {
	test("dark first, switched by keyboard, remembered", async ({ page }) => {
		await page.goto("/");
		expect(await theme(page)).toBe("dark");
		await openMenu(page);
		await page.locator(".theme-switch:visible").focus();
		await page.keyboard.press("Enter");
		expect(await theme(page)).toBe("light");
		await page.reload();
		expect(await theme(page)).toBe("light");
	});

	test("switches when storage is refused", async ({ page }) => {
		await page.addInitScript(() =>
			Object.defineProperty(window, "localStorage", {
				get() {
					throw new Error("refused");
				},
			}),
		);
		await page.goto("/");
		await openMenu(page);
		await page.locator(".theme-switch:visible").click();
		expect(await theme(page)).toBe("light");
	});
});

for (const javaScriptEnabled of [true, false]) {
	test.describe(`menu on a phone, scripts: ${javaScriptEnabled}`, () => {
		test.use({ viewport: phone, javaScriptEnabled });

		test("opens, and lets go in every way", async ({ page }) => {
			await page.goto("/");
			const menu = page.locator("#menu");
			const burger = page.locator(".navbar-burger");
			await expect(menu).toBeHidden();
			await burger.click();
			await expect(menu).toBeVisible();
			await menu.locator(".delete").click();
			await expect(menu).toBeHidden();
			await burger.press("Enter");
			await expect(menu).toBeVisible();
			await page.keyboard.press("Escape");
			await expect(menu).toBeHidden();
			await expect(burger).toBeFocused();
			await burger.click();
			await page.mouse.click(20, 800);
			await expect(menu).toBeHidden();
		});
	});
}

test("the bar and the menu hold the same links", async ({ page }) => {
	await page.goto("/");
	const links = (of) =>
		page
			.locator(of)
			.evaluateAll((all) =>
				all.map((a) => `${a.textContent.trim()} ${a.getAttribute("href")}`),
			);
	const bar = await links(".navbar-menu a:not(.navbar-link, [hreflang])");
	expect(bar.length).toBeGreaterThan(0);
	expect(bar).toEqual(await links("#menu li a"));
	const languages = await links(".navbar-menu a[hreflang]");
	expect(languages).toHaveLength(1);
	expect(languages).toEqual(await links("#menu a[hreflang]"));
});

test("nothing leads to a domain that is not ours", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator('a[href*="radiokociamuzyka.pl"]')).toHaveCount(0);
	await expect(page.locator(".navbar-end a[disabled]")).toHaveCount(2);
});

test.describe("repositories", () => {
	test("tabs and search narrow the list", async ({ page }) => {
		await page.goto("/");
		const all = await shown(page).count();
		expect(all).toBeGreaterThan(0);
		await page.click("[data-tab=forks]");
		const forks = await shown(page).count();
		await page.click("[data-tab=own]");
		expect((await shown(page).count()) + forks).toBe(all);
		await page.click("[data-tab=all]");
		await page.fill("#repositories input", "radiokociamuzyka.github.io");
		await expect(shown(page)).toHaveCount(1);
		await page.fill("#repositories input", "no such thing at all");
		await expect(shown(page)).toHaveCount(0);
		await expect(page.locator("#repositories .none")).toBeVisible();
		await expect(page.locator("#repositories [role=status]")).toHaveText(
			/^0 of/,
		);
	});

	test.describe("without scripts", () => {
		test.use({ javaScriptEnabled: false });
		test("all are listed, nothing that would do nothing", async ({ page }) => {
			await page.goto("/");
			expect(await shown(page).count()).toBeGreaterThan(0);
			await expect(page.locator("#repositories input")).toBeHidden();
			await expect(page.locator(".theme-switch:visible")).toHaveCount(0);
		});
	});

	test.describe("phone", () => {
		test.use({ viewport: phone });
		test("nothing hangs over the edge", async ({ page }) => {
			await page.goto("/");
			expect(await fitsTheScreen(page)).toBe(true);
		});
	});
});

test.describe("the cat", () => {
	test.use({ cat: true });
	test("comes from the bucket", async ({ page }) => {
		test.slow();
		await page.goto("/");
		await expect(page.locator("#cat[data-ready] canvas")).toBeVisible({
			timeout: 60_000,
		});
	});
});
