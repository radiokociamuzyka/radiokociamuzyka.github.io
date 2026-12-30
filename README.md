# radiokociamuzyka.github.io

The front page of the [radiokociamuzyka](https://github.com/radiokociamuzyka)
organization: a display of its open source repositories, live at
<https://radiokociamuzyka.github.io/>. Built with [Astro](https://astro.build)
and [Bulma](https://bulma.io), deployed to GitHub Pages.

What it shows about the organization is read from the GitHub API while the site
is built, so the page is as fresh as its last deploy.

| Address | What |
| --- | --- |
| `/` | the front page |
| `/rss.xml` | the organization's public repositories as a feed |

Documentation of the project itself: <https://radiokociamuzyka.readthedocs.io>.

## Use

Node.js 22.20 or newer. [Task](https://taskfile.dev) is optional, the npm
scripts do the same.

```sh
task install   # npm ci, and the git hooks
task dev       # live reload on http://localhost:4321
task verify    # Biome and tests, before a step is reported done
task build     # the static site into dist/
```

The build calls the GitHub API. Without a token that is 60 requests an hour for
one address; `GITHUB_TOKEN` raises it, from
the environment or from `.env` ([.env.example](.env.example)).

## Develop

A project of the scope `radiokociamuzyka` in a BOS workshop
(`forge/radiokociamuzyka/radiokociamuzyka.github.io`). Work happens on
`development` or your own `dev/<name>`, never on `main`: a merge into
`releasing` deploys the site, one into `main` tags and releases it. The loop is in [.github/bos.json](.github/bos.json)
(`task flow` explains it), the plan in [docs/devlog/](docs/devlog/README.md),
the rules for agents in [AGENTS.md](AGENTS.md).

## License

[CC BY-NC-SA 4.0](LICENSE): share and adapt it with credit to
radiokociamuzyka, not commercially, and under the same license.
