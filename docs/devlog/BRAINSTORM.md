# BRAINSTORM: open questions

Questions for the owner, `## Q<n>. <title>`, each with a *Lean:* (what the
agent would pick). Answer in [ORDERS.md](ORDERS.md) or in the chat.

Q1 was answered (changelog phase 0), Q2-Q3 (changelog phase 2).
Q4 and Q5 wait, on Sett's word (2026-12-30).

## Q4. What does the members' share hold, and who is a member?

"Federative share of checksums and links": of what (releases, media, repositories,
other people's mirrors), and does each member only read it or also add to it?
`radiokociamuzyka/.github-private` exists and is empty, and the organization has one
member. Its terms of use and privacy policy depend on the answer, because a list of
members and what they share is data about people.

*Lean:* begin with checksums and links of the organization's own releases and media.
A member is someone invited to the organization on GitHub who agreed to the terms by
a pull request adding their own line to a members file. Members read; adding comes later.

## Q5. How do other people's contributions come in?

Under CC BY-NC-SA alone, a contribution of someone else binds Sett too, so ads next
to it could break its non-commercial part (changelog phase 0, Q1).

*Lean:* a sentence in CONTRIBUTING: who contributes keeps their rights, and lets Sett
use the contribution on any terms, commercially too.

## Q6. Which accounts does Radio Kocia Muzyka have, and how can it be reached?

The icons in the footer lead to GitHub, the documentation, Hugging Face and the feed, the only
places the agents know. "Contact" in the menu has no address.

*Lean:* a list of addresses in the chat is enough, each becomes one line of
`src/data/places.json`.

## Q7. What should the frames for other sites show?

The code for posts, films and a calendar put together from several was rescued as a plan
(`add-embeds`). There is nothing of Radio Kocia Muzyka to put into it yet.

*Lean:* begin with a calendar, if the collective has one: its public address is enough.

## Q8. Is radiokociamuzyka.pl to be registered, and where do three links lead?

"Sign up" and "Log in" led to radiokociamuzyka.pl, a domain nobody owns: whoever buys it
could collect passwords there. "About" and "Questboard" lead back to the front page.

*Lean:* the two buttons stay closed until the domain is Sett's. "About" leads to the
documentation's page about the collective once RKM publishes it, "Questboard" to the board of
the organization on GitHub once that is public.

## Q9. What should RKM_private give to a public website?

Sett listed `radiokociamuzyka/.github-private` as an optional package. Its repository is empty,
and `npm ci` stops on it. Whatever a public site is built with can end up in its pages.

*Lean:* not on this site. What members share gets a page behind a login or a repository
only they can read, when Q4 is answered.

## Q10. May the long-lived branches be protected from being deleted?

GitHub deletes a branch once its pull request is merged. In the round of 0.7.0 it deleted
`development`, `revision`, `testing`, `releasing` and `dev/Cleo`, and moved a pull request of
dependabot to `main`. Cleo puts them back after every merge.

*Lean:* a ruleset that forbids deleting those five and `dev/Sett`. Topic branches are still
deleted by themselves.
