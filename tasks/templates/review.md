# Independent review

Copy this outline into a fresh session. Replace placeholders before sharing.
Use the [retention rules](../README.md#review-retention) and
[language policy](../../CONTRIBUTING.md#language). Prefer a chat reply.

## Brief from the coordinator

- Task, scope, exclusions, acceptance criteria and authorized read boundaries.
- Repository identity, checkout label and private locator supplied locally.
- Branch, baseline SHA, HEAD SHA and snapshot ID with expected SHA-256 manifest.
- Staged, unstaged, untracked and deleted paths, including explicit empty sets.
- Allowed checks, environment limits and sensitive integrations to avoid.

## Instructions for the reviewer

Before reading files, state whether project instructions, memory or prior
verdicts were already visible. Describe possible bias without quoting private
data. Use a fresh context and ignore other reviewers' conclusions.
Take scope and acceptance criteria from the brief. Only open plan sections
authorized by the coordinator. Prior verdicts can bias an independent review.

Confirm the target against Git and the supplied manifest. Report a mismatch
before proceeding. Review the actual changes, including new files. Keep the
tree unchanged. Do not send live requests or modify client settings.
Distinguish pre-existing issues from regressions and proposed future work.

## Report to the owner

1. Date, client, model and mode if known, context exposure, target and omissions.
2. Acceptance results with file evidence and reproducible checks. Include
   environment, commands and outcomes or reasons for skipped checks.
3. Required fixes and recommendations separately. For each give an ID,
   [priority](../README.md#proposals), path and line, evidence, user impact
   and suggested resolution.
   State explicitly if there are no findings.
4. Verdict — Approve, Approve with suggestions or Request changes. Explain
   what still blocks the next step and what deserves a separate task.

The coordinator delivers this report unchanged, then records dispositions
and retest results in the plan. Keep conclusions separate from the report.
