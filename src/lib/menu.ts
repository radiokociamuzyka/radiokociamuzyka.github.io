// The links of the bar and of the burger's menu, written once in src/data/menu.json,
// in the words of one language.
import menu from "../data/menu.json";
import { dictionary, home } from "./i18n";

type Word = keyof ReturnType<typeof dictionary>["menu"];

export function sections(language?: string) {
	const words = dictionary(language).menu;
	return menu.map(({ label, list }) => ({
		label: label ? words[label as Word] : "Radio Kocia Muzyka",
		list: list.map(({ word, href }: { word: string; href?: string }) => ({
			title: words[word as Word],
			href: href === "/" ? home(language ?? "en") : href,
		})),
	}));
}
