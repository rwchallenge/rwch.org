# RWChallenge

RWChallenge brings people together for challenges in the real world.
A visitor can find an activity, see what a team has done, offer resources
or support the community. Football and volleyball are examples of that
mission. Keep room for activities outside sport.

## Ownership and scope

The founder is the current sole developer and makes final product and
engineering decisions. Participants also organize activities. Confirm
changes to the mission, public claims and donation destinations with the
founder. The public site is in Russian. English content, broader community
features and automated deployment are future directions.

These goals come from the owner interview on 2026-12-12. For current public
wording check [About](../src/pages/about.astro) and
[Challenge](../src/pages/rwchallenge.astro). Keep workflow language rules
in the [agent entry point](../AGENTS.md#communication-and-approvals)
until the contribution guide is in place.

## Vocabulary for editors

| Term | Meaning here | Evidence |
| --- | --- | --- |
| Action / активность | An event or challenge in a yearly list, with its own page and optional results | [Actions](../src/components/Action) |
| #rwchallenge / вызов | Invitation to take a challenge and support the community. The page says format details will follow. | [Challenge](../src/pages/rwchallenge.astro) |
| RWAction / RW активность | Category used for community activities such as RWGames | [Category keys](../src/components/Action/types.ts) and [examples](../src/content/actions/2023.json) |
| Team / команда | A group represented by a Markdown profile and gallery | [Teams](../src/content/teams) |
| Resource / ресурс | A way to help, such as people, equipment, places or finance | [Resources](../src/content/resources) |
| Investor / инвестор | A person or company contributing resources to develop RWChallenge | [Investor list](../src/components/Investor/InvestorList.astro) |
| Support / поддержка | General or team-specific donation options | [Support pages](../src/pages/support) |

The founder confirmed the Investor definition on 2026-12-13. A profile is
an editorial entry. A donation does not automatically create one.
Keep this glossary aligned with visible terms and owner decisions.
