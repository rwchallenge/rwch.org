# Task plans

Open the handoff first when resuming work. The plan owns the current stage,
approvals, open questions and next action. Keep one row per task.
Follow [owner approvals](../CONTRIBUTING.md#approvals) and the
[team language policy](../CONTRIBUTING.md#language).

## Current work

| Area     | Branch                     | Plan                                                                                                                                                                        | Status  |
| -------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| Content  | zcode/actions-2026-refresh | [Refresh activities for season 2026/2027](active/actions-2026-refresh.md)                                                                                                   | Active  |
| Security | codex/dependabot-audit     | [Dependabot audit and remediation](active/dependabot-audit.md) · [Recheck 2026-12-28](active/dependabot-audit.md#follow-up) · [Handoff](active/dependabot-audit.md#handoff) | Blocked |

## Proposals

These ideas are unapproved. Priorities are preliminary. P1 calls for prompt
attention, P2 for a planned correction and P3 for a lower-impact improvement.
Escalate an immediate stop condition as P0. Priority never grants permission.

| Area         | Priority | Proposal                                                                               | Status   |
| ------------ | -------- | -------------------------------------------------------------------------------------- | -------- |
| Content      | P2       | [Validate and display event dates consistently](proposed/action-dates.md)              | Proposed |
| Navigation   | P2       | [Generate year links from annual data](proposed/annual-navigation.md)                  | Proposed |
| Content      | P2       | [Define draft publication rules](proposed/content-drafts.md)                           | Proposed |
| Editorial    | P3       | [Review public copy and inactive links](proposed/copy-review.md)                       | Proposed |
| Tooling      | P2       | [Update local PHP and isolate the Docker context](proposed/docker-local.md)            | Proposed |
| Frontend     | P3       | [Review gallery and investor accessibility](proposed/gallery-accessibility.md)         | Proposed |
| Frontend     | P3       | [Measure header hydration cost](proposed/header-loading.md)                            | Proposed |
| Integrations | P1       | [Verify donation notifications before relying on them](proposed/notification-trust.md) | Proposed |
| Images       | P2       | [Recover import state safely](proposed/photo-cache.md)                                 | Proposed |
| Images       | P2       | [Assist manual photo privacy checks](proposed/photo-metadata.md)                       | Proposed |
| Testing      | P2       | [Check generated links and year rollover](proposed/route-verification.md)              | Proposed |
| Tooling      | P3       | [Investigate Tailwind class order in Astro](proposed/tailwind-astro-order.md)          | Proposed |
| Frontend     | P3       | [Review theme and motion behavior](proposed/theme-motion.md)                           | Proposed |
| Navigation   | P2       | [Roll the site over to the 2027 activity year](proposed/year-rollover-2027.md)         | Proposed |

## Archive

| Area    | Branch                                | Plan                                                                                                                                                                | Status    |
| ------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Tooling | codex/formatting-and-markdown-quality | [Formatting and Markdown quality](archive/2026-12-14-formatting-and-markdown-quality.md) · [Summary](archive/2026-12-14-formatting-and-markdown-quality.md#summary) | Completed |
| Context | codex/shared-agent-context            | [Shared agent context](archive/2026-12-13-shared-agent-context.md) · [Summary](archive/2026-12-13-shared-agent-context.md#summary)                                  | Completed |
| History | master                                | [Git image history cleanup](archive/2026-12-12-git-image-history-cleanup.md)                                                                                        | Completed |
| Tooling | codex/astro-modernization             | [TypeScript tooling migration](archive/2026-12-12-typescript-tooling-migration.md)                                                                                  | Completed |
| Style   | codex/astro-modernization             | [ESLint statement style](archive/2026-12-12-eslint-style-rollout.md)                                                                                                | Completed |
| Site    | codex/astro-modernization             | [Astro modernization](archive/2026-12-12-astro-modernization.md)                                                                                                    | Completed |

## Lifecycle

Use English Markdown and a stable lowercase hyphenated slug. Reserve the
`review-` prefix for [temporary reports](#review-retention) in `active/` only.
Keep a single H1, metadata fields
on separate lines, H2 sections and one verifiable outcome per checkbox.
Keep current and proposed rows sorted by slug. Sort the archive by newest
date first. Coordinate edits to this shared index before changing a row.
Status controls the lifecycle. Stage briefly describes the current step
within that status. The task coordinator maintains the plan and handoff.
For future work, name proposed scripts without an npm invocation and show
planned paths as inline code. Link files once they exist.

| Status    | Location and transition                                                                                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Proposed  | In proposed/, record the problem, evidence, open questions and acceptance. No implementation is authorized.                                                                                                              |
| Active    | Move a selected idea to active/ and expand the [task template](templates/task.md). A new task may also start here for planning. Assign a branch and baseline. Wait for Gate 1 before implementation.                     |
| Blocked   | Keep the active file. Record the blocker, owner, safe remaining work and condition for returning to Active or Review.                                                                                                    |
| Review    | Keep the active file while reviewers or the owner assess a specific result. Return to Active for changes. Record pending reviewers in the handoff.                                                                       |
| Completed | After required review, Gate 2 acceptance and passing checks on the open PR, add a dated Summary and archive. For work without a PR, record the agreed delivery and verification. Track merge and publication separately. |
| Cancelled | Record the owner's decision, prior status (Proposed, Active, Blocked or Review), date, unfinished work and recovery state. Archive without claiming acceptance.                                                          |

Move a closed file to `archive/YYYY-MM-DD-<slug>.md`. Update its Status,
index row and incoming links in the same change. Recheck links and applicable
CI on the archive revision before merge.
Preserve archived statements as dated snapshots. A later merge need not
change an older report of an open PR. Link follow-up work from its own plan.

## Review retention

Use the [review brief](templates/review.md). Prefer replies in chat. Local
reports may use `active/review-<task>-<reviewer>.md`. They are ignored by
Git. Never index, publish or archive them. Share the original with the owner.
Preserve the reviewed version, context limitations, findings, dispositions,
reasons and verification in the plan before handoff or disposal. Ignored
reports do not travel with Git or the task snapshot. For pending decisions,
record the open items and arrange private access to the original with the owner.
Check that a reader can understand each decision without the original chat.
