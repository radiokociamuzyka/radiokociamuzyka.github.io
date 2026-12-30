# Proposal

## Why

The site is there to display the organization's repositories, and its front page shows a random
sentence of GitHub's. The maker space site had the parts of a front page, never filled: a
hero, a row of figures, a panel with tabs and a search field, a footer with licenses. The
watcher now collects what they can show.

## What Changes

- The front page opens with the organization's name and description.
- A row of figures: repositories, own work, forks, events of the last 30 days.
- A panel of all repositories, with tabs and a search field.
- A footer with the author, the license and the source, on every page.

From `src/views/Header_TopHat.vue`, `Aside_LeftPanel.vue`, `Footer_BottomLinks.vue` and
`src/components/mainspace/StatsSection.vue`. Left behind: the maker space's name and yellow,
the tabs "Public" and "Private" (everything here is public), Bulma's example texts.

Out of scope: a page per repository, and who did what: the figures count events and name nobody.

## Capabilities

### New Capabilities
- `repositories`: what the organization makes, found at a glance.

### Modified Capabilities

## Impact

The build reads `repos.json` and `events/` of the branch `data` of `radiokociamuzyka/.github`.
