# Verify a change

Follow [setup](../README.md#development) with the pinned Node version.
Use an isolated checkout for a clean test. Include the reviewed pending
files and check their hashes first. Installing dependencies replaces the
local dependency tree. Build may write tracked photos if originals exist.

## Select checks

| Change                   | Automated checks                                                   | Manual evidence                                                                                     |
| ------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Docs                     | Run `npm run check:docs` and test checker changes with `npm test`. | Run `git diff --check`, inspect new files separately and follow instructions from a clean checkout. |
| Content or routes        | Build and verify                                                   | Inspect generated URLs, metadata, site navigation, year rollover and changed links.                 |
| JPEGs or importer        | Check staged photos, run tests, build and verify                   | Review orientation, metadata, crop, alt text and displayed size.                                    |
| UI                       | Lint, build and verify                                             | [Keyboard, motion and layout checks](frontend.md#two-regression-checks), loading and JS comparison  |
| Scripts or configuration | Lint, tests and build, then verify output                          | Exercise failures and compare tracked files before and after.                                       |
| Integration              | Build with public variables absent and inspect markup              | Inspect links and form fields offline. See [integration limits](integrations.md).                   |

Run `npm run lint:all` before any commit. For the complete local sequence
matching [CI](../.github/workflows/check.yml), run from the root and stop
on failure.

```sh
npm ci
npm run check:docs
npm run check:photos
npm run lint:all
npm test
npm run build
npm run verify
```

The workflow restores the Astro asset cache before building. A local cold
build can take longer. [Build scripts](../package.json) include type checks.
[Importer tests](../scripts/images.test.ts) use synthetic inputs including
an orientation tag and a conflicting local edit.

[verify.ts](../scripts/verify.ts) checks the robots sitemap URL, selected
pages (`/`, `/teams/football/`, `/resources/people/` and
`/actions/2023/smokeonthewater/`) and HTML containing a main element.
Renaming one of these paths requires reviewing the fixed assertions.
It looks for canonical URLs,
sitemap membership, specific malformed Open Graph tags and missing local
image sources. It does not visit every link, execute React, exercise timed
redirects or establish payment delivery. Verify changed output directly.

## Markdown workflow

Run `npm run lint:md` to check Markdown structure. The PR template and
site content get titles from their surrounding pages. Site checks also
cover fragments and trailing spaces. Preserve two spaces for a hard break.
See the [rules](../.markdownlint-cli2.jsonc) and [format exclusions](../.prettierignore).

Read the file, line and rule ID in each diagnostic. Correct heading levels
and fence languages by hand. To apply supported fixes to one guide, run
`npm run lint:md -- --no-globs --fix docs/testing.md` with its path.
Keep `--no-globs` to avoid including every Markdown file. Format just that
file with `npm exec -- prettier --write docs/testing.md`. Review the diff.
Use `npm run format` only for an intentional full pass over src and Markdown.

Run `npm run lint:all` again. It stops at the first failing stage in
ESLint, markdownlint and Prettier order. These checks do not apply fixes.
Run `npm run check:docs` separately for project conventions. For public
content changes, build, verify and inspect the affected pages.

## Documentation checks

[check-docs.ts](../scripts/check-docs.ts) checks working files listed by
Git, including non-ignored new files. Stage new guides before publishing.
It reads root Markdown, the PR template, docs and tasks. Site content,
private folders, temporary reviews and generated output are outside scope.
Failures identify the file and line. Reproduce the positive and negative
[fixtures](../scripts/check-docs.test.ts) with `npm test`.

Use inline relative links with URL-encoded spaces and parentheses, ATX
headings and exact lowercase fragments. Source links can use `#L2` or `#L2-L4`
in JS, TS, JSX, TSX, Astro, PHP, CSS, JSON, YAML and Dockerfile.
Close each code fence. The checker reads npm commands in prose, inline
code and lines beginning with npm in sh or bash blocks. Use text fences
for illustrative commands. Archived tasks keep historical commands.
It checks task status, index section, branch or priority, dated archive
names, completed checklists, decision numbers (including inline code),
statuses and evidence links. Document only commands backed by project
scripts when using npm script aliases. The checker flags common absolute
machine paths. Templates are guides, not indexed tasks.

Manually review external URLs, reference-style links, HTML, complex Markdown,
historical revisions and command semantics. Compare the workflow, public
configuration names and Node pin against their guides. Verify blame exclusions
in a full clone and record the omission in shallow checkouts.

## Environments and reporting

- A clean clone supports static builds using tracked photos without .env.
  To add a new original, use the owner's local [photo workflow](images.md).
- A local archive enables real imports. Review the diff before staging.
  Local Docker is for server-side testing under owner control.
- A cloud runner is an approved CI or build environment. It can check an
  authorized revision with dependencies and the Git metadata required for
  checks. A cloud client uses a remote AI model, even from a local CLI.
  Follow [sharing limits](../AGENTS.md#safety-boundaries) for such clients.
  Never supply private photos or payment data.
  Report missing history, browser or network access explicitly.
- For browser work use a preview, keyboard, viewport controls, motion
  emulation, network inspection and the accessibility tree. Record actual
  steps, expected and observed behavior. Never infer pass from source alone.

Record OS, build locale and time zone, revision or snapshot ID, command,
exit status, evidence, omissions
and outstanding risks. Separate local checks from the hosted workflow.
