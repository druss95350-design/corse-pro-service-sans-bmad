import { db } from '@/lib/db'
import { siteContent } from '@/db/schema'
import { inArray } from 'drizzle-orm'
import { Phone, Mail, MapPin, Clock, Globe } from 'lucide-react'
import DevisDialogTrigger from '@/components/DevisDialogTrigger'

async function getSiteContent(keys: string[]): Promise<Record<string, string>> {
  try {
    const rows = await db.select().from(siteContent).where(inArray(siteContent.key, keys))
    return Object.fromEntries(rows.map((r) => [r.key, r.value]))
  } catch {
    return {}
  }
}

/**
 * ContactSection — RSC
 * Coordonnées d'Igor avec liens tel: et mailto:.
 */
export default async function ContactSection() {
  const content = await getSiteContent([
    'contact_phone',
    'contact_email',
    'contact_address',
    'contact_zone',
    'contact_hours',
  ])

  const phone = content['contact_phone'] ?? '06 XX XX XX XX'
  const email = content['contact_email'] ?? 'contact@corse-pro-services.fr'
  const address = content['contact_address'] ?? 'Solenzara, Haute-Corse (2B)'
  const zone = content['contact_zone'] ?? 'Toute la Haute-Corse (2B)'
  const hours = content['contact_hours'] ?? 'Lun–Sam : 7h30–19h00'

  return (
    <section className="bg-brand-navy py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
          {/* Informations de contact */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Contactez-nous
            </h2>
            <p className="mt-4 text-base text-gray-300">
              Réponse garantie sous 24h. Devis gratuit et sans engagement.
            </p>

            <ul className="mt-8 space-y-5" role="list">
              <li>
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="group flex items-center gap-4"
                  aria-label={`Appeler au ${phone}`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold">
                    <Phone size={20} className="text-brand-navy" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Téléphone</p>
                    <p className="text-lg font-semibold text-white group-hover:text-brand-gold transition">
                      {phone}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${email}`}
                  className="group flex items-center gap-4"
                  aria-label={`Envoyer un email à ${email}`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light">
                    <Mail size={20} className="text-brand-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-base font-medium text-white group-hover:text-brand-gold transition">
                      {email}
                    </p>
                  </div>
                </a>
              </li>

              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light">
                  <MapPin size={20} className="text-brand-gold" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Adresse</p>
                  <p className="text-base font-medium text-white">{address}</p>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light">
                  <Globe size={20} className="text-brand-gold" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Zone d'intervention</p>
                  <p className="text-base font-medium text-white">{zone}</p>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light">
                  <Clock size={20} className="text-brand-gold" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Horaires</p>
                  <p className="text-base font-medium text-white">{hours}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA rapide */}
          <div className="rounded-2xl bg-brand-navy-light p-8">
            <h3 className="font-serif text-2xl font-bold text-white">
              Demander un devis gratuit
            </h3>
            <p className="mt-3 text-sm text-gray-300">
              Décrivez votre projet en quelques lignes. Igor vous contacte personnellement sous 24h
              avec une estimation claire et sans engagement.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-gray-300">
              {['Devis gratuit', 'Réponse sous 24h', 'Sans engagement', 'Artisan qualifié'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
                    {item}
                  </li>
                )
              )}
            </ul>
            <DevisDialogTrigger className="mt-8 w-full rounded-full bg-brand-gold px-6 py-3 text-base font-semibold text-brand-navy transition hover:bg-brand-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
              Envoyer ma demande
            </DevisDialogTrigger>
          </div>
        </div>
      </div>
    </section>
  )
}
