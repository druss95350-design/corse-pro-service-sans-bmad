import { db } from '@/lib/db'
import { siteContent } from '@/db/schema'
import { inArray } from 'drizzle-orm'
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
 * AboutSection — RSC
 * Présente Igor Marchand : photo placeholder, bio, statistiques.
 */
export default async function AboutSection() {
  const content = await getSiteContent([
    'about_title',
    'about_content',
    'about_experience_years',
    'about_projects_count',
  ])

  const title = content['about_title'] ?? 'Qui suis-je ?'
  const aboutContent =
    content['about_content'] ??
    'Artisan BTP indépendant basé à Solenzara depuis plus de 10 ans, j\'interviens sur toute la Haute-Corse pour des particuliers et des professionnels.\n\nSpécialisé dans les travaux en hauteur et les accès difficiles, je dispose des habilitations nécessaires pour intervenir en toute sécurité sur vos chantiers.\n\nMon objectif : un travail soigné, réalisé dans les délais, au juste prix. Devis gratuit sous 24h.'
  const experienceYears = content['about_experience_years'] ?? '10+'
  const projectsCount = content['about_projects_count'] ?? '200+'

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Photo placeholder */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              {/* Avatar avec initiales */}
              <div className="flex h-48 w-48 items-center justify-center rounded-3xl bg-brand-navy shadow-xl sm:h-64 sm:w-64">
                <div className="text-center">
                  <div className="font-serif text-5xl font-bold text-brand-gold sm:text-6xl">IM</div>
                  <p className="mt-2 text-sm text-gray-300">Igor Marchand</p>
                </div>
              </div>
              {/* Badge décoratif */}
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-brand-gold px-4 py-3 shadow-lg">
                <p className="text-xs font-bold text-brand-navy">Artisan</p>
                <p className="text-xs font-bold text-brand-navy">certifié</p>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 flex gap-8 text-center">
              <div>
                <p className="font-serif text-3xl font-bold text-brand-navy">{experienceYears}</p>
                <p className="mt-1 text-sm text-gray-500">Années<br />d'expérience</p>
              </div>
              <div className="border-l border-gray-200" aria-hidden="true" />
              <div>
                <p className="font-serif text-3xl font-bold text-brand-navy">{projectsCount}</p>
                <p className="mt-1 text-sm text-gray-500">Chantiers<br />réalisés</p>
              </div>
              <div className="border-l border-gray-200" aria-hidden="true" />
              <div>
                <p className="font-serif text-3xl font-bold text-brand-navy">2B</p>
                <p className="mt-1 text-sm text-gray-500">Haute-<br />Corse</p>
              </div>
            </div>
          </div>

          {/* Texte */}
          <div>
            <InlineEditControl
              contentKey="about_title"
              defaultValue={title}
              as="h2"
              className="font-serif text-3xl font-bold text-brand-navy sm:text-4xl"
            />
            <div className="mt-6">
              <InlineEditControl
                contentKey="about_content"
                defaultValue={aboutContent}
                as="div"
                multiline
                className="space-y-4 text-base leading-relaxed text-gray-600"
              />
            </div>

            {/* Localisation */}
            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-navy/10 px-4 py-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-brand-navy" aria-hidden="true" />
              <span className="font-medium text-brand-navy">
                Basé à Solenzara — Zone d'intervention : toute la Haute-Corse
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
