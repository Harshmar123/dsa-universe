import { parseInteger } from '@/lib/parse-int'

export const ARRAY_CAPACITY = 8
export const ARRAY_BASE_ADDRESS = 0x1000
export const ARRAY_ADDRESS_STEP = 4
export const ARRAY_START_VALUES = [12, 25, 37, 48, 59]

export type ArrayOp = 'insert' | 'delete' | 'update' | 'search'

export type Tone =
  | 'idle'
  | 'empty'
  | 'read'
  | 'compare'
  | 'source'
  | 'target'
  | 'insert'
  | 'delete'
  | 'found'

export type ArrayState = {
  /** Fixed memory block: always ARRAY_CAPACITY slots, filled from index 0. */
  slots: (number | null)[]
  /** Logical number of elements stored in the array. */
  size: number
}

export type ArrayStepStatus = 'running' | 'success' | 'error' | 'done'

export type ArrayStep = {
  state: ArrayState
  marks: Partial<Record<number, Tone>>
  pointer: { index: number; label: string } | null
  codeLine: number | null
  message: string
  status: ArrayStepStatus
}

export type ArrayTrace = {
  op: ArrayOp
  steps: ArrayStep[]
}

export type ArrayInput = {
  value: string
  pos: string
}

export type OpMeta = {
  label: string
  runLabel: string
  codeTitle: string
  code: string[]
  codeLines: number
  complexity: {
    best: string
    average: string
    worst: string
    space: string
    note: string
  }
}

export const ARRAY_OP_META: Record<ArrayOp, OpMeta> = {
  insert: {
    label: 'Insert',
    runLabel: 'Run insert',
    codeTitle: 'INSERT(value, pos)',
    code: [
      'INSERT(value, pos)',
      '  if pos < 0 || pos > size → ERROR',
      '  if size == MAX → OVERFLOW',
      '  i = size - 1',
      '  while i >= pos:          // right se left shift',
      '      a[i + 1] = a[i]',
      '      i = i - 1',
      '  a[pos] = value',
      '  size = size + 1          // worst case: n shifts → O(n)',
    ],
    codeLines: 9,
    complexity: {
      best: 'O(1) — pos = size (append)',
      average: 'O(n)',
      worst: 'O(n) — pos = 0 (sab shift)',
      space: 'O(1) auxiliary',
      note: 'Shifts = n − pos. Har element ek slot right copy hota hai.',
    },
  },
  delete: {
    label: 'Delete',
    runLabel: 'Run delete',
    codeTitle: 'DELETE(pos)',
    code: [
      'DELETE(pos)',
      '  if size == 0 → UNDERFLOW',
      '  if pos < 0 || pos >= size → ERROR',
      '  for i = pos to size - 2:   // left shift',
      '      a[i] = a[i + 1]',
      '  a[size - 1] = EMPTY',
      '  size = size - 1          // worst case: n − 1 shifts → O(n)',
    ],
    codeLines: 7,
    complexity: {
      best: 'O(1) — last element delete',
      average: 'O(n)',
      worst: 'O(n) — pos = 0 (sab shift)',
      space: 'O(1) auxiliary',
      note: 'Shifts = (n − 1) − pos. Array ka size ghata hai, capacity nahi.',
    },
  },
  update: {
    label: 'Update',
    runLabel: 'Run update',
    codeTitle: 'UPDATE(pos, value)',
    code: [
      'UPDATE(pos, value)',
      '  if pos < 0 || pos >= size → ERROR',
      '  a[pos] = value           // address = base + 4 × pos',
      '  return                   // O(1) time, O(1) space',
    ],
    codeLines: 4,
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1) auxiliary',
      note: 'Index se address seedha calculate hota hai — koi traversal nahi.',
    },
  },
  search: {
    label: 'Search',
    runLabel: 'Run search',
    codeTitle: 'LINEAR_SEARCH(value)',
    code: [
      'LINEAR_SEARCH(value)',
      '  i = 0',
      '  while i < size:',
      '      if a[i] == value → return i',
      '      i = i + 1',
      '  return -1                // not found → O(n) comparisons',
    ],
    codeLines: 6,
    complexity: {
      best: 'O(1) — index 0 par mil gaya',
      average: 'O(n)',
      worst: 'O(n) — last me hai ya nahi hai',
      space: 'O(1) auxiliary',
      note: 'Unsorted array me har element check karna padta hai.',
    },
  },
}

export const ARRAY_OP_ORDER: ArrayOp[] = ['insert', 'delete', 'update', 'search']

export function createArrayState(values: number[] = ARRAY_START_VALUES): ArrayState {
  const slots: (number | null)[] = Array(ARRAY_CAPACITY).fill(null)
  const initial = values.slice(0, ARRAY_CAPACITY)
  initial.forEach((value, index) => {
    slots[index] = value
  })
  return { slots, size: initial.length }
}

export function initialArrayState(): ArrayState {
  return createArrayState(ARRAY_START_VALUES)
}

export function arraySize(state: ArrayState) {
  return state.size
}

export function addressOf(index: number) {
  return `0x${(ARRAY_BASE_ADDRESS + ARRAY_ADDRESS_STEP * index).toString(16).toUpperCase()}`
}

export function idleArrayStep(op: ArrayOp, state: ArrayState): ArrayStep {
  const n = arraySize(state)
  const messages: Record<ArrayOp, string> = {
    insert: `Array ready: ${n} elements index 0–${n - 1} par hain. Value aur pos daal kar Run dabao — pos = ${n} se element end me append hoga.`,
    delete: `Array ready: ${n} elements. Jis index ka element hatana hai woh pos daal kar Run dabao — right wale elements left shift honge.`,
    update: `Array ready: ${n} elements. pos aur naya value daal kar Run dabao — kaunsa memory slot seedha overwrite hota hai dekho.`,
    search: `Array ready: ${n} elements. Target value daal kar Run dabao — linear search index 0 se ek-ek element compare karega.`,
  }
  return {
    state,
    marks: {},
    pointer: null,
    codeLine: null,
    message: messages[op],
    status: 'running',
  }
}

function cloneSlots(state: ArrayState) {
  return state.slots.slice()
}

export function buildArrayTrace(base: ArrayState, op: ArrayOp, input: ArrayInput): ArrayTrace {
  switch (op) {
    case 'insert':
      return traceInsert(base, input)
    case 'delete':
      return traceDelete(base, input)
    case 'update':
      return traceUpdate(base, input)
    case 'search':
      return traceSearch(base, input)
  }
}

function traceInsert(base: ArrayState, input: ArrayInput): ArrayTrace {
  const steps: ArrayStep[] = []
  const n = arraySize(base)
  const start: ArrayState = { slots: cloneSlots(base), size: n }
  const value = parseInteger(input.value)
  const pos = parseInteger(input.pos)

  const push = (step: Omit<ArrayStep, 'status'> & { status: ArrayStep['status'] }) => {
    steps.push(step)
  }

  push({
    state: start,
    marks: {},
    pointer: null,
    codeLine: 0,
    message: `INSERT(value, pos) call hua. Do guards check karenge: pos 0…${n} ke andar hai, aur array me free slot bacha hai (size ${n} / MAX ${ARRAY_CAPACITY}).`,
    status: 'running',
  })

  if (value === null) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 0,
      message: 'Value ek pura integer hona chahiye (jaise 42 ya -7). Insert cancel.',
      status: 'error',
    })
    return { op: 'insert', steps }
  }

  if (pos === null || pos < 0 || pos > n) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 1,
      message: `pos = ${input.pos.trim() || 'khali'} invalid hai. Valid positions 0 se ${n} tak hain: 0 = sabse aage, ${n} = end me append. Insert cancel.`,
      status: 'error',
    })
    return { op: 'insert', steps }
  }

  if (n >= ARRAY_CAPACITY) {
    const marks: Partial<Record<number, Tone>> = {}
    for (let i = 0; i < n; i++) marks[i] = 'compare'
    push({
      state: start,
      marks,
      pointer: null,
      codeLine: 2,
      message: `Array full hai: size = MAX = ${ARRAY_CAPACITY}. Static array me ek bhi free slot nahi bacha → OVERFLOW. Insert cancel.`,
      status: 'error',
    })
    return { op: 'insert', steps }
  }

  const working = cloneSlots(base)
  let shifted = false

  for (let i = n - 1; i >= pos; i--) {
    const moved = working[i] as number
    working[i + 1] = moved
    shifted = true
    push({
      state: { slots: working.slice(), size: n },
      marks: { [i]: 'source', [i + 1]: 'target' },
      pointer: { index: i, label: `i = ${i}` },
      codeLine: 5,
      message: `a[${i + 1}] = a[${i}] → ${moved} ko index ${i} se ${i + 1} par copy kiya. Shift right-to-left kyun? Warna ${moved} overwrite ho jata.`,
      status: 'running',
    })
  }

  if (!shifted) {
    push({
      state: { slots: working.slice(), size: n },
      marks: {},
      pointer: { index: pos, label: `pos = ${pos}` },
      codeLine: 4,
      message: `pos = size = ${n} hai → loop ek baar bhi nahi chala. Koi shift nahi chahiye, seedha index ${n} par likh denge.`,
      status: 'running',
    })
  }

  working[pos] = value
  push({
    state: { slots: working.slice(), size: n + 1 },
    marks: { [pos]: 'insert' },
    pointer: { index: pos, label: `pos = ${pos}` },
    codeLine: 7,
    message: `a[${pos}] = ${value} → naya element apne slot par baith gaya. size ${n} se ${n + 1} ho gaya.`,
    status: 'success',
  })

  push({
    state: { slots: working.slice(), size: n + 1 },
    marks: { [pos]: 'insert' },
    pointer: null,
    codeLine: 8,
    message: `Insert complete — ${n - pos} element shift hue. Worst case (pos = 0) me n shifts → time O(n), extra space O(1). Naya element ka address: ${addressOf(pos)} = base + 4 × ${pos}.`,
    status: 'done',
  })

  return { op: 'insert', steps }
}

function traceDelete(base: ArrayState, input: ArrayInput): ArrayTrace {
  const steps: ArrayStep[] = []
  const n = arraySize(base)
  const start: ArrayState = { slots: cloneSlots(base), size: n }
  const pos = parseInteger(input.pos)

  const push = (step: ArrayStep) => steps.push(step)

  push({
    state: start,
    marks: {},
    pointer: null,
    codeLine: 0,
    message: `DELETE(pos) call hua. Guards: array khaali nahi hai (size ${n}) aur pos 0…${Math.max(n - 1, 0)} ke andar hai.`,
    status: 'running',
  })

  if (n === 0) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 1,
      message: 'Array khaali hai (size = 0) → UNDERFLOW. Delete ke liye pehle koi element hona chahiye.',
      status: 'error',
    })
    return { op: 'delete', steps }
  }

  if (pos === null || pos < 0 || pos >= n) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 2,
      message: `pos = ${input.pos.trim() || 'khali'} invalid hai. Valid indices 0 se ${n - 1} tak hain. Delete cancel.`,
      status: 'error',
    })
    return { op: 'delete', steps }
  }

  const working = cloneSlots(base)
  const target = working[pos] as number

  push({
    state: { slots: working.slice(), size: n },
    marks: { [pos]: 'delete' },
    pointer: { index: pos, label: `pos = ${pos}` },
    codeLine: 3,
    message: `a[${pos}] = ${target} delete hoga. Iske right wale ${n - 1 - pos} element ko ek slot left shift karenge, taaki beech me gap na rahe.`,
    status: 'running',
  })

  for (let i = pos; i < n - 1; i++) {
    const incoming = working[i + 1] as number
    const replaced = working[i] as number
    working[i] = incoming
    push({
      state: { slots: working.slice(), size: n },
      marks: { [i]: 'target', [i + 1]: 'source' },
      pointer: { index: i, label: `i = ${i}` },
      codeLine: 4,
      message: `a[${i}] = a[${i + 1}] → ${incoming} ko index ${i + 1} se ${i} par copy kiya. Slot ${i} par pehle ${replaced} tha — ab woh hat gaya.`,
      status: 'running',
    })
  }

  working[n - 1] = null
  push({
    state: { slots: working.slice(), size: n - 1 },
    marks: {},
    pointer: { index: n - 1, label: `i = ${n - 1}` },
    codeLine: 5,
    message:
      n === 1
        ? `a[0] = EMPTY → last slot clear. size 1 se 0 ho gaya — array ab khaali hai.`
        : `a[${n - 1}] = EMPTY → last slot clear kiya, warna wahi value do baar dikhti. size ${n} se ${n - 1} ho gaya.`,
    status: 'running',
  })

  push({
    state: { slots: working.slice(), size: n - 1 },
    marks: {},
    pointer: null,
    codeLine: 6,
    message: `Delete complete — ${n - 1 - pos} element shift hue. Worst case (pos = 0) me n − 1 shifts → time O(n), extra space O(1).`,
    status: 'done',
  })

  return { op: 'delete', steps }
}

function traceUpdate(base: ArrayState, input: ArrayInput): ArrayTrace {
  const steps: ArrayStep[] = []
  const n = arraySize(base)
  const start: ArrayState = { slots: cloneSlots(base), size: n }
  const value = parseInteger(input.value)
  const pos = parseInteger(input.pos)

  const push = (step: ArrayStep) => steps.push(step)

  push({
    state: start,
    marks: {},
    pointer: null,
    codeLine: 0,
    message: `UPDATE(pos, value) call hua. Guard: pos ${n === 0 ? 'kisi bhi filled index par' : `0…${n - 1} me`} hona chahiye.`,
    status: 'running',
  })

  if (n === 0) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 1,
      message: 'Array khaali hai (size = 0) → update ke liye koi filled index hi nahi hai. Update cancel.',
      status: 'error',
    })
    return { op: 'update', steps }
  }

  if (value === null) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 0,
      message: 'Value ek pura integer hona chahiye (jaise 42). Update cancel.',
      status: 'error',
    })
    return { op: 'update', steps }
  }

  if (pos === null || pos < 0 || pos >= n) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 1,
      message: `pos = ${input.pos.trim() || 'khali'} invalid hai. Valid indices 0 se ${n - 1} tak hain. Update cancel.`,
      status: 'error',
    })
    return { op: 'update', steps }
  }

  const working = cloneSlots(base)
  const previous = working[pos] as number

  push({
    state: { slots: working.slice(), size: n },
    marks: { [pos]: 'compare' },
    pointer: { index: pos, label: `pos = ${pos}` },
    codeLine: 2,
    message: `a[${pos}] ka purana value = ${previous}. Address ${addressOf(pos)} = base + 4 × ${pos} se yeh slot seedha mil gaya — koi loop nahi.`,
    status: 'running',
  })

  working[pos] = value
  push({
    state: { slots: working.slice(), size: n },
    marks: { [pos]: 'insert' },
    pointer: { index: pos, label: `pos = ${pos}` },
    codeLine: 2,
    message: `a[${pos}] = ${value} → purana ${previous} hata, naya ${value} usi memory slot me likh diya. Size wahi ${n} raha.`,
    status: 'success',
  })

  push({
    state: { slots: working.slice(), size: n },
    marks: { [pos]: 'insert' },
    pointer: null,
    codeLine: 3,
    message: 'Update complete — na shift, na traversal: sirf ek memory write → time O(1), extra space O(1).',
    status: 'done',
  })

  return { op: 'update', steps }
}

function traceSearch(base: ArrayState, input: ArrayInput): ArrayTrace {
  const steps: ArrayStep[] = []
  const n = arraySize(base)
  const start: ArrayState = { slots: cloneSlots(base), size: n }
  const value = parseInteger(input.value)

  const push = (step: ArrayStep) => steps.push(step)

  push({
    state: start,
    marks: {},
    pointer: null,
    codeLine: 0,
    message: `LINEAR_SEARCH(value) call hua. Index 0 se ek-ek element compare karenge — array sorted ho ya na ho, dono case me chalega.`,
    status: 'running',
  })

  if (value === null) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 0,
      message: `Target value = ${input.value.trim() || 'khali'} integer nahi hai. Search ke liye pura number daalo (jaise 37).`,
      status: 'error',
    })
    return { op: 'search', steps }
  }

  if (n === 0) {
    push({
      state: start,
      marks: {},
      pointer: null,
      codeLine: 5,
      message: 'Array khaali hai (size = 0) → ek bhi comparison possible nahi. return −1 (value nahi mili).',
      status: 'error',
    })
    return { op: 'search', steps }
  }

  for (let i = 0; i < n; i++) {
    const current = base.slots[i] as number
    if (current === value) {
      push({
        state: { slots: cloneSlots(base), size: n },
        marks: { [i]: 'found' },
        pointer: { index: i, label: `i = ${i}` },
        codeLine: 3,
        message: `Mil gaya! a[${i}] = ${current} == ${value}. ${i + 1} comparisons ke baad index ${i} return hoga. Best case O(1) yahin hota hai.`,
        status: 'success',
      })
      return { op: 'search', steps }
    }
    push({
      state: { slots: cloneSlots(base), size: n },
      marks: { [i]: 'compare' },
      pointer: { index: i, label: `i = ${i}` },
      codeLine: 3,
      message: `a[${i}] = ${current} ≠ ${value} → match nahi. i = i + 1 karke agla element check karenge.`,
      status: 'running',
    })
  }

  push({
    state: { slots: cloneSlots(base), size: n },
    marks: {},
    pointer: null,
    codeLine: 5,
    message: `Poore ${n} elements compare ho gaye, ${value} array me nahi mila → return −1. Worst case me n comparisons = O(n).`,
    status: 'done',
  })

  return { op: 'search', steps }
}
