# Productization Backlog

> Working title: **Barbershop Booking Starter Kit** (final brand TBD).  
> Product model: one product with two downloadable variants: **Core** and **Complete**.  
> Source of truth: [Productization plan](docs/productization-plan.md).  
> AI execution rules: [AI agent guide](docs/ai-agent-execution.md).

## Release objective
Make this repository a neutral, documented, secure, tested and reproducible barbershop booking starter kit that a developer can purchase, configure and deploy without help from the original author.

## Phase 0 — Product definition and repository safety
- [ ] [#1 Define Core and Complete scope and packaging](https://github.com/dhendisyafaa/zeusbarberhouse/issues/1)
- [ ] [#18 Audit license, dependencies, fonts, images and commercial redistribution rights](https://github.com/dhendisyafaa/zeusbarberhouse/issues/18)
- [ ] [#2 Remove Zeus identity and create neutral demo brand](https://github.com/dhendisyafaa/zeusbarberhouse/issues/2)

## Phase 1 — Architecture and global foundations
- [ ] [#3 Separate Core features from optional Complete modules](https://github.com/dhendisyafaa/zeusbarberhouse/issues/3)
- [ ] [#14 Stabilize Prisma and verify dependency compatibility](https://github.com/dhendisyafaa/zeusbarberhouse/issues/14)
- [ ] [#7 Make branch timezone configurable](https://github.com/dhendisyafaa/zeusbarberhouse/issues/7)
- [ ] [#8 Introduce currency-aware money handling](https://github.com/dhendisyafaa/zeusbarberhouse/issues/8)

## Phase 2 — Booking and payment correctness
- [ ] [#4 Apply buffer time consistently](https://github.com/dhendisyafaa/zeusbarberhouse/issues/4)
- [ ] [#5 Prevent concurrent overlapping bookings](https://github.com/dhendisyafaa/zeusbarberhouse/issues/5)
- [ ] [#6 Centralize booking lifecycle and hold expiration](https://github.com/dhendisyafaa/zeusbarberhouse/issues/6)
- [ ] [#9 Define payment boundary and reliable payment lifecycle](https://github.com/dhendisyafaa/zeusbarberhouse/issues/9)
- [ ] [#10 Fix and harden payment proof uploads](https://github.com/dhendisyafaa/zeusbarberhouse/issues/10)
- [ ] [#11 Audit authentication and Admin Dashboard authorization](https://github.com/dhendisyafaa/zeusbarberhouse/issues/11)

## Phase 3 — Quality, UX and demo experience
- [ ] [#12 Add unit and PostgreSQL integration tests](https://github.com/dhendisyafaa/zeusbarberhouse/issues/12)
- [ ] [#13 Add E2E tests for customer and admin journeys](https://github.com/dhendisyafaa/zeusbarberhouse/issues/13)
- [ ] [#15 Polish responsive UX and accessibility](https://github.com/dhendisyafaa/zeusbarberhouse/issues/15)
- [ ] [#16 Create safe demo seed data and neutral assets](https://github.com/dhendisyafaa/zeusbarberhouse/issues/16)

## Phase 4 — Documentation and release engineering
- [ ] [#17 Write buyer and developer documentation](https://github.com/dhendisyafaa/zeusbarberhouse/issues/17)
- [ ] [#19 Add CI checks](https://github.com/dhendisyafaa/zeusbarberhouse/issues/19)
- [ ] [#20 Prepare Core and Complete distributions and sales assets](https://github.com/dhendisyafaa/zeusbarberhouse/issues/20)

## Definition of Done
- [ ] Core installs, migrates, seeds, builds and runs independently.
- [ ] Complete contains Core plus optional modules and has a tested upgrade path.
- [ ] No Zeus/client-specific branding, data, secrets or assets remain.
- [ ] Booking availability, buffer, timezone, concurrency and lifecycle are tested.
- [ ] Payment and authorization paths are tested and documented.
- [ ] Lint, typecheck, tests and production builds pass for both variants.
- [ ] A new developer can configure and deploy using documentation alone.
- [ ] License and third-party asset review is approved by the owner.
- [ ] Sales materials describe only verified features.

## Non-negotiable constraints
- Keep exactly one Admin Dashboard; do not create an Operator Dashboard.
- Do not add license-key enforcement or remote entitlement checks in the first release.
- Do not advertise payment gateways until implemented and tested.
- Exact product name, prices, license terms and support policy remain owner decisions (TBD).
- Update checkboxes only after implementation is verified; code written is not automatically Done.
