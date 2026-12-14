# Contributing to RWChallenge

Start at the [task index](tasks/README.md). Find the current handoff and
compare it with your checkout. Use the [documentation map](docs/README.md)
to identify the source of each rule and the guides affected by your work.

## Language

Use Russian for owner conversations, progress updates and review reports.
Use English for technical documentation, plans, handoffs, code comments,
identifiers, branches, commits and pull requests. Keep Russian site copy and
examples intact. See [project scope](docs/project.md) for future languages.

## Roles

| Role        | Accountable for                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| Owner       | Product scope, priorities, publication of photos, final engineering decisions, release and approvals |
| Planner     | Evidence, open questions, risks, dependencies, steps and acceptance criteria                         |
| Implementer | Scoped changes, tests, documentation and a reproducible handoff                                      |
| Reviewer    | Independent findings on a specific version, delivered unchanged to the owner                         |
| Validator   | Trying the documented workflow in a fresh context and recording gaps                                 |

A contributor can plan and implement the same task. Use a different reviewer
for independent review. Give the validator an exercise without its solution.
Disclose prior exposure to the task without quoting private memory. A new
chat can inherit local context. Settle disagreements with reproducible
evidence and take unresolved product or policy questions to the owner.

## Approvals

Record the owner's instruction, date, scope and authorized actions in the
plan. Honor existing explicit permission within its scope. A client mode,
memory entry, reviewer verdict or task status cannot grant permission.

1. **Gate 1 — plan.** Obtain owner approval for the outcome, paths, tests,
   review checkpoints and recovery approach before implementation.
   Gate 2 applies even to commits of the plan and index. Track work in the
   [task lifecycle](tasks/README.md#lifecycle). If scope changes, confirm the
   additional scope before implementing it. A planned checkpoint can
   require a pause for team feedback.
2. **Gate 2 — result.** Present the reviewed changes, evidence, outstanding
   issues and intended delivery steps. Wait for owner approval before any
   commit, push or PR unless explicitly authorized earlier. Check exactly
   which actions are covered. Recheck material changes after approval.
3. **Merge and delivery.** Obtain separate permission to merge into master.
   The owner controls [production publication](docs/deployment.md) and
   [photo approval](docs/images.md). A merged PR does not publish the site.

A small edit fixes a typo or broken link in a technical guide with no
change to policy, behavior, site content, configuration, CI, scripts or
generated output. Public site links are outside this exception.
It may skip a plan, index row and independent review. Report the
diff and checks and retain the same approval requirements for Git actions.
Use the full workflow when in doubt.

**Examples.** Fixing a misspelling in a guide qualifies. Changing the meaning
of an approval rule in one line does not. Changing the event schema and both
menus needs a plan, content and UI checks and independent review.

## Branches and parallel work

Use `<client>/<task-slug>` for new agent branches unless the owner or
client requires another convention. Keep an existing branch through handoff.
Use one branch and worktree per concurrent implementation. Identify each by
repository, branch, base commit and a local checkout label. Keep the actual
path in an owner-controlled private note.

- Before editing, agree who owns each path. Assign one coordinator for shared
  files such as the task index. Each task branch carries its own plan and
  row together. Integrate another row with its plan or defer the row until
  the linked file exists in the receiving branch. Never publish a dangling row.
- If two copies already changed the table, compare each to the common base.
  Keep both task rows, reconcile competing changes to the same row with its
  owner, sort by the [index rules](tasks/README.md#lifecycle) and check links.
  Never replace the entire index with the other copy.
- A second worktree starts at a commit. Transfer pending edits explicitly
  using the procedure below. Avoid concurrent writers in one checkout.

## Review an uncommitted result

1. Verify repository identity, root, branch, base and HEAD. Run
   `git status --short --branch --untracked-files=all`, `git diff --cached`
   and `git diff`. Inspect new files directly. Distinguish branch changes
   since baseline from pending changes above HEAD.
2. Freeze the review input. Select only inspected task files. Save staged
   and unstaged binary diffs separately and copy approved new files with
   relative paths. Record deletions, renames, modes and SHA-256 hashes.
   Keep the manifest outside the checkout with a stable ID. Exclude ignored
   and private files, credentials, Git metadata and unrelated edits.
3. In a clean local checkout at the same HEAD, apply the staged patch to
   both index and working tree, then the unstaged patch to the working tree.
   Restore new files and verify statuses, deleted paths and hashes against
   the manifest. For a partially staged file compare both versions. If any
   path differs, reconcile the input before reviewing. Never overwrite an
   existing colleague's checkout to recreate a review.
4. Provide the [review brief](tasks/templates/review.md), acceptance criteria
   and verified input without the implementation chat or earlier verdicts.
   Share only authorized material with the named external client. Keep
   reviews read-only. Run build checks separately in an isolated copy.
5. Record decisions and retests against the revision actually reviewed.
   Follow [review retention](tasks/README.md#review-retention). Report the
   latest verified snapshot and the next action in the handoff.

### Snapshot example

Suppose only `tasks/README.md` has staged and unstaged edits and
`tasks/proposed/example.md` is new. Inspect both first. Run from the root
with a fresh private sibling directory named `snapshot` already created.
Substitute inspected paths including both sides of renames. Stop if a file
mixes unrelated work.

```sh
git diff --cached --binary --no-ext-diff --no-textconv --output=../snapshot/index.patch -- tasks/README.md
git diff --binary --no-ext-diff --no-textconv --output=../snapshot/work.patch -- tasks/README.md
git ls-files --others --exclude-standard -- tasks/proposed/example.md
git ls-files --stage -- tasks/README.md
```

Copy the new file byte for byte under its relative path in the snapshot.
Record the index mode and blob ID from the last command, the intent of
partial staging and the effective line-ending and filter settings.
Hash each surviving working file and both patches with PowerShell
`Get-FileHash -Algorithm SHA256 -LiteralPath tasks/README.md` or
`sha256sum tasks/README.md`, substituting each path. Verify the patch hashes
before applying them.

From a fresh sibling checkout with matching HEAD, filters and line endings,
skip each empty patch and stop on any error.

```sh
git apply --index ../snapshot/index.patch
git apply ../snapshot/work.patch
git ls-files --stage -- tasks/README.md
```

Restore the new file, compare index entries and repeat the status and hash
checks. Hash raw bytes without normalizing CRLF or LF. If checkout conversion
changes bytes, reproduce the source settings in the isolated copy and retry.

## Deliver approved work

- Follow [coding style](AGENTS.md#coding-style) and run
  [applicable checks](docs/testing.md) including `npm run lint:all` before
  committing. Inspect new files and staged changes. Make focused commits.
- Separate mechanical formatting from behavior. For a reviewed, purely
  mechanical change, record its full commit ID with a reason in
  [.git-blame-ignore-revs](.git-blame-ignore-revs) in a subsequent commit.
  Confirm it exists in a full clone. Never exclude a behavioral change.
- Push the approved branch, open an English draft PR against master and
  fill out the [PR template](.github/pull_request_template.md). Include
  documentation impact and remaining risks. Check CI on the latest revision.
- Archive verified work according to the [task index](tasks/README.md).
  Recheck links and CI after archival changes. Report the PR and merge
  state separately. Stop at the limits of the owner's authorization.
