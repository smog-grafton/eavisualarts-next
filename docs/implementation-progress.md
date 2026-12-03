# Implementation progress

Updated 3 December 2026. Phase 1 was approved and frontend implementation is underway. Laravel, its database and the client theme are reference-only.

## Editorial and learning refinement (current work)

- Shared hero headline uses cloned inline fragments with increased leading and reduced vertical padding so naturally wrapped lines are separated.
- Global search opens in a focus-managed overlay, using a mock search provider covering stories, work, programme descriptions, campaigns, resources, quizzes and film links.
- `/learning/quizzes` and `/learning/quizzes/[slug]` provide three sample quizzes with typed questions, explanations, deterministic scoring, local resume and review. The embedded quiz uses the same engine. Quiz content requires EAVA editorial review before publication.
- The footer credits Smog Coders. Integration requirements are recorded in `future-api-contracts.md`.
- Verification: the shared headline was measured on 11 hero pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; all measured line fragments had gaps and no horizontal overflow. Desktop and mobile screenshots were inspected. Playwright verified desktop and mobile search, focus, Escape, query clearing, scroll restoration, quiz incorrect/correct/multiple answers, refresh/resume, scoring, restart and invalid quiz routes. Keyboard checks cover answer selection, submission guard and separate quiz attempts; independent score tests cover exact, incomplete, extra and duplicate selections. The production build, strict TypeScript and lint passed. Full screen-reader, contrast and performance audits remain outstanding.

## Implemented

- Next.js App Router, strict TypeScript, ESLint, mock repository and locally copied theme images.
- Responsive shell, grouped desktop menus, mobile navigation with focus containment and scroll lock, footer, search and fitted-line headline component.
- Homepage; `/our-work` and six work-area routes; `/belonging-forum`; `/services`; `/news` and story details; `/campaigns` and campaign details; `/learning` and resource details; search and 404.
- Search and resource filtering, learning quiz, AI safety checklist, metadata defaults, route metadata, sitemap and restrictive robots policy.
- Subscription, signature, donations and applications are not connected. Campaign pages identify the preview and link to the existing website; services use email.

## Known work still required

- The 13 theme routes have corresponding pages, but the interior pages currently use abbreviated sample content and need editorial depth and page-by-page design refinement against the source. The supplied forum tabs, fuller learning material and impact modules are not fully recreated.
- Mock story bodies are illustrative summaries, not verified full articles. Replace them with approved public content before publication.
- Add route-specific structured data, complete legacy URL reconciliation, richer mock scenarios, pagination and API provider contract tests.
- Complete visual review of every route and interaction. Desktop homepage and a 390px mobile page have been viewed in Chrome; this is not a comprehensive visual QA pass.
- Perform manual keyboard, screen-reader, contrast and performance testing. No WCAG conformance claim is made.
- Confirm commerce/account migration, source citations for impact claims, and editorial/CMS ownership of new work areas.

## Verification

- `npm run build`, `npm run typecheck` and `npm run lint` passed after the final application edits.
- HTTP checks returned 200 for the 13 main theme pages, representative detail routes, search, robots and sitemap; an unknown path returned 404.
- Desktop home and mobile page screenshots were viewed; the header logo was corrected after the first inspection.
- Playwright checked all 13 main theme pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px after styles loaded. No horizontal overflow or HTTP failures were found; mobile menu open/Escape and desktop menu open/Escape checks passed. This automated sweep does not replace full visual or assistive-technology review.
- Playwright interaction checks passed for the resource filter, quiz feedback, site search and AI checklist.
