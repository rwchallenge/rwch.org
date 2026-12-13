# ADR-002 — Prepare JPEGs before committing

Status: Accepted

Evidence: [modernization rollout](../../tasks/archive/2026-12-12-astro-modernization.md).

## Context

Large camera files made clones and repeated local processing expensive.
Contributors need a site build that works without the private archive.

## Decision

Track bounded JPEGs under src/content. Preserve camera sources separately.
Use [incremental import](../../scripts/images.ts) and let Astro produce the
final assets. Apply [repository checks](../../scripts/check-photos.ts).

## Alternatives and consequences

Importing full originals on every build repeats work. Committing generated
variants couples content to build output. The chosen split requires a separate
backup, manual metadata review and deliberate handling of cache conflicts.

## Verify

Run the [importer test](../../scripts/images.test.ts) with `npm test`, check
staged photos and compare cold and warm builds. See [photos](../images.md).
