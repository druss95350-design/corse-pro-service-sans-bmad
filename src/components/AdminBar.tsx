import { auth, signIn, signOut } from '@/lib/auth'

/**
 * AdminBar — Server Component
 *
 * Règles d'affichage :
 *   Non connecté    → petit bouton "Connexion admin" (bas droite, discret)
 *   Connecté admin  → barre admin en haut + bouton déconnexion
 *   Connecté non-admin → rien (visiteur connecté avec un autre compte Google)
 *
 * Les Server Actions inline permettent le signIn/signOut sans Client Component.
 */
export default async function AdminBar() {
  const session = await auth()

  // ── Non connecté ─────────────────────────────────────────────────────────
  if (!session?.user) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <form
          action={async () => {
            'use server'
            await signIn('google', { redirectTo: '/' })
          }}
        >
          <button
            type="submit"
            className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs text-gray-500 shadow-md transition hover:text-gray-900"
          >
            Connexion admin
          </button>
        </form>
      </div>
    )
  }

  // ── Connecté mais pas admin → invisible ───────────────────────────────────
  if (!session.user.isAdmin) return null

  // ── Connecté admin → barre de contrôle ───────────────────────────────────
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-gray-900 px-4 py-2 text-sm text-white shadow-lg">
      <div className="flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
        <span className="font-medium">Mode Édition activé</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-gray-400">{session.user.email}</span>
        <form
          action={async () => {
            'use server'
            await signOut({ redirectTo: '/' })
          }}
        >
          <button
            type="submit"
            className="rounded bg-gray-700 px-3 py-1 text-xs transition hover:bg-gray-600"
          >
            Déconnexion
          </button>
        </form>
      </div>
    </div>
  )
}
