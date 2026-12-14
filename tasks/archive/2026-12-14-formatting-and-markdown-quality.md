# Compare Oxfmt with Prettier and introduce Markdown linting

Status: Completed
Branch: codex/formatting-and-markdown-quality
Baseline: master at c4653269c6bd3784be9a9d8641d811bb1d7a81ea
Task coordinator: Codex
Stage: Archived after passing checks on the draft PR. Merge pending.

## Scope

Give contributors one reproducible formatting workflow and actionable
Markdown diagnostics in the editor, CLI and CI. Compare Prettier and Oxfmt
on the same revision. The owner chooses the formatter after the experiment.
Introduce markdownlint-cli2 with either choice. Keep ESLint responsible for
code quality and [check-docs](../../scripts/check-docs.ts) for project rules.

Preserve [braces and statement spacing](../../AGENTS.md#coding-style),
comments, import groups, Tailwind class handling and rendered site content.
No Oxlint migration, import sorting, dependency refresh unrelated to this
task, Astro processor change, editorial rewrite or production deployment.
The coordinator owns the index, configuration, lockfile and CI changes.

## Open questions

- Merge and publication remain separate owner decisions.

## Plan and approvals

On 2026-12-14 the owner authorized a local branch and this plan with a
mandatory pause after comparison. Follow the [approval process](../../CONTRIBUTING.md#approvals).
Record the date, scope and decision here at each gate. Approvals from the
previous rollout do not carry over.

- [x] 01. Confirm clean master, branch point and baseline inventory. The
      baseline includes 32 Astro files and 47 Markdown files, six under
      src/content. The new plan is outside the benchmark baseline.
- [x] 02. Gate 1. On 2026-12-14 the owner approved planning-02 with all
      six GLM refinements, the isolated experiment, test matrix and recovery
      procedure. Stop at checkpoint A before implementation.

### A. Comparative experiment

- [x] 03. After 02, reproduce the baseline in clean disposable copies at
      the recorded SHA. Use [.node-version](../../.node-version), npm ci and
      the committed lockfile. Record OS, CPU, Node, npm, locale, time zone and
      exact package versions. Verify a clean build without private inputs.
- [x] 04. After 03, configure the candidate only in the experimental copy.
      Match [Prettier settings](../../prettier.config.ts), [EditorConfig](../../.editorconfig)
      and Tailwind behavior. Check Astro parser requirements against
      [Oxfmt language support](https://oxc.rs/docs/guide/usage/formatter/language-support).
      Disable extra sorting. Capture config, dependency delta and skipped files.
- [x] 05. After 04, benchmark both tools using the protocol below. Save the
      input manifest, exact commands and flags, raw measurements, exit codes,
      diagnostics and representative diffs. Prove full coverage before timing.
- [x] 06. After 04, verify compatibility on both formatted copies. Run
      formatter, ESLint fixes and formatter twice. Compare file hashes at each
      pass to detect oscillation or an ESLint rule silently undone by formatting.
      Isolate the existing Prettier integration when testing Oxfmt. Exercise
      [both style rules](../../eslint.config.ts) with failing and passing examples.
      Run the [Tailwind and editor probes](#compatibility-probes).
- [x] 07. After 05–06, compare builds and review formatting changes by
      format. Include Astro frontmatter, TSX, comments, class ordering, Markdown
      tables, hard breaks, inline HTML, YAML metadata and fenced examples.

### Checkpoint A — mandatory owner decision

**Stop after 07.** Present the table, reproducible evidence, compatibility
failures, proposed Markdown scope and recommendation in Russian. Do not
change dependencies, formatter, editor settings, CI or source files in
the working branch before the owner explicitly chooses how to proceed.

| Measure                                        | Prettier                                                 | Oxfmt                                                               |
| ---------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------- |
| Version and setup                              | 3.10.2 with Astro plugin 1.1.2 and Tailwind plugin 0.8.1 | 0.82.0 with compiler-rs 0.5.2 and explicit optional Windows binding |
| Files checked and written in successful trials | 101 src, 159 total, none skipped                         | Same coverage. Six abnormal process exits in the benchmark          |
| Changed files and line delta                   | 13 Markdown and 2 JSON, +397 / −405                      | Identical file hashes and delta                                     |
| Two full ESLint cycles on existing files       | Stable                                                   | Stable with the Prettier rule off                                   |
| Mixed Tailwind fixture                         | Sorted TSX, preserved Astro order                        | Same TSX result, reordered Astro classes                            |
| VS Code format-only vs CLI                     | 3/3 identical                                            | 3/3 identical. Extra ESLint pass on a separate TSX save case        |
| Builds and verification                        | 85 HTML paths, 448 identical outputs                     | Same. No normalization required                                     |

Any unexplained output change, missed format, fix loop or lost style rule
blocks switching. Compare absolute time saved with diff size and ongoing
cost. Record the owner's choice to adopt Oxfmt, retain Prettier or request
another experiment. Record the approved paths and rule exceptions too.
For another experiment repeat the affected steps and return to A.
Steps 08–10, including Markdown linting, stay paused until the owner
chooses a formatter.

### Results recorded on 2026-12-14

**Recommendation: keep Prettier.** The faster candidate produced identical
files on this revision but repeatedly exited abnormally on Windows. The
owner approved option A on 2026-12-14. See [measurements](#measured-times) and
[compatibility evidence](#observed-compatibility) below.

### B. Implement the approved choice

The owner approved steps 08–10, the groups below and the GLM refinements.
Keep Prettier, add markdownlint-cli2 and stop at B before integration.

- [x] 08. After checkpoint A approval, configure the chosen formatter in
      package.json, package-lock.json and formatter configuration. Preserve
      Prettier when selected. For Oxfmt, remove redundant plugins only after
      checking dependency use and updating ESLint integration. Verify clean
      installation, check-only operation and stable repeated writes.
- [x] 09. After 08, add markdownlint-cli2 with scoped configuration.
      Test heading order, duplicate headings, list consistency, fence language
      and blank lines against good and bad fixtures. Avoid conflicting wrap,
      table, whitespace or line-length rules. Verify diagnostics and exit codes.
      For guides covered by check-docs, leave local targets, heading fragments
      and unclosed fences to that checker. Record overlapping rule IDs and
      scoped exclusions. Keep fence language checks separate. Test site
      Markdown independently because check-docs excludes it.
- [x] 10. After 09, run a read-only audit by group. Review exceptions and
      autofixes in small batches. Keep mechanical edits separate. Stop for
      owner review if any new content or archive edits would be required.

| Group                                                            | Proposed policy                                                                                                               |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Root guides, docs, task index, active and proposed work          | Format and lint. Preserve prose wrapping and table readability.                                                               |
| Task templates and PR template                                   | Test placeholders and intentional heading structure with scoped exceptions.                                                   |
| Site Markdown under src/content                                  | Check metadata, HTML, hard breaks and generated headings. Use scoped rules and verify rendered output before accepting fixes. |
| Archived plans                                                   | Format and lint with the other guides. Preserve historical statements.                                                        |
| Temporary reviews, private inputs, dependencies and build output | Exclude from discovery, fixes and reports. Test exclusions with synthetic files.                                              |

**Checkpoint B.** Require zero unexplained violations, no private paths
in the input list, stable fixes and unchanged rendering before enforcing CI.

### Initial phase B audit on 2026-12-14

Clean npm ci succeeded on Windows with Node 26.15.0. No existing locked
package changed version. Prettier 3.10.2 explicitly preserves prose wrapping.
The initial ignore file excluded site Markdown and archives.
In both Astro and TSX probes, import and declaration comments stayed
attached after two passes. TSX sorted mixed classes. Astro preserved
their original order, including with the project stylesheet supplied via
the Prettier API. Both retained every token. Keep the existing behavior
pending a separate sorting fix. No plugin or site change is proposed.

The [lint configuration](../../.markdownlint-cli2.jsonc) opts into structural
checks with markdownlint-cli2 0.24.2 and markdownlint 0.42.2. Run the local
binary from the repository root. The initial default group excluded
the two separate groups below. All three audits exited 0.

| Input                                | Files | Findings | Prettier proposal                                           |
| ------------------------------------ | ----: | -------: | ----------------------------------------------------------- |
| Root guides, docs and task index     |    21 |        0 | Align tables in 12 files                                    |
| Active and proposed plans            |    13 |        0 | Align tables and indent checkbox continuations in this plan |
| Task and PR templates                |     3 |        0 | None                                                        |
| `--no-globs "tasks/archive/**/*.md"` |     5 |        0 | Report only                                                 |
| `--no-globs "src/content/**/*.md"`   |     6 |        0 | No bulk fixes                                               |

Keep MD013 and table layout checks off. Require MD040 for fence languages.
Leave link targets, fragments and unclosed fences in technical guides to
check-docs. Only site files enable MD051 and MD009. The PR template and
site omit MD041 because the title comes from the surrounding page.
Task templates passed without special cases.

Synthetic violations triggered MD001, MD004, MD022, MD024 and MD040
with exit 1. Site MD009 rejected one trailing space and accepted two.
Eight excluded test paths stayed out of a broad discovery probe.
Two isolated Prettier writes converged. The first changed table padding
and separator lengths plus checklist indentation. The second changed
nothing. Both documentation checks passed on the formatted copy.
No changes were applied during this initial audit.

### Unified Markdown scope

On 2026-12-14 the owner approved one formatting workflow for all project
Markdown, including archived plans and public content. This supersedes
the original report-only and separate content groups. Keep the PR and
site rule overrides. The [ignore file](../../.prettierignore) and Git
exclusions protect temporary reviews, private inputs and generated files.

Use `npm run format` for the existing src scope plus all Markdown.
Use `npm run format:check` and `npm run lint:md` to validate all Markdown
without writing. Preserve unrelated source files during the initial rollout.

The isolated write covered all 48 Markdown files. Fourteen needed layout
changes, including one archive. All six site files already matched.
The existing src scope also reformatted src/content/actions/2025.json.
That change was excluded from the phase B build comparison.
The Markdown-only pass was stable. Both builds passed verification and
all 448 output files, including 85 HTML pages, matched by SHA-256.
The Markdown lint, formatting, documentation and photo checks passed.

### C. Integrate and deliver

On 2026-12-14 the owner approved phase C and including the two-image
array in [2025.json](../../src/content/actions/2025.json) in the future
mechanical commit. Gate 2 still applies. The existing CI job already
runs `npm run lint:all`. Its expanded checks now cover the same inputs
as the write command. ADR-005 remains in force. Track the separate
[Astro sorting proposal](../proposed/tailwind-astro-order.md) independently.

- [x] 11. After B, wire explicit check and fix commands in package.json.
      Keep CI read-only. Check [workflow](../../.github/workflows/check.yml)
      parity with local checks and prove a malformed fixture fails. Verify
      [VS Code settings](../../.vscode/settings.json) and extension recommendations
      against CLI output. Report any editor behavior not exercised.
- [x] 12. After 11, update README.md, AGENTS.md, docs/testing.md and the
      documentation map as needed. If the formatting decision changes, follow
      the [decision process](../../docs/decisions/README.md) to supersede
      [ADR-005](../../docs/decisions/005-style.md) while preserving its rationale.
- [x] 13. After 12, run final checks on a clean restored snapshot. Have a
      fresh validator reproduce a Markdown error and fix using the guides.
      Obtain [independent review](../templates/review.md), record dispositions
      and repeat affected checks after corrections.
- [x] 14. Gate 2. Present the reviewed result, exact diff, risks and
      proposed commits. Wait for authorization before any commit, push or PR.
- [x] 15. After authorization, separate tooling, mechanical changes and
      documentation. For a reviewed mechanical commit, record its full SHA in
      [.git-blame-ignore-revs](../../.git-blame-ignore-revs) in a later commit.
      Verify CI on the English draft PR, archive per the [index](../README.md)
      and recheck the final revision. Merge requires separate approval.

## Verification

### Phase C integration

The [development guide](../../README.md#development) lists the commands.
The [testing guide](../../docs/testing.md#markdown-workflow) covers targeted
fixes. The documentation map already links both. Adding the Tailwind
proposal brought the Markdown count to 49. The structural documentation
check covers 43 of those files and excludes the six site records.

In a disposable clone `npm run lint:all` exited 1 on MD001 in a guide and
MD009 in a site sample. A separate valid but unformatted table passed
markdownlint and failed Prettier in the same pipeline. A targeted fix
checked just one file and restored the missing blank line.

In an isolated trusted VS Code 1.150.0 profile, markdownlint 0.63.1
reported the same two IDs as the CLI and accepted the PR template.
Format Document with Prettier 12.4.0 produced the same SHA-256 as the
CLI on the guide sample. No global setting or format-on-save policy changed.
The 2025 action data matched HEAD after parsing. The only difference was
wrapping the two image paths for kvl-w-r1 on one line.

On Windows with Node 26.15.0 a clean npm ci installed 552 packages.
One positive run stopped during ESLint without diagnostics. Its cause is
unknown. A full rerun passed the documentation and photo checks, lint:all,
nine tests, build and verify. A subsequent format run left the diff intact.
All 448 output files including 85 HTML pages matched the original phase B
build by SHA-256. Inspected the title, canonical URL and image markup for
the 2025 kvl-w-r1 page. These are local results. Hosted CI is pending.

### Benchmark protocol

Freeze one sorted Git manifest at the baseline SHA with relative paths,
file types and SHA-256 hashes. Measure two scopes separately.

1. Current scope covers eligible tracked files under src/.
2. Expanded scope covers eligible tracked files anywhere in the repository,
   including root files, scripts, docs, tasks, .github and .vscode.

Include .astro, .ts, .tsx, .css, .json, .yml and .md. Exclude lockfiles,
generated output, dependencies, temporary reviews and private inputs.
Account for other types by exclusion reason. Use archived plans only in
disposable benchmark copies. Keep candidate configuration and test fixtures
outside timing sets. Record unsupported files per tool and time only the
common set. Count skips separately.

Require full diagnostics without early exit. Before timing, introduce
known formatting differences in the first, middle and last files of a clean
test batch. Verify both tools report all three without changing bytes.
Restore inputs. If coverage cannot be established, mark the affected times
incomparable. Report checks on the untouched baseline separately from
checks on each tool's clean output. Reset identical bytes per write trial.

Measure elapsed milliseconds including process startup on one otherwise
idle machine. Use fresh processes, equal cache policy, one warm-up and at
least five measured trials per tool and case. Alternate tool order and
report median, minimum and maximum. Exclude setup, copying and builds.
Record cache settings and reasons for repeating interrupted trials.

### Compatibility probes

Use the same Astro class and TSX className fixtures with shuffled utilities,
responsive and state variants, arbitrary values and custom classes. Compare
tokens, ordering and repeatability under the project's Tailwind settings.
Record missing parity as an incompatibility.

In an isolated VS Code profile record available extensions and versions.
Compare format-only output with the CLI byte for byte on the same Astro,
TSX and Markdown samples. Then test save with ESLint fixes enabled.
Report extra setup, unavailable integrations and untested cases at A.

### Build and output checks

Run `npm run check:docs`, `npm run check:photos`, `npm run lint:all`,
`npm test`, `npm run build`, `npm run verify` and `git diff --check`.
Compare the relative path and raw SHA-256 of every generated HTML file
against the unformatted build for each tool. Report missing, extra and
changed paths. Repeat the unchanged build to identify volatile fields.
Keep raw diffs. Normalize only demonstrated volatility with documented
rules and explain every remaining difference. Preserve attributes,
metadata, meaningful whitespace and asset references during comparison.

Check sitemap, canonical URLs, visible text, links, images, alt text,
ARIA labels and meta descriptions. Trace changed asset references to their
outputs. Inspect representative team, resource, action and home pages.
Verify formatted documentation still passes task, link and decision
checks. Record local and hosted evidence separately.

### Measured times

Windows x64 10.0.26300, Intel Core i7-7820X, Node 26.15.0, npm 11.21.3,
Python 3.13.1, ru-RU, Europe/Moscow. Three local clones of the baseline
passed npm ci. Tool timings include fresh Node startup, with warm OS caches
and no formatter cache flags. No concurrent builds or editor tests during
timings. System background activity was not controlled. Trial zero was
warm-up. Each cell gives the median and range of five successful trials in
milliseconds, rounded to the nearest millisecond.

| Scope and operation |         Prettier |          Oxfmt |
| ------------------- | ---------------: | -------------: |
| src, clean check    | 1545 (1465–1813) | 978 (926–1034) |
| src, original check | 1610 (1587–1672) | 923 (877–1021) |
| src, write original | 1639 (1466–1708) | 927 (895–1003) |
| All, clean check    | 2362 (2261–2594) | 978 (908–1026) |
| All, original check | 2534 (2258–2571) | 970 (918–1035) |
| All, write original | 2356 (2223–2885) | 956 (886–1026) |

Both tools ran through their local Node entry points with --check or
--write and identical sorted file arguments. Clean checks returned 0,
original checks returned 1 for known differences. Both detected the three
sentinels and every file in separate full-coverage probes without edits.
The common set comprised 32 Astro, 21 TS, 39 TSX, 5 CSS, 13 JSON, 2 YAML
and 47 Markdown files. The lockfile and other file types were excluded.
Only src/content/actions/2025.json changed under src, with identical parsed
data. The other JSON file was tsconfig.json. Twelve Markdown files changed
only in table layout. The archived rollout also had other layout changes.

Oxfmt returned Windows code 3221225477 (0xC0000005) six times in 42
attempts including warm-ups and retries. Five occurred in original checks,
one during a write. All six left expected file bytes. The table excludes
these attempts. Prettier had zero abnormal exits in 36 attempts. Two more
Oxfmt failures occurred before timing. Additional clean checks failed
2/10 with default settings, 1/10 with one thread and 2/10 without Tailwind
sorting. These observations do not establish the root cause or Linux behavior.

### Observed compatibility

The candidate install required an explicit Windows x64 binding after the
first install failed to provide it. Astro 7.5.1 retained compiler-rs 0.6.0
under its own dependency tree. Candidate package files were saved separately
and baseline package files restored before timing. No removal of Prettier
or clean migration install was attempted. Oxfmt used astro and sortTailwindcss
enabled, sortPackageJson disabled, single quotes, semicolons, width 80,
LF and preserved prose wrapping. Import sorting stayed off.

VS Code 1.150.0 used disposable profiles with Prettier 12.4.0 or Oxc 1.64.2,
Astro 2.17.7 and ESLint 3.0.34. Restricted mode did not load all providers.
The trusted test profiles matched each tool's CLI for TSX, Astro and Markdown.
With format on save off and explicit ESLint fixes, both added braces to an
injected early return. The Oxfmt setup disabled prettier/prettier. Formatting
its saved result expanded the block and exposed a missing blank line before
the next statement. A further ESLint fix converged to Prettier's saved output.
Both tools preserved Markdown hard breaks, inline HTML and YAML in a separate
fixture. The Astro class probe retained all tokens despite different order.

In both formatted clones documentation (41 files), photos, lint, nine tests,
type checks, build, verify and whitespace checks passed. The Oxfmt clone
used the lint override described above. Both unchanged builds and both
formatted builds had identical hashes for every output, including sitemap
and assets. Checked titles, canonical markup and attribute counts on home,
football, people and kvl-m1-r1 HTML. No browser or hosted CI run in phase A.

Private evidence bundle checkpoint-A.zip contains commands, input and
output hashes, timings, exit logs, fixtures and diffs. SHA-256
`7572be0d2221cd02dc29344c1a72bc40295d6b5f93fe59ecb3f678572acbf0ba`.

## Review decisions

On 2026-12-14 the owner supplied a ZCode CLI review of planning-01.
The reviewer reported GLM-5.3-Flash, visible project guidance and process
memory, and no prior verdicts. Both file hashes, Git state and baseline
counts matched. Verdict **Approve with suggestions**, no blockers.
This read-only plan review preceded the runtime experiments.

| ID      | Decision and reason                                                                                |
| ------- | -------------------------------------------------------------------------------------------------- |
| R1 · P2 | Require full diagnostics and a three-file probe to detect early exit before comparing check times. |
| R2 · P2 | Compare all HTML hashes and inspect differences, including metadata outside visible text.          |
| R3 · P3 | Measure editor parity on identical samples and report missing integrations.                        |
| R4 · P3 | Freeze a common manifest so differing tool discovery cannot skew results.                          |
| R5 · P3 | Compare mixed Tailwind classes in Astro and TSX to detect lost sorting behavior.                   |
| R6 · P3 | Specify retry scope, rule ownership, idle conditions and timing units.                             |

### Checkpoint A review

On 2026-12-14 the owner supplied a read-only ZCode Desktop review by
GLM-5.3-Flash of checkpoint-A at c465326, manifest SHA-256
`a2729d9193e482d34b970ad7307be76a5050b9b83fdfbac3467fbbc8c3726331`.
The reviewer disclosed project guidance and a memory entry about the
Gate 1 verdict after the initial Git checks, before analyzing the data.
The reviewer reported calculating results before reading the plan tables.
Verdict **Approve with suggestions**. No mandatory experiment corrections.
The reviewer recommended retaining Prettier and adding markdownlint-cli2.
The owner accepted this recommendation at checkpoint A.

The coordinator rechecked both working file hashes, the manifest and ZIP,
all 12 timing groups, exit counts, Astro and TSX probes, 159 formatted
file hashes and 448 outputs across four builds. Successful timing ranges
were disjoint in every scenario. Single-file editor latency was not timed.

| ID      | Disposition and evidence                                                                                                                                                                                                                                                                                          |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1 · P1 | Keep the Windows failures as a migration blocker. Six of 42 benchmark attempts and five of 30 stress checks failed. Correct final bytes do not establish the crash location or cause. Before reconsidering Oxfmt, propose 40 clean checks and 10 writes on Windows without crashes plus a same-version Linux run. |
| F2 · P2 | Include a shuffled Astro class list and a TSX control in step 08 if Prettier stays. Verify the project configuration and document expected ordering before changing it.                                                                                                                                           |
| F3 · P2 | If switching, require step 08 to preserve both ESLint rules on save and in the CLI. The TSX probe needed another ESLint pass after formatting to restore the blank line.                                                                                                                                          |
| F4 · P3 | Record the evidence gap. The ZIP lacks separate docs, photos, lint, test and verify logs and the preflight retry ledger. Local outcomes above were reported by the implementer. Output hashes cannot independently prove those command results. Retain logs in future runs.                                       |
| F5 · P3 | Preserve the reviewed ZIP. For a fresh run, change the preflight loop in bench.py from `for t in ['o']:` to `for t in tools:` in a disposable copy. The archived driver resumed after Prettier preflight.                                                                                                         |
| F6 · P3 | Include comments attached to statements and imports in step 08 fixtures. Existing code was unchanged and provided no coverage of comment movement during reformatting.                                                                                                                                            |

For step 09 the reviewer supported the proposed groups. Test Markdown
hard breaks explicitly against MD009 and avoid duplicate line length
checks (MD013). Review exceptions at checkpoint B. Keep the original
report private under the [retention policy](../README.md#review-retention).

### Phase C workflow validation

On 2026-12-14 the owner supplied the ZCode GLM-5.3-Flash validation of
phase-C-01 at c465326. Verdict **Pass**. The validator disclosed prior
Gate 1 and checkpoint A summaries after reading the brief and checking
the primary checkout. The exercise used the separate validation copy.
The validator reported no access to the plan text or earlier reports.

- A skipped heading level triggered MD001 and stopped lint:all. The
  separate format check caught the list spacing. The automatic lint fix
  left MD001 unchanged. Correcting the heading and formatting one file
  restored passing checks for 50 Markdown files and 44 guides.
- A shell hook prevented changing directories. The validator used the
  local Prettier binary directly. The coordinator verified the corrected
  example with npm exec in check mode, scoped lint and check:docs.
- All 24 file hashes and both patch hashes matched in the validation and
  review copies. Only the validation copy gained the example. Include
  name-status when checking future snapshots for renames and deletions.
- Keep the documented root-based workflow and first-failure guidance.
  Running npm from another directory is outside this exercise. No guide
  or tooling correction is required. Build and editor checks remain
  coordinator evidence, separate from the validator's results.

### Phase C technical review

On 2026-12-14 the owner supplied the ZCode GLM-5.3-Flash review of
phase-C-01 at c465326. Verdict **Approve with suggestions**. No mandatory
changes. The reviewer disclosed prior Gate 1 and checkpoint A summaries
after opening the brief. The reviewer verified 24 files and two patches,
reproduced lint:all, check:docs and nine tests, and inspected local logs
for the editor and build checks. Hosted CI remains pending.

**R-C1 (P3).** The default Prettier 3.10.2 CLI read both ignore files.
Only the malformed control guide appeared in the default check. Passing
only .prettierignore also reported three generated files. Added explicit
dist/ and .astro/ exclusions for clients using only that file. Kept the
root anchor on the environment pattern to preserve its scope. Both modes
then reported only the control guide. This follow-up and the review notes
postdate the frozen GLM snapshot.

### Gate 2 delivery proposal

On 2026-12-14 the owner accepted phase-C-02 and authorized the four
commits, final checks, branch push, English draft PR, CI verification
and archival update with a second CI run. The mechanical commit is
`73f7eebaa68a75b6fb61ddcd994da97eaa0085c9`. It includes checklist
indentation in the archive as well as table layout and image array wrapping.
The following commit records that SHA for blame.

1. Commit tooling and editor settings, then a purely mechanical Markdown
   and JSON pass. Separate existing table formatting from new guide text.
2. Record the mechanical commit's full SHA in the blame ignore list in a
   later commit. Include the guides, task index, plan and proposal in the
   documentation changes. Check the combined result against the snapshot.
3. Push the branch, open an English draft PR against master and check CI.
4. After passing CI, archive the completed plan with the index and links,
   push the archive update and verify CI again. Keep merge and publication
   subject to separate approval.

## Risks and rollback

Broad fixes may obscure semantic edits. Use isolated copies and inspect each
batch before applying it. Preserve an external [verified snapshot](../../CONTRIBUTING.md#review-an-uncommitted-result)
before handoff and after each phase. Record the base, file list, patches
and SHA-256 values privately. Restore to a clean copy and compare hashes.
Discard failed experiments. Revert only task-owned changes in reverse order
if needed, preserving unrelated work and the last working lockfile.

## Handoff

- RWChallenge primary checkout, branch codex/formatting-and-markdown-quality.
  Base c4653269c6bd3784be9a9d8641d811bb1d7a81ea.
  Pre-archive revision 9deecb657751f407766b5e6b66786ef35c428ad1.
- Recovery ID phase-C-02. The GLM review target remains phase-C-01.
- Check the archive revision on GitHub. Keep the PR in draft until the
  owner approves the next step. Merge and deployment remain separate.

## Summary

On 2026-12-14 the owner approved delivery in [draft PR #3](https://github.com/rwchallenge/rwch.org/pull/3).
Retained Prettier after Oxfmt failed six of 42 measured Windows attempts.
The existing CI entry point now checks ESLint, Markdown structure and
formatting. The final local checks covered 49 Markdown files, 43 guides,
nine tests, photo checks, 85 pages and output verification. Phase C matched
all 448 baseline outputs. The [push run](https://github.com/rwchallenge/rwch.org/actions/runs/49187565392)
and [PR run](https://github.com/rwchallenge/rwch.org/actions/runs/49187569930)
passed at 9deecb6 before archival. See [PR checks](https://github.com/rwchallenge/rwch.org/pull/3/checks)
for the archive revision.

The [Tailwind proposal](../proposed/tailwind-astro-order.md) tracks the
remaining Astro class ordering question. No merge or deployment occurred.
