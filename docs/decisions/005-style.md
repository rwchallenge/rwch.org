# ADR-005 — Enforce braces and statement spacing

Status: Accepted

Evidence: [style rollout](../../tasks/archive/2026-12-12-eslint-style-rollout.md).

## Context

Single-line control flow and multiline statements need predictable visual
boundaries across script and component files.

## Decision

Keep [coding rules](../../AGENTS.md#coding-style) in [ESLint](../../eslint.config.ts)
after the Prettier preset. Use Prettier for wrapping and indentation.

## Alternatives and consequences

Relying on reviewer preference produces inconsistent results. Automated fixes
can create broad diffs. Separate mechanical changes and preserve blame context
using the [ignore list](../../.git-blame-ignore-revs).

## Verify

Run `npm run lint:all` and inspect the diff for unintended changes to markup,
comments or import groups. Verify referenced commits in a full history.
