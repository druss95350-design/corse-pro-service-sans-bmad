import { db } from '@/lib/db'
import { realizations, realizationPhotos } from '@/db/schema'
import { asc, eq } from 'drizzle-orm'
import { realizationSchema } from '@/lib/schemas/realization'

/**
 * GET /api/content/realizations
 * Retourne toutes les réalisations avec leurs photos.
 * Public — pas de vérification auth.
 */
export async function GET() {
  try {
    const rows = await db
      .select()
      .from(realizations)
      .orderBy(asc(realizations.display_order), asc(realizations.id))

    // Charger toutes les photos en une seule requête
    const photos = await db
      .select()
      .from(realizationPhotos)
      .orderBy(asc(realizationPhotos.display_order))

    const photosByRealizationId = photos.reduce<
      Record<number, (typeof realizationPhotos.$inferSelect)[]>
    >((acc, photo) => {
      if (!acc[photo.realization_id]) acc[photo.realization_id] = []
      acc[photo.realization_id].push(photo)
      return acc
    }, {})

    const data = rows.map((r) => ({
      ...r,
      photos: photosByRealizationId[r.id] ?? [],
    }))

    return Response.json({ data })
  } catch (err) {
    console.error('[GET /api/content/realizations]', err)
    return Response.json(
      { error: 'Erreur serveur', code: 'INTERNAL_ERROR' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/content/realizations
 * Crée une nouvelle réalisation.
 * Protégé par proxy.ts (isAdmin requis).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = realizationSchema.safeParse(body)

    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? 'Données invalides', code: 'VALIDATION_ERROR' },
        { status: 422 }
      )
    }

    // Calculer le display_order max
    const existing = await db
      .select({ display_order: realizations.display_order })
      .from(realizations)
      .orderBy(asc(realizations.display_order))

    const maxOrder = existing.length > 0
      ? Math.max(...existing.map((r) => r.display_order))
      : -1

    const [created] = await db
      .insert(realizations)
      .values({
        ...parsed.data,
        display_order: parsed.data.display_order ?? maxOrder + 1,
      })
      .returning()

    return Response.json({ data: created }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/content/realizations]', err)
    return Response.json(
      { error: 'Erreur serveur', code: 'INTERNAL_ERROR' },
      { status: 500 }
    )
  }
}
