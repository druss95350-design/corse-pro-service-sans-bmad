import { Star } from 'lucide-react'

interface TestimonialRow {
  id: number
  author_name: string
  content: string
  rating: number
  context: string | null
  display_order: number
  is_visible: boolean
  created_at: string
}

interface TestimonialCardProps {
  testimonial: TestimonialRow
}

/**
 * TestimonialCard — RSC
 * Carte d'un témoignage client avec étoiles, contenu et auteur.
 */
export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const stars = Math.min(5, Math.max(1, testimonial.rating))

  return (
    <article className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* Étoiles */}
      <div className="mb-4 flex gap-1" aria-label={`Note : ${stars} étoiles sur 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < stars ? 'fill-brand-gold text-brand-gold' : 'fill-gray-200 text-gray-200'}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Guillemet décoratif */}
      <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-700 before:content-['\u00AB\u00A0'] after:content-['\u00A0\u00BB']">
        {testimonial.content}
      </p>

      {/* Auteur */}
      <div className="mt-4 border-t border-gray-100 pt-4">
        <p className="font-semibold text-brand-navy text-sm">{testimonial.author_name}</p>
        {testimonial.context && (
          <p className="mt-0.5 text-xs text-gray-500">{testimonial.context}</p>
        )}
      </div>
    </article>
  )
}
