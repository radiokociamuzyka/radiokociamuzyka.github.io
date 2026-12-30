// import { defineConfig } from "vitest/config";

// // tests/browser belongs to Playwright
// export default defineConfig({ test: { include: ["tests/*.test.js"] } });

import { fileURLToPath } from "node:url";
import { configDefaults, defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
	viteConfig,
	defineConfig({
		test: {
			environment: "jsdom",
			exclude: [...configDefaults.exclude, "e2e/**"],
			root: fileURLToPath(new URL("./", import.meta.url)),
		},
	}),
);
