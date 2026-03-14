import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

/**
 * Middleware de sécurité — protège les mutations sur /api/content/*
 * Les GET restent publics (lecture du site par les visiteurs).
 * Les POST/PUT/PATCH/DELETE exigent session.user.isAdmin = true.
 *
 * Note : ce fichier NE doit PAS importer better-sqlite3 (incompatible Edge Runtime).
 */
export default auth((req) => {
  const { pathname } = req.nextUrl
  const isMutation = !['GET', 'HEAD', 'OPTIONS'].includes(req.method)

  if (pathname.startsWith('/api/content/') && isMutation) {
    if (!req.auth?.user?.isAdmin) {
      return NextResponse.json(
        { error: 'Non autorisé', code: 'UNAUTHORIZED' },
        { status: 401 }
      )
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/api/content/:path*'],
}
