import { expect, test } from "vitest";
import errors from "../src/data/errors.json";
import { GAP, heads, place } from "../src/lib/parade";
import { direction, releases } from "../src/lib/release";

test("each code once, in order, nothing missing", () => {
	const codes = errors.map(({ code }) => code);
	expect(codes).toEqual([...new Set(codes)].sort((a, b) => a - b));
	for (const error of errors)
		for (const text of ["name", "meaning", "quote", "author", "work"])
			expect(error[text], `${error.code} ${text}`).toBeTruthy();
});

test("the next release turns the cats", () => {
	expect(direction(7)).toBe(-direction(8));
	expect(releases()).toBeGreaterThan(0);
});

test.each([1, -1])(
	"the row slides (%i), evenly spaced, and covers the screen",
	(way) => {
		const width = 6.8;
		const count = heads(width);
		const at = (seconds) =>
			Array.from({ length: count }, (_, i) => place(i, count, seconds, way).x);
		expect(Math.sign(at(1.1)[2] - at(1)[2])).toBe(way);
		for (const seconds of [0, 1, 10, 1000]) {
			const row = at(seconds).sort((a, b) => a - b);
			expect(row[0]).toBeLessThanOrEqual(-width / 2);
			expect(row.at(-1)).toBeGreaterThanOrEqual(width / 2);
			for (let i = 1; i < count; i++)
				expect(row[i] - row[i - 1]).toBeCloseTo(GAP);
		}
	},
);
