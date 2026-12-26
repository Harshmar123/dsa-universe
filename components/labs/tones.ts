import type { Tone } from '@/components/labs/array/array-trace'

export type MaterialTone = {
  color: string
  emissive: string
  intensity: number
}

/** 3D material presets for every highlight tone used by the labs. */
export const TONE_MATERIAL: Record<Tone, MaterialTone> = {
  idle: { color: '#14395e', emissive: '#0c5c80', intensity: 0.28 },
  empty: { color: '#081730', emissive: '#0a2b52', intensity: 0.06 },
  read: { color: '#1a3a72', emissive: '#5b9bff', intensity: 0.55 },
  compare: { color: '#4a3512', emissive: '#ffc857', intensity: 0.9 },
  source: { color: '#2f2660', emissive: '#9d8bff', intensity: 0.95 },
  target: { color: '#0f4460', emissive: '#29e2ff', intensity: 0.95 },
  insert: { color: '#0f4460', emissive: '#29e2ff', intensity: 1.15 },
  delete: { color: '#4c1f30', emissive: '#ff6b8a', intensity: 0.9 },
  found: { color: '#0f4d5f', emissive: '#29e2ff', intensity: 1.4 },
}

export const LINK_TONE = {
  idle: '#29e2ff',
  changed: '#ffc857',
  soft: '#3f6fa8',
} as const

/** Hex values for labels drawn inside the WebGL scenes. */
export const TEXT_COLOR = {
  foreground: '#e9f2ff',
  muted: '#8da5c9',
  faint: '#7690b8',
  dim: '#5d769e',
  primary: '#29e2ff',
  violet: '#9d8bff',
  signal: '#ffc857',
  blue: '#6aa6ff',
  danger: '#ff6b8a',
} as const

/** Tailwind classes for the 2D fallback and legend chips. */
export const TONE_CLASS: Record<Tone, string> = {
  idle: 'border-primary/30 bg-primary/8 text-foreground',
  empty: 'border-line bg-surface/40 text-faint',
  read: 'border-blue/60 bg-blue/15 text-foreground',
  compare: 'border-signal/60 bg-signal/15 text-foreground',
  source: 'border-violet/60 bg-violet/15 text-foreground',
  target: 'border-primary/60 bg-primary/15 text-foreground',
  insert: 'border-primary/70 bg-primary/20 text-foreground',
  delete: 'border-destructive/60 bg-destructive/15 text-foreground',
  found: 'border-primary bg-primary/25 text-foreground',
}
