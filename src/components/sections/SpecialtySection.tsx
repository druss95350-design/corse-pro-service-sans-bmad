import { db } from '@/lib/db'
import { siteContent } from '@/db/schema'
import { inArray } from 'drizzle-orm'
import SpecialtyCard from './SpecialtyCard'

async function getSiteContent(keys: string[]): Promise<Record<string, string>> {
  try {
    const rows = await db.select().from(siteContent).where(inArray(siteContent.key, keys))
    return Object.fromEntries(rows.map((r) => [r.key, r.value]))
  } catch {
    return {}
  }
}

/**
 * SpecialtySection — RSC
 * Présente les 3 spécialités principales : nettoyage vapeur, cordiste, climatisation.
 */
export default async function SpecialtySection() {
  const content = await getSiteContent([
    'specialty_nettoyage_title',
    'specialty_nettoyage_description',
    'specialty_cordiste_title',
    'specialty_cordiste_description',
    'specialty_clim_title',
    'specialty_clim_description',
  ])

  const specialties = [
    {
      title: content['specialty_nettoyage_title'] ?? 'Nettoyage haute pression & vapeur',
      description:
        content['specialty_nettoyage_description'] ??
        'Nettoyage professionnel de façades, toitures, terrasses et surfaces extérieures. Traitement anti-mousse, démoussage, hydrofuge.',
      icon: 'droplets' as const,
      color: 'gold' as const,
    },
    {
      title: content['specialty_cordiste_title'] ?? 'Travaux en hauteur & cordiste',
      description:
        content['specialty_cordiste_description'] ??
        'Accès difficile par cordes et techniques alpines. Interventions sur structures, toitures, falaises et ouvrages d\'art.',
      icon: 'hardhat' as const,
      color: 'navy' as const,
    },
    {
      title: content['specialty_clim_title'] ?? 'Climatisation & ventilation',
      description:
        content['specialty_clim_description'] ??
        'Installation, entretien et dépannage de systèmes de climatisation et ventilation pour particuliers et professionnels.',
      icon: 'wind' as const,
      color: 'slate' as const,
    },
  ]

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-brand-navy sm:text-4xl">
            Nos spécialités
          </h2>
          <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto">
            Des prestations professionnelles adaptées aux contraintes de la Haute-Corse — terrain
            difficile, accès en hauteur, structures sensibles.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((specialty) => (
            <SpecialtyCard key={specialty.title} {...specialty} />
          ))}
        </div>
      </div>
    </section>
  )
}
