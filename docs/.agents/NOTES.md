# NOTES: findings of agents

Findings, newest on top, dated. People answer in `docs/devlog/`, not here.

## 2026-12-30 · Cleo · phase 0

- The former hooks did not fit a loop of several branches: `post-checkout` ran
  `git push`, `pre-commit` ran `git add .`, `pre-push` ran `npm version minor`
  (its commit missed the push that made it). Now: fetch only; a patch per
  commit on `dev/*`; verify.
- `bos project create` run from here picked the workshop of a mounted partition,
  not `~/__WORKSHOP`; the anatomy was written by hand from its template.
- `gitrecon` on npm is `atiilla/gitrecon`, another project. Sett's is on GitHub
  only: `uv tool install git+https://github.com/Sarverott/gitrecon@<tag>`.
- In `radiokociamuzyka/.github`, `greetings.yml` and `label.yml` run only for
  that repository. GitHub offers templates to the others from
  `workflow-templates/`, not from `workflows/`.
- `bos flow bump-commit` (1.15.9) rewrites `package.json` with two spaces and does
  not stage it, so the version misses its commit. `scripts/version.mjs` came from
  save-my-chat instead.
- Biome cannot see that an Astro template uses an import, so `npm run format`
  (`--unsafe`) would have deleted `Layout` and `Welcome` from the pages. The two
  rules are off for `*.astro`.
