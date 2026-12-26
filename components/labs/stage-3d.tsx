'use client'

import { Component, useEffect, useState, type ReactNode } from 'react'

type ErrorBoundaryProps = {
  fallback: ReactNode
  children: ReactNode
}

type ErrorBoundaryState = {
  failed: boolean
}

class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    console.log('[v0] 3D stage failed:', error.message)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function detectWebgl() {
  try {
    const canvas = document.createElement('canvas')
    const context =
      canvas.getContext('webgl2') ??
      canvas.getContext('webgl') ??
      canvas.getContext('experimental-webgl')
    return Boolean(context)
  } catch {
    return false
  }
}

export function StageLoading() {
  return (
    <div className="lab-grid lab-glow absolute inset-0 grid place-items-center">
      <div className="flex items-center gap-2.5 rounded-full border border-line bg-background/80 px-4 py-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
        <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
        3D stage load ho raha hai
      </div>
    </div>
  )
}

/**
 * Mounts a lazily loaded 3D scene only when the browser can create a WebGL
 * context, and swaps in the 2D fallback if the scene throws at runtime.
 */
export function Stage3D({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const [supported, setSupported] = useState<boolean | null>(null)

  useEffect(() => {
    setSupported(detectWebgl())
  }, [])

  if (supported === null) return <StageLoading />
  if (!supported) return <>{fallback}</>

  return <SceneErrorBoundary fallback={fallback}>{children}</SceneErrorBoundary>
}
