import { defineConfig } from "vitest/config";

// tests/browser belongs to Playwright
export default defineConfig({ test: { include: ["tests/*.test.js"] } });
