'use client'

import { Text } from '@react-three/drei'
import { createContext, useContext, type ReactNode } from 'react'

export const SCENE_FONT = '/fonts/JetBrainsMono-Bold.ttf'

const FitScaleContext = createContext(1)

/**
 * Shares the fit scale with labels so they can undo the group scaling and stay
 * legible on narrow screens.
 */
export function FitScaleProvider({ scale, children }: { scale: number; children: ReactNode }) {
  return <FitScaleContext.Provider value={scale}>{children}</FitScaleContext.Provider>
}

export function useFitScale() {
  return useContext(FitScaleContext)
}

type AnchorX = 'left' | 'center' | 'right'

/** WebGL text label whose on-screen size stays constant while its parent group is scaled to fit. */
export function SceneText({
  position,
  children,
  size = 0.3,
  color = '#e9f2ff',
  anchorX = 'center',
  letterSpacing = 0.02,
  outline = true,
  hidden = false,
}: {
  position: [number, number, number]
  children: string
  size?: number
  color?: string
  anchorX?: AnchorX
  letterSpacing?: number
  outline?: boolean
  hidden?: boolean
}) {
  const fit = useFitScale()
  if (hidden) return null

  return (
    <Text
      position={position}
      font={SCENE_FONT}
      fontSize={size / fit}
      color={color}
      anchorX={anchorX}
      anchorY="middle"
      letterSpacing={letterSpacing}
      outlineWidth={outline ? '7%' : 0}
      outlineColor="#040a17"
      outlineOpacity={0.92}
    >
      {children}
    </Text>
  )
}

/**
 * Monospace chip with a dark plate and coloured border drawn in 3D space — used
 * for pointer names, step tags and the pending-node label.
 */
export function SceneChip({
  position,
  children,
  color = '#29e2ff',
  size = 0.17,
  letterSpacing = 0.05,
}: {
  position: [number, number, number]
  children: string
  color?: string
  size?: number
  letterSpacing?: number
}) {
  const fit = useFitScale()
  const fontSize = size / fit
  const width = children.length * fontSize * 0.68 + fontSize * 1.1
  const height = fontSize * 1.7
  const border = fontSize * 0.14

  return (
    <group position={position} scale={1 / fit}>
      <mesh position={[0, 0, -0.004]}>
        <planeGeometry args={[width + border, height + border]} />
        <meshBasicMaterial color={color} transparent opacity={0.62} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.002]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#050b1a" transparent opacity={0.94} depthWrite={false} toneMapped={false} />
      </mesh>
      <Text
        position={[0, 0, 0]}
        font={SCENE_FONT}
        fontSize={fontSize}
        color={color}
        anchorX="center"
        anchorY="middle"
        letterSpacing={letterSpacing}
      >
        {children}
      </Text>
    </group>
  )
}
