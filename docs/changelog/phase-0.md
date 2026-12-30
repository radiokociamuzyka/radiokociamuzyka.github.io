# Phase 0: BOS

## 2026-12-30, the owner's inquiry

> hi there Cleo! look around here and bring that place BOS with some usually used by us stuff into repos like that. that one here can relay on stuff we will be use in "https://github.com/radiokociamuzyka/.github" where propably we will plant shedulded gitrecon watcher and some other like that automations.

**Decision:** this repository gets the anatomy, loop, hooks, checks and devlog
used in save-my-chat. The watcher is planned as phase 1; nothing was changed in
`radiokociamuzyka/.github`.

## 2026-12-30, the owner's answer and the next inquiry

> yes please, add yourself to list of authors. also merge all opened PRs, disable old hooks like `git add .` and then begin commit-per-change actions. after that you can attache to this repo `CC-NA-SA-4.0` license and reviwe old background 3d model mechanics with three.js (remeber that this already lands as PR-per-feacher). all milestones should be also milestones on github, all Qs and other like that shall receive related to them issues that points them out in repo and all that we already done before.

**Decision:** Cleo is in `.github/AUTHORS`; the hooks are replaced; one change
is one commit and one feature is one pull request; the devlog is mirrored on
GitHub. "reviwe" is read as *revive*: phase 1 brings the cat back.

### Q1

> after that you can attache to this repo `CC-NA-SA-4.0` license

**Decision:** CC BY-NC-SA 4.0. Creative Commons has no license called
`CC-NA-SA-4.0`; NA is read as NC (non-commercial), and every 4.0 license with
those parts carries BY (attribution).

### RR1

> also merge all opened PRs

**Decision:** Sett opened pull requests 2-5, `main` into `development`,
`releasing`, `testing` and `revision`; Cleo merged them on 2026-12-30. The four
stations hold the same files as `main`.

## 2026-12-30, the comments on issues and pull requests

> I think you can bring answers for Qs from issue's comments. in PRs are some extensive inquiries. grab them into devlog docs, then after PR merging into PRs (pullrequest-o-ception) act as they were there written as usual... wait, we couple times does it like that before, so you should know what to do. rest repos leave for now, we will talk about them later.

**Decision:** the comments are below and in the changelogs of phases 1 and 2.
Pull requests 14 and 15 were merged into `dev/Cleo` (pull request 6). The other
repositories wait.

### Q1

On pull request 14:

> i misspel that... but well... let's make it `CC BY-NC-SA 4.0` instead of `CC BY-SA 4.0`.
>
> does ads by author and owner of rights violate that license? ergo: if i demand info that i am author, request same license in further variations and mark that earning on that is forbidden i still can place lawful ads traffic tagging that besides proper SEO can lead to residual commercialization as a side effect that i cannot entirely avoid in some point is ok? i am not sure where are boundries of it and how am I obligated by that.

**Decision:** CC BY-NC-SA 4.0 confirmed. On the ads, as an agent reads the text
(not a lawyer's advice):

- The license binds those who receive the work, not the one who grants it. The
  owner of the rights may earn on their own work, with ads or otherwise, and may
  offer it under other terms too (LICENSE, section 6.c).
- The boundary is other people's work. A contribution that comes in under
  BY-NC-SA binds Sett like anyone else, and ads next to it may then be
  commercial use. That is Q5.
- Others may not earn on it. "NonCommercial" (1.k) means not primarily intended
  for commercial advantage; whether ads on someone's copy cross that line is not
  settled by the text.
- Two rules besides the license: GitHub Pages is not for a site whose focus is
  advertising or commercial transactions (GitHub's acceptable use policies and
  Pages limits), and ad or tracking tags in the EU need the visitor's consent first.

## 2026-12-30, the merges

> yep, merge them all mentioned by you there, for huggingface bucket access you can just read it there, as for writing i will take stuff into there for you, but for future needs we will aventuly will have bring first draft of `.env.example` file

**Decision:** pull requests 23, 22 and 17 merged into `dev/Cleo`, 6 into
`development`, and the watcher (pull request 2 of `radiokociamuzyka/.github`) into
`main` there. Agents read the media container; writing to it is Sett's (RR2). A first
draft of `.env.example` comes as its own pull request.

## 2026-12-30, the rules of the branches

### Q10

> yes remove-all besided excluded list i want too, but more like all these with `dev/*` that have be nickname we can recognise as identity, `test/*` that will be all supported os and architectures or browsers or something, `review/*` with separed conditional security inspection or markdown linting or commits inspection that depends if it is required... maybe `release/seo-inquiry`? or `release/notify-mails`? i don't know about that last one, but rest including no more than single point of `main` to maintain the loop integrity for sure will sound like that or similar... but rules, rulesets and policy or protections of branches you can configure already.

**Decision:** four rulesets. The stations, `main` and the four families of names cannot be deleted or
rewritten; only owners make new branches in those families; `main`, `development`, `testing` and
`releasing` take only green pull requests. `revision` takes pushes, since the workflow raises the
version there. Every other branch is deleted once merged, 30 old ones were deleted today. What
runs under `test/*`, `review/*` and `release/*` is PP2.

### PP2

Asked: "Shall I build PP2 as checks, without the mails?"

> yes, ofcourse. proceede

**Decision:** checks, not branches, and no mails. Into `revision`: `review/security` (packages with
a new serious hole, the workflows by zizmor), `review/markdown`, `review/commits`. Into `testing`:
`test/chromium`, `test/firefox`, `test/webkit`, `test/phone`. Into `releasing`:
`release/seo-inquiry`. The rehearsal found a page that was not kept for offline when it was opened
while the worker was being installed, and an English title on the Polish page; both are repaired.
