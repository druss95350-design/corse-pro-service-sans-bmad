import { db } from '@/lib/db'
import { realizations, realizationPhotos } from '@/db/schema'
import { eq, asc } from 'drizzle-orm'
import { realizationUpdateSchema } from '@/lib/schemas/realization'
import { promises as fs } from 'fs'
import path from 'path'

/**
 * GET /api/content/realizations/[id]
 * Retourne une réalisation avec ses photos.
 * Public.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const numId = Number(id)

  if (isNaN(numId)) {
    return Response.json({ error: 'ID invalide', code: 'INVALID_ID' }, { status: 400 })
  }

  try {
    const [row] = await db
      .select()
      .from(realizations)
      .where(eq(realizations.id, numId))

    if (!row) {
      return Response.json({ error: 'Non trouvé', code: 'NOT_FOUND' }, { status: 404 })
    }

    const photos = await db
      .select()
      .from(realizationPhotos)
      .where(eq(realizationPhotos.realization_id, numId))
      .orderBy(asc(realizationPhotos.display_order))

    return Response.json({ data: { ...row, photos } })
  } catch (err) {
    console.error('[GET /api/content/realizations/[id]]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}

/**
 * PUT /api/content/realizations/[id]
 * Modifie une réalisation.
 * Protégé par proxy.ts.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const numId = Number(id)

  if (isNaN(numId)) {
    return Response.json({ error: 'ID invalide', code: 'INVALID_ID' }, { status: 400 })
  }

  try {
    const body = await request.json()
    const parsed = realizationUpdateSchema.safeParse(body)

    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? 'Données invalides', code: 'VALIDATION_ERROR' },
        { status: 422 }
      )
    }

    const [updated] = await db
      .update(realizations)
      .set(parsed.data)
      .where(eq(realizations.id, numId))
      .returning()

    if (!updated) {
      return Response.json({ error: 'Non trouvé', code: 'NOT_FOUND' }, { status: 404 })
    }

    return Response.json({ data: updated })
  } catch (err) {
    console.error('[PUT /api/content/realizations/[id]]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}

/**
 * DELETE /api/content/realizations/[id]
 * Supprime une réalisation et ses photos (cascade BDD + fichiers).
 * Protégé par proxy.ts.
 */
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const numId = Number(id)

  if (isNaN(numId)) {
    return Response.json({ error: 'ID invalide', code: 'INVALID_ID' }, { status: 400 })
  }

  try {
    // Récupérer les photos pour supprimer les fichiers
    const photos = await db
      .select()
      .from(realizationPhotos)
      .where(eq(realizationPhotos.realization_id, numId))

    // Supprimer la réalisation (cascade supprime les photos en BDD)
    const [deleted] = await db
      .delete(realizations)
      .where(eq(realizations.id, numId))
      .returning()

    if (!deleted) {
      return Response.json({ error: 'Non trouvé', code: 'NOT_FOUND' }, { status: 404 })
    }

    // Supprimer les fichiers image (best-effort — ne bloque pas si manquant)
    for (const photo of photos) {
      const filePath = path.join(process.cwd(), 'public', photo.photo_path)
      await fs.unlink(filePath).catch(() => null)
    }

    return new Response(null, { status: 204 })
  } catch (err) {
    console.error('[DELETE /api/content/realizations/[id]]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}
