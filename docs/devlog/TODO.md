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
- [x] A merge into `releasing` tags and releases, a merge into `main` deploys the site
- [x] The page tested in a browser before it enters `testing`
- [x] `robots.txt`, `llms.txt`, a sitemap, and a feed that pages announce (#57)
- [x] The minor version raised by itself when a round enters `revision` (#64)
- [x] Dependabot's group update, with Biome 2.6 set up for it (#58)
- [x] Issues grouped under their phase, talk and release news in Discussions
- [x] The long-lived branches protected, every other one deleted once merged (Q10)
- [ ] More systems and browsers, conditional reviews, steps around a release (PP2)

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

- [x] What it holds and who is a member (Q4)
- [x] Nothing of it on this site (Q9)
- [x] The first draft of the contact book: a manifest per member, places, tunnels
- [x] `@rkm/on-air` and `@rkm/off-air`, the shared repositories as packages (PP1)
- [ ] In `radiokociamuzyka/.github`: terms of use, privacy policy, the agreement of a member, legal and
  copyright notices, the claim of the branding, drafts of CLAs (Q5)
- [ ] `radiokociamuzyka/.github-private`, its data refreshed daily

## Phase 4: rescued from the maker space site

One functionality is one OpenSpec change; the order and the sources: [openspec/PLAN.md](../../openspec/PLAN.md).

- [x] OpenSpec adopted, the plan of the rescue
- [x] `add-theme-switch`: light and dark, remembered
- [x] `add-menu`: the burger opens a menu written as data
- [x] `add-repository-panel`: the organization's repositories, filtered and searched, with figures
- [x] `add-ascii-cat`: the cat in letters on the 404 page
- [x] `add-crt-error-pages`: error codes with http.cat's pictures and a quotation, the cats on an old green screen
- [x] The old frontend brought in file by file (`dev/Sett`), sorted into changes
- [x] The base and the brought files on one approach: leftovers, unused packages, Bulma from the package (#55)
- [x] Links that lead nowhere closed (#56), until Q8 is answered
- [x] `add-languages`: English and Polish, the words from `@rkm/on-air` (#59)
- [x] `add-entrance-gate`: the emoji cloud and a notice on the first visit (#60)
- [x] `add-place-icons`: pixelated icons of the collective's other places (#61), more of them with Q6
- [x] `add-offline`: visited pages without a network (#62)
- [ ] `add-embeds`: posts, films and a calendar, loaded on request (#63, Q7)
