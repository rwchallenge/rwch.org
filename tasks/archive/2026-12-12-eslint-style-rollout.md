# ESLint statement style

Status: Completed

Apply the two readability rules from the YRD rollout to maintained scripts on
codex/astro-modernization. Keep JSX, Astro markup, generated files and imports intact.

- [x] Baseline at 06a98a6 with Node 24.22.1, ESLint 10.17.0 and Prettier 3.10.2. No issues.
- [x] Check effective rules and compare linted files before and after activation.
- [x] Preview only the two targeted fixes, format and verify repeatability.
- [x] Isolate mechanical edits and document local and GitHub checks.
- [x] Run tests, build and verify the site.

## Summary

- ESLint Stylistic 6.1.0 and curly are enabled after the Prettier preset.
  Effective configs covered the same 89 tracked TS, TSX, Astro and MJS files.
- Fixed 5 curly and 50 padding errors in 19 files. Mechanical commit
  68b53c29bdf6c641fd8c643e2e8560c1982b5430 is listed in .git-blame-ignore-revs.
- Checked early exits, loops, else-if, switch clauses, Astro frontmatter
  and adjacent one-line statements. Interface method signatures are supported,
  ordinary property signatures are outside the statement rule.
- Restricted ESLint fixes to those two IDs. Repeating the Prettier and ESLint
  cycle produced identical files. Diff review found only braces and whitespace.
- npm run lint:all, npm test, npm run build (85 pages) and npm run verify passed.
  The existing GitHub Actions job already runs these commands on pushes and PRs.
