import { ShieldCheck } from 'lucide-react'

interface CertificationRow {
  id: number
  name: string
  issuer: string | null
  year: number | null
  display_order: number
}

interface CertificationBadgeProps {
  certification: CertificationRow
}

/**
 * CertificationBadge — RSC
 * Affiche une certification sous forme de badge avec icône ShieldCheck.
 */
export default function CertificationBadge({ certification }: CertificationBadgeProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="mt-0.5 shrink-0">
        <ShieldCheck size={20} className="text-brand-gold" aria-hidden="true" />
      </div>
      <div>
        <p className="font-semibold text-brand-navy text-sm">{certification.name}</p>
        {(certification.issuer || certification.year) && (
          <p className="mt-0.5 text-xs text-gray-500">
            {certification.issuer}
            {certification.issuer && certification.year ? ' · ' : ''}
            {certification.year}
          </p>
        )}
      </div>
    </div>
  )
}
