import en from "@rkm/on-air/locales/en.json";
import pl from "@rkm/on-air/locales/pl.json";
import { expect, test } from "vitest";
import menu from "../src/data/menu.json";

const words = (tree, at = "") =>
	Object.entries(tree).flatMap(([key, value]) =>
		typeof value === "object"
			? words(value, `${at}${key}.`)
			: [[at + key, value]],
	);

test("both languages hold the same words, none empty", () => {
	expect(words(pl).map(([key]) => key)).toEqual(words(en).map(([key]) => key));
	for (const [key, value] of [...words(en), ...words(pl)])
		expect(value, key).toBeTruthy();
});

test("the counted sentence keeps its two numbers", () => {
	for (const { repositories } of [en, pl]) {
		expect(repositories.shown).toContain("{shown}");
		expect(repositories.shown).toContain("{all}");
	}
});

test("every link of the menu has its word", () => {
	for (const { label, list } of menu)
		for (const word of [label, ...list.map((one) => one.word)].filter(Boolean))
			expect(en.menu).toHaveProperty(word);
});
