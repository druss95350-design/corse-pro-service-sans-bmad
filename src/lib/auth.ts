import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'

export const { handlers, auth, signIn, signOut } = NextAuth({
  // Nécessaire pour le dev local (pas de HTTPS)
  trustHost: true,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    session({ session, token }) {
      // isAdmin : vrai uniquement si l'email correspond à ADMIN_EMAIL
      session.user.isAdmin =
        !!token.email &&
        token.email === process.env.ADMIN_EMAIL
      return session
    },
  },
  pages: {
    // Page de connexion : on redirige directement vers Google, pas de page custom
    signIn: '/',
  },
})
