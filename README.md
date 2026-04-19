# Seeder

Mobile-first seed growing guidance and batch tracking for Aloe, French Lavender, and Carolina Reaper.

## Status

Phases 1 through 5 are implemented.

- Vite + React + TypeScript app scaffold
- Tailwind CSS v4 styling with shadcn-style UI primitives
- i18next with English and Spanish
- PWA baseline for Vercel and iPhone home screen install
- Supabase schema, RLS, generated types, shared-account auth flow, protected routes, and session restore
- localized seed guides and timeline content for Aloe, French Lavender, and Carolina Reaper
- live dashboard summaries, troubleshooting content, planting batch CRUD, daily logs, and progress history
- install banner, offline status handling, stronger loading/error/empty states, and route-level code splitting

## Current architecture

- `src/router.tsx`: public login route plus protected app routes
- `src/providers/auth-provider.tsx`: Supabase session bootstrap and shared-login auth flow
- `src/components/auth/auth-guard.tsx`: protected/public route guards
- `src/lib/supabase/repository.ts`: Supabase reads and writes for content and tracker data
- `src/hooks/use-seed-catalog.ts` and `src/hooks/use-tracker-data.ts`: app data hooks
- `src/components/app/*`: install banner, offline banner, and shared page-state UI
- `src/components/ui/*`: reusable UI primitives in shadcn/ui style
- `src/components/tracker/*`: tracker creation and batch log UI
- `src/components/layout/*`: app shell and navigation
- `src/i18n/*`: i18next initialization and locale resources
- `src/lib/env.ts`: environment parsing
- `src/lib/supabase/client.ts`: env-driven Supabase client creation
- `src/types/supabase.ts`: generated Supabase database types
- `supabase/migrations/*`: forward-only migration history

## Supabase state

Existing migration history was preserved. The current forward-only migrations added by the app are:

- `20260418124736_phase2_auth_and_seed_schema.sql`
- `20260418125756_phase3_phase4_seed_content.sql`

The Phase 2 migration creates:

- `profiles`
- `seed_types`
- `seed_guides`
- `seed_timeline_steps`
- `planting_batches`
- `batch_logs`
- enums, indexes, `updated_at` triggers, an `auth.users -> profiles` trigger, and RLS policies

The Phase 3 and 4 content migration seeds:

- localized `seed_guides` rows in English and Spanish
- localized `seed_timeline_steps` rows in English and Spanish

Both migrations were validated locally with `supabase db reset` and pushed to the linked project.

## Environment

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Required frontend variables:

```bash
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_SHARED_LOGIN_EMAIL=...
VITE_SHARED_LOGIN_LABEL=shared garden
```

`VITE_SHARED_LOGIN_EMAIL` is the real Supabase auth email for the shared account.
`VITE_SHARED_LOGIN_LABEL` is the friendly name users type into the UI.
All `VITE_*` variables are shipped to the browser, so treat the shared login email as public metadata and use a mailbox dedicated to this app only.

## Shared auth setup

This app uses a secure shared-account pattern:

- users type a friendly shared garden name plus password
- the frontend maps that label to `VITE_SHARED_LOGIN_EMAIL`
- Supabase Auth still performs the real email/password authentication

To finish auth setup for a real environment:

1. Create one email/password user in Supabase Auth for the shared account.
2. Set that email as `VITE_SHARED_LOGIN_EMAIL`.
3. Share only the garden label and password with intended users.
4. Enable Supabase Auth brute-force protection and bot/CAPTCHA defenses for the sign-in flow.
5. Use a strong password that is unique to this shared account and rotate it when membership changes.
6. Use an email inbox that is not reused for any other product or personal login.

The app does not hardcode auth secrets, but this remains a shared-account model: anyone with the label and password has full access to the same data and actions.

## Shared-account threat model

- `VITE_SHARED_LOGIN_EMAIL` is public because frontend env vars are embedded in the client bundle.
- The real protection boundary is Supabase Auth plus RLS, not secrecy of the email address.
- A leaked shared password gives full CRUD access to every batch, log, and task completion in the app.
- Activity is attributable only to the shared account, not to individual people.
- If you need per-user accountability later, migrate to real user accounts and keep the existing `user_id`-based RLS model.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Start local Supabase if needed:

```bash
npm run supabase:start
```

3. Start Vite:

```bash
npm run dev
```

4. Sign in with the configured shared account label and password.

## Useful scripts

```bash
npm run build
npm run hooks:install
npm run lint
npm run repo:init
npm run secrets:scan
npm run typecheck
npm run supabase:start
npm run supabase:stop
npm run supabase:status
npm run supabase:types
```

## Launch hardening

Before a real launch:

1. Run `npm run secrets:scan` before creating git history so `.env.local` and similar files are caught early.
2. Initialize the repo with `npm run repo:init` or run `git init && npm run hooks:install` so the pre-commit secret scan is enforced.
3. Keep the shared mailbox dedicated to this app and enable Supabase Auth rate limiting/CAPTCHA in the dashboard.
4. Re-test production auth after deploying because `vercel.json` now sets a strict CSP and other security headers.

## Supabase workflow

- Use forward-only migrations only.
- Use Supabase CLI for local reset, migration application, and type generation.
- Do not make schema changes directly in the dashboard.

Local auth config in `supabase/config.toml` is set for `http://localhost:5173` and `http://127.0.0.1:5173`.

## PWA notes

- The app uses `vite-plugin-pwa` with standalone display and install metadata.
- iPhone supports home screen installation, but install prompts are browser-driven and more limited than on Android.
- Service worker caching is configured for the app shell and static assets.
- The app now shows an install banner when the browser exposes an install prompt.
- On iPhone, the UI falls back to a manual Safari install hint because iOS does not expose the same install prompt event.
- When offline, the app surfaces a clear offline status banner so users understand that cached pages still work but fresh Supabase data may not.

## Vercel deployment

- `vercel.json` rewrites all routes to `/` so browser routing works.
- `vercel.json` also sets CSP, HSTS, `nosniff`, `strict-origin-when-cross-origin`, and a restrictive `Permissions-Policy`.
- Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SHARED_LOGIN_EMAIL`, and optionally `VITE_SHARED_LOGIN_LABEL` in Vercel.

## Verification

Current checks pass:

- `npm run lint`
- `npm run build`
