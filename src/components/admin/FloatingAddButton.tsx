'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import RealizationModal from './RealizationModal'

/**
 * FloatingAddButton — Client Component
 * Bouton flottant (FAB) visible uniquement en admin-mode (CSS admin-mode).
 * Ouvre le modal d'ajout de réalisation.
 */
export default function FloatingAddButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Visible uniquement en admin-mode via CSS globals.css */}
      <div className="admin-only fixed bottom-6 right-6 z-50">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold shadow-lg transition hover:bg-brand-gold/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
          aria-label="Ajouter une réalisation"
          title="Ajouter une réalisation"
        >
          <Plus size={24} className="text-brand-navy" aria-hidden="true" />
        </button>
      </div>

      <RealizationModal
        mode="create"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  )
}
