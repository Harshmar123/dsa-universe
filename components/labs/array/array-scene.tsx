'use client'

import { RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

import {
  ARRAY_CAPACITY,
  addressOf,
  type ArrayStep,
  type Tone,
} from '@/components/labs/array/array-trace'
import {
  CameraRig,
  DEFAULT_CAMERA,
  FitGroup,
  SceneGrid,
  SceneLights,
} from '@/components/labs/scene-kit'
import { SceneChip, SceneText, useFitScale } from '@/components/labs/scene-text'
import { TEXT_COLOR, TONE_MATERIAL } from '@/components/labs/tones'

const SLOT_SPACING = 1.32
const CONTENT_WIDTH = 10.6
const BOX_DEPTH = 0.74
const BOX_FRONT = BOX_DEPTH / 2 + 0.04

const TONE_TAG: Partial<Record<Tone, { label: string; color: string }>> = {
  compare: { label: 'CHECK', color: TEXT_COLOR.signal },
  source: { label: 'COPY FROM', color: TEXT_COLOR.violet },
  target: { label: 'COPY TO', color: TEXT_COLOR.primary },
  insert: { label: 'NEW VALUE', color: TEXT_COLOR.primary },
  delete: { label: 'DELETE', color: TEXT_COLOR.danger },
  found: { label: 'FOUND', color: TEXT_COLOR.primary },
  read: { label: 'READ', color: TEXT_COLOR.blue },
}

function slotX(index: number) {
  return (index - (ARRAY_CAPACITY - 1) / 2) * SLOT_SPACING
}

function ArrayCell({
  index,
  value,
  tone,
}: {
  index: number
  value: number | null
  tone: Tone
}) {
  const group = useRef<THREE.Group>(null)
  const material = useRef<THREE.MeshStandardMaterial>(null)
  const bump = useRef(0)
  const previousValue = useRef(value)
  const fit = useFitScale()

  const target = useMemo(() => {
    const preset = TONE_MATERIAL[tone]
    return {
      color: new THREE.Color(preset.color),
      emissive: new THREE.Color(preset.emissive),
      intensity: preset.intensity,
      opacity: value === null ? 0.5 : 1,
    }
  }, [tone, value])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    if (previousValue.current !== value) {
      previousValue.current = value
      bump.current = 1
    }
    bump.current = Math.max(0, bump.current - dt * 2.4)

    if (group.current) {
      const pulse = Math.sin(bump.current * Math.PI)
      group.current.position.y = pulse * 0.15
      group.current.scale.setScalar(1 + pulse * 0.06)
    }

    const mat = material.current
    if (mat) {
      const ease = 1 - Math.exp(-10 * dt)
      mat.color.lerp(target.color, ease)
      mat.emissive.lerp(target.emissive, ease)
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, target.intensity, 10, dt)
      mat.opacity = THREE.MathUtils.damp(mat.opacity, target.opacity, 10, dt)
    }
  })

  const tag = TONE_TAG[tone]
  const filled = value !== null
  const marked = tone !== 'idle' && tone !== 'empty'

  return (
    <group ref={group} position={[slotX(index), 0, 0]}>
      <RoundedBox args={[1.02, 0.92, BOX_DEPTH]} radius={0.09} smoothness={4}>
        <meshStandardMaterial
          ref={material}
          color={TONE_MATERIAL[tone].color}
          emissive={TONE_MATERIAL[tone].emissive}
          emissiveIntensity={TONE_MATERIAL[tone].intensity}
          roughness={0.34}
          metalness={0.3}
          transparent
          opacity={filled ? 1 : 0.5}
        />
      </RoundedBox>

      <SceneText
        position={[0, 0.02, BOX_FRONT]}
        size={filled ? 0.4 : 0.34}
        color={filled ? TEXT_COLOR.foreground : TEXT_COLOR.dim}
      >
        {filled ? String(value) : '·'}
      </SceneText>

      <SceneText
        position={[0, -0.72, 0.25]}
        size={0.2}
        color={marked ? TEXT_COLOR.primary : filled ? TEXT_COLOR.muted : TEXT_COLOR.dim}
        letterSpacing={0.04}
      >
        {`a[${index}]`}
      </SceneText>

      <SceneText
        position={[0, -1.0, 0.25]}
        size={0.165}
        color={TEXT_COLOR.faint}
        hidden={fit < 0.85}
      >
        {addressOf(index)}
      </SceneText>

      {tag && (
        <SceneChip position={[0, 0.88, 0.1]} color={tag.color} size={0.15}>
          {tag.label}
        </SceneChip>
      )}
    </group>
  )
}

function IndexPointer({ index, label }: { index: number; label: string }) {
  const group = useRef<THREE.Group>(null)
  const targetX = slotX(index)

  useFrame((_, delta) => {
    if (!group.current) return
    group.current.position.x = THREE.MathUtils.damp(
      group.current.position.x,
      targetX,
      12,
      Math.min(delta, 0.05),
    )
  })

  return (
    <group ref={group} position={[targetX, 0, 0]}>
      <mesh position={[0, 1.05, 0.1]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.1, 0.24, 4]} />
        <meshStandardMaterial color="#29e2ff" emissive="#29e2ff" emissiveIntensity={1.8} />
      </mesh>
      <SceneChip position={[0, 1.42, 0.1]} color={TEXT_COLOR.primary} size={0.185}>
        {label}
      </SceneChip>
    </group>
  )
}

export function ArrayScene({ step, resetToken }: { step: ArrayStep; resetToken: number }) {
  const pointer = step.pointer

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: DEFAULT_CAMERA, fov: 38, near: 0.1, far: 90 }}
      gl={{ antialias: true, alpha: true }}
    >
      <SceneLights />
      <SceneGrid />
      <CameraRig resetToken={resetToken} />

      <Suspense fallback={null}>
        <FitGroup contentWidth={CONTENT_WIDTH}>
          {step.state.slots.map((value, index) => {
            const tone = step.marks[index] ?? (value === null ? 'empty' : 'idle')
            return <ArrayCell key={index} index={index} value={value} tone={tone} />
          })}
          {pointer && <IndexPointer index={pointer.index} label={pointer.label} />}
        </FitGroup>
      </Suspense>
    </Canvas>
  )
}
