# Task title

Status: Active
Branch: Unassigned
Baseline: Unassigned
Task coordinator: Unassigned
Stage: Planning

## Scope

Describe the outcome, affected users, evidence, exclusions and acceptance
criteria. List dependencies, affected paths, shared-file owners and the
[guides](../../docs/README.md) to update. State why no guide changes if applicable.

## Open questions

Record unresolved decisions, who can answer and any blocked steps.
Move durable answers to their guide and keep a link here.

## Plan and approvals

Record the owner's decision, date, exact permissions and scope at each gate.
Follow [approvals](../../CONTRIBUTING.md#approvals),
[language](../../CONTRIBUTING.md#language) and the
[task lifecycle](../README.md#lifecycle). Mark progress only on evidence.

- [ ] Record the baseline and evidence of need.
- [ ] Record Gate 1 approval from the owner with date and scope.
- [ ] Implement the scoped change.
- [ ] Update affected documentation.
- [ ] Verify the acceptance criteria.
- [ ] Record the independent review and dispositions.
- [ ] Retest affected behavior after corrections.
- [ ] Present the verified result for owner approval.

## Verification

Record snapshot or commit, OS, runtime, locale, time zone, commands, outcomes,
manual evidence, skipped checks and limitations. Separate local and CI results.
Record the validator's exercise, result and gaps or why validation was omitted.

## Review decisions

For each review record date, client, model, actual target, context exposure,
verdict, findings, decisions, reasons and retest evidence. Keep this record
self-contained. Follow [review retention](../README.md#review-retention).

## Risks and rollback

List likely regressions, stop conditions, recovery copy ID and restoration
checks. Explain how to undo this task without touching unrelated changes.

## Handoff

- Repository and checkout label — identify the private locator separately.
- Branch, base and HEAD — include full SHAs and explain any drift.
- Staged, unstaged, untracked and deleted paths — record each group or none.
- Partial staging — explain which edits belong in the index and why.
- Snapshot — ID, file manifest, validation result and how to compare hashes.
- Progress — completed steps, checks, omissions, risks and pending reviewers.
- Permissions — owner approvals, scope and actions still awaiting approval.
- Next action — executor, step, dependencies and blockers.

## Summary

At closure record delivered scope, evidence, residual risks and follow-ups.
Track PR, CI, merge and deployment separately. For cancellation explain the
decision and disposition of unfinished work.
