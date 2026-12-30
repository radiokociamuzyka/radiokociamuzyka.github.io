# Proposal

## Why

The most playful part of the maker space site was its entrance: a cloud of emojis flying past
a card with a notice and three buttons that all say yes. Nobody ever walked through it.

## What Changes

- On a first visit a card tells what the site keeps in the browser and who else is asked for
  something, before a flying cloud of emojis, with the page tinted green behind it.
- Any of three buttons lets the visitor in. A changed notice is shown again.

From `LoadingScreen.vue`, `widgets/AcceptTermsAndPolicy.vue` and `assets/emojis.json`. Left
behind: the logo, the maker space's notice, its cookies, the question for notifications,
`TagCloud`, `marked` and `browserfs`.

Out of scope: terms of use and a privacy policy, which wait for Q4. The card informs, it does
not ask for a consent the site has no need of.

## Capabilities

### New Capabilities
- `entrance`: what a visitor meets first.

### Modified Capabilities

## Impact

The front page in both languages. The notice lives in `radiokociamuzyka/.github`.
