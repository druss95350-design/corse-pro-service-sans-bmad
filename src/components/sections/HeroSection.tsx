import { db } from '@/lib/db'
import { siteContent } from '@/db/schema'
import { inArray } from 'drizzle-orm'
import { Phone } from 'lucide-react'
import DevisDialogTrigger from '@/components/DevisDialogTrigger'
import InlineEditControl from '@/components/admin/InlineEditControl'

async function getSiteContent(keys: string[]): Promise<Record<string, string>> {
  try {
    const rows = await db.select().from(siteContent).where(inArray(siteContent.key, keys))
    return Object.fromEntries(rows.map((r) => [r.key, r.value]))
  } catch {
    return {}
  }
}

/**
 * HeroSection — RSC
 * Section d'accroche avec titre, description, téléphone et CTA devis.
 */
export default async function HeroSection() {
  const content = await getSiteContent([
    'hero_title',
    'hero_subtitle',
    'hero_description',
    'hero_cta_label',
    'contact_phone',
  ])

  const title = content['hero_title'] ?? 'Artisan BTP en Haute-Corse'
  const subtitle = content['hero_subtitle'] ?? 'Nettoyage vapeur · Travaux cordiste · Climatisation'
  const description =
    content['hero_description'] ??
    "Igor Marchand, artisan indépendant basé à Solenzara. Interventions sur toute la Haute-Corse avec des techniques professionnelles adaptées aux façades et structures difficiles d'accès."
  const ctaLabel = content['hero_cta_label'] ?? 'Demander un devis gratuit'
  const phone = content['contact_phone'] ?? '06 XX XX XX XX'

  return (
    <div className="relative min-h-[100dvh] bg-brand-navy pt-16 overflow-hidden">
      {/* Décorations géométriques d'arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-navy-light opacity-50" />
        <div className="absolute top-1/2 -right-20 h-64 w-64 rounded-full bg-brand-gold opacity-10" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-brand-navy-light opacity-30" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8 lg:py-32">
        {/* Contenu textuel */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-1">
          {/* Badge zone géographique */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-4 py-1.5 text-sm text-brand-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
            Solenzara &amp; toute la Haute-Corse
          </div>

          <InlineEditControl
            contentKey="hero_title"
            defaultValue={title}
            as="h1"
            className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          />

          <InlineEditControl
            contentKey="hero_subtitle"
            defaultValue={subtitle}
            as="p"
            className="mt-4 text-lg font-medium text-brand-gold"
          />

          <InlineEditControl
            contentKey="hero_description"
            defaultValue={description}
            as="p"
            multiline
            className="mt-6 max-w-xl text-base leading-relaxed text-gray-300"
          />

          {/* Actions */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <DevisDialogTrigger className="rounded-full bg-brand-gold px-8 py-3 text-base font-semibold text-brand-navy transition hover:bg-brand-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy">
              {ctaLabel}
            </DevisDialogTrigger>

            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-3 text-base font-semibold text-white transition hover:border-white hover:bg-white/10"
              aria-label={`Appeler Igor au ${phone}`}
            >
              <Phone size={18} aria-hidden="true" />
              {phone}
            </a>
          </div>
        </div>

        {/* Illustration décorative desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:flex lg:flex-1 lg:justify-end"
        >
          <div className="relative flex h-80 w-80 items-center justify-center rounded-3xl bg-brand-navy-light xl:h-96 xl:w-96">
            {/* Initiales */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-gold text-3xl font-bold text-brand-navy font-serif">
                IM
              </div>
              <p className="font-serif text-xl font-bold text-white">Igor Marchand</p>
              <p className="text-sm text-gray-400">Artisan BTP · Haute-Corse 2B</p>
            </div>
            {/* Badge décoratif */}
            <div className="absolute -bottom-4 -right-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-gold shadow-lg">
              <div className="text-center">
                <p className="text-xs font-bold text-brand-navy leading-none">+10 ans</p>
                <p className="text-xs text-brand-navy leading-none">d'expérience</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chevron scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white/50"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}
