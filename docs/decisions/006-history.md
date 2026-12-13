# ADR-006 — Keep original photos out of reachable project history

Status: Completed on 2026-12-12

Evidence: [Cleanup record](../../tasks/archive/2026-12-12-git-image-history-cleanup.md).

## Context

Deleting large files from the tip left earlier objects reachable. New clones
still fetched history containing camera originals.

## Decision

The owner authorized a reviewed history replacement with independent backups,
a verified tip tree and an exact lease. That check allowed the replacement
only while the remote branch still pointed to the previously reviewed commit.
Keep [prepared inputs](002-images.md)
and the tracked-photo check. This record grants no future rewrite permission.

## Alternatives and consequences

A deletion commit preserves old IDs but retains those objects. Rewriting
changed IDs and required reference updates. Older clones and external refs
may retain originals. Avoid merging pre-cleanup history back into the project.

## Verify

Use a fresh clone to check current refs, photo checks and blame references.
Consult the archived evidence for prior IDs and measurements. Ask the owner
for recovery information if needed.
