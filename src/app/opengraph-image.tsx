import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const contentType = 'image/png'
export const size = { width: 1200, height: 630 }
export const alt = 'Corse Pro Services — Artisan BTP Haute-Corse, Igor Marchand, Solenzara'

/**
 * Génération automatique de l'image Open Graph (1200×630).
 * Next.js sert cette image à /opengraph-image et la référence dans les meta OG.
 * Utilise Satori (Edge-compatible, pas de Node.js requis).
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#1B2D4F',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 80px',
          position: 'relative',
        }}
      >
        {/* Décorations géométriques */}
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: '#243D66',
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -60,
            left: -60,
            width: 260,
            height: 260,
            borderRadius: '50%',
            background: '#F5C000',
            opacity: 0.08,
          }}
        />

        {/* Badge zone géo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(245,192,0,0.12)',
            border: '1.5px solid rgba(245,192,0,0.35)',
            borderRadius: 50,
            padding: '10px 28px',
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#F5C000',
            }}
          />
          <span
            style={{
              color: '#F5C000',
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            Solenzara · Haute-Corse 2B
          </span>
        </div>

        {/* Titre principal */}
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 72,
            fontWeight: 800,
            textAlign: 'center',
            lineHeight: 1.05,
            letterSpacing: -1,
          }}
        >
          Corse Pro Services
        </div>

        {/* Sous-titre spécialités */}
        <div
          style={{
            color: '#94A3B8',
            fontSize: 30,
            textAlign: 'center',
            marginTop: 20,
            letterSpacing: 0.5,
          }}
        >
          Nettoyage vapeur · Travaux cordiste · Climatisation
        </div>

        {/* CTA badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginTop: 44,
            background: '#F5C000',
            borderRadius: 50,
            padding: '14px 40px',
          }}
        >
          <span
            style={{
              color: '#1B2D4F',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Artisan certifié — Devis gratuit sous 24h
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
