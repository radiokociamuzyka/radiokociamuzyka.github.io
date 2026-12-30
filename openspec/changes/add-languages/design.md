# Design

## Decisions

- **An address per language**, `/` and `/pl/`. Alternative: one page that swaps its words, as
  vue-i18n did. Rejected: it needs JavaScript, and a link to the Polish page could not be sent.
- **English stays at `/`**, so no address changes.
- **The dictionary is read while the site is built.** Nothing of it is loaded by the visitor.
- **A missing word stops the build.** Alternative: English in its place. Rejected: nobody would
  notice.
