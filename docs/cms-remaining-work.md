# CMS implementation checklist

Updated 9 December 2026. Status describes the complete workflow, not just the presence of a database table or endpoint.

| Area | Status | Evidence and remaining work |
| --- | --- | --- |
| Database backup and schema | Implemented but unverified | Local backup and migrations exist. Verify restore in an isolated environment. |
| Non-destructive default CMS seeding | Partially implemented | CMS seeder uses insert-if-missing; two consecutive local runs left checksummed CMS and resource tables unchanged. Audit legacy seeders and content provenance. |
| Homepage | Partially implemented | Hero, about presentation, news, work and forum use page records. Visibility, ordering, curation, remaining sections, uploads and Get Involved need integration. |
| About | Partially implemented | Homepage presentation uses a CMS record; remaining organisation, team, partners and impact need integration. |
| Our Work | Partially implemented | Landing and areas use API; related content, publication, media, SEO and full admin workflow need verification. |
| Belonging Forum | Partially implemented | Hero, introduction, themes and action use page settings. Admin usability, metadata and homepage editing need end-to-end verification. |
| Services | Partially implemented | Page and published listing now use Laravel; enquiry form uses contacts. Detail pages and full admin workflow need verification. |
| Contact | Partially implemented | Contact page, form and proxy added. Browser, validation, rate limiting, staff review and styles need verification. |
| Learning and documents | Partially implemented | Existing resources and Laravel-managed hero content are displayed; the editor now uses public-disk uploads and supports external document links. PDF reading, download, upload and missing-file behaviour need end-to-end verification. |
| Quizzes | Partially implemented | Isolated Filament Livewire test creates a published quiz, rejects invalid answers, and scores single/multiple questions through the API. A browser completed and restarted the existing three-question quiz using Laravel scoring. Admin edit/version, refresh and error states need further checks. |
| Navigation and footer | Partially implemented | Header contact links now target contact page. Global CMS settings, menus, footer and branding still need integration. |
| Search | Partially implemented | Laravel provides published results and frontend modal queries it. Broader types, relevance, privacy and browser verification remain. |
| Other routes and existing workflows | Not started | Audit each route and compare to legacy systems. |
| Publication and caching | Partially implemented | API fetches use no-store. Verify representative Filament changes and unpublishing end to end. |
| Responsive and accessibility checks | Partially implemented | Initial 390px checks of the home, work, forum, services, contact and quiz listing returned 200 without horizontal overflow. The wider sweep timed out during heavy host load; tablet, keyboard and error states need review. |
| Production build | Verified complete for current frontend | An isolated production build passed on 9 December 2026 after the learning and media changes. Detail routes were reported as dynamically rendered. Repeat after subsequent edits. |
| Final documentation and handover | Partially implemented | Update API, administration, deployment, migration and test guides after verification. |

Media note: thirteen selected initial editorial assets are now in Laravel public storage, and the homepage poster and video were observed using working backend URLs. Page-editor tests cover replacing a poster and choosing an external image. Not all editorial media and hardcoded presentation content have been migrated. See `seeders-and-content-migration.md`.
