# Design

## Decisions

- **The browser's own dialog.** It holds the keyboard inside, closes by Escape and lies above
  everything. Alternative: Bulma's modal, as before. Rejected: all of that would be written by hand.
- **Shown by a script.** Without scripts nothing is kept in the browser, so there is nothing to
  tell, and nobody is locked out.
- **The notice is rendered while the site is built**, not fetched and put into the page by the
  visitor's browser, which would trust whatever arrives.
- **The hash of the notice is what is remembered**, as the old code meant to do: another text,
  another hash, the card is shown again.
- **The cloud is some 80 lines of our own** instead of `TagCloud`; emojis are loaded only
  with the card.
- **Not on error pages.** Someone who got lost gets help first.
