# Proposal

## Why

The page of an unknown address says "404" and nothing else. The maker space site had a 3D
scene drawn in letters, a ball bouncing on a plane, that no page ever used.

## What Changes

- Behind the 404 page the cat bounces, drawn in letters.
- The page says what happened and leads back to the front page.

From `src/assets/3d-model-display/main.js`, itself three.js' example of the ASCII effect. Kept:
the letters, the lights, the bounce. Left behind: the ball and the plane, the cat takes
their place; turning the scene by hand, since the cat stands behind the text.

Out of scope: letters on other pages.

## Capabilities

### New Capabilities
- `lost-page`: what a visitor finds at an address that does not exist.

### Modified Capabilities

## Impact

The 404 page and the cat's scene, which gets a second way of being drawn.
