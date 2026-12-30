# Design

## Decisions

- **The network first, the kept copy when it fails**, for pages. Alternative: the copy first,
  which is faster. Rejected: visitors would see last week's figures, and a mistake in a release
  would stay with them.
- **The copy first for files whose name holds a hash**: they never change.
- **Written by hand**, some 40 lines. Alternative: Workbox. Rejected: more to keep up to date
  than what it saves.
- **Only this site's own files.** What other sites send is not kept.

## Risks

A broken service worker outlives the release that brought it. Since pages come from the
network first, the next release reaches everyone who is online.
