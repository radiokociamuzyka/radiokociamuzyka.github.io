// The built site in a real browser: `task test:browser`. Runs on pull requests into `testing` (browser.yml).
import { defineConfig } from "@playwright/test";

const port = 4399;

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
		launchOptions: {
			args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
		},
		screenshot: "only-on-failure",
	},
	webServer: {
		// --ignore-lock: in the foreground for agents too, so Playwright can stop it
		command: `npx astro preview --ignore-lock --host 127.0.0.1 --port ${port}`,
		url: `http://127.0.0.1:${port}`,
		reuseExistingServer: false,
	},
});
