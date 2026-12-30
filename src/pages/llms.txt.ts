// The site in short for language models (https://llmstxt.org).
import type { APIContext } from "astro";
import { organization } from "../lib/github";
import { repositories } from "../lib/organization";

export async function GET({ site }: APIContext) {
	const [{ name, description }, repos] = await Promise.all([
		organization(),
		repositories(),
	]);
	const list = (fork: boolean) =>
		repos
			.filter((repo) => repo.fork === fork)
			.map((repo) =>
				[`- [${repo.name}](${repo.url})`, repo.description]
					.filter(Boolean)
					.join(": "),
			)
			.join("\n");
	return new Response(`# ${name ?? "Radio Kocia Muzyka"}

> ${description}

- [Front page](${site}): the repositories, searchable
- [Documentation](https://radiokociamuzyka.readthedocs.io/pl/latest/): in Polish
- [Feed](${new URL("rss.xml", site)}): the repositories as RSS

## Own work

${list(false)}

## Optional

Forks of other people's projects:

${list(true)}
`);
}
