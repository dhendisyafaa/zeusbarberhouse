# Productization Plan

## Product concept
Working title: **Barbershop Booking Starter Kit**. A developer-focused starter kit for a branded barbershop booking website and management system. The final product name is TBD. Zeus BarberHouse is only the former project identity and must not appear in shipped code, assets or documentation.

## Commercial packaging
One product, two downloadable variants built from the same codebase and domain model.

### Core
- Public business website and booking flow.
- Multi-branch management.
- Services, staff/barbers, branch schedules, staff schedules and time off.
- Availability calculation and booking conflict prevention.
- Customer account and guest booking according to the supported auth flow.
- One Admin Dashboard for all administrative operations.
- Booking lifecycle, status history and customer booking visibility.
- Configurable manual payment methods supported by the application.
- Essential booking notifications and operational reporting.

### Complete
Everything in Core, plus optional modules:
- Membership and loyalty points.
- Haircut/style inspiration catalog.
- Career pages, vacancies and job applications.
- Extended content management and advanced reporting, after dependency audit.

## Packaging principles
- Core must work without optional module schema, routes, UI, seeds or dependencies.
- Complete is Core plus all optional modules.
- Optional modules need clear boundaries and documented dependencies.
- Do not merely hide optional navigation items while shipping all optional APIs and data models in Core.
- Prefer separate distribution artifacts or explicit build composition with reproducible installation.
- No license-key enforcement, remote license validation or SaaS entitlement service in the first release.
- External payment gateway integrations are not included by implication. List an integration only after it is implemented and tested.
- Exact pricing, final brand, support terms and license terms remain owner decisions (TBD).

## Product principles
1. Developer-first setup: a buyer can install, configure and deploy without contacting the author.
2. Secure defaults: no default admin password, no exposed service-role key, private uploads and server-side authorization.
3. Booking correctness before feature breadth.
4. Global readiness: timezone and currency are configurable; timestamps are stored consistently.
5. One Admin Dashboard; no separate Operator Dashboard.
6. Shared domain logic where appropriate; optional modules remain isolated.
7. Honest marketing: no feature, integration, security or production-readiness claim without verification.

## Domain boundaries
### Core domain (proposed; verify all references)
Branch, BranchSchedule, Barber/Staff, BarberSchedule, BarberTimeOff, Service, Customer, Booking, BookingItem, BookingStatusEvent, BookingPolicy, Transaction, TransactionItem, Payment, PaymentOption and PaymentStatusEvent.

### Optional modules (proposed; verify dependencies)
- Membership: Membership, MembershipPointPolicy, MembershipPointTransaction and related APIs/UI.
- Style catalog: HaircutModel and related APIs/UI.
- Careers: vacancies, applications, application documents/events and related APIs/UI.
- Extended reporting/content: classify report endpoints and site content/settings individually. Some operational reports may belong in Core.

## Technical release gates
- Booking slots, buffers and conflict detection use identical interval semantics.
- Concurrent overlapping reservations cannot both become active.
- Booking transitions are validated and audited atomically.
- Expired holds stop blocking availability.
- Branch timezone uses an IANA identifier and handles DST.
- Money uses explicit ISO 4217 currency and safe integer/decimal handling.
- Payment lifecycle is idempotent where appropriate.
- Uploads have consistent limits, content validation, private storage and authorization.
- Admin/customer/guest access is verified server-side.
- Both variants have automated tests and reproducible builds.
- License, dependency and asset redistribution review is complete.

## Known static-review findings to revalidate
- Booking buffer was snapshotted but not included in inspected end-time/availability calculations.
- Availability helpers were hardcoded to Bandung UTC+7.
- Transactional conflict recheck may still race without database enforcement or correct serialization.
- Payment proof route had inconsistent 3 MB and 5 MB limits/messages/storage configuration.
- Package manifest used Prisma 8 release-candidate packages at initial review.
- README referenced documentation files absent from the inspected tree.
- No meaningful test coverage for booking/payment flows was found in the initial review.

These findings came from static source inspection, not executed tests. Revalidate current code before acting; this list is not exhaustive.

## Buyer-ready definition
- Both variants install from a clean checkout.
- Environment setup and first admin creation are documented.
- Migrations and demo seeds are reproducible.
- Critical booking/payment/auth flows are tested.
- Production build and CI pass.
- Demo assets and sample data are safe to redistribute.
- No client-specific data or secrets remain.
- License and third-party asset notices are complete.
- Feature matrix, limitations, prerequisites and deployment steps are accurate.
