// The scenarios of openspec's languages.
import { expect, openMenu, test } from "./page";

test("the Polish page is Polish, search included", async ({ page }) => {
	await page.goto("/pl/");
	await expect(page.locator("html")).toHaveAttribute("lang", "pl");
	await expect(
		page.getByRole("heading", { name: "Repozytoria" }),
	).toBeVisible();
	await expect(page.locator("footer").last()).toContainText("Licencja");
	await page.fill("#repositories input", "save-my-chat");
	await expect(page.locator("#repositories [role=status]")).toHaveText(
		/^Pokazane repozytoria: 1 z \d+$/,
	);
	// written on GitHub, shown as it was written
	await expect(page.locator("#repositories li:visible")).toContainText(
		"extension for firefox",
	);
});

test.describe("without scripts", () => {
	test.use({ javaScriptEnabled: false });
	test("there and back by the link", async ({ page }) => {
		await page.goto("/");
		await openMenu(page);
		await page.locator("a[hreflang=pl]:visible").click();
		await expect(page).toHaveURL(/\/pl\/$/);
		await openMenu(page);
		await page.locator("a[hreflang=en]:visible").click();
		await expect(page).toHaveURL(/:\d+\/$/);
	});
});
