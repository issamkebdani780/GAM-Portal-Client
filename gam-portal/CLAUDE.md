# GAM Espace Client

Client portal (espace client) for GAM Assurance (gam.dz), an Algerian non-life insurer.
It links GAM and its users, gives visibility on contracts and services, and makes it easy to contact GAM.
Spec source: "Application mobile & espace client GAM Assurance V1 06/2026" (Direction Marketing et Relation Client).
Web portal only for now (no mobile app).

## Stack (already installed — do not add new libraries without asking)
- Next.js 16 (App Router, `src/`), React, TypeScript strict, Tailwind CSS v4
- UI: shadcn/ui (Base UI) components in `src/components/ui` — restyle them, never use them raw
- Icons: `@phosphor-icons/react` only (never Lucide)
- Forms: react-hook-form + zod (one zod schema shared by the form and the server)
- Data: Prisma 7 + PostgreSQL. Client generated in `src/generated/prisma`, import from `@/generated/prisma/client`. Use the singleton `@/lib/prisma`
- Server data fetching: Server Components + Server Actions first; TanStack Query only for client-side polling/refresh
- Tables: @tanstack/react-table · Maps: maplibre-gl + OpenStreetMap · PDF: react-pdf · Charts (admin): echarts-for-react · Animation: motion (sparingly)
- i18n: next-intl, French (default) + Arabic with RTL
- Auth: better-auth (email + password, email code verification, roles)
- Email: nodemailer + @react-email (dev: log to console or Mailpit)
- Jobs/reminders: bullmq + ioredis (only from Sprint 8, needs Docker)
- Excel import: exceljs (`pnpm db:import` loads `data/contrats.xlsx`)
- Tests: vitest (logic), @playwright/test using installed Chrome (`channel: "chrome"`)
- Package manager: pnpm. Never use npm or yarn.

## Commands
- `pnpm dev` — site on http://localhost:3000
- `pnpm prisma dev` — local Postgres (must be running in another terminal)
- `pnpm prisma migrate dev --name <name>` then `pnpm prisma generate` — after any schema change
- `pnpm db:import` — import test contracts
- `pnpm prisma studio` — view data
- `pnpm lint`, `pnpm vitest run`

## Code rules
- Keep code simple and readable: no extra abstraction layers, no premature generic helpers. Prefer small, explicit functions.
- TypeScript strict, no `any`.
- Folder layout (every route lives under the `[locale]` segment: French has no URL prefix `/espace`, Arabic is `/ar/espace`):
  - `src/app/[locale]/(public)/...` landing, login, inscription, `/design` (design system preview)
  - `src/app/[locale]/(client)/espace/...` client & prospect area
  - `src/app/[locale]/(agent)/agent/...` call-center agent area
  - `src/app/[locale]/(admin)/admin/...` admin dashboard
  - `src/i18n/` next-intl routing, navigation (`Link`, `redirect` — use these, not `next/link`) and request config; `src/proxy.ts` handles the locale
  - `src/components/layout/` app shell, sidebar nav (`nav.ts`), language toggle; `src/components/ui/` restyled shadcn
  - `src/features/<module>/` server actions, zod schemas, queries, components of one module (auth, contracts, claims, tickets, quotes, agencies, maintenance, notifications)
  - `src/lib/` prisma, auth, mail, dates, phone utilities
- All contract data goes through `src/features/contracts/source.ts` (interface `ContractSource`). Today it reads our Prisma tables (filled from the fake Excel). Later it will read GAM's real back-office (ProAssur). Pages never query contract tables directly.
- Every server action: validate with zod, check the session and role, check the resource belongs to the user.
- Dates: store UTC, display Africa/Algiers, format DD/MM/YYYY. Phones: store `0XXXXXXXXX` text, validate Algerian mobile `0[567]XXXXXXXX`.
- Contract status shown to users is computed from dates (`endDate`) + stored status, never trusted blindly.
- User-facing text in French by default, all strings through next-intl (`messages/fr.json`, `messages/ar.json`).

## Business rules (from spec + legal review)
- Two account types: PROSPECT (no contract) and CLIENT (has police). Roles also: AGENT (call center), ADMIN.
- Sign-up fields: nom*, prénom*, email*, téléphone*, wilaya*, commune*, mot de passe* + confirmation, date de naissance (optional). Client adds numéro de police*.
- Client verification: police exists AND the phone entered equals the phone on that contract AND the name matches. Names are not unique (homonyms), so never match on name alone.
- Terms + Loi 18-07 (data protection) checkbox: opens the PDF; ACCEPTER enabled only after scrolling to the end. Store a ConsentRecord (version, date, IP).
- Email confirmation code (6 digits, 10 min expiry) before the account is active.
- Prospect dashboard is restricted: faire un devis, onglet Utile (FAQ, numéros utiles).
- "Rechercher mes autres contrats": police + same phone check (same rule as sign-up).
- Sinistres: show only claims not closed.
- Réclamation: ticket number format `GAM-XXXXXX`; split "Nouvelle réclamation" / "Réclamation existante".
- Pré-déclaration is NOT a real declaration: after sending, show the deadline message and buttons "Agence la plus proche" / "Appeler l'assistance routière". Email goes to the client's agency, or its agence de suivi if closed.
- Deadline text: the spec says 6 jours ouvrables, the law (Ordonnance 95-07 art. 15) says 7 days in general and 3 working days for theft. Keep the deadline in one config (`src/lib/deadlines.ts`) per claim type, pending validation by GAM legal.
- Renewal reminders: J-30, J-10, J-1 (law requires notice at least one month before).
- Contrôle technique reminder: J-15.

## Design direction (important — must not look AI-generated)
- Fonts: IBM Plex Sans + IBM Plex Sans Arabic (next/font). Never Inter or Geist.
- Restrained palette: GAM brand color + neutral greys. Red only for legal deadlines and errors. No purple/blue gradients, no glassmorphism, no emoji icons, no generic 3-column feature cards, no big empty hero.
- Tokens live at the top of `src/app/globals.css`: `--brand` #177030 (buttons, links, active menu), `--brand-dark` #093519 (hover, sidebar, headings), `--brand-accent` #bbc914 lime (small highlights only, always with dark text on it, never as text on white, never the only sign of a state), `--danger` (deadlines and errors only). Use the Tailwind names `brand`, `brand-dark`, `brand-accent`, `danger`, `canvas`. shadcn's `--accent` is a neutral grey hover, not the lime.
- Signature components: `PolicyCard` (`src/features/contracts/components/policy-card.tsx`) and `TransitTimeline` (`src/components/transit-timeline.tsx`). Dates through `formatDate` (`src/lib/dates.ts`). Police numbers, phones and dates inside Arabic text go in `<span dir="ltr">`.
- Signature elements: the contract shown as a physical insurance card; claim progress drawn as a transit line with stations; dense, useful dashboards.
- Small radius, thin borders, real photos (agencies, AutoQual) instead of illustrations.
- Mobile-first, accessible (labels, focus states, contrast AA), RTL-correct (use logical CSS: `ms-`, `me-`, `ps-`, `pe-`).

## Way of working
- Before a feature: propose a short plan (files to create/change), then implement.
- After a feature: run `pnpm lint` and type-check, fix errors, then summarize what changed.
- Never commit `.env` or secrets. Never delete migrations.