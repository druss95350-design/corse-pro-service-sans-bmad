'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { open as openDevis } from '@/lib/devis-dialog-store'

const NAV_LINKS = [
  { href: '#specialites', label: 'Spécialités' },
  { href: '#realisations', label: 'Réalisations' },
  { href: '#avis', label: 'Avis clients' },
  { href: '#contact', label: 'Contact' },
]

/**
 * NavbarClient — Client Component
 * Gère le scroll (ombre navbar), le menu hamburger mobile, et le trigger devis.
 *
 * Accessibilité :
 * - aria-expanded + aria-controls sur le bouton hamburger
 * - Escape ferme le menu mobile
 * - Focus retourne au bouton hamburger à la fermeture du menu
 */
export default function NavbarClient() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fermeture du menu au Escape + gestion du scroll body
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // Bloquer le scroll body quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
    hamburgerRef.current?.focus()
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#accueil"
          className="flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
          aria-label="Corse Pro Services — Retour à l'accueil"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
            CPS
          </span>
          <span className="font-serif text-lg font-bold text-brand-navy leading-tight hidden sm:block">
            Corse Pro Services
          </span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-6 md:flex" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-gray-700 transition hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={openDevis}
            className="rounded-full bg-brand-gold px-5 py-2 text-sm font-semibold text-brand-navy transition hover:bg-brand-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
          >
            Devis gratuit
          </button>
        </div>

        {/* Hamburger mobile */}
        <button
          ref={hamburgerRef}
          type="button"
          className="flex items-center justify-center rounded-md p-2 text-gray-700 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Menu mobile overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 top-[57px] z-30 flex flex-col bg-white px-6 py-8 md:hidden"
        >
          <ul className="flex flex-col gap-6" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block text-xl font-semibold text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              closeMenu()
              openDevis()
            }}
            className="mt-10 rounded-full bg-brand-gold px-6 py-3 text-base font-semibold text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
          >
            Devis gratuit
          </button>
        </div>
      )}
    </nav>
  )
}
