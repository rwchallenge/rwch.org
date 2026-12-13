# Assist manual photo privacy checks

Status: Proposed
Priority: P2

## Why

Small upright files can retain private metadata. Publication approval is manual.

Start with [check-photos.ts](../../scripts/check-photos.ts).

## Open questions

Which tags should warn or block, and should removal be opt-in?

## Acceptance

Test synthetic JPEGs with and without metadata. Preserve orientation, never log private values and keep final approval with the owner.
