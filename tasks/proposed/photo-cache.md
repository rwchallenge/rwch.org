# Recover import state safely

Status: Proposed
Priority: P2

## Why

Losing the cache can leave conflicting prepared files when the new bytes differ.

Start with [images.ts](../../scripts/images.ts).

## Open questions

How should the owner resolve conflicts without losing edits?

## Acceptance

Use temporary fixtures for missing cache, matching bytes, changed output and independently edited targets. Verify originals stay intact.
