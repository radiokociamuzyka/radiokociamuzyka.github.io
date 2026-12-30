// The site's words in each language, from the organization's .github repository (@rkm/on-air).
import en from "@rkm/on-air/locales/en.json";
import pl from "@rkm/on-air/locales/pl.json";

// pl has to hold every word en has: a missing one is a type error, and a test finds it
const words: Record<string, typeof en> = { en, pl };

export const languages = Object.keys(words);
export const home = (language: string) =>
	language === "en" ? "/" : `/${language}/`;

export function dictionary(language = "en"): typeof en {
	const found = words[language];
	if (!found) throw new Error(`no words in "${language}"`);
	return found;
}
