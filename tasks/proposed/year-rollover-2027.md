# Roll the site over to the 2027 activity year

Status: Proposed
Priority: P2

## Why

The home page and `/actions/` pick the build-year file and the year
menus are hard-coded. After the New Year the 2026/2027 KVL season is
still running, so without a 2027 file the home list empties and
`/actions/` points to a missing annual route.

Compare [annual-navigation.md](annual-navigation.md), which proposes
generating the year links from data instead of editing the menus.

## Open questions

- Which records move into `2027.json`: the still-running 2026/2027
  first-round records or fresh second-round records?
- Do the finished 2026 records keep their 2026 URLs (preserve
  historical routes)?

## Acceptance

Before the first 2027 build: `2027.json` exists with the approved
current records, both menus list 2026 and 2027, the redirect targets
`/actions/2027/`, the home list shows the running season and the annual
checks pass.
