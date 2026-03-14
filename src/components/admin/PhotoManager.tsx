'use client'

import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Upload, Trash2, Star, X, Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import type { RealizationPhotoRow } from '@/types'

interface PhotoManagerProps {
  realizationId: number
  realizationTitle: string
  isOpen: boolean
  onClose: () => void
}

/**
 * PhotoManager — Client Component
 * Gestion des photos d'une réalisation (ajouter, supprimer, définir cover).
 * Utilise TanStack Query pour le chargement et les mutations.
 */
export default function PhotoManager({
  realizationId,
  realizationTitle,
  isOpen,
  onClose,
}: PhotoManagerProps) {
  const queryClient = useQueryClient()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const queryKey = ['photos', realizationId]

  // Charger les photos
  const { data: photos = [], isLoading } = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await fetch(`/api/content/realizations/${realizationId}/photos`)
      const json = await res.json()
      return json.data as RealizationPhotoRow[]
    },
    enabled: isOpen,
  })

  // Mutation : uploader une photo
  const { mutate: uploadPhoto, isPending: isUploading } = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append('photo', file)
      const res = await fetch(`/api/content/realizations/${realizationId}/photos`, {
        method: 'POST',
        body: formData,
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? 'Erreur upload')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      queryClient.invalidateQueries({ queryKey: ['realizations'] })
      setUploadError(null)
    },
    onError: (err: Error) => setUploadError(err.message),
    retry: 2,
  })

  // Mutation : supprimer une photo
  const { mutate: deletePhoto } = useMutation({
    mutationFn: async (photoId: number) => {
      const res = await fetch(
        `/api/content/realizations/${realizationId}/photos/${photoId}`,
        { method: 'DELETE' }
      )
      if (!res.ok && res.status !== 204) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? 'Erreur suppression')
      }
    },
    onMutate: (photoId) => setDeletingId(photoId),
    onSettled: () => setDeletingId(null),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      queryClient.invalidateQueries({ queryKey: ['realizations'] })
    },
    retry: 2,
  })

  // Mutation : définir la cover
  const { mutate: setCover } = useMutation({
    mutationFn: async (photoId: number) => {
      const res = await fetch(
        `/api/content/realizations/${realizationId}/photos/${photoId}`,
        { method: 'PUT' }
      )
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? 'Erreur mise à jour')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      queryClient.invalidateQueries({ queryKey: ['realizations'] })
    },
    retry: 2,
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    const allowed = ['image/jpeg', 'image/png', 'image/webp']

    for (const file of files) {
      if (!allowed.includes(file.type)) {
        setUploadError(`Format non supporté : ${file.name}`)
        continue
      }
      if (file.size > 10 * 1024 * 1024) {
        setUploadError(`Fichier trop lourd (max 10 Mo) : ${file.name}`)
        continue
      }
      uploadPhoto(file)
    }
    e.target.value = ''
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-brand-navy">
            Photos — {realizationTitle}
          </DialogTitle>
        </DialogHeader>

        {/* Zone d'upload */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 px-4 py-5 text-sm text-gray-400 transition hover:border-brand-gold/50 hover:text-brand-gold disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Upload en cours...
              </>
            ) : (
              <>
                <Upload size={18} /> Ajouter des photos (JPEG, PNG, WebP — max 10 Mo)
              </>
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            aria-hidden="true"
            onChange={handleFileChange}
          />

          {uploadError && (
            <p className="text-xs text-red-600">{uploadError}</p>
          )}
        </div>

        {/* Grille photos */}
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 size={24} className="animate-spin text-gray-400" />
          </div>
        ) : photos.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-400">
            Aucune photo pour cette réalisation.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.photo_path}
                  alt={`Photo de la réalisation : ${realizationTitle}`}
                  className="h-full w-full object-cover"
                />

                {/* Badge cover */}
                {photo.is_cover && (
                  <span className="absolute bottom-1 left-1 flex items-center gap-0.5 rounded bg-brand-gold px-1.5 py-0.5 text-[10px] font-bold text-brand-navy">
                    <Star size={8} fill="currentColor" /> Cover
                  </span>
                )}

                {/* Overlay contrôles */}
                <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  {!photo.is_cover && (
                    <button
                      type="button"
                      onClick={() => setCover(photo.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-gold text-brand-navy transition hover:bg-brand-gold/90"
                      title="Définir comme couverture"
                    >
                      <Star size={13} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deletePhoto(photo.id)}
                    disabled={deletingId === photo.id}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600 disabled:opacity-50"
                    title="Supprimer la photo"
                  >
                    {deletingId === photo.id ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Trash2 size={13} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end pt-1">
          <Button variant="ghost" onClick={onClose}>
            <X size={16} className="mr-1" /> Fermer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
