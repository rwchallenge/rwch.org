# Documentation map

Start with the row closest to the change. For collaboration use the
[contribution guide](../CONTRIBUTING.md) and [task index](../tasks/README.md).

## Find the right source

| Task                           | Read now                                                                                                                                                                                                                   | Guide                                                 | Update when                                           |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| Explain the community          | [About](../src/pages/about.astro)                                                                                                                                                                                          | [Mission and vocabulary](project.md)                  | Ownership, terms or supported languages change        |
| Trace a URL                    | [Pages](../src/pages), [site config](../astro.config.ts) and [layout](../src/layouts/BaseLayout.astro)                                                                                                                     | [architecture.md](architecture.md)                    | Routes, rendering or build boundaries change          |
| Add an event                   | [Schema](../src/content.config.ts), [category and status keys](../src/components/Action/types.ts), [annual files](../src/content/actions), [components](../src/components/Action) and [action pages](../src/pages/actions) | [content.md](content.md)                              | Fields, year rules, slugs or publication rules change |
| Start a new year               | [Desktop years](../src/components/Header/NavAction.tsx), [mobile years](../src/components/Header/NavMobile.tsx) and [redirect](../src/pages/actions/index.astro)                                                           | [Year rollover](content.md#first-build-of-a-new-year) | A new year or navigation change                       |
| Edit another collection        | [Teams](../src/content/teams), [resources](../src/content/resources), [investors](../src/content/investors) and [schema](../src/content.config.ts)                                                                         | [content.md](content.md)                              | Collection fields or data locations change            |
| Add a photo                    | [Photo workflow](../README.md#photos), [importer](../scripts/images.ts) and [checks](../scripts/check-photos.ts)                                                                                                           | [images.md](images.md)                                | Import paths, metadata, limits or output change       |
| Change navigation or a gallery | [Mobile header](../src/components/Header/HeaderMobile.tsx), [menu](../src/components/Header/NavMobile.tsx), [carousel](../src/components/Carousel.tsx) and [styles](../src/styles)                                         | [frontend.md](frontend.md)                            | UI patterns, accessibility or hydration change        |
| Choose checks                  | [Commands](../README.md#development), [CI](../.github/workflows/check.yml) and [output checks](../scripts/verify.ts)                                                                                                       | [testing.md](testing.md)                              | Scripts, coverage or CI change                        |
| Inspect donations or analytics | [Public names](../src/env.d.ts), [form](../src/components/Pay/PayYoomoney.tsx) and [notification handler](../public/PayYoomoneyNotification.php)                                                                           | [integrations.md](integrations.md)                    | Providers, data flows or embeds change                |
| Understand delivery            | [Local Dockerfile](../Dockerfile) and [CI](../.github/workflows/check.yml)                                                                                                                                                 | [deployment.md](deployment.md)                        | Hosting, release or recovery changes                  |
| Understand a past decision     | [Task history](../tasks/README.md)                                                                                                                                                                                         | [decisions/README.md](decisions/README.md)            | A decision is made or superseded                      |
| Set up another client          | [Agent entry point](../AGENTS.md)                                                                                                                                                                                          | [Client observations and fallbacks](agents.md)        | Client version, mode or discovery changes             |

## Resume or review work

1. Find the active plan in the [task index](../tasks/README.md). Read the
   handoff and latest verification before changing anything.
2. [Compare the checkout](../AGENTS.md#review-and-handoff) with that record.
   Confirm the branch, base, HEAD and pending files. If work is missing,
   locate the verified copy with the owner before attempting recovery.
3. Check [permissions](../CONTRIBUTING.md#approvals). Record
   progress in the task before transferring it to another agent.

## Maintain the map

Keep setup commands in the [root README](../README.md) and startup guidance
in [AGENTS.md](../AGENTS.md). Update the task index as plans change status.
[Contributing](../CONTRIBUTING.md) owns language and approval rules. Update
the [task](../tasks/templates/task.md) and [review](../tasks/templates/review.md)
templates when the required handoff fields change.

Update the relevant guide with its implementation. Link to the authoritative
rule or measurement. Keep guides near 150 lines and decision records near
60 where practical. Update this map when a document moves or changes scope.
