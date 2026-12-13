# Validate and display event dates consistently

Status: Proposed
Priority: P2

## Why

The schema accepts invalid strings and the build environment can change the displayed day.

Start with [content.config.ts](../../src/content.config.ts).

## Open questions

Which time zone and public format should be authoritative?

## Acceptance

Compare a date-only value in Moscow and Los Angeles, a missing end, an empty end and an invalid date. Check cards and details.
