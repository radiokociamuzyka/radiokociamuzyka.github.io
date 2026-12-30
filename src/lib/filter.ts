// The panel's tabs and search, shared by the page and its tests.
export type Tab = "all" | "own" | "forks";

// lower case, no diacritics; the Polish ł is a letter of its own for Unicode
export const plain = (text: string) =>
	text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.replaceAll("ł", "l");

export function fits(
	item: { text: string; fork: boolean },
	tab: Tab,
	query: string,
): boolean {
	if (tab !== "all" && item.fork !== (tab === "forks")) return false;
	const text = plain(item.text);
	return plain(query)
		.split(/\s+/)
		.every((word) => text.includes(word));
}
