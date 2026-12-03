# EAVA Artists frontend

This Next.js App Router frontend uses local sample content and client-supplied images. It does not connect to Laravel or submit petitions, subscriptions, applications or payments.

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run typecheck`, `npm run lint`, and `npm run build` for checks. The mock site is configured as `noindex` and `robots.txt` disallows crawling. Review `docs/implementation-progress.md` before using this as a production site.

`src/lib/content.ts` defines domain types and a mock data access interface. Page components obtain their data from that interface, which is the planned boundary for a future Laravel API provider. Original files and the Laravel database are not modified by this project.

Interactive learning is available at `/learning/quizzes`. Quiz definitions and scoring are in `src/lib/quizzes.ts`; progress is stored locally in the visitor's browser. The sample quiz content needs EAVA editorial review before publication. Global search uses `src/lib/search.ts` and can later be backed by a public Laravel API.

Run scoring checks with `node --experimental-strip-types scripts/quiz-score-test.mjs` on Node 22.6 or later. To run browser checks, start the site, then set `EAVA_TEST_URL` (defaults to `http://localhost:3001`) and optionally `CHROME_PATH` before running `node scripts/editorial-quiz-check.mjs`. The browser check defaults to the local macOS Chrome installation; it requires an installed Chrome-compatible browser.
