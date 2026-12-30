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
- [x] A first draft of `.env.example`
- [x] A merge into `releasing` deploys the site, a merge into `main` tags and releases it
- [x] The page tested in a browser before it enters `testing`
- [ ] `robots.txt` and `llms.txt` written: their routes are empty, so the site serves the 404 page there

## Phase 1: the cat in the background

- [x] The old page's mechanics brought back as a component on npm's three.js
- [x] What the old code broke on, repaired: a missing model, fighting tweens, reduced motion
- [x] The model served from the media container (RR2)

## Phase 2: the watcher

In `radiokociamuzyka/.github`:

- [x] A scheduled workflow: gitrecon from git at a pinned tag, repositories and events as JSON on the branch `data`, daily (Q2)
- [ ] Community files for every repository: CONTRIBUTING (Q5), SECURITY, CODE_OF_CONDUCT

Here:

- [x] The site rebuilt weekly, `npm audit` reported by the same run (Q3)
- [x] Repositories and activity shown from that JSON

## Phase 3: the members' share

- [ ] What it holds and who is a member (Q4)
- [ ] Terms of use, privacy policy and the agreement of a member
- [ ] `radiokociamuzyka/.github-private`, its data refreshed daily

## Phase 4: rescued from the maker space site

One functionality is one OpenSpec change; the order and the sources: [openspec/PLAN.md](../../openspec/PLAN.md).

- [x] OpenSpec adopted, the plan of the rescue
- [x] `add-theme-switch`: light and dark, remembered
- [x] `add-menu`: the burger opens a menu written as data
- [x] `add-repository-panel`: the organization's repositories, filtered and searched, with figures
- [x] `add-ascii-cat`: the cat in letters on the 404 page
- [ ] `add-crt-error-pages`: error codes with http.cat's pictures and a quotation, the cats on an old green screen
- [ ] The rest of the plan, each when it is taken
