# CMS content and media migration

The existing news, campaigns, programmes and their client records remain authoritative. `Database\Seeders\CmsContentSeeder` inserts missing redesigned-site page records, work areas, services, quizzes and four frontend-introduced learning entries. It uses stable keys and `firstOrCreate`; it does not seed news or campaigns. Existing learning records are retained. Matching work areas link to existing programme records; these links should be editorially reviewed.

On the local database, `CmsContentSeeder` has been run twice after the media import. Dumps of the CMS page, work-area, service, quiz, question, option and resource tables had the same SHA-256 before and after both runs. This is a repeatability check on the current data, not proof that all older individual legacy seeders are safe. The default `DatabaseSeeder` invokes only the CMS seeder.

The local backup immediately before the media import is stored outside the public web directory at `storage/app/backups/eavisualartists-before-media-import-20261209.sql` in Laravel. Do not deploy backups or commit them to version control.

## Media

The existing `public/storage` symbolic link points to `storage/app/public`. The import copied thirteen frontend files, including the hero video, to `cms/frontend/images/` and `cms/frontend/media/` on the public disk. Original Next.js files remain in place. The importer compares existing destination file hashes, stops on conflict, and only changes the specifically identified original paths in selected seeded records. It does not change replacement images, news, campaigns or unrelated resources.

For a fresh installation, first provision a copy of the frontend public directory, then run:

```sh
php artisan cms:import-frontend-media /absolute/path/to/eavisual-next/public
php artisan db:seed --class='Database\Seeders\CmsContentSeeder'
```

The media importer can also migrate matching legacy frontend paths in already seeded records. It is deliberately separate from the default seeder: seeders do not depend on a particular developer's local project directory. Back up a populated database before running it. The CMS seeder uses public-disk-relative paths such as `cms/frontend/images/hero-mural.jpg`; files need to be copied to the backend public disk as part of deployment.

Laravel resolves managed media using the public disk URL, preserves HTTP(S) URLs and recognises existing `/storage/` paths. Legacy `/images/` and `/media/` references remain frontend-hosted where not yet migrated. Set Laravel `APP_URL` (and the public disk URL if separately configured) to the externally reachable backend origin in production: a localhost URL will not work for public visitors. Next.js currently displays remote images unoptimized, so its image loader does not need a wildcard remote-host allowlist.

Page editors now have upload and external URL options for the homepage hero video/poster, homepage forum image, and the Work, Forum and Services hero images. Automated Filament tests verified that changing a heading retains its poster, replacing the poster creates a public-disk file without deleting the original, and switching to an external image preserves its URL in the API. A local browser loaded the homepage poster and its video source from Laravel. The existing resource editor uses the public disk and can retain an external document link. Upload handling for every other media field and full admin previews still need verification.

## Outstanding reconciliation

The migration is incomplete. Header/footer/navigation and some About, learning and work-detail copy remain hardcoded; the homepage still lacks some original sections and controls. Some seeded content needs editorial review, including illustrative material and programme associations. External learning links are not copies of the linked documents and may change independently. More complete content, media and accessibility verification is tracked in `cms-remaining-work.md`.
