# Proposal

## Why

The collective speaks Polish, its description is Polish, and the site around it is English
only. The maker space site was meant to take its dictionaries from the organization's
`.github` repository, so every site of the organization would say the same thing.

## What Changes

- The front page exists in English and in Polish, with a link between them.
- The words come from `radiokociamuzyka/.github`, installed as the package `@rkm/on-air`.

From `src/locales.js`. Left behind: `vue-i18n` and the maker space's dictionaries.

Out of scope: the error pages with their quotations, descriptions written on GitHub, more
languages, guessing the visitor's language.

## Capabilities

### New Capabilities
- `languages`: the site in English and in Polish.

### Modified Capabilities

## Impact

A new address `/pl/`; the menu, front page and footer take their words from a dictionary. The
package `@rkm/on-air` is pinned by the lock file: new words need `npm update @rkm/on-air`.
