# RWChallenge

Real World Challenge website [rwch.org](https://rwch.org).

Use the [documentation map](docs/README.md) to find editing guides,
source files and task handoffs. Agents start with [AGENTS.md](AGENTS.md).
See [Contributing](CONTRIBUTING.md) for roles, approvals and review.

## Development

Use Node.js 26 LTS and npm. Local development and GitHub Actions share the
exact version in [`.node-version`](.node-version). With fnm, run `fnm install`
and `fnm use` from the repository root. In a non-interactive shell, initialize
fnm or prepend the pinned installation directory to that session's PATH.
Check `node --version` and `npm --version` there. Run `npm ci` after switching versions.
Copy `.env.example` to `.env` for local payment and analytics configuration.
These public values are embedded in the site. Never put secrets in them.
A clean clone can build without either file or a photo archive.
Set both values for deployments and verify the payment recipient before publishing.

| Command                      | Purpose                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `npm run dev` or `npm start` | Import new photos and serve http://localhost:3000                              |
| `npm run images`             | Import JPEGs manually, including while dev is running                          |
| `npm run check:docs`         | Check guide links, commands, task metadata and decision references             |
| `npm run format`             | Format src and all project Markdown, including archived plans and site content |
| `npm run format:check`       | Check the same src and Markdown files without writing                          |
| `npm run lint:md`            | Check Markdown structure, including site-specific rules                        |
| `npm run check:photos`       | Check tracked JPEG limits and private folders after staging photos             |
| `npm run lint:all`           | Run ESLint, Markdown linting and the formatting check used in CI               |
| `npm run check:tooling`      | Type-check Node scripts and configuration files without emitting JavaScript    |
| `npm run check`              | Check tooling and the Astro site                                               |
| `npm test`                   | Exercise photo imports and documentation checks in temporary directories       |
| `npm run build`              | Import, check types and build dist                                             |
| `npm run verify`             | Check built pages, images, sitemap and canonical URLs                          |
| `npm run preview`            | Serve the built site locally                                                   |

## TypeScript tooling

Node.js runs the scripts in `scripts/` directly. Use erasable TypeScript syntax
and explicit `.ts` extensions for local imports. The build checks these files
and the root configuration files against `tsconfig.node.json`. Astro uses
`tsconfig.json` for the site. ESLint loads its TypeScript configuration via `jiti`.

## Code style

See [Coding style and targeted fixes](AGENTS.md#coding-style) and
[completion checks](AGENTS.md#completion-checks).

Install the [recommended VS Code extensions](.vscode/extensions.json).
Use Format Document for Markdown with Prettier. The markdownlint extension
reads the [CLI configuration](.markdownlint-cli2.jsonc). Run checks from
the repository root and follow the [Markdown workflow](docs/testing.md#markdown-workflow)
for targeted fixes. Review the diff before staging any bulk formatting.

## Photos

Keep camera backups private. Place an approved working copy under originals/
and run `npm run images`. The same relative path appears under src/content.

- Input — `originals/actions/images/2026/example/01.jpg`
- Commit — `src/content/actions/images/2026/example/01.jpg`
- Reference in `src/content/actions/2026.json` — `./images/2026/example/01.jpg`

Review metadata manually, stage the prepared photo and content together
and run `npm run check:photos` against the [JPEG limits](scripts/check-photos.ts).
Never stage originals/ or .image-cache/. Startup and build also run the
importer. See [photo workflow](docs/images.md) for conflicts, metadata,
cache behavior and output checks.
See [task history](tasks/README.md) for migration measurements.
