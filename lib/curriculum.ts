export type Topic = {
  title: string
  /** Present only when a real page exists for the topic. */
  href?: string
  kind?: 'lesson' | 'lab'
}

export type CourseModule = {
  id: number
  code: string
  title: string
  subtitle: string
  lectures: number
  summary: string
  status: 'lesson' | 'labs' | 'upcoming'
  statusLabel: string
  topics: Topic[]
}

const MODULE_DEFINITIONS: CourseModule[] = [
  {
    id: 1,
    code: 'M1',
    title: 'Introduction',
    subtitle: 'Foundations of data structures and algorithm analysis',
    lectures: 4,
    summary: 'Data se information tak, ADT se Big-O tak — algorithm ki neev yahan padhti hai.',
    status: 'lesson',
    statusLabel: '10 topics live',
    topics: [
      {
        title: 'Data and Information',
        href: '/learn/data-and-information',
        kind: 'lesson',
      },
      { title: 'Data Type, Abstract Data Type and Data Structure' },
      { title: 'Classification of Data Structures' },
      { title: 'Need for Data Structures' },
      { title: 'Algorithms and Programs' },
      { title: 'Algorithm Representation' },
      { title: 'Algorithm Analysis' },
      { title: 'Correctness Proofs and Loop Invariants' },
      { title: 'Induction and Recurrence Analysis' },
      { title: 'Asymptotic Notations' },
    ],
  },
  {
    id: 2,
    code: 'M2',
    title: 'Non-Restricted Linear Data Structures',
    subtitle: 'Lists, arrays and linked representations',
    lectures: 9,
    summary: 'Array ki contiguous memory aur linked list ke pointers — dono ke 3D labs live hain.',
    status: 'labs',
    statusLabel: '11 topics live',
    topics: [
      { title: 'List / Linear List ADT' },
      { title: 'Sequential and Linked Representation' },
      {
        title: 'Array and Multidimensional Linearization',
        href: '/labs/array',
        kind: 'lab',
      },
      { title: 'Polynomial Representation Using Array' },
      { title: 'Sparse Matrix Using Array' },
      { title: 'Linked List Fundamentals' },
      { title: 'Singly Linked List', href: '/labs/linked-list', kind: 'lab' },
      { title: 'Doubly Linked List' },
      { title: 'Circular Linked List' },
      { title: 'Circular Doubly Linked List' },
      { title: 'Polynomial Using Linked List' },
    ],
  },
  {
    id: 3,
    code: 'M3',
    title: 'Restricted Linear Data Structures',
    subtitle: 'Stacks, recursion, queues and deques',
    lectures: 6,
    summary: 'Stack, queue, recursion aur Tower of Hanoi — LIFO aur FIFO ka poora khel.',
    status: 'lesson',
    statusLabel: '11 lessons',
    topics: [
      { title: 'Stack ADT' },
      { title: 'Stack Using Array and Linked List' },
      { title: 'Infix to Postfix Conversion' },
      { title: 'Postfix Evaluation' },
      { title: 'Recursion and Call Stack' },
      { title: 'Tail Recursion' },
      { title: 'Tower of Hanoi' },
      { title: 'Queue ADT and Implementations' },
      { title: 'Circular Queue' },
      { title: 'Queue Using Linked List' },
      { title: 'Deque' },
    ],
  },
  {
    id: 4,
    code: 'M4',
    title: 'Nonlinear Data Structures',
    subtitle: 'Trees, heaps and graph structures',
    lectures: 9,
    summary: 'Binary tree se AVL, heap aur graphs tak — hierarchy aur networks ko dekho.',
    status: 'lesson',
    statusLabel: '13 lessons',
    topics: [
      { title: 'Tree Terminology and Binary Trees' },
      { title: 'Binary Tree Representation' },
      { title: 'Tree Traversals' },
      { title: 'Threaded Binary Tree' },
      { title: 'Binary Search Tree' },
      { title: 'AVL Tree' },
      { title: 'B-Tree' },
      { title: 'B+ Tree' },
      { title: 'Heap and Priority Queue' },
      { title: 'Heap Sort' },
      { title: 'Graph Representation' },
      { title: 'DFS and Edge Types' },
      { title: 'BFS' },
    ],
  },
  {
    id: 5,
    code: 'M5',
    title: 'Sorting and Searching',
    subtitle: 'Ordering, lookup and hashing',
    lectures: 8,
    summary: 'Bubble se Quick sort, binary search se hashing — comparisons live count honge.',
    status: 'lesson',
    statusLabel: '12 lessons',
    topics: [
      { title: 'Sorting Fundamentals' },
      { title: 'Bubble Sort' },
      { title: 'Insertion Sort' },
      { title: 'Selection Sort' },
      { title: 'Quick Sort' },
      { title: 'Merge Sort' },
      { title: 'Radix Sort' },
      { title: 'Sequential Search and Sentinel' },
      { title: 'Binary Search' },
      { title: 'Interpolation Search' },
      { title: 'Hashing and Hash Functions' },
      { title: 'Collision Resolution' },
    ],
  },
]

export function topicSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const MODULES: CourseModule[] = MODULE_DEFINITIONS.map((module) => ({
  ...module,
  topics: module.topics.map((topic) => ({
    ...topic,
    href: topic.href ?? `/learn/${topicSlug(topic.title)}`,
    kind: topic.kind ?? 'lesson',
  })),
}))

/** Progress ids reuse the final URL segment, e.g. /learn/data-and-information → data-and-information. */
export function topicIdFromHref(href?: string) {
  if (!href) return null
  const segments = href.split('/').filter(Boolean)
  return segments.length > 0 ? segments[segments.length - 1] : null
}

export const TOTAL_TOPICS = MODULES.reduce((sum, module) => sum + module.topics.length, 0)
export const TOTAL_LECTURES = MODULES.reduce((sum, module) => sum + module.lectures, 0)

export const LIVE_LAB_COUNT = MODULES.reduce(
  (sum, module) => sum + module.topics.filter((topic) => topic.kind === 'lab').length,
  0,
)

/** All syllabus topics now have a lesson route or an interactive lab. */
export const LIVE_TOPIC_IDS = MODULES.flatMap((module) =>
  module.topics.map((topic) => topicIdFromHref(topic.href)).filter((id): id is string => Boolean(id)),
)

export function getModuleByNumber(id: number) {
  return MODULES.find((module) => module.id === id)
}
