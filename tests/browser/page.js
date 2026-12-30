import { readFileSync } from "node:fs";
import { test as base, expect } from "@playwright/test";
import { fingerprint } from "../../src/lib/notice";

export { expect };

const notice = (language) =>
	readFileSync(
		new URL(
			`../../node_modules/@rkm/on-air/locales/notice.${language}.md`,
			import.meta.url,
		),
		"utf8",
	);
export const read = fingerprint(notice("en"), notice("pl"));

// A page that fails on any error thrown in it. `cat: true` lets the model (3 MB) come from the bucket.
// `met: true`: the visitor was here before and is not stopped by the entrance.
export const test = base.extend({
	cat: [false, { option: true }],
	met: [true, { option: true }],
	page: async ({ page, cat, met, browserName }, use, info) => {
		// only Firefox may go without the cat, and only where it has no WebGL at all
		if (cat && browserName === "firefox") {
			const webgl = await page.evaluate(() =>
				Boolean(document.createElement("canvas").getContext("webgl2")),
			);
			info.skip(!webgl, "Firefox has no WebGL on this machine");
		}
		const errors = [];
		page.on("pageerror", (error) => errors.push(error.message));
		if (!cat) await page.route("**/*.glb", (route) => route.abort());
		if (met)
			await page.addInitScript(
				(read) => localStorage.setItem("entrance", read),
				read,
			);
		await use(page);
		expect(errors).toEqual([]);
	},
});

export const phone = { width: 390, height: 844 };

// on a narrow screen the links and switches of the bar stand in the burger's menu
export async function openMenu(page) {
	const burger = page.locator(".navbar-burger");
	if (await burger.isVisible()) await burger.click();
}

export const fitsTheScreen = (page) =>
	page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
