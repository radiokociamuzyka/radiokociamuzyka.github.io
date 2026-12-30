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

## 2026-12-30, the old frontend brought in

> now back to our website: i brought old parts from that project i mentioned earlier, it all has to be first commited as in my dev branch commit-per-file-allchanges and then when it will be PRed into your dev branch you will merge it, deconstruct it in separed PR branch of feachering the plan inside openspec concepts (btw init openspec if you does not harvest yet full potential of it here). after we bring that procedures that leads us into `development` only then we create all identified issue we can spot as single topic there, then PRs with own branches etc. after all merge all that will be required, next one time you stops i want you to notice me that something hangs in there. all required questions included. goodluck and have a fun! (PS: old files i now gives you has to be rewritten and both base code we have here and that canibalise has to bring unified approach, for more reference look at "/home/sarverott/__WORKSHOP/forge/silesiamakerspace/FRONTEND-www.sms.ngo" where i place local clone of it). thanks in advance

**Decision:** the files came in on `dev/Sett`, one commit each. Five OpenSpec changes hold the
plan. The one approach is Astro with small scripts, Vue leaves. Every topic gets an issue once
the plan stands on `development`. "merge all that will be required" is read as: up to
`development`; `releasing` and `main` wait for a word.

**Built:** issues #55 to #62 and #64, each by a pull request of its own (#65 to #73).
`add-embeds` (#63) waits for Q7 and keeps the last five old files. `vue` and `browserfs` left
`package.json`. "Sign up" and "Log in" are closed: radiokociamuzyka.pl is not registered (Q8).
The four finished changes wait in `openspec/changes/` for Sett's word to archive them.

## 2026-12-30, the second round goes live

> bring it to the public view of WAN as static deployed page in the wild for that woderful experience of enjoying it be alive in live production online... it means sure, take `development` through whole loop. as for now there are lot of issues and i'm thinking about bringing devlog refs, feacher notices, random requests, bug raports, etc. to be linked as some packed grouping thingies like subissues or something that we can do with that in this style there. can we bring maybe something into discussions area? further noise over there can lead us toward chaos, halucinations, madness and existentional exhaustion of mental powers...

**Decision:** released as 0.8.0. Issues hang under their phase, forms take bugs and requests,
Discussions take the talk and one announcement per release (`docs/devlog/README.md`, "Where a
thing goes").
