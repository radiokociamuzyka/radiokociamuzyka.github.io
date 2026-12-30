# Proposal

## Why

The maker space site registered a service worker that was never written. A site made of plain
files is the easiest kind to keep for a visit without a network.

## What Changes

- Pages someone visited open again without a network. An address they never visited shows the
  front page they know.

From `src/registerServiceWorker.js`. Left behind: the package `register-service-worker`.

Out of scope: installing the site as an app, notifications, keeping the cat's model (3 MB).

## Capabilities

### New Capabilities
- `offline`: the site without a network.

### Modified Capabilities

## Impact

A new file `/sw.js` that every page registers.
