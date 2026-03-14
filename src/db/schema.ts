import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

// --- Realisations ---

export const realizations = sqliteTable('realizations', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  // 'nettoyage_vapeur' | 'cordiste' | 'climatisation' | 'facades'
  category: text('category').notNull(),
  is_pro: integer('is_pro', { mode: 'boolean' }).notNull().default(false),
  display_order: integer('display_order').notNull().default(0),
  created_at: text('created_at').notNull().default(sql`(datetime('now'))`),
})

// Photos liees a une realisation (plusieurs photos par realisation possible)
export const realizationPhotos = sqliteTable('realization_photos', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  realization_id: integer('realization_id')
    .notNull()
    .references(() => realizations.id, { onDelete: 'cascade' }),
  photo_path: text('photo_path').notNull(),
  is_cover: integer('is_cover', { mode: 'boolean' }).notNull().default(false),
  display_order: integer('display_order').notNull().default(0),
})

// --- Contenu site (key-value) ---

export const siteContent = sqliteTable('site_content', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  updated_at: text('updated_at').notNull().default(sql`(datetime('now'))`),
})

// --- Temoignages clients ---

export const testimonials = sqliteTable('testimonials', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  author_name: text('author_name').notNull(),
  content: text('content').notNull(),
  rating: integer('rating').notNull().default(5),
  context: text('context'),
  display_order: integer('display_order').notNull().default(0),
  is_visible: integer('is_visible', { mode: 'boolean' }).notNull().default(true),
  created_at: text('created_at').notNull().default(sql`(datetime('now'))`),
})

// --- Certifications ---

export const certifications = sqliteTable('certifications', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  issuer: text('issuer'),
  year: integer('year'),
  display_order: integer('display_order').notNull().default(0),
})
