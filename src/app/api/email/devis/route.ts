import { type NextRequest } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

// Origines autorisées (CSRF : rejeter toute requête cross-site)
const ALLOWED_ORIGINS = [
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corseproservices.fr',
  'http://localhost:3000',
  'http://localhost:3001',
]

const PRESTATION_LABELS: Record<string, string> = {
  nettoyage_vapeur: 'Nettoyage vapeur / haute pression',
  cordiste: 'Travaux cordiste / en hauteur',
  climatisation: 'Climatisation',
  facades: 'Ravalement de façades',
  autre: 'Autre',
}

const devisBodySchema = z.object({
  prenom: z.string().min(1).max(100),
  nom: z.string().min(1).max(100),
  telephone: z.string().min(8).max(20),
  email: z.string().email(),
  prestation: z.string().optional(),
  message: z.string().max(2000).optional(),
  // Honeypot — doit être vide. Rempli = bot.
  website: z.string().max(0, 'Bot détecté').optional(),
})

/**
 * POST /api/email/devis
 * Reçoit une demande de devis et envoie deux emails via Resend :
 * 1. Notification à Igor (ADMIN_EMAIL) avec toutes les infos
 * 2. Confirmation au visiteur
 *
 * Protections :
 * 1. Vérification de l'Origin (CSRF — rejette les requêtes cross-site)
 * 2. Honeypot côté serveur (champ "website" doit être vide)
 * 3. Validation Zod des champs obligatoires
 */
export async function POST(request: NextRequest) {
  // --- 1. Protection CSRF : vérifier l'Origin ---
  const origin = request.headers.get('origin') ?? ''
  if (!ALLOWED_ORIGINS.includes(origin)) {
    return Response.json(
      { error: 'Origine non autorisée', code: 'FORBIDDEN_ORIGIN' },
      { status: 403 }
    )
  }

  // --- 2. Parser et valider le corps ---
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'Corps de requête invalide', code: 'INVALID_BODY' },
      { status: 400 }
    )
  }

  const parsed = devisBodySchema.safeParse(body)

  // Honeypot rempli → faux succès silencieux (ne pas alerter le bot)
  if (!parsed.success && parsed.error.issues.some((i) => i.message === 'Bot détecté')) {
    return Response.json({ data: { sent: true } })
  }

  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? 'Données invalides', code: 'VALIDATION_ERROR' },
      { status: 422 }
    )
  }

  const { prenom, nom, telephone, email, prestation, message } = parsed.data

  // --- 3. Vérifier la configuration Resend ---
  const resendApiKey = process.env.RESEND_API_KEY
  const adminEmail = process.env.ADMIN_EMAIL

  if (!resendApiKey) {
    console.error('[POST /api/email/devis] RESEND_API_KEY non configurée')
    return Response.json(
      { error: 'Service email non configuré', code: 'EMAIL_NOT_CONFIGURED' },
      { status: 503 }
    )
  }

  if (!adminEmail) {
    console.error('[POST /api/email/devis] ADMIN_EMAIL non configurée')
    return Response.json(
      { error: 'Destinataire admin non configuré', code: 'EMAIL_NOT_CONFIGURED' },
      { status: 503 }
    )
  }

  const resend = new Resend(resendApiKey)
  const prestationLabel = prestation ? (PRESTATION_LABELS[prestation] ?? prestation) : 'Non précisée'
  const fullName = `${prenom} ${nom}`
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corseproservices.fr'

  // --- 4. Envoyer les deux emails en parallèle ---
  try {
    await Promise.all([
      // Email 1 : notification à Igor
      resend.emails.send({
        from: 'Corse Pro Services <devis@corseproservices.fr>',
        to: adminEmail,
        subject: `Nouvelle demande de devis — ${fullName}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1B2D4F;">
            <div style="background: #1B2D4F; padding: 24px 32px; border-radius: 8px 8px 0 0;">
              <h1 style="color: #F5C000; margin: 0; font-size: 20px;">Nouvelle demande de devis</h1>
              <p style="color: #fff; margin: 4px 0 0; font-size: 14px;">Corse Pro Services</p>
            </div>
            <div style="background: #f9f9f9; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; width: 40%; color: #6b7280; font-size: 14px; vertical-align: top;">Nom complet</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: 600; font-size: 14px; vertical-align: top;">${fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; vertical-align: top;">Téléphone</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: 600; font-size: 14px; vertical-align: top;">
                    <a href="tel:${telephone}" style="color: #1B2D4F; text-decoration: none;">${telephone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; vertical-align: top;">Email</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; vertical-align: top;">
                    <a href="mailto:${email}" style="color: #1B2D4F;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; vertical-align: top;">Prestation</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; vertical-align: top;">${prestationLabel}</td>
                </tr>
                ${
                  message
                    ? `<tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; vertical-align: top;">Message</td>
                  <td style="padding: 10px 0; font-size: 14px; vertical-align: top; white-space: pre-wrap;">${message}</td>
                </tr>`
                    : ''
                }
              </table>
              <div style="margin-top: 24px; text-align: center;">
                <a href="tel:${telephone}" style="display: inline-block; background: #F5C000; color: #1B2D4F; font-weight: 700; padding: 12px 28px; border-radius: 9999px; text-decoration: none; font-size: 15px;">
                  Appeler ${prenom}
                </a>
              </div>
            </div>
            <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 16px;">
              Corse Pro Services · Solenzara, Haute-Corse (2B) · <a href="${siteUrl}" style="color: #9ca3af;">${siteUrl}</a>
            </p>
          </div>
        `,
      }),

      // Email 2 : confirmation au visiteur
      resend.emails.send({
        from: 'Igor Marchand — Corse Pro Services <devis@corseproservices.fr>',
        to: email,
        subject: 'Votre demande de devis a bien été reçue',
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1B2D4F;">
            <div style="background: #1B2D4F; padding: 24px 32px; border-radius: 8px 8px 0 0;">
              <h1 style="color: #F5C000; margin: 0; font-size: 20px;">Corse Pro Services</h1>
              <p style="color: #fff; margin: 4px 0 0; font-size: 14px;">Artisan BTP — Solenzara, Haute-Corse</p>
            </div>
            <div style="background: #f9f9f9; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
              <p style="font-size: 16px; margin: 0 0 16px;">Bonjour ${prenom},</p>
              <p style="font-size: 15px; line-height: 1.6; margin: 0 0 16px;">
                J'ai bien reçu votre demande de devis pour <strong>${prestationLabel.toLowerCase()}</strong>.
              </p>
              <p style="font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
                Je vous recontacte dans les plus brefs délais — en général dans la journée ou le lendemain matin.
              </p>
              <div style="background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
                <p style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Votre contact :</p>
                <p style="margin: 0; font-weight: 700; font-size: 15px;">Igor Marchand</p>
                <p style="margin: 4px 0 0; font-size: 14px;">
                  <a href="tel:+33600000000" style="color: #1B2D4F;">06 00 00 00 00</a>
                </p>
              </div>
              <p style="font-size: 14px; color: #6b7280; margin: 0;">
                À bientôt,<br />
                <strong style="color: #1B2D4F;">Igor Marchand</strong><br />
                Artisan BTP certifié — Corse Pro Services
              </p>
            </div>
            <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 16px;">
              Corse Pro Services · Solenzara, Haute-Corse (2B) · <a href="${siteUrl}" style="color: #9ca3af;">${siteUrl}</a>
            </p>
          </div>
        `,
      }),
    ])

    return Response.json({ data: { sent: true } }, { status: 200 })
  } catch (err) {
    console.error('[POST /api/email/devis] Erreur Resend', err)
    return Response.json(
      { error: "Erreur lors de l'envoi de l'email. Veuillez réessayer.", code: 'EMAIL_SEND_ERROR' },
      { status: 500 }
    )
  }
}
