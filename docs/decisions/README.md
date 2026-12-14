# Architecture decisions

Recorded on 2026-12-13. These short records describe current practice and
past actions. Dates in linked task names identify archived work. Where
a discussion was never recorded, alternatives describe trade-offs inferred
from implementation. Historical measurements stay in the original task.

| Record                                        | Revisit when                                      |
| --------------------------------------------- | ------------------------------------------------- |
| [001 — Static generation](001-static.md)      | A feature needs request-time data or new hosting  |
| [002 — Prepared photos](002-images.md)        | Media limits, storage or build performance change |
| [003 — Native TypeScript](003-typescript.md)  | Node support or tooling execution changes         |
| [004 — Selective hydration](004-hydration.md) | Interactive boundaries or initial JS change       |
| [005 — Coding style](005-style.md)            | Formatting or lint policies change                |
| [006 — Git photo history](006-history.md)     | Recovery or a history migration is proposed       |

Use Proposed for an open choice, Accepted for an approved decision, In use
for observed practice (qualify reconstructed history), Completed for a dated
one-time action and Superseded for a replaced decision.

For a replacement add a new numbered record with context, decision,
alternatives, consequences, evidence and verification. Mark it Proposed until
the owner accepts it. Link back to the earlier record and mark that record
Superseded with a link forward. Preserve the original decision and its date.
No superseded pair is recorded yet.
