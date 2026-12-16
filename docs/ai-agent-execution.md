# AI Agent Execution Guide

## Mission
Productize this repository into the Barbershop Booking Starter Kit with Core and Complete distributions. Work from the GitHub issues linked in `todo.md`.

## Mandatory repository instructions
- Read root `AGENTS.md` before changing code.
- This repository's Next.js version has breaking changes. Follow `AGENTS.md`: inspect relevant installed guides under `node_modules/next/dist/docs/` before using or changing framework APIs. Do not rely on remembered Next.js conventions.
- Inspect package manifest, lockfile, Prisma schema, migrations, routes, services, tests and environment examples before editing.
- Verify branch and working tree. Never overwrite unrelated user changes.
- Use focused commits/PRs. Do not force-push or rewrite history.
- Never run destructive database commands against a non-test database.

## Execution protocol
1. Read the issue and its acceptance criteria.
2. Inspect affected call sites, schema relations, API routes, UI, migrations and tests.
3. Write a short implementation plan and identify migration/security risks.
4. Implement the smallest coherent change satisfying the issue.
5. Add/update tests in the same change.
6. Run relevant tests, lint, typecheck and build; record exact commands and results.
7. Update docs and `todo.md` only when work is complete and verified.
8. Open a focused PR or report the completed commit with evidence. Do not close an issue merely because code was written.

## Product constraints
- Two variants: Core and Complete. Core works independently; Complete is Core plus optional modules.
- Exactly one Admin Dashboard. Do not create a separate Operator Dashboard.
- Proposed Complete modules: memberships/loyalty, haircut/style catalog, careers/recruitment, extended content/advanced reporting after dependency review.
- No license-key enforcement or remote entitlement checks in this release.
- Do not claim Stripe or another external gateway works unless implemented and tested.
- Final product name, retail prices, license terms and support policy are owner decisions. Keep TBD until approved.
- Never ship Zeus BarberHouse branding, client contact details, client-owned assets, real customer data or secrets.

## Architecture and data safety
- Prefer explicit module boundaries over scattered feature flags.
- Do not solve Core/Complete by hiding UI only. Core must not depend on optional module tables/routes.
- Before schema changes, map relations and usages, plan migrations and preserve existing data where required.
- Store timestamps as UTC instants and convert at branch-local boundaries using IANA timezones.
- Never use floating-point arithmetic for money.
- Slot generation, blocked intervals and conflict detection must share one interval definition.
- Verify concurrency guarantees against PostgreSQL, not application-level read-then-write assumptions.
- Enforce authorization server-side for every protected operation.
- Keep Supabase service-role credentials server-only.
- Keep payment proof storage private and validate uploads consistently.

## Definition of done
- All issue acceptance criteria are met.
- Tests cover changed behavior and relevant regressions.
- Lint, typecheck and production build pass, or blockers are reported precisely.
- Migrations and rollback/upgrade implications are documented.
- No unrelated refactor or formatting churn is included.
- Docs reflect actual implementation.
- Keep issue open if any acceptance criterion is incomplete.

## Required report per issue
- Summary of implementation.
- Files and schema/migrations changed.
- Tests and commands run, with pass/fail results.
- Security, compatibility and deployment considerations.
- Remaining limitations/follow-up issues.
- Commit/PR reference.
