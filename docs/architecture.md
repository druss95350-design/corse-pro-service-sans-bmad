---
stepsCompleted: [step-01-init, step-02-context, step-03-starter, step-04-decisions, step-05-patterns, step-06-structure, step-07-validation, step-08-complete]
lastStep: 8
status: 'complete'
completedAt: '2026-03-13'
inputDocuments: [product-brief-bmad-2026-03-13.md, prd.md, ux-design-specification.md]
workflowType: 'architecture'
project_name: 'Corse Pro Services'
user_name: 'Druss'
date: '2026-03-13'
---

# Architecture Decision Document — Corse Pro Services

_Ce document se construit collaborativement étape par étape. Les sections sont ajoutées au fil des décisions architecturales._

## Project Context Analysis

### Requirements Overview

**Functional Requirements (16 FRs) :**

*Côté visiteurs (11) :*
- Hero géolocalisé — zone + spécialités + téléphone `tel:` prominent
- Photos avant/après filtrées par spécialité
- Badges certifications + descriptions détaillées
- Galerie réalisations avec filtre instantané (CSS, pas de fetch)
- Formulaire devis overlay (4 champs + message libre) — email vers Igor
- Email de confirmation automatique au visiteur après soumission
- Tag "chantier pro" sur les réalisations
- Carte Cordiste avec habilitations et équipements détaillés
- Avis clients avec noms + contexte de chantier
- GEO-ready — Schema.org `LocalBusiness` enrichi, sémantique LLM
- Analytics cookieless (Plausible ou Umami) — RGPD-natif, pas de bandeau

*Côté admin Igor (5) :*
- Auth mobile-friendly — email + code OTP, JWT TTL 24h
- Édition inline tous contenus — autosave 2s, offline retry
- CRUD réalisations — modal 4 étapes, upload photos depuis galerie iPhone
- Remplacement/suppression photo — Sheet mobile
- Mentions légales + politique RGPD (contenu statique)

**Non-Functional Requirements :**

| NFR | Cible |
|---|---|
| Performance mobile | Lighthouse ≥ 90 |
| Accessibilité | WCAG AA · Lighthouse ≥ 95 |
| SEO / GEO | Lighthouse SEO ≥ 95 · Schema.org |
| Sécurité auth | JWT HS256 · OTP 60s TTL · HTTPS |
| Conformité RGPD | Formulaire sans stockage BDD (MVP) · mentions légales |
| Safari iOS | Priorité navigateur · anti-zoom 16px inputs |
| Offline admin | Retry autosave à la reconnexion |
| Responsive | Mobile-first · sm:640 · md:768 · lg:1024 |

**Scale & Complexity :**

- Complexité : **medium-low** — SPA one-page, admin mono-utilisateur, volume données faible
- Domaine principal : Web SPA full-stack · frontend-heavy
- Complexité localisée : UX admin inline · photo upload mobile · email transactionnel

### Technical Constraints & Dependencies

- **Safari iOS obligatoire** — pas d'API expérimentales, `font-size ≥ 16px` inputs, `100dvh` mobile
- **Tailwind CSS + shadcn/ui décidés** — design system UX étapes 6 + 8
- **Pas de BDD pour les devis en MVP** — transmission email directe (surface de risque minimale)
- **Admin = site public** — classe CSS `admin-mode` sur `<body>`, pas d'URL séparée
- **Analytics cookieless** — Plausible ou Umami, pas de Google Analytics (RGPD natif)

### Cross-Cutting Concerns Identified

| Concern | Impact architectural |
|---|---|
| **Gestion état auth** | JWT stockage, admin-mode CSS toggle, expiration 24h |
| **Image pipeline** | Upload mobile → compression → stockage cloud → serving optimisé |
| **Email transactionnel** | Provider SMTP/API, templates, fiabilité, anti-spam |
| **RGPD/Légal** | Données formulaire : collecte minimale, transmission directe |
| **Performance images** | WebP/AVIF, lazy load, dimensions définies (pas de CLS) |
| **SEO + GEO structuré** | Schema.org `LocalBusiness` + `Service` + `Review`, meta, OG |
| **Offline admin** | Retry fetch sur reconnexion — Service Worker ou simple retry |

## Starter Template Evaluation

### Primary Technology Domain

**Full-stack web SPA** avec administration inline — Next.js App Router (SSR natif pour SEO/GEO, routing hybride public/admin, écosystème shadcn/ui natif).

### Starter Options Considered

| Starter | Évaluation |
|---|---|
| `create-next-app` + shadcn + Drizzle | ✅ Stack officielle, SSR natif, shadcn/ui natif, zéro config |
| Vite + React | ❌ Pas de SSR natif → SEO pénalisé (Lighthouse SEO ≥ 95 requis) |
| T3 Stack (tRPC + Prisma) | ❌ Surcharge pour projet mono-utilisateur · tRPC inutile · Prisma > Drizzle en poids |
| Remix | ⚠️ SSR excellent mais écosystème shadcn moins natif |

### Selected Starter: create-next-app + shadcn/ui + Drizzle ORM

**Rationale for Selection:**
Next.js App Router est le choix optimal pour les contraintes du projet : SSR natif pour Lighthouse SEO ≥ 95 et Schema.org, `next/image` pour le pipeline WebP/AVIF automatique, et l'intégration shadcn/ui sans friction. Drizzle ORM + SQLite répond au besoin de simplicité maximale (développement local, zéro infrastructure externe en MVP).

**Initialization Command:**

```bash
# 1. Créer le projet Next.js
npx create-next-app@latest corse-pro-services \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

# 2. Initialiser shadcn/ui
cd corse-pro-services
npx shadcn@latest init

# 3. Ajouter Drizzle ORM + SQLite
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
TypeScript strict + Node.js + Next.js 14+ App Router — typage bout-en-bout, Server Components natifs, API Routes dans `app/api/`

**Styling Solution:**
Tailwind CSS v3 préconfiguré + shadcn/ui (Radix UI primitives) — tokens UX directement mappables (`#F5C000`, `#1B2D4F`, Playfair Display). Classe `admin-mode` sur `<body>` pour activer les contrôles d'édition inline.

**Build Tooling:**
Turbopack (dev, HMR ultra-rapide), webpack (prod), `next/image` → optimisation WebP/AVIF automatique + lazy loading + dimensions définies (pas de CLS)

**Testing Framework:**
À configurer post-init : Vitest (compatible Next.js, léger) pour unit/integration, Playwright pour E2E

**Code Organization:**
```
src/
  app/                    → App Router (layouts, pages, API routes)
    api/
      auth/               → OTP + JWT endpoints
      content/            → CRUD réalisations
      email/              → Devis + confirmation
  components/
    sections/             → HeroSection, SpecialtySection, GallerySection
    ui/                   → shadcn/ui components
    admin/                → InlineEditControl, FloatingAddButton, AddRealizationModal
  lib/
    auth.ts               → JWT HS256 helpers
    db.ts                 → Drizzle instance
    email.ts              → Provider transactionnel
  db/
    schema.ts             → Drizzle schema (réalisations, content, admin)
    migrations/           → drizzle-kit migrations
db.sqlite                 → Fichier SQLite local (développement)
drizzle.config.ts
```

**Development Experience:**
Hot reload Turbopack, TypeScript paths (`@/*`), ESLint + Prettier, `.env.local` natif, `drizzle-kit studio` pour visualiser la BDD en local

**Note:** L'initialisation du projet avec ces commandes sera la première story d'implémentation.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Authentification Google OAuth (NextAuth.js v5) — remplace OTP/JWT manuel
- State management hybride (RSC public + TanStack Query admin)
- Validation Zod — tous les schémas API + formulaires

**Important Decisions (Shape Architecture):**
- Stockage photos local MVP → migration cloud au déploiement
- Email différé post-MVP

**Deferred Decisions (Post-MVP):**
- Provider email transactionnel (devis + confirmation visiteur)
- Stockage cloud images (Cloudinary, Uploadthing, ou S3)
- CI/CD pipeline
- Analytics setup (Plausible ou Umami)

### Data Architecture

**Database:** SQLite + Drizzle ORM
- Fichier `db.sqlite` local en développement
- `drizzle-kit` pour migrations et studio de visualisation
- Schéma : tables `realizations`, `site_content` (contenu éditable inline)

**Stockage photos :** Local filesystem (`public/uploads/`) en MVP
- Chemin relatif stocké en BDD
- `next/image` avec domaine local configuré
- Migration vers provider cloud (Cloudinary ou Uploadthing) au moment de l'hébergement

**Validation :** Zod — schémas TypeScript-first pour API routes et formulaires React Hook Form

### Authentication & Security

**Provider :** Google OAuth via NextAuth.js v5 (Auth.js)
- Un seul provider Google, accès admin restreint à `ADMIN_EMAIL`
- Supprime l'OTP, le JWT HS256 manuel, et la gestion TTL
- Sessions gérées nativement par NextAuth (cookies sécurisés)

```bash
npm install next-auth@beta
```

```ts
// lib/auth.ts
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  callbacks: {
    session({ session }) {
      session.user.isAdmin = session.user.email === process.env.ADMIN_EMAIL
      return session
    }
  }
})
```

**Variables d'environnement requises :**
```
ADMIN_EMAIL=igor@...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
AUTH_SECRET=...
```

**Protection routes admin :** Middleware NextAuth sur `app/api/content/*` et Server Actions

### API & Communication Patterns

**Pattern :** Next.js Route Handlers (REST) dans `app/api/`
- `POST /api/auth/[...nextauth]` — NextAuth handlers
- `GET/POST/PUT/DELETE /api/content/realizations` — CRUD réalisations (auth requise)
- `POST /api/email/devis` — **501 Not Implemented en MVP**, raccordé avant MEP

**Error handling :** Réponses JSON standardisées `{ error: string, code: string }`

**Email transactionnel :** Hors scope MVP — provider et templates décidés avant mise en production

### Frontend Architecture

**State management hybride :**
- **React Server Components** — site public (Hero, Galerie, Certifications, Avis) → SEO optimal, zéro JS client
- **TanStack Query** — admin inline (autosave 2s, mutations optimistes, offline retry, upload photos)

```bash
npm install @tanstack/react-query
```

**Admin toggle :** Classe `admin-mode` sur `<body>` après auth Google confirmée — active les `InlineEditControl` via CSS

**Galerie filtre :** CSS pur (classes `data-specialty`), pas de fetch client → conforme NFR performance

**Structure composants :**
```
src/components/
  sections/     → HeroSection, SpecialtySection, GallerySection, TestimonialSection
  ui/           → shadcn/ui (Button, Dialog, Sheet, Card...)
  admin/        → InlineEditControl, FloatingAddButton, AddRealizationModal
```

### Infrastructure & Deployment

**Développement local :** `next dev` (Turbopack), SQLite fichier local, Google OAuth avec `localhost` autorisé dans Google Console

**Déploiement :** Décision différée — options évaluées au moment de la MEP :
- Railway (SQLite persistent volume)
- Fly.io (idem)
- VPS OVH (contrôle total)
- ⚠️ Vercel incompatible SQLite filesystem (serverless stateless)

### Decision Impact Analysis

**Implementation Sequence:**
1. Init projet (`create-next-app` + shadcn + Drizzle + NextAuth + TanStack Query + Zod)
2. Schema Drizzle + migration initiale
3. NextAuth Google provider + middleware admin
4. Site public (RSC) — Hero, Spécialités, Galerie, Certifications, Avis
5. Admin inline — `admin-mode`, InlineEditControl, autosave
6. CRUD Réalisations — modal 4 étapes + upload local
7. SEO/GEO — Schema.org, meta, OG
8. Raccordement email (pré-MEP)

**Cross-Component Dependencies:**
- NextAuth session → `admin-mode` toggle → InlineEditControl visibility
- TanStack Query mutations → Drizzle API routes → SQLite
- `next/image` → `public/uploads/` → Drizzle `realizations.photo_path`
- Zod schemas partagés entre API routes et formulaires client

## Implementation Patterns & Consistency Rules

### Naming Patterns

**Database Naming Conventions (Drizzle + SQLite) :**
- Tables : `snake_case` pluriel → `realizations`, `site_content`
- Colonnes : `snake_case` → `photo_path`, `created_at`, `is_pro`, `specialty`
- Clés étrangères : `{table_singular}_id` → `realization_id`
- ✅ `realizations.photo_path` ❌ `Realizations.photoPath`

**API Naming Conventions :**
- Ressources : pluriel, kebab-case → `/api/content/realizations`, `/api/content/site-content`
- Paramètres dynamiques : `[id]` → `/api/content/realizations/[id]`
- Query params : `camelCase` → `?specialtyFilter=cordiste`
- ✅ `/api/content/realizations` ❌ `/api/content/Realization`

**Code Naming Conventions :**
- Fichiers composants : `PascalCase.tsx` → `HeroSection.tsx`, `InlineEditControl.tsx`
- Fichiers utils/lib : `kebab-case.ts` → `auth.ts`, `db.ts`, `upload-helpers.ts`
- Fonctions : `camelCase` → `getRealizations()`, `toggleAdminMode()`
- Types/Interfaces : `PascalCase` + suffixe métier → `RealizationRow`, `SiteContent`, `ApiResponse<T>`
- Zod schemas : `camelCase` + suffixe `Schema` → `realizationSchema`, `devisFormSchema`
- ✅ `realizationSchema` ❌ `RealizationSchema` ou `realization_schema`

### Structure Patterns

**Project Organization :**
- Tests : co-localisés, suffixe `.test.ts` → `lib/auth.test.ts`, `components/admin/InlineEditControl.test.tsx`
- Composants : par type (`sections/`, `ui/`, `admin/`), pas par feature
- Schéma Drizzle : `src/db/schema.ts` uniquement
- Instance Drizzle : `src/lib/db.ts` uniquement — jamais d'import direct de `better-sqlite3` ailleurs
- Migrations : `src/db/migrations/` générées par `drizzle-kit`
- Zod schemas partagés : `src/lib/schemas/` (réutilisables client + serveur)

**File Structure Patterns :**
```
src/
  app/api/auth/[...nextauth]/   → NextAuth handlers (ne pas modifier)
  app/api/content/              → Route Handlers CRUD (auth obligatoire)
  components/sections/          → Composants page publique (RSC)
  components/admin/             → Composants admin uniquement (Client Components)
  components/ui/                → shadcn/ui (ne pas modifier directement)
  lib/auth.ts                   → Config NextAuth (source unique)
  lib/db.ts                     → Instance Drizzle (source unique)
  lib/schemas/                  → Zod schemas partagés
public/uploads/                 → Photos réalisations (MVP local)
```

### Format Patterns

**API Response Format — wrapper standard obligatoire :**
```ts
// Succès
return Response.json({ data: T }, { status: 200 })
// Création
return Response.json({ data: T }, { status: 201 })
// Suppression
return new Response(null, { status: 204 })
// Erreur
return Response.json({ error: string, code: string }, { status: N })
```

**Codes HTTP standards :**
| Code | Usage |
|---|---|
| `200` | GET success |
| `201` | POST created |
| `204` | DELETE success (no body) |
| `400` | Validation error (Zod) |
| `401` | Non authentifié |
| `403` | Authentifié mais non admin |
| `404` | Ressource introuvable |
| `501` | Non implémenté (email MVP) |

**Error codes stringuifiés :**
`UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `VALIDATION_ERROR`, `NOT_IMPLEMENTED`

**Dates :** ISO 8601 en BDD et API → `"2026-03-13T14:30:00.000Z"` · `Date` object en TypeScript

**JSON fields :** `camelCase` dans les réponses API → `{ photoPath, createdAt, isPro }`

### Communication Patterns

**State Management — règle de séparation :**
- RSC (Server Components) : toutes les pages publiques → lecture BDD directe via `lib/db.ts`
- TanStack Query : tous les composants admin → mutations, autosave, upload

**Autosave pattern admin (2s debounce) :**
```ts
// Pattern obligatoire pour InlineEditControl
const mutation = useMutation({ mutationFn: updateContent })
const debouncedSave = useMemo(() => debounce(mutation.mutate, 2000), [mutation.mutate])
// Optimistic update → revert on error
```

**Offline retry (TanStack Query) :**
```ts
retry: 3,
retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000)
```

### Process Patterns

**Auth Guard — pattern obligatoire dans tous les Route Handlers admin :**
```ts
const session = await auth()
if (!session?.user?.isAdmin) {
  return Response.json({ error: "Non autorisé", code: "UNAUTHORIZED" }, { status: 401 })
}
```

**Validation Zod — avant tout traitement :**
```ts
const result = schema.safeParse(await request.json())
if (!result.success) {
  return Response.json({ error: result.error.message, code: "VALIDATION_ERROR" }, { status: 400 })
}
// Utiliser result.data (typé) ensuite
```

**Error Handling — Error Boundaries React :**
- Erreurs serveur : loggées serveur, message générique affiché côté client
- Erreurs validation : message Zod affiché inline dans le formulaire
- Erreurs réseau admin : toast shadcn/ui + retry automatique TanStack Query

### Enforcement — Ce que TOUS les agents DOIVENT respecter

- Toujours utiliser le wrapper `{ data }` / `{ error, code }` — jamais de réponse nue
- Toujours valider avec Zod avant tout traitement en Route Handler
- Toujours vérifier `session?.user?.isAdmin` avant toute mutation admin
- Ne jamais utiliser `<img>` directement — toujours `next/image`
- Ne jamais importer `better-sqlite3` directement — passer par `src/lib/db.ts`
- Toujours `font-size: 1rem` minimum sur les inputs (Safari iOS anti-zoom)
- Jamais de `console.log` en production — `console.error` pour les erreurs serveur uniquement
- Ne jamais modifier les fichiers `src/components/ui/` (shadcn/ui) — étendre via composition

## Project Structure & Boundaries

### Complete Project Directory Structure

```
corse-pro-services/
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts              ← tokens UX (#F5C000, Playfair Display, etc.)
├── tsconfig.json
├── drizzle.config.ts
├── middleware.ts                   ← protection routes NextAuth
├── .env.local                      ← ADMIN_EMAIL, GOOGLE_*, AUTH_SECRET
├── .env.example
├── .gitignore                      ← inclut db.sqlite, public/uploads/
├── db.sqlite                       ← BDD locale (dev)
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              ← RootLayout + Schema.org JSON-LD + meta OG
│   │   ├── page.tsx                ← One-page SPA (assemble toutes les sections)
│   │   ├── globals.css             ← variables CSS, focus-visible, reduced-motion
│   │   ├── mentions-legales/
│   │   │   └── page.tsx            ← FR16 : mentions légales statiques + RGPD
│   │   └── api/
│   │       ├── auth/
│   │       │   └── [...nextauth]/
│   │       │       └── route.ts    ← FR12 : NextAuth Google OAuth handlers
│   │       ├── content/
│   │       │   ├── realizations/
│   │       │   │   ├── route.ts    ← FR14 : GET list + POST create (auth)
│   │       │   │   └── [id]/
│   │       │   │       └── route.ts ← FR14/15 : PUT update + DELETE (auth)
│   │       │   └── site-content/
│   │       │       └── route.ts    ← FR13 : GET + PUT contenu éditable (auth)
│   │       └── email/
│   │           └── devis/
│   │               └── route.ts    ← FR5/6 : 501 MVP → email avant MEP
│   │
│   ├── components/
│   │   ├── sections/               ← RSC, site public
│   │   │   ├── HeroSection.tsx     ← FR1 : hero géolocalisé + tél. + CTA devis
│   │   │   ├── SpecialtySection.tsx ← FR2 : 3 spécialités + photos avant/après
│   │   │   ├── GallerySection.tsx  ← FR4/7 : galerie filtre CSS + tag "pro"
│   │   │   ├── CordistSection.tsx  ← FR8 : carte cordiste + habilitations
│   │   │   ├── CertificationSection.tsx ← FR3 : badges certifications
│   │   │   └── TestimonialSection.tsx ← FR9 : avis clients + contexte chantier
│   │   │
│   │   ├── ui/                     ← shadcn/ui (NE PAS MODIFIER)
│   │   │   ├── button.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── card.tsx
│   │   │   └── ... (autres composants shadcn)
│   │   │
│   │   ├── admin/                  ← Client Components, admin-mode uniquement
│   │   │   ├── InlineEditControl.tsx   ← FR13 : édition inline + autosave 2s
│   │   │   ├── FloatingAddButton.tsx   ← FR14 : bouton flottant ajout réalisation
│   │   │   ├── AddRealizationModal.tsx ← FR14 : modal 4 étapes + upload iPhone
│   │   │   └── PhotoSheet.tsx          ← FR15 : Sheet remplacement/suppression photo
│   │   │
│   │   ├── DevisDialog.tsx         ← FR5 : overlay devis 4 champs (shadcn Dialog)
│   │   ├── RealizationCard.tsx     ← FR4/7 : carte réalisation + tag pro
│   │   ├── SpecialtyCard.tsx       ← FR2 : carte spécialité
│   │   ├── CertificationBadge.tsx  ← FR3 : badge certification
│   │   ├── TestimonialCard.tsx     ← FR9 : avis client
│   │   ├── AdminBar.tsx            ← FR12 : barre admin (login/logout Google)
│   │   └── Analytics.tsx           ← FR11 : Plausible/Umami script (post-MEP)
│   │
│   ├── lib/
│   │   ├── auth.ts                 ← NextAuth config (source unique)
│   │   ├── db.ts                   ← Drizzle instance (source unique)
│   │   ├── schema-org.ts           ← FR10 : JSON-LD LocalBusiness + Service + Review
│   │   ├── upload-helpers.ts       ← upload local + validation type/taille
│   │   └── schemas/
│   │       ├── realization.schema.ts  ← Zod : realizationSchema
│   │       ├── site-content.schema.ts ← Zod : siteContentSchema
│   │       └── devis.schema.ts        ← Zod : devisFormSchema
│   │
│   ├── db/
│   │   ├── schema.ts               ← Drizzle schema (tables realizations, site_content)
│   │   └── migrations/             ← drizzle-kit generate output
│   │
│   └── types/
│       ├── next-auth.d.ts          ← augmentation session.user.isAdmin
│       └── index.ts                ← RealizationRow, SiteContent, ApiResponse<T>
│
└── public/
    ├── uploads/                    ← Photos réalisations (MVP local)
    ├── fonts/                      ← Playfair Display self-hosted (perf)
    └── og-image.jpg                ← Image Open Graph
```

### Architectural Boundaries

**API Boundaries :**

| Route | Méthodes | Auth | FR |
|---|---|---|---|
| `/api/auth/[...nextauth]` | GET, POST | — | 12 |
| `/api/content/realizations` | GET, POST | isAdmin (POST) | 14 |
| `/api/content/realizations/[id]` | PUT, DELETE | isAdmin | 14, 15 |
| `/api/content/site-content` | GET, PUT | isAdmin (PUT) | 13 |
| `/api/email/devis` | POST | — | 5, 6 |

**Component Boundaries :**
- `sections/` → RSC purs, lecture BDD directe, zéro état client
- `admin/` → Client Components, TanStack Query, jamais rendus sans `admin-mode` sur `<body>`
- `ui/` → shadcn/ui, jamais modifiés, étendus par composition uniquement

### Requirements to Structure Mapping

**FRs côté visiteurs :**
| FR | Fichier(s) |
|---|---|
| Hero géolocalisé + tél. | `components/sections/HeroSection.tsx` |
| Photos avant/après | `components/sections/SpecialtySection.tsx` + `SpecialtyCard.tsx` |
| Badges certifications | `components/sections/CertificationSection.tsx` + `CertificationBadge.tsx` |
| Galerie filtre CSS | `components/sections/GallerySection.tsx` + `RealizationCard.tsx` |
| Formulaire devis | `components/DevisDialog.tsx` + `lib/schemas/devis.schema.ts` |
| Email confirmation | `app/api/email/devis/route.ts` (501 MVP) |
| Tag chantier pro | `RealizationCard.tsx` (prop `isPro`) |
| Carte cordiste | `components/sections/CordistSection.tsx` |
| Avis clients | `components/sections/TestimonialSection.tsx` + `TestimonialCard.tsx` |
| GEO-ready Schema.org | `lib/schema-org.ts` + `app/layout.tsx` (JSON-LD) |
| Analytics cookieless | `components/Analytics.tsx` (post-MEP) |

**FRs côté admin :**
| FR | Fichier(s) |
|---|---|
| Auth Google | `lib/auth.ts` + `app/api/auth/[...nextauth]/route.ts` + `middleware.ts` |
| Édition inline | `components/admin/InlineEditControl.tsx` + `app/api/content/site-content/route.ts` |
| CRUD réalisations | `components/admin/AddRealizationModal.tsx` + `FloatingAddButton.tsx` + `app/api/content/realizations/route.ts` |
| Photo management | `components/admin/PhotoSheet.tsx` + `lib/upload-helpers.ts` |
| Mentions légales | `app/mentions-legales/page.tsx` |

### Data Flow

```
Visiteur → page.tsx (RSC) → lib/db.ts → db.sqlite
                          → lib/schema-org.ts → JSON-LD dans layout.tsx

Igor (admin) → /api/auth (Google OAuth) → NextAuth session
             → session.user.isAdmin → admin-mode CSS sur <body>
             → InlineEditControl → TanStack Query → /api/content/site-content → Drizzle → SQLite
             → AddRealizationModal → /api/content/realizations → Drizzle → SQLite
             → PhotoSheet → lib/upload-helpers.ts → public/uploads/
```

### Development Workflow

**Setup initial :**
```bash
npm run dev          # Turbopack dev server
npx drizzle-kit push # Appliquer schema en dev (sans migration formelle)
npx drizzle-kit studio # Visualiser BDD dans le browser
```

**Variables d'env requises pour démarrer :**
```bash
ADMIN_EMAIL=igor.marchand@gmail.com
GOOGLE_CLIENT_ID=xxx   # Google Console → localhost:3000 autorisé
GOOGLE_CLIENT_SECRET=xxx
AUTH_SECRET=xxx        # npx auth secret
```

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility :**
Toutes les technologies choisies sont compatibles sans conflit : Next.js 14+ App Router + NextAuth.js v5 (support App Router natif), Drizzle ORM + better-sqlite3, TanStack Query + React 18, Zod + React Hook Form (shadcn/ui), Tailwind CSS v3 + Radix UI. Aucune contradiction détectée.

**Pattern Consistency :**
Les patterns RSC (public) / TanStack Query (admin) sont cohérents avec la séparation des responsabilités. Les conventions de nommage sont uniformes sur tous les couches (snake_case BDD, camelCase API, PascalCase composants). Le wrapper `{ data }` / `{ error, code }` s'applique à toutes les routes sans exception.

**Structure Alignment :**
La structure de projet reflète exactement les décisions architecturales : `sections/` (RSC), `admin/` (Client Components), `ui/` (shadcn/ui intouchable), `lib/` (sources uniques). Les frontières sont claires et respectées.

### Requirements Coverage Validation ✅

**Functional Requirements Coverage :**

| Catégorie | FRs | Couverture |
|---|---|---|
| Site public visiteurs | FR1–FR11 | 11/11 ✅ |
| Admin Igor | FR12–FR16 | 5/5 ✅ |
| **Total** | **16 FRs** | **16/16 ✅** |

**Non-Functional Requirements Coverage :**

| NFR | Solution | Statut |
|---|---|---|
| Lighthouse ≥ 90 mobile | RSC + `next/image` WebP/AVIF + CSS-only filtre | ✅ |
| WCAG AA / Lighthouse ≥ 95 | Radix UI + `focus-visible` + `reduced-motion` | ✅ |
| SEO ≥ 95 + Schema.org | SSR natif + JSON-LD `LocalBusiness` + meta OG | ✅ |
| Sécurité auth | NextAuth Google (httpOnly cookies + SameSite) | ✅ |
| RGPD | Devis non stocké (501 MVP) + analytics cookieless | ✅ |
| Safari iOS anti-zoom | `font-size: 1rem` enforcement dans patterns | ✅ |
| Offline admin retry | TanStack Query `retry: 3` + exponential backoff | ✅ |
| Responsive mobile-first | Tailwind `sm:640 md:768 lg:1024` | ✅ |

### Implementation Readiness Validation ✅

**Decision Completeness :** Toutes les décisions critiques documentées avec stack complète. Décisions différées documentées avec placeholders clairs (email, cloud images, analytics).

**Structure Completeness :** Arborescence complète avec 30+ fichiers mappés aux FRs. Boundaries API, composants et données définies.

**Pattern Completeness :** 8 règles d'enforcement, patterns de nommage sur 3 couches, auth guard, validation Zod, autosave debounce, offline retry — tous documentés avec exemples de code.

### Gap Analysis Results

**Gap mineur résolu :** `react-hook-form` + `@hookform/resolvers` à ajouter au setup initial (requis par shadcn/ui Form components, intégration Zod).

```bash
npm install react-hook-form @hookform/resolvers
```

**Aucun gap critique.** Aucune décision bloquante manquante.

### Architecture Completeness Checklist

**✅ Requirements Analysis**
- [x] Contexte projet analysé (16 FRs + 8 NFRs)
- [x] Complexité évaluée (medium-low)
- [x] Contraintes techniques identifiées (Safari iOS, RGPD, SEO)
- [x] Cross-cutting concerns mappés

**✅ Architectural Decisions**
- [x] Stack complète documentée avec versions
- [x] Auth Google OAuth (NextAuth.js v5)
- [x] State management hybride (RSC + TanStack Query)
- [x] Validation Zod + React Hook Form
- [x] Stockage local MVP + migration cloud documentée
- [x] Email différé avec placeholder 501

**✅ Implementation Patterns**
- [x] Conventions de nommage (BDD, API, code)
- [x] Patterns de structure (tests co-localisés, sources uniques)
- [x] Format API standardisé (wrapper + codes HTTP)
- [x] Auth guard pattern
- [x] Validation Zod pattern
- [x] Autosave + offline retry patterns
- [x] 8 règles d'enforcement

**✅ Project Structure**
- [x] Arborescence complète (30+ fichiers)
- [x] Boundaries composants définies
- [x] Mapping FRs → fichiers complet
- [x] Data flow documenté
- [x] Workflow développement local

### Architecture Readiness Assessment

**Overall Status : READY FOR IMPLEMENTATION**

**Confidence Level : High**

**Key Strengths :**
- 16/16 FRs mappés à des fichiers spécifiques — aucune ambiguïté pour les agents
- Séparation RSC / Client Components empêche les conflits de rendu
- Patterns anti-conflit exhaustifs (naming, API, auth, validation)
- Décisions différées documentées sans bloquer le développement
- Stack cohérente, maintenue, production-ready

**Areas for Future Enhancement (Post-MVP) :**
- Provider email + templates transactionnels
- Migration images vers cloud (Cloudinary ou Uploadthing)
- Analytics Plausible ou Umami
- Tests Vitest + Playwright
- CI/CD pipeline
- Choix hébergement (Railway, Fly.io, ou VPS OVH)

### Implementation Handoff

**First Implementation Story — Setup projet :**

```bash
# 1. Next.js
npx create-next-app@latest corse-pro-services \
  --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# 2. shadcn/ui
cd corse-pro-services && npx shadcn@latest init

# 3. Drizzle + SQLite
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3

# 4. NextAuth + TanStack Query + Zod + React Hook Form
npm install next-auth@beta @tanstack/react-query zod react-hook-form @hookform/resolvers
```

**AI Agent Guidelines :**
- Suivre toutes les décisions architecturales exactement comme documentées
- Utiliser les patterns d'implémentation uniformément sur tous les composants
- Respecter la structure projet et les frontières définies
- Référencer ce document pour toute question architecturale

