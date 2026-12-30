# devlog

The talk between the owner and the agents, and the plan it produces, in the
standard look of a BOS project.

| File | What it holds | Who writes it |
| ---- | ------------- | ------------- |
| `VISION.md` | why the project exists, its principles, the idea of each phase | agents, from the owner's words |
| `ROADMAP.md` | milestones and phases on the version scale | agents, from the owner's words |
| `TODO.md` | the checklist: `## Phase <n>: <title>`, then `- [ ]` / `- [x]` items | agents tick items in the commit that finishes them |
| `BRAINSTORM.md` | open questions `## Q<n>. <title>`, each with a *Lean:* | agents ask, the owner decides |
| `ORDERS.md` | the owner's answers, below its `---` | **owner**; agents empty it |
| `INQUIRIES.md` | the owner's requests in their own words, below its `---` | **owner**; agents empty it |
| `REQUESTS.md` | `RR<n>`: work only the owner can do, with *Why:* and *How:* | agents ask, the owner reports |
| `PROPOSALS.md` | ideas for debate `PP<n>` | anyone proposes, the owner decides |
| `STATE.md` | where the project stands; made by `task devlog:state`, not in git | the BOS core |

The owner's words move word for word into `docs/changelog/phase-<n>.md`, with
a **Decision:**, and leave the file they were written in. Numbers `Q<n>`,
`PP<n>` and `RR<n>` are given once and never reused. A question is never settled
in code before the owner answers it.

Milestones, phases, `Q<n>`, `PP<n>` and `RR<n>` are on GitHub too, as milestones
and issues: `task github:devlog`, and `devlog.yml` on every push to
`development`. The markdown stays the source.

## Where a thing goes

- **Work to do** is an issue, and it hangs under its phase: a line of `TODO.md` that names
  `Q<n>`, `PP<n>`, `RR<n>` or `#<n>` makes that issue a sub-issue of the phase. So the list to
  look at is the phases, `is:open label:phase`.
- **A bug or a request** from anyone comes by a form of `radiokociamuzyka/.github`. Once taken, a
  line of `TODO.md` names it.
- **Talk, ideas and questions of visitors** go to Discussions. An idea becomes an issue only when
  it is decided to be built.
- **News** is the release: it opens its own discussion in Announcements. Nothing else posts there.

Agents open no issue for what a line of `TODO.md` can hold.
