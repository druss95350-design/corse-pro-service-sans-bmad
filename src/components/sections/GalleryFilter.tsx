'use client'

import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Trash2, ImageIcon, Loader2, AlertTriangle } from 'lucide-react'
import RealizationCard from './RealizationCard'
import RealizationModal from '@/components/admin/RealizationModal'
import PhotoManager from '@/components/admin/PhotoManager'
import type { RealizationRow } from '@/types'

interface GalleryFilterProps {
  realizations: RealizationRow[]
  isAdmin?: boolean
}

const FILTERS = [
  { value: 'all', label: 'Tout voir' },
  { value: 'nettoyage_vapeur', label: 'Nettoyage vapeur' },
  { value: 'cordiste', label: 'Travaux cordiste' },
  { value: 'climatisation', label: 'Climatisation' },
  { value: 'facades', label: 'Façades' },
]

/**
 * GalleryFilter — Client Component
 * Filtre les réalisations par catégorie.
 * En admin-mode : charge les données fraîches via TanStack Query,
 * affiche les contrôles CRUD (éditer, supprimer, gérer photos).
 */
export default function GalleryFilter({
  realizations: initialData,
  isAdmin = false,
}: GalleryFilterProps) {
  const queryClient = useQueryClient()
  const [activeFilter, setActiveFilter] = useState('all')
  const [editTarget, setEditTarget] = useState<RealizationRow | null>(null)
  const [photoTarget, setPhotoTarget] = useState<RealizationRow | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  // En admin-mode : charger les données fraîches côté client pour refléter les mutations
  const { data: adminData } = useQuery({
    queryKey: ['realizations'],
    queryFn: async () => {
      const res = await fetch('/api/content/realizations')
      if (!res.ok) throw new Error('Chargement échoué')
      const json = await res.json()
      return json.data as RealizationRow[]
    },
    initialData: isAdmin ? initialData : undefined,
    enabled: isAdmin,
    staleTime: 0,
  })

  const realizations = isAdmin ? (adminData ?? initialData) : initialData

  // Mutation : supprimer une réalisation
  const { mutate: deleteRealization, isPending: isDeleting } = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/content/realizations/${id}`, { method: 'DELETE' })
      if (!res.ok && res.status !== 204) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? 'Suppression échouée')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['realizations'] })
      setDeleteConfirm(null)
    },
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10_000),
  })

  const filtered =
    activeFilter === 'all'
      ? realizations
      : realizations.filter((r) => r.category === activeFilter)

  return (
    <div>
      {/* Boutons filtre */}
      <div
        className="mb-8 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filtrer par catégorie"
      >
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            aria-pressed={activeFilter === filter.value}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter.value
                ? 'bg-brand-navy text-white shadow'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grille */}
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-gray-500">
          {isAdmin
            ? 'Aucune réalisation — utilisez le bouton + pour en ajouter une.'
            : 'Aucune réalisation dans cette catégorie.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((realization) => (
            <div key={realization.id} className="relative group/card">
              <RealizationCard realization={realization} />

              {/* Contrôles admin — visibles uniquement en admin-mode */}
              {isAdmin && (
                <div
                  className="absolute inset-0 flex items-start justify-end gap-1 p-2 opacity-0 transition-opacity group-hover/card:opacity-100"
                  aria-label="Actions admin"
                >
                  {/* Gérer les photos */}
                  <button
                    type="button"
                    onClick={() => setPhotoTarget(realization)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-brand-navy"
                    title="Gérer les photos"
                  >
                    <ImageIcon size={14} />
                  </button>

                  {/* Éditer */}
                  <button
                    type="button"
                    onClick={() => setEditTarget(realization)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-brand-gold"
                    title="Modifier la réalisation"
                  >
                    <Pencil size={14} />
                  </button>

                  {/* Supprimer */}
                  {deleteConfirm === realization.id ? (
                    <div className="flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 shadow-sm backdrop-blur-sm">
                      <AlertTriangle size={12} className="text-red-500" />
                      <span className="text-xs text-gray-700">Supprimer ?</span>
                      <button
                        type="button"
                        onClick={() => deleteRealization(realization.id)}
                        disabled={isDeleting}
                        className="ml-1 text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
                      >
                        {isDeleting ? <Loader2 size={11} className="animate-spin" /> : 'Oui'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirm(null)}
                        className="text-xs text-gray-400 hover:text-gray-600"
                      >
                        Non
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteConfirm(realization.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm backdrop-blur-sm transition hover:bg-red-50 hover:text-red-600"
                      title="Supprimer la réalisation"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal édition */}
      {editTarget && (
        <RealizationModal
          mode="edit"
          isOpen={Boolean(editTarget)}
          onClose={() => setEditTarget(null)}
          initial={editTarget}
        />
      )}

      {/* Gestionnaire de photos */}
      {photoTarget && (
        <PhotoManager
          realizationId={photoTarget.id}
          realizationTitle={photoTarget.title}
          isOpen={Boolean(photoTarget)}
          onClose={() => setPhotoTarget(null)}
        />
      )}
    </div>
  )
}
