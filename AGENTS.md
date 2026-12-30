# radiokociamuzyka.github.io: guide for agents

The front page of the `radiokociamuzyka` organization, an Astro site deployed
to GitHub Pages. Scope `radiokociamuzyka`
(`forge/radiokociamuzyka/radiokociamuzyka.github.io`). The workshop-level rules
in `~/__WORKSHOP/AGENTS.md` still apply; where they differ, this file wins here.

The owner is **Sett** (Sett Sarverott). Claude Code is called **Cleo**, Codex
**Joker**, GitHub Copilot **Jarvis**.

## Rules

1. **Who may commit.** An agent commits once Sett has it written into
   `.github/AUTHORS`. Until then it leaves its edits uncommitted and says what
   it changed and why. Cleo was confirmed on 2026-12-30.
2. **Where edits go: the BOS craft loop** (`.github/bos.json`). `main` (canon)
   → `development` → `revision` → `testing` → `releasing` → `main` through a
   pull request. The canon is called `main` here, not `master`. Each
   contributor works on `dev/<name>`, made from `development`.
   **One change is one commit, one feature is one pull request**: a feature
   gets its own branch `dev-<Name>/<type>/<topic>` made from `dev/<name>`, and
   its pull request goes into `dev/<name>`. Those branches do not raise the
   version, so they do not collide on it.
   Rulesets on GitHub keep the stations, `main` and `dev/*`, `test/*`, `review/*`, `release/*` from
   being deleted or rewritten; `dev/<name>` is a nickname from `.github/AUTHORS`, made by an owner.
   Into `main`, `development`, `testing` and `releasing` only by a green pull request. Every other
   branch is deleted once merged.
   Checks by station: `review/*` into `revision` (each only when its files changed), `test/*`
   into `testing`, `release/seo-inquiry` into `releasing`. GitHub cannot require the reviews,
   since the workflow pushes the version to `revision`: never merge there while one is red.
3. **A merge into `releasing` tags and releases, a merge into `main` deploys the
   site.** Never move either without being asked. `raise.yml` raises the minor version on
   `revision` when its line is released already: pull `revision` before going on.
4. **Commits** are conventional (`type(scope): subject`), one finished step
   each, never `--no-verify`. On `dev/*` the pre-commit hook raises the patch
   version: never edit a version by hand, never `--amend` there.
5. **Static hosting only.** GitHub Pages runs no server code. What the site
   knows about the organization is read while it is built.
6. **Tasks arrive as `// NOTE: ` comments** too. Build what is concrete, keep
   the NOTE, report the ones left with the question that blocks them.
7. **Nothing organization-wide lives here.** Automations and community files
   shared by every repository belong to
   [radiokociamuzyka/.github](https://github.com/radiokociamuzyka/.github);
   this site only reads what they produce.
8. **gitrecon** is `github.com/Sarverott/gitrecon`, installed from git. The npm
   package of that name is another author's: never `npx gitrecon`.
9. **Media live in the bucket** `Sarverott/mediacontainer` on Hugging Face, not in
   git: `resources/media/README.md`. An upload is Sett's.
10. **A functionality is planned in OpenSpec** before it is built: `openspec/PLAN.md`
    for the order, `openspec/config.yaml` for the rules. Its change travels in the same
    pull request as the code; archiving is Sett's call. `task specs` checks everything.

Questions, plans and requests: [docs/devlog/README.md](docs/devlog/README.md).
Agents' own findings: `docs/.agents/NOTES.md`.

## Commands

| Command | What it does |
| --- | --- |
| `task verify` | Biome and vitest, before a step is reported done |
| `task test:browser` | the built site in Chromium; `npx playwright test --project=firefox` (`webkit`, `phone`) for the others |
| `task review` | Markdown, its links, the workflows' security |
| `task seo` | the built site as search engines meet it |
| `task build` | the site into `dist/`, needs network |
| `task flow` | the craft loop, explained |
| `task devlog:state` | where the project stands |
| `task github:devlog` | milestones, and an issue per phase, Q, PP and RR, from the devlog |

When starting the dev server, use background mode: `astro dev --background`.
Manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

## Layout

```
src/pages/       routes: index, 404, error/<code>, rss.xml, llms.txt, robots.txt
src/layouts/     the page shell, reads the organization's description
src/components/  the navigation bar, the welcome block, the cat behind the page
src/lib/         cat.ts (the three.js scene), poses.ts (its pose per part of the page)
src/assets/      main.css
public/          copied as it is
openspec/        plans of functionalities: PLAN.md, changes/, specs/
scripts/         version.mjs, the version raised per commit and merged (git hooks)
tests/           vitest; browser/ is Playwright's
```

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
