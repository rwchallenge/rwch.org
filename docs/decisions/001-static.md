# ADR-001 — Generate public pages at build time

Status: In use (reconstructed)

Evidence: [Routes](../../src/pages) and [build configuration](../../astro.config.ts). Original date unknown.

## Context

The founder maintains a public site whose content already lives in files.
The owner reports manual delivery of dist.

## Decision

Keep [Astro pages](../../src/pages) and collection routes static. Generate
metadata and a sitemap during the build. Keep PHP notifications at the
[hosting boundary](../deployment.md).

## Alternatives and consequences

Request-time rendering could serve live changes but would require a runtime
and a different release process. Static output needs a rebuild for content
and year changes. A missing year can leave a redirect with no destination.

## Verify

Build a clean checkout. Follow the [route table](../architecture.md#public-routes)
and inspect the three refresh pages as well as running `npm run verify`.
