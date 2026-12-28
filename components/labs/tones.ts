import type { Tone } from '@/components/labs/array/array-trace'

export type MaterialTone = {
  color: string
  emissive: string
  intensity: number
}

/** 3D material presets for every highlight tone used by the labs. */
export const TONE_MATERIAL: Record<Tone, MaterialTone> = {
  idle: { color: '#1e3a5f', emissive: '#2563eb', intensity: 0.28 },
  empty: { color: '#111827', emissive: '#1e3a5f', intensity: 0.06 },
  read: { color: '#1d4ed8', emissive: '#60a5fa', intensity: 0.55 },
  compare: { color: '#14532d', emissive: '#16a34a', intensity: 0.9 },
  source: { color: '#1e40af', emissive: '#3b82f6', intensity: 0.95 },
  target: { color: '#166534', emissive: '#4ade80', intensity: 0.95 },
  insert: { color: '#166534', emissive: '#4ade80', intensity: 1.15 },
  delete: { color: '#4c1f30', emissive: '#ff6b8a', intensity: 0.9 },
  found: { color: '#166534', emissive: '#4ade80', intensity: 1.4 },
}

export const LINK_TONE = {
  idle: '#60a5fa',
  changed: '#4ade80',
  soft: '#64748b',
} as const

/** Hex values for labels drawn inside the WebGL scenes. */
export const TEXT_COLOR = {
  foreground: '#f8fafc',
  muted: '#cbd5e1',
  faint: '#94a3b8',
  dim: '#64748b',
  primary: '#60a5fa',
  violet: '#60a5fa',
  signal: '#4ade80',
  blue: '#60a5fa',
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
