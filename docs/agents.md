# Working across agent clients

Use one [root AGENTS.md](../AGENTS.md). Put directory-specific detail in
linked guides. Do not add nested instruction files. Different clients may
select or combine instructions differently. A client adapter is a small
client-specific file pointing to the shared guidance. Add one only after
reproducing a discovery failure. Keep policy in the shared documents.

## What the team observed

These are dated session observations from the shared context rollout.
They describe the checkout at the time. Repeat after changing a client,
mode, root directory, model or instruction file.

| Client and mode                           | Date       | Evidence                                                                                                                                                                                  | Result                                                                                                           |
| ----------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Codex desktop, project session            | 2026-12-13 | Initial project context contained the original coding policy. Fresh readers followed the updated root instructions and project guides.                                                    | Root guidance visible. Automatic refresh in an open chat unverified.                                             |
| ZCode Desktop, GLM-5.4 reported           | 2026-12-13 | During collaboration review the client described the automatically loaded working AGENTS.md as checked in. Git showed unstaged edits.                                                     | Root file visible before tools alongside local memory and a Git summary. Effort and automatic reload unverified. |
| Qwen Code 0.29.10, local CLI, cloud model | 2026-12-13 | Root instructions (qwen3.8-flash), guides (qwen3.8-max-0902) and collaboration (qwen3.8-2.4t-a95b) reviews reported AGENTS.md before file reads in plan mode with high effort configured. | No adapter required in these sessions. README and guides still need explicit reading.                            |

The owner uses “Qwen Cloud” to mean the CLI arrangement above. No separate
web workspace was tested. ZCode desktop observations do not establish CLI
model selection. The attempted standalone invocation could not confirm the
requested model. Record the actual model and mode when known. Do not silently
substitute a model, change billing or enable a paid fallback.

## Check discovery

1. Open a fresh session in the authorized checkout. Before any tool calls,
   identify which project guidance is already visible. Give one harmless
   example and state uncertainty. Disclose possible prior exposure to the
   task without quoting personal memory or hidden instructions.
2. Compare that example with the working file and `git show HEAD:AGENTS.md`
   if the file exists at HEAD. Record any differences. Read the actual branch,
   HEAD and status. A compact client summary can lose whitespace that
   distinguishes staged from unstaged files.
3. Compare effective rules for language, review, permission and safety.
   A client plan mode cannot approve work. Reconcile stale memory with the
   repository and owner's instructions. If an applicable higher-priority
   instruction blocks a step, explain the conflict without exposing profiles.
4. Record client, version or mode, date, observed evidence and limitations
   in the task. If prior results could bias an independent test, use a clean
   conversation and a separately verified snapshot. See
   [review procedure](../CONTRIBUTING.md#review-an-uncommitted-result).

No nested project instruction conflict was found during the rollout.
User-installed tools may differ between machines. Check the loaded skill's
source and version if names overlap. Keep credentials and machine settings
out of adapters and reports.

## Manual startup prompt

For a client without automatic discovery, supply this prompt with the task
and the permitted paths. A blind exercise may explicitly exclude the plan.

> Read root AGENTS.md, CONTRIBUTING.md and the relevant rows of docs/README.md.
> Find the active handoff in tasks/README.md if the brief permits it.
> Verify the checkout and pending changes. Report the task, permitted actions,
> missing capabilities and next step in Russian. Stay read-only until scope
> and permission are clear. Never infer authorization from another session.

## Tools and fallbacks

Use named capabilities when available. Check the actual environment before
assuming a skill, browser or connector is present.

| Need                                 | Preferred capability                   | If unavailable                                                                                                                                 |
| ------------------------------------ | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Clarify product intent               | interview-me                           | Ask focused questions in Russian and record owner decisions separately from observations.                                                      |
| Specify a change                     | spec-driven-development                | Capture scope, exclusions and testable outcomes in the [task template](../tasks/templates/task.md).                                            |
| Sequence work                        | planning-and-task-breakdown            | Split by dependency, assign paths and state checks, risks and recovery per step.                                                               |
| Runtime                              | Pinned Node and npm in the agent shell | Follow [non-interactive setup](../README.md#development). Report blocked checks if the runtime is unavailable.                                 |
| Current library or CLI documentation | Context7 MCP                           | Follow the [tooling fallback](../AGENTS.md#choose-a-task) and record missing coverage.                                                         |
| Frontend changes                     | Modern Web Guidance skill              | Follow the [frontend fallback](../AGENTS.md#choose-a-task) before editing.                                                                     |
| Interactive checks                   | browser-testing-with-devtools          | Use available browser tools or a manual [test record](frontend.md#two-regression-checks). Report untested behavior if no browser is available. |
| Independent review                   | code-review-and-quality                | Give a separate reviewer the [review brief](../tasks/templates/review.md). Self-checks alone do not establish independence.                    |

If a client shows a subagent report only to its coordinator, relay the
full text verbatim to the owner or share the original through the
[private report workflow](../tasks/README.md#review-retention).

For every handoff name the tools actually used, substitutions, failed starts
and omitted checks. A documentation review can proceed without browser access.
Never claim keyboard, network or runtime evidence from source inspection.
