# Design

## Decisions

- **The icons are fetched while the site is built** and put into the page. Alternative: the
  visitor's browser asks each site, as before. Rejected: every place would learn of every visit.
- **An icon that does not come becomes a letter.** The build does not stop for an ornament.
- **Places are data**, `src/data/places.json`.
- **The filters are CSS**: grey, sepia, then turned to one hue, with hard contrast. Pointing at
  an icon gives its own colours back.
