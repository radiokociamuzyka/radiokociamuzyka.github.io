// The scenarios of openspec's places.
import places from "../../src/data/places.json" with { type: "json" };
import { expect, test } from "./page";

test("every place is there, by name, and none is asked", async ({ page }) => {
	const asked = [];
	page.on("request", (request) => asked.push(new URL(request.url()).host));
	await page.goto("/");
	for (const { name, href } of places) {
		const link = page
			.locator("footer")
			.getByRole("link", { name, exact: true });
		await expect(link).toHaveAttribute("href", href);
		await link.focus();
		await expect(link).toHaveCSS("filter", "none");
	}
	const hosts = places.map(({ icon }) => new URL(icon).host);
	expect(
		asked.filter((host) => host === hosts[0] || host === hosts[1]),
	).toEqual([]);
});

test("the footer's sentences stand apart", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator("footer p")).toHaveText(
		"Radio Kocia Muzyka, by Sett Sarverott. License: CC BY-NC-SA 4.0, source on GitHub.",
	);
});
