# Phase 2: the watcher

## 2026-12-30, the answers in the issues

### Q2

> huh... let's do that Lean approach

**Decision:** once a day, JSON on the branch `data` of `radiokociamuzyka/.github`.
Written as pull request 2 there.

### Q3

> website can be rebuilded not daily but for example weekly or at least monthly
>
> that should depends on how many things brings us concerns related to dependabot, `npm audit`, security alerts or other like that
>
> data itself will be not stored directly here but in "https://github.com/radiokociamuzyka/.github" for shared toward open public and "https://github.com/radiokociamuzyka/.github-private" that will require be declared member of collective (federative share of checksums and links, nothing dangerous but requires agreement, terms of use, policies of privacy etc.)
>
> that two will be daily shedulded i think

**Decision:** the site is rebuilt once a week, and that run reports `npm audit`,
so its concerns are seen at the same rhythm. A fix that reaches `main` deploys at
once, as every push does. The data is collected daily: the public part in
`.github`, the members' part in `.github-private`, which is phase 3 and waits for Q4.
