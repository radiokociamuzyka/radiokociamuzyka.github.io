# TODO

What is being worked on now. The idea of every phase: [VISION.md](VISION.md);
versions: [ROADMAP.md](ROADMAP.md); questions: [BRAINSTORM.md](BRAINSTORM.md).

## Phase 0: BOS

- [x] Standard anatomy: README, LICENSE, AGENTS.md + CLAUDE.md, Taskfile, docs/, tests/
- [x] The craft loop with `main` as canon, versions raised per commit on `dev/*`
- [x] Hooks: commitlint, version bump, verify before a push
- [x] `checks.yml` and dependabot aimed at `development`
- [x] `development`, `revision`, `testing`, `releasing` brought level with `main` (RR1)
- [x] The devlog on GitHub: milestones and issues
- [x] A license, CC BY-NC-SA 4.0 (Q1)
- [ ] `robots.txt` and `llms.txt` written: their routes are empty, so the site serves the 404 page there

## Phase 1: the cat in the background

- [x] The old page's mechanics brought back as a component on npm's three.js
- [x] What the old code broke on, repaired: a missing model, fighting tweens, reduced motion

## Phase 2: the watcher

In `radiokociamuzyka/.github`:

- [ ] A scheduled workflow: gitrecon from git at a pinned tag, `org-repos` and `events org:radiokociamuzyka` as JSON (Q2)
- [ ] The JSON kept where this site can read it (Q2)
- [ ] Community files for every repository: CONTRIBUTING, SECURITY, CODE_OF_CONDUCT

Here:

- [ ] Repositories and activity shown from that JSON
- [ ] The site rebuilt when the data changes (Q3)
