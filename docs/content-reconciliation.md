# Content reconciliation

## Classification legend

- **Retained** — existing capability remains public in the redesigned frontend.
- **Redesigned** — existing capability is kept but presented/routed differently.
- **Newly introduced** — appears in the client theme without a matching first-class CMS model.
- **Consolidated** — multiple existing sources become one visitor-facing experience.
- **Not exposed** — remains in Laravel but is absent from the client theme; no deletion is implied.
- **Requires confirmation** — content/operational intent cannot be safely inferred.

## Feature mapping

| Theme / proposed Next route | Existing Laravel evidence | Classification | Future API and Filament work |
| --- | --- | --- | --- |
| Homepage `/` | Home controller already selects slides, published posts, campaigns, donation campaigns, grants, resources, videos and social posts | Redesigned + Consolidated | Add `home` composition API and curated module/order controls; retain existing entities as sources. |
| News `/news`, `/news/[slug]` | `BlogPost`, categories, tags, author, comments; `/blog/*` routes | Retained + Redesigned | Public posts/category/tag API; optional mapping from `BlogPost.post_type` to editorial display. Preserve `/blog/*` redirects. |
| Campaigns `/campaigns`, `/campaigns/[slug]` | `Campaign`, categories/tags, signature relationship, engagement and `/campaigns/*` routes | Retained + Redesigned | Filtered list/detail endpoints; verified aggregate action counts only. Review contradictory status scopes before launch. |
| Petition signing | Petition routes/signature records and email verification | Retained, privacy-sensitive | Separate write API later; consent, honeypot/rate limit, email verification and clear anonymity language. No mock submission. |
| Learning `/learning`, `/learning/[slug]` | `Resource` files, categories/tags string fields, view/download counters | Retained + Redesigned | Resource browse/detail/search API; add controlled resource types/topic taxonomy if required. |
| Gallery and video | Album/item models and controllers | Retained + Consolidated | Feature in stories/work areas and retain archive routes/API. |
| Programme detail/application | `Program` and `ProgramApplication` | Retained + Redesigned | Programme list/detail with dates/status/deadline; later protected application write contract. |
| Grants/opportunities | `Grant` and applications | Retained + Redesigned | Opportunity listing/detail/API with explicit open/closed/awarded state. |
| Donations | Campaign/donation/gateway models and routes | Retained, but isolated | Support route/API only after payments/privacy review. Never expose donation records or gateway settings. |
| Work areas `/our-work/*` | Generic programmes and related content exist; no formal work-area entity | Newly introduced | Create work-area taxonomy plus curated relationships/hero/modules in later backend phase. |
| Belonging Forum `/belonging-forum` | Related content can be represented by programmes/posts/resources, but no forum/edition model | Newly introduced | Consider `initiatives`, `initiative_editions`, tracks/outcomes/agenda or a flexible page builder. |
| AI and Creativity | Existing resources/posts may be related but no thematic landing-page data, quiz or checklist model | Newly introduced | Work-area/topic association; quiz/checklist data only if client needs a managed experience. |
| Services `/services` | No service-offering/quote model discovered | Newly introduced | Add service offerings and a consent-aware enquiry workflow only with client approval. |
| External press coverage | No dedicated external coverage model discovered | Newly introduced | Prefer `PressMention` model or a controlled external-link block; do not overload news posts without a clear editorial rule. |
| Homepage impact statistics | No inspected aggregate/metric model that substantiates the theme's facts | Requires confirmation | Add curated, source-cited impact metrics with time period and publication control. |
| Newsletter | Subscriber/newsletter models and existing subscription route | Retained + Redesigned | Protected write endpoint later; double opt-in/consent and no fake success in mock build. |
| Contact/quote/question forms | Contact/user-question models exist; quote request is new | Retained + Requires confirmation | Keep contact/question workflows; define separate service enquiry model if approved. |
| About, team, partners, testimonials, FAQs | Models/content and existing Blade parts | Retained + Consolidated | Decide routes/modules from client requirements; public read API only for approved/active content. |
| Artworks, cart, wishlist, checkout, orders | Dedicated models/controllers/UI routes exist, but client theme does not mention commerce | Not exposed + Requires confirmation | Preserve backend/data. Decide whether the migrated frontend retains a shop, moves it to a subdomain, or redirects it. |
| Account/profile/auth | Existing auth/profile/orders routes | Not exposed + Requires confirmation | Preserve until a client-approved identity/migration plan exists. |

## Proposed route and legacy redirect register

| Existing public route | Proposed public destination | Rule |
| --- | --- | --- |
| `/blog` | `/news` | Permanent redirect after equivalent listing is live. |
| `/blog/{slug}` | `/news/{slug}` | Permanent one-to-one redirect, validated against every published slug. |
| `/programs` | `/programmes` or `/opportunities/programmes` | Client must select naming before build; do not silently change URLs. |
| `/programs/{slug}` | Corresponding programme detail | Permanent mapping after content audit. |
| `/resources` | `/learning` | Preserve resource detail URLs with explicit mapping, not just a list redirect. |
| `/campaigns` and `/campaigns/{slug}` | Same paths | Keep URLs whenever possible. |
| `/gallery`, `/videos`, `/grants`, `/donations` | Same or final approved routes | Retain until final IA decision. |
| `/artworks`, cart, wishlist, checkout | Undecided | Do not redirect/remove until commerce decision is signed off. |

## Required future schema/content changes

These are proposals only; no migration is authorised in this phase.

1. Add `work_areas` with name, slug, proposition, title treatment, hero media/focal point, status and SEO fields.
2. Add controlled polymorphic/association records to curate posts, programmes, campaigns, resources, videos and galleries into work areas and homepage modules without duplicating their content.
3. Choose a flexible but governed model for initiative pages such as Belonging Forum: sections/editions/tracks/outcomes need clear publishing/versioning rules.
4. Add optional `press_mentions` and `service_offerings` models rather than storing external media/quote-service details in generic blobs.
5. Add media alt text, caption/credit, crop focal point and responsive rendition strategy to every public media source.
6. Define a controlled taxonomy (topics, work areas, resource types) rather than relying exclusively on free-text `category` and `tags` fields.
7. Establish a public-content publication policy that resolves campaign `active` versus `published` semantics and prevents drafts/future material appearing in the read API.

## Confirmation decisions needed before backend work

- Is commerce part of the redesigned public site, and if so where does it sit in the information architecture?
- Which of the supplied impact numbers/claims are approved, sourced and current enough to publish?
- Are Belonging Forum, services, AI/Creativity and Digital Safety durable managed programmes or campaign/microsite content?
- Which sister websites should remain external, and which actions should open within EAVA?
- Is public commenting required in the new experience? It is supported by the current backend but absent from the theme and increases moderation/privacy scope.
