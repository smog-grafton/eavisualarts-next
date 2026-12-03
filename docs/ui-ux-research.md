# UI/UX research

**Research date:** 3 December 2026. Sources were inspected as live HTML:

- [Amnesty International — English homepage](https://www.amnesty.org/en/)
- [Current EAVA homepage](https://eavisualarts.org/)

No browser/device screenshot or interactive assistive-technology test was available during discovery. This document reports observable page structure and translates it into EAVA-specific requirements; visual and behavioural claims must be validated in Phase 6.

## What works on Amnesty International's public homepage

The live information architecture is decisive and task-led:

1. Global navigation separates **Who We Are**, **What We Do**, **Countries**, **Get Involved** and **Latest**, with search and a persistent donation action. Several groups expose useful sub-routes rather than burying them under one generic menu.
2. The first screen gives one urgent, image-backed story a simple next step. It is followed by a dedicated “Take action now” collection, rather than mixing every content type together.
3. News, causes, institutional trust and participation are separate editorial beats: action cards, a short organisational explanation, latest news, “Who we are”, “What we do”, “Get involved” and trending topics.
4. The footer continues the information hierarchy with grouped institutional, resource, participation and work links, then legal/accessibility routes.

The useful lesson is hierarchy and decision support, not the yellow palette or Amnesty's brand language. EAVA should apply this discipline through its own navy/orange editorial identity and East African visual culture.

## Current EAVA public website: migration cues

The live EAVA homepage exposes useful existing assets and service lines: About, Our Work, Gallery, Video Gallery, Programmes, Residency, Mural Jam, volunteer, donations, grants, educational resources, FAQs, fellowship and campaigns. It contains active programme, news, video, resource and campaign material that cannot be treated as disposable just because the client theme presents a more focused sitemap.

The current home also bundles a large amount of content on one page—organisation narrative, programmes, news, videos, initiatives, resources, fellowship, campaigns, FAQ, partners, newsletter and footer. The new homepage should curate a small number of strong editorial moments and use route-level discovery for depth.

## Applied EAVA experience principles

### 1. Lead with one proposition and one action

Use a single art-directed hero story/initiative at a time. The hero needs:

- A human/evidence-focused image or carefully compressed video poster.
- An accessible, semantic `h1` where each visual line receives its own tightly fitted rectangular background.
- One primary action and at most one secondary discovery action.
- A mobile-specific crop/focal point and a non-autoplay/static fallback on constrained or reduced-motion contexts.

This gives the client the protest-poster/editorial treatment requested without imitating Amnesty’s graphics or colour.

### 2. Make action, discovery and context visibly different

| Visitor intent | EAVA pattern | Priority content |
| --- | --- | --- |
| Act now | A campaign case with action goal, what changes, deadline/status and clear outcome | Petition/campaign CTA, concise factual context, privacy disclosure. |
| Understand | Editorial story/research layout with reading time, topic and related learning | News, reports, comics, explainers, video. |
| Participate | Opportunity or programme module with eligibility/deadline/status | Grants, programme applications, volunteering, events. |
| Explore the work | Work-area landing/mosaic with a lead story and a limited set of related items | The six client-theme work areas. |
| Support | Clear, separate donation pathway | Donation campaigns; never indistinguishable from petitions. |

### 3. Engineer navigation for the task, not just the page list

Proposed desktop top-level groups:

- **Our work** — six work areas, lead work/impact story and sister projects.
- **Stories & learning** — News, Learning Library, video/gallery and research.
- **Take action** — Campaigns, opportunities, volunteer/participation and donation.
- **About** — Organisation, team/contact and accountable institutional information.
- **Search** and a high-emphasis but non-pill **Support our work** action.

Desktop mega panels should open on deliberate click/keyboard activation, stay open while pointer/focus moves within them, expose grouped links and a carefully chosen featured item, close on Escape/outside click, and return focus to their trigger. They should use visible focus styling and not require hover.

Mobile is a separate dialog-like navigation: menu trigger, focus entry/return, scroll lock, clear close button, sub-menu drill-down with a Back control, 44px+ targets and persistent primary action. It should not be a shrunk desktop mega menu.

### 4. Build an editorial card family, not a card template

- **Lead story:** image or colour field, large headline, subject/date; no enclosing rounded box.
- **News row:** date/topic, text-first headline and optional thumbnail; supports long titles cleanly.
- **Campaign case:** current status/action, compact facts/progress and a clearly separated CTA.
- **Resource/publication:** document type, topic, author/date/file facts and open/download path.
- **Opportunity:** status, deadline, eligibility and application state take priority over image.
- **Programme/work-area tile:** editorial image and short proposition, used only as a route entry rather than a catch-all content card.
- **Video/gallery:** intentional fixed media frame, caption and runtime/album context.

### 5. Establish a calm, purposeful rhythm

Use a 12-column desktop grid, 6-column tablet grid and 4-column mobile grid with consistent outer gutters. Alternate full-bleed visual stories, restrained neutral bands and text-led stacks. Never use empty space merely to make a page seem premium; use it to separate decisions or create legible documentary/editorial pacing.

## Accessibility and performance requirements to carry into design

- WCAG 2.2 AA contrast, visible `:focus-visible`, keyboard-operable menus/filters/dialogs/tabs and semantic heading order.
- `prefers-reduced-motion` should disable auto-advance, parallax and nonessential transitions; any moving content has a pause control.
- Images need width/height or `sizes`, descriptive alt text rules and a focal-point model. Decorative image usage must be explicit.
- Prioritise local responsive images and limit client JavaScript to menus, search/filter state, dialogs and optional interactions.
- No mock form can claim a real submission. Form affordances should say “Demo” or show a disabled/prototype state until the real API and consent flows are authorised.
- Articles, campaigns, programmes and resources need breadcrumbs, meaningful URLs, route metadata, canonical URLs and structured data appropriate to their type.

## Research conclusion

The desired maturity comes from clear hierarchy, predictable routes, obvious participation options and confident editorial composition—not from copying Amnesty's visual identity. EAVA’s differentiator should be its artists, imagery, regional specificity and ability to make complex rights issues tangible.
