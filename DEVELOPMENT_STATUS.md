# DSA UNIVERSE — Development Status

_Interactive Data Structures, Algorithms and Artificial Intelligence study platform · Foundations to advanced reasoning_

## Core platform

| Area | Route | Status |
| --- | --- | --- |
| Dashboard: DSA course map, AI track, lesson entry points and progress | `/` | Done |
| Array 3D lab: insert / delete / update / search, step playback, pseudocode, complexity, memory-address math | `/labs/array` | Done |
| Singly Linked List 3D lab: insert at head/tail/index, delete at head/tail/index, search, live pointers (head, prev, curr, temp) | `/labs/linked-list` | Done |
| DSA topic lessons with 3D concept lab, guided notes, proof lens, examples and complexity | `/learn/[topicId]` | Done |
| AI course: 8 modules, 62 lessons, layered explanations, challenges and 3D examples | `/ai`, `/ai/[topicId]` | Done |
| Local progress for DSA and AI lessons synced across dashboard, lesson and sidebar | `localStorage` (`dsa-universe.progress.v1`) | Done |
| Responsive layout + mobile navigation drawer + collapsible desktop sidebar | all routes | Done |
| WebGL guard: 2D fallback when a WebGL context cannot be created, plus runtime error boundary | all 3D routes | Done |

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

## Verification log

Previously checked the original labs and lesson in a real browser session:

- Array: invalid position error step, insert with right-to-left shifts, delete with left shifts
  and empty-slot clear, update in place, linear search both scanning and found states.
- Linked list: insert at head (pending draft node → two pointer updates → O(1) note), insert at
  index 2 (traversal, two arrows pointing at `curr`, then rewire), insert at tail (NULL handling),
  delete at index 1 (`temp`, bypass, free), search found.
- Pseudocode line highlight follows each step; step counter and timeline jump work; reset returns
  to the initial example; camera reset works.
- Lesson: processing demo (Average / Highest), 4-question quiz with per-question explanations,
  wrong-answer and perfect-score paths, "Try again", "Mark as complete".
- Progress persists after reload and updates the module card and course sidebar.
- Mobile: drawer open/close (Escape + link click), hero and module cards, both 3D labs with
  fitted/centred scenes, lesson reading layout.
- Console: no app errors. One third-party warning (`THREE.Clock` deprecation from Three.js 0.188
  internals) remains.
- Current additions: the production build type-checks and statically generates all lesson routes;
  browser checks covered topic walkthrough controls, saved completion and mobile navigation.

## Curriculum and learning approach

- DSA currently has 57 lessons: the original 55-topic structure plus correctness proofs / loop
  invariants and induction / recurrence analysis.
- AI has 62 lessons in 8 modules, covering AI foundations, agents and logic, statistical machine
  learning, probabilistic graphical models, spiking neural networks and responsible applications.
- The AI overview includes C++ binary-search and BFS examples plus an ML training-step pseudocode
  note. The shared footer displays the supplied Soumee Maity logo and developer credit.
- Together with 57 DSA lessons, the platform has 119 topics.
- Core DSA lessons include C++17 implementation snippets for arrays, linked structures, stacks,
  queues, tree/heap operations, graph traversal, sorting, searching and hashing. The web application
  itself remains Next.js/TypeScript; C++ is used for the algorithm lesson code.
- DSA lessons include a proof checklist: precondition, loop/structure invariant, termination
  variant and postcondition. This adapts the reasoning approach in the supplied correctness notes.
- The DSA visualizer generates operation traces for sorting, searching, stacks, queues, trees,
  graphs, Hanoi, and AI examples including feature geometry, probabilistic graphs and spike trains;
  remaining concepts use guided 3D models.
- DSA and AI lesson progress is stored locally; no cloud account or external AI service is needed.

## Remaining work and limitations

- Array and Singly Linked List retain the deepest operation-specific 3D simulators. The general
  topic lab is an interactive 3D teaching model, not a complete executable simulator for every
  operation or every data structure.
- DSA topic notes are concise; more derivations, C++ implementations, proof exercises and per-topic
  quizzes remain to be authored. The AI lessons include goal, theory, definition, examples, advanced
  notes, pitfalls and challenges, but do not call a hosted LLM.
- AI visualizations are deterministic demonstrations, not a trained model or model-serving system.
- Search, glossary, weak-topic analysis, downloadable notes and complete automated lesson tests
  remain future work.
- Progress is stored locally in the browser only (accounts and cloud sync are not implemented).
- 3D scenes rely on WebGL; when unavailable, lessons retain a functional 2D visualization fallback.
- `THREE.Clock` deprecation warning comes from Three.js internals used by the 3D libraries.

## Research references used

- [IIT Bombay InvGen](https://www.cse.iitb.ac.in/~akg/invgen/index.html): linear-arithmetic
  invariant generation. Its C frontend documents substantial limitations (for example, arrays,
  pointers and function calls are not supported), so the platform teaches the invariant concepts
  rather than claiming to run InvGen in the browser.
- [VAJRA](https://github.com/divyeshunadkat/VAJRA): a research artifact for full-program induction
  and annotated-C verification, with successful / failed / unknown outcomes. The supplied binary is
  a 32-bit Linux ELF and was not executed on Windows.
- [SMAI lecture notes](https://github.com/kryptc/smai-lecture-notes): an archived 19-lecture
  Statistical Methods in AI sequence spanning mathematical foundations, nearest neighbors, linear
  models, PCA, gradient methods, SVMs, kernels, neural networks and backpropagation. These themes
  informed the new statistical-ML module.
- [IIT Bombay AI/ML CS337 lecture notes](https://github.com/AI-ML-IITB-2022/Lecture-Notes): a
  2022, 21-lecture TeX collection. Sampled notes include probability and linear-algebra foundations,
  SVM margins/hinge loss, MLP design and generative models; the lesson additions use original
  summaries and visual examples rather than copied lecture prose.
- [Advanced Machine Learning CS 726 notes](https://github.com/EeshaanJain/Advanced-Machine-Learning):
  student-maintained notes organized around probabilistic models, Bayesian networks, Markov random
  fields, inference, sampling, GANs, Gaussian processes and time series. This outline informed the
  new probabilistic/advanced-ML module; the repository itself notes that some material is ongoing.
- [COMPASS artifact](https://github.com/ZongwuWang/COMPASS_AE): a MICRO 2024 artifact evaluating
  sparsity exploitation for spiking-neural-network accelerators. Its documented workflow separates
  model training, event-trace capture, hardware simulation and report visualization, and reports
  substantial compute/storage needs. The new SNN lessons teach those distinctions; the app does not
  download the datasets, execute the artifact or claim measured accelerator results.
- [IIIT Hyderabad CS1.201 notes](https://iiit-notebook.github.io/courses/cs1.201.html) and the
  [student-maintained notebook repository](https://github.com/iiit-notebook/iiit-notebook.github.io):
  its archived DSA notes explicitly distinguish an ADT's value/operation contract from the concrete
  representation, informing the platform's interface-first explanations.
- The references are independent academic/student materials, not affiliations or endorsements.
- The supplied `intro.pdf` and InvGen C examples were reviewed as learning references. The examples
  use tool-specific annotations such as `assume`, `assert` and `tmpl`; they were not executed.
