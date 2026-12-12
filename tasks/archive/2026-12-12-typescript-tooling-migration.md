# TypeScript tooling migration — V1

Status: Completed
Branch: codex/astro-modernization
Baseline: fbe5b67

## Intent and acceptance criteria

Maintain all six scripts and configuration files in strict TypeScript.
Keep existing npm commands, native Node.js 26 execution, image cache compatibility,
site output and both ESLint statement rules. No build step for tooling.

## Specification

Use ESM, a dedicated no-emit Node project, explicit Node types and jiti for
ESLint config discovery. Keep the site on Astro's strict configuration.
Check both projects during builds. Update workflow cache keys and contributor docs.

## Plan and checkpoints

- [x] Record baseline files and output. Confirm the runtime and loader requirements.
- [x] Migrate the three configs and three scripts. Update package scripts and CI.
- [x] Verify type coverage, formatting, lint, import tests and generated pages locally.
- [x] Update PR #1 and check a clean Linux install and build in GitHub Actions.

## Risks

Check native TypeScript syntax, relative extensions and inferred plugin types.
Preserve the lazy Sharp import and avoid touching photos on a cache hit.
Do not change frontend behavior, private originals or historical benchmark records.

## Verification

Local checks on Node 26.15.0 passed. tsc --showConfig lists all six files.
Prettier discovered prettier.config.ts. Both ESLint rules cover 89 files.
The importer test, npm run build and npm run verify passed. All 85 HTML paths
and per-page image counts matched the baseline. The build reused 315 transforms.

## Summary

Plan ab45aa5 and implementation 7c825e9 are in [PR #1](https://github.com/rwchallenge/rwch.org/pull/1).
The three root configs and three scripts now use TypeScript. Node runs the
scripts directly. The build runs `npm run check:tooling` before Astro checks
the application. No tracked MJS files remain. The local photo importer
reported zero updates. Both the [push](https://github.com/rwchallenge/rwch.org/actions/runs/48904511272)
and [pull request](https://github.com/rwchallenge/rwch.org/actions/runs/48904521782)
workflows passed after a clean install on Linux without the photo archive.
