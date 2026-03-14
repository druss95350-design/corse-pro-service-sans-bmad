import type {
  realizations,
  realizationPhotos,
  siteContent,
  testimonials,
  certifications,
} from '@/db/schema'

// --- API wrappers ---

export interface ApiResponse<T> {
  data: T
}

export interface ApiError {
  error: string
  code: string
}

// --- Row types (inferred from Drizzle schema) ---

export type RealizationRow = typeof realizations.$inferSelect
export type NewRealization = typeof realizations.$inferInsert

export type RealizationPhotoRow = typeof realizationPhotos.$inferSelect
export type NewRealizationPhoto = typeof realizationPhotos.$inferInsert

export type SiteContentRow = typeof siteContent.$inferSelect
export type NewSiteContent = typeof siteContent.$inferInsert

export type TestimonialRow = typeof testimonials.$inferSelect
export type NewTestimonial = typeof testimonials.$inferInsert

export type CertificationRow = typeof certifications.$inferSelect
export type NewCertification = typeof certifications.$inferInsert

// --- Domain types ---

export type RealizationCategory =
  | 'nettoyage_vapeur'
  | 'cordiste'
  | 'climatisation'
  | 'facades'

// Realisation avec ses photos (jointure)
export interface RealizationWithPhotos extends RealizationRow {
  photos: RealizationPhotoRow[]
}
