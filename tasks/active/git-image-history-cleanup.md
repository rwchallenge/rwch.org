# Git image history cleanup — V1

Status: Active
Baseline: master at 9e0452a before rewriting

## Intent and acceptance criteria

Reduce the data transferred by an ordinary clone without losing photo paths,
current site content or the commit graph. Keep originals outside Git. Leave
unrelated historical images alone. Remove the merged local add-content branch
after the published history has been verified.

## Specification

Derive exact source-to-prepared blob IDs from the photo optimization commit.
Use a restored copy and git-filter-repo to replace only those blobs. Preserve
empty commits, merge parents, authors, dates and messages. Verify snapshots
before updating documentation and blame references. Keep the backup and
commit map outside the repository.

## Plan and checkpoints

- [x] Create and restore a full bundle. Check original photos against Git.
- [x] Rewrite the isolated copy and compare every historical tree and commit.
- [x] Check tracked JPEG sizes and reject private photo folders in CI.
- [x] Measure a fresh clone. Run integrity, clean install, lint, test and site checks.
- [ ] Obtain explicit publication confirmation before changing remote history.
- [ ] Publish with an exact lease, verify a new clone and CI, then retire add-content.

## Risks

Old clones and GitHub pull request refs can retain the original graph. Do not
merge old branches back into the rewritten history. Stop if remote master moves.

## Verification

The bundle restored successfully. All 332 original JPEGs matched their Git
blobs before optimization. Replaced 218 unique blobs across 234 paths.
All 49 snapshots matched the expected substitutions, including parent order,
author and committer metadata and messages. 45 commit IDs changed.
The tip tree stayed at 751920449bb91bfe9b443e1e78034741390bf50c.
The restored pack measured 1,183,648,911 bytes. A separate single-branch clone
of rewritten master used 260,328,938 bytes. Both copies passed git fsck.

The independent clone passed npm ci, lint:all, test, build and verify without
the original archive. Both builds produced 85 pages. After updating SHA
references, the photo check accepted the prepared sample and rejected the large
original and tracked files in both private directories. Current JPEGs are at most
2,002,423 bytes and 2048 px. The CI limits are 3 MiB and 2048 px.
