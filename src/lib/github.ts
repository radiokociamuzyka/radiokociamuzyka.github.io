// GitHub's API while the site is built. A token raises the limit of 60 requests an hour per
// address, which runners of GitHub Actions share; without one the build works as before.
// Used only in frontmatter and endpoints: nothing of it reaches the visitor.
import { Octokit } from "@octokit/core";

export const github = new Octokit({
	auth: process.env.GITHUB_TOKEN || undefined,
});

// what GitHub says about the organization, asked once for all pages
const asked = github.request("GET /orgs/{org}", { org: "radiokociamuzyka" });
export const organization = async () => (await asked).data;
