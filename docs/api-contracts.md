# Implemented public API

All endpoints are under `/api/v1`, use JSON and require no authentication for published content. Responses use Laravel's `data`, `links` and pagination `meta` resource structure. Requests are rate limited; errors use a generic `message`, and validation errors may include an `errors` map. No raw database errors, private settings, email addresses or signature records are returned.

| Method and path | Supported parameters / result |
| --- | --- |
| `GET /health` | `{ "status": "ok" }`; no database diagnostics. |
| `GET /news` | `q`, `category`, `tag`, `featured`, `page`, `per_page` (1–50). Published and due articles only. |
| `GET /news/categories` | Active categories with published articles. |
| `GET /news/{slug}` | Article in `data` and same-category published items in `related`. |
| `GET /campaigns` | `q`, `category`, `status` (`active`/`completed`/`ended`/`upcoming`), `featured`, `page`, `per_page` (1–50). Published active/completed records only. Active, ended and upcoming filters account for the campaign dates. |
| `GET /campaigns/categories` | Active categories with published campaigns. |
| `GET /campaigns/{slug}` | Campaign in `data` and same-category published items in `related`. |
| `POST /campaigns/{slug}/signatures` | `first_name`, `last_name`, `email`, two-letter `country`, `consent`; optional `city`, `comment`, `anonymous`, `subscribe_updates` and empty honeypot `website`. Returns 201 only after the confirmation mail is accepted by the configured transport; 403 for closed/unenabled campaigns, 409 for duplicate, 422 for invalid input, 429 for throttling. Counts remain unchanged in the public verified total until verification. |

News includes slug, title, excerpt, image URL and alt fallback, category/tags, author name, dates, featured flag, type, reading time and SEO. Details additionally contain rich body, gallery, video URL and audio embed. Campaigns include dates, editorial and effective display status, category/tags, SEO, public external actions, `can_sign`, and when enabled and allowed, separate `verified_signatures`, `manual_signatures` and optional goal. `petition_signatures` is deliberately not presented as verified: the existing legacy model increments it when an unverified signature is created.

Public API content is not cached in Next.js. No credentials are sent to the browser. `/api/search` and `/api/campaigns/{slug}/signatures` on Next.js are same-origin frontend endpoints, not Laravel API routes; the latter rejects requests with a mismatched or missing Origin and forwards only to the configured backend.
