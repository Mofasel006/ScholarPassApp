# ScholarPass Frontend

AI-powered personalized learning platform (Edtech): skill assessments, learning roadmaps, study buddies, and video study sessions.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # if present; set NEXT_PUBLIC_API_URL and optional LiveKit vars
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript check |
| `npm run test` | Run unit tests (Vitest, watch) |
| `npm run test:run` | Run unit tests once |
| `npm run test:e2e` | Run E2E tests (Playwright) |

## Testing

- **Unit / component tests (Vitest + React Testing Library):** `npm run test` or `npm run test:run`. Tests live in `__tests__/` (lib utils, Button, PageHeader, PageSkeleton).
- **E2E (Playwright):** `npm run test:e2e` starts the dev server and runs tests in `e2e/` (home, auth, protected routes).
- **Optional – full login → dashboard E2E:** Set `E2E_TEST_EMAIL` and `E2E_TEST_PASSWORD` in the environment (e.g. a test user on your API). The “successful login redirects to dashboard” test will run; otherwise it is skipped.

First time E2E: install browsers with `npx playwright install` if needed.

## Project plan

See [PLAN.md](./PLAN.md) for the full task breakdown and status.
