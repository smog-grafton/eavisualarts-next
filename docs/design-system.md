# Proposed design system

**Status:** Phase 1 specification. This is a design contract for implementation, not frontend code.

## Design character

EAVA should feel like an editorial arts-and-rights publication: direct, grounded, locally visual and participatory. The system combines the supplied navy/orange identity with sharp print/poster geometry, disciplined grids and photography that documents people, places and creative work.

It deliberately excludes the supplied theme's repeated 22px corners, drop-shadowed generic cards and pill buttons.

## Foundation tokens

| Layer | Direction |
| --- | --- |
| Ink | Deep blue-black/navy for primary surfaces and headings; near-black for long reading text. |
| Signal | EAVA orange for meaningful calls to action, key rules and active states—not decorative scatter. |
| Grounds | Warm cream for the default page, white for reading surfaces, low-contrast cool grey/sand only to create section rhythm. |
| Critical state | Accessible dark red for urgent/error messages, green for confirmed completion only. Never communicate state with colour alone. |
| Display type | A high-contrast editorial serif for headlines/quotes. Keep the supplied Libre Baskerville direction unless licence/loading review chooses an equivalent. |
| Utility type | Barlow Condensed for compact labels/navigation and Barlow (or a comparably legible sans) for body copy. |
| Scale | Fluid but bounded: display `clamp(2.6rem, 6vw, 5.5rem)`, page title `clamp(2.25rem, 4.5vw, 4.25rem)`, section title `clamp(1.75rem, 3vw, 3rem)`, body at least `1rem` with 1.55–1.7 line-height. |
| Shape | `0px` radius for buttons, headlines, image frames and editorial surfaces by default. A small radius is reserved for controls where it improves usability (for example an input), never a default “card” style. |
| Elevation | Borders, solid colour fields, image cropping and grid placement establish hierarchy. Shadows are exceptional, subtle and never a substitute for structure. |

## Grid and spacing

| Viewport | Layout | Gutter | Behaviour |
| --- | --- | --- | --- |
| 320–430px | 4 columns | 16–20px | One decision per row; no horizontal overflow; body and buttons remain comfortable. |
| 431–767px | 4–6 columns | 24px | Two-column content only when each item remains legible. |
| 768–1023px | 6 columns | 32px | Editorial asymmetry can begin; navigation switches to mobile dialog before crowding. |
| 1024–1279px | 12 columns | 40px | Full grid; constrained measures for long text. |
| 1280px+ | 12 columns, max content 1440px | 48–64px | Use extra width for composition and story/media pairing, not oversized type. |

Spacing uses a 4px base and a short scale (8, 12, 16, 24, 32, 48, 64, 96, 128). Section spacing changes with content density; dense news/library pages should not inherit the homepage's generous rhythm.

## Editorial headline treatment

The requested headline effect is a reusable semantic heading, not a set of manually positioned text boxes.

- Use a normal `h1`/`h2` as the source text.
- Wrap each intentional phrase only when editorial line control is needed; otherwise let natural wrapping work.
- Apply solid inline background, foreground colour and inline padding through a component variant. `box-decoration-break: clone` (with its WebKit prefix) lets every wrapped line receive its own fitted rectangle. The shared hero heading uses 1.48 line-height and reduced vertical background padding to leave a visible gap between fragments.
- Keep the background fragment close to the glyphs, with enough inset for legibility but no large container behind the full heading.
- Provide left/centre/right alignment, `light-on-navy`, `ink-on-cream` and `ink-on-orange` contrast-checked variants.
- Maintain a plain-text fallback in the DOM. Decorative spans must not break word order, heading semantics or screen-reader phrasing.
- At small widths, reduce type before increasing padding; use content-specific line breaks only after testing long CMS headlines.

Use this high-impact treatment for hero campaigns, lead stories and occasional feature quotations. Do not turn every section heading into a poster.

## Hero compositions

| Hero type | Use | Required content |
| --- | --- | --- |
| Campaign/action | A current case that needs participation | Topic, headline, short factual consequence, one action, status/goal and image focal point. |
| Story/research | A feature article/report | Topic/date, headline, reading context and authored image/caption. |
| Work area | A durable programme/theme landing | Proposition, concise context and route into relevant stories/opportunities. |
| Institution | About/services/forum | Precise title, overview and an appropriate next step. |

Every hero must support desktop and mobile focal points, alt text, an optional caption/credit, an image-only fallback and motion-reduction behaviour. Background video is an exception: it requires a static poster, no essential information in motion, no unprompted sound and a persistent pause control.

## Component family

| Component | Purpose and visual rule |
| --- | --- |
| `SiteHeader` / `MegaMenu` / `MobileNav` | High-contrast global wayfinding; crisp dividing rules; no floating rounded panel aesthetic. |
| `EditorialHeadline` | Reusable fitted-line background treatment. |
| `FeatureStory` | Asymmetric image/text grid, byline/topic/date and long-headline resilience. |
| `NewsListItem` | Text-led row with optional 4:3 thumbnail; date/topic carry scanning. |
| `CampaignCase` | Full factual action case with status, goal/progress, cause/target and action; not a generic card. |
| `ResourceItem` | Document facts (type, category, author/date, file action) are first-class. |
| `OpportunityItem` | Deadline, availability and eligibility lead; expired/closed state stays visible but cannot imply application. |
| `WorkAreaLink` | Strong image/colour route entry with a short proposition, used sparingly. |
| `MediaTile` | Fixed art-directed media crop, caption, duration/album state and accessible modal/player trigger. |
| `SectionHeader` | Title plus optional supporting sentence/action; its layout changes by page density. |
| `Breadcrumbs`, `Pagination`, `FilterBar`, `EmptyState` | Text-first, keyboard-accessible utility elements that support content discovery. |
| `Footer` | Authoritative final navigation with newsletter/legal/support/contact groups. |

## Interaction rules

- Buttons are rectangular with a clear text label. No arrow glyph is needed in button labels; text links can carry a visually subordinate directional cue only where useful.
- Hover must never be the sole way to discover a menu, content or status. Use short opacity/colour/rule transitions, not movement as the default interaction language.
- Menus, dialogs, tabs, filters and search have a documented keyboard model, focus behaviour and Escape path.
- Do not auto-rotate important content. Carousels are avoided by default; if a photo sequence is justified, users control it and it pauses on focus/hover and reduced motion.
- Forms expose help, error and success states in text. Mock forms plainly state their prototype status and do not call the Laravel backend.

## Image and content rules

- Preserve the theme's real EAVA photographs; serve responsive derivatives in implementation rather than full source files blindly.
- Specify aspect ratio per component, not globally. Use a CMS focal point (`x`, `y` or named position) for crops.
- Alt text describes the informative purpose of the image in context. Empty alt is only for confirmed decorative treatment.
- Cards and headings must accommodate longer titles, missing images and unpublished optional metadata without collapse or unnecessary truncation.

## Definition of design-system readiness

Before any page is accepted, representatives at 320, 390, 768, 1024 and 1440px must demonstrate: no horizontal overflow; readable type; visible focus; headline fragments that wrap naturally; differing card treatments by content type; and a crisp button/navigation language with no accidental pills or rounded containers.
