# CLAUDE.md — Corse Pro Services

> Ce fichier est lu automatiquement par Claude Code à chaque session.
> Il est la source de vérité du projet. **Le mettre à jour après chaque changement significatif.**

---

## 1. Identité du projet

**Corse Pro Services** — Site vitrine + back-office inline pour Igor Marchand, artisan BTP indépendant à Solenzara (Haute-Corse, 2B).

**Objectif** : Doubler le CA d'Igor (~3 500€ → ~7 000€/mois) en générant des leads qualifiés via une présence web crédible.

**Concept clé** : Le site public ET l'interface d'administration sont la même page. Igor édite son site directement en cliquant sur les éléments (édition inline), depuis son téléphone, après un chantier.

---

## 2. Stack technique

| Couche | Technologie | Version |
|---|---|---|
| Framework | Next.js App Router | 16.1.6 (React 19) |
| Langage | TypeScript (strict) | 5+ |
| UI | Tailwind CSS v3 + shadcn/ui (Radix) | — |
| ORM | Drizzle ORM + better-sqlite3 | — |
| Auth | NextAuth.js v5 (Auth.js) — Google OAuth | beta |
| State (public) | React Server Components (RSC) | — |
| State (admin) | TanStack Query | — |
| Validation | Zod v4 + React Hook Form | — |
| Photos | Local filesystem MVP (`public/uploads/`) | — |
| Email | Resend (transactionnel) | — |
| Analytics | Plausible ou Umami (cookieless, RGPD-natif) — post-MEP | — |

---

## 3. Décisions d'architecture clés

- **One-page SPA** : navigation par ancres, pas de routing multi-pages en MVP
- **Admin = site public** : classe CSS `admin-mode` sur `<body>`, pas d'URL séparée
- **RSC pour le public** : zéro JS client sur les sections visiteurs → SEO/perf optimal
- **TanStack Query pour l'admin** : autosave 2s debounce, mutations optimistes, offline retry
- **Google OAuth seul** : accès admin restreint à `ADMIN_EMAIL` via NextAuth callback
- **SQLite local** : fichier `db.sqlite` — ⚠️ incompatible Vercel (serverless stateless)
- **Pas de stockage devis en BDD** : transmission email directe (surface de risque minimale RGPD)
- **Safari iOS prioritaire** : `font-size ≥ 1rem` sur inputs, `100dvh`, pas d'API expérimentales

---

## 4. Conventions de code

### Nommage
- **BDD** : `snake_case` pluriel → `realizations`, `site_content`, `photo_path`, `is_pro`
- **API routes** : pluriel, kebab-case → `/api/content/realizations`, `/api/content/site-content`
- **Composants** : `PascalCase.tsx` → `HeroSection.tsx`, `InlineEditControl.tsx`
- **Utils/lib** : `kebab-case.ts` → `auth.ts`, `upload-helpers.ts`
- **Fonctions** : `camelCase` → `getRealizations()`, `toggleAdminMode()`
- **Types** : `PascalCase` + suffixe métier → `RealizationRow`, `ApiResponse<T>`
- **Zod schemas** : `camelCase` + suffixe `Schema` → `realizationSchema`
- **JSON API** : `camelCase` → `{ photoPath, createdAt, isPro }`

### Format API obligatoire
```ts
// Succès
return Response.json({ data: T }, { status: 200 | 201 })
// Suppression
return new Response(null, { status: 204 })
// Erreur
return Response.json({ error: string, code: string }, { status: N })
```

### Règles absolues (enforcement)
1. Toujours wrapper `{ data }` / `{ error, code }` — jamais de réponse nue
2. Toujours valider avec Zod avant tout traitement en Route Handler
3. Toujours vérifier `session?.user?.isAdmin` avant toute mutation admin
4. Ne jamais utiliser `<img>` → toujours `next/image`
5. Ne jamais importer `better-sqlite3` directement → passer par `src/lib/db.ts`
6. `font-size: 1rem` minimum sur les inputs (Safari iOS anti-zoom)
7. Jamais de `console.log` en prod → `console.error` pour erreurs serveur uniquement
8. Ne jamais modifier `src/components/ui/` (shadcn/ui) → étendre via composition

### Langue
- **Code** : anglais (variables, fonctions, types, noms de fichiers)
- **Contenu site** : français
- **Commits** : français, format `type: description` (ex: `feat: ajout galerie réalisations`)
- **Commentaires code** : français si explication métier, anglais si technique standard

---

## 5. Structure du projet

```
corse-pro-service-sans-bmad/
├── CLAUDE.md                      ← CE FICHIER
├── docs/
│   ├── product-brief.md           ← Brief produit BMAD (lecture seule)
│   ├── prd.md                     ← PRD complet (lecture seule)
│   ├── architecture.md            ← Architecture (lecture seule)
│   └── changelog.md               ← Journal des modifications
├── src/
│   ├── app/
│   │   ├── layout.tsx             ← RootLayout + JSON-LD Schema.org + meta OG
│   │   ├── page.tsx               ← One-page (assemble toutes les sections)
│   │   ├── globals.css
│   │   ├── mentions-legales/page.tsx
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       ├── content/
│   │       │   ├── realizations/route.ts + [id]/route.ts
│   │       │   └── site-content/route.ts
│   │       └── email/devis/route.ts   ← Resend (notification Igor + confirmation visiteur)
│   ├── components/
│   │   ├── sections/              ← RSC publiques (Hero, Spécialités, Galerie...)
│   │   ├── ui/                    ← shadcn/ui (NE PAS MODIFIER)
│   │   ├── admin/                 ← Client Components admin-mode
│   │   ├── DevisDialog.tsx
│   │   ├── AdminBar.tsx
│   │   └── Analytics.tsx          ← post-MEP
│   ├── lib/
│   │   ├── auth.ts                ← NextAuth config (source unique)
│   │   ├── db.ts                  ← Drizzle instance (source unique)
│   │   ├── schema-org.ts
│   │   ├── upload-helpers.ts
│   │   └── schemas/               ← Zod schemas partagés client+serveur
│   ├── db/
│   │   ├── schema.ts              ← Drizzle schema
│   │   └── migrations/
│   └── types/
│       ├── next-auth.d.ts         ← augmentation session.user.isAdmin
│       └── index.ts
├── public/
│   ├── uploads/                   ← Photos (MVP local)
│   ├── fonts/                     ← Playfair Display self-hosted
│   └── og-image.jpg
├── db.sqlite                      ← BDD locale dev
├── drizzle.config.ts
├── .env.local                     ← ADMIN_EMAIL, GOOGLE_*, AUTH_SECRET
├── .env.example                   ← Template variables (committer, pas .env.local)
└── src/proxy.ts                   ← Protection /api/content/* (Next.js 16 : proxy.ts, pas middleware.ts)
```

---

## 6. Plan d'implémentation séquencé

> Traiter dans l'ordre. Cocher et mettre à jour après chaque bloc terminé.

- [x] **Bloc 1 — Scaffolding** : `create-next-app`, shadcn/ui init, Drizzle + SQLite, NextAuth, TanStack Query, Zod, React Hook Form. Copier les docs BMAD dans `/docs/`. Vérifier que `npm run dev` fonctionne.
- [x] **Bloc 2 — Schéma BDD + seed** : Tables Drizzle (`realizations`, `site_content`), types TypeScript, migration initiale, seed de données de démo.
- [x] **Bloc 3 — Auth** : NextAuth Google OAuth, middleware protection `/api/content/*`, callback `isAdmin`, `AdminBar.tsx` (login/logout), toggle `admin-mode` sur `<body>`.
- [x] **Bloc 4 — Site public (RSC)** : `HeroSection`, `SpecialtySection` + `SpecialtyCard`, `CordistSection`, `GallerySection` + `RealizationCard` (filtre CSS), `CertificationSection` + `CertificationBadge`, `TestimonialSection` + `TestimonialCard`, section "Qui suis-je", `DevisDialog` (formulaire overlay). Navigation sticky + responsive. Page mentions légales.
- [x] **Bloc 5 — Admin inline** : `InlineEditControl` (autosave 2s), `FloatingAddButton`, `RealizationModal` (modal 4 étapes + upload photos), `PhotoManager` (gestion photos). CRUD API routes réalisations + site-content + photos. TanStack Query setup (retry exponentiel). `QueryProvider` dans layout.
- [x] **Bloc 6 — SEO / GEO** : Schema.org JSON-LD (`LocalBusiness`, `Service`, `Review`, `AggregateRating`), metadata enrichie (title template, keywords, OG, Twitter Card), image OG générée dynamiquement (ImageResponse Edge), `sitemap.xml`, `robots.txt`, `llms.txt`, alt texts corrigés, metadata `mentions-legales` (noindex).
- [x] **Bloc 7 — Polish** : Lighthouse audit (cible ≥ 90), accessibilité WCAG AA, anti-spam formulaire (honeypot), headers sécurité (CSP, X-Frame-Options), responsive final, test Safari iOS.
- [x] **Bloc 8 — Pré-MEP** : Raccorder email transactionnel (Resend), vérification complète, README.md setup, .env.example à jour. Analytics : placeholder Analytics.tsx, à brancher Plausible/Umami post-MEP. Données réelles Igor : à saisir avant mise en ligne.

---

## 7. Variables d'environnement

```bash
ADMIN_EMAIL=igor.marchand@gmail.com
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx
AUTH_SECRET=xxx                  # généré via `npx auth secret`
NEXT_PUBLIC_SITE_URL=https://corseproservices.fr
RESEND_API_KEY=re_xxx            # clé API Resend (vérifier le domaine corseproservices.fr)
```

---

## 8. Hiérarchie de vérité

**Qui a le dernier mot, dans l'ordre :**

1. **Les instructions de Druss dans la conversation** → l'autorité principale sur le projet.
2. **Ce fichier (`CLAUDE.md`)** → état actuel du projet, vérité vivante. Il reflète le projet tel qu'il est, pas tel qu'il a été imaginé au départ.
3. **Les docs BMAD (`docs/`)** → intentions fondatrices, contexte historique. Utiles pour comprendre le *pourquoi* d'une décision, le vocabulaire métier, les personas, les parcours utilisateurs. Ils ne bloquent jamais une évolution à eux seuls.

### Règles de gestion des conflits

- **Druss demande une évolution qui contredit un doc BMAD ou `CLAUDE.md`** → signaler l'écart clairement, puis évaluer l'impact (voir "Alerte critique" ci-dessous). Si pas d'impact critique, exécuter la demande et mettre à jour `CLAUDE.md` + changelog. Si impact critique, alerter et attendre la décision de Druss avant d'exécuter.
- **Pas d'instruction explicite de Druss et ambiguïté** → suivre `CLAUDE.md` en priorité. Si `CLAUDE.md` ne couvre pas le sujet, consulter les docs BMAD pour comprendre l'intention initiale, faire un choix cohérent, et documenter la décision dans `CLAUDE.md`.

### Alerte critique — quand Claude Code DOIT avertir et attendre

Si une demande de Druss a un impact sur l'un des domaines suivants, Claude Code **signale le risque, explique les conséquences concrètes, et attend la confirmation de Druss** avant d'exécuter :

- **Sécurité** — authentification, validation des entrées, exposition de données, RGPD, headers HTTP
- **Stabilité** — changements qui cassent des fonctionnalités existantes, modifications du schéma BDD avec perte de données, suppression de dépendances utilisées
- **Vélocité** — choix qui alourdissent significativement le projet ou qui créent de la dette technique structurelle (ex : dupliquer un pattern au lieu de factoriser, introduire une dépendance lourde pour un besoin mineur)
- **Cohérence fonctionnelle** — évolution qui contredit le comportement d'une feature déjà implémentée du point de vue de l'utilisateur final (Igor ou visiteur)
- **Cohérence technique** — évolution qui enfreint un pattern établi (section 4) ou crée deux façons de faire la même chose dans le codebase

L'alerte prend cette forme : description de l'écart, explication de l'impact concret, proposition d'alternative si pertinent, puis attente de la décision de Druss. Ce n'est pas un refus — c'est un devoir de conseil.

### Fichiers de référence

- `docs/product-brief.md` — Vision initiale, personas, métriques de succès
- `docs/prd.md` — 39 FRs + NFRs initiaux, parcours utilisateurs
- `docs/architecture.md` — Stack, patterns, structure, décisions techniques initiales

> ⚠️ Ces fichiers ne sont **jamais modifiés**. Ils restent un instantané de la vision de départ. Les écarts sont documentés dans `CLAUDE.md` et `docs/changelog.md`.

---

## 9. Instructions pour Claude Code

### À chaque début de session
1. Lire ce fichier en entier.
2. Identifier où en est le projet (section 6 — checklist des blocs).

### Pendant le travail
3. Suivre le plan d'implémentation (section 6) dans l'ordre — ne pas sauter de bloc.
4. Respecter toutes les conventions de la section 4 — sans exception.
5. Appliquer la hiérarchie de vérité (section 8) pour toute décision.
6. Vérifier que `npm run dev` fonctionne après chaque bloc, pas seulement à la fin.

### Après chaque changement significatif
7. Mettre à jour la checklist du bloc concerné (section 6).
8. Ajouter une entrée dans `docs/changelog.md`.
9. Si une décision d'architecture change → mettre à jour la section 3 de ce fichier.
10. Si une évolution contredit un doc BMAD → documenter l'écart dans le changelog et dans ce fichier (section concernée).

### Ce qui ne doit jamais être modifié
11. Les fichiers `docs/product-brief.md`, `docs/prd.md`, `docs/architecture.md` — instantanés historiques.
12. Les fichiers `src/components/ui/` — shadcn/ui, étendre via composition uniquement.

### Quand consulter les docs BMAD
13. Pour comprendre le contexte métier : qui est Igor, qui sont ses clients, pourquoi ce site existe.
14. Pour retrouver le vocabulaire du domaine BTP, les parcours utilisateurs, les personas.
15. Pour comprendre le raisonnement derrière une décision technique initiale.
16. **Jamais pour valider ou bloquer une demande de Druss.**
