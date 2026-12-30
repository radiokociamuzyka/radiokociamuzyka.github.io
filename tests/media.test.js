import { expect, test } from "vitest";
import index from "../resources/media/.index.json";
import { media } from "../src/lib/media";

test("a label gives the file's public address, an unknown one stops the build", () => {
	expect(media("cat")).toBe(
		"https://huggingface.co/buckets/Sarverott/mediacontainer/resolve/cyberkitty.glb",
	);
	expect(() => media("dog")).toThrow("dog");
});

test("every file of the index can be verified", () => {
	for (const { hashes, meta } of index.use) {
		expect(hashes[0]).toMatch(/^sha256:[0-9a-f]{64}$/);
		expect(meta.bytes).toBeGreaterThan(0);
	}
});
