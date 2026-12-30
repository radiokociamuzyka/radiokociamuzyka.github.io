// The scenarios of openspec/specs/lost-page.
import { expect, test } from "./page";

test("an unknown address says so and leads back", async ({ page }) => {
	const answer = await page.goto("/no/such/address");
	expect(answer.status()).toBe(404);
	await page.getByRole("link", { name: "Back to the front page" }).click();
	await expect(page).toHaveURL(/\/$/);
});
