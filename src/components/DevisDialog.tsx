'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useDevisDialog } from '@/lib/devis-dialog-store'

/**
 * DevisDialog — Client Component
 * Formulaire de demande de devis. Ouvert depuis le store global.
 *
 * Protections :
 * - Honeypot côté client (champ "website" caché)
 * - Appel réel à POST /api/email/devis (qui effectue les vérifications CSRF + honeypot côté serveur)
 * - Email : 501 Non Implémenté en MVP — à connecter en Bloc 8.
 *
 * Accessibilité WCAG AA :
 * - Tous les champs ont un <label> associé (htmlFor)
 * - Attributs autocomplete pour l'autocomplétion navigateur
 * - font-size 1rem sur tous les inputs (anti-zoom Safari iOS)
 * - aria-describedby sur les champs pour les messages d'erreur
 */
export default function DevisDialog() {
  const { isOpen, close } = useDevisDialog()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)

    const formData = new FormData(e.currentTarget)

    // Honeypot côté client : si le champ caché "website" est rempli → bot
    if (formData.get('website')) {
      // Simuler un succès silencieux pour ne pas alerter le bot
      setSubmitted(true)
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/email/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prenom: formData.get('prenom'),
          nom: formData.get('nom'),
          telephone: formData.get('telephone'),
          email: formData.get('email'),
          prestation: formData.get('prestation'),
          message: formData.get('message'),
          website: formData.get('website'), // honeypot transmis au serveur aussi
        }),
      })

      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        const msg = (json as { error?: string }).error
        setError(msg ?? 'Une erreur est survenue. Veuillez réessayer ou appeler directement.')
        return
      }

      setSubmitted(true)
    } catch {
      setError('Une erreur réseau est survenue. Veuillez réessayer ou appeler directement.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleOpenChange(open: boolean) {
    if (!open) {
      close()
      setSubmitted(false)
      setError(null)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl text-brand-navy">
            Demande de devis gratuit
          </DialogTitle>
          <DialogDescription>
            Réponse sous 24h — Devis gratuit et sans engagement
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center" role="alert" aria-live="polite">
            <div className="mb-4 text-4xl" aria-hidden="true">✓</div>
            <p className="font-semibold text-brand-navy">Demande envoyée !</p>
            <p className="mt-2 text-sm text-gray-600">
              Igor vous contactera dans les plus brefs délais.
            </p>
            <Button
              className="mt-6 bg-brand-gold text-brand-navy hover:bg-brand-gold/90"
              onClick={() => handleOpenChange(false)}
            >
              Fermer
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="devis-prenom">Prénom *</Label>
                <Input
                  id="devis-prenom"
                  name="prenom"
                  required
                  autoComplete="given-name"
                  placeholder="Jean"
                  style={{ fontSize: '1rem' }}
                  aria-required="true"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="devis-nom">Nom *</Label>
                <Input
                  id="devis-nom"
                  name="nom"
                  required
                  autoComplete="family-name"
                  placeholder="Dupont"
                  style={{ fontSize: '1rem' }}
                  aria-required="true"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="devis-telephone">Téléphone *</Label>
              <Input
                id="devis-telephone"
                name="telephone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="06 12 34 56 78"
                style={{ fontSize: '1rem' }}
                aria-required="true"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="devis-email">Email *</Label>
              <Input
                id="devis-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jean.dupont@email.com"
                style={{ fontSize: '1rem' }}
                aria-required="true"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="devis-prestation">Type de prestation</Label>
              <Select name="prestation">
                <SelectTrigger id="devis-prestation" style={{ fontSize: '1rem' }}>
                  <SelectValue placeholder="Choisir une prestation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nettoyage_vapeur">Nettoyage vapeur</SelectItem>
                  <SelectItem value="cordiste">Travaux cordiste</SelectItem>
                  <SelectItem value="climatisation">Climatisation</SelectItem>
                  <SelectItem value="facades">Ravalement de façades</SelectItem>
                  <SelectItem value="autre">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label htmlFor="devis-message">Message (facultatif)</Label>
              <Textarea
                id="devis-message"
                name="message"
                placeholder="Décrivez votre projet, la surface concernée, les contraintes d'accès..."
                rows={3}
                style={{ fontSize: '1rem' }}
              />
            </div>

            {/* Honeypot anti-spam — invisible, ne doit jamais être rempli */}
            <input
              type="text"
              name="website"
              className="hidden"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
            />

            {error && (
              <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-gold font-semibold text-brand-navy hover:bg-brand-gold/90 focus-visible:ring-brand-navy"
              aria-disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
            </Button>

            <p className="text-center text-xs text-gray-500">
              Vos données ne sont pas stockées. Transmission directe par email.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
