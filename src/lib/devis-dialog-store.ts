'use client'

/**
 * Store minimal pour le dialog devis.
 * Utilise un pattern module-level singleton avec React.useSyncExternalStore
 * pour éviter Zustand tout en restant simple et compatible SSR.
 */

type Listener = () => void

let isOpen = false
const listeners = new Set<Listener>()

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return isOpen
}

function open() {
  isOpen = true
  listeners.forEach((l) => l())
}

function close() {
  isOpen = false
  listeners.forEach((l) => l())
}

export { subscribe, getSnapshot, open, close }

// Hook pratique à utiliser dans les composants client
import { useSyncExternalStore } from 'react'

export function useDevisDialog() {
  const state = useSyncExternalStore(subscribe, getSnapshot, () => false)
  return { isOpen: state, open, close }
}
