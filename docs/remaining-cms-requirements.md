# Remaining CMS requirements for the next session

| Frontend data | Existing Laravel support | Future work |
| --- | --- | --- |
| Work areas and their programme blocks (`src/lib/content.ts`) | `Program` and `programs` exist, with applications; no work-area taxonomy | Curated work-area entity, media/SEO and relationships to programmes, articles, campaigns and resources; Filament management and public read endpoints. |
| Quizzes (`src/lib/quizzes.ts`) | No quiz/question models identified | Quiz, ordered question, answer-option, explanation, resource links and publication fields; Filament relation managers and API; no personal-response collection by default. |
| Learning resources (`content.ts`) | `Resource`, file and thumbnail fields | Type/topic taxonomy and API/Filament mapping; safe public file URLs and permissions. |
| Belonging Forum | No dedicated forum/edition model identified | Editorially curated initiative, tracks, outcomes, event dates and related content; determine appropriate reuse of programmes. |
| Services | No service-offering model identified | Managed offerings and, if approved, privacy-aware enquiry workflow. |
| AI and digital-safety pages | Work-area fixtures and quiz/checklist | Model as work areas and resources; checklist/quiz content management, review and accessibility. |
| Impact numbers and stories | Posts, testimonials and programmes exist; no verified metric model identified | Source attribution, measurement period, consent and editor review; do not invent counts. |
| Opportunities | `Grant`, `Program` and application models | Unified public read contracts and privacy/security review before application writes. |
| Documentaries and galleries | Video and gallery album/item models | Public endpoints, captions, alt text and rights review. |
| Research/publications | `Resource` model | Richer type/topic classification, authorship and accessible file metadata. |
| Homepage hero and modules | `HeroSlide`, settings, posts, campaigns, videos | Establish approved ordering/curation, poster, responsive focal points and media descriptions; avoid a general page builder until required. |
| News and campaigns image alt / SEO | Generic metadata and existing image paths | Dedicated editor-friendly fields/validation and per-item social-image selection. |

Do not expose application, donor, petition signer, account, payment or contact data in public APIs. Commerce/account migration remains a separate client decision.
