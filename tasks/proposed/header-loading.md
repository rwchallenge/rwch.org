# Measure header hydration cost

Status: Proposed
Priority: P3

## Why

Both header variants hydrate on load even when one is hidden.

Start with [BaseLayout.astro](../../src/layouts/BaseLayout.astro).

## Open questions

Does the measured startup cost justify changing the rendering boundary?

## Acceptance

Compare transferred JS, interaction readiness and keyboard use on both sides of 860 px before and after any change.
