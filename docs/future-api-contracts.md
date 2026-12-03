# Future Laravel API contracts

**Status:** proposed read API only. No Laravel API or database change is authorised or implemented during Phase 1.

## API principles

- Namespace public routes under `/api/v1`; do not reuse the current session/web `/api` AJAX helpers as a public contract.
- Return only published/visible/current content. Authorisation rules live on Laravel, never only in Next.js.
- Use Laravel API Resources/transformers to create a stable public shape rather than serialising Eloquent models wholesale.
- Use ISO 8601 dates, absolute or documented media URLs, stable slugs, cursor/page metadata and predictable error envelopes.
- Never return contacts, applicants, donors, petition signer identity, payment details/proofs, private settings, admin notes, IP addresses or authentication fields.
- Use cache headers/ETags for public collections and ensure media URLs can be optimised safely by Next Image.

## Common response shapes

```ts
type ApiCollection<T> = {
  data: T[];
  meta: { page: number; perPage: number; total: number; totalPages: number };
  links: { self: string; next?: string; previous?: string };
};

type ApiError = {
  error: { code: string; message: string; fields?: Record<string, string[]> };
};

type Media = {
  url: string;
  alt: string;
  caption?: string;
  credit?: string;
  width?: number;
  height?: number;
  focalPoint?: { x: number; y: number };
};

type Seo = {
  title: string;
  description: string;
  canonicalPath: string;
  image?: Media;
  robots?: 'index,follow' | 'noindex,nofollow';
};
```

The Next app should use internal domain types and map API DTOs in its Laravel provider. This prevents API naming changes from leaking through every visual component.

## Public read endpoints

| Endpoint | Query parameters | Returns | Laravel source / guard |
| --- | --- | --- | --- |
| `GET /api/v1/site` | locale | public organisation/settings/footer/social/navigation configuration | `settings` where `is_public`; never expose arbitrary setting values. |
| `GET /api/v1/home` | locale | ordered, curated home modules with typed item references | New composition layer combining existing sources. |
| `GET /api/v1/news` | page, perPage, category, tag, q, featured | `NewsStory` collection | `BlogPost` published and publish date not future. |
| `GET /api/v1/news/{slug}` | locale | `NewsStory`, related stories, breadcrumbs and SEO | Published only; resolve redirects separately. |
| `GET /api/v1/news-taxonomy` | — | categories and tags with public counts | Active taxonomy only. |
| `GET /api/v1/campaigns` | page, category, tag, q, status, featured, urgent | `Campaign` collection | Explicit approved public-status policy, not an ambiguous scope. |
| `GET /api/v1/campaigns/{slug}` | locale | public campaign facts, related items and verified aggregate progress | Exclude signer data and private action metadata. |
| `GET /api/v1/work-areas` | — | work-area summaries/featured media | New `work_areas` model. |
| `GET /api/v1/work-areas/{slug}` | page | work area, curated modules and related records | Curated public associations only. |
| `GET /api/v1/programmes` | page, workArea, status | `Programme` collection | Published only. |
| `GET /api/v1/programmes/{slug}` | — | programme with public application status | Exclude applicant records. |
| `GET /api/v1/opportunities` | page, type, status, deadlineAfter | normalised programme/grant collection or separate endpoints | Open/visible rules explicit; expired state may be published for archive. |
| `GET /api/v1/resources` | page, type, topic, q | resource/publication collection | Published only, with safe download/view URL. |
| `GET /api/v1/resources/{slug}` | — | resource detail/metadata/SEO | Count views server-side without exposing personal data. |
| `GET /api/v1/galleries`, `/galleries/{slug}` | page | gallery albums/items | Visible only. |
| `GET /api/v1/videos`, `/videos/{slug}` | page | video albums/items | Visible only. |
| `GET /api/v1/partners`, `/team`, `/faqs` | — | active, ordered institutional content | Existing active/visible fields. |
| `GET /api/v1/search` | q, type, page | cross-content search results | Rate-limited, published-content only, no user records. |

## Key public DTOs

```ts
type NewsStory = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body?: string; // Sanitised, trusted rich content on detail responses only.
  type: 'article' | 'video' | 'audio' | 'gallery';
  publishedAt: string;
  updatedAt?: string;
  category?: { name: string; slug: string };
  tags: { name: string; slug: string }[];
  author?: { name: string };
  featuredMedia?: Media;
  readingMinutes?: number;
  seo: Seo;
};

type Campaign = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body?: string;
  status: 'active' | 'completed' | 'archived';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  featuredMedia?: Media;
  category?: { name: string; slug: string };
  tags: { name: string; slug: string }[];
  startedAt?: string;
  endsAt?: string;
  action?: { label: string; kind: 'petition' | 'donate' | 'volunteer' | 'external'; available: boolean };
  progress?: { current: number; goal?: number; label: string };
  seo: Seo;
};

type Opportunity = {
  id: string;
  slug: string;
  kind: 'programme' | 'grant';
  title: string;
  summary: string;
  status: 'open' | 'closed' | 'awarded' | 'published' | 'archived';
  deadline?: string;
  eligibility?: string;
  featuredMedia?: Media;
  application: { available: boolean; label: string };
  seo: Seo;
};
```

## Write endpoints are intentionally deferred

## Interactive learning and search (frontend prototype)

The current `src/lib/quizzes.ts` defines `Quiz`, `Question` and `QuizOption` with question types `single`, `true-false`, `multiple`, `scenario` and `image`. `isCorrect` compares the complete answer set and `scoreAnswers` derives the score from submitted answers. Attempts are stored only in the visitor's local browser under a versioned quiz key; no identity or responses are transmitted. Sample questions are introductory educational material and **must be reviewed by EAVA before publication**. The general equality principle is based on [Universal Declaration of Human Rights, Article 1](https://www.un.org/en/about-us/universal-declaration-of-human-rights).

For a future managed service, propose read endpoints `GET /api/v1/quizzes` (category, difficulty, page) and `GET /api/v1/quizzes/{slug}` (published quiz, ordered questions/options, explanations and related resources). A server-validated scoring API would be needed if answers must not be sent before submission; the current client-side prototype intentionally includes correct answers for offline scoring and is not suitable for examinations. If anonymous results are ever collected, define explicit consent, retention, abuse controls and a privacy review before introducing write endpoints.

Proposed CMS entities: quizzes (slug, title, topic, status, difficulty, duration, imagery, SEO), ordered questions (type, prompt, context, image/alt, explanation), ordered options (text, correctness), and related-resource links. Filament would need a quiz resource with question/option relation managers, preview, ordering, publication controls and content review. Multiple-answer questions require at least one valid option; single/true-false questions require exactly one. This is a proposal, not an implemented backend schema.

Global search uses `SearchProvider.list()` and `searchItems()` in `src/lib/search.ts`, currently aggregating public mock work areas, programme descriptions, stories, campaigns, resources, quizzes and film links. A future Laravel provider can implement the same presentation contract using a paginated `GET /api/v1/search?q=&type=&page=` endpoint. The API must filter publication status server-side and must never search or return private records.

The following must be designed as separate, authenticated/rate-limited/validated workflows rather than added as convenience POSTs during visual work:

| Workflow | Necessary controls |
| --- | --- |
| Petition signature | Consent text, anonymity choice, email verification, abuse/rate control, signature counting policy and data retention. |
| Programme/grant/volunteer application | Form validation, attachment virus/file controls, access policy, confirmation handling and private staff workflow. |
| Donation | Payment provider/webhook validation, transaction integrity, PCI/provider boundary and donor privacy. |
| Newsletter/contact/service enquiry | Consent, double opt-in where applicable, abuse prevention and staff access/retention. |
| Comments/questions | Moderation state, spam prevention, publication controls and privacy language. |

## API-to-frontend transition plan

1. Define these TypeScript contracts in the Next project and populate equivalent mock fixtures.
2. Make pages depend on repository methods, for example `contentRepository.listNews()` and `getCampaign(slug)`, not direct fixture imports.
3. Implement Laravel API Resource tests for public fields, publication guards and pagination.
4. Implement the Laravel provider in Next, run contract tests against a safe local/staging API, then switch route families incrementally.
5. Keep mock fallback only for local visual development; no mock deployment should be indexable as production content.
