# Testing checklist

**Status, 3 December 2026:** The application build, TypeScript and lint passed. The 13 main pages were checked for HTTP status and horizontal overflow at the nine listed widths using Playwright; desktop/mobile menu open and Escape were exercised. Desktop homepage and one mobile page were visually inspected. Unchecked items remain open and no WCAG conformance claim is made.

**Integration, 5 December 2026:** Four isolated in-memory SQLite feature tests passed 54 assertions covering publication guards, filters, details, consent, duplicate signatures, verification, counts and throttling. A local browser journey checked database-driven news and campaigns, article metadata, live search, hero playback/pause and reduced-motion fallback. Rich-content sanitization tests passed, as did a production dependency audit after the PostCSS override. Actual Filament login/publishing, real email delivery and production deployment were not tested. Further screen-reader, security and performance review is required before production cutover.

Editorial/search/quiz refinement: browser checks measured gaps between headline fragments on 11 hero pages at all nine widths. Desktop and mobile screenshots, desktop/mobile search, scroll/focus restoration, quiz incorrect and multiple-answer feedback, refresh, scoring, restart, invalid-slug behaviour, keyboard answer selection and submission guards were checked. Independent scoring tests cover set equality. These checks do not constitute a complete accessibility audit; empty quiz collections and full keyboard-only quiz paths still need additional testing.

## Build and code quality

- [x] Next.js production build succeeds.
- [x] TypeScript strict-mode check succeeds.
- [x] Lint checks configured by the project pass.
- [ ] No unused client components or unnecessary heavy dependencies.
- [ ] Server Components are default; client boundaries are documented for menus, dialogs, filters and other true interactions.
- [ ] Mock data is isolated behind repository/data-access interfaces.

## Route and content coverage

- [ ] Homepage, all 13 supplied-theme route families, search and custom 404 have intentional outcomes.
- [ ] Every route has title, description, canonical URL and social image/fallback.
- [ ] Article, campaign, programme, opportunity and resource routes render breadcrumbs and appropriate structured data.
- [ ] Existing Laravel public URLs have a reviewed redirect map; commerce/account routes are not accidentally dropped.
- [ ] Long headline, missing image, empty collection, expired opportunity, completed campaign and paginated collection fixtures have been tested.
- [ ] Mock UI never reports a successful real subscription, signature, application, quote request or donation.

## Responsive visual review

Perform each representative page at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px.

- [ ] No unintended horizontal scroll or clipped focus outline. (Automated horizontal overflow checks passed at all nine widths; focus outlines still need manual review.)
- [ ] Header has no layout shift; mobile navigation is not a shrunken desktop menu.
- [ ] Headline background fragments wrap cleanly with long and short dynamic titles.
- [ ] Every tap target is at least 44 by 44 CSS pixels or has equivalent usable spacing.
- [ ] Images preserve intentional subject focus; source/caption/alt context remains accurate.
- [ ] Grids change information density rather than merely shrinking desktop cards.
- [ ] Body copy, dates, filters and form labels remain readable without zoom.
- [ ] Fixed/sticky elements do not obscure anchored content or mobile browser controls.

## Keyboard and screen-reader behaviour

- [ ] Skip link goes to the page main landmark.
- [ ] Heading hierarchy is logical; there is one page `h1`.
- [ ] Desktop mega menu opens by keyboard, keeps focus within relevant controls, closes on Escape/outside click and returns focus to its trigger.
- [ ] Mobile navigation manages initial focus, return focus, scroll lock and nested back controls.
- [ ] Dialogs use labelled semantics, focus containment and an Escape/visible close path.
- [ ] Tabs, filters, search and pagination work using keyboard alone and announce meaningful changes.
- [ ] Focus is visible in all colour contexts and meets contrast requirements.
- [ ] Icons/media controls have discernible names; decorative images are hidden appropriately; editorial images have useful alt text.
- [ ] Forms associate every error/help message with its input and announce submission state in text.

## Motion, contrast and performance

- [ ] `prefers-reduced-motion` disables nonessential animation/autoplay and preserves full access to content.
- [ ] Any carousel/video/moving region is user-controlled and can be paused.
- [ ] Text/background and control-state contrast meet WCAG 2.2 AA.
- [ ] Hero/video has a poster/static fallback and does not contain unique essential information.
- [ ] Responsive images use correct dimensions, `sizes`, lazy loading below the fold and intentional priority only for LCP media.
- [ ] Performance review checks LCP, CLS, INP, image payload and unused JavaScript on a low-powered/mobile network profile.

## SEO and privacy

- [ ] Production base URL, canonical tags, sitemap and robots rules are verified.
- [ ] Mock/staging environments use `noindex` and cannot publish misleading search results.
- [ ] Structured data validates for its applicable schema types.
- [ ] Analytics/tracking are absent unless explicitly approved and documented.
- [ ] No private applicant, donor, signer, order, payment, contact or admin data reaches public HTML/API responses.
- [ ] Petition, application, donation and newsletter flows are independently security/privacy reviewed before release.

## Future API contract verification

- [ ] Laravel API Resources omit sensitive fields and enforce published/visible/date guards.
- [ ] Contract tests confirm fixture and API-provider shapes match.
- [ ] API pagination/filter/sort inputs are validated and bounded.
- [ ] Error, empty and unavailable states render clearly without exposing internals.
- [ ] Redirects, cache headers, CORS and media URL allow-lists are verified in staging.
