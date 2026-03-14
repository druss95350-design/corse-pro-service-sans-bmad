import { db } from '@/lib/db'
import { realizations, realizationPhotos } from '@/db/schema'
import { eq, asc } from 'drizzle-orm'
import { promises as fs } from 'fs'
import path from 'path'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

/**
 * POST /api/content/realizations/[id]/photos
 * Upload une photo pour une réalisation.
 * Protégé par proxy.ts.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const numId = Number(id)

  if (isNaN(numId)) {
    return Response.json({ error: 'ID invalide', code: 'INVALID_ID' }, { status: 400 })
  }

  try {
    // Vérifier que la réalisation existe
    const [realization] = await db
      .select({ id: realizations.id })
      .from(realizations)
      .where(eq(realizations.id, numId))

    if (!realization) {
      return Response.json({ error: 'Réalisation non trouvée', code: 'NOT_FOUND' }, { status: 404 })
    }

    const formData = await request.formData()
    const file = formData.get('photo')

    if (!(file instanceof File)) {
      return Response.json({ error: 'Fichier requis', code: 'FILE_REQUIRED' }, { status: 400 })
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return Response.json(
        { error: 'Format non supporté (JPEG, PNG, WebP, GIF)', code: 'INVALID_TYPE' },
        { status: 400 }
      )
    }

    if (file.size > MAX_SIZE_BYTES) {
      return Response.json(
        { error: 'Fichier trop lourd (max 10 Mo)', code: 'FILE_TOO_LARGE' },
        { status: 400 }
      )
    }

    // Générer un nom de fichier unique
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
    const filename = `${crypto.randomUUID()}.${ext}`
    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    const filePath = path.join(uploadDir, filename)

    // Créer le dossier si nécessaire
    await fs.mkdir(uploadDir, { recursive: true })

    const buffer = Buffer.from(await file.arrayBuffer())
    await fs.writeFile(filePath, buffer)

    const photoPath = `/uploads/${filename}`

    // Vérifier s'il y a déjà des photos pour définir is_cover
    const existingPhotos = await db
      .select({ id: realizationPhotos.id })
      .from(realizationPhotos)
      .where(eq(realizationPhotos.realization_id, numId))

    const isCover = existingPhotos.length === 0

    // Calculer display_order
    const allPhotos = await db
      .select({ display_order: realizationPhotos.display_order })
      .from(realizationPhotos)
      .where(eq(realizationPhotos.realization_id, numId))
      .orderBy(asc(realizationPhotos.display_order))

    const maxOrder = allPhotos.length > 0
      ? Math.max(...allPhotos.map((p) => p.display_order))
      : -1

    const [created] = await db
      .insert(realizationPhotos)
      .values({
        realization_id: numId,
        photo_path: photoPath,
        is_cover: isCover,
        display_order: maxOrder + 1,
      })
      .returning()

    return Response.json({ data: created }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/content/realizations/[id]/photos]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}

/**
 * GET /api/content/realizations/[id]/photos
 * Liste les photos d'une réalisation.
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
    const photos = await db
      .select()
      .from(realizationPhotos)
      .where(eq(realizationPhotos.realization_id, numId))
      .orderBy(asc(realizationPhotos.display_order))

    return Response.json({ data: photos })
  } catch (err) {
    console.error('[GET /api/content/realizations/[id]/photos]', err)
    return Response.json({ error: 'Erreur serveur', code: 'INTERNAL_ERROR' }, { status: 500 })
  }
}
