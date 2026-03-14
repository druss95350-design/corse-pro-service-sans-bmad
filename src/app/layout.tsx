import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { auth } from '@/lib/auth'
import AdminBar from '@/components/AdminBar'
import QueryProvider from '@/components/QueryProvider'
import JsonLdSchema from '@/components/JsonLdSchema'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corseproservices.fr'

/**
 * generateMetadata — dynamique pour adapter robots selon l'état admin.
 * Quand Igor est connecté (admin-mode), la page est marquée noindex
 * pour éviter que Google indexe une vue avec les contrôles d'édition.
 * En pratique, les crawlers ne s'authentifient pas — c'est une mesure défensive.
 */
export async function generateMetadata(): Promise<Metadata> {
  const session = await auth()
  const isAdmin = session?.user?.isAdmin ?? false

  const baseRobots = {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  }

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      default: 'Corse Pro Services — Artisan BTP Haute-Corse | Solenzara',
      template: '%s | Corse Pro Services',
    },

    description:
      'Igor Marchand, artisan BTP certifié à Solenzara. Nettoyage haute pression, travaux en hauteur (cordiste certifié), climatisation. Interventions toute la Haute-Corse (2B). Devis gratuit sous 24h.',

    keywords: [
      'artisan BTP Corse',
      'nettoyage vapeur Haute-Corse',
      'nettoyage haute pression Solenzara',
      'démoussage façade Corse',
      'cordiste Corse',
      'travaux hauteur Haute-Corse',
      'artisan cordiste 2B',
      'climatisation Haute-Corse',
      'installation climatisation Solenzara',
      'artisan Solenzara',
      'nettoyage toiture Corse',
      'nettoyage façade 2B',
      'devis artisan Haute-Corse',
    ],

    authors: [{ name: 'Igor Marchand — Corse Pro Services' }],
    creator: 'Igor Marchand',

    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      url: SITE_URL,
      siteName: 'Corse Pro Services',
      title: 'Corse Pro Services — Artisan BTP Haute-Corse | Solenzara',
      description:
        'Igor Marchand, artisan BTP certifié à Solenzara. Nettoyage haute pression, travaux cordiste, climatisation. Toute la Haute-Corse (2B). Devis gratuit.',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Corse Pro Services — Artisan BTP Haute-Corse, Igor Marchand, Solenzara',
          type: 'image/png',
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: 'Corse Pro Services — Artisan BTP Haute-Corse',
      description:
        'Nettoyage haute pression, travaux cordiste, climatisation à Solenzara (Haute-Corse 2B). Devis gratuit.',
      images: ['/opengraph-image'],
    },

    // noindex quand admin est connecté (interface d'édition non destinée à être indexée)
    robots: isAdmin ? { index: false, follow: false } : baseRobots,

    alternates: {
      canonical: SITE_URL,
    },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await auth()
  const isAdmin = session?.user?.isAdmin ?? false

  return (
    <html lang="fr">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased${isAdmin ? ' admin-mode' : ''}`}
      >
        {/* Lien d'évitement clavier (WCAG 2.4.1) — visible au focus */}
        <a href="#main-content" className="skip-to-content">
          Aller au contenu principal
        </a>

        <AdminBar />
        <QueryProvider>{children}</QueryProvider>
        {/* JSON-LD Schema.org LocalBusiness */}
        <JsonLdSchema />
      </body>
    </html>
  )
}
