# Phase 4: what is rescued from the maker space site

## 2026-12-30, the owner's inquiry

> Q4 has to wait for now and Q5 too ; merge more, bring ideas from "https://github.com/SilesiaMakerSpace" and all what can be resqued from that `https://github.com/SilesiaMakerSpace/FRONTEND-www.sms.ngo` - this one especially i want to canibalize, lots of awsome stuff i made there that was never used or even viewed by people that requested it from me. for that purpose we can adopt here openspec to take these functionalities in parts as feacher after feacher with excluded not our branding stuff that was never determnied by them. begin your act, rest can wait till later i think

**Decision:** Q4 and Q5 stay open and wait. "merge more" is read as: Cleo merges
finished, green pull requests into `dev/Cleo` and `development`, never into `main`.
OpenSpec is adopted (`openspec/PLAN.md`), one functionality is one change and one pull
request. Every commit of that frontend is Sett's, so the code may move under this
repository's license. Left behind: the maker space's name, logos, yellow branding,
texts, calendars and accounts.

## 2026-12-30, after the first release

> archive the OpenSpec changes and tag v0.6.18 release - also note that we need to bring it to be automated with workflow once we reach with loop into `main` branch and once it lands on branch `releasing` we want to deploy website. for testing in test-focused branch we should make some tests first. for that bouncy ascii one at error page make background black and gliched like CRT tv, letters to be green, heads duplicated horizontally so they slides from right to left and from left to right (switch it after each releasing so between each one next release we can tell that after refresh of that page here it is not same place). additionally add more error codes handling, instead of just code and short sentence place there image from api `https://http.cat/`, add link to that image's page to inform about source of it, add philosopical quote that fit's best to that error reason and let me see how it look then.

**Decision:** the four changes are archived and v0.6.18 is released. A merge into
`releasing` deploys the site, a merge into `main` tags and releases it. Pull requests into
`testing` run the page in a real browser. The error pages are the change
`add-crt-error-pages`; Sett looks at them before they travel on.

> alright then, so release happends around `releasing` branch and deployment happends now around `main` branch, right? small switch here solves that in my opinion. bring that into live production there, i love it! (yes, i saw that all XD)

**Decision:** the other way round than above: a merge into `releasing` tags and releases,
a merge into `main` deploys the site. The error pages are seen and go live as 0.7.0.
