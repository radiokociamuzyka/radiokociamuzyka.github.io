# Design

## Decisions

- **The watcher's data, read while the site is built.** Alternative: GitHub's API, as the feed
  does. Rejected: it has a limit of requests, and it does not remember events for long.
- **No data stops the build.** Alternative: a page without repositories. Rejected: the last
  good page stays online when a build stops, an empty one would replace it.
- **All repositories are in the page; tabs and search only hide.** So the list is complete
  without JavaScript and for search engines.
- **A small script, no Vue.** What is shown follows from the tab and the text, nothing else.
- **GitHub's sentence stays**, as a quotation under the hero: it was the page until now.

## Risks

The figures are as old as the last build: a week at most, with the weekly rebuild.
