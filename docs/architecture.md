# How a page reaches the site

Follow one event from [the annual JSON](../src/content/actions/2026.json)
through [collection validation](../src/content.config.ts) to
[the action routes](../src/pages/actions). The annual file supplies the year.
Each item supplies a slug and props. The detail page wraps the action
component in [BaseLayout](../src/layouts/BaseLayout.astro). For example,
`kvl-m1-r1` renders at `/actions/2026/kvl-m1-r1/`.

## Build boundaries

1. [npm scripts](../package.json) run the local JPEG importer before dev,
   start and build. With no originals it exits without writing photos.
2. Build runs the Node type check and Astro check before static generation.
   [tsconfig.node.json](../tsconfig.node.json) covers root config files and
   scripts with NodeNext, erasable syntax and no emit. [tsconfig.json](../tsconfig.json)
   covers the site, Astro types, React JSX and the `@/*` alias to src.
3. Astro reads collections and [pages](../src/pages), renders layouts and
   components, and writes dist. [Site configuration](../astro.config.ts)
   connects React, Tailwind via Vite, prefetch and sitemap generation.
   React markup can be generated at build time. A client directive marks
   a boundary where the browser also runs component logic.
4. Imported images go through the build pipeline. Files in [public](../public)
   are copied as assets. The PHP notification file needs a capable server
   to execute. Build success establishes no server behavior.
5. Run `npm run verify` separately against dist. Publish only through the
   owner's release procedure. Never fix generated HTML by hand.

## Public routes

| URL                                                       | How the path is chosen                                                                                     |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `/`                                                       | Home hero, resources, current activities and community                                                     |
| `/about/`, `/rwchallenge/`                                | Separate Astro pages                                                                                       |
| `/actions/<year>/`                                        | One list per actions collection entry                                                                      |
| `/actions/<year>/<slug>/`                                 | One detail per annual array item                                                                           |
| `/teams/<slug>/`                                          | Team Markdown entry ID                                                                                     |
| `/resources/`, `/resources/<slug>/`                       | Index and resource Markdown entry IDs                                                                      |
| `/support/`, `/support/football/`, `/support/volleyball/` | General and team support pages                                                                             |
| `/robots.txt`                                             | [Static endpoint](../src/pages/robots.txt.ts) points to the sitemap index                                  |
| `/sitemap-index.xml`, `/sitemap-0.xml`                    | Generated sitemap index and current page list                                                              |
| `/PayYoomoneyNotification.php`                            | Copied [notification handler](../public/PayYoomoneyNotification.php). Never invoke it during route checks. |

There is no project 404 page in the current build. Confirm missing-page
behavior with the host rather than assuming a particular fallback.

Three additional pages use a timed HTML refresh in static output. Check the
generated destination as well as the source. The sitemap filter omits them.

| From           | Destination                                                     |
| -------------- | --------------------------------------------------------------- |
| `/actions/`    | `/actions/<build-year>/` using the build machine's current year |
| `/teams/`      | `/teams/football/`                                              |
| `/support/rw/` | `/support/`                                                     |

When changing routes, inspect [Head](../src/components/Head.astro), canonical
URLs, links from other pages, sitemap filtering and [verification](../scripts/verify.ts).

## Directory map

| Location                              | Responsibility                                                 |
| ------------------------------------- | -------------------------------------------------------------- |
| src/pages, src/layouts                | Route assembly, shared HTML shell and metadata                 |
| src/content, src/content.config.ts    | Data files, prepared photos and collection schemas             |
| src/components, src/styles, src/utils | Reusable UI, presentation and helpers                          |
| public, dist                          | Copied source assets and generated release output respectively |
| scripts, .github/workflows            | Local tooling and automated checks                             |
| docs, tasks                           | Current guides and work history                                |
