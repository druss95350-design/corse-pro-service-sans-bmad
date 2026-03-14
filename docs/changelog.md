# Changelog — Corse Pro Services

> Journal des modifications significatives du projet.
> Format : `[YYYY-MM-DD] type: description (bloc N)`

---

## Entrées

### 2026-03-14 — Bloc 8 : Pré-MEP

- `feat` : Installation `resend` (npm) et réécriture `src/app/api/email/devis/route.ts` — suppression du 501 MVP ; deux emails envoyés via Resend à chaque soumission de devis : (1) notification complète à Igor (ADMIN_EMAIL) avec tableau des infos + bouton "Appeler", (2) confirmation au visiteur avec récap de la prestation. Retour 503 si RESEND_API_KEY ou ADMIN_EMAIL manquants, 500 si l'envoi échoue (bloc 8)
- `feat` : Mise à jour `src/components/DevisDialog.tsx` — gestion des erreurs API réelles : si le serveur retourne un code non-2xx, affiche le message d'erreur du corps JSON ; l'écran de succès n'est affiché que si l'email est effectivement parti (bloc 8)
- `chore` : Mise à jour `.env.example` — ajout `RESEND_API_KEY` (avec instructions domaine) et `NEXT_PUBLIC_SITE_URL` (avec distinction dev/prod) (bloc 8)
- `docs` : Réécriture `README.md` — instructions complètes de setup pour un développeur tiers : prérequis, installation, configuration Google OAuth, configuration Resend, scripts npm, architecture, guide déploiement, checklist avant mise en ligne (bloc 8)
- `docs` : Mise à jour `CLAUDE.md` — section 2 (Email : Resend), section 5 (commentaire route email), section 6 (Bloc 8 coché), section 7 (ajout RESEND_API_KEY + NEXT_PUBLIC_SITE_URL) (bloc 8)
- `chore` : `npm run build` → 12 routes, 0 erreur TypeScript, 0 warning (bloc 8)
- `note` : Analytics — `Analytics.tsx` laissé en placeholder ; Plausible ou Umami à brancher post-MEP (décision Druss : se concentrer sur l'email et la vérification complète) (bloc 8)

---

### 2026-03-14 — Bloc 7 : Polish

- `feat` : Création `next.config.ts` — headers de sécurité HTTP sur toutes les routes : `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/microphone/geolocation/interest-cohort interdits), CSP (default-src self, unsafe-inline pour Next.js + Tailwind, img-src blob+https, connect-src Google OAuth, frame-ancestors none), `poweredByHeader: false` (bloc 7)
- `feat` : Création `src/app/api/email/devis/route.ts` — POST avec protection CSRF (vérification Origin header vs liste allowlist), honeypot serveur (champ `website` Zod max(0) → faux succès silencieux si bot), validation Zod complète, 501 MVP (à raccorder en bloc 8) (bloc 7)
- `feat` : Mise à jour `src/app/globals.css` — règle globale `:focus-visible` (2px gold, offset 2px), `.skip-to-content` (sr-only par défaut, visible au focus clavier, fond gold), `@media (prefers-reduced-motion: reduce)` (désactive toutes animations/transitions) (bloc 7)
- `feat` : Mise à jour `src/app/layout.tsx` — `export const metadata` → `export async function generateMetadata()` (async, appelle `auth()` pour noindex quand admin connecté), `display: 'swap'` sur les deux fonts, `<a href="#main-content" className="skip-to-content">` ajouté dans body (WCAG 2.4.1) (bloc 7)
- `feat` : Mise à jour `src/components/sections/NavbarClient.tsx` — `useRef` hamburger pour retour focus à la fermeture, `useEffect` Escape → ferme menu + focus hamburger, `useEffect` body overflow lock quand menu ouvert, `aria-controls="mobile-menu"` sur le bouton hamburger, menu mobile avec `id="mobile-menu"`, `role="dialog"`, `aria-modal="true"`, focus-visible rings sur tous les éléments interactifs (bloc 7)
- `feat` : Mise à jour `src/components/DevisDialog.tsx` — appel réel `fetch('/api/email/devis', { method: 'POST' })`, honeypot côté client (formData.get('website') → setSubmitted silencieux), attributs `autocomplete` sur tous les inputs, état `error` avec `role="alert"`, div succès avec `role="alert"` + `aria-live="polite"`, `aria-required="true"` sur champs obligatoires, `noValidate` sur le form (bloc 7)
- `feat` : Ajout `id="main-content"` sur `<main>` dans `src/app/page.tsx` — cible du lien skip-to-content (WCAG 2.4.1) (bloc 7)
- `chore` : `npm run build` → 12 routes, 0 erreur TypeScript, 0 warning (bloc 7)

---

### 2026-03-14 — Bloc 6 : SEO / GEO

- `feat` : Création `src/lib/schema-org.ts` — builder `buildLocalBusiness` produisant un JSON-LD complet : LocalBusiness, PostalAddress, GeoCoordinates (Solenzara 41.8547/9.3973), areaServed (Haute-Corse + 6 villes), 3 offres Service, OpeningHoursSpecification, Review[] + AggregateRating dynamiques (bloc 6)
- `feat` : Création `src/components/JsonLdSchema.tsx` — RSC qui fetch téléphone + avis BDD via Promise.all, construit le JSON-LD et injecte `<script type="application/ld+json">` dans le body (bloc 6)
- `feat` : Mise à jour `src/app/layout.tsx` — metadata complète : `metadataBase`, title template, description enrichie, keywords GEO (13 termes), Open Graph (og:type, og:locale, og:image 1200×630, og:url, og:siteName), Twitter Card summary_large_image, robots googleBot (max-image-preview large), canonical, intégration `JsonLdSchema` (bloc 6)
- `feat` : Création `src/app/opengraph-image.tsx` — image OG 1200×630 générée dynamiquement via `ImageResponse` (Edge runtime), fond navy, badge zone géo gold, titre + spécialités + CTA (bloc 6)
- `feat` : Création `src/app/sitemap.ts` — sitemap.xml généré par Next.js, 2 URLs : `/` (weekly, priority 1) et `/mentions-legales` (yearly, priority 0.3) (bloc 6)
- `feat` : Création `src/app/robots.ts` — robots.txt généré par Next.js, allow `/`, disallow `/api/`, sitemap référencé (bloc 6)
- `feat` : Création `public/llms.txt` — déclaration d'indexation pour LLMs (format llmstxt.org) : contenu autorisé, contenu exclu, pages principales (bloc 6)
- `fix` : `src/components/admin/PhotoManager.tsx` — alt text amélioré : `"Photo de la réalisation : ${realizationTitle}"` (bloc 6)
- `fix` : `src/app/mentions-legales/page.tsx` — metadata enrichie : robots noindex/nofollow, canonical absolu (bloc 6)
- `chore` : `npm run build` → 12 routes (dont `/opengraph-image`, `/robots.txt`, `/sitemap.xml`), 0 erreur TypeScript, 0 warning (bloc 6)

---

### 2026-03-14 — Bloc 5 : Admin inline

- `feat` : Création `src/lib/schemas/realization.ts` — Zod v4 schema `realizationSchema` + `realizationUpdateSchema` (bloc 5)
- `feat` : Création `src/lib/schemas/site-content.ts` — Zod schema `siteContentUpdateSchema` (bloc 5)
- `feat` : Création `src/app/api/content/realizations/route.ts` — GET (liste + photos jointure) + POST (création, display_order auto) (bloc 5)
- `feat` : Création `src/app/api/content/realizations/[id]/route.ts` — GET, PUT, DELETE (cascade photos + fichiers filesystem) (bloc 5)
- `feat` : Création `src/app/api/content/realizations/[id]/photos/route.ts` — POST upload photo (multipart, validation MIME/taille, UUID filename, is_cover auto) + GET liste (bloc 5)
- `feat` : Création `src/app/api/content/realizations/[id]/photos/[photoId]/route.ts` — DELETE (BDD + fichier) + PUT (set cover, reset autres) (bloc 5)
- `feat` : Création `src/app/api/content/site-content/route.ts` — GET (objet clé-valeur) + PUT (upsert par clé, updated_at auto) (bloc 5)
- `feat` : Création `src/components/QueryProvider.tsx` — Client Component TanStack Query avec retry exponentiel (3 tentatives, backoff jusqu'à 30s) (bloc 5)
- `feat` : Mise à jour `src/app/layout.tsx` — intégration `QueryProvider` wrappant les children (bloc 5)
- `feat` : Création `src/components/admin/InlineEditControl.tsx` — édition inline de tout texte site_content, MutationObserver pour détecter admin-mode, debounce 2s, TanStack Query mutation avec retry, indicateur visuel saving/saved/error (bloc 5)
- `feat` : Création `src/components/admin/FloatingAddButton.tsx` — FAB fixe bas-droite, visible uniquement en admin-mode via `.admin-only` CSS, ouvre RealizationModal (bloc 5)
- `feat` : Création `src/components/admin/RealizationModal.tsx` — modal 4 étapes (informations, catégorie/type, upload photos, confirmation), prévisualisation photos stagées, upload batch en création (bloc 5)
- `feat` : Création `src/components/admin/PhotoManager.tsx` — Dialog de gestion photos d'une réalisation, TanStack Query (fetch/upload/delete/setCover), indicateurs de chargement (bloc 5)
- `feat` : Mise à jour `src/app/page.tsx` — async RSC, appel auth() (request-scoped, mis en cache NextAuth), passe isAdmin à GallerySection, intègre FloatingAddButton (bloc 5)
- `feat` : Mise à jour `src/components/sections/GallerySection.tsx` — accepte prop isAdmin, la passe à GalleryFilter (bloc 5)
- `feat` : Mise à jour `src/components/sections/GalleryFilter.tsx` — TanStack Query fetch en admin-mode (données fraîches après mutations), contrôles CRUD par carte (éditer, supprimer avec confirm, gérer photos), intègre RealizationModal + PhotoManager (bloc 5)
- `feat` : Mise à jour `src/components/sections/HeroSection.tsx` — hero_title, hero_subtitle, hero_description wrappés dans `InlineEditControl` (bloc 5)
- `feat` : Mise à jour `src/components/sections/AboutSection.tsx` — about_title et about_content wrappés dans `InlineEditControl`, suppression du split paragraphes (bloc 5)
- `chore` : Ajout classe CSS `.admin-only` dans `globals.css` — masquée par défaut, affichée uniquement avec `body.admin-mode` (bloc 5)
- `fix` : Zod v4 — `errorMap` renommé en `error`, `.default()` retiré du schema pour compatibilité `zodResolver` + TypeScript strict (bloc 5)
- `chore` : `npm run build` → 9 routes, 0 erreur TypeScript, 0 warning (bloc 5)

---

### 2026-03-14 — Bloc 4 : Site public (RSC)

- `feat` : Design tokens brand ajoutés dans `tailwind.config.ts` — `brand.gold (#F5C000)`, `brand.navy (#1B2D4F)`, `brand.navy-light (#243D66)`, `font-serif` → `--font-playfair` (bloc 4)
- `feat` : `src/app/globals.css` enrichi — smooth scroll, styles `admin-mode`, variable `--font-playfair` (bloc 4)
- `feat` : `src/app/layout.tsx` — Playfair Display + Inter via `next/font/google`, remplacement Geist (bloc 4)
- `feat` : `src/app/page.tsx` — one-page RSC assemblant toutes les sections avec ancres id (bloc 4)
- `feat` : `src/components/sections/Navbar.tsx` + `NavbarClient.tsx` (Client) — sticky, scroll shadow, hamburger mobile, CTA devis (bloc 4)
- `feat` : `src/components/sections/HeroSection.tsx` — RSC, background navy, titre Playfair, zone géo badge, `tel:` prominent, CTA devis (bloc 4)
- `feat` : `src/components/sections/SpecialtySection.tsx` + `SpecialtyCard.tsx` — RSC, 3 cartes depuis `site_content`, icônes Lucide (bloc 4)
- `feat` : `src/components/sections/CordistSection.tsx` — RSC, background navy, habilitations et équipements, CTA (bloc 4)
- `feat` : `src/components/sections/GallerySection.tsx` (RSC) + `GalleryFilter.tsx` (Client) + `RealizationCard.tsx` — galerie BDD avec filtre catégorie CSS, badge "Pro" (bloc 4)
- `feat` : `src/components/sections/CertificationSection.tsx` + `CertificationBadge.tsx` — RSC, BDD avec fallback statique (bloc 4)
- `feat` : `src/components/sections/TestimonialSection.tsx` + `TestimonialCard.tsx` — RSC, BDD, étoiles rating (bloc 4)
- `feat` : `src/components/sections/AboutSection.tsx` — RSC, bio, stats, avatar placeholder "IM" (bloc 4)
- `feat` : `src/components/sections/ContactSection.tsx` — RSC, `tel:` + `mailto:`, zone d'intervention (bloc 4)
- `feat` : `src/components/sections/Footer.tsx` — RSC, SIRET depuis BDD, liens ancres + mentions légales (bloc 4)
- `feat` : `src/components/DevisDialog.tsx` (Client) — 5 champs, honeypot anti-spam, `font-size: 1rem` Safari iOS, 501 MVP, store global (bloc 4)
- `feat` : `src/components/DevisDialogTrigger.tsx` (Client) — bouton réutilisable ouvrant le dialog depuis n'importe quelle section (bloc 4)
- `feat` : `src/lib/devis-dialog-store.ts` — store singleton minimaliste via `useSyncExternalStore`, SSR-safe, sans Zustand (bloc 4)
- `feat` : `src/app/mentions-legales/page.tsx` — page statique RGPD, identité, hébergement, droit applicable (bloc 4)
- `chore` : shadcn/ui components installés — `dialog`, `select`, `textarea`, `input`, `label` (bloc 4)
- `chore` : `npm run build` → 4 routes, 0 erreur TypeScript, 0 warning (bloc 4)

---

### 2026-03-14 — Bloc 3 : Auth

- `feat` : Création `src/lib/auth.ts` — config NextAuth v5 (Google OAuth, callback session avec isAdmin, trustHost dev) (bloc 3)
- `feat` : Création `src/app/api/auth/[...nextauth]/route.ts` — route handler GET/POST NextAuth v5 (bloc 3)
- `feat` : Création `src/proxy.ts` — protection `/api/content/*` mutations (POST/PUT/PATCH/DELETE) — retourne 401 si `session.user.isAdmin` false (bloc 3)
- `feat` : Création `src/components/AdminBar.tsx` — Server Component avec Server Actions inline : bouton "Connexion admin" (non connecté), barre admin + déconnexion (connecté admin), invisible (connecté non-admin) (bloc 3)
- `feat` : Mise à jour `src/app/layout.tsx` — `async` RSC, lecture session via `auth()`, classe `admin-mode` sur `<body>` posée côté serveur (pas de flash), intégration `AdminBar` (bloc 3)
- `feat` : Mise à jour `src/types/next-auth.d.ts` — augmentation `session.user.isAdmin: boolean` (bloc 3)
- `chore` : Création `.env.example` — template variables d'environnement (bloc 3)
- `fix` : Renommage `src/middleware.ts` → `src/proxy.ts` — Next.js 16 a déprécié `middleware.ts` en faveur de `proxy.ts` (écart vs convention standard documenté dans CLAUDE.md) (bloc 3)
- `chore` : Vérification `npm run build` — 0 erreur, 0 warning (bloc 3)

---

### 2026-03-14 — Bloc 2 : Schéma BDD + seed

- `feat` : Création `src/db/schema.ts` — 5 tables Drizzle SQLite : `realizations`, `realization_photos`, `site_content`, `testimonials`, `certifications` (bloc 2)
- `feat` : Création `src/lib/db.ts` — instance Drizzle unique avec WAL activé (bloc 2)
- `feat` : Création `src/types/index.ts` — types TypeScript inférés depuis le schema Drizzle : `RealizationRow`, `SiteContentRow`, `TestimonialRow`, `CertificationRow`, `RealizationWithPhotos`, `ApiResponse<T>`, `ApiError`, `RealizationCategory` (bloc 2)
- `feat` : Migration initiale générée et appliquée — `src/db/migrations/0000_military_starhawk.sql` (bloc 2)
- `feat` : Création `src/db/seed.ts` — données de démo réalistes : 4 réalisations (2 nettoyage vapeur, 1 cordiste, 1 climatisation), 3 témoignages clients corses, 3 certifications professionnelles, 21 entrées site_content (hero, spécialités, qui suis-je, coordonnées) (bloc 2)
- `chore` : Ajout scripts npm — `db:generate`, `db:migrate`, `db:seed`, `db:studio` (bloc 2)
- `chore` : Installation `tsx` en devDependency pour l'exécution des scripts TypeScript (bloc 2)
- `chore` : Vérification `npm run build` — 0 erreur TypeScript, build propre (bloc 2)

---

### 2026-03-14 — Correctif Bloc 1 : migration Tailwind v3 + shadcn/ui default (Radix)

- `fix` : Remplacement de Tailwind v4 par Tailwind v3 + autoprefixer — écart avec la stack prévue dans CLAUDE.md identifié après scaffolding automatique (bloc 1)
- `fix` : Remplacement shadcn/ui style `base-nova` (@base-ui/react) par style `default` (Radix) — base-nova est expérimental et incompatible avec les docs shadcn existants (bloc 1)
- `chore` : Création tailwind.config.ts (Tailwind v3 — config file explicite, thème via HSL vars) (bloc 1)
- `chore` : Réécriture postcss.config.mjs (tailwindcss + autoprefixer, sans @tailwindcss/postcss) (bloc 1)
- `chore` : Réécriture globals.css (directives @tailwind base/components/utilities, variables HSL shadcn default) (bloc 1)
- `chore` : Réécriture src/components/ui/button.tsx (Radix Slot, API shadcn standard) (bloc 1)
- `chore` : Mise à jour components.json (style: default, config: tailwind.config.ts, baseColor: slate) (bloc 1)
- `chore` : Vérification npm run build — 0 erreur TypeScript, build Turbopack propre (bloc 1)
- `docs` : Mise à jour CLAUDE.md section 2 — Next.js 16.1.6 / React 19 / Zod v4 documentés comme versions installées

---

### 2026-03-14 — Bloc 1 : Scaffolding

- `chore` : Initialisation Next.js 16.1.6 avec TypeScript, Tailwind CSS v4, ESLint, App Router, src-dir (bloc 1)
- `chore` : Initialisation shadcn/ui avec bibliothèque Radix, création components.json et src/components/ui/button.tsx (bloc 1)
- `chore` : Installation des dépendances — drizzle-orm, better-sqlite3, next-auth@beta, @tanstack/react-query, zod, react-hook-form, @hookform/resolvers (bloc 1)
- `chore` : Installation des devDependencies — drizzle-kit, @types/better-sqlite3 (bloc 1)
- `chore` : Création drizzle.config.ts avec dialect sqlite et chemins de schema/migrations (bloc 1)
- `chore` : Création de la structure de dossiers — sections/, admin/, lib/schemas/, db/migrations/, types/, public/uploads/, public/fonts/ (bloc 1)
- `chore` : Création src/types/index.ts (ApiResponse<T>, ApiError), src/types/next-auth.d.ts (augmentation session.user.isAdmin) (bloc 1)
- `chore` : Création des stubs src/db/schema.ts, src/lib/db.ts, src/lib/auth.ts (à compléter au bloc 2 et 3) (bloc 1)
- `chore` : Création .env.local avec template des variables d'environnement (bloc 1)
- `chore` : Vérification npm run build — compilation TypeScript sans erreur (bloc 1)

### 2026-03-14 — Initialisation

- `init` : Création du CLAUDE.md et du système de contexte projet
- `init` : Copie des documents BMAD dans /docs/ (product-brief, prd, architecture)
- `init` : Définition du plan d'implémentation en 8 blocs séquencés
- `docs` : Refonte section 8 — remplacement "Références documentaires" par "Hiérarchie de vérité" avec 3 niveaux d'autorité (instructions Druss > CLAUDE.md > docs BMAD)
- `docs` : Ajout mécanisme "Alerte critique" — Claude Code doit avertir et attendre confirmation avant d'exécuter si impact sur : sécurité, stabilité, vélocité, cohérence fonctionnelle ou technique
- `docs` : Refonte section 9 — instructions restructurées en 4 phases (début session, pendant le travail, après changement, consultation docs BMAD), suppression du terme "doute"

---

<!-- Ajouter les nouvelles entrées ICI, au-dessus de cette ligne -->
<!-- Format :
### YYYY-MM-DD — Titre du changement

- `type` : description (bloc N)

Types : feat, fix, refactor, style, perf, docs, chore
-->
