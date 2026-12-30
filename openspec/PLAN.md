# Plan: what is rescued from FRONTEND-www.sms.ngo

Source: <https://github.com/SilesiaMakerSpace/FRONTEND-www.sms.ngo> at `0540b8b`, written by
Sett alone. Progress is not repeated here: `task specs` lists the open changes.

## How a change travels

1. A topic branch brings the change (`openspec/changes/<name>/`) together with its code, in
   one pull request.
2. Once merged and seen by Sett it is archived (`npx openspec archive <name>`), which moves
   its requirements into `openspec/specs/`.

## The order

| Change (archived 2026-12-30) | What is rescued | From |
| --- | --- | --- |
| `add-theme-switch` | the sun and moon button, remembered | `ThemeButton.vue`, `icons/moon.vue`, `icons/sun.vue` |
| `add-menu` | the burger that opens a menu written as data | `head-navbar/NavbarBurger.vue`, `NavbarBurgerModal.vue` |
| `add-repository-panel` | the panel with tabs and search, hero, row of figures, footer with licenses | `Aside_LeftPanel.vue`, `Header_TopHat.vue`, `StatsSection.vue`, `Footer_BottomLinks.vue` |
| `add-ascii-cat` | the 3D scene drawn in letters | `assets/3d-model-display/main.js` |
| `add-crt-error-pages` | the same scene, on an old television | |

## Next, from the files Sett brought on 2026-12-30

Each change removes the old files it takes; when none is left, the exceptions in `biome.json` go too.

| Change | What is rescued | From |
| --- | --- | --- |
| `add-languages` | dictionaries kept in one shared repository, `@rkm/on-air` | `locales.js` |
| `add-entrance-gate` | the emoji cloud, the three ways to say yes, the page tinted behind it, a new yes when the text's hash changes | `LoadingScreen.vue`, `AcceptTermsAndPolicy.vue`, `emojis.json` |
| `add-place-icons` | favicons as pixelated icons, coloured by CSS filters | `soc-med/SocMedIcon.vue` |
| `add-offline` | the page kept for a visit without a network | `registerServiceWorker.js` |
| `add-embeds`, waits for Q7 | posts, films and a calendar put together from several, in the page's theme | `TwitterPosting.vue`, `FacebookReels.vue`, `GoogleCalendar*.vue`, `Callendarium.vue` |

One approach for both sides: Astro components and small scripts. Vue, its router and vue-i18n
do not come along, and `vue` leaves `package.json`: no part of the site keeps enough state in
the browser to need it.

## Left behind

The name, logos and yellow of the maker space, its texts and accounts, `clientjs`
fingerprinting, the reCAPTCHA key, notifications asked for on the first visit, and the
views that were only Bulma's examples (`AboutSection`, `PresentationSection`, `RevievsSection`,
`Aside_RightPanel`), empty files (`UserAuthGate`, `CookieClausule`, `LogoTest`) and the shell around
them (`App.vue`, `main.js`, the router, `_Combainer`), whose work Astro does. `jsOTP`, `opentimestamps` and `isomorphic-git` were
listed as dependencies and never used: ideas for phase 3, no code to rescue. `makers-app`
and `sms-street-sign` hold nothing for a website; `CLA.md` of `sms.ngo_project-template`
is worth reading when Q5 is taken.
