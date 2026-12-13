# ADR-003 — Run tooling as native TypeScript

Status: Accepted

Evidence: [tooling migration](../../tasks/archive/2026-12-12-typescript-tooling-migration.md).

## Context

The scripts and site need different runtime and type-checking assumptions.
The project already pins Node for local development and CI.

## Decision

Use explicit .ts imports and erasable syntax for Node scripts. Type-check
scripts and configs with [the Node project](../../tsconfig.node.json).
Keep [site types](../../tsconfig.json) separate. ESLint loads its config via jiti.

## Alternatives and consequences

Keeping JavaScript with separate declarations would preserve two representations.
Compiling to a tooling output directory adds an execution step. Direct execution
requires the pinned runtime and deliberate avoidance of transform-only syntax.

## Verify

Run `npm run check:tooling`, `npm run lint:all`, `npm test` and the site build.
Review [script entry points](../../package.json) after renames.
