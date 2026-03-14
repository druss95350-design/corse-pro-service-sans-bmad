import { drizzle } from 'drizzle-orm/better-sqlite3'
import Database from 'better-sqlite3'
import * as schema from '@/db/schema'

// Source unique d'acces a la BDD SQLite — ne jamais importer better-sqlite3 directement
const sqlite = new Database('./db.sqlite')

// Active WAL pour de meilleures performances en lecture concurrente
sqlite.pragma('journal_mode = WAL')

export const db = drizzle(sqlite, { schema })
