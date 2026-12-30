import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { github, organization } from "../lib/github";

const [{ login, description }, { data: zen }, { data: repos }] =
	await Promise.all([
		organization(),
		github.request("GET /zen"),
		github.request("GET /orgs/{org}/repos", {
			org: "radiokociamuzyka",
			sort: "created",
			per_page: 100,
		}),
	]);

export const GET = ({ site }: APIContext) =>
	rss({
		title: login,
		description: `${description}`,
		site: `${site}`,
		items: repos.map((repo) => ({
			title: repo.full_name,
			link: repo.html_url,
			pubDate: new Date(`${repo.created_at}`),
			description: repo.description ?? undefined,
			categories: repo.topics,
		})),
		customData: `<zen>${zen}</zen>`,
	});
