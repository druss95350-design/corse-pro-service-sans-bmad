import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corseproservices.fr'

/**
 * robots.ts — Généré automatiquement par Next.js à /robots.txt
 *
 * Règles :
 * - Autoriser le crawl de toutes les pages publiques (/, /mentions-legales)
 * - Interdire les routes API (données brutes, pas utiles pour les crawlers)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
