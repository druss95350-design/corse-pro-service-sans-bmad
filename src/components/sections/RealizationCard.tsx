import { Droplets, HardHat, Wind, Building2, Briefcase, type LucideProps } from 'lucide-react'
import type { ForwardRefExoticComponent, RefAttributes } from 'react'

interface RealizationRow {
  id: number
  title: string
  description: string
  category: string
  is_pro: boolean
  display_order: number
  created_at: string
}

interface RealizationCardProps {
  realization: RealizationRow
}

type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>>

const categoryConfig: Record<
  string,
  { label: string; icon: LucideIcon; bg: string; iconColor: string }
> = {
  nettoyage_vapeur: {
    label: 'Nettoyage vapeur',
    icon: Droplets,
    bg: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
  cordiste: {
    label: 'Travaux cordiste',
    icon: HardHat,
    bg: 'bg-brand-navy/10',
    iconColor: 'text-brand-navy',
  },
  climatisation: {
    label: 'Climatisation',
    icon: Wind,
    bg: 'bg-sky-50',
    iconColor: 'text-sky-500',
  },
  facades: {
    label: 'Façades',
    icon: Building2,
    bg: 'bg-stone-100',
    iconColor: 'text-stone-600',
  },
}

/**
 * RealizationCard — RSC
 * Carte d'une réalisation avec placeholder image colorée + métadonnées.
 */
export default function RealizationCard({ realization }: RealizationCardProps) {
  const config = categoryConfig[realization.category] ?? {
    label: realization.category,
    icon: Building2,
    bg: 'bg-gray-100',
    iconColor: 'text-gray-500',
  }

  const IconComponent = config.icon

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">
      {/* Placeholder image */}
      <div className={`relative flex h-40 items-center justify-center ${config.bg}`}>
        <IconComponent size={48} className={`${config.iconColor} opacity-40`} aria-hidden="true" />
        {/* Badge catégorie */}
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-700 shadow-sm">
          {config.label}
        </span>
        {/* Badge pro */}
        {realization.is_pro && (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-brand-navy px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            <Briefcase size={10} aria-hidden="true" />
            Chantier pro
          </span>
        )}
      </div>

      {/* Contenu */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif font-bold text-brand-navy line-clamp-1">{realization.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-2">
          {realization.description}
        </p>
      </div>
    </article>
  )
}
