import { z } from 'zod'

export const realizationSchema = z.object({
  title: z.string().min(1, 'Titre requis').max(200, 'Titre trop long'),
  description: z.string().min(1, 'Description requise').max(2000, 'Description trop longue'),
  category: z.enum(['nettoyage_vapeur', 'cordiste', 'climatisation', 'facades']),
  is_pro: z.boolean(),
  display_order: z.number().int(),
})

export const realizationUpdateSchema = realizationSchema.partial()

export type RealizationInput = z.infer<typeof realizationSchema>
export type RealizationUpdateInput = z.infer<typeof realizationUpdateSchema>
