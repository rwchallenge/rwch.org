# Git image history cleanup — V1

Status: Active
Branch: master
Baseline: 9e0452a in the pre-rewrite backup, corresponding to 59b8f1c after rewriting

## Intent and acceptance criteria

Reduce the data transferred by an ordinary clone without losing photo paths,
current site content or the commit graph. Keep originals outside Git. Leave
unrelated historical images alone. Defer local branch cleanup until the
published history has been verified and the intended branch is clear.

## Specification

Derive exact source-to-prepared blob IDs from the photo optimization commit.
Use a restored copy and git-filter-repo to replace only those blobs. Preserve
empty commits, merge parents, authors, dates and messages. Verify snapshots
before updating documentation and blame references. Keep the backup and
commit map outside the repository.

## Plan and checkpoints

- [x] Create and restore a full bundle. Check original photos against Git.
- [x] Rewrite the isolated copy and compare every historical tree and commit.
- [x] Update archived task SHAs and .git-blame-ignore-revs in the local candidate.
- [x] Commit the photo check and workflow step in the local candidate. Test locally.
- [x] Measure a fresh clone. Run integrity, clean install, lint, test and site checks.
- [ ] Obtain explicit publication confirmation before changing remote history.
- [ ] Publish the candidate with an exact lease and verify a fresh clone.
- [ ] Confirm that GitHub Actions runs the photo check on the published master.
- [ ] Verify published task and blame references and review PR #1 for old SHAs.
- [ ] Confirm which local branch to retire before deleting any branch.

## Risks

Old clones and GitHub pull request refs can retain the original graph. Do not
merge old branches back into the rewritten history. Stop if remote master moves.

## Verification

The bundle restored successfully. All 332 original JPEGs matched their Git
blobs before optimization. Replaced 218 unique blobs across 234 paths.
All 49 snapshots matched the expected substitutions, including parent order,
author and committer metadata and messages. 45 commit IDs changed.
The history rewrite alone preserved tree 751920449bb91bfe9b443e1e78034741390bf50c
at 59b8f1c in the trial clone. That snapshot predates the photo check.
The separate check clone contains the follow-up commit 0111a0c on top of
59b8f1c. It adds scripts/check-photos.ts, the check:photos npm script and
the workflow step, and updates the archived task SHAs and blame reference
from 68b53c2 to e754352. Review that commit for the publication changes.

The restored pack measured 1,183,648,911 bytes. A separate single-branch clone
of rewritten master used 260,328,938 bytes. Both copies passed git fsck.

The independent clone passed npm ci, lint:all, test, build and verify without
the original archive. Both builds produced 85 pages. After updating SHA
references, the photo check accepted the prepared sample and rejected the large
original and tracked files in both private directories. Current JPEGs are at most
2,002,423 bytes and 2048 px. The candidate checks a 3 MiB size limit and a
2048 px maximum long edge. The original master at 9e0452a has no such check.
