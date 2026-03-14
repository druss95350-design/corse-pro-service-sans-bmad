import type { NextConfig } from 'next'

/**
 * Headers de sécurité HTTP appliqués à toutes les routes.
 *
 * CSP : pragmatique pour Next.js App Router (unsafe-inline nécessaire pour
 * l'hydratation et le JSON-LD). Une CSP nonce-based pourrait être envisagée
 * post-MEP pour renforcer davantage.
 */
const SECURITY_HEADERS = [
  // Empêche le clickjacking (framing du site dans un iframe)
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // Empêche le MIME-sniffing
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // Référent limité aux origines strictes
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // Permissions API — désactive les fonctionnalités non utilisées
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  // Content Security Policy
  // - unsafe-inline scripts : requis par Next.js pour l'hydratation
  // - unsafe-inline styles : requis par Tailwind CSS + shadcn/ui
  // - accounts.google.com : OAuth Google (NextAuth)
  // - blob: + data: : prévisualisation photos admin (URL.createObjectURL)
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://accounts.google.com https://oauth2.googleapis.com",
      "frame-src https://accounts.google.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      // frame-ancestors remplace X-Frame-Options pour les navigateurs modernes
      "frame-ancestors 'none'",
    ].join('; '),
  },
]

const nextConfig: NextConfig = {
  // Supprime le header X-Powered-By (fingerprinting)
  poweredByHeader: false,

  async headers() {
    return [
      {
        // Appliqué à toutes les routes
        source: '/(.*)',
        headers: SECURITY_HEADERS,
      },
    ]
  },
}

export default nextConfig
