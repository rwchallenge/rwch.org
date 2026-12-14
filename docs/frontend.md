# Frontend field guide

Start with [the layout](../src/layouts/BaseLayout.astro) and the nearest page.
Use the Modern Web Guidance skill for frontend edits. Keep the present visual
language unless a redesign is explicitly in scope.

## Reuse the site

- [main.css](../src/styles/main.css) defines layer order, font setup and
  dark variant. [theme.css](../src/styles/theme.css) defines the Inter stack,
  heading sizes, line heights, radii, animations and the 860 px md breakpoint.
  Check [base.css](../src/styles/base.css) before overriding global elements.
  Review [post styles](../src/styles/post.css) for article content and
  [support styles](../src/styles/support.css) for donation layouts.
- Match nearby rounded cards, dark surfaces, accent colors and typography.
  BaseLayout currently adds the dark class even when a light preference
  is stored. The [header switcher](../src/components/Header/index.tsx) is
  commented out. Check contrast in the rendered dark UI. Keep text labels so
  color is never the sole distinction.
- Look first at [Container](../src/components/Container.tsx),
  [SectionHeader](../src/components/SectionHeader.tsx),
  [Button](../src/components/Button.tsx) and [Icon](../src/components/Icon.tsx).
  For Tabler icons follow the individual icon imports in Carousel. Give the
  control an accessible name even when the icon is decorative.
- [Accordion](../src/components/Accordion.tsx) and [desktop navigation](../src/components/Header/NavRoot.tsx)
  use Radix primitives. The [donation form](../src/components/Pay/PayYoomoney.tsx)
  uses Headless UI fields and radio controls. Check existing keyboard behavior first.

## Choose a rendering boundary

Keep static page structure in Astro. React components used solely to render
markup can stay without a client directive. Add browser code when the visitor
needs interaction. Check whether a parent already owns the interactive tree.

| Timing         | Existing examples                                                                              | Review question                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| client:load    | Both headers in BaseLayout, HomeHero on home, PayYoomoney on support cards and eligible events | Does this need to be interactive immediately? CSS visibility alone does not prevent loading. |
| client:visible | Event and team carousels, annual action FAQ and support FAQs                                   | Does the static content work until the component reaches the viewport?                       |

On an equivalent production build compare the same route before and after.
In browser Network disable cache, reload at the same width, filter JS and
record transferred bytes and request count. Repeat after scrolling to the
island. Keep these numbers separate from total JS on disk. No fixed JS
budget has been agreed. Explain increases and check for new shared imports.

## Two regression checks

Use a production preview with keyboard input, responsive sizing and motion
emulation. Suggested widths are 375, 859, 860 and 1280 CSS pixels. Use WCAG
2.2 AA as a review target. These checks alone cannot establish conformance.

1. [Mobile header](../src/components/Header/HeaderMobile.tsx) controls
   [mobile-nav](../src/components/Header/NavMobile.tsx). Tab to the trigger,
   open with Enter and Space in separate runs and inspect the accessible
   name and expanded state. Tab through links. Press Escape inside the header
   and confirm focus returns to the trigger. Closed links should leave the
   tab order. Cross 860 px and check desktop navigation and fixed-header
   overlap. Check zoom, visible focus and long labels.
   At [year rollover](content.md#first-build-of-a-new-year) compare desktop
   and mobile year links with the annual data files.
2. On a team page scroll to the [gallery](../src/components/Carousel.tsx).
   Check previous/next wrapping and the play/pause labels. Hover and keyboard
   focus should pause playback. Enable reduced motion before loading and
   again while playing. Confirm autoplay stops and the slide transition
   disappears. Check the live region when paused and make sure controls
   remain operable with a keyboard.

Inspect rendered image dimensions, alt text, layout shifts and the first
visible image request. About currently uses lazy loading on its imported
photos. Evaluate above-the-fold images separately before copying that pattern.
See [photo handling](images.md).

Record URL, build revision, browser, viewport, input sequence, motion
preference, expected and observed behavior and any missing test capability.
Keep Russian copy, document language and accessible labels consistent.
For future English content allow longer strings, review date formatting and
metadata and agree on localized URLs before introducing links.
