# Refresh current activities for season 2026/2027

Status: Completed
Branch: zcode/actions-2026-refresh
Baseline: 56cc76bedd0506bc1115d3c37e7480c514e0faaa (master)
Task coordinator: ZCode agent
Stage: Archived after passing checks on the draft PR. Merge pending.

## Scope

The site shows the finished 2025/2026 KVL second round and a Target
football championship as current activities, while the club plays the
2026/2027 KVL season and has finished its 2026 football season by winning
the city championship. Refresh `src/content/actions/2026.json`, hide the
support invitation of archived welcome blocks at render time in the
action component (per amendment 13 such blocks render only their image),
add prepared galleries to the new records and update the
two team pages under
`src/content/teams/`: the football page gains the new champion title
(I место) and fresh photos, the volleyball page gets the updated
tournament list and fresh photos. Site visitors see current activities
immediately. The component changes cover the welcome guard and gallery
slide wrapping in `Action.astro` and the gallery slide wrapping in
`Team.astro`. Schema and navigation are unchanged.

Teams pages:

- `src/content/teams/football.md` — add to «Достижения команды» the new
  title: I место Чемпионата СПб по футболу 2026, linked to
  `/actions/2026/spbchamp`, format 11×11 (plain «I место», no
  «Чемпион города» label per the owner); update the «Команда играет в
  ведущих турнирах» link from `/actions/2025/spbchamp` to
  `/actions/2026/spbchamp`.
- `src/content/teams/volleyball.md` — rewrite «Сейчас наши команды
  играют в турнирах» with the four new season records: RWChallenge —
  Медиум-Юг; Патриот RW — Хард-В C; RWChallenge 3 — Медиум-Юг, группа D;
  RWChallenge (w) — Женская лига С-Юг, группа В, all four as Markdown
  links to the new `/actions/2026/kvl-*` pages in the style of the
  existing list; the old women's line with its stray `</a>` and the
  external «Ходячие Мертвецы RW ГСТ» line are removed.
- Fresh photos: `football.md` gallery gains the owner-provided awards
  photo of the 2026 championship (2560×1707 JPEG with an FFSPB
  watermark; import name `01-spbchamp26.jpg`; private source, locator in
  the owner's note) placed first in the images list, then the rfs.ru
  protocol shot as `01-rus3div.jpg`; the rest of the gallery keeps its
  order. `volleyball.md` gallery gains the six approved team photos
  (same sources as the record galleries, import names `09-kvl2627-m1.jpg`,
  `10-kvl2627-m2.jpg`, `11-kvl2627-m3.jpg`, `12-kvl2627-w1.jpg`,
  `13-kvl2627-w2.jpg`, `14-kvl2627-w3.jpg`).

Record table for 2026.json (the list sorts by descending id, so Active
records render first):

| id  | slug                 | title                                           | status  | begin       | end        | url                                                                         | place                              |
| --- | -------------------- | ----------------------------------------------- | ------- | ----------- | ---------- | --------------------------------------------------------------------------- | ---------------------------------- |
| 10  | kvl-rwchallenge-w-r1 | КВЛ Сезон 2026/2027 Первый круг RWChallenge (w) | Active  | first match | omitted    | https://v-open.spb.ru/component/volleychamp/?view=players&tid=1215          | Школа 553                          |
| 9   | kvl-rwchallenge-3-r1 | КВЛ Сезон 2026/2027 Первый круг RWChallenge 3   | Active  | first match | omitted    | https://v-open.spb.ru/component/volleychamp/?view=players&tid=1306          | Школа 553                          |
| 8   | kvl-patriot-rw-r1    | КВЛ Сезон 2026/2027 Первый круг Патриот RW      | Active  | first match | omitted    | https://v-open.spb.ru/index.php?option=com_volleychamp&view=players&tid=537 | Школа 553                          |
| 7   | kvl-rwchallenge-r1   | КВЛ Сезон 2026/2027 Первый круг RWChallenge     | Active  | first match | omitted    | https://v-open.spb.ru/component/volleychamp/?view=players&tid=920           | Школа 553                          |
| 6   | rus3div              | Третья лига 2026. Финальный этап                | Archive | 2026-11-05  | 2026-11-11 | https://www.rfs.ru/3div2026                                                 | НФЦ Мацеста, Сочи                  |
| 5   | spbcup               | Кубок СПб по футболу 2026                       | Archive | 2026-05-25  | 2026-06-15 | https://stat.ffspb.org/tournament44316                                      | СКА Арена (as the 2025 cup record) |

Existing record edits:

- `kvl-m2-r1` (id 1), `kvl-m1-r1` (id 2), `kvl-w-r1` (id 3): status
  `Active` → `Archive`; set `end` to the club's last second-round match
  date from the KVL schedule (fallback: ask the owner).
- `spbchamp` (id 4): status `Target` → `Archive`; `end` set to
  `2026-10-31` (federation page states 01.04.2026–31.10.2026);
  `begin` set to `2026-05-20` — the club's first game of the tournament
  per the games calendar (round 1 window 20.05–22.05.2026).
- Welcome rendering: the JSON data stays untouched. `Action.astro` gains
  a server-side guard per amendment 13: for `status === 'Archive'`, a
  welcome block containing «Ищем поддержку» renders only its image —
  the header and all content stay hidden; if the block has no image,
  the section is skipped. Welcome blocks without the phrase render as
  authored. Four of the 15 existing blocks carry the phrase (2024
  `spbchamp`, 2025 `spbchamp`, 2025 `ruscup`, 2026 `spbchamp`). The rule
  applies to `welcome` only, never to `result`.

Notes:

- Categories: `Volleyball` for the four KVL records, `Football` for both
  football records; every record carries a `description`.
- New records with an unknown end omit the `end` key entirely.
- The `spbcup` place repeats the 2025 record: both club matches in the
  2026 cup were played at СКА Арена (tournament calendar).
- `spbchamp` begin: the federation page states 01.04.2026–31.10.2026,
  the record now uses `2026-05-20` — the club's first game per the
  tournament calendar (owner decision on the review finding REV-04).
- The refresh is correct for builds during 2026: the home page and
  `/actions/` pick the build-year file and no 2027.json exists. After the
  New Year the active season needs the year-rollover task (2027.json and
  navigation lists) — a separate owner decision.
- Slugs follow the team names per the owner: `kvl-rwchallenge-r1`,
  `kvl-patriot-rw-r1`, `kvl-rwchallenge-3-r1`, `kvl-rwchallenge-w-r1`.
  They keep the `-r1` round marker, stay unique within 2026.json and do
  not collide with the existing `kvl-*-r1` second-round slugs, so no year
  suffix is needed.
- Descriptions reuse the existing pattern with divisions confirmed in the
  RW Volley weekly digests: RWChallenge — Медиум-Юг; Патриот RW — Хард-В C;
  RWChallenge 3 — Медиум-Юг, группа D; RWChallenge (w) — Женская лига
  С-Юг, группа В. Exact wording is verified against v-open.spb.ru.
- `rus3div` carries `./images/2026/rus3div/01.jpg … 11.jpg` — ten files
  numbered without 07 (portrait removed per amendment 11) — and a result
  block crediting «Фото: РФС» with a link to
  https://www.rfs.ru/3div2026/media.
- Each volleyball record carries a team gallery from the RW Volley
  `teams/` folders (photo table below). Named player portraits and PNG
  club illustrations stay out by default; the owner can attach them later.
- Researched facts (2026-12-14): first championship matches — RWChallenge
  11.10.2026, Патриот RW 11.10.2026, RWChallenge 3 08.10.2026 (vs
  «Лапти» 3:0), RWChallenge (w) 11.10.2026 (vs «Пудомяги» 3:0); KVL team
  pages confirm divisions RWChallenge — Медиум-Юг D and RWChallenge 3 —
  Медиум-Юг D. Second-round 2025/2026 last matches (KVL forum f=252/f=246
  results topics): RWChallenge 18.05.2026, RWChallenge 3 14.05.2026,
  RWChallenge (w) 17.05.2026. KVL history pages misspell the team as
  «RWChellenge 3»; the site keeps the correct «RWChallenge 3».

Affected paths:

- `src/content/actions/2026.json` — statuses and six new records
- `src/components/Action/Action.astro` — welcome render guard and gallery slide wrapping
- `src/components/Team/Team.astro` — gallery slide wrapping
- `docs/content.md` — one line documenting the hide rule
- `originals/actions/images/2026/rus3div/01.jpg … 11.jpg` and
  `originals/actions/images/2026/kvl-<team-slug>-r1/NN.jpg` — private
  inputs
- `src/content/actions/images/2026/…` — the same relative paths imported
- `src/content/teams/football.md`, `src/content/teams/volleyball.md` —
  trophy, tournament list and gallery updates
- `originals/teams/images/{football,volleyball}/NN.jpg` — private inputs
- `src/content/teams/images/{football,volleyball}/NN.jpg` — imported
- `tasks/active/actions-2026-refresh.md`, `tasks/README.md` — this plan

Guide changes: docs/content.md gains one line about the welcome hide
rule; docs/images.md describes the followed photo workflow unchanged.

Shared-file ownership: this branch owns its plan file and its own index
row. The only other active row (dependabot-audit, Blocked) is untouched.
Index coordinator for this cycle: the ZCode agent.

Acceptance criteria:

- `/actions/2026/` lists the four Active volleyball records first, then
  `rus3div` and `spbcup`, then the archived records.
- At a 2026 build the home page shows the four new KVL cards and no
  archived record from this change (home and `/actions/` use the
  build-year file; no 2027.json exists yet).
- In local preview all six new detail pages render with correct title,
  dates, place, link and status badge; the four edited archive URLs keep
  rendering; canonical URLs and sitemap entries exist for the six new
  pages.
- In preview `/actions/` redirects to `/actions/2026/`; each of the four
  archived pages shows the «завершена» badge with its end date; both
  updated football links on `/teams/football/` resolve.
- Welcome guard (amendment 13): archived pages whose welcome contains
  «Ищем поддержку» (`2024/spbchamp`, `2025/spbchamp`, `2025/ruscup`,
  `2026/spbchamp`) render only the welcome image where one exists
  (ruscup keeps its title image; the other three have none, so the
  section is absent); invitations without the phrase render unchanged
  (`2024/volley-fest`); a dist search scoped to the archived action
  pages finds no «Ищем поддержку» (the phrase legitimately stays in the
  `/teams/football/` heading); the Active/Target-with-phrase case does
  not exist in current data — the status condition is verified by code
  inspection and recorded as a limitation.
- The welcome guard is a server-side Astro change with no new client
  script; the component edit follows the coding style rules (braces,
  blank lines between multi-line statements). Preview additionally
  checks narrow and wide viewports, focus order of the remaining welcome
  links and reduced motion in the galleries.
- Galleries render on all five new records with photos: `rus3div` (10
  horizontal images in the agreed order, «Фото: РФС» credit visible,
  album link working) and the four volleyball records (per the photo
  table); gallery images resolve at width 1024; no `Invalid Date`
  anywhere in generated pages.
- Approved prepared JPEGs, the JSON, `Action.astro`, docs/content.md and
  both team Markdown files are staged together — 32 prepared JPEGs
  total (16 action + 8 spbchamp + 8 team) — then `npm run check:photos`
  runs against the staged set; before staging, `git status` and
  `git diff --cached --stat` confirm the exact file set; no
  `originals/` or `.image-cache/` paths staged.
- `/teams/football/` shows «I место Чемпионата СПб по футболу 2026» in
  «Достижения команды» with a working link to `/actions/2026/spbchamp`;
  the gallery leads with the awards photo, then the rfs.ru protocol
  shot; all images render.
- `/teams/volleyball/` shows the updated tournament list with working
  links to the four new `/actions/2026/kvl-*` pages, and the fresh team
  photos render in the gallery.
- `npm run lint:all`, `npm test` (required for a JPEG change),
  `npm run build`, `npm run verify` and `npm run check:docs` pass.

Exclusions: no rw-volley changes; no cup photos; no record deletions; no
English content; no schema changes; no About page media changes.

## Open questions

1. Resolved 2026-12-14: the owner set the `rus3div` venue name to
   «Национальный футбольный центр Мацеста» (Сочи, Адлерский район; URL is
   the tournament page).
2. Resolved 2026-12-14: end dates of the 2025/2026 second round found on
   the KVL forum (owner's pointer to section f=57; results topics f=252
   t=7582 and f=246 t=7586) — last matches: RWChallenge 18.05.2026,
   RWChallenge 3 14.05.2026, RWChallenge (w) 17.05.2026.
3. Resolved 2026-12-14: the owner provided the four KVL team-page URLs
   (tids 920, 537, 1306, 1215) and asked for team names in the titles.
4. Resolved 2026-12-14: the credit is implemented as a result block with
   «Фото: РФС» and the album link on the `rus3div` page; the owner saw it
   during self-review without objection.
5. Resolved 2026-12-14: the owner confirmed the exact volleyball photo
   selection and order (see the photo table); named portraits and PNG
   club illustrations stay out.
6. Resolved 2026-12-14: «Чемпион города» is I место Чемпионата СПб по
   футболу 2026; the owner asked to write just «I место» without the
   «Чемпион города» label.
7. Resolved 2026-12-14: football photos — the owner-provided awards
   photo first, then only the rfs.ru protocol shot.
8. Resolved 2026-12-14: the «Ходячие Мертвецы RW ГСТ» line is removed.
9. Resolved 2026-12-14: code rule per amendments 8–13 — archived records
   whose welcome contains «Ищем поддержку» render only the welcome
   image; the phrase exists in only 4 of the 15 blocks.

## Plan and approvals

Owner instruction (chat, 2026-12-14): archive the four current records;
add four KVL 2026/2027 team records per the RW Volley weekly digests
(titles confirmed: «КВЛ Сезон 2026/2027 Первый круг Муж / Муж 2 / Муж 3 /
Жен»); add Кубок СПб 2026 (no photos yet) and the Третья лига 2026 final
stage with 11 approved photos from rfs.ru ordered protocol → match 2 →
match 1 → match 3, starting with the captains' protocol shot; credit
«Фото: РФС». The owner approved self-research of KVL pages, descriptions
with divisions, and the record set.

Owner amendment (chat, 2026-12-14): use the owner-provided KVL links —
RWChallenge tid 920, Патриот RW tid 537, RWChallenge 3 tid 1306,
RWChallenge (w) tid 1215; put team names into the titles instead of
«Муж»/«Жен»; attach team photos from the RW Volley `teams/` folders per
the photo table.

Owner amendment 2 (chat, 2026-12-14): Патриот RW — only `team.jpg`;
RWChallenge 3 — the `-exposure` variant; RWChallenge (w) order — Kirey
`team-2160.png` first, Saturn `-short` second, FSIN `team.jpg` last.

Owner amendment 3 (chat, 2026-12-14): slugs follow the team names —
`kvl-rwchallenge-r1`, `kvl-patriot-rw-r1`, `kvl-rwchallenge-3-r1`,
`kvl-rwchallenge-w-r1` (no `-2027` suffix).

Owner amendment 4 (chat, 2026-12-14): update the teams subsections too —
the football page gains the new «Чемпион города» trophy, the volleyball
page gets the refreshed «Сейчас наши команды играют в турнирах» list, and
both team galleries gain fresh photos.

Owner amendment 5 (chat, 2026-12-14): write the football title as plain
«I место» without a «Чемпион города» label; football photos — the
owner-provided 2026 championship awards photo first, then only the
protocol shot from the rfs.ru set; drop the «Ходячие Мертвецы RW ГСТ»
line from `volleyball.md`.

Owner amendment 6 (chat, 2026-12-14): remove the «Ищем поддержку»
welcome block from the archived `spbchamp` record.

Owner amendment 7 (chat, 2026-12-14): if the welcome block remains in
records of previous years, remove it there too — the sweep covers every
annual file (15 blocks total).

Owner amendment 8 (chat, 2026-12-14): instead of deleting the blocks,
solve it in code — when a record is archived and its welcome block
contains «Ищем поддержку», the block is not rendered. Supersedes
amendments 6–7.

Owner amendment 9 (chat, 2026-12-14): more precisely, the guard strips
the «Ищем поддержку» fragment from the rendered welcome block; the rest
of the block stays. Refines amendment 8.

Owner amendment 10 (chat, 2026-12-14, self-review): gallery photos look
distorted (squeezed/stretched). Cause found: `Carousel.tsx` renders raw
images as flex children — items shrink to the container width and
stretch (default `align-items: stretch`) to the tallest slide, with
`object-fit: fill` distorting every non-matching photo; mixed aspect
ratios in the new galleries exposed the flaw on all action pages. Fix:
each slide is wrapped server-side in `Action.astro` into a full-width
non-shrinking centered box (Astro passes the slides to the hydrated
Carousel as one fragment, so the per-slide wrapping belongs in the Astro
template, not in `Children.toArray`), and gallery images render with
`max-h-[600px] w-auto` so every photo keeps its aspect ratio.

Owner amendment 11 (chat, 2026-12-14, self-review): remove the vertical
photo from the selection for now — galleries keep horizontal photos
only; reworking the Carousel to handle both orientations correctly is a
separate follow-up task. The portrait frame (ex-rus3div/07) is parked in
the private working folder and can return after that rework.

Owner amendment 12 (chat, 2026-12-14, self-review): replace the
`spbchamp` 2026 gallery photos with the owner's championship set
(`ChampCity/2026/sponsor/rd2/top`, eight 1800×1200 JPEGs without EXIF,
imported as 01–08.jpg) and replace the video with
https://vkvideo.ru/video-212289738_456240766. Replacement is complete:
the six previous gallery photos are removed from Git and the six
previous private originals are deleted as well (the owner confirmed
nothing of the old set should be kept).

Owner amendment 13 (chat, 2026-12-14, self-review): for archived records
the rule is widened — if the welcome block contains «Ищем поддержку», the
block renders only its `image`; the entire `content` (and the header)
stay hidden. Supersedes the fragment-level behavior of amendments 8–9.

Gate 1 (chat, 2026-12-14): approved by the owner — «Подтверждаю». Scope:
this plan as revised through amendments 1–9 and the three Codex
coordination rounds. Authorized actions: implementation and local
verification including preview; commit, push and PR remain behind
Gate 2.

- [x] Record the baseline and evidence of need.
- [x] Create the branch at the baseline.
- [x] Coordinate the plan with Codex (gpt-6.2-sol, high), three rounds;
      record dispositions in Review decisions.
- [x] Record Gate 1 approval from the owner with date and scope.
- [x] Import photos (`npm run images`), review metadata, sanitize if
      needed.
- [x] Implement the scoped change.
- [x] Update affected documentation (docs/content.md gains the welcome
      guard line).
- [x] Verify the acceptance criteria.
- [x] Record the independent review and dispositions.
- [x] Retest affected behavior after corrections.
- [x] Present the verified result for owner approval (Gate 2).

Gate 2 (chat, 2026-12-14): the owner approved committing the reviewed
`actions-2026-refresh` result, pushing `zcode/actions-2026-refresh`,
opening a draft PR against `master` and checking CI for that revision.
Merge and publication require separate approval.

Photo order (import names), sources are rfs.ru albums 8883 / 8872 / 8889,
photographer Валерия Лихачёва (РФС); working copies live in a private
folder outside the checkout, with the locator in an owner-controlled
private note:

| #   | Source file  | Shot                                           |
| --- | ------------ | ---------------------------------------------- |
| 01  | final-01.jpg | Captains and referees, protocol shot (match 2) |
| 02  | final-02.jpg | Team huddle, wide shot (match 2)               |
| 03  | final-03.jpg | Dribble past a sliding tackle (match 2)        |
| 04  | final-04.jpg | Strike with water spray, №6 (match 2)          |
| 05  | final-05.jpg | Aerial duel (match 2)                          |
| 06  | final-06.jpg | Goalkeeper №16 flying save (match 1)           |
| 07  | final-07.jpg | Captain celebrates a goal (match 1)            |
| 08  | final-08.jpg | №33 kicks past a defender (match 1)            |
| 09  | final-09.jpg | Shot on goal, №7 (match 1)                     |
| 10  | final-10.jpg | №20 hops over a tackle (match 3)               |
| 11  | final-11.jpg | Breakaway vs Красное Знамя (match 3)           |

Volleyball team photos (import names per record), sources live in the
RW Volley project outside this checkout:

| Record               | Import | Source                                                                   | Shot                            |
| -------------------- | ------ | ------------------------------------------------------------------------ | ------------------------------- |
| kvl-rwchallenge-r1   | 01.jpg | `teams/RWChallenge/team-short.jpg`                                       | Team group, blue jerseys        |
| kvl-patriot-rw-r1    | 01.jpg | `teams/Patriot RW/team.jpg`                                              | Team group, «мой Патриот»       |
| kvl-rwchallenge-3-r1 | 01.jpg | `teams/RWChallenge 3/IMG_20261207_003228-exposure.jpg`                   | Team group, thumbs up, brighter |
| kvl-rwchallenge-w-r1 | 01.jpg | `teams/RWChallenge (w)/2026-12-13_Kirey/team-2160.png` → convert to JPEG | Team with scoreboard, Kirey     |
| kvl-rwchallenge-w-r1 | 02.jpg | `teams/RWChallenge (w)/2026-11-29_Saturn/IMG20261129173755-short.jpg`    | Team with scoreboard, Saturn    |
| kvl-rwchallenge-w-r1 | 03.jpg | `teams/RWChallenge (w)/2026-11-21_FSIN/team.jpg`                         | Team group, FSIN match          |

The Kirey PNG (2160×1276, 5.6 MB) is converted to JPEG privately (fit
2048×2048, quality 92) before import: the importer skips PNG files, and
`check:photos` only guards JPEGs.

Steps after Gate 1:

1. Branch `zcode/actions-2026-refresh` created at the baseline (done).
2. Copy the 32 prepared JPEGs per the photo tables — 24 into
   `originals/actions/images/2026/<slug>/NN.jpg` (16 for the kvl and
   rus3div slugs, 8 for spbchamp) and 8 into
   `originals/teams/images/<section>/NN.jpg` — run `npm run images`,
   inspect metadata (EXIF on camera and awards files), sanitize and
   re-import if needed.
3. Verify the owner-provided KVL pages show the 2026/2027 first-round
   schedule; take first-match dates and second-round end dates from the
   season schedules on v-open.spb.ru; settle the open questions or ask
   the owner.
4. Edit `src/content/actions/2026.json` per the record table.
5. Edit `src/components/Action/Action.astro` per the welcome guard; run
   the Modern Web Guidance skill before the frontend edit (AGENTS.md
   rule). Add the guard line to docs/content.md.
6. Edit `src/content/teams/football.md` and
   `src/content/teams/volleyball.md` per the Teams pages scope.
7. Run the acceptance checks; inspect `/` (four KVL cards, status
   badges, links to the new slugs, no archived cards), `/actions/2026/`,
   the new detail routes, the galleries, `/teams/football/` and
   `/teams/volleyball/` in preview.
8. Independent review on a snapshot; record the verdict and dispositions.
9. Present the result for Gate 2.

## Verification

Build and verify run in an isolated copy of the checkout that carries
the whole reviewable result — the component edit, the docs line, the
JSON, both team Markdown files, the plan and index row and the prepared
JPEGs — verified against hashes per the snapshot procedure; the isolated
copy contains no `originals/` and no `.image-cache/`, so the importer
exits and the build uses the prepared committed JPEGs. Filter behavior
is verified both in the generated HTML and in preview. Record OS,
runtime, build locale and time zone, commands, outcomes, manual
evidence, skipped checks and limitations. The build locale and zone must
be recorded because date rendering depends on them. Record local and CI
results separately.

Implemented-checks record (2026-12-14, local):

- Environment: Windows, Git Bash, Node v26.15.0, build locale `ru-RU`,
  time zone `Europe/Moscow`; date-only strings render DD.MM.YYYY
  (sample 2026-02-06 → 06.02.2026).
- Commands: `npm run lint:all` pass; `npm test` 9 pass / 0 fail;
  `npm run check:docs` pass (46 files); `npm run build` 91 pages;
  `npm run verify` pass; `npm run check:photos` pass against the staged
  set (41 files: JSON, `Action.astro`, `Team.astro`, docs/content.md,
  both team Markdown files, 32 prepared JPEGs (16 action + 8 spbchamp +
  8 team), plan and index row, the year-rollover proposal; `git status`
  and `git diff --cached --stat` verified before staging).
- Photo audit: all 32 tracked JPEGs — no EXIF, ≤2048 px, ≤3 MiB. The
  eleven rfs.ru sources carried ~20 KB EXIF each and were re-encoded
  without metadata before import (≤2048 px files pass through with
  metadata); replacing teams/football/01-rus3div.jpg with the sanitized
  copy removed the one EXIF leak found on first pass.
- Dist checks (final, after amendment 13): six new routes exist; no
  `Invalid Date` in dist; «Ищем поддержку» absent from all dist/actions
  pages; /teams/football/ keeps the phrase in its own heading; the four
  phrase pages (2024/2025 `spbchamp`, 2025 `ruscup`, 2026 `spbchamp`)
  render no welcome header and no content — ruscup renders only its
  title image, the other three have no welcome section at all; the 2024
  volley-fest invitation is intact; the 2026 `spbchamp` gallery shows
  the eight championship photos.
- Preview (localhost, Chrome DevTools): home shows exactly the four
  KVL cards with «идет» and no archived cards; /actions/2026/ lists
  id-descending with «завершена» badges; rus3div shows its gallery all
  loaded, the «Фото: РФС» credit with the album link, place
  «Национальный футбольный центр Мацеста», dates 05.11.2026 —
  11.11.2026; 2026 spbchamp shows «завершена» with 01.05.2026 —
  31.10.2026; team pages render the four new tournament links
  (volleyball), the champion title and both football links, galleries
  complete (14 and 18 images, all loaded); narrow viewport (clamped
  501×844) has no horizontal overflow; welcome link DOM/tab order
  correct where welcome content renders, no positive tabindex;
  `prefers-reduced-motion` emulated without errors; console shows two
  pre-existing entries only (VK iframe allow warning; lazy-image
  dimension notice of the gallery component — outside this task).
- Limitations: the Active/Target-with-phrase case is not exercised (no
  such data exists); the status condition is verified by code
  inspection. Isolated-copy builds were performed for the working result
  and for the refreshed snapshot. CI results are pending (no push yet).
- Owner self-review fix (2026-12-14): the owner found gallery distortion
  on the new pages. Diagnosis: Carousel flex children shrank to the
  container and stretched to the tallest slide (`object-fit: fill`).
  Retest after the fix: rus3div (11 photos incl. one portrait) renders
  770×514 / 400×600 with zero distortion; kvl-rwchallenge-w-r1 renders
  770×455 / 770×526 / 770×578; 2026 spbchamp legacy gallery renders
  770×514 ×6; stepping verified 0% → −100% → −200%; screenshots
  confirmed. Snapshot regenerated after the fix (33 files; the patch and
  its SHA-256 are tracked in the snapshot folder per the handoff).
- Owner self-review round 2 (2026-12-14): the portrait frame removed
  from the rus3div gallery per amendment 11 — 10 horizontal photos
  remain; the prepared and sanitized copies are parked outside the
  checkout (private working folder) for the future carousel rework.
  Rebuilt and re-verified.
- Owner self-review round 4 (2026-12-14): welcome guard widened per
  amendment 13; retested in dist — the four phrase pages render no
  header and no content, ruscup renders its title image only,
  volley-fest keeps its authored invitation, phrase search still 0 on
  action pages. Gallery geometry re-checked after the slide wrappers
  moved to the Astro template — all photos render in natural aspect.
  Rebuilt and re-verified.
- Owner self-review round 3 (2026-12-14): `spbchamp` gallery replaced
  (8 photos) and the video updated; retested in preview — badge, dates,
  welcome list (3 items, no phrase), 8 gallery photos all 770×514
  undistorted and loaded on step, video embed
  `video_ext.php?oid=-212289738&id=456240766` renders.
- Review dispositions retest (2026-12-14): REV-04 — `spbchamp` `begin`
  set to `2026-05-20` per the games calendar; the page renders
  20.05.2026 — 31.10.2026. REV-05 — the year-rollover proposal
  formalized in `tasks/proposed/year-rollover-2027.md` and indexed.
- Post-review retest (2026-12-14): REV-01/REV-02 fixes verified in
  preview and in the isolated rebuild — both team pages render their
  slides undistorted with stepping (volleyball 14 slides including
  780×439…586 for the new photos; football awards and protocol photos
  780×520), and the rus3div credit reads «Фото: РФС…». Snapshot
  regenerated after the REV-01/REV-02 fixes (40 files).
- Independent review re-check (2026-12-14): the reviewer verified the
  refreshed snapshot — 41 staged files, all SHA-256, the home page, the
  2026 year list and redirect, all ten 2026 event pages, both team page
  link sets and the welcome rule in the archive; no functional gaps.
  Two P3 plan-hygiene findings (Scope and rollback breadth; the stale
  40-file retest number and review state) — applied here; `lint:all`,
  `test` 9/9, `check:docs`, `check:photos`, `build` and `verify` re-run
  on the final state.

## Review decisions

Independent review of the implementation result is required before Gate 2:
the change edits site content and adds photos, outside the small-edit
exception. Record the reviewer, reviewed snapshot, verdict, findings and
dispositions here.

2026-12-14 — plan coordination before Gate 1. Reviewer: Codex desktop
client (OpenAI Codex 26.1209), model gpt-6.2-sol, reasoning effort high
(owner-configured defaults), exec mode with a read-only sandbox. Target:
the uncommitted plan and index row on zcode/actions-2026-refresh at
baseline 56cc76bedd0506bc1115d3c37e7480c514e0faaa. Context exposure: the
coordinator's prompt and repository files only; no earlier chat or
verdicts. Verdict: ready for Gate 1 with edits («да с правками»).
Findings: (1, P1) add a home-page acceptance criterion and note the 2027
year boundary; (2, P1) stage approved JPEGs together with the JSON before
check:photos, keep npm test for a JPEG change, build in an isolated copy;
(3, P2) fix categories, required descriptions, unknown end keys, the cup
venue and the spbchamp begin discrepancy; (4, P2) spell out the manual
preview acceptance; (5, P2) record Gate 1 as an explicit owner decision
and describe a selective rollback; (6, P3) sync the checklist with the
actual state. Dispositions: every finding is incorporated in Scope, Plan
and approvals, Verification and Risks and rollback. The raw report stays
in chat per review retention.

2026-12-14 — second coordination round of the revised plan. Reviewer: the
same Codex client, model gpt-6.2-sol, effort high, read-only exec. Target:
the updated uncommitted plan and index row at the same baseline. Context
exposure: the coordinator's prompt, repository files and the round-1
record above. Verdict: not ready yet («нет») with six findings. Findings:
(1, P1) the Scope intro contradicted the championship outcome and the
archived record keeps its «Ищем поддержку» welcome block; (2, P1) team
galleries were missing from the import, staging and rollback steps;
(3, P2) date sources, the `spbchamp` begin principle and the РФС credit
link needed explicit anchors; (4, P2) manual acceptance lacked the
`/actions/` redirect, archived-page badges and end dates, and the
isolated-copy snapshot of prepared JPEGs; (5, P2) checklist and handoff
needed round tracking and explicit Gate 2 action scope; (6, P3) markdown
details on the team pages (achievement line form, stray `</a>`). The
reviewer also confirmed: ids 5–10 free, slugs unique, category and status
keys valid, volleyball links match the future routes, index row correct.
Dispositions: the intro is corrected; the welcome block moved to open
question 9; import, staging and rollback now cover
`originals/teams/images/`; the credit link is pinned to
https://www.rfs.ru/3div2026/media; step 3 pins the season schedule as the
date source; acceptance criteria extended; the checklist mentions both
rounds; Gate 2 wording requires recording the exact approved actions;
this round-2 record added. Raw reports stay in chat per review retention.

2026-12-14 — third coordination round after owner amendments 8–9 turned
the welcome cleanup into a component guard. Reviewer: the same Codex
client, model gpt-6.2-sol, effort high, read-only exec. Target: the
updated uncommitted plan and index row at the same baseline. Context
exposure: the coordinator's prompt, repository files and the earlier
round records in this section. Verdict: not ready yet («нет») with six
findings. Findings: (1, P1) Scope intro and Exclusions still claimed no
component changes while amendment 9 requires one, and the block-level
wording lingered; (2, P1) the filter must remove the whole paragraph —
in 2024 `spbchamp` the phrase spans separate array items opening and
closing the `<p>` — with the empty section defined as no content and no
image, and the docs line placed at the `welcome, result` field row;
(3, P1) acceptance criteria named the wrong 2024 record (volley-fest
instead of `spbchamp`) and a wrong kept-invitation example
(`winterfest` is an image directory; the event URL is
`/actions/2023/rwgames-final-fest/`), and the dist phrase search needed
scoping because `/teams/football/` has the phrase in a heading;
(4, P2) the UI check needed the server-side note, coding style rules
and preview viewport/focus/reduced-motion coverage; (5, P1) the plan
understated the import volume as 25 prepared JPEGs (17 action + 8 team)
without exact staging verification, full isolated-copy content and hash
comparison; (6, P2) checklist and handoff needed the third round
recorded. Dispositions: intro, exclusions and open question 9 now
describe the fragment-level guard; the welcome bullet pins the
paragraph-level removal, empty-section rule and `welcome`-only scope;
acceptance criteria list the four affected URLs, the volley-fest kept
example, the scoped dist search and the code-inspection limitation; UI
and verification sections gained the server-side, style, viewport,
focus and reduced-motion checks and the full isolated-copy hash
procedure; step 2 enumerates the 25 JPEGs; the staging bullet requires
`git status` and `git diff --cached --stat` confirmation; rollback
starts with unstaging; checklist says three rounds; this round-3 record
added; handoff progress updated. Raw reports stay in chat per review
retention.

2026-12-14 — independent review of the implemented result (before
Gate 2). Reviewer: the same Codex client, model gpt-6.2-sol, effort
high, read-only exec, working in the isolated review checkout
review-a2026 built from the applied snapshot. Context exposure: the
coordinator's brief, the authorized plan sections (front matter, Scope
with acceptance criteria, Verification), repository files and the
snapshot manifest; Review decisions and Plan and approvals were not
read. Target verification: branch and HEAD matched, 39 of the 40
brief-declared paths matched the manifest (the coordinator's brief
stated 40 — the final count is 39 after `Carousel.tsx` returned to its
baseline state), all SHA-256 matched, `git apply --cached --reverse
--check` passed. Verdict: Request changes. Findings: (REV-01, P2) team
page galleries render slides as raw flex children, stretching photos —
the pre-existing Carousel flaw surfaced on `/teams/volleyball/` by the
new mixed-ratio photos; (REV-02, P3) the rus3div credit wording said
«Фотографии» instead of the agreed «Фото: РФС»; (REV-03, P3) plan
snapshot numbers needed the final counts (39 files, ten rus3div files);
(REV-04, P3) the `spbchamp` begin date choice to be confirmed at
Gate 2; (REV-05, P2) the 2027 year rollover should become a separate
task before the first 2027 build. The reviewer also independently
verified hashes, JSON data, image headers (no EXIF/XMP/IPTC), dist HTML
and the absence of `originals/` and `.image-cache/`. Dispositions:
REV-01 — the same server-side slide wrappers and the `max-h-[600px]
w-auto` constraint applied in `Team.astro`; REV-02 — the credit now
reads «Фото: РФС…»; REV-03 — plan numbers updated; REV-04 — kept for
the Gate 2 decision; REV-05 — recorded as a follow-up beyond this task
(the year-rollover note in Scope; the existing annual-navigation
proposal covers part of it). Retested: rebuilt, verify clean, both team
pages render undistorted slides with stepping. Raw report stays in chat
per review retention.

2026-12-14 — re-review of the corrected result (after REV-01–REV-03
dispositions and the owner's REV-04/REV-05 decisions). Reviewer: the
same Codex client, model gpt-6.2-sol, effort high, read-only exec.
Target: the refreshed snapshot — 41 staged files at the same baseline,
hash-checked by the reviewer. Context exposure: the coordinator's brief
and repository files; earlier records in this section were visible.
Verdict: no functional gaps in the checked scenarios; ready for Gate 2
after plan hygiene. Findings: (1, P3) the Scope described a single
component change while `Team.astro` is also fixed, and the rollback
needed the six replaced championship photos restored from the baseline;
(2, P3) the recorded retest referred to 40 files while the staged index
holds 41, and the checklist and handoff still pointed to the first
review. Dispositions: Scope and the rollback bullet updated; the
re-verification of the current 41-file snapshot recorded in
Verification; the checklist and handoff updated. The reviewer ran
check:docs, check:photos, lint:all, the nine tests, the 91-page build
and verify, and preview-checked the home cards, the 2026 list and
redirect, all ten event pages, both team link sets and the welcome
rule. Raw reports stay in chat per review retention. REV-04 resolution:
the owner asked to take the
first-game date from the games calendar — it is 20.05.2026, so
`spbchamp` `begin` is set to `2026-05-20`; REV-05 — the year-rollover
proposal `tasks/proposed/year-rollover-2027.md` formalized and indexed
in the Proposals table.

## Risks and rollback

- Unknown category or status keys break the build — use existing keys only.
- Photo limits (2048 px, 3 MiB) — rfs.ru sources are 1600×900 JPEGs of
  0.2–0.6 MiB; volleyball camera JPEGs may be larger, the importer fits
  2048×2048 and re-encodes at quality 92, oversized outputs are
  re-exported privately. `check:photos` guards tracked files; EXIF
  (device, location) is reviewed and sanitized before import; named
  player portraits stay out unless the owner asks.
- Wrong KVL links or dates — verified against v-open.spb.ru during
  implementation; unresolved values go to the owner, never guessed.
- Component guard risk: `Action.astro` renders every action detail page;
  the guard is data-driven (phrase + Archive status) and non-matching
  records keep their content. Exercise one hidden fragment and one kept
  welcome in preview before review.
- Rollback: selectively unstage and revert the `Action.astro`,
  `Team.astro`, docs/content.md and 2026.json edits and both team
  Markdown files, restore the six replaced `spbchamp` gallery photos
  from the baseline version, remove the imported JPEGs this task
  created (plus their originals and private working copies) while
  keeping this plan and the index row; dropping the branch is a last
  resort only if it carries nothing else. Nothing is merged before
  Gate 2 and a separate merge approval, so there is no production
  effect until the owner publishes.

## Handoff

- Repository and checkout label — rwch.org working checkout; the locator
  stays in an owner-controlled private note.
- Branch and review baseline: zcode/actions-2026-refresh at
  56cc76bedd0506bc1115d3c37e7480c514e0faaa before the delivery commit.
- Reviewed inputs were fully staged
  (41 files: content files, components, docs, plan and index row, the
  year-rollover proposal, prepared JPEGs — the snapshot manifest lists
  every path); nothing unstaged or untracked.
- Partial staging — none.
- Snapshot — prepared at the private snapshot folder (staged.patch +
  hashes.txt covering every staged file); applied and hash-checked in
  the isolated review checkout; the isolated build passes. Patch SHA-256
  is recorded in the coordinator chat note (outside Git).
- Implementation, local verification and independent review are complete.
  The owner approved draft PR delivery on 2026-12-14.
- Draft PR #5 contains the approved result. The push and pull request
  workflows passed on the implementation revision. The PR checks show
  CI status for the archive revision. Merge and publication remain
  separate owner decisions.

## Summary

On 2026-12-14 the owner approved delivery in [draft PR #5](https://github.com/rwchallenge/rwch.org/pull/5).
The 2026 activity list now has four current KVL records and two new
archived football events. Four existing events were archived. The
team pages and galleries use 32 prepared JPEGs. The archived welcome
rule preserves the image when an invitation is hidden.

The implementation revision `46b53c3` passed local documentation, photo
and lint checks, nine tests, the 91-page build and output verification.
The [push run](https://github.com/rwchallenge/rwch.org/actions/runs/49378454665) and
[pull request run](https://github.com/rwchallenge/rwch.org/actions/runs/49378472112) passed before archival.
See [PR checks](https://github.com/rwchallenge/rwch.org/pull/5/checks) for the archive revision.

The [2027 rollover proposal](../proposed/year-rollover-2027.md) tracks
the first build of the new year. The PR was open as a draft at archival.
Merge and publication remain pending.
