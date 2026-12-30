# Proposal

## Why

On a phone the burger of the navigation bar does nothing: Bulma draws it, and no script was
ever written to open it. Everything but the logo is out of reach there. The maker space site
had a burger that opened a menu written as data.

## What Changes

- The burger opens a menu with every link of the navigation bar and the theme button.
- The links are written once, as data, for the bar and the menu.

From `src/components/head-navbar/NavbarBurger.vue` and `NavbarBurgerModal.vue`. Left behind:
the yellow burger and the example sections.

Out of scope: new pages. Links that lead nowhere yet stay shown as they are in the bar.

## Capabilities

### New Capabilities
- `navigation`: the site's links, on every width of screen.

### Modified Capabilities

## Impact

The navigation bar. No new dependency.
