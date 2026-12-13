# Check generated links and year rollover

Status: Proposed
Priority: P2

## Why

The current verifier misses broken internal destinations, refresh targets and invalid displayed dates.

Start with [verify.ts](../../scripts/verify.ts).

## Open questions

How should static files, external links and intentional exceptions be handled?

## Acceptance

Exercise a missing current year, all three redirects, bad internal links, Invalid Date and valid pages with local fixtures.
