'use client'

import { useEffect, useRef, useState, useCallback, type ElementType } from 'react'
import { useMutation } from '@tanstack/react-query'

interface InlineEditControlProps {
  /** Clé dans la table site_content */
  contentKey: string
  /** Valeur initiale servie par le RSC */
  defaultValue: string
  /** Classes CSS à appliquer sur l'élément */
  className?: string
  /** Tag HTML à utiliser (h1, h2, p, span...) */
  as?: ElementType
  /** Autoriser les retours à la ligne (textarea-like) */
  multiline?: boolean
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

/**
 * InlineEditControl — Client Component
 *
 * Rend un texte éditable inline uniquement quand admin-mode est actif sur <body>.
 * Autosave avec debounce 2s. TanStack Query mutation avec retry exponentiel.
 * Pas de prop drilling isAdmin — détection CSS via MutationObserver.
 */
export default function InlineEditControl({
  contentKey,
  defaultValue,
  className,
  as: Tag = 'span',
  multiline = false,
}: InlineEditControlProps) {
  const [isAdminMode, setIsAdminMode] = useState(false)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Valeur courante (optimiste) — différente de defaultValue après une sauvegarde
  const currentValueRef = useRef(defaultValue)

  // Détecter admin-mode via MutationObserver sur <body>
  useEffect(() => {
    const check = () => setIsAdminMode(document.body.classList.contains('admin-mode'))
    check()

    const observer = new MutationObserver(check)
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const { mutate } = useMutation({
    mutationFn: async (value: string) => {
      const res = await fetch('/api/content/site-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: contentKey, value }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? 'Sauvegarde échouée')
      }
      return res.json()
    },
    onMutate: () => setSaveStatus('saving'),
    onSuccess: () => {
      setSaveStatus('saved')
      setTimeout(() => setSaveStatus('idle'), 2000)
    },
    onError: () => {
      setSaveStatus('error')
      setTimeout(() => setSaveStatus('idle'), 3000)
    },
    retry: 3,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
  })

  const handleInput = useCallback(
    (e: React.FormEvent<HTMLElement>) => {
      const value = (e.currentTarget as HTMLElement).innerText
      currentValueRef.current = value
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => mutate(value), 2000)
    },
    [mutate]
  )

  // Nettoyage timer au démontage
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  // Mode public : rendu normal, zéro JS inutile
  if (!isAdminMode) {
    return <Tag className={className}>{defaultValue}</Tag>
  }

  const statusLabel =
    saveStatus === 'saving'
      ? '⟳ Sauvegarde...'
      : saveStatus === 'saved'
        ? '✓ Sauvegardé'
        : saveStatus === 'error'
          ? '⚠ Erreur'
          : null

  return (
    <span className="relative inline-block">
      <Tag
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        className={`${className ?? ''} cursor-text rounded outline-none ring-2 ring-inset ring-brand-gold/70 transition-shadow focus:ring-brand-gold`}
        title="Cliquer pour modifier — sauvegarde automatique"
        style={multiline ? { whiteSpace: 'pre-wrap' } : undefined}
      >
        {defaultValue}
      </Tag>

      {statusLabel && (
        <span
          aria-live="polite"
          className={`pointer-events-none absolute -top-7 right-0 z-50 whitespace-nowrap rounded border px-2 py-0.5 text-xs shadow-sm ${
            saveStatus === 'error'
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-gray-100 bg-white text-gray-600'
          }`}
        >
          {statusLabel}
        </span>
      )}
    </span>
  )
}
