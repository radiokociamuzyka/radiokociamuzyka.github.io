import { expect, test } from "vitest";
import { fits } from "../src/lib/filter";
import { months, since } from "../src/lib/organization";

const item = {
	text: "nuklearium Zestaw narzędzi dla Łodzi Python",
	fork: false,
};

test("every word counts, case and diacritics do not", () => {
	expect(fits(item, "all", "")).toBe(true);
	expect(fits(item, "all", "NARZEDZI python")).toBe(true);
	expect(fits(item, "all", "lodzi")).toBe(true);
	expect(fits(item, "all", "narzedzi rust")).toBe(false);
});

test("a tab narrows before the search does", () => {
	expect(fits(item, "own", "python")).toBe(true);
	expect(fits(item, "forks", "python")).toBe(false);
	expect(fits({ ...item, fork: true }, "forks", " python ")).toBe(true);
});

test("the last 30 days, across the turn of a year", () => {
	const now = new Date("2027-01-10T12:00:00Z");
	expect(months(now, 30)).toEqual(["2027-01", "2026-12"]);
	const at = (created_at) => ({ created_at });
	expect(
		since([at("2027-01-09T00:00:00Z"), at("2026-12-01T00:00:00Z")], now, 30),
	).toBe(1);
	expect(since([], now, 30)).toBe(0);
});
