# Implementation roadmap

## Current state

**Phase 1 is complete:** local Laravel/CMS, read-only database, client theme and public-reference discovery are documented in this directory. The Next.js directory was empty at the start of the audit and no application/frontend code has been created in this phase.

Proceed only after review of the discovery pack and the confirmation decisions in `content-reconciliation.md`.

## Phase 2 — Foundation and design system

1. Initialise Next.js in the empty project using App Router, TypeScript strict mode and a minimal supported dependency set.
2. Establish source boundaries: `app/`, `components/`, `features/`, `lib/`, `data/`, `types/`, `public/` and `docs/`.
3. Implement design tokens, global CSS, type scale, grid/gutters, focus styles, image conventions and the `EditorialHeadline` component.
4. Create a data-provider interface and fixture provider; presentation components must consume domain objects rather than embedded copy.
5. Implement metadata helpers, canonical URLs, `robots.ts`, sitemap scaffolding, structured-data helpers and a custom 404.

**Acceptance:** TypeScript/build checks pass; global styles demonstrate sharp button geometry and fitted-line headlines at 320–1440px; mock site is blocked from search indexing by default.

## Phase 3 — Global architecture

1. Build server-rendered site shell, skip link, accessible header, desktop mega menu and independently engineered mobile navigation.
2. Build search entry point, breadcrumbs, footer and legal/support/navigation groups.
3. Add content list primitives: page headers, feature story, editorial rows, campaign cases, resources, opportunities, media tiles, filter bar, pagination and empty states.
4. Test keyboard/focus, Escape/outside-click, focus return, body-scroll locking and no layout shift on sticky-header changes.

**Acceptance:** navigation works with mouse, keyboard and touch-style viewport testing; every global control has visible focus and useful labels; no menu relies on hover alone.

## Phase 4 — Homepage

1. Rebuild the supplied homepage order as a curated editorial progression: lead proposition, current update/action, work areas, proof/impact (only verified), feature story, learning/participation and newsletter/support.
2. Use mock data representing long/short titles, portrait/landscape imagery, missing optional media and empty module states.
3. Use art direction and focal point data rather than a permanent dark hero wash.

**Acceptance:** one clear primary action, no generic card grid, stable responsive images, accurate mock-state labels and a coherent mobile reading order.

## Phase 5 — Route families

Implement in dependency order:

1. `/news`, `/news/[slug]` and `/learning`, `/learning/[slug]`
2. `/campaigns`, `/campaigns/[slug]`, safe filters and prototype action disclosure
3. `/our-work` and six work-area landing pages
4. `/belonging-forum`, `/services`, opportunity/grant/programme routes and media/archive routes that are approved by the content reconciliation
5. Informational, search and 404 routes; retain a route redirect manifest for legacy URLs

**Acceptance:** all supplied theme pages have an intentional mapped route, or an explicit documented deferral; no blank/broken client-side interaction or pretend submission remains.

## Phase 6 — Refinement and verification

1. Test at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px.
2. Run automated build/type/lint/a11y checks appropriate to the chosen setup, then manual keyboard/screen-reader and contrast checks.
3. Check image payloads, LCP candidates, layout shift, reduced-motion paths, metadata, structured data, 404/sitemap/robots and link integrity.
4. Review every component with realistic fixture extremes: long titles, absent images, unpublishable/expired status and empty collection.

**Acceptance:** testing checklist is completed with actual evidence, open exceptions have owners, and client visual approval is obtained before API work.

## Phase 7 — Backend/API integration (separate authorisation)

1. Finalise read-only Laravel API versioning, resource transformations, publication guards, CORS/cache policy and media URL strategy.
2. Add required migrations/Filament resources for work areas, curated modules, media metadata and confirmed new content types.
3. Swap the fixture provider for the Laravel provider one domain at a time; keep contract tests and mock fallbacks.
4. Add write flows only after form privacy/consent/security review. Payments, petition signatures, applications, comments and subscriptions each require independent implementation/testing.
5. Execute approved legacy redirects and migration cutover/revert plan.

## Dependencies and decision gates

| Gate | Why it blocks the next step |
| --- | --- |
| Client approval of the proposed information architecture | Determines the public meaning of work areas, services and external sister sites. |
| Commerce decision | Prevents accidental removal of existing store/cart/order functionality. |
| Verified copy/metrics | Prevents unsubstantiated impact claims entering the new homepage. |
| Content-owner decisions on forms/comments | Determines privacy, moderation and data-retention work. |
| Deployment/domain strategy | Determines robots policy, canonical base URL, image domains and redirect execution. |

## Delivery order recommendation

Approve Phase 1 → build the global system and homepage with fixtures → approve visual/design system → complete content route families → pass QA → authorise backend API/migration scope. This sequence keeps design approval separate from irreversible CMS/database decisions.
