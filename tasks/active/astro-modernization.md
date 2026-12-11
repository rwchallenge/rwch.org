# Astro modernization — V1

Status: Active
Branch: codex/astro-modernization
Baseline: 47510fa

## Intent and acceptance criteria

Make local editing and production builds faster for the maintainer. Keep Russian content,
public URLs, visual design, interaction and payment behavior intact. Visitors should get
optimized assets and accessible controls. A clone must build without the original archive.

## Specification

Use stable npm packages compatible with Node 24 and migrate the content schema and routes
together. Preserve yearly action arrays and Markdown paths. Compare generated HTML paths.
Import JPEGs from a private originals tree into src/content before dev and build.
Keep original bytes locally, avoid repeated encodes and leave unchanged outputs untouched.
Measure a cold image cache, repeat build and first dev response on the same machine.
Check representative galleries and keyboard interaction. Review client islands, metadata,
structured data, robots and sitemap. Use Modern Web Guidance before frontend edits.
Run checks on pushes and pull requests with read-only permissions. Publish a draft against master.
No redesign, paid services, history rewriting, deleting originals or merging.

## Plan and checkpoints

- [x] Record baseline timings, paths and asset sizes before changing packages.
- [ ] Upgrade dependencies and migrate collections. Check types and route parity.
- [ ] Back up and verify originals before import. Test repeat runs and absent originals.
- [ ] Audit frontend and address performance, accessibility and metadata findings.
- [ ] Document commands and add CI. Run lint, tests and clean install/build checks.
- [ ] Compare measurements and publish the branch and draft PR. Verify CI.

## Risks

Guard against accidental source replacement and committing private files. Keep the Git
history intact, so full clones still include the old blobs. Review peer constraints
before choosing versions. Keep public configuration out of CI logs.

## Verification

Baseline on Windows, Node 24.21.0. npm run build 78.96 s cold and 69.75 s warm (315 cache hits). 85 HTML paths, 461429 bytes of JS. Direct dev CLI to localhost, first smokeonthewater HTML 13.01 s and 16 images 15.23 s cumulative, server ready 5.67 s. One successful isolated sample.
