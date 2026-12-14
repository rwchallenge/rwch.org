# Audit and remediate four Dependabot alerts

Status: Blocked
Branch: codex/dependabot-audit
Baseline: master at 1318b7f4e835e89d281105e24f6c72af6543f341
Task coordinator: Codex
Stage: Audit complete. Remediation awaits compatible upstream releases.

## Scope

Assess the four open npm alerts on 2026-12-14 for site visitors,
contributors and CI. Preserve static output, working Markdown checks and
the pinned Node toolchain. The coordinator owns this plan, the [task
index](../README.md) and any approved changes to [package.json](../../package.json)
and [package-lock.json](../../package-lock.json).

Keep application code, public content, PHP, deployment, workflow permissions
and unrelated upgrades out of scope. Do not dismiss alerts or disable checks.
Update [development](../../README.md#development) or [testing](../../docs/testing.md)
only if a contributor command or verification procedure changes.

## Findings

GitHub lists four open transitive alerts in the root lockfile. Severity
comes from the advisories. Project priority reflects the observed paths.

| Alert and advisory                                                                                                                                       | Affected versions        | Condition and impact                                                                                                                                                     | Project assessment                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [177](https://github.com/rwchallenge/rwch.org/security/dependabot/177) · [CVE-2026-141399](https://github.com/advisories/GHSA-9j36-46c5-8qff) · Moderate | css-what >=3.0.0, <8.1.0 | Serializing deeply nested selector trees can exhaust the call stack.                                                                                                     | No serializer call identified in the project or the examined SVGO and css-select paths.        |
| [178](https://github.com/rwchallenge/rwch.org/security/dependabot/178) · [CVE-2026-141400](https://github.com/advisories/GHSA-2xp8-p559-r942) · Moderate | css-what >=2.0.0, <8.1.0 | Parsing deeply nested selectors can interrupt a process.                                                                                                                 | SVGO and css-select use the parser. Reassess before accepting external SVGs into an optimizer. |
| [179](https://github.com/rwchallenge/rwch.org/security/dependabot/179) · [CVE-2026-141401](https://github.com/advisories/GHSA-4x64-245j-54h4) · Moderate | css-what >=3.0.0, <8.1.0 | Untrusted selectors reused in a stylesheet can change CSS outside the intended scope.                                                                                    | No untrusted selector to stylesheet path identified.                                           |
| [180](https://github.com/rwchallenge/rwch.org/security/dependabot/180) · [CVE-2026-103923](https://github.com/advisories/GHSA-238p-pmpm-9mq7) · Low      | katex >=0.11.0, <0.18.2  | Prior prototype pollution or control over inherited renderer options can bypass trust checks when untrusted math is rendered and its HTML inserted without sanitization. | Syntax parsing in the linter. No KaTeX HTML output path identified.                            |

### SVG dependencies — P2

Astro 7.5.1 brings in SVGO 4.1.0. Both SVGO directly and its css-select
6.0.0 dependency require css-what ^7.0.0, resolved to 7.0.0. This predates
PR #3. A production dependency label alone cannot establish browser exposure.
The [release process](../../docs/deployment.md) uploads dist manually.
CI installs the toolchain and builds the site on pushes and pull requests.

The [Astro configuration](../../astro.config.ts) does not enable the
[optional SVG optimizer](https://docs.astro.build/en/reference/experimental-flags/svg-optimization/).
Astro's assets/svg/svgo.js imports SVGO inside optimize. The only tracked
SVG files are [favicon.svg](../../public/favicon.svg) and
[safari-pinned-tab.svg](../../public/safari-pinned-tab.svg). Both are
static public assets. No direct package imports were found in site code.
Current visitor exposure appears low. Reassess if SVG processing, CSS
generation from external selectors or server-side rendering is introduced.

### Markdown dependencies — P3

Commit ed6b9c1 in [PR #3](https://github.com/rwchallenge/rwch.org/pull/3)
introduced markdownlint-cli2 0.24.2 → markdownlint 0.42.2 →
micromark-extension-math 3.1.0 → katex 0.16.47. This explains the fourth
alert. The linter uses math() in lib/micromark-parse.mjs. The extension
also exports mathHtml(), but the project does not request that renderer.
Contributor Markdown reaches linting on Windows and in [CI](../../.github/workflows/check.yml).
No evidence links this development dependency to published pages. Reassess
before adding a math renderer or accepting external math content.

## Follow-up

The owner selected option A on 2026-12-14. Retain the current versions
and leave all four alerts open. Codex coordinates the next manual check
on 2026-12-28, or earlier if a relevant release, advisory or exposure
changes. A one-time local reminder was scheduled for 2026-12-28.
The review itself is manual.

| Alerts       | What to recheck                                              | Condition for resuming                                                     |
| ------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------- |
| 177–179 · P2 | Astro, SVGO and css-select                                   | Both paths allow patched css-what, currently 8.1.0 or later, or remove it. |
| 180 · P3     | markdownlint-cli2, markdownlint and micromark-extension-math | The chain allows patched KaTeX, currently 0.18.2 or later, or removes it.  |

Refresh the default branch SHA, open alerts, parent ranges and both npm
audits. Check for patched backports against the latest advisories.
Record the date, evidence and next review date if a chain stays blocked.
Return to Active for a compatible candidate on either path. Present its
scope to the owner before changing dependencies. Keep the other path open.
Reassess immediately if the project starts processing untrusted selectors,
optimizing external SVGs or rendering untrusted math into published HTML.

## Open questions

- Which compatible candidate, if any, should the owner approve for testing
  at the next review?
- Seek a separate owner decision before testing any forced out-of-range
  override, replacing tooling or changing the security policy.

## Plan and approvals

On 2026-12-14 the owner authorized this branch, audit and plan and then
approved deferral and manual tracking. Follow [approvals](../../CONTRIBUTING.md#approvals).
The owner approved a documentation-only commit, push, draft PR and CI
checks, with merge subject to confirmation after CI. Keep this plan
Blocked in active/ after delivery. Gate 1 for dependency changes remains
pending. No dependency update or deployment is authorized.

- [x] 01. Match the GitHub alerts to installed versions and the baseline lockfile.
- [x] 02. Assess visitor, local and CI exposure and check release constraints.
- [x] 03. Record the owner's deferral decision, constraints and next manual review.
- [ ] 04. Refresh all four alerts and registry metadata. Stop for review if scope drifts.
- [ ] 04a. Gate 1. Record the owner's approved paths, remedy, checks and rollback.
- [ ] 05. In an isolated clone, test compatible SVG parent releases. Verify both paths resolve outside the affected ranges.
- [ ] 06. Separately test a compatible Markdown chain. Verify all KaTeX instances are patched or removed.
- [ ] 07. If either path remains blocked, record the parent constraints, owner, review date and mitigation. Do not mark it fixed.
- [ ] 08. Inspect manifest and lockfile diffs and run the acceptance checks below for each candidate and the combined result.
- [ ] 09. Obtain [independent review](../templates/review.md) of the exact snapshot and retest corrections.
- [ ] 10. Present the diff, residual risks and proposed delivery for Gate 2.
- [ ] 11. After authorization, verify PR CI. After a separately approved merge, confirm each alert's state on master.

## Verification

Windows x64, ru-RU, Europe/Moscow, Node 26.15.0 and npm 11.21.3.
GitHub's open alert list, npm explain for both packages and the lockfile
agree. Both package-lock-only npm audits exited 1. The full report counts
seven moderate and four low affected packages including their dependents.
Omitting dev dependencies leaves seven moderate entries. These trace to
the same four advisories, three when omitting dev dependencies.

The npm registry on 2026-12-14 lists css-what 8.1.0 as fixed. Latest
css-select 7.0.0 accepts ^8.0.0, but latest SVGO 4.1.0 still needs
css-select ^6.0.0 and css-what ^7.0.0. Latest Astro is 7.5.1.
Latest micromark-extension-math 3.1.0 requires katex ^0.16.0, excluding
the first fix 0.18.2 and latest 0.19.1. The installed Markdown parents
are current. A normal lockfile refresh cannot resolve these constraints.
Reject npm's proposed downgrades to Astro 5.15.9, astro-embed 0.13.1
and markdownlint-cli2 0.16.0 as a default remedy.

### Baseline execution evidence

In a clean local clone of the baseline, npm ci installed 552 packages
from the offline cache. Set NODE_V8_COVERAGE to separate private folders
for `npm run lint:md` and `npm run build`. Examine script URLs and function
counts across all child process reports.

- Lint passed on 49 Markdown files. The math syntax extension ran 49
  times. KaTeX loaded, but mathHtml, render and renderToString each had
  zero calls. Loading the module does not imply rendering a formula.
- Build and `npm run verify` passed. The 12 build coverage reports showed
  Astro activity and no script URLs under svgo, css-select, css-what or
  katex in node_modules. Both published SVG copies matched their inputs
  by SHA-256. The build contained 85 HTML pages and 448 files overall.
- These observations cover the current inputs and local commands only.
  They cannot exclude bundled implementations or different future paths.
  No live host, attack simulation, hosted CI run or dependency change
  was part of this audit. Independent validation remains pending Gate 1.

### Acceptance after approval

- Reproduce with npm ci. Compare npm explain, the complete lockfile and
  npm audit with and without dev dependencies. Check each GHSA separately.
  Require no new advisories or invalid peer dependencies. An unresolved
  path remains open even if the total affected package count falls.
- Run the [local CI sequence](../../docs/testing.md#select-checks), including
  check:docs, check:photos, lint:all, tests, build and verify. Check the diff
  before and after commands. Compare output paths and hashes for every
  HTML page, both SVG assets and the sitemap. Investigate any difference.
- Have a fresh validator confirm representative Markdown passes and a
  malformed heading still fails in a disposable copy. Verify a normal
  SVG asset and a guide containing math syntax without live integrations.
- Record hosted CI separately. Check Dependabot on the updated default
  branch before claiming GitHub closure. Keep partial results explicit.

## Review decisions

On 2026-12-14 the owner waived the GLM review for delivery of this audit.
Step 09 applies to a future remediation candidate. Keep raw reports outside Git.

## Risks and rollback

Cross-major overrides may break parsing or module loading. Do not use
automatic forced fixes. Stop on unrelated dependency churn, changed site
output without explanation or failing checks. Keep owner inputs private.
Preserve this baseline and the reviewed diff outside Git. Discard failed
isolated candidates. Restore only task-owned manifest and lockfile changes
together and rerun npm ci and verification before resuming.

## Handoff

- RWChallenge primary checkout on codex/dependabot-audit. The audit used
  master at 1318b7f4e835e89d281105e24f6c72af6543f341.
- The documentation delivery covers tasks/README.md and this plan.
  Recovery ID dependabot-audit-planning-02 predates the delivery decision.
- Audit complete. Both dependency chains are blocked upstream. Codex
  resumes with step 04 at the [next check](#follow-up). Start from current
  master after the documentation merge. Do not archive while blocked.

## Summary

2026-12-14. The baseline audit found no affected rendering or selector
processing path in the observed commands. All four advisories still apply
to installed versions. The owner accepted waiting for compatible updates.
Remediation, independent review and verification of closure remain open.
