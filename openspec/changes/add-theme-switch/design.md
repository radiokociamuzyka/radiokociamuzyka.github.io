# Design

## Decisions

- **Dark stays the default.** Alternative: the system's setting. Rejected for now: dark is how
  the site was made to look, and changing that is Sett's call.
- **Kept in the browser's local storage.** Alternative: a cookie, as before. Rejected: a cookie
  travels to the server with every request, and nobody there reads it.
- **Applied in the head, before anything is painted**, so a light page does not flash dark.
- **A small script, no Vue.** There is one bit of state and the document already holds it.
