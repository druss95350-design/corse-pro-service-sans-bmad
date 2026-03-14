'use client'

import { open } from '@/lib/devis-dialog-store'

interface DevisDialogTriggerProps {
  children: React.ReactNode
  className?: string
}

/**
 * Bouton générique pour ouvrir le DevisDialog.
 * Utilisé dans HeroSection, CordistSection, Navbar, etc.
 */
export default function DevisDialogTrigger({ children, className }: DevisDialogTriggerProps) {
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  )
}
