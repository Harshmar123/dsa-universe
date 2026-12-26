'use client'

import { Grid, OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type ComponentRef, type ReactNode } from 'react'
import * as THREE from 'three'

import { FitScaleProvider } from '@/components/labs/scene-text'

export const DEFAULT_CAMERA: [number, number, number] = [0, 5.2, 9.2]
export const DEFAULT_TARGET: [number, number, number] = [0, 0, 0]

/** Approximate horizontal world span visible at the target plane for the default camera. */
const VIEW_SPAN = 7.28

/**
 * Scales and centres the scene group so the data structure fits narrow
 * viewports and stays balanced as it grows or shrinks.
 */
export function FitGroup({
  contentWidth,
  centerX = 0,
  children,
}: {
  contentWidth: number
  centerX?: number
  children: ReactNode
}) {
  const aspect = useThree((state) => state.size.width / Math.max(state.size.height, 1))
  const targetScale = Math.min(1, Math.max(0.42, (aspect * VIEW_SPAN * 0.96) / contentWidth))

  const group = useRef<THREE.Group>(null)
  const currentScale = useRef(targetScale)
  const currentX = useRef(-centerX * targetScale)
  const initialized = useRef(false)

  useFrame((_, delta) => {
    const node = group.current
    if (!node) return

    if (!initialized.current) {
      initialized.current = true
      currentScale.current = targetScale
      currentX.current = -centerX * targetScale
    } else {
      const dt = Math.min(delta, 0.05)
      currentScale.current = THREE.MathUtils.damp(currentScale.current, targetScale, 7, dt)
      currentX.current = THREE.MathUtils.damp(currentX.current, -centerX * targetScale, 7, dt)
    }

    node.scale.setScalar(currentScale.current)
    node.position.x = currentX.current
  })

  return (
    <group ref={group}>
      <FitScaleProvider scale={targetScale}>{children}</FitScaleProvider>
    </group>
  )
}

export function CameraRig({
  resetToken,
  target = DEFAULT_TARGET,
}: {
  resetToken: number
  target?: [number, number, number]
}) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const camera = useThree((state) => state.camera)
  const targetVector = useMemo(() => new THREE.Vector3(...target), [target])

  useEffect(() => {
    camera.position.set(...DEFAULT_CAMERA)
    if (controls.current) {
      controls.current.target.copy(targetVector)
      controls.current.update()
    }
  }, [resetToken, camera, targetVector])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.7}
      zoomSpeed={0.7}
      minDistance={5}
      maxDistance={18}
      minPolarAngle={0.55}
      maxPolarAngle={1.5}
    />
  )
}

export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 9, 6]} intensity={1.6} color="#d7ecff" />
      <pointLight position={[-7, 4, 6]} intensity={55} color="#29e2ff" distance={24} decay={2} />
      <pointLight position={[7, 2, -4]} intensity={35} color="#5b9bff" distance={22} decay={2} />
    </>
  )
}

export function SceneGrid() {
  return (
    <Grid
      position={[0, -1.35, 0]}
      args={[30, 30]}
      cellSize={1}
      cellColor="#0e2444"
      sectionSize={3}
      sectionColor="#173e69"
      fadeDistance={22}
      fadeStrength={1.7}
      infiniteGrid
    />
  )
}
