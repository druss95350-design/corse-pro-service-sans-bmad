import { z } from 'zod'

export const siteContentUpdateSchema = z.object({
  key: z.string().min(1, 'Clé requise').max(100),
  value: z.string().max(5000, 'Valeur trop longue'),
})

export type SiteContentUpdate = z.infer<typeof siteContentUpdateSchema>
