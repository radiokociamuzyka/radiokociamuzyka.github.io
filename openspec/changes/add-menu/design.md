# Design

## Decisions

- **The browser's own popover** opens the menu. Alternative: Bulma's modal driven by Vue, as
  before. Rejected: the popover needs no script, closes by Escape and by a click outside, and
  lies above everything by itself.
- **Links as data** in `src/data/menu.json`, the shape of the old `menuLister`: sections with a
  label and a list. Alternative: the links twice in the markup. Rejected: they would drift.
- **"Report an issue" gets its address**, the issues of this repository. "Contact" has none
  that is known, so it stays without one.
