# Generate year links from annual data

Status: Proposed
Priority: P2

## Why

Desktop and mobile menus duplicate the year list. The build clock can advance before new content exists.

Compare [NavAction.tsx](../../src/components/Header/NavAction.tsx) with the
[build-time redirect](../../src/pages/actions/index.astro).

## Open questions

What should the current-year link show before the first approved event?

## Acceptance

Rehearse a new year and a missing year. Compare both menus, their labels, the home list and the refresh target.
