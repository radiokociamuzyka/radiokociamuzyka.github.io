# REQUESTS: requirement requests to the owner

Work on the owner's side that the agents need done, each as
`## RR<n>. <title>` with *Why:* and *How:*. The owner reports below the line,
or in the chat; the report then moves word for word into the changelog.

## RR1. The stations brought level with main

*Why:* `development`, `revision`, `testing` and `releasing` on GitHub are 28
commits behind `main` with nothing of their own. Dependabot and pull requests
into `development` would start from that old state.

*How:* for each of the four,
`git push origin origin/main:refs/heads/<station>` (a fast-forward).

---
