import { handlers } from '@/lib/auth'

// Route handler NextAuth v5 — GET gère le redirect OAuth, POST gère le callback
export const { GET, POST } = handlers
