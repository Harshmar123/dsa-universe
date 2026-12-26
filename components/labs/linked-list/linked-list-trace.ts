import type { ArrayStepStatus, Tone } from '@/components/labs/array/array-trace'
import type { OpMeta } from '@/components/labs/array/array-trace'
import { parseInteger } from '@/lib/parse-int'

export const LL_MAX_NODES = 5
export const LL_START_VALUES = [12, 25, 37]
export const LL_ADDRESS_BASE = 0x2000
export const LL_ADDRESS_STEP = 0x20

export type LLOp = 'insert' | 'delete' | 'search'

export type LLNode = {
  id: string
  value: number
  address: number
}

/**
 * A linked list is fully described by its nodes, the head pointer and every
 * node's `next` pointer. `nodes` only fixes the on-screen layout order.
 */
export type LLState = {
  nodes: LLNode[]
  head: string | null
  next: Record<string, string | null>
}

export type LLPointers = {
  prev?: string
  curr?: string
  temp?: string
}

export type LLStep = {
  state: LLState
  marks: Record<string, Tone>
  /** Links that just changed or are being followed, keyed by the `from` node id. */
  linkTones: Record<string, 'changed'>
  pointers: LLPointers
  pending: { value: number; slot: number } | null
  codeLine: number | null
  message: string
  status: ArrayStepStatus
}

export type LLTrace = {
  op: LLOp
  steps: LLStep[]
}

export type LLInput = {
  value: string
  pos: string
}

export const LL_OP_META: Record<LLOp, OpMeta> = {
  insert: {
    label: 'Insert',
    runLabel: 'Run insert',
    codeTitle: 'INSERT(value, pos)',
    code: [
      'INSERT(value, pos)',
      '  if pos < 0 || pos > length → ERROR',
      '  if length == MAX → OVERFLOW',
      '  newNode ← Node(value)      // data = value, next = NULL',
      '  if pos == 0:',
      '      newNode.next ← head',
      '      head ← newNode',
      '  else:',
      '      prev ← head ; i ← 0',
      '      while i < pos − 1:',
      '          prev ← prev.next ; i ← i + 1',
      '      newNode.next ← prev.next',
      '      prev.next ← newNode',
      '  length ← length + 1        // worst case: n hops → O(n)',
    ],
    codeLines: 14,
    complexity: {
      best: 'O(1) — pos = 0 (insert at head)',
      average: 'O(n)',
      worst: 'O(n) — pos = n (insert at tail)',
      space: 'O(1) auxiliary + ek naya node',
      note: 'Head insert me sirf 2 pointer updates. Aage badhne ke liye head se traverse karna padta hai.',
    },
  },
  delete: {
    label: 'Delete',
    runLabel: 'Run delete',
    codeTitle: 'DELETE(pos)',
    code: [
      'DELETE(pos)',
      '  if head == NULL → UNDERFLOW',
      '  if pos < 0 || pos >= length → ERROR',
      '  if pos == 0:',
      '      temp ← head',
      '      head ← head.next',
      '      free(temp)',
      '  else:',
      '      prev ← head ; i ← 0',
      '      while i < pos − 1:',
      '          prev ← prev.next ; i ← i + 1',
      '      temp ← prev.next',
      '      prev.next ← temp.next',
      '      free(temp)',
      '  length ← length − 1        // worst case: n − 1 hops → O(n)',
    ],
    codeLines: 15,
    complexity: {
      best: 'O(1) — pos = 0 (delete head)',
      average: 'O(n)',
      worst: 'O(n) — last node delete',
      space: 'O(1) auxiliary',
      note: 'Delete karne se pehle target tak pahunchna padta hai, isliye beech/tail delete O(n) hai.',
    },
  },
  search: {
    label: 'Search',
    runLabel: 'Run search',
    codeTitle: 'SEARCH(value)',
    code: [
      'SEARCH(value)',
      '  curr ← head ; i ← 0',
      '  while curr ≠ NULL:',
      '      if curr.data == value → return i',
      '      curr ← curr.next ; i ← i + 1',
      '  return −1                  // not found → O(n) comparisons',
    ],
    codeLines: 6,
    complexity: {
      best: 'O(1) — head par match',
      average: 'O(n)',
      worst: 'O(n) — last node / not found',
      space: 'O(1) auxiliary',
      note: 'Linked list me random access nahi hai — search hamesha head se linear hoti hai.',
    },
  },
}

export const LL_OP_ORDER: LLOp[] = ['insert', 'delete', 'search']

export function nodeId(address: number) {
  return `n${address.toString(16)}`
}

export function hexAddress(address: number) {
  return `0x${address.toString(16).toUpperCase()}`
}

export function initialLLState(): LLState {
  const nodes: LLNode[] = LL_START_VALUES.map((value, index) => {
    const address = LL_ADDRESS_BASE + index * LL_ADDRESS_STEP
    return { id: nodeId(address), value, address }
  })
  const next: Record<string, string | null> = {}
  nodes.forEach((node, index) => {
    next[node.id] = nodes[index + 1]?.id ?? null
  })
  return { nodes, head: nodes[0]?.id ?? null, next }
}

export function llLength(state: LLState) {
  return state.nodes.length
}

export function headValue(state: LLState) {
  return state.nodes.find((node) => node.id === state.head)?.value ?? null
}

function clone(state: LLState): LLState {
  return { nodes: state.nodes.slice(), head: state.head, next: { ...state.next } }
}

function valueOf(state: LLState, id: string | null | undefined) {
  if (!id) return null
  return state.nodes.find((node) => node.id === id)?.value ?? null
}

function nextFreeAddress(state: LLState) {
  const highest = state.nodes.reduce(
    (max, node) => Math.max(max, node.address),
    LL_ADDRESS_BASE - LL_ADDRESS_STEP,
  )
  return highest + LL_ADDRESS_STEP
}

function makePush(steps: LLStep[]) {
  return (
    fields: Pick<LLStep, 'state' | 'message' | 'status' | 'codeLine'> & Partial<LLStep>,
  ) => {
    steps.push({
      marks: {},
      linkTones: {},
      pointers: {},
      pending: null,
      ...fields,
    })
  }
}

export function idleLLStep(op: LLOp, state: LLState): LLStep {
  const n = state.nodes.length
  const first = headValue(state)
  const messages: Record<LLOp, string> = {
    insert: `List ready: ${n} nodes, head → ${first ?? 'NULL'}. Value aur pos daal kar Run dabao — pos 0 = insert at head, pos ${n} = insert at tail.`,
    delete: `List ready: ${n} nodes. Kis position ka node hatana hai woh pos daal kar Run dabao — pos 0 = head, pos ${Math.max(n - 1, 0)} = tail.`,
    search: `List ready: ${n} nodes. Target value daal kar Run dabao — curr pointer head se shuru hokar ek-ek node compare karega.`,
  }
  return {
    state,
    marks: {},
    linkTones: {},
    pointers: {},
    pending: null,
    codeLine: null,
    message: messages[op],
    status: 'running',
  }
}

export function buildLLTrace(base: LLState, op: LLOp, input: LLInput): LLTrace {
  switch (op) {
    case 'insert':
      return traceInsert(base, input)
    case 'delete':
      return traceDelete(base, input)
    case 'search':
      return traceSearch(base, input)
  }
}

function traceInsert(startState: LLState, input: LLInput): LLTrace {
  const steps: LLStep[] = []
  const push = makePush(steps)
  const n = startState.nodes.length
  const value = parseInteger(input.value)
  const pos = parseInteger(input.pos)

  push({
    state: startState,
    codeLine: 0,
    status: 'running',
    message: `INSERT(value, pos) call hua. Guards: pos 0…${n} ke andar ho, aur list me jagah ho (length ${n} / MAX ${LL_MAX_NODES}).`,
  })

  if (value === null) {
    push({
      state: startState,
      codeLine: 0,
      status: 'error',
      message: 'Value ek pura integer hona chahiye (jaise 42). Insert cancel.',
    })
    return { op: 'insert', steps }
  }

  if (pos === null || pos < 0 || pos > n) {
    push({
      state: startState,
      codeLine: 1,
      status: 'error',
      message: `pos = ${input.pos.trim() || 'khali'} invalid hai. Valid positions 0 se ${n} tak: 0 = head, ${n} = tail. Insert cancel.`,
    })
    return { op: 'insert', steps }
  }

  if (n >= LL_MAX_NODES) {
    push({
      state: startState,
      codeLine: 2,
      status: 'error',
      message: `List full hai: length = MAX = ${LL_MAX_NODES}. Demo me naya node allocate nahi ho sakta → OVERFLOW. Insert cancel.`,
    })
    return { op: 'insert', steps }
  }

  const address = nextFreeAddress(startState)
  const node: LLNode = { id: nodeId(address), value, address }
  const pending = { value, slot: Math.min(pos, LL_MAX_NODES - 1) }

  push({
    state: startState,
    codeLine: 3,
    status: 'running',
    pending,
    message: `Naya node allocate: data = ${value}, next = NULL, address = ${hexAddress(address)}. Ye abhi kisi node se linked nahi hai — upar draft (pending) ke roop me dikh raha hai.`,
  })

  if (pos === 0 && n === 0) {
    const nextState = clone(startState)
    nextState.nodes = [node]
    nextState.head = node.id
    nextState.next = { [node.id]: null }
    push({
      state: nextState,
      codeLine: 6,
      status: 'success',
      marks: { [node.id]: 'insert' },
      message:
        'List khaali thi (head == NULL) → newNode.next = NULL aur head = newNode. Ab yehi ekmatra node hai.',
    })
    push({
      state: nextState,
      codeLine: 13,
      status: 'done',
      message: 'Insert complete — khaali list me sirf 2 pointer updates: time O(1), extra space O(1).',
    })
    return { op: 'insert', steps }
  }

  if (pos === 0) {
    const oldHeadId = startState.head as string
    const oldHeadValue = valueOf(startState, oldHeadId)

    const linked = clone(startState)
    linked.nodes = [node, ...linked.nodes]
    linked.next[node.id] = oldHeadId
    push({
      state: linked,
      codeLine: 5,
      status: 'running',
      marks: { [node.id]: 'insert' },
      linkTones: { [node.id]: 'changed' },
      message: `newNode.next = head → naya node (${value}) purane head (${oldHeadValue}) ko point kar raha hai. Lekin head pointer abhi bhi purane node par hai.`,
    })

    const moved = clone(linked)
    moved.head = node.id
    push({
      state: moved,
      codeLine: 6,
      status: 'success',
      marks: { [node.id]: 'found' },
      linkTones: { [node.id]: 'changed' },
      message: `head = newNode → bas ek pointer update. Naya node ab official head hai (${value} → ${oldHeadValue} → …).`,
    })

    push({
      state: moved,
      codeLine: 13,
      status: 'done',
      message:
        'Head insert complete — koi traversal nahi hui, sirf 2 pointer updates: time O(1), extra space O(1).',
    })
    return { op: 'insert', steps }
  }

  const state = clone(startState)
  const headId = startState.head as string

  push({
    state,
    codeLine: 8,
    status: 'running',
    pending,
    pointers: { prev: headId },
    message: `prev = head, i = 0 → start node ${valueOf(startState, headId)}. Insert index ${pos} hai, toh prev ko index ${pos - 1} tak le jana hoga.`,
  })

  if (pos === 1) {
    push({
      state,
      codeLine: 9,
      status: 'running',
      pending,
      pointers: { prev: headId },
      message: 'i = 0 aur pos − 1 = 0 → while condition (0 < 0) false. Loop skip, prev = head hi rahega.',
    })
  }

  for (let i = 0; i < pos - 1; i++) {
    const fromId = state.nodes[i].id
    const toId = state.nodes[i + 1].id
    push({
      state,
      codeLine: 10,
      status: 'running',
      pending,
      pointers: { prev: toId },
      linkTones: { [fromId]: 'changed' },
      marks: { [toId]: 'read' },
      message: `prev = prev.next → i = ${i} se ${i + 1}. Ab prev node ${state.nodes[i + 1].value} par hai (arrow follow kiya).`,
    })
  }

  const prevIndex = pos - 1
  const prevId = state.nodes[prevIndex].id
  const prevValue = valueOf(state, prevId)

  if (pos === n) {
    push({
      state,
      codeLine: 9,
      status: 'running',
      pending,
      pointers: { prev: prevId },
      message: `i = ${n - 1} = pos − 1 → loop yahin ruk gaya. prev list ka last node hai (${prevValue}), aur uska next NULL hai.`,
    })

    push({
      state,
      codeLine: 11,
      status: 'running',
      pending,
      pointers: { prev: prevId },
      message:
        'newNode.next = prev.next → prev last node hai, uska next NULL hai, toh newNode.next = NULL. Naya node abhi pending hai.',
    })

    const attached = clone(state)
    attached.nodes = [...attached.nodes, node]
    attached.next[node.id] = null
    attached.next[prevId] = node.id
    push({
      state: attached,
      codeLine: 12,
      status: 'success',
      pointers: { prev: prevId },
      marks: { [node.id]: 'found' },
      linkTones: { [prevId]: 'changed' },
      message: `prev.next = newNode → ${prevValue} ka next ab naya node (${value}) hai, aur uska next NULL — yahi naya tail hai.`,
    })

    push({
      state: attached,
      codeLine: 13,
      status: 'done',
      message: `Tail insert complete — ${prevIndex} hops traverse kiye. Worst case me ${LL_MAX_NODES - 1} nodes tak chalna padta hai → time O(n), extra space O(1).`,
    })
    return { op: 'insert', steps }
  }

  const linked = clone(state)
  linked.nodes = linked.nodes.slice(0, pos).concat(node, linked.nodes.slice(pos))
  linked.next[node.id] = linked.next[prevId] ?? null
  const currValue = valueOf(state, linked.next[node.id])

  push({
    state: linked,
    codeLine: 11,
    status: 'running',
    pointers: { prev: prevId },
    marks: { [node.id]: 'insert' },
    linkTones: { [node.id]: 'changed' },
    message: `newNode.next = prev.next → naya node (${value}) abhi ${currValue} ko point kar raha hai. prev.next abhi bhi ${currValue} par hai, isliye abhi do arrows usi node par ja rahe hain.`,
  })

  const attached = clone(linked)
  attached.next[prevId] = node.id
  push({
    state: attached,
    codeLine: 12,
    status: 'success',
    pointers: { prev: prevId },
    marks: { [node.id]: 'found' },
    linkTones: { [prevId]: 'changed' },
    message: `prev.next = newNode → ${prevValue} ab seedha naya node (${value}) ko point karta hai, aur naya node ${currValue} ko. Beech me insert complete.`,
  })

  push({
    state: attached,
    codeLine: 13,
    status: 'done',
    message: `Insert complete — ${prevIndex} hops traverse kiye. Worst case me n nodes tak → time O(n), extra space O(1).`,
  })

  return { op: 'insert', steps }
}

function traceDelete(startState: LLState, input: LLInput): LLTrace {
  const steps: LLStep[] = []
  const push = makePush(steps)
  const n = startState.nodes.length
  const pos = parseInteger(input.pos)

  push({
    state: startState,
    codeLine: 0,
    status: 'running',
    message: `DELETE(pos) call hua. Guards: list khaali nahi hai (head ≠ NULL) aur pos 0…${Math.max(n - 1, 0)} ke andar hai.`,
  })

  if (n === 0) {
    push({
      state: startState,
      codeLine: 1,
      status: 'error',
      message: 'List khaali hai (head == NULL) → UNDERFLOW. Delete ke liye kam se kam ek node chahiye.',
    })
    return { op: 'delete', steps }
  }

  if (pos === null || pos < 0 || pos >= n) {
    push({
      state: startState,
      codeLine: 2,
      status: 'error',
      message: `pos = ${input.pos.trim() || 'khali'} invalid hai. Valid positions 0…${n - 1}: 0 = delete head, ${n - 1} = delete tail. Delete cancel.`,
    })
    return { op: 'delete', steps }
  }

  if (pos === 0) {
    const headId = startState.head as string
    const deletedValue = valueOf(startState, headId)
    const afterId = startState.next[headId] ?? null
    const afterValue = valueOf(startState, afterId)

    const moved = clone(startState)
    moved.head = afterId
    push({
      state: moved,
      codeLine: 5,
      status: 'running',
      marks: { [headId]: 'delete' },
      pointers: { temp: headId },
      message: `temp = head (node ${deletedValue}) aur head = head.next → head ab ${afterId ? `node ${afterValue}` : 'NULL'} par shift ho gaya. temp abhi bhi ${afterId ? `${afterValue}` : 'NULL'} ko point kar raha hai.`,
    })

    const freed = clone(moved)
    freed.nodes = freed.nodes.filter((node) => node.id !== headId)
    delete freed.next[headId]
    push({
      state: freed,
      codeLine: 6,
      status: 'success',
      message: `free(temp) → node ${deletedValue} ki memory release. ${afterId ? `List ab ${afterValue} se shuru hoti hai.` : 'List ab khaali hai (head == NULL).'}`,
    })

    push({
      state: freed,
      codeLine: 14,
      status: 'done',
      message: 'Head delete complete — koi traversal nahi, sirf ek head update → time O(1), extra space O(1).',
    })
    return { op: 'delete', steps }
  }

  const state = clone(startState)
  const headId = startState.head as string

  push({
    state,
    codeLine: 8,
    status: 'running',
    pointers: { prev: headId },
    message: `prev = head, i = 0 → start node ${valueOf(startState, headId)}. Delete index ${pos} par hai, toh prev ko index ${pos - 1} tak le jayenge.`,
  })

  if (pos === 1) {
    push({
      state,
      codeLine: 9,
      status: 'running',
      pointers: { prev: headId },
      message: 'i = 0 aur pos − 1 = 0 → while condition false. Loop skip, prev = head (index 0) hi rahega.',
    })
  }

  for (let i = 0; i < pos - 1; i++) {
    const fromId = state.nodes[i].id
    const toId = state.nodes[i + 1].id
    push({
      state,
      codeLine: 10,
      status: 'running',
      pointers: { prev: toId },
      linkTones: { [fromId]: 'changed' },
      marks: { [toId]: 'read' },
      message: `prev = prev.next → i = ${i} se ${i + 1}. Ab prev node ${state.nodes[i + 1].value} par hai.`,
    })
  }

  const prevId = state.nodes[pos - 1].id
  const prevValue = valueOf(state, prevId)
  const tempId = state.nodes[pos].id
  const tempValue = valueOf(state, tempId)
  const afterId = state.next[tempId] ?? null
  const afterValue = valueOf(state, afterId)

  push({
    state,
    codeLine: 11,
    status: 'running',
    pointers: { prev: prevId, temp: tempId },
    marks: { [tempId]: 'delete' },
    message: `temp = prev.next → delete target mil gaya: node ${tempValue}. Isko temp me sambhal ke rakha, kyunki link todne ke baad yeh list se hat jayega.`,
  })

  const bypassed = clone(state)
  bypassed.next[prevId] = afterId
  bypassed.nodes = bypassed.nodes.filter((node) => node.id !== tempId)
  delete bypassed.next[tempId]
  push({
    state: bypassed,
    codeLine: 12,
    status: 'success',
    pointers: { prev: prevId },
    linkTones: { [prevId]: 'changed' },
    message: `prev.next = temp.next → ${prevValue} ab seedha ${afterId ? `node ${afterValue}` : 'NULL'} ko point karta hai. temp (${tempValue}) list se bypass ho gaya aur free(temp) se memory release.`,
  })

  push({
    state: bypassed,
    codeLine: 14,
    status: 'done',
    message: `Delete complete — ${pos - 1} hops traverse kiye. Target tak pahunchna padta hai → worst case O(n) time, O(1) extra space.`,
  })

  return { op: 'delete', steps }
}

function traceSearch(startState: LLState, input: LLInput): LLTrace {
  const steps: LLStep[] = []
  const push = makePush(steps)
  const n = startState.nodes.length
  const value = parseInteger(input.value)

  push({
    state: startState,
    codeLine: 0,
    status: 'running',
    message:
      'SEARCH(value) call hua. head se shuru karke curr pointer ko ek-ek node par aage badhayenge jab tak NULL na mile.',
  })

  if (value === null) {
    push({
      state: startState,
      codeLine: 0,
      status: 'error',
      message: `Target value = ${input.value.trim() || 'khali'} integer nahi hai. Search ke liye pura number daalo (jaise 25).`,
    })
    return { op: 'search', steps }
  }

  if (n === 0) {
    push({
      state: startState,
      codeLine: 5,
      status: 'done',
      message: `head == NULL → curr = NULL, loop chalega hi nahi. ${value} nahi mila → return −1.`,
    })
    return { op: 'search', steps }
  }

  let currId: string | null = startState.head

  push({
    state: startState,
    codeLine: 1,
    status: 'running',
    pointers: { curr: currId as string },
    message: `curr = head (node ${valueOf(startState, currId)}), i = 0. Har node par curr.data ko target (${value}) se compare karenge.`,
  })

  let index = 0
  while (currId) {
    const node = startState.nodes.find((candidate) => candidate.id === currId)
    if (!node) break

    if (node.value === value) {
      push({
        state: startState,
        codeLine: 3,
        status: 'success',
        pointers: { curr: node.id },
        marks: { [node.id]: 'found' },
        message: `curr.data = ${node.value} == ${value} → mil gaya! return ${index}. ${index + 1} comparisons lage — best case O(1) yahin hai.`,
      })
      return { op: 'search', steps }
    }

    push({
      state: startState,
      codeLine: 3,
      status: 'running',
      pointers: { curr: node.id },
      marks: { [node.id]: 'compare' },
      message: `curr.data = ${node.value} ≠ ${value} → match nahi. Agle node par chalein.`,
    })

    const nextId = startState.next[node.id] ?? null
    if (nextId) {
      push({
        state: startState,
        codeLine: 4,
        status: 'running',
        pointers: { curr: nextId },
        message: `curr = curr.next ; i = ${index + 1} → ab curr node ${valueOf(startState, nextId)} par hai (${index + 1} comparisons ho chuke).`,
      })
    } else {
      push({
        state: startState,
        codeLine: 5,
        status: 'done',
        message: `curr = curr.next = NULL → loop khatam. ${value} list me nahi hai → return −1. Worst case me poore ${n} nodes compare hue = O(n).`,
      })
    }

    currId = nextId
    index += 1
  }

  return { op: 'search', steps }
}
