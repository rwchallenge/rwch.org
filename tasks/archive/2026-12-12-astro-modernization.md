# Astro modernization — V1

Status: Completed
Branch: codex/astro-modernization
Baseline: b0d21fb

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
- [x] Upgrade dependencies and migrate collections. Check types and route parity.
- [x] Back up and verify originals before import. Test repeat runs and absent originals.
- [x] Audit frontend and address performance, accessibility and metadata findings.
- [x] Document commands and add CI. Run lint, tests and clean install/build checks.
- [x] Compare measurements and publish the branch and draft PR. Verify CI.

## Risks

Guard against accidental source replacement and committing private files. Keep the Git
history intact, so full clones still include the old blobs. Review peer constraints
before choosing versions. Keep public configuration out of CI logs.

## Verification

Baseline on Windows, Node 24.21.0. npm run build 78.96 s cold and 69.75 s warm (315 cache hits). 85 HTML paths, 461429 bytes of JS. Direct dev CLI to localhost, first smokeonthewater HTML 13.01 s and 16 images 15.23 s cumulative, server ready 5.67 s. One successful isolated sample.

## Summary

Delivered on codex/astro-modernization in commits 040953b through 9dabd80.
[Draft PR #1](https://github.com/rwchallenge/rwch.org/pull/1) remains unmerged.
[Push checks](https://github.com/rwchallenge/rwch.org/actions/runs/48895903347)
and [pull request checks](https://github.com/rwchallenge/rwch.org/actions/runs/48896041673)
passed on Linux without originals or local environment files.

- Astro 7.5.1 glob loaders, render() and IDs preserve yearly records, Markdown and routes.
  Removed the redundant image cleanup plugin. TypeScript 6.0.3 is the latest compatible
  version for the checker and linter. npm audit reports 7 moderate entries via css-what.
- Verified byte-for-byte copies of 332 JPEGs before resizing 234. Total JPEG bytes
  dropped from 1,059,404,938 to 266,570,912. A second import rewrote zero photos.
  The importer test covers rotation, resizing, changes, missing archive and edit conflicts.
- Final npm run build including type checks took 44.39 s cold and 25.25 s warm.
  The 2048 px originals import was already complete. All 315 transforms were cached
  on repeat. Generated 315 WebPs, zero JPEGs, identical image counts on all 85 paths.
  The direct dev CLI took 4.69 s to readiness, 9.95 s to first gallery HTML and 14.30 s
  for all 16 local images. Each figure is one cumulative sample, excluding npm hooks.
- Static support links replaced a hydrated toggle. Removed Framer Motion, scoped icon
  imports and deferred FAQ and gallery hydration. JS output is 386728 bytes uncompressed.
  Modern Web Guidance informed loading priorities, reduced motion and keyboard behavior.
- Chrome checks covered the carousel, a narrow mobile menu with Escape and focus return,
  and the football support page. No payment submitted. Spot checks do not cover every photo.
- Added page descriptions and WebSite metadata. The verify script checks sitemap, robots,
  local images and canonical URLs. npm ci, lint:all, test, build and verify passed.
