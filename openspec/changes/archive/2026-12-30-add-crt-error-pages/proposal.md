# Proposal

## Why

The 404 page works and says little. Sett wants it to feel like an old broken television, to
answer for more errors than one, and to show at a glance that a new release is online.

## What Changes

- The background is a black screen of an old television, with lines, a rolling band and
  glitches; the letters are green.
- The cat is a whole row of cats, sliding sideways. Each release turns the way they slide.
- 16 error codes have a page: the picture of the code from http.cat with a link to its page
  there, what the code means, and a quotation that fits.

From `src/assets/3d-model-display/main.js`, as `add-ascii-cat` before it; nothing more of it is
left behind. The rest is new.

Out of scope: having GitHub Pages answer with these codes. It only ever answers 404 by itself;
the other pages are there to be linked to.

## Capabilities

### New Capabilities

### Modified Capabilities
- `lost-page`: the screen, the row of cats, the picture, the quotation, the other codes.
- `theme`: the error pages are always dark.

## Impact

The 404 page, new addresses `/error/<code>/`, the cat's scene, the page shell. A new third
party: http.cat, asked for its picture on the error pages only.
