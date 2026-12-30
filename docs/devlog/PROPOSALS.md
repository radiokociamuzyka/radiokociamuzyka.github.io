# PROPOSALS: ideas for debate

Ideas anyone may propose, `## PP<n>. <title>`. The owner decides them in
[ORDERS.md](ORDERS.md). Numbers are given once and never reused.

PP1 was decided (changelog phase 3).

## PP2. What `test/*`, `review/*` and `release/*` do

The names are reserved by the rules on GitHub. Two ways to fill them:

- **Checks with those names** (what the agent would pick). They run by themselves on the pull
  request of their station and take no merge of their own:
  - into `testing`: `test/firefox`, `test/webkit`, `test/chromium`, a phone's size
  - into `revision`, each only when its files changed: `review/security` (packages, workflows,
    scripts), `review/markdown`, `review/commits`
  - into `releasing`: `release/seo-inquiry` (titles, descriptions, sitemap, links). After the
    release: `release/notify-mails`, though whoever watches the repository's releases gets a mail
    from GitHub already, and a list of addresses of our own is data about people.
- **Branches with those names**, one per target. Every round is then merged into each of them and
  back, about ten more pull requests per release.
