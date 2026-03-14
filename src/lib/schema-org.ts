/**
 * schema-org.ts — Builders pour le balisage structuré Schema.org (JSON-LD)
 *
 * Référence : https://schema.org/LocalBusiness
 * Validateur : https://validator.schema.org/
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corseproservices.fr'

// --- Types internes ---

interface ReviewInput {
  author: string
  rating: number
  content: string
}

// --- Builder principal : LocalBusiness ---

export function buildLocalBusiness(params: {
  phone: string
  reviews?: ReviewInput[]
}) {
  const { phone, reviews = [] } = params

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: 'Corse Pro Services',
    legalName: 'Igor Marchand — Corse Pro Services',
    description:
      'Artisan BTP indépendant spécialisé en nettoyage haute pression, travaux en hauteur par cordiste et climatisation. Basé à Solenzara, interventions toute la Haute-Corse (2B).',
    url: SITE_URL,
    telephone: phone,
    image: `${SITE_URL}/opengraph-image`,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Virement bancaire, Chèque, Espèces',

    // --- Adresse ---
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Solenzara',
      addressLocality: 'Solenzara',
      postalCode: '20145',
      addressRegion: 'Haute-Corse',
      addressCountry: 'FR',
    },

    // --- Géolocalisation (Solenzara, Haute-Corse) ---
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.8547,
      longitude: 9.3973,
    },

    // --- Zone d'intervention ---
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Haute-Corse (2B)' },
      { '@type': 'City', name: 'Solenzara' },
      { '@type': 'City', name: 'Bastia' },
      { '@type': 'City', name: 'Corte' },
      { '@type': 'City', name: 'Porto-Vecchio' },
      { '@type': 'City', name: 'Ghisonaccia' },
      { '@type': 'City', name: 'Aléria' },
    ],

    // --- Horaires d'ouverture ---
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '13:00',
      },
    ],

    // --- Catalogue de services ---
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services BTP Haute-Corse',
      itemListElement: buildServices(),
    },
  }

  // --- Avis clients (si disponibles) ---
  if (reviews.length > 0) {
    schema['review'] = reviews.map(buildReview)
    schema['aggregateRating'] = {
      '@type': 'AggregateRating',
      ratingValue: (
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      ).toFixed(1),
      reviewCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    }
  }

  return schema
}

// --- Services (3 spécialités) ---

function buildServices() {
  return [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': `${SITE_URL}/#nettoyage-vapeur`,
        name: 'Nettoyage haute pression et vapeur',
        description:
          'Nettoyage professionnel de façades, toitures, terrasses et surfaces extérieures. Traitement anti-mousse, démoussage, hydrofuge. Haute-Corse (2B).',
        serviceType: 'Nettoyage BTP',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: { '@type': 'AdministrativeArea', name: 'Haute-Corse (2B)' },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': `${SITE_URL}/#travaux-cordiste`,
        name: 'Travaux en hauteur par cordiste',
        description:
          "Accès difficile par cordes et techniques alpines. Interventions sur structures, toitures, falaises et ouvrages d'art en Haute-Corse (2B).",
        serviceType: 'Travaux en hauteur',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: { '@type': 'AdministrativeArea', name: 'Haute-Corse (2B)' },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': `${SITE_URL}/#climatisation`,
        name: 'Climatisation et ventilation',
        description:
          'Installation, entretien et dépannage de systèmes de climatisation et ventilation pour particuliers et professionnels en Haute-Corse.',
        serviceType: 'Climatisation',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: { '@type': 'AdministrativeArea', name: 'Haute-Corse (2B)' },
      },
    },
  ]
}

// --- Review individual ---

function buildReview(r: ReviewInput) {
  return {
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: r.author,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: r.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: r.content,
    publisher: { '@id': `${SITE_URL}/#business` },
  }
}
