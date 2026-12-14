# Edit site content

Start with the [collection definitions](../src/content.config.ts).
The source paths below are relative to src/content. Confirm public wording
with the owner. The actions, teams and resources schemas accept `draft`.
No route or list currently filters on it. Keep unpublished material out
of a release checkout even if marked `draft: true`.

## Add an event

1. Choose the annual file in [actions](../src/content/actions). The file
   contains one JSON array. Append an object with an unused numeric id in
   that year and a unique, stable URL slug. The list sorts by descending id.
   Use the [2026 record](../src/content/actions/2026.json) for comparison.
2. Use keys from [Category and Status](../src/components/Action/types.ts).
   Both fields are optional strings in the schema. Always provide valid keys.
   [The list](../src/components/Action/ActionList.astro) dereferences the
   first match and [the detail page](../src/components/Action/Action.astro)
   uses string and map operations. Missing or unknown values can break a build.
   When adding a category, review the detail icon and label plus
   [card colors](../src/components/Action/ActionCard.astro). Both components
   branch on category keys. Adding an enum entry alone can leave a blank row.
3. Prepare [photos](images.md) and reference them relative to the JSON file.
   Omit an absent gallery. Use the separate welcome and result blocks for
   introductory material and outcomes.
4. Run `npm run build`, `npm run verify` and `npm run preview`.
   For a worked example with a gallery and video inspect `/actions/2026/` and
   `/actions/2026/kvl-m1-r1/`. Check title, dates, order, gallery, links,
   canonical URL and sitemap entry. Never submit a donation.

Minimal illustrative object for a disposable checkout. Choose a free id
before inserting it. Remove test data after checking the generated page.

```json
{
  "id": 90001,
  "slug": "example-meetup",
  "title": "Встреча участников",
  "description": "Знакомство с участниками сообщества.",
  "category": "RWAction",
  "status": "Target",
  "begin": "2026-12-20"
}
```

| Field           | Editorial check                                                                                                                                                                                                                                                                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| status          | Target means planned, Active ongoing and Archive finished. Only the first two appear on the current-year home list and expose event support. Annual lists include finished entries.                                                                                                                                                             |
| begin, end      | Use a valid date such as `2026-02-06`. Omit unknown dates in new data. Existing entries also use `"end": ""` for an unknown end.                                                                                                                                                                                                                |
| url, place      | Supply a complete URL. A place needs name, url and address together.                                                                                                                                                                                                                                                                            |
| welcome, result | Each needs header and an array of content strings. An image is optional. The renderer joins strings without separators and inserts raw HTML. Review every tag and link. Never paste untrusted markup. Archived records whose welcome block contains «Ищем поддержку» render only the welcome image; the welcome header and content stay hidden. |
| images          | Supply relative paths such as `./images/2026/kvl-m1-r1/01.jpg`. Omit the key when empty. The schema accepts `[]` but the page can still show the photo heading.                                                                                                                                                                                 |
| video           | Check the actual embed. The component recognizes YouTube and parses VK links containing `/video<owner>_<id>`. Extra URL parameters can disrupt that parsing.                                                                                                                                                                                    |
| pubDate         | The schema expects a Date and does not convert a JSON string here. Leave it out unless the loader and schema have been tested together.                                                                                                                                                                                                         |

## Check rendered dates

The schema converts nonempty strings with `new Date` without checking validity.
The detail page uses `toLocaleDateString()` with the build environment's locale
and time zone. A date-only string starts at UTC midnight. For `2026-02-06`
expect 6 February in the Russian copy, for example `06.02.2026`. A US locale
can display `2/6/2026` and a zone west of UTC can show 5 February. Record the
build locale and zone. Inspect both dates and search generated pages for
`Invalid Date`. The verifier does not catch these errors.

## First build of a new year

1. Confirm the local year of the build machine. Add the four-digit year
   JSON file with an array of approved events. Keep prior files. The filename
   determines the route even for a season that spans years.
2. Update both hard-coded lists in [NavAction](../src/components/Header/NavAction.tsx)
   and [NavMobile](../src/components/Header/NavMobile.tsx). Add the new path
   and year label, keep older links and move «Активности текущего года.»
   to the current desktop entry. Follow the frontend change rules.
   Review the fixed year link in [About](../src/pages/about.astro) with
   the owner. It illustrates past activities. Preserve historical event URLs.
3. Build and preview. At 859 and 860 CSS pixels open each menu and follow
   the new and previous years. Check a detail URL from each list. The
   [redirect](../src/pages/actions/index.astro), home list, current-year
   heading and home card links depend on the build clock. Check the status
   badge too. Cards hide it when the end date falls outside the build year.
4. Check all [redirects](architecture.md#public-routes). Without a matching
   file the actions refresh can lead to a missing page and the home list
   can be empty. A successful verify run does not establish menu coverage.

## Other content

Review embedded HTML and links in team and resource Markdown before publishing.
Both templates render the body. Before renaming any slug check inbound links
and the [fixed verification paths](testing.md#select-checks).

- [Teams](../src/content/teams) use Markdown with title, description, sort,
  images and url in frontmatter. Follow football.md. Check the gallery,
  links and rendered body at `/teams/<filename-without-extension>/`.
- [Resources](../src/content/resources) use Markdown with title, description
  and numeric sort. Follow people.md. Check the index and detail page.
  Both Markdown collections allow a skills array. Keep IDs stable. New IDs
  may need visual treatment and navigation updates in the components.
- [Investor profiles](../src/content/investors) use one JSON object per file
  with numeric id, name and image. Optional title and url appear on About.
  See the [owner's definition](project.md#vocabulary-for-editors).
- [About](../src/pages/about.astro) also has a separate founder card with
  inline text. Editing owner.json updates the list, leaving that text intact.
  Check the [direct imports](images.md#direct-about-imports) before cleanup.
