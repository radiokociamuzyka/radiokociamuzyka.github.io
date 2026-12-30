import { getViteConfig } from "astro/config";

// The site's own Vite configuration, so tests can import whatever the pages can.
// tests/browser belongs to Playwright.
export default getViteConfig({ test: { include: ["tests/*.test.js"] } });
