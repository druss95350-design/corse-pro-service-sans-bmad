'use client'

import { useState, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, ChevronRight, ChevronLeft, Upload, CheckCircle, Loader2, ImageIcon, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { realizationSchema, type RealizationInput } from '@/lib/schemas/realization'
import type { RealizationRow } from '@/types'

type ModalMode = 'create' | 'edit'

interface RealizationModalProps {
  mode: ModalMode
  isOpen: boolean
  onClose: () => void
  /** Données initiales pour le mode edit */
  initial?: RealizationRow
}

const CATEGORIES = [
  { value: 'nettoyage_vapeur', label: 'Nettoyage vapeur' },
  { value: 'cordiste', label: 'Travaux cordiste' },
  { value: 'climatisation', label: 'Climatisation' },
  { value: 'facades', label: 'Façades' },
] as const

const STEPS = ['Informations', 'Catégorie', 'Photos', 'Confirmation'] as const

interface StagedPhoto {
  file: File
  preview: string
}

/**
 * RealizationModal — Client Component
 * Modal multi-étapes pour créer ou modifier une réalisation.
 *
 * Étape 1 : Titre + Description
 * Étape 2 : Catégorie + type pro
 * Étape 3 : Upload photos (bufferisées, uploadées à la fin)
 * Étape 4 : Confirmation + création effective
 */
export default function RealizationModal({
  mode,
  isOpen,
  onClose,
  initial,
}: RealizationModalProps) {
  const queryClient = useQueryClient()
  const [step, setStep] = useState(1)
  const [stagedPhotos, setStagedPhotos] = useState<StagedPhoto[]>([])
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [createdId, setCreatedId] = useState<number | null>(null)
  const [isDone, setIsDone] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<RealizationInput>({
    resolver: zodResolver(realizationSchema),
    defaultValues: initial
      ? {
          title: initial.title,
          description: initial.description,
          category: initial.category as RealizationInput['category'],
          is_pro: initial.is_pro,
          display_order: initial.display_order,
        }
      : {
          title: '',
          description: '',
          category: 'nettoyage_vapeur',
          is_pro: false,
          display_order: 0,
        },
  })

  const watchedCategory = watch('category')
  const watchedIsPro = watch('is_pro')
  const watchedTitle = watch('title')

  // Mutation : créer ou modifier la réalisation
  const { mutateAsync: saveRealization, isPending: isSaving } = useMutation({
    mutationFn: async (data: RealizationInput) => {
      const url =
        mode === 'edit' && initial
          ? `/api/content/realizations/${initial.id}`
          : '/api/content/realizations'
      const method = mode === 'edit' ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? 'Erreur serveur')
      }
      return res.json() as Promise<{ data: RealizationRow }>
    },
    retry: 3,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
  })

  // Mutation : uploader une photo
  const { mutateAsync: uploadPhoto } = useMutation({
    mutationFn: async ({ realizationId, file }: { realizationId: number; file: File }) => {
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
  })

  const handleClose = () => {
    setStep(1)
    setStagedPhotos([])
    setUploadError(null)
    setCreatedId(null)
    setIsDone(false)
    reset()
    onClose()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    const valid = files.filter((f) => allowed.includes(f.type) && f.size <= 10 * 1024 * 1024)

    setStagedPhotos((prev) => [
      ...prev,
      ...valid.map((f) => ({ file: f, preview: URL.createObjectURL(f) })),
    ])

    if (valid.length < files.length) {
      setUploadError('Certains fichiers ont été ignorés (format ou taille invalide)')
    } else {
      setUploadError(null)
    }
    // Reset input pour permettre de re-sélectionner les mêmes fichiers
    e.target.value = ''
  }

  const removeStaged = (index: number) => {
    setStagedPhotos((prev) => {
      URL.revokeObjectURL(prev[index].preview)
      return prev.filter((_, i) => i !== index)
    })
  }

  const handleConfirm = handleSubmit(async (data) => {
    try {
      setUploadError(null)
      const result = await saveRealization(data)
      const realizationId = result.data.id
      setCreatedId(realizationId)

      // Uploader les photos en parallèle
      if (stagedPhotos.length > 0) {
        await Promise.all(
          stagedPhotos.map((sp) =>
            uploadPhoto({ realizationId, file: sp.file }).catch((err: Error) => {
              console.error('Erreur upload photo', err)
            })
          )
        )
      }

      queryClient.invalidateQueries({ queryKey: ['realizations'] })
      setIsDone(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur inattendue'
      setUploadError(message)
    }
  })

  const canGoNext = () => {
    if (step === 1) return watchedTitle.trim().length > 0
    if (step === 2) return Boolean(watchedCategory)
    return true
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-brand-navy">
            {mode === 'create' ? 'Nouvelle réalisation' : 'Modifier la réalisation'}
          </DialogTitle>
        </DialogHeader>

        {/* Indicateur d'étapes */}
        {!isDone && (
          <div className="flex items-center gap-1" role="list" aria-label="Étapes">
            {STEPS.map((label, i) => {
              const num = i + 1
              const isActive = num === step
              const isDoneStep = num < step
              return (
                <div key={label} className="flex flex-1 flex-col items-center gap-1" role="listitem">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                      isDoneStep
                        ? 'bg-brand-navy text-white'
                        : isActive
                          ? 'bg-brand-gold text-brand-navy'
                          : 'bg-gray-100 text-gray-400'
                    }`}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    {isDoneStep ? '✓' : num}
                  </div>
                  <span className={`text-[10px] ${isActive ? 'text-brand-navy font-medium' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {/* Étape 1 — Titre + Description */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">Titre *</Label>
              <Input
                id="title"
                placeholder="Ex : Nettoyage façade villa Porto-Vecchio"
                style={{ fontSize: '1rem' }}
                {...register('title')}
              />
              {errors.title && (
                <p className="text-xs text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                rows={4}
                placeholder="Décrivez le chantier, les techniques utilisées, le résultat..."
                style={{ fontSize: '1rem' }}
                {...register('description')}
              />
              {errors.description && (
                <p className="text-xs text-red-600">{errors.description.message}</p>
              )}
            </div>
          </div>
        )}

        {/* Étape 2 — Catégorie + Pro */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="category">Catégorie *</Label>
              <Select
                value={watchedCategory}
                onValueChange={(val) => setValue('category', val as RealizationInput['category'])}
              >
                <SelectTrigger id="category" style={{ fontSize: '1rem' }}>
                  <SelectValue placeholder="Choisir une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
              <button
                type="button"
                role="switch"
                aria-checked={watchedIsPro}
                onClick={() => setValue('is_pro', !watchedIsPro)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                  watchedIsPro ? 'bg-brand-navy' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow ring-0 transition-transform ${
                    watchedIsPro ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
              <div>
                <p className="text-sm font-medium text-gray-900">Chantier professionnel</p>
                <p className="text-xs text-gray-500">
                  Affiche le badge &quot;Chantier pro&quot; sur la carte
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Étape 3 — Upload photos */}
        {step === 3 && (
          <div className="space-y-4">
            <p className="text-sm text-gray-500">
              Optionnel — vous pouvez ajouter des photos maintenant ou plus tard.
            </p>

            {/* Zone de drop / input fichier */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-gray-200 px-4 py-8 text-sm text-gray-400 transition hover:border-brand-gold/50 hover:text-brand-gold"
            >
              <Upload size={24} aria-hidden="true" />
              <span>Cliquer pour ajouter des photos</span>
              <span className="text-xs">JPEG, PNG, WebP — max 10 Mo par fichier</span>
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
              <p className="text-xs text-amber-600">{uploadError}</p>
            )}

            {/* Prévisualisation */}
            {stagedPhotos.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {stagedPhotos.map((sp, i) => (
                  <div key={i} className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sp.preview}
                      alt={`Aperçu ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeStaged(i)}
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white opacity-0 transition group-hover:opacity-100"
                      aria-label={`Supprimer la photo ${i + 1}`}
                    >
                      <X size={12} />
                    </button>
                    {i === 0 && (
                      <span className="absolute bottom-1 left-1 rounded bg-brand-gold px-1 py-0.5 text-[10px] font-bold text-brand-navy">
                        Cover
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Étape 4 — Confirmation */}
        {step === 4 && !isDone && (
          <div className="space-y-4">
            <div className="rounded-xl bg-gray-50 p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Titre</span>
                <span className="font-medium text-gray-900 max-w-[200px] text-right truncate">
                  {watch('title')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Catégorie</span>
                <span className="font-medium text-gray-900">
                  {CATEGORIES.find((c) => c.value === watchedCategory)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Type</span>
                <span className="font-medium text-gray-900">
                  {watchedIsPro ? 'Chantier professionnel' : 'Chantier particulier'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Photos</span>
                <span className="font-medium text-gray-900">{stagedPhotos.length} photo(s)</span>
              </div>
            </div>

            {uploadError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{uploadError}</p>
            )}
          </div>
        )}

        {/* Succès */}
        {isDone && (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <CheckCircle size={48} className="text-green-500" />
            <div>
              <p className="font-semibold text-gray-900">
                Réalisation {mode === 'create' ? 'créée' : 'modifiée'} avec succès
              </p>
              {stagedPhotos.length > 0 && (
                <p className="mt-1 text-sm text-gray-500">
                  {stagedPhotos.length} photo(s) uploadée(s)
                </p>
              )}
            </div>
            <Button onClick={handleClose} className="bg-brand-navy hover:bg-brand-navy/90">
              Fermer
            </Button>
          </div>
        )}

        {/* Navigation entre étapes */}
        {!isDone && (
          <div className="flex items-center justify-between pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => (step === 1 ? handleClose() : setStep((s) => s - 1))}
              className="gap-1"
            >
              {step === 1 ? (
                <>
                  <X size={16} /> Annuler
                </>
              ) : (
                <>
                  <ChevronLeft size={16} /> Retour
                </>
              )}
            </Button>

            {step < 4 ? (
              <Button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!canGoNext()}
                className="gap-1 bg-brand-navy hover:bg-brand-navy/90"
              >
                Suivant <ChevronRight size={16} />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleConfirm}
                disabled={isSaving}
                className="gap-2 bg-brand-gold text-brand-navy hover:bg-brand-gold/90"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Création...
                  </>
                ) : (
                  <>{mode === 'create' ? 'Créer' : 'Enregistrer'}</>
                )}
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
