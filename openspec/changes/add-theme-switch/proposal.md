# Proposal

## Why

The page is dark for everyone. Sett had built a sun and moon button for the maker space site,
and it never reached a visitor.

## What Changes

- A button in the navigation bar turns the page light or dark, and the choice is remembered.

From `src/components/ThemeButton.vue`, `icons/moon.vue` and `icons/sun.vue`. Left behind: the
cookie. The old button only saved the choice when a cookie was there already, and nothing ever
made one, so every visit began dark.

Out of scope: following the system's setting, and colours other than Bulma's two themes.

## Capabilities

### New Capabilities
- `theme`: the page in light or dark, as the visitor chose.

### Modified Capabilities

## Impact

The page's head and the navigation bar. No new dependency.
