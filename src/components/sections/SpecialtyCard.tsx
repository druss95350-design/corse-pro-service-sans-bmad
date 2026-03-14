import { Wind, Droplets, HardHat } from 'lucide-react'

interface SpecialtyCardProps {
  title: string
  description: string
  icon: 'wind' | 'droplets' | 'hardhat'
  color: 'gold' | 'navy' | 'slate'
}

const iconMap = {
  wind: Wind,
  droplets: Droplets,
  hardhat: HardHat,
}

const colorMap = {
  gold: {
    bg: 'bg-brand-gold/10',
    icon: 'text-brand-gold',
    border: 'border-brand-gold/20',
    accent: 'bg-brand-gold',
  },
  navy: {
    bg: 'bg-brand-navy/10',
    icon: 'text-brand-navy',
    border: 'border-brand-navy/20',
    accent: 'bg-brand-navy',
  },
  slate: {
    bg: 'bg-slate-100',
    icon: 'text-slate-600',
    border: 'border-slate-200',
    accent: 'bg-slate-600',
  },
}

/**
 * SpecialtyCard — RSC
 * Carte présentant une spécialité d'Igor (icône + titre + description).
 */
export default function SpecialtyCard({ title, description, icon, color }: SpecialtyCardProps) {
  const IconComponent = iconMap[icon]
  const colors = colorMap[color]

  return (
    <article className={`rounded-2xl border ${colors.border} bg-white p-6 shadow-sm transition hover:shadow-md`}>
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${colors.bg}`}>
        <IconComponent size={24} className={colors.icon} aria-hidden="true" />
      </div>
      <h3 className="font-serif mb-2 text-xl font-bold text-brand-navy">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
    </article>
  )
}
