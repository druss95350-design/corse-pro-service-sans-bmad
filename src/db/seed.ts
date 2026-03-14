/**
 * Script de seed — données de démo réalistes pour Corse Pro Services
 * Exécuter avec : npm run db:seed
 */
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

const sqlite = new Database('./db.sqlite')
sqlite.pragma('journal_mode = WAL')
const db = drizzle(sqlite, { schema })

async function seed() {
  console.log('Nettoyage des tables existantes...')
  db.delete(schema.realizationPhotos).run()
  db.delete(schema.realizations).run()
  db.delete(schema.siteContent).run()
  db.delete(schema.testimonials).run()
  db.delete(schema.certifications).run()

  // ─── Réalisations ──────────────────────────────────────────────────────────

  console.log('Insertion des réalisations...')

  db.insert(schema.realizations)
    .values([
      {
        title: 'Nettoyage vapeur façade résidentielle — Solenzara',
        description:
          "Remise en état complète d'une façade en pierre enduite, encrassée par 12 ans d'exposition maritime et de végétation. Traitement vapeur haute pression à 150 °C, sans produit chimique. Résultat : pierre retrouvée, joints nettoyés, aucune dégradation du crépi. Chantier réalisé en 2 jours, villa de 180 m².",
        category: 'nettoyage_vapeur',
        is_pro: false,
        display_order: 1,
      },
      {
        title: 'Démoussage toiture tuiles canal — Résidence Porto-Vecchio',
        description:
          "Intervention sur une toiture de 320 m² en tuiles canal fortement encrassée (mousse, lichen, dépôts calcaires). Nettoyage vapeur basse pression pour préserver les tuiles, traitement hydrofuge en finition. Résidence de 8 appartements, chantier coordonné avec le syndic de copropriété. Durée : 3 jours.",
        category: 'nettoyage_vapeur',
        is_pro: true,
        display_order: 2,
      },
      {
        title: "Travaux cordiste — Inspection et rejointoiement falaise hôtel",
        description:
          "Inspection technique et rejointoiement de la paroi rocheuse en surplomb d'un hôtel 4 étoiles à Bonifacio. Travaux inaccessibles par échafaudage classique en raison de la configuration de la falaise. Descente en rappel sur 18 mètres, cartographie des fissures, injection résine époxy, pose de filets de sécurité. Chantier réalisé hors saison pour limiter l'impact sur les clients.",
        category: 'cordiste',
        is_pro: true,
        display_order: 3,
      },
      {
        title: 'Installation climatisation multi-split — Villa Lecci',
        description:
          "Installation d'un système multi-split Daikin 3 groupes (salon + 2 chambres) dans une villa de 135 m². Passage des gaines en apparent soigné, unité extérieure posée sur support anti-vibrations en toiture-terrasse. Mise en service, test d'étanchéité, formation du client aux réglages. Garantie pièces et main-d'œuvre 2 ans.",
        category: 'climatisation',
        is_pro: false,
        display_order: 4,
      },
    ])
    .run()

  // ─── Témoignages ──────────────────────────────────────────────────────────

  console.log('Insertion des témoignages...')

  db.insert(schema.testimonials)
    .values([
      {
        author_name: 'Marie-Hélène Colombani',
        content:
          "J'avais ma façade toute noire depuis des années, j'osais plus inviter du monde. Igor est venu, il a tout nettoyé en deux jours avec sa machine vapeur. Maintenant on dirait que la maison vient d'être construite. Sérieux, ponctuel, et il laisse le chantier propre derrière lui. Je recommande sans hésiter.",
        rating: 5,
        context: 'Nettoyage façade — Solenzara',
        display_order: 1,
      },
      {
        author_name: 'Jean-Pierre Susini',
        content:
          "On gère une résidence de 12 logements à Porto-Vecchio. Igor est intervenu sur la toiture pour un démoussage complet. Travail impeccable, devis respecté à l'euro près, et il a su s'adapter aux contraintes du syndic. On le rappellera sans hésiter pour les prochains travaux en hauteur.",
        rating: 5,
        context: 'Démoussage toiture copropriété — Porto-Vecchio',
        display_order: 2,
      },
      {
        author_name: 'Valérie Ettori',
        content:
          "La clim installée par Igor tourne impeccable depuis l'été dernier. Il m'a bien expliqué comment régler les températures pièce par pièce. Le prix était honnête par rapport aux devis que j'avais eus d'autres artisans. Et contrairement à certains, lui il répond au téléphone.",
        rating: 5,
        context: 'Installation climatisation — Lecci',
        display_order: 3,
      },
    ])
    .run()

  // ─── Certifications ───────────────────────────────────────────────────────

  console.log('Insertion des certifications...')

  db.insert(schema.certifications)
    .values([
      {
        name: 'Habilitation Travaux en Hauteur — Cordiste',
        issuer: 'PÔLE FORMATION UIMM Méditerranée',
        year: 2019,
        display_order: 1,
      },
      {
        name: "Certification RGE — Reconnu Garant de l'Environnement",
        issuer: 'QUALIBAT',
        year: 2021,
        display_order: 2,
      },
      {
        name: "Habilitation Fluides Frigorigènes — Attestation d'aptitude",
        issuer: 'CERFDTP',
        year: 2020,
        display_order: 3,
      },
    ])
    .run()

  // ─── Contenu site (key-value) ─────────────────────────────────────────────

  console.log('Insertion du contenu site...')

  const siteContentEntries = [
    // Hero
    { key: 'hero_title', value: 'Artisan BTP\nen Haute-Corse' },
    {
      key: 'hero_subtitle',
      value: 'Nettoyage vapeur · Travaux cordiste · Climatisation',
    },
    {
      key: 'hero_description',
      value:
        "Artisan indépendant basé à Solenzara, j'interviens sur toute la Haute-Corse pour redonner éclat à vos façades, entretenir vos toitures et installer vos systèmes de climatisation. Travaux soignés, devis gratuit, délais tenus.",
    },
    { key: 'hero_cta_label', value: 'Demander un devis gratuit' },

    // Spécialités
    { key: 'specialty_nettoyage_title', value: 'Nettoyage vapeur' },
    {
      key: 'specialty_nettoyage_description',
      value:
        "Façades, toitures, terrasses, parkings. La vapeur haute température élimine mousses, lichens et dépôts calcaires sans produit chimique agressif. Idéal pour les matériaux sensibles (pierre naturelle, tuiles canal, enduits anciens).",
    },
    { key: 'specialty_cordiste_title', value: 'Travaux en hauteur' },
    {
      key: 'specialty_cordiste_description',
      value:
        "Cordiste certifié, j'accède aux zones inaccessibles par échafaudage : falaises, parois rocheuses, façades vertigineuses, toitures complexes. Inspection, rejointoiement, traitement des fissures, pose de filets de sécurité.",
    },
    { key: 'specialty_clim_title', value: 'Climatisation' },
    {
      key: 'specialty_clim_description',
      value:
        "Installation et entretien de systèmes split et multi-split pour particuliers et professionnels. Marques agréées : Daikin, Mitsubishi, Atlantic. Habilité fluides frigorigènes. Garantie pièces et main-d'œuvre.",
    },

    // Qui suis-je
    { key: 'about_title', value: 'Igor Marchand — Artisan BTP' },
    {
      key: 'about_content',
      value:
        "Natif de Solenzara, j'ai appris le bâtiment sur les chantiers corses depuis l'âge de 18 ans. Après 15 ans d'expérience dans des entreprises régionales, j'ai créé mon activité en 2015 pour travailler à mon compte, en direct avec mes clients.\n\nMon credo : un devis détaillé, un chantier propre, un client qu'on rappelle. Pas de sous-traitance, pas de mauvaises surprises.",
    },
    { key: 'about_experience_years', value: '15' },
    { key: 'about_projects_count', value: '200+' },

    // Coordonnées
    { key: 'contact_phone', value: '06 XX XX XX XX' },
    { key: 'contact_email', value: 'igor.marchand@gmail.com' },
    { key: 'contact_address', value: 'Solenzara, Haute-Corse (2B)' },
    {
      key: 'contact_zone',
      value:
        'Intervention sur toute la Haute-Corse : Aléria, Ghisonaccia, Porto-Vecchio, Bonifacio, Bastia et alentours.',
    },
    { key: 'contact_hours', value: 'Lun–Ven 7h30–18h · Sam 8h–13h' },

    // Légal / SEO
    { key: 'siret', value: '000 000 000 00000' },
    { key: 'legal_name', value: 'Igor Marchand — Auto-entrepreneur' },
  ]

  db.insert(schema.siteContent).values(siteContentEntries).run()

  console.log('✓ Seed terminé avec succès.')
  console.log('  → 4 réalisations')
  console.log('  → 3 témoignages')
  console.log('  → 3 certifications')
  console.log(`  → ${siteContentEntries.length} entrées site_content`)

  sqlite.close()
}

seed().catch((err) => {
  console.error('Erreur seed:', err)
  process.exit(1)
})
