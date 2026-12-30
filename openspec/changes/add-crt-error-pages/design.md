# Design

## Decisions

- **The pictures are loaded from http.cat**, as Sett asked, and the rule in
  `openspec/config.yaml` names it. Alternative: copies in the media container. Rejected: they
  are not ours to spread, and the link to the source would be all that is left of them.
- **The way the cats slide follows the number of merges on `releasing`**, counted while the
  site is built: each release adds one, the weekly rebuild none. Alternative: the version.
  Rejected: every commit raises it, so two releases in a row could both be even.
- **One loaded model, copied in the scene.** The copies share its shape and colours.
- **The screen is CSS over the letters**, not a pass of the renderer: the letters are text.
- **Flicker stays faint and slow.** Nothing flashes more than three times a second, the limit
  of WCAG 2.3.1.
- **Error pages are always dark**: a green screen is black, and the pictures are too.
- **Quotations carry their author and work**, and were compared with the published text.
