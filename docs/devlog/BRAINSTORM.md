# BRAINSTORM: open questions

Questions for the owner, `## Q<n>. <title>`, each with a *Lean:* (what the
agent would pick). Answer in [ORDERS.md](ORDERS.md) or in the chat.

Q1 was answered (changelog phase 0).

## Q2. Where does the watcher keep its data, and how often does it run?

The GitHub events API only looks back a limited window, so history exists only
if the watcher keeps it. A commit per run on the default branch of `.github`
would bury its history.

*Lean:* once a day, JSON on a separate `data` branch of
`radiokociamuzyka/.github`, read here through `raw.githubusercontent.com`.

## Q3. What rebuilds the site when the data changes?

A workflow's own `GITHUB_TOKEN` cannot start a workflow in another repository.
Either this repository rebuilds on its own schedule, or `.github` triggers it
with a token kept as a secret.

*Lean:* its own daily schedule in `astro.yml`, an hour after the watcher; no
secret to look after.
