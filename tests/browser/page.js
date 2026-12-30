import { test as base, expect } from "@playwright/test";

export { expect };

// A page that fails on any error thrown in it. `cat: true` lets the model (3 MB) come from the bucket.
export const test = base.extend({
	cat: [false, { option: true }],
	page: async ({ page, cat }, use) => {
		const errors = [];
		page.on("pageerror", (error) => errors.push(error.message));
		if (!cat) await page.route("**/*.glb", (route) => route.abort());
		await use(page);
		expect(errors).toEqual([]);
	},
});

export const phone = { width: 390, height: 844 };

export const fitsTheScreen = (page) =>
	page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
