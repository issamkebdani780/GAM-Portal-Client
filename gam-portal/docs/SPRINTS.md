# GAM Espace Client — Sprint plan

One sprint ≈ 1 week. Each sprint ends with something you can click through on localhost.
For each sprint: open Claude Code in VS Code, paste the prompt, let it plan first, review the plan, then let it build.
Commit at the end of every sprint (`git add . && git commit -m "sprint X: ..."`).

Status: ✅ Sprint 0 done (setup, Prisma schema, 150 test contracts imported).

---

## Sprint 1 — Design system and layout
**Goal:** the visual identity and the page skeletons, before any feature.

Tasks
- Fonts IBM Plex Sans + IBM Plex Sans Arabic, design tokens in `globals.css` (colors, radius, spacing, shadows)
- next-intl with FR (default) + AR, RTL switch, language toggle
- Restyle shadcn components: button, input, select, card, badge, dialog, tabs, table, toast
- Layouts: public (landing/login), espace client (sidebar + top bar), agent, admin
- Landing page (public): short, sober, links to Se connecter / Créer un compte
- Reusable `PolicyCard` component (insurance-card look) and `TransitTimeline` component (claim steps)

Done when: you can navigate the empty pages in FR and AR, and the look matches the design rules.

Prompt
```
Read CLAUDE.md. Sprint 1: build the design system and layouts.
1) Add IBM Plex Sans + IBM Plex Sans Arabic with next/font and define design tokens in globals.css (GAM brand color as a variable I can change, neutral greys, red only for deadlines/errors, small radius).
2) Set up next-intl with fr (default) and ar, with dir="rtl" for Arabic and a language toggle.
3) Add and restyle these shadcn components: button, input, label, select, card, badge, dialog, tabs, table, sonner, dropdown-menu, sheet, separator, skeleton.
4) Create route groups (public), (client)/espace, (agent)/agent, (admin)/admin with their layouts (sidebar + top bar for espace, agent and admin).
5) Create a sober landing page and empty placeholder pages for every menu entry of the espace client.
6) Create PolicyCard (looks like a physical insurance card: police number, holder, type, pack, échéance, status) and TransitTimeline (steps as stations on a line, current step highlighted), with a demo page /design to preview them.
Plan first, then implement. No gradients, no emoji, no Lucide.
```

---

## Sprint 2 — Sign-up, login and verification
**Goal:** both account types can register, confirm their email and log in.

Tasks
- Better Auth with Prisma adapter, add generated auth tables (User, Session, Account, Verification), add `role` (PROSPECT, CLIENT, AGENT, ADMIN) and link `User.clientId → Client`
- Sign-up page: step 1 "Êtes-vous client GAM ? Oui / Non", step 2 form (fields per CLAUDE.md), wilaya/commune selects (58 wilayas)
- Client verification: police + phone of that contract + name
- Loi 18-07 dialog: PDF viewer, ACCEPTER enabled after scrolling to bottom, ConsentRecord saved
- 6-digit email code, page "Entrer le code", resend
- Login, logout, forgot password, route protection by role (middleware/proxy)

Done when: a prospect and a client (use a phone + police from the Excel) can sign up, get the code in the terminal/Mailpit, and land on their dashboard; wrong police/phone is refused with a clear message.

Prompt
```
Read CLAUDE.md. Sprint 2: authentication.
1) Configure better-auth with the Prisma adapter (src/lib/auth.ts), generate its tables into prisma/schema.prisma, add role enum (PROSPECT, CLIENT, AGENT, ADMIN), optional link User.clientId -> Client, and a ConsentRecord model (userId, documentVersion, acceptedAt, ip). Run the migration.
2) Build /inscription as 2 steps: "Êtes-vous client GAM ?" Oui/Non, then the form. Fields and rules are in CLAUDE.md. Add a wilaya/commune data file for the 58 wilayas.
3) For CLIENT: verify the police exists AND the entered phone equals the phone of that contract's client AND the name matches (case/accents insensitive). On success link the user to the Client and set role CLIENT.
4) Terms + Loi 18-07: checkbox opens a dialog with a PDF (put a placeholder public/legal/cgu-loi-18-07.pdf) shown with react-pdf; the ACCEPTER button is disabled until the user scrolled to the end. Save a ConsentRecord.
5) Email verification with a 6-digit code (10 min). In dev, log the email to the console.
6) /connexion, logout, mot de passe oublié, and protect /espace, /agent, /admin by role.
7) Add vitest tests for the client verification function.
Plan first.
```

---

## Sprint 3 — Dashboards (prospect and client)
**Goal:** each account type sees its own home.

Tasks
- `ContractSource` interface + Prisma implementation (`src/features/contracts/source.ts`)
- Client home (ACCUEIL): PolicyCard(s), nom prénom, numéro de police, date d'échéance, nombre de sinistres en cours, type de contrat; service tiles
- Contract detail page
- "Rechercher mes autres contrats" (police + phone check)
- Prospect home: restricted (Faire un devis, Utile)
- Computed status (Actif / À renouveler / Expiré / Suspendu / Résilié) + vitest

Prompt
```
Read CLAUDE.md. Sprint 3: dashboards.
1) Create src/features/contracts/source.ts with an interface ContractSource (getContractsForClient, getContract, findContractForVerification, countOpenClaims) and a Prisma implementation. Pages must only use this.
2) Add a computeContractStatus(contract, today) function with vitest tests (A_RENOUVELER when endDate within 30 days, EXPIRE when past).
3) Client home /espace: PolicyCard for each contract, échéance, open claims count, contract type, and dense service tiles (Renouvellement, Sinistres, Pré-déclaration, Réclamation, Devis, Assistance routière, Assistance domicile, Garage AutoQual, Carnet d'entretien, Agence la plus proche, Utile).
4) /espace/contrats/[police] detail page.
5) "Rechercher mes autres contrats": form police + phone, same verification rule, then the contract is linked and shown.
6) Prospect home: only Faire un devis and Utile; other menus hidden.
Plan first.
```

---

## Sprint 4 — Sinistres: suivi and pré-déclaration
Tasks
- Seed fake claims (`scripts/seed-claims.ts`) with steps (Déclaré → Expertise → Rapport d'expertise → Validation → Indemnisation → Clos)
- Claims list (not closed only) + detail with TransitTimeline: numéro sinistre, police, nom prénom, date de survenance, immatriculation, agence, état, étape suivante
- Pré-déclaration form (nom, prénom, police auto-filled; date, lieu, commentaire), email to agency (or agence de suivi), red deadline message from `src/lib/deadlines.ts`, buttons Agence la plus proche / Appeler l'assistance routière

Prompt
```
Read CLAUDE.md. Sprint 4: claims.
1) Add a ClaimStep model or a fixed ordered list of steps, and scripts/seed-claims.ts that creates 40 fake claims on auto and habitation contracts with varied steps (some closed).
2) /espace/sinistres: list only non-closed claims; detail page with all fields from CLAUDE.md and the TransitTimeline showing current and next step.
3) /espace/pre-declaration: choose contract, fields auto-filled (nom, prénom, police), date de survenance, lieu, commentaire. On submit save PreDeclaration, send an email to the contract's agency (or its followUpAgency if closed), then show the red deadline message from src/lib/deadlines.ts with 2 buttons: Agence la plus proche, Appeler l'assistance routière.
Plan first.
```

---

## Sprint 5 — Réclamations (ticketing) + call-center view
Tasks
- Nouvelle réclamation / Réclamation existante
- Ticket number `GAM-XXXXXX`, confirmation notification with the spec message
- Conversation thread with attachments (local `uploads/` folder for now, PDF/JPG/PNG, max 5 MB)
- Agent area: ticket list, filters, reply, upload document, mark as TRAITÉ → email to client with link to portal

Prompt
```
Read CLAUDE.md. Sprint 5: réclamations.
1) /espace/reclamations with two entries: Nouvelle réclamation (subject, contract, message, attachments) and Réclamation existante (choose an existing ticket and add a message/attachment).
2) Generate unique numbers GAM-XXXXXX. After creation create a Notification with the exact spec text: "Bonjour, Votre ticket a bien été créé et envoyé au service concerné, un retour vous sera fait dans les meilleurs délais. Voici votre numéro de ticket #GAM-XXXXXX".
3) Attachments stored in a local uploads/ folder behind a storage helper (so we can switch to MinIO later); allow pdf/jpg/png up to 5 MB; serve them only to the owner and agents.
4) Agent area /agent/tickets: table with filters (status, date, agency), ticket view, reply with attachment, status OUVERT/EN_COURS/TRAITE. When TRAITE, send the client the spec email inviting him to his espace client.
5) Create an AGENT user with a seed script.
Plan first.
```

---

## Sprint 6 — Agences, devis, renouvellement
Tasks
- Agencies data file (name, wilaya, commune, address, phone, lat/lng, isOpen, agence de suivi) + import
- Agence la plus proche: by wilaya + commune or geolocation, map (MapLibre) + list, call/itinerary buttons
- Devis request form (auto, habitation) for prospects and clients; Mes devis: list, search, status; "devis prêt" notification + email
- Renouvellement page: expiry date, spec message, buttons Nouveau devis / Mon agence

Prompt
```
Read CLAUDE.md. Sprint 6.
1) Create data/agences.json for our 12 test agencies (realistic addresses and coordinates in their wilaya, 1 closed agency with an agence de suivi) and an import script. Admin will later edit them.
2) /espace/agences: search by wilaya + commune or "Utiliser ma position" (browser geolocation, haversine distance), MapLibre map with OpenStreetMap tiles, list with Appeler and Itinéraire buttons. Closed agencies redirect to their agence de suivi.
3) Devis: request form (Automobile and Habitation) for prospects and clients; /espace/devis "Mes devis" with search and status; when an agent sets a devis to PRET, notify in-app + email with the spec text.
4) /espace/renouvellement: for each contract show the expiry date and the spec message with buttons NOUVEAU DEVIS and MON AGENCE.
Plan first.
```

---

## Sprint 7 — Assistance, AutoQual, Utile, Carnet d'entretien
Tasks
- Assistance routière: numbers with one-click `tel:` links
- Assistance domicile: choose vitrerie / serrurerie / électricité / plomberie → number + call
- Garage AutoQual page: presentation, phone, website, map
- Utile: emergency numbers + FAQ + steps to declare a claim
- Carnet d'entretien per vehicle: vidange (date, km, interval → remaining km/date), contrôle technique (validity), pneus (date + km), filtre à air (date); history and comparison

Prompt
```
Read CLAUDE.md. Sprint 7.
1) Put all phone numbers and FAQ content in src/content/ (JSON) so GAM can edit them; mark numbers I must confirm with GAM.
2) /espace/assistance-routiere and /espace/assistance-domicile (4 types) with tel: buttons.
3) /espace/autoqual: short presentation, phone, website link, map.
4) /espace/utile: numéros d'urgence, FAQ (accordion), steps and good reflexes after a claim. Also visible to prospects.
5) /espace/carnet: per vehicle, forms for VIDANGE (last date, km, interval), CONTROLE_TECHNIQUE (valid until), PNEUS (date + km), FILTRE_AIR (date). Show what remains before the next oil change and a small history; ask to update the current mileage and compare with the previous one.
Plan first.
```

---

## Sprint 8 — Notifications and reminders
Prerequisite: install Docker Desktop, run `docker compose up -d` (Redis, Mailpit, MinIO).

Tasks
- Notification center (bell, unread count, mark as read)
- BullMQ worker (`pnpm worker`) with daily jobs: renewal J-30/J-10/J-1, contrôle technique J-15, vidange reminder, mileage update request
- React Email templates (code de vérification, ticket créé/traité, devis prêt, rappel échéance)
- Switch attachments to MinIO

Prompt
```
Read CLAUDE.md. Sprint 8: notifications.
1) Notification bell in the top bar with unread count and a list page.
2) src/worker/index.ts started with "pnpm worker": BullMQ repeatable daily job that creates notifications + emails for renewal (J-30, J-10, J-1), contrôle technique (J-15), vidange due, and monthly mileage update request. Make it idempotent (never send the same reminder twice).
3) React Email templates for all emails, sent via nodemailer to Mailpit in dev.
4) Replace the local storage helper by MinIO.
Plan first.
```

---

## Sprint 9 — Admin dashboard
Tasks
- KPIs: users (clients vs prospects), session duration, devis demandés / réalisés / aboutis, tickets ouverts / traités, durée moyenne de traitement; date filters
- Manage agencies (open/close, agence de suivi), contacts, FAQ
- AuditLog of sensitive actions; user list

Prompt
```
Read CLAUDE.md. Sprint 9: admin.
1) /admin dashboard with KPI tiles and ECharts: users by type, average session duration, devis demandés/réalisés/aboutis, tickets ouverts/traités, durée moyenne de traitement; period filter.
2) Admin CRUD for agencies (including closing an agency and choosing its agence de suivi), assistance numbers and FAQ.
3) AuditLog model and helper; log logins, contract verification, ticket status changes, admin edits; /admin/audit page.
Plan first.
```

---

## Sprint 10 — Quality, security, delivery
Tasks
- Playwright tests of main journeys (sign-up client, pré-déclaration, réclamation) with `channel: "chrome"`
- Security: rate limiting on login/verification/code, headers, file checks, session expiry
- Accessibility and RTL pass, performance, error pages
- Loi 18-07 checklist: consent, data export/delete request, retention
- Document the ProAssur integration (what `ContractSource` needs from GAM)

Prompt
```
Read CLAUDE.md. Sprint 10: quality.
1) Playwright config using the installed Chrome (channel: "chrome") and tests for: client sign-up with verification, pré-déclaration, new réclamation + agent reply.
2) Rate limiting on login, client verification and code resend; security headers; strict upload checks.
3) Accessibility and RTL review of every page; fix issues.
4) Write docs/integration-proassur.md listing exactly which data and endpoints ContractSource needs from GAM's back-office.
Plan first.
```

---

## Questions to ask GAM in parallel
- ProAssur: API or database access? Which fields?
- Brand colors and logo files, real agency list with addresses/coordinates
- Exact assistance, AutoQual and emergency numbers
- Validated deadline text for the pré-déclaration (6 jours ouvrables vs 7 jours / 3 jours vol)
- Final CGU + Loi 18-07 PDF, DPO contact, hosting (Algeria)
- Email/SMS/WhatsApp providers allowed