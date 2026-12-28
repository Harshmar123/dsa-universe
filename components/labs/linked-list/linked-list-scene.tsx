'use client'

import { RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

import type { Tone } from '@/components/labs/array/array-trace'
import {
  LL_MAX_NODES,
  hexAddress,
  type LLNode,
  type LLStep,
} from '@/components/labs/linked-list/linked-list-trace'
import {
  CameraRig,
  DEFAULT_CAMERA,
  FitGroup,
  SceneGrid,
  SceneLights,
} from '@/components/labs/scene-kit'
import { SceneChip, SceneText, useFitScale } from '@/components/labs/scene-text'
import { LINK_TONE, TEXT_COLOR, TONE_MATERIAL } from '@/components/labs/tones'

const SLOT_SPACING = 2.15
const SLOT_ORIGIN = -5.35
const BOX_FRONT = 0.41

export function llSlotX(slot: number) {
  return SLOT_ORIGIN + slot * SLOT_SPACING
}

/** Draft nodes hover above the middle of the row so they never cover a pointer chip. */
const PENDING_X = (llSlotX(0) + llSlotX(LL_MAX_NODES - 1)) / 2

type PointerKind = 'head' | 'prev' | 'curr' | 'temp'

const POINTER_STYLE: Record<PointerKind, { label: string; y: number; color: string }> = {
  head: { label: 'head', y: 1.38, color: TEXT_COLOR.primary },
  prev: { label: 'prev', y: -0.86, color: TEXT_COLOR.violet },
  curr: { label: 'curr', y: -1.18, color: TEXT_COLOR.blue },
  temp: { label: 'temp', y: -1.5, color: TEXT_COLOR.danger },
}

function LLNodeBlock({ node, x, tone }: { node: LLNode; x: number; tone: Tone }) {
  const group = useRef<THREE.Group>(null)
  const dataMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const nextMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const initialized = useRef(false)
  const appear = useRef(0)
  const fit = useFitScale()

  const target = useMemo(() => {
    const preset = TONE_MATERIAL[tone]
    return {
      color: new THREE.Color(preset.color),
      emissive: new THREE.Color(preset.emissive),
      intensity: preset.intensity,
    }
  }, [tone])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const block = group.current
    if (block) {
      if (!initialized.current) {
        block.position.x = x
        initialized.current = true
      } else {
        block.position.x = THREE.MathUtils.damp(block.position.x, x, 9, dt)
      }
      appear.current = Math.min(1, appear.current + dt * 4.5)
      const eased = 1 - Math.pow(1 - appear.current, 3)
      block.scale.setScalar(0.72 + 0.28 * eased)
    }

    const ease = 1 - Math.exp(-10 * dt)
    if (dataMaterial.current) {
      dataMaterial.current.color.lerp(target.color, ease)
      dataMaterial.current.emissive.lerp(target.emissive, ease)
      dataMaterial.current.emissiveIntensity = THREE.MathUtils.damp(
        dataMaterial.current.emissiveIntensity,
        target.intensity,
        10,
        dt,
      )
    }
    if (nextMaterial.current) {
      nextMaterial.current.emissive.lerp(target.emissive, ease)
      nextMaterial.current.emissiveIntensity = THREE.MathUtils.damp(
        nextMaterial.current.emissiveIntensity,
        target.intensity,
        10,
        dt,
      )
    }
  })

  return (
    <group ref={group}>
      <RoundedBox args={[0.98, 0.94, 0.78]} radius={0.09} smoothness={4}>
        <meshStandardMaterial
          ref={dataMaterial}
          color={TONE_MATERIAL[tone].color}
          emissive={TONE_MATERIAL[tone].emissive}
          emissiveIntensity={TONE_MATERIAL[tone].intensity}
          roughness={0.34}
          metalness={0.3}
        />
      </RoundedBox>

      <RoundedBox args={[0.52, 0.58, 0.64]} radius={0.08} smoothness={4} position={[0.82, -0.02, 0]}>
        <meshStandardMaterial
          ref={nextMaterial}
          color="#0c2142"
          emissive={TONE_MATERIAL[tone].emissive}
          emissiveIntensity={TONE_MATERIAL[tone].intensity}
          roughness={0.4}
          metalness={0.3}
        />
      </RoundedBox>

      <SceneText position={[0, 0.02, BOX_FRONT]} size={0.4} color={TEXT_COLOR.foreground}>
        {String(node.value)}
      </SceneText>

      <SceneText
        position={[0.82, 0.0, 0.37]}
        size={0.14}
        color={TEXT_COLOR.muted}
        letterSpacing={0.06}
        hidden={fit < 0.85}
      >
        next
      </SceneText>

      <SceneText
        position={[0, 0.72, 0]}
        size={0.15}
        color={TEXT_COLOR.faint}
        hidden={fit < 0.8}
      >
        {hexAddress(node.address)}
      </SceneText>
    </group>
  )
}

function PointerArrow({
  fromX,
  toX,
  tone,
}: {
  fromX: number
  toX: number
  tone: 'idle' | 'changed'
}) {
  const shaft = useRef<THREE.Mesh>(null)
  const cone = useRef<THREE.Mesh>(null)
  const shaftMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const coneMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const endX = useRef(toX)
  const grow = useRef(0)
  const targetColor = useMemo(() => new THREE.Color(LINK_TONE[tone]), [tone])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    endX.current = THREE.MathUtils.damp(endX.current, toX, 10, dt)
    grow.current = Math.min(1, grow.current + dt * 5)

    const total = Math.max((endX.current - fromX) * grow.current, 0.12)
    const headLength = 0.2
    const shaftLength = Math.max(total - headLength, 0.02)

    if (shaft.current) {
      shaft.current.position.set(fromX + shaftLength / 2, 0, 0.02)
      shaft.current.scale.set(1, shaftLength, 1)
    }
    if (cone.current) {
      cone.current.position.set(fromX + total - headLength / 2, 0, 0.02)
    }

    const ease = 1 - Math.exp(-10 * dt)
    for (const material of [shaftMaterial.current, coneMaterial.current]) {
      if (!material) continue
      material.color.lerp(targetColor, ease)
      material.emissive.lerp(targetColor, ease)
    }
  })

  return (
    <group>
      <mesh ref={shaft} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 1, 8]} />
        <meshStandardMaterial
          ref={shaftMaterial}
          color={LINK_TONE.idle}
          emissive={LINK_TONE.idle}
          emissiveIntensity={0.75}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
      <mesh ref={cone} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.09, 0.2, 14]} />
        <meshStandardMaterial
          ref={coneMaterial}
          color={LINK_TONE.idle}
          emissive={LINK_TONE.idle}
          emissiveIntensity={0.9}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
    </group>
  )
}

function NullTerminal({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]}>
      <RoundedBox args={[0.72, 0.46, 0.5]} radius={0.08} smoothness={4}>
        <meshStandardMaterial
          color="#0a1730"
          emissive="#1b4772"
          emissiveIntensity={0.3}
          roughness={0.5}
          metalness={0.2}
          transparent
          opacity={0.92}
        />
      </RoundedBox>
      <SceneText position={[0, 0.02, 0.29]} size={0.18} color={TEXT_COLOR.faint} letterSpacing={0.14}>
        NULL
      </SceneText>
    </group>
  )
}

function NodePointer({
  kind,
  x,
  label,
}: {
  kind: PointerKind
  x: number | null
  label?: string
}) {
  const group = useRef<THREE.Group>(null)
  const style = POINTER_STYLE[kind]

  useFrame((_, delta) => {
    const pointer = group.current
    if (!pointer) return
    pointer.visible = x !== null
    if (x === null) return
    pointer.position.x = THREE.MathUtils.damp(pointer.position.x, x, 11, Math.min(delta, 0.05))
  })

  return (
    <group ref={group} position={[x ?? 0, 0, 0]} visible={x !== null}>
      {kind === 'head' && (
        <mesh position={[0, 1.09, 0.12]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.085, 0.2, 4]} />
          <meshStandardMaterial color="#4ade80" emissive="#22c55e" emissiveIntensity={1.7} />
        </mesh>
      )}
      <SceneChip
        position={[0, style.y, kind === 'head' ? 0.12 : 0.25]}
        color={style.color}
        size={0.185}
      >
        {label ?? style.label}
      </SceneChip>
    </group>
  )
}

function PendingNode({ value }: { value: number }) {
  const group = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.position.y = 2.3 + Math.sin(clock.elapsedTime * 2.2) * 0.07
    }
  })

  return (
    <group ref={group} position={[PENDING_X, 2.3, 0]}>
      <RoundedBox args={[0.98, 0.94, 0.78]} radius={0.09} smoothness={4}>
        <meshStandardMaterial
          color="#1e3a5f"
          emissive="#3b82f6"
          emissiveIntensity={0.85}
          roughness={0.35}
          metalness={0.3}
          transparent
          opacity={0.72}
        />
      </RoundedBox>
      <SceneText position={[0, 0.02, BOX_FRONT]} size={0.4} color={TEXT_COLOR.foreground}>
        {String(value)}
      </SceneText>
      <SceneChip position={[0, 0.88, 0]} color={TEXT_COLOR.primary} size={0.155}>
        NAYA NODE
      </SceneChip>
    </group>
  )
}

export function LinkedListScene({ step, resetToken }: { step: LLStep; resetToken: number }) {
  const { state, pointers, pending } = step
  const nodes = state.nodes
  const indexById = new Map(nodes.map((node, index) => [node.id, index] as const))

  let nullSlot = 0
  nodes.forEach((node, index) => {
    if ((state.next[node.id] ?? null) === null) nullSlot = index + 1
  })
  nullSlot = Math.min(nullSlot, LL_MAX_NODES)

  const xOf = (id?: string | null) => {
    const index = id ? indexById.get(id) : undefined
    return index === undefined ? null : llSlotX(index)
  }

  const headIndex = state.head ? indexById.get(state.head) : undefined
  const headX = headIndex === undefined ? llSlotX(nullSlot) : llSlotX(headIndex)
  const headLabel = headIndex === undefined ? 'head = NULL' : 'head'

  const leftEdge = llSlotX(0) - 0.55
  const rightEdge = llSlotX(nullSlot) + 0.5
  const contentWidth = Math.max(rightEdge - leftEdge, 4)
  const contentCenterX = (leftEdge + rightEdge) / 2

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
        <FitGroup contentWidth={contentWidth} centerX={contentCenterX}>
          {nodes.map((node, index) => (
            <LLNodeBlock
              key={node.id}
              node={node}
              x={llSlotX(index)}
              tone={step.marks[node.id] ?? 'idle'}
            />
          ))}

          {nodes.map((node, index) => {
            const targetId = state.next[node.id] ?? null
            const targetIndex = targetId ? indexById.get(targetId) : undefined
            const targetX = targetIndex !== undefined ? llSlotX(targetIndex) : llSlotX(nullSlot)
            const endX = targetIndex !== undefined ? targetX - 0.53 : targetX - 0.39
            const startX = llSlotX(index) + 1.12
            if (endX <= startX) return null
            return (
              <PointerArrow
                key={`arrow-${node.id}`}
                fromX={startX}
                toX={endX}
                tone={step.linkTones[node.id] ? 'changed' : 'idle'}
              />
            )
          })}

          <NullTerminal x={llSlotX(nullSlot)} />

          <NodePointer kind="head" x={headX} label={headLabel} />
          <NodePointer kind="prev" x={xOf(pointers.prev)} />
          <NodePointer kind="curr" x={xOf(pointers.curr)} />
          <NodePointer kind="temp" x={xOf(pointers.temp)} />

          {pending && <PendingNode value={pending.value} />}
        </FitGroup>
      </Suspense>
    </Canvas>
  )
}
