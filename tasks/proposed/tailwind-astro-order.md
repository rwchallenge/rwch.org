# Investigate Tailwind class order in Astro

Status: Proposed
Priority: P3

## Why

With the current [Prettier configuration](../../prettier.config.ts),
the same shuffled utilities sorted in a TSX className but retained their
input order in an Astro class. Supplying the [stylesheet](../../src/styles/main.css)
did not change the result. Both probes retained every token.

## Open questions

Does the Astro parser expose static classes to the Tailwind plugin?
Can the same ordering be achieved in the CLI and VS Code without changing
dynamic expressions, custom classes or the rendered site?

## Acceptance

Reproduce the difference with static, responsive and arbitrary utilities.
Compare two formatting passes and ESLint fixes on Astro and TSX.
Document the cause or remaining limits. Verify any proposed change with
editor probes, output comparisons and a review of the affected templates.
