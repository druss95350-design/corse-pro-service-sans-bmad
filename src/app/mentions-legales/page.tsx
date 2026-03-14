import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description:
    'Mentions légales du site Corse Pro Services — Igor Marchand, artisan BTP à Solenzara, Haute-Corse (2B).',
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corseproservices.fr'}/mentions-legales`,
  },
}

/**
 * MentionsLegalesPage — RSC
 * Page statique de mentions légales conforme RGPD.
 */
export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header minimal */}
      <header className="border-b border-gray-100 bg-white py-4">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-navy transition hover:opacity-75"
            aria-label="Retour à l'accueil"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Retour à l'accueil
          </a>
        </div>
      </header>

      {/* Contenu */}
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-serif text-3xl font-bold text-brand-navy sm:text-4xl">
          Mentions légales
        </h1>
        <p className="mt-2 text-sm text-gray-500">Dernière mise à jour : mars 2025</p>

        <hr className="my-8 border-gray-200" />

        {/* Identité */}
        <section className="mb-10" aria-labelledby="identite-heading">
          <h2
            id="identite-heading"
            className="font-serif mb-4 text-xl font-bold text-brand-navy"
          >
            1. Identité de l'éditeur
          </h2>
          <dl className="space-y-2 text-sm text-gray-700">
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <dt className="font-semibold text-gray-900">Raison sociale</dt>
              <dd>Corse Pro Services — Igor Marchand</dd>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <dt className="font-semibold text-gray-900">Statut</dt>
              <dd>Artisan indépendant — Auto-entrepreneur</dd>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <dt className="font-semibold text-gray-900">SIRET</dt>
              <dd>En cours d'attribution — À compléter avant mise en production</dd>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <dt className="font-semibold text-gray-900">Adresse</dt>
              <dd>Solenzara, Haute-Corse (2B), France</dd>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <dt className="font-semibold text-gray-900">Email</dt>
              <dd>
                <a
                  href="mailto:contact@corse-pro-services.fr"
                  className="text-brand-navy underline"
                >
                  contact@corse-pro-services.fr
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <dt className="font-semibold text-gray-900">Téléphone</dt>
              <dd>À compléter avant mise en production</dd>
            </div>
          </dl>
        </section>

        {/* Hébergement */}
        <section className="mb-10" aria-labelledby="hebergement-heading">
          <h2
            id="hebergement-heading"
            className="font-serif mb-4 text-xl font-bold text-brand-navy"
          >
            2. Hébergement
          </h2>
          <p className="text-sm text-gray-700">
            Ce site est hébergé par un prestataire tiers. Les informations complètes d'hébergement
            seront précisées avant la mise en production du site.
          </p>
        </section>

        {/* Propriété intellectuelle */}
        <section className="mb-10" aria-labelledby="pi-heading">
          <h2
            id="pi-heading"
            className="font-serif mb-4 text-xl font-bold text-brand-navy"
          >
            3. Propriété intellectuelle
          </h2>
          <p className="text-sm text-gray-700">
            L'ensemble des contenus présents sur ce site (textes, photographies, logos, visuels)
            sont la propriété exclusive de Corse Pro Services — Igor Marchand, sauf mention
            contraire. Toute reproduction, représentation ou diffusion, en tout ou partie, sans
            autorisation préalable est interdite.
          </p>
        </section>

        {/* RGPD */}
        <section className="mb-10" aria-labelledby="rgpd-heading">
          <h2
            id="rgpd-heading"
            className="font-serif mb-4 text-xl font-bold text-brand-navy"
          >
            4. Données personnelles (RGPD)
          </h2>
          <div className="space-y-4 text-sm text-gray-700">
            <p>
              <strong className="text-gray-900">Données collectées :</strong> Lors de l'envoi d'une
              demande de devis, vous communiquez votre prénom, nom, numéro de téléphone, adresse
              email et une description de votre projet.
            </p>
            <p>
              <strong className="text-gray-900">Finalité :</strong> Ces données sont utilisées
              exclusivement pour répondre à votre demande de devis. Elles ne font l'objet d'aucun
              traitement commercial, ni d'aucune transmission à des tiers.
            </p>
            <p>
              <strong className="text-gray-900">Stockage :</strong> Vos données ne sont pas
              stockées dans une base de données. Elles sont transmises directement par email à
              Igor Marchand et ne sont conservées que le temps nécessaire au traitement de votre
              demande.
            </p>
            <p>
              <strong className="text-gray-900">Cookies :</strong> Ce site n'utilise pas de cookies
              de traçage ou de publicité. Aucun analytics tiers n'est activé.
            </p>
            <p>
              <strong className="text-gray-900">Vos droits :</strong> Conformément au RGPD, vous
              disposez d'un droit d'accès, de rectification et d'effacement de vos données. Pour
              exercer ces droits, contactez-nous à{' '}
              <a
                href="mailto:contact@corse-pro-services.fr"
                className="text-brand-navy underline"
              >
                contact@corse-pro-services.fr
              </a>
              .
            </p>
          </div>
        </section>

        {/* Responsabilité */}
        <section className="mb-10" aria-labelledby="responsabilite-heading">
          <h2
            id="responsabilite-heading"
            className="font-serif mb-4 text-xl font-bold text-brand-navy"
          >
            5. Limitation de responsabilité
          </h2>
          <p className="text-sm text-gray-700">
            Corse Pro Services s'efforce de maintenir les informations présentes sur ce site à jour
            et exactes. Toutefois, aucune garantie n'est donnée quant à l'exactitude, l'exhaustivité
            ou l'actualité des informations diffusées. L'éditeur ne saurait être tenu responsable de
            l'utilisation faite des informations présentes sur ce site.
          </p>
        </section>

        {/* Droit applicable */}
        <section className="mb-10" aria-labelledby="droit-heading">
          <h2
            id="droit-heading"
            className="font-serif mb-4 text-xl font-bold text-brand-navy"
          >
            6. Droit applicable
          </h2>
          <p className="text-sm text-gray-700">
            Le présent site et les présentes mentions légales sont soumis au droit français. En cas
            de litige, les tribunaux français seront seuls compétents.
          </p>
        </section>

        {/* Retour */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy/90"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Retour à l'accueil
          </a>
        </div>
      </main>
    </div>
  )
}
