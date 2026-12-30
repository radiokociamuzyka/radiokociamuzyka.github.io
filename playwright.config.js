// The built site in real browsers: `task test:browser` runs chromium, a pull request into `testing`
// runs every project below as the check test/<name> (browser.yml).
import { defineConfig, devices } from "@playwright/test";

const port = 4399;
// Chromium without a graphics card
const launchOptions = {
	args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
};

export default defineConfig({
	testDir: "tests/browser",
	fullyParallel: true,
	// the cat is drawn by the processor here: few at once
	workers: 3,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [["list"], ["github"]] : "list",
	use: {
		baseURL: `http://127.0.0.1:${port}`,
		// only offline.spec.js lets it in: requests it answers cannot be stopped by the tests
		serviceWorkers: "block",
		screenshot: "only-on-failure",
	},
	projects: [
		{ name: "chromium", use: { launchOptions } },
		{
			name: "firefox",
			use: {
				browserName: "firefox",
				// on GitHub on a virtual screen (xvfb-run): without any it has no WebGL there
				headless: !process.env.CI,
				// Firefox refuses WebGL without a graphics card unless told otherwise
				launchOptions: {
					firefoxUserPrefs: { "webgl.force-enabled": true },
				},
			},
		},
		{ name: "webkit", use: { browserName: "webkit" } },
		{ name: "phone", use: { ...devices["Pixel 7"], launchOptions } },
	],
	webServer: {
		// --ignore-lock: in the foreground for agents too, so Playwright can stop it
		command: `npx astro preview --ignore-lock --host 127.0.0.1 --port ${port}`,
		url: `http://127.0.0.1:${port}`,
		reuseExistingServer: false,
	},
});
