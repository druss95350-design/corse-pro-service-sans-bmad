import { db } from '@/lib/db'
import { siteContent } from '@/db/schema'
import { eq, sql } from 'drizzle-orm'
import { siteContentUpdateSchema } from '@/lib/schemas/site-content'

/**
 * GET /api/content/site-content
 * Retourne tout le contenu site sous forme d'objet clé-valeur.
 * Public.
 */
export async function GET() {
  try {
    const rows = await db.select().from(siteContent)
    const data = Object.fromEntries(rows.map((r) => [r.key, r.value]))
    return Response.json({ data })
  } catch (err) {
    console.error('[GET /api/content/site-content]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}

/**
 * PUT /api/content/site-content
 * Met à jour une entrée par clé (upsert).
 * Protégé par proxy.ts.
 */
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const parsed = siteContentUpdateSchema.safeParse(body)

    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? 'Données invalides', code: 'VALIDATION_ERROR' },
        { status: 422 }
      )
    }

    const { key, value } = parsed.data

    // Upsert : update si existe, insert sinon
    const [updated] = await db
      .insert(siteContent)
      .values({
        key,
        value,
        updated_at: sql`(datetime('now'))`,
      })
      .onConflictDoUpdate({
        target: siteContent.key,
        set: {
          value,
          updated_at: sql`(datetime('now'))`,
        },
      })
      .returning()

    return Response.json({ data: updated })
  } catch (err) {
    console.error('[PUT /api/content/site-content]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}
