import { db } from '@/lib/db'
import { realizations } from '@/db/schema'
import { asc } from 'drizzle-orm'
import GalleryFilter from './GalleryFilter'

interface GallerySectionProps {
  isAdmin?: boolean
}

/**
 * GallerySection — RSC
 * Charge toutes les réalisations depuis la BDD, délègue le filtre + admin au composant client.
 */
export default async function GallerySection({ isAdmin = false }: GallerySectionProps) {
  let realizationRows: (typeof realizations.$inferSelect)[] = []

  try {
    realizationRows = await db
      .select()
      .from(realizations)
      .orderBy(asc(realizations.display_order))
  } catch {
    console.error('[GallerySection] Erreur lors du chargement des réalisations')
  }

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-brand-navy sm:text-4xl">
            Nos réalisations
          </h2>
          <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto">
            Des chantiers réalisés en Haute-Corse, pour des particuliers et des professionnels.
          </p>
        </div>

        {realizationRows.length === 0 && !isAdmin ? (
          <p className="py-12 text-center text-gray-400">
            Les réalisations seront bientôt disponibles.
          </p>
        ) : (
          <GalleryFilter realizations={realizationRows} isAdmin={isAdmin} />
        )}
      </div>
    </section>
  )
}
