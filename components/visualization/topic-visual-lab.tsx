'use client'

import { Line } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import { CameraRig, SceneGrid, SceneLights } from '@/components/labs/scene-kit'
import { SceneText } from '@/components/labs/scene-text'
import { Stage3D } from '@/components/labs/stage-3d'

type SceneKind =
  | 'array'
  | 'list'
  | 'stack'
  | 'queue'
  | 'tree'
  | 'graph'
  | 'agent'
  | 'logic'
  | 'chart'
  | 'cluster'
  | 'hanoi'
  | 'hash'
  | 'geometry'
  | 'probgraph'
  | 'spiking'
  | 'neuralnet'
  | 'flow'

type Frame = {
  kind: SceneKind
  caption: string
  values?: number[]
  active?: number[]
  visited?: number[]
  row?: string[]
  points?: [number, number][]
  groups?: number[][]
  labels?: string[]
  edges?: [number, number][]
  spikes?: number[][]
  time?: number
  fitAxis?: 'margin' | 'principal'
  phase?: 'forward' | 'backward'
  pegs?: { A: number[]; B: number[]; C: number[] }
  agent?: [number, number]
  fit?: boolean
}

const INITIAL_VALUES = [8, 3, 6, 2, 7]
const GRAPH_LABELS = ['A', 'B', 'C', 'D', 'E', 'F']
const GRAPH_EDGES: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [4, 5]]
const GRAPH_POSITIONS: [number, number, number][] = [
  [0, 2.2, 0], [-2, 0.6, 0], [2, 0.6, 0], [-3, -1.1, 0], [-1, -1.1, 0], [2, -1.1, 0],
]
const PROB_GRAPH_LABELS = ['Cloudy', 'Rain', 'Sprinkler', 'Wet grass']
const PROB_GRAPH_POSITIONS: [number, number, number][] = [
  [0, 1.8, 0], [-2, 0.2, 0], [2, 0.2, 0], [0, -1.4, 0],
]
const NEURAL_POSITIONS: [number, number, number][] = [
  [-3, 1, 0], [-3, 0, 0], [-3, -1, 0],
  [0, 1.5, 0], [0, 0.5, 0], [0, -0.5, 0], [0, -1.5, 0],
  [3, 0.7, 0], [3, -0.7, 0],
]
const NEURAL_LABELS = ['x1', 'x2', 'x3', 'h1', 'h2', 'h3', 'h4', 'y1', 'y2']
const NEURAL_EDGES: [number, number][] = [
  [0, 3], [0, 4], [0, 5], [0, 6], [1, 3], [1, 4], [1, 5], [1, 6],
  [2, 3], [2, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 7], [4, 8],
  [5, 7], [5, 8], [6, 7], [6, 8],
]

function classify(title: string, lab?: string): SceneKind {
  const name = title.toLowerCase()
  if (lab === 'spiking' || name.includes('spiking') || name.includes('spike train')) return 'spiking'
  if (lab === 'neuralnet' || name.includes('backpropagation')) return 'neuralnet'
  if (lab === 'probgraph' || name.includes('bayesian network') || name.includes('markov random field') || name.includes('probabilistic graphical')) return 'probgraph'
  if (lab === 'geometry' || name.includes('nearest neighbour') || name.includes('nearest neighbor') || name.includes('support vector') || name.includes('principal component') || name.includes('logistic regression')) return 'geometry'
  if (lab === 'agent' || name.includes('agent') || name.includes('robot')) return 'agent'
  if (lab === 'logic' || name.includes('logic') || name.includes('unification')) return 'logic'
  if (lab === 'regression' || name.includes('regression')) return 'chart'
  if (lab === 'clustering' || name.includes('clustering')) return 'cluster'
  if (lab === 'tree' || name.includes('tree') || name.includes('heap') || name.includes('avl')) return 'tree'
  if (lab === 'pipeline') return 'flow'
  if (name.includes('hanoi')) return 'hanoi'
  if (name.includes('graph') || name.includes('dfs') || name.includes('bfs')) return 'graph'
  if (name.includes('stack')) return 'stack'
  if (name.includes('queue') || name.includes('deque')) return 'queue'
  if (name.includes('hash')) return 'hash'
  if (name.includes('linked list') || name.includes('polynomial using linked')) return 'list'
  if (name.includes('sort') || name.includes('array') || name.includes('search')) return 'array'
  return 'flow'
}

function arrayFrame(values: number[], active: number[], caption: string): Frame {
  return { kind: 'array', values: [...values], active, caption }
}

function buildSortTrace(values: number[], algorithm: string): Frame[] {
  const items = [...values]
  const frames: Frame[] = [arrayFrame(items, [], `Start ${algorithm} with [${items.join(', ')}].`)]
  const add = (active: number[], caption: string) => {
    if (frames.length < 180) frames.push(arrayFrame(items, active, caption))
  }

  if (algorithm === 'Bubble Sort') {
    for (let end = items.length - 1; end > 0; end--) {
      let swapped = false
      for (let index = 0; index < end; index++) {
        add([index, index + 1], `Compare ${items[index]} and ${items[index + 1]}.`)
        if (items[index] > items[index + 1]) {
          ;[items[index], items[index + 1]] = [items[index + 1], items[index]]
          swapped = true
          add([index, index + 1], `Swap the inverted pair. The array is now [${items.join(', ')}].`)
        }
      }
      if (!swapped) break
    }
  } else if (algorithm === 'Insertion Sort') {
    for (let index = 1; index < items.length; index++) {
      const key = items[index]
      let cursor = index - 1
      add([index], `Take ${key} as the next key; the prefix to its left is sorted.`)
      while (cursor >= 0 && items[cursor] > key) {
        add([cursor, cursor + 1], `Shift ${items[cursor]} right to make room for ${key}.`)
        items[cursor + 1] = items[cursor]
        cursor--
      }
      items[cursor + 1] = key
      add([cursor + 1], `Insert ${key} into the sorted prefix: [${items.join(', ')}].`)
    }
  } else if (algorithm === 'Selection Sort') {
    for (let boundary = 0; boundary < items.length - 1; boundary++) {
      let minimum = boundary
      for (let cursor = boundary + 1; cursor < items.length; cursor++) {
        add([minimum, cursor], `Compare current minimum ${items[minimum]} with ${items[cursor]}.`)
        if (items[cursor] < items[minimum]) minimum = cursor
      }
      ;[items[boundary], items[minimum]] = [items[minimum], items[boundary]]
      add([boundary, minimum], `Place the smallest remaining value at index ${boundary}.`)
    }
  } else if (algorithm === 'Quick Sort') {
    const partition = (low: number, high: number) => {
      const pivot = items[high]
      let boundary = low
      add([high], `Choose ${pivot} as the pivot for indices ${low}–${high}.`)
      for (let cursor = low; cursor < high; cursor++) {
        add([cursor, high], `Compare ${items[cursor]} with pivot ${pivot}.`)
        if (items[cursor] <= pivot) {
          ;[items[boundary], items[cursor]] = [items[cursor], items[boundary]]
          boundary++
          add([boundary - 1, cursor], 'Move this value into the left partition.')
        }
      }
      ;[items[boundary], items[high]] = [items[high], items[boundary]]
      add([boundary], `Pivot ${pivot} reaches its final position.`)
      return boundary
    }
    const quick = (low: number, high: number) => {
      if (low >= high || frames.length >= 160) return
      const pivot = partition(low, high)
      quick(low, pivot - 1)
      quick(pivot + 1, high)
    }
    quick(0, items.length - 1)
  } else if (algorithm === 'Merge Sort') {
    const merge = (low: number, middle: number, high: number) => {
      const left = items.slice(low, middle + 1)
      const right = items.slice(middle + 1, high + 1)
      let i = 0
      let j = 0
      let position = low
      while (i < left.length && j < right.length) {
        add([low + i, middle + 1 + j], `Compare ${left[i]} and ${right[j]} while merging.`)
        items[position++] = left[i] <= right[j] ? left[i++] : right[j++]
      }
      while (i < left.length) items[position++] = left[i++]
      while (j < right.length) items[position++] = right[j++]
      add([low, high], `Merged range ${low}–${high}: [${items.slice(low, high + 1).join(', ')}].`)
    }
    const sort = (low: number, high: number) => {
      if (low >= high || frames.length >= 160) return
      const middle = Math.floor((low + high) / 2)
      add([low, middle, high], `Divide ${low}–${high} into ${low}–${middle} and ${middle + 1}–${high}.`)
      sort(low, middle)
      sort(middle + 1, high)
      merge(low, middle, high)
    }
    sort(0, items.length - 1)
  } else if (algorithm === 'Radix Sort') {
    if (items.some((value) => value < 0 || !Number.isInteger(value))) {
      return [arrayFrame(items, [], 'Radix sort demo requires non-negative integers. Edit the input and run again.')]
    }
    const maximum = Math.max(0, ...items)
    for (let place = 1; Math.floor(maximum / place) > 0; place *= 10) {
      const buckets = Array.from({ length: 10 }, () => [] as number[])
      items.forEach((value, index) => {
        const digit = Math.floor(value / place) % 10
        buckets[digit].push(value)
        add([index], `Read digit ${digit} of ${value} at place ${place}.`)
      })
      items.splice(0, items.length, ...buckets.flat())
      add([], `Collect buckets in order: [${items.join(', ')}].`)
    }
  }

  frames.push(arrayFrame(items, [], `Done: [${items.join(', ')}] is sorted.`))
  return frames
}

function makeFrames(
  title: string,
  steps: string[],
  values: number[],
  target: number,
  lab?: string,
): Frame[] {
  const name = title.toLowerCase()
  const kind = classify(title, lab)
  const sort = ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Quick Sort', 'Merge Sort', 'Radix Sort']
    .find((algorithm) => name === algorithm.toLowerCase())
  if (sort) return buildSortTrace(values, sort)

  if (name.includes('binary search') || name.includes('sequential search') || name.includes('interpolation search')) {
    const ordered = name.includes('sequential') ? values : [...values].sort((a, b) => a - b)
    const frames = [arrayFrame(ordered, [], name.includes('sequential') ? `Scan the input for ${target}.` : `Sorted input required: [${ordered.join(', ')}].`)]
    let low = 0
    let high = ordered.length - 1
    let found = -1
    while (low <= high && frames.length < 40) {
      let probe = low
      if (name.includes('binary')) probe = low + Math.floor((high - low) / 2)
      else if (name.includes('interpolation') && ordered[high] !== ordered[low]) {
        probe = low + Math.floor(((target - ordered[low]) * (high - low)) / (ordered[high] - ordered[low]))
        probe = Math.max(low, Math.min(high, probe))
      }
      frames.push(arrayFrame(ordered, [probe], `Compare index ${probe} (value ${ordered[probe]}) with target ${target}.`))
      if (ordered[probe] === target) {
        found = probe
        break
      }
      if (name.includes('sequential')) low++
      else if (ordered[probe] < target) low = probe + 1
      else high = probe - 1
    }
    frames.push(arrayFrame(ordered, found < 0 ? [] : [found], found < 0 ? `${target} was not found.` : `Found ${target} at index ${found}.`))
    return frames
  }

  if (kind === 'stack' || kind === 'queue') {
    const isStack = kind === 'stack'
    const content: number[] = []
    const frames: Frame[] = [{ kind, values: [], caption: `Start with an empty ${kind}.` }]
    const operations: [string, number][] = isStack
      ? [['push', 12], ['push', 24], ['push', 36], ['pop', 0], ['peek', 0]]
      : [['enqueue', 12], ['enqueue', 24], ['enqueue', 36], ['dequeue', 0], ['enqueue', 48]]
    for (const [operation, value] of operations) {
      if (operation === 'push' || operation === 'enqueue') content.push(value)
      if (operation === 'pop') content.pop()
      if (operation === 'dequeue') content.shift()
      frames.push({
        kind,
        values: [...content],
        active: content.length ? [isStack ? content.length - 1 : 0] : [],
        caption: operation === 'peek'
          ? `peek() observes the top value ${content[content.length - 1]}.`
          : `${operation}(${value || content[0] || ''}) updates the ${isStack ? 'top' : 'front/rear'}; contents: ${content.join(', ') || 'empty'}.`,
      })
    }
    return frames
  }

  if (kind === 'neuralnet') {
    return steps.map((caption, index) => {
      const edge = NEURAL_EDGES[index % NEURAL_EDGES.length]
      return {
        kind,
        phase: name.includes('backpropagation') || index >= Math.ceil(steps.length / 2) ? 'backward' : 'forward',
        active: edge,
        visited: NEURAL_POSITIONS.map((_, node) => node).slice(0, Math.min(index + 2, NEURAL_POSITIONS.length)),
        caption,
      }
    })
  }

  if (kind === 'geometry') {
    const points: [number, number][] = [
      [-2.1, -0.5], [-1.4, 0.6], [-0.8, -0.2], [0.8, 0.2], [1.5, -0.5], [2, 0.7],
    ]
    const groups = [[0, 1, 2], [3, 4, 5]]
    const frames: Frame[] = [
      { kind, points, groups, caption: 'Plot examples in feature space. Distances and separators depend on the chosen representation.' },
    ]
    if (name.includes('nearest')) {
      frames.push({ kind, points, groups, active: [2, 3], caption: 'Compare nearby samples to the query; the chosen metric and feature scaling determine the neighborhood.' })
      frames.push({ kind, points, groups, active: [2], fit: true, caption: 'Vote among the closest k labeled points. This small picture is illustrative, not an exhaustive dataset search.' })
    } else if (name.includes('support vector')) {
      frames.push({ kind, points, groups, fit: true, fitAxis: 'margin', caption: 'Choose a separating boundary with a wide margin; highlighted samples illustrate points near the boundary.' })
      frames.push({ kind, points, groups, active: [2, 3], fit: true, fitAxis: 'margin', caption: 'Support vectors constrain the margin. A kernel changes the feature-space inner products, not the meaning of the plotted raw axes.' })
    } else if (name.includes('principal component')) {
      frames.push({ kind, points: [[-2, -1], [-1.2, -0.55], [-0.3, -0.1], [0.6, 0.35], [1.5, 0.8]], groups: [[0, 1, 2, 3, 4]], fit: true, fitAxis: 'principal', caption: 'PCA projects centered points onto a direction of high variance; the projected coordinates retain only selected variation.' })
      frames.push({ kind, points: [[-2, -1], [-1.2, -0.55], [-0.3, -0.1], [0.6, 0.35], [1.5, 0.8]], groups: [[0, 1, 2, 3, 4]], active: [2], fit: true, fitAxis: 'principal', caption: 'Inspect the residual orthogonal to the component: dimensionality reduction loses information by design.' })
    } else {
      frames.push({ kind, points, groups, fit: true, fitAxis: 'margin', caption: 'A linear score defines a decision boundary. A sigmoid maps the score to a model probability, not a guaranteed calibrated confidence.' })
      frames.push({ kind, points, groups, active: [2, 3], fit: true, fitAxis: 'margin', caption: 'Move the decision threshold to change which side is labeled positive; evaluate the resulting error trade-off.' })
    }
    return frames
  }

  if (kind === 'probgraph') {
    const labels = ['Cloudy', 'Rain', 'Sprinkler', 'Wet grass']
    const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 3]]
    return steps.map((caption, index) => ({
      kind,
      labels,
      edges,
      active: [index % labels.length],
      visited: labels.map((_, node) => node).slice(0, Math.min(index + 1, labels.length)),
      caption,
    }))
  }

  if (kind === 'spiking') {
    const spikes = [
      [0, 1, 0, 0, 1, 0, 0, 1],
      [0, 0, 1, 0, 0, 1, 0, 0],
      [1, 0, 0, 1, 0, 0, 1, 0],
      [0, 0, 0, 1, 0, 1, 0, 1],
    ]
    return steps.map((caption, index) => ({
      kind,
      spikes,
      time: index % 8,
      active: [index % spikes.length],
      caption,
    }))
  }

  if (kind === 'graph') {
    const adjacency = [[1, 2], [0, 3, 4], [0, 5], [1], [1, 5], [2, 4]]
    const visited = new Set([0])
    const frames: Frame[] = [{ kind, values: [0], active: [0], visited: [0], caption: `${name.includes('dfs') ? 'Depth-first' : 'Breadth-first'} traversal starts at A.` }]
    if (name.includes('bfs')) {
      const queue = [0]
      while (queue.length) {
        const node = queue.shift()!
        frames.push({ kind, active: [node], visited: [...visited], caption: `Remove ${GRAPH_LABELS[node]} from the queue and inspect its neighbours.` })
        for (const next of adjacency[node]) {
          if (visited.has(next)) continue
          visited.add(next)
          queue.push(next)
          frames.push({ kind, active: [next], visited: [...visited], caption: `Discover ${GRAPH_LABELS[next]} from ${GRAPH_LABELS[node]} and enqueue it.` })
        }
      }
    } else {
      const visit = (node: number) => {
        frames.push({ kind, active: [node], visited: [...visited], caption: `Visit ${GRAPH_LABELS[node]}; follow an undiscovered neighbour.` })
        for (const next of adjacency[node]) {
          if (visited.has(next)) continue
          visited.add(next)
          frames.push({ kind, active: [next], visited: [...visited], caption: `Tree edge ${GRAPH_LABELS[node]} → ${GRAPH_LABELS[next]}; recurse into ${GRAPH_LABELS[next]}.` })
          visit(next)
        }
      }
      visit(0)
    }
    return frames
  }

  if (kind === 'tree') {
    const traversal = name.includes('postorder')
      ? [3, 4, 1, 5, 6, 2, 0]
      : name.includes('inorder')
        ? [3, 1, 4, 0, 5, 2, 6]
        : [0, 1, 3, 4, 2, 5, 6]
    return [
      { kind, values: [50, 30, 70, 20, 40, 60, 80], caption: 'Explore this ordered sample tree. The root is 50.' },
      ...traversal.map((node, index) => ({
        kind,
        values: [50, 30, 70, 20, 40, 60, 80],
        active: [node],
        visited: traversal.slice(0, index + 1),
        caption: `Visit node ${[50, 30, 70, 20, 40, 60, 80][node]} (${name.includes('postorder') ? 'postorder' : name.includes('inorder') ? 'inorder' : 'preorder'}).`,
      })),
    ]
  }

  if (kind === 'hanoi') {
    const pegs = { A: [3, 2, 1], B: [] as number[], C: [] as number[] }
    const snapshot = () => ({ A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] })
    const frames: Frame[] = [{ kind, pegs: snapshot(), caption: 'Move three disks from A to C. Never place a larger disk on a smaller one.' }]
    const move = (count: number, from: 'A' | 'B' | 'C', to: 'A' | 'B' | 'C', spare: 'A' | 'B' | 'C') => {
      if (!count) return
      move(count - 1, from, spare, to)
      pegs[to].push(pegs[from].pop()!)
      frames.push({ kind, pegs: snapshot(), caption: `Move disk ${pegs[to][pegs[to].length - 1]} from ${from} to ${to}.` })
      move(count - 1, spare, to, from)
    }
    move(3, 'A', 'C', 'B')
    return frames
  }

  if (lab === 'agent') {
    const path: [number, number][] = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]]
    return path.map((agent, index) => ({
      kind: 'agent',
      agent,
      visited: path.slice(0, index + 1).map(([row, column]) => row * 3 + column),
      caption: index === 0 ? 'The agent observes its start state; the goal is bottom-right.' : `Move to row ${agent[0] + 1}, column ${agent[1] + 1}, then observe the new state.`,
    }))
  }

  if (lab === 'logic') {
    const rows = [['T', 'T', 'T'], ['T', 'F', 'F'], ['F', 'T', 'T'], ['F', 'F', 'T']]
    return rows.map((row, index) => ({ kind: 'logic', row, active: [index], caption: index === 0 ? 'For material implication, only P=true and Q=false makes P → Q false.' : `Evaluate row ${index}: P=${row[0]}, Q=${row[1]}, so P → Q is ${row[2]}.` }))
  }

  if (lab === 'regression') {
    const points: [number, number][] = [[1, 2], [2, 3], [3, 5], [4, 4]]
    return [
      { kind: 'chart', points, caption: 'Inspect the observed training pairs before fitting a model.' },
      { kind: 'chart', points, fit: true, caption: 'Fit a least-squares line by minimizing squared residuals.' },
      { kind: 'chart', points, fit: true, active: [3], caption: 'A fitted training line does not establish generalization; evaluate unseen data.' },
    ]
  }

  if (lab === 'clustering') {
    return [
      { kind: 'cluster', values: [1, 2, 3, 8, 9, 10], caption: 'Toy one-dimensional data. Choose k=2 for this demonstration.' },
      { kind: 'cluster', values: [1, 2, 3, 8, 9, 10], groups: [[0, 1, 2], [3, 4, 5]], caption: 'Assign each sample to its nearest center: {1,2,3} and {8,9,10}.' },
      { kind: 'cluster', values: [1, 2, 3, 8, 9, 10], groups: [[0, 1, 2], [3, 4, 5]], active: [1, 4], caption: 'Recompute centers. Here the assignment is stable.' },
    ]
  }

  if (lab === 'tree') {
    return [
      { kind: 'tree', values: [0, 0, 0], caption: 'A decision tree routes examples through feature tests to a prediction.' },
      { kind: 'tree', values: [0, 1, 0], active: [1], caption: 'Test a candidate feature and measure how the split changes group purity.' },
      { kind: 'tree', values: [1, 1, 1], active: [1], caption: 'Stop or prune using validation evidence to reduce overfitting.' },
    ]
  }

  if (lab === 'pipeline') {
    return steps.map((caption, index) => ({ kind: 'flow', values: [index], active: [index], caption }))
  }

  if (kind === 'list') {
    return [
      { kind, values: [10, 20, 30], caption: 'Traverse from head; each node stores data and a link.' },
      { kind, values: [10, 20, 30], active: [1], caption: 'Locate the predecessor or target node before changing links.' },
      { kind, values: [10, 15, 20, 30], active: [1], caption: 'Rewire the links, then traverse again to verify the chain.' },
    ]
  }
  if (kind === 'hash') {
    return [
      { kind, values: [0, 0, 0, 0, 0, 0, 0], caption: 'A hash function maps each key to a home bucket.' },
      { kind, values: [0, 0, 0, 12, 0, 0, 0], active: [3], caption: 'For h(k)=k mod 7, key 24 maps to bucket 3.' },
      { kind, values: [0, 0, 0, 12, 0, 36, 0], active: [3, 5], caption: 'A collision must follow the same chaining or probing policy during lookup.' },
    ]
  }

  return steps.map((caption, index) => ({
    kind,
    values: kind === 'array' ? values : [1, 2, 3, 4],
    active: [index % (kind === 'array' ? values.length : 4)],
    caption,
  }))
}

function MeshBox({
  position,
  size,
  color,
  label,
}: {
  position: [number, number, number]
  size: [number, number, number]
  color: string
  label: string
}) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} metalness={0.22} roughness={0.38} />
      </mesh>
      <SceneText position={[0, 0, size[2] / 2 + 0.02]} size={0.2} color="#f6fbff">
        {label}
      </SceneText>
    </group>
  )
}

function TopicScene({ frame, resetToken }: { frame: Frame; resetToken: number }) {
  return (
    <>
      <SceneLights />
      <SceneGrid />
      <CameraRig resetToken={resetToken} />
      {frame.kind === 'array' && (frame.values ?? INITIAL_VALUES).map((value, index, values) => {
        const max = Math.max(1, ...values.map((item) => Math.abs(item)))
        const height = Math.max(0.35, (Math.abs(value) / max) * 2.4)
        const x = (index - (values.length - 1) / 2) * 1.05
        const active = frame.active?.includes(index)
        return (
          <group key={index}>
            <mesh position={[x, height / 2 - 0.8, 0]}>
              <boxGeometry args={[0.72, height, 0.62]} />
              <meshStandardMaterial color={active ? '#4ade80' : '#3b82f6'} metalness={0.25} roughness={0.34} />
            </mesh>
            <SceneText position={[x, height / 2 - 0.8, 0.34]} size={0.22}>{String(value)}</SceneText>
            <SceneText position={[x, -1.05, 0.2]} size={0.14} color="#cbd5e1">{String(index)}</SceneText>
          </group>
        )
      })}
      {frame.kind === 'list' && (frame.values ?? [10, 20, 30]).map((value, index, values) => {
        const x = (index - (values.length - 1) / 2) * 1.6
        return (
          <group key={index}>
            <mesh position={[x, 0, 0]}>
              <sphereGeometry args={[0.48, 24, 24]} />
              <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : '#3b82f6'} />
            </mesh>
            <SceneText position={[x, 0, 0.5]} size={0.18}>{String(value)}</SceneText>
            {index < values.length - 1 && <Line points={[[x + 0.48, 0, 0], [x + 1.12, 0, 0]]} color="#60a5fa" lineWidth={2} />}
          </group>
        )
      })}
      {(frame.kind === 'stack' || frame.kind === 'queue') && (frame.values ?? []).map((value, index, values) => {
        const stack = frame.kind === 'stack'
        const x = stack ? 0 : (index - (values.length - 1) / 2) * 1.05
        const y = stack ? -0.9 + index * 0.72 : -0.25
        return <MeshBox key={index} position={[x, y, 0]} size={[0.8, 0.58, 0.62]} color={frame.active?.includes(index) ? '#4ade80' : '#3b82f6'} label={String(value)} />
      })}
      {frame.kind === 'tree' && (frame.values ?? [50, 30, 70, 20, 40, 60, 80]).map((value, index, values) => {
        const positions: [number, number, number][] = [[0, 1.8, 0], [-1.9, 0.4, 0], [1.9, 0.4, 0], [-2.8, -1.1, 0], [-1, -1.1, 0], [1, -1.1, 0], [2.8, -1.1, 0]]
        const position = positions[index] ?? [0, 0, 0]
        const parent = index === 0 ? -1 : Math.floor((index - 1) / 2)
        return (
          <group key={index}>
            {parent >= 0 && <Line points={[positions[parent], position]} color="#94a3b8" lineWidth={1.5} />}
            <mesh position={position}>
              <sphereGeometry args={[0.38, 24, 24]} />
              <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : frame.visited?.includes(index) ? '#60a5fa' : '#3b82f6'} />
            </mesh>
            <SceneText position={[position[0], position[1], 0.42]} size={0.18}>{String(value)}</SceneText>
          </group>
        )
      })}
      {frame.kind === 'graph' && GRAPH_EDGES.map(([from, to], index) => (
        <Line key={index} points={[GRAPH_POSITIONS[from], GRAPH_POSITIONS[to]]} color="#94a3b8" lineWidth={1.5} />
      ))}
      {frame.kind === 'graph' && GRAPH_POSITIONS.map((position, index) => (
        <group key={index}>
          <mesh position={position}>
            <sphereGeometry args={[0.42, 24, 24]} />
            <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : frame.visited?.includes(index) ? '#60a5fa' : '#3b82f6'} />
          </mesh>
          <SceneText position={[position[0], position[1], 0.48]} size={0.2}>{GRAPH_LABELS[index]}</SceneText>
        </group>
      ))}
      {frame.kind === 'geometry' && frame.fit && (
        frame.fitAxis === 'principal'
          ? <Line points={[[-2.8, -1.4, -0.05], [2.8, 1.4, -0.05]]} color="#4ade80" lineWidth={3} />
          : <>
              <Line points={[[-2.8, 0, -0.05], [2.8, 0, -0.05]]} color="#4ade80" lineWidth={3} />
              <Line points={[[-2.8, 0.62, -0.05], [2.8, 0.62, -0.05]]} color="#94a3b8" lineWidth={1} />
              <Line points={[[-2.8, -0.62, -0.05], [2.8, -0.62, -0.05]]} color="#94a3b8" lineWidth={1} />
            </>
      )}
      {frame.kind === 'geometry' && (frame.points ?? []).map(([xValue, yValue], index) => {
        const group = frame.groups?.findIndex((indices) => indices.includes(index)) ?? 0
        const position: [number, number, number] = [xValue * 1.1, yValue * 1.1, 0.12]
        return (
          <group key={index}>
            <mesh position={position}>
              <sphereGeometry args={[frame.active?.includes(index) ? 0.21 : 0.15, 20, 20]} />
              <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : group === 1 ? '#3b82f6' : '#60a5fa'} emissive={frame.active?.includes(index) ? '#14532d' : '#000000'} />
            </mesh>
            <SceneText position={[position[0], position[1], 0.35]} size={0.1}>{String(index + 1)}</SceneText>
          </group>
        )
      })}
      {frame.kind === 'probgraph' && (frame.edges ?? []).map(([from, to], index) => {
        const start = PROB_GRAPH_POSITIONS[from]
        const end = PROB_GRAPH_POSITIONS[to]
        const arrowPosition: [number, number, number] = [
          start[0] + (end[0] - start[0]) * 0.7,
          start[1] + (end[1] - start[1]) * 0.7,
          0,
        ]
        const angle = Math.atan2(end[1] - start[1], end[0] - start[0])
        return (
          <group key={index}>
            <Line points={[start, end]} color="#94a3b8" lineWidth={2} />
            <mesh position={arrowPosition} rotation={[0, 0, angle - Math.PI / 2]}>
              <coneGeometry args={[0.08, 0.2, 12]} />
              <meshStandardMaterial color="#60a5fa" />
            </mesh>
          </group>
        )
      })}
      {frame.kind === 'probgraph' && PROB_GRAPH_POSITIONS.map((position, index) => (
        <group key={index}>
          <mesh position={position}>
            <sphereGeometry args={[0.42, 24, 24]} />
            <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : frame.visited?.includes(index) ? '#60a5fa' : '#3b82f6'} />
          </mesh>
          <SceneText position={[position[0], position[1], 0.48]} size={0.13}>{frame.labels?.[index] ?? PROB_GRAPH_LABELS[index]}</SceneText>
        </group>
      ))}
      {frame.kind === 'neuralnet' && (
        <group>
          {NEURAL_EDGES.map(([from, to], index) => (
            <Line
              key={index}
              points={[NEURAL_POSITIONS[from], NEURAL_POSITIONS[to]]}
              color={frame.active?.includes(from) && frame.active.includes(to) ? '#4ade80' : frame.phase === 'backward' ? '#3b82f6' : '#94a3b8'}
              lineWidth={frame.active?.includes(from) && frame.active.includes(to) ? 2.5 : 1}
            />
          ))}
          {NEURAL_POSITIONS.map((position, index) => (
            <group key={index}>
              <mesh position={position}>
                <sphereGeometry args={[frame.active?.includes(index) ? 0.34 : 0.27, 20, 20]} />
                <meshStandardMaterial
                  color={frame.active?.includes(index) ? '#4ade80' : index < 3 ? '#60a5fa' : index < 7 ? '#3b82f6' : '#22c55e'}
                  emissive={frame.active?.includes(index) ? '#14532d' : '#000000'}
                />
              </mesh>
              <SceneText position={[position[0], position[1], 0.36]} size={0.13}>{NEURAL_LABELS[index]}</SceneText>
            </group>
          ))}
          <SceneText position={[0, -2.1, 0.15]} size={0.16} color={frame.phase === 'backward' ? '#60a5fa' : '#4ade80'}>
            {frame.phase === 'backward' ? 'BACKWARD · CHAIN RULE' : 'FORWARD · ACTIVATIONS'}
          </SceneText>
        </group>
      )}
      {frame.kind === 'spiking' && (() => {
        const spikes = frame.spikes ?? []
        const timeCount = spikes[0]?.length ?? 0
        const time = frame.time ?? 0
        const xAt = (column: number) => (column - (timeCount - 1) / 2) * 0.78
        return (
          <group>
            {spikes.map((row, neuron) => {
              const y = (spikes.length - 1) * 0.55 / 2 - neuron * 0.55
              return (
                <group key={neuron}>
                  <Line points={[[xAt(0) - 0.15, y, 0], [xAt(timeCount - 1) + 0.15, y, 0]]} color="#94a3b8" lineWidth={1} />
                  <SceneText position={[xAt(0) - 0.7, y, 0.15]} size={0.13}>{`N${neuron + 1}`}</SceneText>
                  {row.map((fired, column) => fired ? (
                    <mesh key={column} position={[xAt(column), y, 0.18]}>
                      <sphereGeometry args={[column === time && neuron === frame.active?.[0] ? 0.2 : 0.13, 20, 20]} />
                      <meshStandardMaterial color={column === time ? '#4ade80' : '#60a5fa'} emissive={column === time ? '#14532d' : '#1e3a8a'} />
                    </mesh>
                  ) : null)}
                </group>
              )
            })}
            <Line points={[[xAt(time), -1.35, 0.05], [xAt(time), 1.35, 0.05]]} color="#4ade80" lineWidth={2} />
            {Array.from({ length: timeCount }, (_, column) => (
              <SceneText key={column} position={[xAt(column), -1.05, 0.18]} size={0.11}>{`t${column}`}</SceneText>
            ))}
          </group>
        )
      })()}
      {frame.kind === 'agent' && Array.from({ length: 9 }, (_, index) => {
        const row = Math.floor(index / 3)
        const column = index % 3
        const [agentRow, agentColumn] = frame.agent ?? [0, 0]
        const current = row === agentRow && column === agentColumn
        const goal = row === 2 && column === 2
        return <MeshBox key={index} position={[(column - 1) * 1.2, (1 - row) * 1.2, 0]} size={[0.88, 0.88, 0.24]} color={current ? '#4ade80' : goal ? '#22c55e' : frame.visited?.includes(index) ? '#60a5fa' : '#1e3a5f'} label={current ? 'AI' : goal ? 'GOAL' : ''} />
      })}
      {frame.kind === 'logic' && ['P', 'Q', 'P → Q'].map((label, column) => (
        <group key={label}>
          <MeshBox position={[(column - 1) * 1.9, 0.45, 0]} size={[1.45, 0.65, 0.32]} color="#1e3a5f" label={label} />
          {(frame.row ?? ['T', 'T', 'T']).map((value, row) => (
            <MeshBox key={`${column}-${row}`} position={[(column - 1) * 1.9, -0.45 - row * 0.72, 0]} size={[1.15, 0.5, 0.28]} color={frame.active?.includes(row) ? '#4ade80' : value === 'T' ? '#22c55e' : '#1e293b'} label={value} />
          ))}
        </group>
      ))}
      {frame.kind === 'chart' && (frame.points ?? [[1, 2], [2, 3], [3, 5], [4, 4]]).map(([xValue, yValue], index) => {
        const point: [number, number, number] = [(xValue - 2.5) * 1.35, (yValue - 3) * 0.62, 0]
        return (
          <group key={index}>
            {frame.fit && index > 0 && <Line points={[[(xValue - 3.5) * 1.35, (3.5 - 3) * 0.62, -0.08], point]} color="#60a5fa" lineWidth={2} />}
            <mesh position={point}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : '#3b82f6'} />
            </mesh>
          </group>
        )
      })}
      {frame.kind === 'cluster' && (frame.values ?? [1, 2, 3, 8, 9, 10]).map((value, index) => (
        <mesh key={index} position={[(value - 5.5) * 0.48, 0.2 + (index % 2) * 0.18, 0]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color={frame.groups?.[0]?.includes(index) ? '#60a5fa' : frame.groups?.[1]?.includes(index) ? '#22c55e' : '#cbd5e1'} />
        </mesh>
      ))}
      {frame.kind === 'hanoi' && (['A', 'B', 'C'] as const).map((peg, pegIndex) => {
        const x = (pegIndex - 1) * 2.25
        const disks = frame.pegs?.[peg] ?? (peg === 'A' ? [3, 2, 1] : [])
        return (
          <group key={peg}>
            <mesh position={[x, -0.1, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 2.7, 16]} />
              <meshStandardMaterial color="#cbd5e1" />
            </mesh>
            {disks.map((disk, index) => (
              <mesh key={index} position={[x, -1.25 + index * 0.38, 0]}>
                <cylinderGeometry args={[0.35 + disk * 0.18, 0.35 + disk * 0.18, 0.28, 32]} />
                <meshStandardMaterial color={frame.active?.includes(index) ? '#4ade80' : '#3b82f6'} />
              </mesh>
            ))}
            <SceneText position={[x, -1.65, 0.35]} size={0.16}>{peg}</SceneText>
          </group>
        )
      })}
      {frame.kind === 'hash' && (frame.values ?? [0, 0, 0, 0, 0, 0, 0]).map((value, index) => (
        <MeshBox key={index} position={[(index - 3) * 0.95, 0, 0]} size={[0.76, 0.76, 0.42]} color={frame.active?.includes(index) ? '#4ade80' : value ? '#22c55e' : '#1e3a5f'} label={value ? String(value) : `h${index}`} />
      ))}
      {frame.kind === 'flow' && ['INPUT', 'STATE', 'RULE', 'OUTPUT'].map((label, index) => (
        <group key={label}>
          <MeshBox position={[(index - 1.5) * 1.8, 0, 0]} size={[1.35, 0.75, 0.38]} color={frame.active?.includes(index) ? '#4ade80' : '#3b82f6'} label={label} />
          {index < 3 && <Line points={[[((index - 1.5) * 1.8) + 0.68, 0, 0], [((index - 0.5) * 1.8) - 0.68, 0, 0]]} color="#60a5fa" lineWidth={2} />}
        </group>
      ))}
    </>
  )
}

function FallbackScene({ frame }: { frame: Frame }) {
  const values = frame.values ?? INITIAL_VALUES
  return (
    <div className="flex h-full min-h-[250px] flex-col items-center justify-center gap-5 bg-[#071329] p-5">
      <div className="flex flex-wrap items-end justify-center gap-2">
        {values.map((value, index) => (
          <div key={index} className={`grid min-w-12 place-items-center rounded-lg border px-3 py-2 font-mono text-sm text-white ${frame.active?.includes(index) ? 'border-green-300 bg-green-400/30' : 'border-blue-300/40 bg-blue-400/15'}`}>
            {value}
          </div>
        ))}
      </div>
      <p className="max-w-2xl text-center text-sm leading-relaxed text-slate-200">{frame.caption}</p>
    </div>
  )
}

export function TopicVisualLab({
  title,
  steps,
  lab,
}: {
  title: string
  steps: string[]
  lab?: string
}) {
  const [valuesInput, setValuesInput] = useState(INITIAL_VALUES.join(', '))
  const [targetInput, setTargetInput] = useState('6')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(700)
  const [resetToken, setResetToken] = useState(0)
  const kind = classify(title, lab)
  const acceptsValues = kind === 'array'
  const values = useMemo(() => {
    const parsed = valuesInput.split(',').map((part) => Number(part.trim()))
    return parsed.length > 0 && parsed.length <= 10 && parsed.every(Number.isFinite)
      ? parsed
      : INITIAL_VALUES
  }, [valuesInput])
  const target = Number(targetInput)
  const frames = useMemo(
    () => makeFrames(title, steps, values, Number.isFinite(target) ? target : values[0], lab),
    [title, steps, values, target, lab],
  )
  const frame = frames[Math.min(step, frames.length - 1)]

  useEffect(() => {
    setStep(0)
    setPlaying(false)
  }, [frames])

  useEffect(() => {
    if (!playing) return
    if (step >= frames.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setStep((current) => current + 1), speed)
    return () => window.clearTimeout(timer)
  }, [playing, step, frames.length, speed])

  const reset = () => {
    setPlaying(false)
    setStep(0)
    setResetToken((current) => current + 1)
  }

  return (
    <section aria-label={`${title} interactive 3D visualization`} className="overflow-hidden rounded-2xl border border-line bg-surface/85">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">Interactive 3D concept lab</p>
          <p className="mt-1 text-[12px] text-muted-foreground">Drag to rotate · scroll to zoom · step through the model</p>
        </div>
        <span className="rounded-full border border-line bg-background/70 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
          STEP {step + 1} / {frames.length}
        </span>
      </header>
      <div className="relative h-[300px] bg-[#071329] sm:h-[390px]">
        <Stage3D fallback={<FallbackScene frame={frame} />}>
          <Canvas camera={{ position: [0, 4.6, 8.4], fov: 42 }} dpr={[1, 1.5]}>
            <TopicScene frame={frame} resetToken={resetToken} />
          </Canvas>
        </Stage3D>
      </div>
      <div className="border-t border-line p-4 sm:px-5">
        {acceptsValues && (
          <div className="mb-3 flex flex-col gap-2 sm:flex-row">
            <label className="flex flex-1 flex-col gap-1 text-[11px] text-muted-foreground">
              Values (up to 10)
              <input
                value={valuesInput}
                onChange={(event) => setValuesInput(event.target.value)}
                className="h-9 rounded-lg border border-line-strong bg-background px-3 font-mono text-[12px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              />
            </label>
            {title.toLowerCase().includes('search') && (
              <label className="flex w-full flex-col gap-1 text-[11px] text-muted-foreground sm:w-28">
                Target
                <input
                  type="number"
                  value={targetInput}
                  onChange={(event) => setTargetInput(event.target.value)}
                  className="h-9 rounded-lg border border-line-strong bg-background px-3 font-mono text-[12px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                />
              </label>
            )}
          </div>
        )}
        <p aria-live="polite" className="min-h-10 text-[13px] leading-relaxed text-foreground/90">{frame.caption}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={reset} aria-label="Reset visualization" className="grid size-9 place-items-center rounded-lg border border-line-strong text-muted-foreground hover:text-primary">
              <RotateCcw className="size-4" />
            </button>
            <button type="button" disabled={step === 0} onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)) }} aria-label="Previous visualization step" className="grid size-9 place-items-center rounded-lg border border-line-strong text-muted-foreground hover:text-primary disabled:opacity-40">
              <SkipBack className="size-4" />
            </button>
            <button type="button" onClick={() => setPlaying((current) => !current)} aria-label={playing ? 'Pause visualization' : 'Play visualization'} className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button type="button" disabled={step === frames.length - 1} onClick={() => { setPlaying(false); setStep((current) => Math.min(frames.length - 1, current + 1)) }} aria-label="Next visualization step" className="grid size-9 place-items-center rounded-lg border border-line-strong text-muted-foreground hover:text-primary disabled:opacity-40">
              <SkipForward className="size-4" />
            </button>
          </div>
          <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
            Speed
            <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="h-9 rounded-lg border border-line-strong bg-background px-2 text-foreground">
              <option value={1000}>0.75×</option>
              <option value={700}>1×</option>
              <option value={400}>1.75×</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  )
}
