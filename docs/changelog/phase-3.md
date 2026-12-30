# Phase 3: the members' share

## 2026-12-30, the contact book

### Q4

> as for private github view i want place contact book with nicknames, places across the wan like opensource torrents own onboarding and other stuff like that, including manifests by each member that holds encryption keys for ssh personalized tunneling and stuff like wireguard toys (this is both proof-of-concept, prototype of first organization type in tristar of it's kind and MVP that is more bussiness acronym).

**Decision:** `.github-private` holds the contact book. A member is who has a manifest there, added
by themselves. Manifests hold public keys only, a private key never leaves its owner's machine.
Terms of use and the privacy policy are still to be written, before anyone but Sett joins.

### Q9

> as for private github view i want place contact book [...]

**Decision:** the private share is a view on GitHub for members, and this site takes nothing from it.

### PP1, asked for

> that naming `RKM_public` and other one... well, i am unsure honestly, does not fit i think and looks awful, but better ideas was not found in my head. does you have some ideas here?

Proposed as PP1 in `docs/devlog/PROPOSALS.md`, not decided.

## 2026-12-30, the names and the papers

### PP1

> hmmm... okidoki, rename it - that is piece of fine name for that there! `@rkm/on-air = repo "gh:radiokociamuzyka/.github"` and  `@rkm/off-air = repo "gh:radiokociamuzyka/.github-private"` looks solid yet remains not eighter too serious nor overthinked with specialistical namings.

**Decision:** both packages carry these names. This site installs only `@rkm/on-air`.

### The papers

> as for terms of use, privacy policy and other documents including copyright claims, legal notices, claim of branding, CLAs drafts and any other stuff i think we will propably use that `.github` repo. that "RKM" repo is more like open shared source of throught that propably will combine some functions we will gonna need later.

**Decision:** legal papers live in `radiokociamuzyka/.github`. RKM stays the open source of thought.
