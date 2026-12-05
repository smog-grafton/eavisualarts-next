# Implementation progress

Updated 5 December 2026. News and campaign integration is underway across Laravel and Next.js; the original client theme remains read-only.

## Backend integration

- Laravel v1 public news and campaign resources, slug details, pagination, filters, categories and health endpoint are implemented. The frontend uses live server-side requests without a mock fallback; article content is allowlist-sanitized.
- Campaign signatures are enabled explicitly per campaign, validated, rate-limited and email-verified. The API reports verified and manual signatures separately. The local migration is applied; all existing campaigns default to signatures disabled until an editor enables them.
- The client video has been restored as a silent 749 KB derivative with a poster, playback control and reduced-motion/save-data support.
- The Next.js integration is tested on port 3001 because another process owns port 3000. No production deployment or production migration has been performed. See `backend-integration.md`, `api-contracts.md`, `database-changes.md` and `remaining-cms-requirements.md`.
- Final verification: isolated production build passed; local browser checks passed for real news/campaign list and detail pages, live search, metadata, video playback and reduced-motion fallback. Missing detail routes return HTTP 404 and `/blog/{slug}` returns 308. A separate process configured with an unreachable backend showed explicit unavailable states and no mock news fallback. Isolated SQLite tests passed 54 assertions across four tests. Full authenticated Filament publishing and actual mail delivery remain unverified.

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
- Newsletter, donations and applications remain unconnected. The real petition form is available only for an explicitly enabled and currently eligible Laravel campaign; services use email.

## Known work still required

- The 13 theme routes have corresponding pages, but the interior pages currently use abbreviated sample content and need editorial depth and page-by-page design refinement against the source. The supplied forum tabs, fuller learning material and impact modules are not fully recreated.
- News and campaign mock fixtures have been removed. Work areas, resources, quizzes and other documented areas still use mock data and require editorial verification.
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
