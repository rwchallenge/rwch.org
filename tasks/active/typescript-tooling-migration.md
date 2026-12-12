# TypeScript tooling migration — V1

Status: Active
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

- [ ] Record baseline files and output. Confirm the runtime and loader requirements.
- [ ] Migrate the three configs and three scripts. Update package scripts and CI.
- [ ] Verify type coverage, formatting, lint, import tests and generated pages locally.
- [ ] Update PR #1 and check a clean Linux install and build in GitHub Actions.

## Risks

Check native TypeScript syntax, relative extensions and inferred plugin types.
Preserve the lazy Sharp import and avoid touching photos on a cache hit.
Do not change frontend behavior, private originals or historical benchmark records.

## Verification
