# RWChallenge

Real World Challenge website [rwch.org](https://rwch.org).

## Development

Use Node.js 26 LTS and npm. Local development and GitHub Actions share the
exact version in [`.node-version`](.node-version). With fnm, run `fnm install`
and `fnm use` from the repository root. Run `npm ci` after switching versions.
Copy `.env.example` to `.env` for local payment and analytics configuration.
These public values are embedded in the site. Never put secrets in them.
A clean clone can build without either file or a photo archive.
Set both values for deployments and verify the payment recipient before publishing.

| Command | Purpose |
| --- | --- |
| `npm run dev` or `npm start` | Import new photos and serve http://localhost:3000 |
| `npm run images` | Import JPEGs manually, including while dev is running |
| `npm run lint:all` | Check source and scripts |
| `npm run check:tooling` | Type-check Node scripts and configuration files without emitting JavaScript |
| `npm run check` | Check tooling and the Astro site |
| `npm test` | Exercise photo imports in a temporary directory |
| `npm run build` | Import, check types and build dist |
| `npm run verify` | Check built pages, images, sitemap and canonical URLs |
| `npm run preview` | Serve the built site locally |

## TypeScript tooling

Node.js runs the scripts in `scripts/` directly. Use erasable TypeScript syntax
and explicit `.ts` extensions for local imports. The build checks these files
and the root configuration files against `tsconfig.node.json`. Astro uses
`tsconfig.json` for the site. ESLint loads its TypeScript configuration via `jiti`.

## Code style

Follow the [brace and blank line rules](AGENTS.md#coding-style).
Run `npm run lint:all` to check the same files as GitHub Actions.
For a targeted fix, run `npm exec -- eslint --fix path/to/file.ts`.

## Photos

Run `npm run check:photos` after staging photos. CI checks tracked JPEGs for a
maximum long edge of 2048 px and a file size of at most 3 MiB. It also rejects
tracked files under `originals/` and `.image-cache/`.

Keep a separate backup of your camera files. The local originals folder and
.image-cache are ignored by Git. Do not rely on them as a permanent backup.
Keep originals outside public and src. Use the same relative path under originals
as under src/content, for example

- Input — `originals/actions/images/2026/example/01.jpg`
- Commit — `src/content/actions/images/2026/example/01.jpg`
- Reference in `src/content/actions/2026.json` — `./images/example/01.jpg`

Use lowercase .jpg names for portability. The importer runs before startup and
build. It auto-orients and bounds large photos to 2048 px on the longest side
(JPEG quality 92, 4:4:4). Smaller upright photos pass through unchanged, including
metadata. Check photos for private metadata before committing. Other formats
stay under manual control. Astro generates the final optimized site images.

The importer checks file metadata first and skips unchanged pairs. If a target
has independent edits or the import cache is missing and versions disagree,
it stops. Back up both versions, choose the intended source, and move the
conflicting target aside before retrying. Removing an original never deletes
a tracked photo. Commit prepared photos and content together.

Keep node_modules/.astro/assets between builds to reuse processed images.
Running npm ci clears this local cache. CI restores it separately.
See [task history](tasks/README.md) for migration measurements.
