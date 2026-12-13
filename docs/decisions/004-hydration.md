# ADR-004 — Hydrate interactive regions selectively

Status: In use

Evidence: [modernization](../../tasks/archive/2026-12-12-astro-modernization.md).

## Context

Most information is static. Navigation, donation controls, FAQs and galleries
need browser interaction at different times.

## Decision

Keep static links and markup when sufficient. Hydrate immediate controls
on load and defer below-the-fold interaction until visible. Check the
[frontend examples](../frontend.md) before changing a boundary.

## Alternatives and consequences

Hydrating everything early simplifies scheduling but increases startup work.
Deferring everything risks inactive initial controls. Visible islands require
usable initial markup and testing at scroll time.

## Verify

Compare transferred JS for the same route and viewport. Test keyboard
navigation before and after scrolling to [Carousel](../../src/components/Carousel.tsx).
