import NavbarClient from './NavbarClient'

/**
 * Navbar — Server Component
 * Délègue toute l'interactivité à NavbarClient (scroll, hamburger, devis).
 */
export default function Navbar() {
  return <NavbarClient />
}
