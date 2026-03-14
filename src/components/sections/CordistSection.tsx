import { CheckCircle2, Shield } from 'lucide-react'
import DevisDialogTrigger from '@/components/DevisDialogTrigger'

const HABILITATIONS = [
  'Rappel et travaux en suspension',
  'Accès difficile sur structures verticales',
  'Interventions sur toitures et coupoles',
  'Travaux sur ouvrages d\'art et falaises',
  'Sécurisation et filets de protection',
  'Nettoyage en hauteur (façades, vitres)',
]

const EQUIPEMENTS = [
  'EPI certifiés EN 361 / EN 358',
  'Cordes statiques et dynamiques',
  'Descendeurs et bloqueurs certifiés',
  'Harnais de maintien et de travail',
  'Casques et protections homologués',
  'Ancrages et lignes de vie fixes',
]

/**
 * CordistSection — RSC
 * Présente les habilitations et équipements pour les travaux en hauteur.
 */
export default function CordistSection() {
  return (
    <section className="bg-brand-navy py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-gold/20 px-4 py-1.5 text-sm text-brand-gold">
            <Shield size={14} aria-hidden="true" />
            Habilitations professionnelles
          </div>
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Travaux en hauteur & cordiste
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base text-gray-300">
            Formé et habilité pour les interventions en accès difficile. Toutes nos opérations en
            hauteur respectent les réglementations PRAP et IPRP en vigueur.
          </p>
        </div>

        {/* Grilles habilitations + équipements */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Habilitations */}
          <div className="rounded-2xl bg-brand-navy-light p-6 sm:p-8">
            <h3 className="font-serif mb-6 text-xl font-bold text-white">
              Types d'interventions
            </h3>
            <ul className="space-y-3" role="list">
              {HABILITATIONS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Équipements */}
          <div className="rounded-2xl bg-brand-navy-light p-6 sm:p-8">
            <h3 className="font-serif mb-6 text-xl font-bold text-white">
              Équipements &amp; sécurité
            </h3>
            <ul className="space-y-3" role="list">
              {EQUIPEMENTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <DevisDialogTrigger className="rounded-full bg-brand-gold px-8 py-3 text-base font-semibold text-brand-navy transition hover:bg-brand-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
            Demander un devis pour travaux en hauteur
          </DevisDialogTrigger>
        </div>
      </div>
    </section>
  )
}
