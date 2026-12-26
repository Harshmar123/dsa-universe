# DSA UNIVERSE — Development Status

_Interactive 3D Data Structures & Algorithms Learning Platform · MAKAUT R25 B.Tech CSE_

## Phase 1 — complete and verified in the browser

| Area | Route | Status |
| --- | --- | --- |
| Dashboard: hero, 5 module cards, syllabus stats, live-lab cards, lesson strip | `/` | Done |
| Array 3D lab: insert / delete / update / search, step playback, pseudocode, complexity, memory-address math | `/labs/array` | Done |
| Singly Linked List 3D lab: insert at head/tail/index, delete at head/tail/index, search, live pointers (head, prev, curr, temp) | `/labs/linked-list` | Done |
| Lesson 01: Data and Information — Hinglish theory, formal definitions, difference table, processing cycle, interactive demo, dry run, exam corner, 4-MCQ quiz | `/learn/data-and-information` | Done |
| Local progress (lesson complete + best quiz score) synced across dashboard, lesson and sidebar | `localStorage` (`dsa-universe.progress.v1`) | Done |
| Responsive layout + mobile navigation drawer + collapsible desktop sidebar | all routes | Done |
| WebGL guard: 2D fallback when a WebGL context cannot be created, plus runtime error boundary | both labs | Done |

### How the labs work

- **Single source of truth:** each operation is a pure function in
  `components/labs/array/array-trace.ts` or `components/labs/linked-list/linked-list-trace.ts`.
  It returns a list of step snapshots (data, highlight tones, pointers, pseudocode line, Hinglish
  narration). The 3D scene and the pseudocode panel both render the same snapshot — nothing is
  animated from dummy data.
- **Playback:** `hooks/use-trace-player.ts` provides play / pause / previous / next / jump /
  reset / speed (0.5×–2×). The first step commits the visible state, the final step commits it as
  the new base for the next operation.
- **3D:** React Three Fiber + Drei. Scenes are dynamically imported on the client, wrapped in
  `Stage3D` (WebGL detection + error boundary). Labels are WebGL text (Troika via Drei `<Text>`)
  with a self-hosted JetBrains Mono font in `public/fonts/`, so there are no DOM overlays inside
  the canvas. OrbitControls pans are disabled; drag rotates, scroll zooms, and "Reset view"
  restores the camera.
- **Guard rails:** invalid input, UNDERFLOW, OVERFLOW, out-of-range positions and full lists
  produce narrated error steps instead of silent failures.
- **Demo limits:** Array capacity `MAX = 8`, linked list `MAX = 5` nodes — small enough for every
  slot and pointer to stay readable. The UI states these limits explicitly.

### Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 ·
React Three Fiber 9 · Drei 10 · Three.js · Framer Motion · Lucide icons.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build check
```

## Verification log (Phase 1)

Checked in the running app with a real browser session (desktop 1440×900 and mobile 390×844):

- Array: invalid position error step, insert with right-to-left shifts, delete with left shifts
  and empty-slot clear, update in place, linear search both scanning and found states.
- Linked list: insert at head (pending draft node → two pointer updates → O(1) note), insert at
  index 2 (traversal, two arrows pointing at `curr`, then rewire), insert at tail (NULL handling),
  delete at index 1 (`temp`, bypass, free), search found.
- Pseudocode line highlight follows each step; step counter and timeline jump work; reset returns
  to the initial example; camera reset works.
- Lesson: processing demo (Average / Highest), 4-question quiz with per-question explanations,
  wrong-answer and perfect-score paths, "Try again", "Mark as complete".
- Progress persists after reload and updates the module card (1/8), the lesson strip and the
  sidebar (1/55 topics).
- Mobile: drawer open/close (Escape + link click), hero and module cards, both 3D labs with
  fitted/centred scenes, lesson reading layout.
- Console: no app errors. One third-party warning (`THREE.Clock` deprecation from Three.js 0.188
  internals) remains.
- `pnpm exec tsc --noEmit` passes; `pnpm build` (production) compiles, type-checks and prerenders
  all four routes (`/`, `/labs/array`, `/labs/linked-list`, `/learn/data-and-information`).

## Phase 2 — next

- **Module 1:** remaining 7 topics (data type/ADT/data structure, classification, need for data
  structures, algorithms & programs, algorithm representation, analysis, asymptotic notations)
  with an interactive complexity graph for O(1) … O(n!).
- **Module 2:** list ADT notes, doubly / circular / circular doubly linked list labs, polynomial
  and sparse-matrix representations.
- **Module 3 labs:** stack, circular queue, call-stack frames, Tower of Hanoi, infix → postfix,
  postfix evaluation.
- **Module 4 labs:** binary tree, BST, AVL rotations, B-tree split, B+ tree leaves, heap
  insert/extract, graph DFS/BFS with edge classification.
- **Module 5 labs:** bubble/insertion/selection/quick/merge/radix sort traces, binary +
  interpolation search, hash table with collision resolution.
- **Platform:** topic search, Code Lab (C/C++), Practice, module quizzes, MAKAUT exam prep area,
  progress page with weak-topic analysis, glossary, optional accounts/cloud sync.
- **SEO/quality:** per-topic metadata, sitemap, automated tests (Vitest + Playwright).

## Known limitations (Phase 1)

- Progress is stored locally in the browser only (per the spec: local-first, accounts optional).
- Only 3 of 55 topics have live content (2 lab topics + Lesson 01); every other topic is clearly
  labelled "Phase 2" and is never presented as complete.
- 3D scenes rely on WebGL; when unavailable, labs show a functional 2D strip view with the same
  narration and pseudocode.
- `THREE.Clock` deprecation warning comes from Three.js internals used by the 3D libraries.
