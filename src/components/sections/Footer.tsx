import { db } from '@/lib/db'
import { siteContent } from '@/db/schema'
import { inArray } from 'drizzle-orm'

async function getSiteContent(keys: string[]): Promise<Record<string, string>> {
  try {
    const rows = await db.select().from(siteContent).where(inArray(siteContent.key, keys))
    return Object.fromEntries(rows.map((r) => [r.key, r.value]))
  } catch {
    return {}
  }
}

const NAV_LINKS = [
  { href: '#specialites', label: 'Spécialités' },
  { href: '#travaux-corde', label: 'Travaux en hauteur' },
  { href: '#realisations', label: 'Réalisations' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#avis', label: 'Avis clients' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Footer — RSC
 * Pied de page avec liens, SIRET et mentions légales.
 */
export default async function Footer() {
  const content = await getSiteContent(['siret', 'legal_name'])

  const siret = content['siret'] ?? 'XXX XXX XXX XXXXX'
  const legalName = content['legal_name'] ?? 'Corse Pro Services — Igor Marchand'
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Identité */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
                CPS
              </span>
              <span className="font-serif text-base font-bold text-white">Corse Pro Services</span>
            </div>
            <p className="text-sm leading-relaxed">
              Artisan BTP indépendant basé à Solenzara.<br />
              Haute-Corse (2B).
            </p>
            <p className="mt-3 text-xs text-gray-600">
              SIRET : {siret}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Navigation
            </h3>
            <ul className="space-y-2" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Légal
            </h3>
            <ul className="space-y-2" role="list">
              <li>
                <a href="/mentions-legales" className="text-sm transition hover:text-white">
                  Mentions légales
                </a>
              </li>
              <li>
                <span className="text-xs text-gray-600">
                  Site développé sans tracking
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-gray-800 pt-8 text-center text-xs text-gray-600">
          <p>
            &copy; {currentYear} {legalName} — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  )
}
