# Content integration status

| Content | Current source | Notes |
| --- | --- | --- |
| News listing, article, homepage, related and search | Laravel v1 API | Published and due only; real slugs, metadata and sanitized content. |
| Campaigns, detail, homepage, related and search | Laravel v1 API | Active/completed published records; dated availability and explicit petition opt-in. |
| Petition submissions | Laravel v1 API via same-origin Next proxy | Enabled only per campaign; verification email, no real submission tested. |
| Homepage video | Local derivative of client MP4 | Not yet controlled by Filament. |
| Work areas and embedded programme descriptions | `src/lib/content.ts` mock data | Separate from Laravel's existing `Program` records. |
| Learning resources | `src/lib/content.ts` mock data | Some links lead to the existing Laravel website. |
| Quizzes and questions | `src/lib/quizzes.ts` mock data | EAVA editorial review required; attempts stay in local storage. |
| Forum, services, homepage feature and quote | Page content and `homeFeatures` fixtures | Still need CMS modelling and source verification. |

No mock news or campaign fixtures are used as outage fallback. Existing commerce, account and other Laravel/Blade functionality was not intentionally changed.
