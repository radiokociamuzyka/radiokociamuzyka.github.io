import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const read = (path) =>
	readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the branch the loop releases from is the one that deploys the site", () => {
	const { loop } = JSON.parse(read(".github/bos.json"));
	const [, deploys] = /push:\s+branches: \[ *([\w-]+) *\]/.exec(
		read(".github/workflows/astro.yml"),
	);
	expect(deploys).toBe(loop.release);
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
