# Photo workflow

The founder approves publication and reviews photos manually. Confirm the
selection before staging. Keep the camera archive backed up separately.
Git ignores [originals/ and .image-cache/](../.gitignore). Keep originals
outside public/ and src/. Only approved prepared assets belong in src/content.
Never send originals or metadata dumps to an external service.

## Follow a JPEG

For the existing [volleyball event](../src/content/actions/2026.json),
the matching import path would be
`originals/actions/images/2026/kvl-m1-r1/01.jpg`.

1. Use a working copy of an approved source under originals/. Keep lower-case
   .jpg names and exact case throughout. Run `npm run images` from the root.
2. [The importer](../scripts/images.ts) mirrors the relative path under
   src/content. The committed input for this event is
   `src/content/actions/images/2026/kvl-m1-r1/01.jpg`. In 2026.json the
   corresponding path starts with `./images/2026/`.
3. Inspect the prepared file locally. In a metadata viewer examine location,
   capture time, device identifiers, author, comments and embedded previews.
   On Windows start with Properties → Details. If fields may be private,
   export a separate copy without metadata in a trusted local editor.
   Reopen it, check tags and orientation, then use that sanitized copy as
   the import source. Keep any uncertain file out of Git until reviewed.
4. Review the staged paths and run `npm run check:photos`. The
   [check](../scripts/check-photos.ts) lists tracked paths but reads files
   from the working tree. Avoid partially staged photos. It rejects tracked
   originals and .image-cache entries, JPEGs over 3 MiB or over 2048 px on
   either side. It cannot check consent or metadata.
5. Build and inspect the event gallery. The [action component](../src/components/Action/Action.astro)
   requests width 1024. Check the actual image URL in the generated page,
   its existence and displayed quality. Commit the prepared photo and JSON
   together only once authorized.

## Import behavior and recovery

| Situation                              | Expected action                                                                                                                                                     |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Clean checkout without originals       | The importer exits. Use the committed inputs for builds.                                                                                                            |
| Upright JPEG within 2048 px            | Bytes pass through, including metadata. A file can still exceed 3 MiB. Re-export a smaller working source and recheck. Repeating the same import cannot fix it.     |
| Oversized or rotated JPEG              | Auto-orient, fit inside 2048 × 2048 without enlargement and encode JPEG at quality 92 with 4:4:4 sampling. Inspect the result.                                      |
| Other format                           | The importer skips it. Manually review size, privacy, browser output and references. The JPEG check does not cover it.                                              |
| Independent edits or lost import cache | Back up both files, compare visually and choose the intended version with the owner. Move the conflicting target aside privately before reimport. Inspect the diff. |
| Removed original                       | The prepared file remains. Check references before considering deletion.                                                                                            |

The importer compares input and output stamps in `.image-cache/photos.json`
and uses digests when processing changed pairs. Keep this private cache
separate from Astro's generated asset cache in node_modules/.astro/assets.
A clean dependency install clears the latter. Dev, start and build run
the importer automatically. Inspect Git status after each run.

## Direct About imports

[About](../src/pages/about.astro) passes these direct imports to Astro Image.

- [about/images](../src/content/about/images) contains winterfest23, rwcafe23,
  summerfest22, football/{spbchamp-beach, spbcup24, spbsupercup25} and
  volleyball/{team1, team2, team-w}, all JPEGs.
- [teams/images/team.jpg](../src/content/teams/images/team.jpg) is referenced
  directly even without a matching team Markdown reference.
- [investors/images/owner.jpg](../src/content/investors/images/owner.jpg)
  appears in the founder card and in [owner.json](../src/content/investors/owner.json)
  for the separate investor list. Inspect both uses after replacement.

Match each rendered image by its alt text and check its actual src.
Identical input bytes can share output names across events and About.
Never copy generated hash names into source data.
