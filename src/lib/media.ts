// Addresses of the site's media, which live in a bucket and not in this repository.
import index from "../../resources/media/.index.json";

export function media(label: string): string {
	const found = index.use.find((use) => use.label === label);
	if (!found)
		throw new Error(
			`no media called "${label}" in resources/media/.index.json`,
		);
	return `${index.url}/resolve/${encodeURIComponent(found.path[0])}`;
}
