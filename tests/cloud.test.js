import { expect, test } from "vitest";
import { ball, some, turned } from "../src/lib/cloud";
import { fingerprint } from "../src/lib/notice";

const length = (point) => Math.hypot(...point);

test("the points lie on the ball, and stay there when it turns", () => {
	const points = ball(81);
	expect(points).toHaveLength(81);
	for (const point of points) {
		expect(length(point)).toBeCloseTo(1);
		expect(length(turned(point, 1.3, -0.4))).toBeCloseTo(1);
	}
});

test("some emojis, each once", () => {
	const few = some([1, 2, 3, 4, 5], 3);
	expect(new Set(few).size).toBe(3);
	expect(some([1, 2], 5).sort()).toEqual([1, 2]);
});

test("another notice, another fingerprint", () => {
	expect(fingerprint("a", "b")).toBe(fingerprint("a", "b"));
	expect(fingerprint("a", "b")).not.toBe(fingerprint("ab", ""));
});
