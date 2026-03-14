import { db } from '@/lib/db'
import { realizationPhotos } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { promises as fs } from 'fs'
import path from 'path'

/**
 * DELETE /api/content/realizations/[id]/photos/[photoId]
 * Supprime une photo (BDD + fichier).
 * Protégé par proxy.ts.
 */
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; photoId: string }> }
) {
  const { id, photoId } = await params
  const numId = Number(id)
  const numPhotoId = Number(photoId)

  if (isNaN(numId) || isNaN(numPhotoId)) {
    return Response.json({ error: 'ID invalide', code: 'INVALID_ID' }, { status: 400 })
  }

  try {
    const [deleted] = await db
      .delete(realizationPhotos)
      .where(
        and(
          eq(realizationPhotos.id, numPhotoId),
          eq(realizationPhotos.realization_id, numId)
        )
      )
      .returning()

    if (!deleted) {
      return Response.json({ error: 'Photo non trouvée', code: 'NOT_FOUND' }, { status: 404 })
    }

    // Supprimer le fichier (best-effort)
    const filePath = path.join(process.cwd(), 'public', deleted.photo_path)
    await fs.unlink(filePath).catch(() => null)

    return new Response(null, { status: 204 })
  } catch (err) {
    console.error('[DELETE /api/content/realizations/[id]/photos/[photoId]]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}

/**
 * PUT /api/content/realizations/[id]/photos/[photoId]
 * Définit une photo comme couverture (is_cover = true, reset les autres).
 * Protégé par proxy.ts.
 */
export async function PUT(
  _request: Request,
  { params }: { params: Promise<{ id: string; photoId: string }> }
) {
  const { id, photoId } = await params
  const numId = Number(id)
  const numPhotoId = Number(photoId)

  if (isNaN(numId) || isNaN(numPhotoId)) {
    return Response.json({ error: 'ID invalide', code: 'INVALID_ID' }, { status: 400 })
  }

  try {
    // Désactiver toutes les covers pour cette réalisation
    await db
      .update(realizationPhotos)
      .set({ is_cover: false })
      .where(eq(realizationPhotos.realization_id, numId))

    // Définir la nouvelle cover
    const [updated] = await db
      .update(realizationPhotos)
      .set({ is_cover: true })
      .where(
        and(
          eq(realizationPhotos.id, numPhotoId),
          eq(realizationPhotos.realization_id, numId)
        )
      )
      .returning()

    if (!updated) {
      return Response.json({ error: 'Photo non trouvée', code: 'NOT_FOUND' }, { status: 404 })
    }

    return Response.json({ data: updated })
  } catch (err) {
    console.error('[PUT /api/content/realizations/[id]/photos/[photoId]]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}
