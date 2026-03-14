# Corse Pro Services

Site vitrine + back-office inline pour Igor Marchand, artisan BTP à Solenzara (Haute-Corse 2B).

**Stack** : Next.js 16 App Router · TypeScript · Tailwind CSS v3 · shadcn/ui · Drizzle ORM + SQLite · NextAuth v5 · TanStack Query · Resend

---

## Prérequis

- Node.js 20+
- npm 10+

---

## Installation

```bash
# 1. Cloner le dépôt
git clone <repo-url>
cd corse-pro-service-sans-bmad

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env.local
# → Éditer .env.local avec les vraies valeurs (voir section Variables ci-dessous)

# 4. Créer la base de données et appliquer les migrations
npm run db:migrate

# 5. (Optionnel) Remplir avec des données de démonstration
npm run db:seed

# 6. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

---

## Variables d'environnement

Copier `.env.example` en `.env.local` et remplir :

| Variable | Description |
|---|---|
| `ADMIN_EMAIL` | Email Google de l'admin (Igor). Doit correspondre au compte Google OAuth. |
| `GOOGLE_CLIENT_ID` | Client ID de l'app Google OAuth (console.cloud.google.com) |
| `GOOGLE_CLIENT_SECRET` | Client Secret de l'app Google OAuth |
| `AUTH_SECRET` | Secret de chiffrement des sessions. Générer : `npx auth secret` |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site, sans slash final (`https://corseproservices.fr`) |
| `RESEND_API_KEY` | Clé API Resend pour l'envoi des emails de devis |

### Configurer Google OAuth

1. Aller sur [Google Cloud Console](https://console.cloud.google.com)
2. Créer un projet ou utiliser un existant
3. Activer l'API "Google Identity" / OAuth 2.0
4. Créer des identifiants → Application Web
5. Ajouter les URIs de redirection autorisées :
   - Dev : `http://localhost:3000/api/auth/callback/google`
   - Prod : `https://corseproservices.fr/api/auth/callback/google`
6. Copier le Client ID et le Client Secret dans `.env.local`

### Configurer Resend

1. Créer un compte sur [resend.com](https://resend.com)
2. Ajouter et vérifier le domaine `corseproservices.fr` (DNS TXT)
3. Créer une API Key dans Resend > API Keys
4. Copier la clé dans `RESEND_API_KEY`

> En dev local, Resend peut envoyer vers votre email de test sans vérifier le domaine.
> Le domaine doit être vérifié pour envoyer depuis `@corseproservices.fr` en production.

---

## Scripts npm

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de développement (port 3000) |
| `npm run build` | Build de production |
| `npm run start` | Démarrer le build de production |
| `npm run lint` | Linter ESLint |
| `npm run db:generate` | Générer les migrations Drizzle |
| `npm run db:migrate` | Appliquer les migrations |
| `npm run db:seed` | Insérer les données de démonstration |
| `npm run db:studio` | Ouvrir Drizzle Studio (interface BDD) |

---

## Architecture

### Concept principal

Le site public et l'interface d'administration sont **la même page**. Igor se connecte via Google OAuth et peut éditer son site directement en cliquant sur les textes (édition inline), sans URL séparée.

- La classe CSS `admin-mode` est ajoutée sur `<body>` quand Igor est connecté
- Les contrôles d'édition sont masqués par CSS en mode public et visibles en mode admin
- Les photos sont stockées dans `public/uploads/` (filesystem local)

### Structure des dossiers

```
src/
├── app/
│   ├── layout.tsx          # RootLayout + metadata + JSON-LD Schema.org
│   ├── page.tsx            # One-page (assemble toutes les sections)
│   └── api/
│       ├── auth/           # NextAuth v5
│       ├── content/        # CRUD réalisations + site-content
│       └── email/devis/    # Endpoint devis → Resend
├── components/
│   ├── sections/           # RSC publiques (Hero, Galerie, Contact...)
│   ├── admin/              # Client Components (édition inline, modal)
│   └── ui/                 # shadcn/ui (ne pas modifier)
├── lib/
│   ├── auth.ts             # Config NextAuth (source unique)
│   ├── db.ts               # Instance Drizzle (source unique)
│   └── schemas/            # Zod schemas partagés
├── db/
│   ├── schema.ts           # Tables Drizzle
│   └── migrations/
└── proxy.ts                # Protection /api/content/* (Next.js 16)
```

### Base de données (SQLite)

Tables principales :
- `realizations` — réalisations avec catégorie, description, ordre d'affichage
- `realization_photos` — photos par réalisation (path local + is_cover)
- `site_content` — paires clé/valeur pour tous les textes éditables du site
- `testimonials` — avis clients
- `certifications` — certifications professionnelles d'Igor

> ⚠️ SQLite avec fichier local est **incompatible avec Vercel** (serverless stateless).
> Pour déployer sur Vercel, migrer vers une base PostgreSQL (Neon, Supabase, PlanetScale).
> Pour un VPS (Railway, Render, Fly.io), SQLite fonctionne si le filesystem est persistant.

---

## Déploiement

### Recommandation : VPS ou serveur dédié

Pour conserver SQLite + le stockage de photos local, utiliser un serveur avec filesystem persistant :

- **Railway** (simple, plan Hobby ~5$/mois)
- **Render** (plan Starter gratuit avec disque persistant payant)
- **Fly.io** (volumes persistants)
- **VPS OVH / Hetzner** (contrôle total, bon marché)

### Variables d'environnement en production

Configurer les mêmes variables que `.env.example` dans votre hébergeur, avec les valeurs de production :
- `NEXT_PUBLIC_SITE_URL=https://corseproservices.fr`
- `RESEND_API_KEY=re_...` (clé API Resend production)
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` avec le callback prod enregistré

### Checklist avant mise en ligne

- [ ] Variables d'environnement prod configurées dans l'hébergeur
- [ ] Domaine `corseproservices.fr` vérifié dans Resend
- [ ] Callback Google OAuth prod enregistré (`https://corseproservices.fr/api/auth/callback/google`)
- [ ] `npm run build` passe sans erreur
- [ ] `npm run db:migrate` exécuté sur la BDD de prod
- [ ] Données réelles d'Igor insérées (ou seed modifié avec les vraies données)
- [ ] Photos réelles uploadées dans `public/uploads/`
- [ ] Test du formulaire de devis de bout en bout (email reçu ?)
- [ ] Test de connexion admin Google OAuth

---

## Accès admin

1. Aller sur le site
2. Cliquer sur "Connexion admin" (lien discret en bas de page ou dans la AdminBar)
3. Se connecter avec le compte Google correspondant à `ADMIN_EMAIL`
4. L'interface d'édition inline s'active automatiquement

---

*Pour toute question sur le code, voir `CLAUDE.md` qui est la source de vérité du projet.*
