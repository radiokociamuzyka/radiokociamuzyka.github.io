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

## 2026-12-30 · Cleo · phase 1: the cat

- The source is `index.html.old` in `936c63d^`; the model is blob `21119db`,
  unchanged. Its metadata names MV-Adapter as generator and holds no animation
  clips, so the old code that picked a clip per section never had one to play.
- The old loop wrote `model.position.y` and `rotation.y` every frame, over the
  tween of the section. Now the pose moves a stand and the idle motion the cat.
- Kept: the five poses, the lights, the RGB shift (three.js' own shader instead of
  `@vfx-js/core`). Not brought back: the Polish texts of the sections, the loading
  screen, the orbit controls (they were switched off once the model came).
- The front page is one screen high, so only the first pose shows until it has
  something to scroll.
- Seen in headless Chromium with software rendering, not on a real graphics card.

## 2026-12-30 · Cleo · phase 2: the watcher runs

- First run on GitHub by hand, 35 seconds, green: branch `data` of
  `radiokociamuzyka/.github` holds 18 public repositories and the events of
  November and December. The run by schedule (04:17 UTC) is not seen yet.
- Read it from `https://raw.githubusercontent.com/radiokociamuzyka/.github/data/repos.json`.
