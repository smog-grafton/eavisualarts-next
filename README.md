# EAVA Artists frontend

This Next.js App Router frontend reads published news and campaigns from Laravel's public API. Work areas, learning resources and quizzes still use sample content. Eligible petitions can submit through the Laravel verification workflow; newsletter subscriptions, applications and payments are not connected in this frontend.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Start the Laravel backend at `http://127.0.0.1:8000` as described in `docs/backend-integration.md`, then open `http://localhost:3000`. Run `npm run typecheck`, `npm run lint`, and `npm run build` for checks. The build reads published content, so the backend must be reachable while it runs. If it is not, the build stops and the live site stays as it was.

Finished pages and CMS content are reused for up to a minute (`revalidate` in `src/app/layout.tsx` and `src/lib/api.ts`), so an edit in the admin shows on the site shortly after. If the backend is slow or down, visitors keep seeing the last good copy. `next.config.ts` holds the redirects for addresses from the previous website.

`src/lib/api.ts` contains the Laravel client and typed news/campaign contracts. `src/lib/content.ts` retains fixtures for the content not yet integrated. The client-supplied original theme remains unmodified.

Interactive learning is available at `/learning/quizzes`. Quiz definitions and scoring are in `src/lib/quizzes.ts`; progress is stored locally in the visitor's browser. The sample quiz content needs EAVA editorial review before publication. Global search uses `src/lib/search.ts` and can later be backed by a public Laravel API.

Run scoring checks with `node --experimental-strip-types scripts/quiz-score-test.mjs` on Node 22.6 or later. To run browser checks, start the site, then set `EAVA_TEST_URL` (defaults to `http://localhost:3001`) and optionally `CHROME_PATH` before running `node scripts/editorial-quiz-check.mjs`. The browser check defaults to the local macOS Chrome installation; it requires an installed Chrome-compatible browser.
