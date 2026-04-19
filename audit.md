# Seeder — Project Audit

**Date:** 2026-04-19 (re-audit — §9 status refreshed; #4 closed out)
**Scope:** Code hygiene, best practices, potential issues and risks across the full project.
**Reviewer:** Automated audit (Claude)

> **Re-audit summary (2026-04-19):** All four "Do before a real launch" items (§9 #1–#4) are now complete — secretlint config was extended with a JWT-shape pattern and the staged-files script was hardened with a `.env*` filename guard; `npm run secrets:scan` now exits non-zero against the current `.env.local`. None of the "Next sprint" (§9 #5–#8) or "Polish" (§9 #9–#13) items have been started. See the updated per-item table in §9.

---

## 0. Post-implementation verification (§9 "Do before a real launch")

The four pre-launch items were implemented by Codex. Verified status:

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | Security headers in `vercel.json` | ✅ Done | `vercel.json` sets CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. |
| 2 | `"strict": true` in `tsconfig.app.json` | ✅ Done | Line 24 sets `strict: true`; `npm run typecheck` passes clean. |
| 3 | Shared-account threat model documented + hardening steps | ✅ Done | `README.md` adds a "Shared-account threat model" section and expands "Shared auth setup" with CAPTCHA, strong-password, and dedicated-mailbox items. |
| 4 | Secret-scanner pre-commit hook before `git init` | ✅ Done | Infrastructure in place (`secretlint` + `.githooks/pre-commit` + `scripts/init-repo.mjs` + `scripts/install-git-hooks.mjs`). `.secretlintrc.json` now extends the recommended preset with `@secretlint/secretlint-rule-pattern` (JWT shape + generic-secret + service_role hint), and `scripts/run-secretlint-staged.mjs` rejects any `.env*` filename except `.env.example`/`.env.sample`/`.env.template`. Verified: `npm run secrets:scan` flags `.env.local:2` (Supabase anon JWT). |

### 0.1 Residual issues

**Secretlint now catches the Supabase anon key (resolved 2026-04-19).** `.secretlintrc.json` was extended with `@secretlint/secretlint-rule-pattern` carrying a JWT-shape regex (`eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}`), a generic secret-assignment pattern, and a `service_role` hint. `scripts/run-secretlint-staged.mjs` additionally rejects any staged `.env*` filename except `.env.example`/`.env.sample`/`.env.template`. `npm run secrets:scan` now exits non-zero on the current working tree (flags `.env.local:2`).

Optional follow-ups (not blocking):
- Add `gitleaks` in CI as a second net (ships a Supabase rule out of the box).
- Consider tightening the generic pattern if it produces false positives once real source files grow.

**Hook installation is opt-in.** `scripts/install-git-hooks.mjs` is not wired into a `prepare` script, so `npm install` alone does not install the hook. Contributors must know to run `npm run repo:init` (documented in README §"Launch hardening", so this is acceptable if you trust the README is read before the first commit — consider adding a `"prepare": "node scripts/install-git-hooks.mjs || true"` so post-install is automatic once `.git` exists).

**CSP caveat.** `style-src 'self' 'unsafe-inline'` is pragmatic (Radix / shadcn / Tailwind runtime styles need it) but weakens the CSP. Long-term: move to nonces/hashes if you want to claim a hardened CSP. `script-src 'self'` is compatible with the current build (all `<script>` tags in `dist/index.html` are external).

### 0.2 Updated pre-launch action list

| # | Original action | New status |
|---|-----------------|------------|
| 1 | Add CSP + other security headers in `vercel.json` | ✅ Complete — optional follow-up: tighten `style-src` once Tailwind/Radix usage is audited. |
| 2 | Enable `"strict": true` in `tsconfig.app.json` | ✅ Complete. |
| 3 | Document + harden shared-account threat model | ✅ Complete. Still a config task outside the repo: actually turn on Supabase CAPTCHA + rate limits in the dashboard. |
| 4 | Secret-scanner pre-commit hook before `git init` | ✅ Complete — secretlint now carries a JWT pattern + generic secret pattern, and the staged-script rejects `.env*` filenames. Verified against current `.env.local`. |

Sections §2, §3, §6, §7 below are preserved from the original audit with inline "(✅ addressed)" notes where applicable. The "Next sprint" and "Polish" items in §9 remain outstanding.

---

## 1. Project summary

Mobile-first React + TypeScript PWA for tracking seed germination/growing batches (Aloe, French Lavender, Carolina Reaper, Cherry Tomatoes). Uses a Supabase backend with a shared-account auth pattern (a friendly "garden label" is mapped client-side to a real Supabase email), i18next for EN/ES, `vite-plugin-pwa` for installability, and is targeted at Vercel for hosting.

**Stack:** React 19, TypeScript 6.0, Vite 7, Tailwind v4, Radix UI primitives, React Router 7, Supabase JS v2, i18next.

Overall the project is in good shape for an MVP: clean folder structure, RLS on all user-owned tables, lazy-loaded routes, typed DB access, no `console.log` drift, no `TODO/FIXME` debt. The findings below are improvements and risks, not blockers.

---

## 2. Critical / high-priority findings

### 2.1 `.env.local` contains live credentials and lives in the working tree (✅ addressed — secretlint now flags it; see §0.1)
- File: `.env.local` — holds `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_SHARED_LOGIN_EMAIL` (`devsorun@gmail.com`).
- **Current state:** The project directory is **not a git repo** (no `.git/`), so nothing is committed anywhere yet. `.gitignore` does correctly list `*.local`, so once initialized, `.env.local` will be excluded.
- **Risk:** If the project is later initialized with `git init` and the user accidentally runs `git add -f`, or if the file is copy-pasted elsewhere, the anon key + shared-login email are disclosed together. The anon key is designed to be public (RLS is the real gate), but publishing it alongside the shared-account email gives an attacker a ready-made credential-stuffing/brute-force target against a single known account.
- **Recommendation:**
  1. Before `git init`, re-verify `.gitignore` covers `.env.local` (it does).
  2. Consider a pre-commit hook (e.g. `gitleaks`, `trufflehog`) so secrets can never reach history.
  3. Note: `VITE_SHARED_LOGIN_EMAIL` is shipped in the client bundle anyway (any `VITE_*` var is), so treat that address as public — use a mailbox that is not reused for anything else, and enforce a strong shared password + Supabase rate limits.

### 2.2 Shared-account auth has no secondary controls (✅ documented in README; Supabase dashboard config still needed)
- The entire app is gated by one Supabase user. Anyone with the garden label + password has full CRUD on every batch, log, and task completion.
- There is no per-user audit trail — `planting_batches.user_id` is the *shared* account, so `auth.uid() = user_id` in RLS is effectively "is logged in at all."
- **Risk:** A leaked password = total app compromise and no way to know who did what. No rate limiting is configured in-app (relies entirely on Supabase Auth defaults).
- **Recommendations:**
  - Turn on Supabase Auth email/password brute-force protection and consider CAPTCHA for the login page.
  - If multi-user accountability ever matters (e.g. who deleted a batch), plan a migration to real per-user accounts; the RLS model already uses `user_id` so the table shape survives.
  - Document the shared-account threat model explicitly in `README.md` (the security trade-off is currently implicit).

### 2.3 TypeScript `strict` is not fully enabled (✅ addressed — `strict: true` now set, typecheck passes)
- `tsconfig.app.json` enables several lint-ish flags (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `erasableSyntaxOnly`) but **does not set `"strict": true`**.
- Missing: `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `alwaysStrict`, `strictPropertyInitialization`, `useUnknownInCatchVariables`, `noImplicitThis`.
- The code today *looks* null-safe, but that's by author discipline, not the compiler. New contributors get no guard rails.
- **Recommendation:** Add `"strict": true` and fix any resulting diagnostics. Also consider `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` for the safety boost they give with minimal churn on this size of codebase.

### 2.4 No test suite
- No `*.test.ts(x)`, no Vitest/Jest/Playwright config, no CI workflow.
- Script `npm run lint` and `npm run typecheck` are the only automated checks.
- **Risk:** Every change relies on manual QA. RLS correctness, shared-login normalization, batch/log CRUD flows, and i18n string coverage can silently regress.
- **Recommendation (small first step):** Add Vitest + React Testing Library + `@testing-library/jest-dom`; cover (a) `auth-provider` label→email normalization, (b) the repository layer against a local Supabase (`supabase start`) to verify RLS actually blocks cross-user access, (c) one happy-path render of the dashboard. That is enough to stop the scariest regressions without chasing full coverage.

---

## 3. Configuration review

### 3.1 `tsconfig.app.json`
- `"ignoreDeprecations": "6.0"` + `typescript: ~6.0.2` — TypeScript 6.0 is recent; confirm this version is actually intended and not a mis-pin (e.g. `~6.0.2` instead of `~5.6`/current stable). Check that `ignoreDeprecations` isn't hiding a compiler warning you'd rather know about.
- Otherwise modern and sane: ES2023 target, bundler resolution, `verbatimModuleSyntax`, `jsx: react-jsx`.

### 3.2 `eslint.config.js`
- Uses flat config (good) and extends `js.recommended`, `tseslint.recommended`, `react-hooks`, `react-refresh`.
- `languageOptions.ecmaVersion: 2020` is inconsistent with `tsconfig.app.json` `"target": "es2023"` — bump to `2023` (or `latest`).
- Missing: `tseslint.configs.recommendedTypeChecked` (or `strictTypeChecked`), which catches a whole class of bugs (`no-floating-promises`, `no-misused-promises`, `no-unsafe-*`). Enabling it requires pointing ESLint at the tsconfig via `parserOptions.project`.
- No `eslint-plugin-jsx-a11y` — worth adding given this is a PWA people will use on a phone.
- No import-order rules (`eslint-plugin-import` / `perfectionist`) — the codebase appears consistent by convention only.

### 3.3 `vite.config.ts`
- Manual chunking is thoughtful (splits `@supabase`, `i18next`, `lucide-react`/`@radix-ui`, vendor). Good.
- `VitePWA` config is reasonable; only fonts have a `runtimeCaching` rule. Consider adding a `NetworkFirst` rule for Supabase REST calls if you want any offline read behavior for cached seed content; today, when offline, reads will just fail and hit the offline banner.
- `registerType: "autoUpdate"` auto-activates new service workers — fine for this app, but be aware users can be on a stale bundle for a moment and the update races against in-flight requests. Consider showing a "new version available" prompt if you ever ship breaking API changes.

### 3.4 `vercel.json`
- Just an SPA catch-all rewrite. Correct and minimal. No security headers set at the edge — see §6.3.

### 3.5 `.gitignore`
- Covers `node_modules`, `dist`, `*.local`, `.vercel`, `.tmp-seeder`. Good.
- Missing but cheap to add: `coverage/`, `.env*` (belt-and-suspenders vs. `*.local`), and `*.tsbuildinfo` if any escape `node_modules/.tmp/`.

### 3.6 `package.json`
- Private project, no `engines` field — pin Node version (Vite 7 wants ≥20.19 / ≥22.12) so Vercel and contributors don't drift.
- No `"packageManager"` field — set it to lock npm/yarn/pnpm and version.
- Dependencies are modern, with no obvious dev-in-prod leakage.

---

## 4. Supabase / data layer

### 4.1 Migrations and RLS (confirmed via `supabase/migrations/*`)
- Forward-only migrations, enumerated per phase. Good hygiene.
- RLS is enabled on every user-owned table (`profiles`, `planting_batches`, `batch_logs`, `batch_task_completions`).
- Read-only reference tables (`seed_types`, `seed_guides`, `seed_timeline_steps`) grant `read_authenticated` — fine because they are the same content for every user.
- Nested tables (`batch_logs`, `batch_task_completions`) verify ownership via subquery against `planting_batches` — correct pattern.

### 4.2 Gaps worth addressing
- **`batch_task_completions` has no UPDATE policy.** Today the app only inserts/deletes, so this works, but it's a subtle coupling between DB schema and client behavior. Either add an explicit UPDATE policy scoped to the owner, or leave a comment in the migration explaining the deliberate omission so a future maintainer does not assume it's an oversight and "fix" it.
- **No `DELETE` trigger or FK `ON DELETE CASCADE` review audit in this doc** — confirm that deleting a `planting_batch` cleans up its logs and task completions, or the UI will leave orphaned rows.
- **Seed data migration vs. `supabase/seed.sql`** — both exist; double-check they do not disagree. Whichever is authoritative should be documented.
- **Public read on seed content.** It is currently `authenticated`-only, which is fine. If you ever want public marketing access, add a second anon policy rather than loosening the existing one.

### 4.3 Client-side repository (`src/lib/supabase/repository.ts`)
- Queries trust RLS to scope results (correct).
- Input is trimmed and length-bounded by DB check constraints.
- Consider: narrow error types returned to the UI. Right now a constraint violation surfaces as a raw Supabase error string and the UI shows a generic message — fine, but logging the discriminator (`code`, `details`) to a monitor would help later debugging.

---

## 5. Source code

### 5.1 Positives
- No `any`, no `eval`, no `dangerouslySetInnerHTML`.
- No stray `console.log`/`debugger` or `TODO/FIXME` markers.
- Hooks obey React rules: dependency arrays present, cleanup functions returned from `useEffect`, intentional fire-and-forget async uses `void`.
- Type assertions (`as SeedSlug`, `as BatchStatus`) are confined to enum boundaries.
- Routes are lazy-loaded; data fetches batch with `Promise.all`.
- shadcn-style primitives + Radix give accessible component foundations out of the box.

### 5.2 Issues and nits

**Accessibility**
- Icon-only buttons lack `aria-label`:
  - `src/components/app/app-install-banner.tsx` — dismiss "X" button.
  - `src/components/language-switcher.tsx` — flag/label buttons.
- Active-state affordances (`aria-current`, `aria-pressed`) are not wired on the language switcher or on bottom-nav tabs (verify `src/components/layout/*`).
- No visible `:focus-visible` styles were confirmed for custom buttons — test keyboard nav end-to-end.

**Input validation**
- Batch notes / observations are unlimited in the UI. DB may or may not cap them. Add a `maxLength` on the textarea (e.g. 1000) and surface remaining-chars UI.
- Numeric inputs use `type="number"` + `min="1"` but no `step`/`max`. A user could paste `9999999` and silently blow through whatever the DB check is.
- Dates use `type="date"` with no `min`/`max` — a user can log a batch date in 1901 or 2150.

**Error handling**
- Errors are displayed to the user but not reported anywhere (no Sentry/Logflare/PostHog). For a small app that's fine; just note it.
- Several `catch (err: unknown)` blocks will swallow the actual `err` unless the user happens to be watching devtools.

**Code smell / maintenance**
- `VITE_SHARED_LOGIN_LABEL` has a default (`"shared garden"`) implied by the label-matching code but documented as required; make the default explicit or fail fast when missing.
- Content files in `src/content/` duplicate data that also lives in Supabase `seed_types`/`seed_guides` — confirm which is source of truth to avoid drift (e.g. adding a seed type in the DB but not the client-side catalog or vice versa).
- i18n `escapeValue: false` is the i18next default but only safe when you never interpolate user-supplied HTML. Today you don't — add a lint rule or comment so it stays that way.

### 5.3 Performance
- Bundle appears healthy (~1 MB dist, split across sensible chunks).
- No `React.memo` / `useMemo` / `useCallback` — not needed at current scale; revisit only if profiler shows a hotspot.
- Images: PWA icons are PNG and fine; no large hero images in `src/assets/`.
- No `<link rel="preload">` hints for critical fonts — minor.

---

## 6. Security

### 6.1 Auth surface
- Shared-account model (see §2.2). Normalization (`trim`, `toLowerCase`, collapse whitespace) prevents trivial label-mismatch bypass.
- No MFA. For a shared account, Supabase MFA doesn't really help (everyone needs access), but know that it's off.

### 6.2 Client exposure
- All `VITE_*` env vars are baked into the bundle. Never put a service-role key or private secret behind a `VITE_` prefix — current code does not.

### 6.3 HTTP security headers (✅ addressed)
- `vercel.json` now sets CSP, HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a restrictive `Permissions-Policy`. Original recommendation retained for reference:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()` (unless the app uses any of these)
  - `Content-Security-Policy` — at minimum `default-src 'self'; connect-src 'self' https://*.supabase.co; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'`. Test this against `VitePWA`'s injected service worker registration before shipping.

### 6.4 Dependency supply chain
- No lockfile audit (`npm audit`) or `dependabot.yml` in the repo. Add a weekly dependency check.
- Using pre-1.0 / bleeding-edge versions (React 19, Tailwind 4, TS 6, Vite 7) means security patches land fast but so do breaking changes. Pin with `~` (you do) and schedule a quarterly bump.

### 6.5 PWA
- Service worker caches app shell aggressively (`cleanupOutdatedCaches: true` is good). Service workers can themselves be an XSS amplifier if the origin is ever compromised — CSP (above) is the primary mitigation.

---

## 7. DX / operations

- **No CI.** Add a GitHub Actions (or Vercel CI) job running `npm run lint && npm run typecheck && npm run build` on PRs.
- **No pre-commit / pre-push.** Husky + lint-staged running eslint/prettier + a secret scanner is cheap insurance.
- **No Prettier config** was observed. Either add Prettier or confirm eslint-only formatting is intentional.
- **No CHANGELOG.** `README.md` references "Phases 1-5 implemented" — that drifts. Either delete the status section or tie it to tagged releases.
- **`npm run lint` is not fix-enabled** — scripts don't include `lint:fix`.

---

## 8. Documentation

- `README.md` is above average for a hobby repo: setup, shared-auth rationale, Supabase workflow, PWA notes, Vercel env vars.
- Gaps: threat model (shared account), data retention / backup story for Supabase, how to rotate the anon key, how to onboard a new shared user, how to add a new seed type end-to-end (migration + content + i18n keys).
- The "Phase" numbering in README gets stale quickly; move it to a CHANGELOG.

---

## 9. Prioritized action list

Status legend: ✅ done · ⚠️ partial · ⏳ pending

### Do before a real launch

| # | Action | Status | Notes |
|---|--------|--------|-------|
| 1 | Add CSP + other security headers in `vercel.json` (§6.3) | ✅ | `vercel.json` lines 2–26 set CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. Optional follow-up: tighten `style-src 'unsafe-inline'` once Tailwind/Radix usage is audited. |
| 2 | Enable `"strict": true` in `tsconfig.app.json` (§2.3) | ✅ | `tsconfig.app.json:24`; `npm run typecheck` clean. |
| 3 | Document + harden shared-account threat model (§2.2) | ✅ | README "Shared-account threat model" + expanded "Shared auth setup" sections. Supabase dashboard config (CAPTCHA / brute-force) is still an out-of-repo task. |
| 4 | Secret-scanner pre-commit hook before `git init` (§2.1) | ✅ | `.secretlintrc.json` extended with JWT pattern + generic secret pattern + `service_role` hint; `scripts/run-secretlint-staged.mjs` also rejects `.env*` staged filenames (allowlist: `.env.example`, `.env.sample`, `.env.template`). `npm run secrets:scan` now exits non-zero on current tree. |

### Next sprint (all ⏳ pending as of 2026-04-19)

| # | Action | Status | Notes |
|---|--------|--------|-------|
| 5 | Vitest + minimal tests for auth label normalization and repository RLS (§2.4) | ⏳ | No `*.test.ts(x)`, no `vitest.config.*`, no test runner in `package.json`. |
| 6 | Switch ESLint to type-checked config, add `jsx-a11y` (§3.2); fix icon-button `aria-label`s (§5.2) | ⏳ | `eslint.config.js` still uses `tseslint.configs.recommended` (not `recommendedTypeChecked`) and has no `jsx-a11y` import. Missing labels confirmed: `src/components/app/app-install-banner.tsx` dismiss button; `src/components/language-switcher.tsx` flag buttons. |
| 7 | Add `engines` and `packageManager` to `package.json` (§3.6) | ⏳ | Neither field present in `package.json`. |
| 8 | CI running `lint && typecheck && build` on every PR (§7) | ⏳ | No `.github/workflows/` directory. |

### Polish (all ⏳ pending as of 2026-04-19)

| # | Action | Status | Notes |
|---|--------|--------|-------|
| 9 | Bound notes textarea + tighten numeric/date ranges (§5.2) | ⏳ | `src/components/.../create-batch-form.tsx` — textarea has no `maxLength`; number inputs have `min="1"` but no `max`/`step`; date input has no `min`/`max`. |
| 10 | Decide source-of-truth between `src/content/*` and Supabase seed content (§5.2) | ⏳ | `src/content/seeds.ts` still duplicates DB content with no sync script or authoritative comment. |
| 11 | Enrich error reporting — log Supabase `error.code` somewhere persistent (§5.2) | ⏳ | No references to `error.code` in `src/`; `repository.ts` throws raw errors. |
| 12 | Reconcile `eslint.config.js` `ecmaVersion: 2020` with ES2023 target (§3.2) | ⏳ | `eslint.config.js` still sets `ecmaVersion: 2020`. |
| 13 | Add `CHANGELOG.md`, drop "Phase N" status block from README (§8) | ⏳ | No `CHANGELOG.md`; README still references "Phases 1 through 5". |

### Recommended next step

All pre-launch items are complete. The cheapest wins next are #8 (CI running `lint && typecheck && build` — a single GitHub Actions workflow) and #7 (`engines` + `packageManager` in `package.json`), which together unblock confident automation for the remaining polish items.

---

## 10. Verdict

This is a well-organized MVP: RLS is correct, types are generated from Supabase, routes are split, no dangerous APIs are in use, and the auth flow is thoughtful given the shared-account constraint. The main risks are operational (no tests, no CI, `strict` off, no security headers, single-account credential sprawl) rather than structural. Addressing the items in §9 "Do before a real launch" gets the project to a confidently shippable state without any architectural rework.
