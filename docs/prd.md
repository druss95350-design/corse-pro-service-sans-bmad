---
stepsCompleted: [step-01-init, step-02-discovery, step-02b-vision, step-02c-executive-summary, step-03-success, step-04-journeys, step-05-domain, step-06-innovation, step-07-project-type, step-08-scoping, step-09-functional, step-10-nonfunctional, step-11-polish]
inputDocuments: [product-brief-bmad-2026-03-13.md]
workflowType: 'prd'
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
---

# Product Requirements Document — Corse Pro Services

**Auteur :** Druss
**Date :** 2026-03-13

## Executive Summary

**Corse Pro Services** est le site vitrine d'Igor Marchand, artisan BTP indépendant basé à Solenzara (Haute-Corse, 2B), spécialisé dans trois domaines complémentaires et rares sur l'île : travaux cordiste / accès difficiles, nettoyage de surfaces à la vapeur (toitures, façades), et entretien de climatisation.

**Problème adressé :** Un artisan qualifié avec un profil rare est invisible en ligne. Sa clientèle cible — particuliers résidents, propriétaires de résidences secondaires, et donneurs d'ordre BTP — cherche des artisans locaux sur Google et les assistants IA, et ne trouve pas Igor. La dépendance au bouche-à-oreille plafonne son CA à ~3 500€/mois.

**Objectif produit :** Doubler le CA d'Igor (~7 000€/mois) à 12 mois en générant un flux continu de leads qualifiés via une présence digitale crédible, autonome à maintenir, et optimisée pour la conversion.

**Différenciateurs structurants :**

1. **Édition inline custom** — Igor met à jour ses réalisations depuis son téléphone juste après un chantier, sans jamais dépendre d'un développeur. L'interface d'admin est le site lui-même.
2. **Positionnement de rareté** — Cordiste + nettoyage vapeur + clim dans la zone Solenzara/2B est une combinaison quasi-unique. Le site capitalise sur cette rareté avec des certifications affichées, des encarts chantiers détaillés et des tags pro/particulier.
3. **Confiance à distance** — Conçu pour Thomas (propriétaire parisien stressé) autant que pour Marie (voisine locale) : le site convainc en 30 secondes sans rencontre préalable.

**Insight core :** Igor n'a pas besoin de battre des dizaines de concurrents — il doit simplement exister en ligne de façon crédible pour capter une demande qui n'a personne d'autre à appeler dans sa zone.

## Project Classification

- **Project Type :** Web App (SPA one-page, SEO-critique, mobile-first, formulaire interactif + back-office inline)
- **Domain :** General (site vitrine artisan BTP, aucune contrainte réglementaire sectorielle)
- **Complexity :** Low (périmètre clair, stack standard, pas de technologie de rupture)
- **Project Context :** Greenfield (développement from scratch)

## Success Criteria

### User Success

- **Marie / Thomas (particuliers) :** Trouvent le site via Google, comprennent les spécialités d'Igor en moins de 30 secondes, et soumettent un formulaire de devis ou appellent sans friction
- **Thomas (résidence secondaire à distance) :** Est suffisamment rassuré par les certifications, photos et avis pour contacter Igor sans l'avoir rencontré
- **Franck (sous-traitance BTP) :** Trouve les habilitations cordiste et références de chantiers pro en moins d'une minute, et peut transmettre le profil à son directeur comme validation
- **Igor (admin) :** Met à jour ses réalisations, photos, et informations sans aide technique, depuis mobile ou desktop, en moins de 5 minutes par action

### Business Success

| Horizon | Indicateur | Cible |
|---|---|---|
| Lancement | Site indexé Google + GBP créée | Semaine 2 après mise en ligne |
| 3 mois | Premiers leads entrants via site | ≥ 1 contact/mois |
| 6 mois | CA en progression mesurable | Tendance +20% vs bouche-à-oreille seul |
| 12 mois | CA mensuel doublé | ~7 000€/mois |

**Priorité de conversion par spécialité :** cordiste > vapeur > climatisation > autres

### Technical Success

- Lighthouse score ≥ 90 (performance, SEO, accessibilité, best practices)
- LCP < 2,5s sur mobile 3G — temps de chargement complet < 2s
- 100% des soumissions formulaire reçues par Igor (email transactionnel fiable)
- Toutes les sections du site éditables par Igor sans intervention développeur
- Uptime ≥ 99,5%

### Measurable Outcomes

- **SEO :** Apparition en page 1 Google sur "cordiste Corse" et "nettoyage toiture Solenzara" dans les 6 mois
- **GEO :** Site cité dans les réponses de ChatGPT/Perplexity sur requêtes artisan BTP Corse dans les 6 mois
- **Conversion :** Taux formulaire → devis accepté suivi par Igor (baseline à établir à J+30)

## User Journeys

### Parcours 1 — Marie : La voisine qui cherche un artisan de confiance *(Primary user - happy path)*

Marie, 55 ans, Solenzara. Un matin d'avril, elle remarque depuis son jardin que sa toiture est couverte de mousse noire. Elle sort son téléphone et tape "nettoyage toiture Corse" sur Google.

Le site de Corse Pro Services apparaît dans les premiers résultats. Le hero affiche immédiatement "Solenzara et alentours" et un numéro de téléphone. Elle scrolle : les 3 spécialités sont claires. Elle voit des photos d'une toiture avant/après à quelques kilomètres de chez elle. Elle lit deux avis clients, voit les certifications. Elle clique sur "Demander un devis" : un formulaire simple s'ouvre — son nom, téléphone, type de prestation, message. Elle envoie. Igor reçoit un email de notification et la rappelle le lendemain. Chantier planifié.

**Capacités révélées :** hero géolocalisé, photos avant/après par spécialité, avis clients, formulaire overlay simple, notification email Igor.

---

### Parcours 2 — Thomas : Le propriétaire parisien stressé *(Primary user - edge case : confiance à distance)*

Thomas, 45 ans, Paris. Son voisin corse lui envoie une photo : sa façade est noire de moisissures. Thomas doit trouver un artisan fiable à 1 000 km de distance pour un chantier sur une maison qu'il n'occupera qu'en juillet.

Il cherche "artisan nettoyage façade Corse" sur Perplexity. Le site de Corse Pro Services remonte dans la réponse. Il atterrit sur le site — son premier réflexe est de chercher des preuves : certifications avec descriptions, photos de chantiers similaires, avis Google. Il remplit le formulaire avec un message détaillant sa situation à distance. Il reçoit une confirmation email immédiate. Igor lui répond avec des photos et un devis. Thomas signe sans se déplacer.

**Capacités révélées :** GEO-ready (référencement LLM), badges certifications avec description, champ message dans formulaire, email de confirmation automatique côté client.

---

### Parcours 3 — Franck : Le chef de chantier qui a besoin d'un cordiste *(Secondary user - validation professionnelle)*

Franck, chef de chantier BTP, doit sécuriser un accès difficile en 2B. Il tape "cordiste BTP Corse" sur Google — il veut un document à montrer à son directeur.

Il arrive sur le site, va directement à la carte "Cordiste" : habilitations, équipements, types de chantiers. Il scrolle vers les réalisations — les chantiers pro sont tagués. Il copie l'URL et l'envoie à son directeur. Le directeur valide. Franck remplit le formulaire en précisant "chantier professionnel, accès en hauteur, devis sous 48h". Igor répond avec un devis adapté.

**Capacités révélées :** carte cordiste détaillée (habilitations/équipements), tag "chantier pro" sur réalisations, champ message libre dans formulaire.

---

### Parcours 4 — Igor : L'artisan qui gère son site après un chantier *(Admin user - gestion autonome)*

Igor vient de terminer un chantier de nettoyage vapeur sur une villa à Porto-Vecchio — résultat spectaculaire. Sur le chemin du retour, il sort son téléphone. Il se connecte à son site, clique sur "Ajouter une réalisation" directement sur la section Réalisations. Il saisit un titre, une description, sélectionne la spécialité, uploade 4 photos depuis sa galerie. La réalisation apparaît immédiatement sur le site public. Le soir, il remarque une erreur dans son numéro de téléphone : il clique sur le champ, édite, sauvegarde. Tout ça sans toucher à du code.

**Capacités révélées :** auth mobile-friendly, CRUD réalisations inline, upload photos mobile, édition inline de tous les contenus, publication immédiate.

---

### Journey Requirements Summary

| Capacité révélée | Parcours source | Priorité |
|---|---|---|
| Hero avec zone + téléphone prominent | Marie, Thomas | Haute |
| Photos avant/après par spécialité | Marie | Haute |
| Badges certifications + descriptions | Thomas, Franck | Haute |
| GEO-ready (contenu structuré LLM) | Thomas | Haute |
| Formulaire overlay ≤5 champs + message libre | Marie, Thomas, Franck | Haute |
| Email confirmation client + notification Igor | Thomas | Haute |
| Tag "chantier pro" sur réalisations | Franck | Moyenne |
| Carte Cordiste avec habilitations détaillées | Franck | Haute |
| Admin inline mobile-friendly | Igor | Haute |
| Upload photos depuis mobile | Igor | Haute |
| Auth sécurisée | Igor | Haute |

## Domain-Specific Requirements

### Conformité légale française

- **Mentions légales** obligatoires : nom et prénom, adresse, numéro SIRET, statut auto-entrepreneur, hébergeur du site
- **Politique de confidentialité RGPD** : données collectées via formulaire (nom, téléphone, email, message), finalité (répondre aux demandes de devis), durée de conservation, droits de l'utilisateur
- Données du formulaire transmises par email à Igor — pas de stockage en base requis en MVP (transmission directe = surface de risque minimale)

### Cookies & Analytics

- Analytics MVP via outil cookieless (Plausible ou Umami) — RGPD-natif, pas de bandeau de consentement requis
- Google Analytics non retenu en MVP : nécessiterait un bandeau opt-in CNIL et alourdirait la conformité

## Innovation & GEO

### Generative Engine Optimization pour un artisan local

En 2026, les moteurs génératifs (ChatGPT, Perplexity, Gemini) deviennent un canal de découverte pour les services locaux. Un utilisateur qui tape "quel cordiste BTP en Corse ?" dans Perplexity obtient une réponse directe — si Corse Pro Services est correctement structuré, il y apparaît sans clic supplémentaire.

**Fenêtre d'opportunité temporelle :** la majorité des concurrents n'ont pas de site, et encore moins un site optimisé pour les LLMs. Corse Pro Services peut s'y positionner en premier.

### Approche technique GEO

- **Schema.org `LocalBusiness`** enrichi : nom, adresse, zone, spécialités, certifications, avis — lisible par les crawlers LLM
- **Contenu sémantiquement dense** : vocabulaire métier exact ("travaux cordiste", "nettoyage vapeur haute pression toiture", "entretien climatisation split")
- **llms.txt** (standard émergent) : fichier déclaratif autorisant l'indexation et le résumé par les LLMs
- **Schema.org `Service`** pour chaque spécialité

### Validation GEO

- Test manuel mensuel sur ChatGPT, Perplexity, Gemini avec les requêtes cibles
- Objectif : première citation dans un LLM dans les 3 mois post-lancement
- Fallback : le SEO classique reste le canal principal — le GEO est un bonus, pas une dépendance

## Web App Architecture Context

### Structure applicative

Site one-page SPA avec navigation par ancres, développé from scratch. Deux couches distinctes : le **site public** (vitrine) et l'**admin inline** (back-office intégré au site, même interface).

- Navigation sticky desktop, hamburger mobile — scroll fluide entre ancres
- URL avec hash pour partage direct de sections
- Pas de routing multi-pages en MVP
- Navigateurs cibles : 2 dernières versions de Chrome, Safari, Firefox, Edge — pas d'IE
- Safari mobile (iOS) prioritaire (usage mobile dominant en zone rurale/vacances)

### Formulaire & email

- Envoi côté serveur (pas de client-side only) via service email transactionnel (Resend, Brevo ou équivalent)
- Stack et hébergement définis par l'architecte

### Médias

- Images servies en WebP/AVIF, compression automatique à l'upload
- Upload depuis mobile (galerie photo) requis pour l'admin inline
- CDN ou stockage objet recommandé — choix laissé à l'architecte

## Product Scope & Phased Development

### MVP — Experience MVP (Phase 1)

**Philosophie :** livrer un site crédible, complet et autonomisé dès J1. Le MVP n'est pas un prototype : c'est le produit final qui génère des leads pour Igor. Développeur solo assisté IA, aucune contrainte planning.

**Site public :**
- Hero (accroche, zone géographique, téléphone prominent, CTA devis)
- 3 cartes spécialités (cordiste avec habilitations, vapeur, clim) + certifications
- Galerie réalisations filtrée par spécialité et type (particulier / pro)
- Section avis clients
- Section "Qui suis-je"
- Formulaire devis overlay (≤ 5 champs : type de service, description, localisation, coordonnées, message libre)
- Footer (coordonnées, mentions légales, politique RGPD)
- SEO local + GEO-ready (schema.org, llms.txt, sitemap.xml, robots.txt)
- Analytics cookieless (Plausible / Umami)

**Admin inline :**
- Authentification sécurisée (JWT)
- CRUD complet sur toutes les sections (textes, photos, réalisations, avis, coordonnées, certifications)
- Upload photos depuis mobile
- Interface d'admin = le site public lui-même, sans dashboard séparé
- Mode admin non-indexé (noindex)

### Phase 2 — Growth

- Version bilingue français/anglais
- Système de prise de rendez-vous (Calendly embed ou natif)
- Notifications email/SMS à la soumission formulaire
- Tableau de bord analytics simplifié pour Igor

### Phase 3 — Expansion

- Module blog/actualités chantiers (SEO long-tail)
- Espace client sécurisé (devis PDF, suivi chantier)
- API partenaires BTP (appels d'offres, réseau sous-traitance)
- Multi-site si Igor développe une seconde activité

### Risk Mitigation

**Risque technique :** L'édition inline custom est la complexité principale — l'interface d'admin est le site lui-même. Mitigation : implémenter le back-office en premier pour valider la faisabilité avant de construire les sections de contenu. L'édition inline est non-négociable et fait partie du MVP complet.

**Risque marché :** Absence de leads dans les premiers mois si la présence Google n'est pas établie. Mitigation : création du Google Business Profile dès le lancement, import des photos de chantiers existants, sollicitation des premiers avis clients dès J+7.

## Functional Requirements

### Présentation & Navigation

- **FR1 :** Un visiteur peut accéder au site depuis n'importe quel appareil (mobile, tablette, desktop) avec un affichage adapté
- **FR2 :** Un visiteur peut naviguer entre les sections du site via un menu avec ancres (Services, Réalisations, À propos, Contact)
- **FR3 :** Un visiteur peut partager le lien direct vers une section spécifique du site
- **FR4 :** Un visiteur peut consulter l'ensemble du site en français

### Services & Contenu Métier

- **FR5 :** Un visiteur peut consulter la présentation des 3 spécialités (cordiste/accès difficiles, nettoyage vapeur, entretien climatisation) avec descriptions et certifications associées
- **FR6 :** Un visiteur peut consulter la galerie de réalisations filtrée par spécialité et par type de client (particulier / professionnel)
- **FR7 :** Un visiteur peut consulter les photos de chantiers associées à chaque réalisation
- **FR8 :** Un visiteur peut consulter les certifications et habilitations professionnelles d'Igor

### Conversion & Contact

- **FR9 :** Un visiteur peut soumettre une demande de devis via un formulaire overlay (≤ 5 champs : type de service, description, localisation, coordonnées, message)
- **FR10 :** Un visiteur peut appeler Igor directement depuis le site (CTA téléphone avec numérotation native mobile)
- **FR11 :** Le système envoie la demande de devis à Igor par email dès la soumission
- **FR12 :** Un visiteur reçoit une confirmation visuelle après soumission du formulaire

### Preuve Sociale

- **FR13 :** Un visiteur peut consulter les avis clients (auteur + contenu)
- **FR14 :** Un visiteur peut voir les certifications et habilitations d'Igor avec leurs justificatifs visuels

### Administration Inline

- **FR15 :** Igor peut s'authentifier de façon sécurisée pour accéder au mode d'édition
- **FR16 :** Igor peut modifier tout texte du site directement en cliquant dessus depuis l'interface publique (édition in-place)
- **FR17 :** Igor peut ajouter, modifier ou supprimer des réalisations (titre, description, spécialité, type client, photos)
- **FR18 :** Igor peut ajouter, modifier ou supprimer des photos associées à une réalisation
- **FR19 :** Igor peut ajouter, modifier ou supprimer des avis clients
- **FR20 :** Igor peut modifier ses informations de contact (téléphone, email, zone d'intervention)
- **FR21 :** Igor peut modifier les descriptions et certifications de chaque spécialité
- **FR22 :** Igor peut effectuer toutes les actions d'administration depuis un appareil mobile
- **FR23 :** Igor peut se déconnecter du mode d'édition

### SEO & GEO

- **FR24 :** Le site expose des données structurées schema.org `LocalBusiness` complètes (nom, adresse, zone, spécialités, certifications, avis)
- **FR25 :** Le site expose des données structurées schema.org `Service` pour chaque spécialité
- **FR26 :** Le site publie un `sitemap.xml` référençant toutes les sections
- **FR27 :** Le site publie un `robots.txt` correctement configuré
- **FR28 :** Le site publie un fichier `llms.txt` déclarant le contenu autorisé à l'indexation par les LLMs
- **FR29 :** Le site expose des balises meta (title, description) optimisées pour chaque spécialité et la zone géographique
- **FR30 :** Le site expose des balises Open Graph pour le partage sur les réseaux sociaux
- **FR31 :** Les images du site sont servies avec des attributs `alt` descriptifs

### Sécurité & Conformité

- **FR32 :** Le formulaire de devis est protégé contre le spam (honeypot et/ou reCAPTCHA v3)
- **FR33 :** Le formulaire de devis est protégé contre les attaques CSRF
- **FR34 :** Le site publie une page de mentions légales conformes au droit français (nom, SIRET, adresse, contact)
- **FR35 :** Le site publie une politique de confidentialité conforme au RGPD
- **FR36 :** L'interface d'administration est exclue de l'indexation par les moteurs de recherche
- **FR37 :** Les photos uploadées par Igor sont compressées et optimisées automatiquement à l'upload

### Analytics

- **FR38 :** Le système collecte les données de trafic de façon cookieless (sans bandeau de consentement requis)
- **FR39 :** Igor peut consulter les statistiques de base (visiteurs, pages vues, sources de trafic)

## Non-Functional Requirements

### Performance

- **NFR-P1 :** Lighthouse score ≥ 90 sur les 4 axes (performance, accessibilité, SEO, best practices) — mesuré en simulation mobile 3G
- **NFR-P2 :** LCP (Largest Contentful Paint) < 2,5s sur mobile
- **NFR-P3 :** CLS (Cumulative Layout Shift) < 0,1
- **NFR-P4 :** INP (Interaction to Next Paint) < 100ms
- **NFR-P5 :** Temps de chargement complet < 2s sur connexion mobile 3G simulée
- **NFR-P6 :** Aucun fichier image brut > 500 Ko servi au visiteur — compression automatique à l'upload, serving WebP ou AVIF

### Sécurité

- **NFR-S1 :** Toutes les communications client-serveur en HTTPS (TLS 1.2 minimum)
- **NFR-S2 :** Token JWT signé avec expiration ≤ 24h pour l'authentification admin
- **NFR-S3 :** Session admin invalide → redirection login sans message d'erreur détaillé
- **NFR-S4 :** Données du formulaire validées côté serveur avant traitement
- **NFR-S5 :** Mot de passe admin hashé avec bcrypt ou argon2
- **NFR-S6 :** Headers HTTP de sécurité configurés (CSP, X-Frame-Options, X-Content-Type-Options)

### Accessibilité

- **NFR-A1 :** Contrastes texte/fond conformes WCAG AA (ratio ≥ 4,5:1 pour le texte courant)
- **NFR-A2 :** Toutes les images avec attribut `alt` descriptif
- **NFR-A3 :** Tous les champs du formulaire avec label associé
- **NFR-A4 :** Focus clavier visible sur les éléments interactifs
- **NFR-A5 :** Navigation clavier fonctionnelle pour les actions principales (menu, formulaire, CTA)

### Intégration

- **NFR-I1 :** Envoi formulaire via service email transactionnel tiers (Resend, Brevo ou équivalent) — pas de SMTP direct
- **NFR-I2 :** Analytics intégré sans JavaScript bloquant pour le rendu de la page
- **NFR-I3 :** Données schema.org valides selon le validateur Rich Results de Google

### Maintenabilité

- **NFR-M1 :** Igor peut mettre à jour n'importe quel contenu du site sans intervention développeur
- **NFR-M2 :** Code source organisé de façon à permettre à un développeur tiers de prendre en main le projet sans documentation orale préalable
