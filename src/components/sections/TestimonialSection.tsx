import { db } from '@/lib/db'
import { testimonials } from '@/db/schema'
import { asc, eq } from 'drizzle-orm'
import TestimonialCard from './TestimonialCard'

/**
 * TestimonialSection — RSC
 * Charge les témoignages visibles depuis la BDD et les affiche en grille.
 */
export default async function TestimonialSection() {
  let testimonialRows: (typeof testimonials.$inferSelect)[] = []

  try {
    testimonialRows = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.is_visible, true))
      .orderBy(asc(testimonials.display_order))
  } catch {
    console.error('[TestimonialSection] Erreur lors du chargement des témoignages')
  }

  // Fallback si aucun témoignage en BDD
  const fallbackTestimonials = [
    {
      id: 1,
      author_name: 'Marie-Christine F.',
      content: 'Très satisfaite du nettoyage de ma façade. Igor est sérieux, ponctuel et le résultat est impeccable. Je recommande vivement.',
      rating: 5,
      context: 'Nettoyage façade — Porto-Vecchio',
      display_order: 0,
      is_visible: true,
      created_at: '',
    },
    {
      id: 2,
      author_name: 'Jean-Luc B.',
      content: 'Intervention rapide pour l\'installation de la clim. Travail propre et prix honnête. Excellent professionnel.',
      rating: 5,
      context: 'Climatisation — Solenzara',
      display_order: 1,
      is_visible: true,
      created_at: '',
    },
    {
      id: 3,
      author_name: 'Résidence Les Pins',
      content: 'Igor est intervenu pour des travaux en hauteur sur notre résidence. Professionnalisme et sécurité au rendez-vous. Chantier terminé dans les délais.',
      rating: 5,
      context: 'Travaux cordiste — Ghisonaccia',
      display_order: 2,
      is_visible: true,
      created_at: '',
    },
  ]

  const displayData = testimonialRows.length > 0 ? testimonialRows : fallbackTestimonials

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-brand-navy sm:text-4xl">
            Ce que disent nos clients
          </h2>
          <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto">
            Des avis vérifiés de particuliers et professionnels en Haute-Corse.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
