import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const read = (path) =>
	readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const pushed = (workflow) =>
	/push:\s+branches: \[ *([\w-]+) *\]/.exec(
		read(`.github/workflows/${workflow}.yml`),
	)?.[1];

test("the last station before the canon deploys the site, the canon releases it", () => {
	const { loop } = JSON.parse(read(".github/bos.json"));
	expect(loop.directions[pushed("astro")]).toContain(loop.release);
	expect(pushed("release")).toBe(loop.release);
	expect(loop.stations).toContain(loop.release);
});

test.each([
	"README.md",
	"LICENSE",
	"AGENTS.md",
	"CLAUDE.md",
	"Taskfile.yml",
	"src",
	"docs",
	".github",
])("the standard anatomy of a BOS project has %s", (part) => {
	expect(existsSync(new URL(`../${part}`, import.meta.url))).toBe(true);
});
