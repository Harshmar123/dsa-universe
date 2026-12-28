import { MODULES, topicSlug, type CourseModule, type Topic } from '@/lib/curriculum'

export type TopicGuide = {
  module: CourseModule
  topic: Topic
  topicIndex: number
  topicId: string
  concept: string
  example: string
  examFocus: string
  complexity: string
  precondition: string
  invariant: string
  variant: string
  postcondition: string
  steps: [string, string, string]
  previous?: Topic
  next?: Topic
}

type Note = Pick<TopicGuide, 'concept' | 'example' | 'examFocus' | 'complexity'>

const NOTES: Record<string, Note> = {
  'data-and-information': {
    concept: 'Data raw facts hote hain; processing aur context milne par wahi useful information bante hain.',
    example: '72, 81, 90 raw marks hain. Inka average 81 nikalne par “class average = 81” information hai.',
    examFocus: 'Data aur information ki definitions, differences aur Input → Processing → Output cycle likho.',
    complexity: 'Not applicable — foundational concept.',
  },
  'data-type-abstract-data-type-and-data-structure': {
    concept: 'Data type values aur allowed operations batata hai; ADT behaviour define karta hai; data structure implementation batata hai.',
    example: 'Stack ADT push/pop define karta hai; array ya linked list us stack ko implement kar sakte hain.',
    examFocus: 'Data type, ADT aur data structure ko definition + example ke saath alag karo.',
    complexity: 'Not applicable — conceptual.',
  },
  'classification-of-data-structures': {
    concept: 'Data structures primitive/non-primitive aur non-primitive structures linear/non-linear roop me classify hote hain.',
    example: 'Integer primitive; array/linked list linear; tree/graph non-linear examples hain.',
    examFocus: 'Classification tree banao aur har category ke 1–2 examples do.',
    complexity: 'Not applicable — conceptual.',
  },
  'need-for-data-structures': {
    concept: 'Sahi structure data ko required operations ke liye efficiently organize, access aur update karta hai.',
    example: 'Frequent front insertions ke liye linked list useful ho sakti hai; indexed access ke liye array.',
    examFocus: 'Efficiency, organization, reusability aur operation-based selection explain karo.',
    complexity: 'Operation aur chosen representation par depend karta hai.',
  },
  'algorithms-and-programs': {
    concept: 'Algorithm finite, unambiguous problem-solving steps hai; program us algorithm ka executable implementation hai.',
    example: 'Do numbers compare karke larger value return karna ek algorithm hai; C++ code uska program.',
    examFocus: 'Algorithm ki finiteness, definiteness, input, output aur effectiveness properties likho.',
    complexity: 'Algorithm analysis input size n ke against hota hai.',
  },
  'algorithm-representation': {
    concept: 'Algorithm ko natural language, pseudocode ya flowchart me represent kiya ja sakta hai.',
    example: 'Largest-of-three logic ko Start → comparisons → output → Stop flowchart me dikhaya ja sakta hai.',
    examFocus: 'Representation ki readability aur language-independence compare karo; symbols sahi label karo.',
    complexity: 'Representation badalne se algorithm ki asymptotic complexity nahi badalti.',
  },
  'algorithm-analysis': {
    concept: 'Analysis input size ke function ke roop me operation count aur auxiliary memory estimate karta hai.',
    example: 'n elements ko ek baar scan karne wala loop linear work karta hai: T(n) = an + b.',
    examFocus: 'Best, average, worst case; time vs auxiliary space; input-size assumption state karo.',
    complexity: 'Input aur algorithm ke hisaab se; dominant growth term report karo.',
  },
  'correctness-proofs-and-loop-invariants': {
    concept: 'Correctness proof dikhata hai ki precondition satisfy karne par program terminate karta hai aur postcondition produce karta hai.',
    example: 'Sum loop me invariant `sum = 1 + 2 + ... + i` hai; har iteration me next value add karke invariant preserve hota hai.',
    examFocus: 'Hoare triple {P} C {Q}; loop invariant ke initialization, preservation, exit, aur termination argument alag likho.',
    complexity: 'Proof time complexity nahi hai; loop ka decreasing variant termination justify karta hai.',
  },
  'induction-and-recurrence-analysis': {
    concept: 'Mathematical induction base case aur inductive step se recursive correctness prove karta hai; recurrence recursive running time model karti hai.',
    example: 'Merge sort: T(n)=2T(n/2)+Θ(n); dono half sorted maan kar linear merge se size n prove hota hai.',
    examFocus: 'Base case, inductive hypothesis, inductive step state karo; recurrence ko substitution, recursion tree ya master theorem se solve karo.',
    complexity: 'T(n)=2T(n/2)+Θ(n) gives Θ(n log n); recursion stack is a separate space bound.',
  },
  'asymptotic-notations': {
    concept: 'O upper bound, Ω lower bound, Θ tight bound; little-o strict upper aur little-ω strict lower growth bound dikhate hain.',
    example: '3n² + 5n + 2 ∈ Θ(n²), aur O(n³) bhi hai, par Θ(n³) nahi.',
    examFocus: 'Formal constants/threshold definitions aur growth-rate examples distinguish karo.',
    complexity: 'Notation khud complexity class batati hai; constants aur lower-order terms ignore hote hain.',
  },
  'list-linear-list-adt': {
    concept: 'List ADT ordered elements aur operations—insert, delete, retrieve, search, traverse—define karta hai.',
    example: 'L = [12, 25, 37]; insert(1, 20) ke baad [12, 20, 25, 37].',
    examFocus: 'ADT operations define karo aur sequential vs linked implementation se alag rakho.',
    complexity: 'Representation par depend: indexed access array O(1), linked traversal O(n).',
  },
  'sequential-and-linked-representation': {
    concept: 'Sequential representation contiguous slots use karta hai; linked representation nodes aur pointers use karta hai.',
    example: 'Array ke addresses adjacent hote hain; linked nodes alag jagah ho sakte hain aur next pointer se judte hain.',
    examFocus: 'Memory layout, access, insertion/deletion, overflow aur memory overhead compare karo.',
    complexity: 'Array index access O(1); linked position access O(n); known-node link update O(1).',
  },
  'array-and-multidimensional-linearization': {
    concept: 'Array same-type elements ko contiguous memory me rakhta hai; multidimensional indices ko 1D offset me linearize kiya jata hai.',
    example: 'Row-major A[3][4] me A[i][j] offset = i×4 + j (zero-based indices).',
    examFocus: 'Address formula me base, element size, lower bounds aur row/column-major order define karo.',
    complexity: 'Index access O(1); insertion/deletion in middle O(n) due to shifts.',
  },
  'polynomial-representation-using-array': {
    concept: 'Polynomial ko coefficient array ya (coefficient, exponent) terms ke array se store kiya ja sakta hai.',
    example: '5x³ + 2x + 7 ko dense coefficients [7, 2, 0, 5] ya sparse term pairs se likho.',
    examFocus: 'Representation choose karte waqt degree gaps aur storage waste explain karo.',
    complexity: 'Dense addition O(d); sparse addition O(m+n) when terms are exponent-sorted.',
  },
  'sparse-matrix-using-array': {
    concept: 'Sparse matrix me mostly zero entries hote hain; triplet form sirf non-zero (row, column, value) store karta hai.',
    example: '4×5 matrix ke 3 non-zero cells ko (4,5,3) header + 3 triplets ke roop me store karo.',
    examFocus: 'Triplet header ka meaning, indexing convention aur dense-vs-sparse space compare karo.',
    complexity: 'Triplet storage O(k) entries (plus header), dense storage O(rows×columns).',
  },
  'linked-list-fundamentals': {
    concept: 'Linked list nodes ko pointers se jodti hai; nodes contiguous memory me hona zaroori nahi.',
    example: 'head → [10|next] → [20|next] → NULL.',
    examFocus: 'Node structure, head, NULL termination aur array se difference draw karo.',
    complexity: 'Search/index O(n); head insertion O(1); per-node pointer space overhead.',
  },
  'singly-linked-list': {
    concept: 'Singly linked list node me data aur next pointer hota hai; links sirf aage traverse karte hain.',
    example: 'Insert 15 after 10: new.next = curr.next, then curr.next = new.',
    examFocus: 'Insert/delete at head, tail and position ke pointer updates aur empty-list case dikhayo.',
    complexity: 'Head insert/delete O(1); search/index O(n); tail update O(n) without tail pointer.',
  },
  'doubly-linked-list': {
    concept: 'Doubly linked node me prev aur next dono links hote hain, isliye traversal dono directions me hota hai.',
    example: 'A ⇄ B ⇄ C; B delete karte waqt A.next = C aur C.prev = A.',
    examFocus: 'Insertion/deletion me dono neighbouring links update karna aur extra memory note karo.',
    complexity: 'Known-node insert/delete O(1); search O(n); each node stores two links.',
  },
  'circular-linked-list': {
    concept: 'Circular singly list ka last node NULL ki jagah first node ko point karta hai.',
    example: 'A → B → C → A; traversal tab roko jab pointer phir se start par aaye.',
    examFocus: 'Termination condition aur empty/single-node list ke edge cases explain karo.',
    complexity: 'Traversal/search O(n); known-tail insertion O(1) with tail pointer.',
  },
  'circular-doubly-linked-list': {
    concept: 'Circular doubly list me next aur prev links circular hote hain; head.prev tail aur tail.next head hota hai.',
    example: 'A ⇄ B ⇄ C ⇄ A; har node se dono directions me cycle traverse hoti hai.',
    examFocus: 'Four-link updates for insertion/deletion aur sentinel/head handling draw karo.',
    complexity: 'Known-node insertion/deletion O(1); bidirectional traversal O(n).',
  },
  'polynomial-using-linked-list': {
    concept: 'Polynomial linked list me har node coefficient aur exponent rakhta hai; sparse terms efficiently store hote hain.',
    example: '4x⁵ + 3x² − 1 → (4,5) → (3,2) → (-1,0).',
    examFocus: 'Terms ko exponent order me rakho; addition me equal exponents ke coefficients combine karo.',
    complexity: 'Addition O(m+n) for exponent-sorted lists.',
  },
  'stack-adt': {
    concept: 'Stack LIFO ADT hai: last inserted item pehle remove hota hai; push, pop aur peek core operations hain.',
    example: 'push(A), push(B), pop() returns B; A top par bachta hai.',
    examFocus: 'LIFO invariant, TOP, overflow/underflow aur operations define karo.',
    complexity: 'Push/pop/peek O(1) in standard implementations.',
  },
  'stack-using-array-and-linked-list': {
    concept: 'Array stack TOP index maintain karta hai; linked stack head ko TOP banata hai.',
    example: 'Array push: top++; a[top]=x. Linked push: node.next=head; head=node.',
    examFocus: 'Capacity/overflow vs dynamic allocation, pointer overhead aur underflow compare karo.',
    complexity: 'Push/pop O(1); array capacity fixed, linked capacity memory-limited.',
  },
  'infix-to-postfix-conversion': {
    concept: 'Operator stack precedence, associativity aur parentheses ke through infix expression ko postfix me badalta hai.',
    example: 'A + B * C → A B C * + because multiplication has higher precedence.',
    examFocus: 'Operand output, operator popping condition, parentheses and associativity show karo.',
    complexity: 'O(n) time and O(n) auxiliary stack space.',
  },
  'postfix-evaluation': {
    concept: 'Postfix evaluation me operands stack par push hote hain; operator aane par right then left operand pop karke result push hota hai.',
    example: '2 3 4 * + → 3×4=12, then 2+12=14.',
    examFocus: 'Operand order for subtraction/division zaroor dikhayo; final stack me one value honi chahiye.',
    complexity: 'O(n) time and O(n) stack space.',
  },
  'recursion-and-call-stack': {
    concept: 'Recursive function smaller subproblem par khud ko call karta hai; base case recursion rokta hai, call stack state save karta hai.',
    example: 'factorial(n) = n×factorial(n−1), with factorial(0)=1.',
    examFocus: 'Base case, progress toward base case, call/return stack frames trace karo.',
    complexity: 'Recurrence aur depth par depend; factorial uses O(n) stack space.',
  },
  'tail-recursion': {
    concept: 'Tail recursion me recursive call function ka final operation hota hai, isliye pending work nahi bachta.',
    example: 'sum(n, acc) calls sum(n−1, acc+n); n=0 returns acc.',
    examFocus: 'Normal vs tail recursion call trace compare karo; optimization language/compiler dependent hai.',
    complexity: 'Usually O(n) calls/stack without tail-call optimization; O(1) stack if optimized.',
  },
  'tower-of-hanoi': {
    concept: 'Hanoi me n disks ko source se destination le jao; larger disk smaller disk ke upar nahi aa sakta.',
    example: 'Move n−1 source→auxiliary, largest source→destination, then n−1 auxiliary→destination.',
    examFocus: 'Recurrence T(n)=2T(n−1)+1 derive karo; minimum moves 2ⁿ−1.',
    complexity: 'O(2ⁿ) moves/time and O(n) recursion depth.',
  },
  'queue-adt-and-implementations': {
    concept: 'Queue FIFO ADT hai: insertion rear par enqueue aur removal front se dequeue hota hai.',
    example: 'enqueue(A), enqueue(B), dequeue() returns A.',
    examFocus: 'Front/rear roles, overflow/underflow aur linear-array wasted-space issue samjhao.',
    complexity: 'Enqueue/dequeue O(1) with proper front/rear management.',
  },
  'circular-queue': {
    concept: 'Circular queue array ke end se start par wrap karke freed slots reuse karta hai.',
    example: 'Capacity N: next rear = (rear+1) mod N; full check often (rear+1)%N == front.',
    examFocus: 'Empty/full conditions aur N slots vs one-unused-slot convention clearly state karo.',
    complexity: 'Enqueue/dequeue O(1); array storage O(N).',
  },
  'queue-using-linked-list': {
    concept: 'Linked queue front aur rear pointers maintain karta hai; enqueue rear par aur dequeue front se hota hai.',
    example: 'Enqueue at rear: rear.next=node, rear=node; dequeue: front=front.next.',
    examFocus: 'Last-node deletion ke baad front aur rear dono NULL karna yaad rakho.',
    complexity: 'Enqueue/dequeue O(1) with front and rear pointers.',
  },
  deque: {
    concept: 'Deque (double-ended queue) dono ends par insertion aur deletion allow karta hai.',
    example: 'Insert-front, insert-rear, delete-front, delete-rear operations same structure share karte hain.',
    examFocus: 'Input-restricted deque aur output-restricted deque me allowed ends distinguish karo.',
    complexity: 'O(1) ends operations with circular array or doubly linked list.',
  },
  'tree-terminology-and-binary-trees': {
    concept: 'Tree hierarchical nodes/edges ka acyclic structure hai; binary tree me har node ke at most two children hote hain.',
    example: 'Root R ke left A aur right B; A ki depth 1, R ka parent of A.',
    examFocus: 'Root, parent, child, leaf, degree, level, depth, height aur subtree define karo.',
    complexity: 'Traversal O(n); height tree shape par depend.',
  },
  'binary-tree-representation': {
    concept: 'Binary tree linked nodes se ya array indexing se represent hota hai; complete trees arrays ke liye suitable hain.',
    example: '0-based array: node i ke children 2i+1 and 2i+2; parent floor((i−1)/2).',
    examFocus: 'Array formula ki indexing convention state karo; sparse tree array waste explain karo.',
    complexity: 'Child/parent index O(1); sparse array may use O(2^h) slots.',
  },
  'tree-traversals': {
    concept: 'Preorder visits Root-Left-Right; inorder Left-Root-Right; postorder Left-Right-Root.',
    example: 'Root A, left B, right C: preorder A-B-C, inorder B-A-C, postorder B-C-A.',
    examFocus: 'Given tree par teeno traversal sequences recursively trace karo.',
    complexity: 'Each traversal O(n) time and O(h) recursion stack.',
  },
  'threaded-binary-tree': {
    concept: 'Threaded binary tree null child links ko traversal predecessor/successor threads se replace karta hai.',
    example: 'Inorder-threaded node with no right child can point to its inorder successor.',
    examFocus: 'Thread tags, traversal without recursion/stack, and insertion/deletion link repairs explain karo.',
    complexity: 'Traversal O(n), with no recursion stack; updates depend on thread variant.',
  },
  'binary-search-tree': {
    concept: 'BST invariant: left subtree keys < node key < right subtree keys (duplicates need a defined policy).',
    example: 'Insert 8, 3, 10, 1: 8 root; 3 left; 10 right; 1 left of 3.',
    examFocus: 'Search/insert path; deletion cases leaf, one child, two children (successor/predecessor).',
    complexity: 'Search/insert/delete O(h); average O(log n), worst O(n) when skewed.',
  },
  'avl-tree': {
    concept: 'AVL self-balancing BST hai; har node ka balance factor left-height minus right-height ∈ {-1,0,1}.',
    example: 'Insert 30,20,10 creates LL imbalance; right rotation at 30 restores balance.',
    examFocus: 'LL, RR, LR, RL imbalance identify karke rotation before/after draw karo.',
    complexity: 'Search/insert/delete O(log n); rotations O(1) per rebalanced node.',
  },
  'b-tree': {
    concept: 'B-tree multiway balanced search tree hai; keys sorted nodes me hoti hain aur all leaves same depth par.',
    example: 'Full node par insert: split around median; median parent me promote hota hai.',
    examFocus: 'Order convention define karo, key/child limits, split and merge/borrow rules show karo.',
    complexity: 'Search/insert/delete O(log n) node visits.',
  },
  'b-plus-tree': {
    concept: 'B+ tree internal nodes separators rakhte hain; records leaves me aur leaf nodes linked hote hain.',
    example: 'Range 20–50: 20 tak search, phir linked leaves se sequential scan.',
    examFocus: 'B-tree vs B+ tree: record placement, fanout, linked leaves and range query compare karo.',
    complexity: 'Search/insert/delete O(log n); range scan O(log n + k).',
  },
  'heap-and-priority-queue': {
    concept: 'Binary heap complete binary tree hai jo min-heap ya max-heap order property maintain karta hai.',
    example: 'Min-heap me parent ≤ children; insert last slot par, phir bubble-up.',
    examFocus: 'Completeness vs heap-order property separate likho; insertion and extract-root trace karo.',
    complexity: 'Peek O(1); insert/extract O(log n); build-heap O(n).',
  },
  'heap-sort': {
    concept: 'Heap sort max-heap root ko repeatedly end se swap karke sorted array banata hai.',
    example: 'Build max heap, swap root with last unsorted item, reduce heap size, sift-down.',
    examFocus: 'Build + repeated extraction steps; in-place and not stable properties mention karo.',
    complexity: 'Best/average/worst O(n log n); auxiliary space O(1) iterative.',
  },
  'graph-representation': {
    concept: 'Graph vertices aur edges se banta hai; adjacency matrix, incidence matrix aur adjacency list alag storage trade-offs dete hain.',
    example: 'Undirected edge (u,v) matrix me symmetric 1s; adjacency list me v in u and u in v.',
    examFocus: 'Directed/undirected, weighted/unweighted assumptions; storage and edge lookup compare karo.',
    complexity: 'Adjacency matrix O(V²) space; adjacency list O(V+E) space.',
  },
  'dfs-and-edge-types': {
    concept: 'DFS depth-first explore karta hai; directed DFS me tree, back, forward aur cross edges discovery/finish times se classify hote hain.',
    example: 'Recursive DFS/explicit stack se unvisited neighbour par jao; gray ancestor tak edge back edge hai.',
    examFocus: 'Visit colors/timestamps and edge definitions use karke directed graph edge classify karo.',
    complexity: 'Adjacency list O(V+E); adjacency matrix O(V²).',
  },
  bfs: {
    concept: 'BFS queue use karke graph ko level-by-level explore karta hai aur unweighted shortest paths deta hai.',
    example: 'Start s ko enqueue; dequeue vertex, har unvisited neighbour mark karke enqueue.',
    examFocus: 'Visited ko enqueue ke samay mark karo; parent/distance arrays se shortest path reconstruct karo.',
    complexity: 'Adjacency list O(V+E); auxiliary space O(V).',
  },
  'sorting-fundamentals': {
    concept: 'Sorting records ko key order me arrange karta hai; stability, in-place behavior and comparison limits matter karte hain.',
    example: 'Equal-key student records stable sort me apna original order retain karte hain.',
    examFocus: 'Internal/external, stable/unstable, in-place/out-of-place and comparison/non-comparison classify karo.',
    complexity: 'Algorithm-specific; comparison sorts have Ω(n log n) worst-case lower bound.',
  },
  'bubble-sort': {
    concept: 'Bubble sort adjacent out-of-order pairs compare/swap karta hai; har pass me largest remaining value end tak pahunchti hai.',
    example: '[5, 1, 4] → compare 5,1 swap → [1,5,4] → compare 5,4 swap → [1,4,5].',
    examFocus: 'Pass-wise array, swap flag optimization, stability and in-place nature likho.',
    complexity: 'Best O(n) with early-stop flag; average/worst O(n²); space O(1).',
  },
  'insertion-sort': {
    concept: 'Insertion sort sorted prefix me har next key ko sahi position par insert karta hai.',
    example: '[4, 2, 3]: key 2 shifts 4 → [2,4,3], then key 3 shifts 4 → [2,3,4].',
    examFocus: 'Key, shift loop and sorted-prefix invariant trace karo; adaptive/stable properties note karo.',
    complexity: 'Best O(n); average/worst O(n²); space O(1).',
  },
  'selection-sort': {
    concept: 'Selection sort har pass me unsorted suffix ka minimum dhoondhkar next sorted position par rakhta hai.',
    example: '[4, 2, 3]: minimum 2 swap with first → [2,4,3], then minimum 3 → [2,3,4].',
    examFocus: 'Comparisons vs swaps count; standard swap version stable nahi hota.',
    complexity: 'Best/average/worst O(n²) comparisons; space O(1).',
  },
  'quick-sort': {
    concept: 'Quicksort pivot ke around partition karta hai, phir left/right partitions recursively sort karta hai.',
    example: '[7,2,5,1], pivot 5 → values ≤5 left, >5 right; recursively process both sides.',
    examFocus: 'Partition scheme and pivot choice state karo; sorted input worst case explain karo.',
    complexity: 'Average O(n log n), worst O(n²); recursion space average O(log n), worst O(n).',
  },
  'merge-sort': {
    concept: 'Merge sort divide-and-conquer se halves sort karke stable merge me combine karta hai.',
    example: '[4,1,3,2] → [4,1] and [3,2] → [1,4] and [2,3] → [1,2,3,4].',
    examFocus: 'Split/merge trace, recurrence T(n)=2T(n/2)+Θ(n), stability and extra array space.',
    complexity: 'Best/average/worst O(n log n); auxiliary space O(n) for arrays.',
  },
  'radix-sort': {
    concept: 'Radix sort digits/characters ke positions par stable grouping karke keys sort karta hai.',
    example: 'LSD method me units, tens, hundreds pass; har digit pass stable counting sort use karta hai.',
    examFocus: 'Digit passes ka order, stability requirement, base b and digit count d define karo.',
    complexity: 'O(d(n+b)) time; auxiliary space O(n+b), for fixed-width keys.',
  },
  'sequential-search-and-sentinel': {
    concept: 'Sequential search items ko ek-ek karke check karta hai; sentinel final check ko simplify karta hai.',
    example: 'Target ko temporary last slot me rakho, scan karo; original length se compare karke found/not found decide karo.',
    examFocus: 'Successful/unsuccessful comparisons and sentinel boundary safety explain karo.',
    complexity: 'Best O(1), average/worst O(n); extra O(1) space.',
  },
  'binary-search': {
    concept: 'Binary search sorted array ke middle element se compare karke har step me search interval halve karta hai.',
    example: '[3,8,12,17,25], target 17: mid 12, search right half, then find 17.',
    examFocus: 'Sorted precondition, inclusive/exclusive bounds, mid calculation and not-found termination.',
    complexity: 'O(log n) time; O(1) iterative or O(log n) recursive stack.',
  },
  'interpolation-search': {
    concept: 'Interpolation search sorted, near-uniform data me key value se estimated probe position nikalta hai.',
    example: 'pos = low + ((key−A[low])×(high−low))/(A[high]−A[low]); then narrow interval.',
    examFocus: 'Sorted and distribution assumptions; equal endpoints/zero denominator guard.',
    complexity: 'Average O(log log n) for uniform data; worst O(n); space O(1).',
  },
  'hashing-and-hash-functions': {
    concept: 'Hash function maps key to table index; division, folding and mid-square are common address calculations.',
    example: 'Division method h(k)=k mod m; for k=123 and m=10, slot=3.',
    examFocus: 'Hash function goals, table size choice and collisions explain karo.',
    complexity: 'Expected lookup/insert O(1) with good distribution; worst O(n).',
  },
  'collision-resolution': {
    concept: 'Collision resolution handles multiple keys mapping to one slot using chaining or open addressing.',
    example: 'Linear probing checks (h(k)+i) mod m; chaining stores colliding keys in a bucket list.',
    examFocus: 'Separate chaining vs linear/quadratic probing/double hashing compare; load factor define karo.',
    complexity: 'Expected O(1) at low load; worst O(n); probing performance degrades as table fills.',
  },
}

function makeSteps(note: Note): [string, string, string] {
  return [
    `Idea: ${note.concept}`,
    `Trace: ${note.example}`,
    `Exam check: ${note.examFocus} Complexity: ${note.complexity}`,
  ]
}

function proofLens(title: string, note: Note) {
  const name = title.toLowerCase()
  let precondition = 'State valid input bounds, representation rules and any ordering or domain assumptions.'
  let invariant = 'The data-structure representation remains valid, and processed work agrees with the stated operation.'
  let variant = 'The count of unprocessed elements or pending work decreases on each iteration.'

  if (name.includes('binary search')) {
    precondition = 'The input is sorted and low/high are valid indices.'
    invariant = 'If the target occurs in the original search interval, an occurrence remains inside [low, high].'
    variant = 'The interval width high − low + 1 strictly decreases.'
  } else if (name.includes('bubble sort')) {
    invariant = 'After each outer pass, the completed suffix is sorted and contains the largest values seen so far.'
    variant = 'The unsorted prefix shrinks by one position per pass.'
  } else if (name.includes('insertion sort')) {
    invariant = 'At the start of iteration i, the prefix [0, i) is sorted and contains exactly its original elements.'
    variant = 'The number of elements not yet inserted into the sorted prefix decreases.'
  } else if (name.includes('selection sort')) {
    invariant = 'The sorted prefix contains the smallest elements in final order; the suffix contains the rest.'
    variant = 'The unsorted suffix shrinks by one position per pass.'
  } else if (name.includes('quick sort')) {
    invariant = 'During partition, processed values are on the correct side of the pivot boundary.'
    variant = 'Each recursive call handles a strictly smaller range than its parent.'
  } else if (name.includes('merge sort')) {
    invariant = 'The output prefix is sorted and contains exactly the items consumed from the two input halves.'
    variant = 'Each recursive subproblem has a smaller range; merging consumes at least one remaining item.'
  } else if (name.includes('linked list')) {
    invariant = 'Every node that should remain reachable is linked exactly once from the head; links obey the list variant.'
    variant = 'Traversal moves to the next unvisited node and ends at NULL or the defined circular stop point.'
  } else if (name.includes('stack')) {
    invariant = 'The stack contents equal pushes not yet removed; TOP identifies the last stored element.'
    variant = 'A traversal or recursive computation reduces the remaining elements/problem size.'
  } else if (name.includes('queue')) {
    invariant = 'The queue stores exactly the enqueued items not yet dequeued, in FIFO order.'
    variant = 'The finite operation sequence or number of pending queue items decreases toward completion.'
  } else if (name.includes('dfs') || name.includes('bfs') || name.includes('graph')) {
    invariant = 'Every discovered vertex is marked; each queued/active vertex has a valid discovery path from the source.'
    variant = 'The number of undiscovered reachable vertices decreases.'
  } else if (name.includes('tree') || name.includes('heap') || name.includes('avl') || name.includes('b-tree')) {
    invariant = 'The ordering and shape/balance properties required by the structure hold after each local update.'
    variant = 'Search depth or the affected subtree range decreases toward a leaf.'
  } else if (name.includes('recursion') || name.includes('hanoi')) {
    invariant = 'Each recursive subproblem preserves the original task and the legality of all completed moves.'
    variant = 'The non-negative problem size decreases until the base case.'
  } else if (name.includes('correctness proof')) {
    invariant = 'The assertion is true before the first iteration and is preserved by every loop-body execution.'
    variant = 'A well-founded non-negative measure strictly decreases on every iteration.'
  } else if (name.includes('induction')) {
    invariant = 'Assume the claim for strictly smaller inputs, then show the algorithm reduces to those cases and combines them correctly.'
    variant = 'The recursion parameter reaches a base case; the recurrence counts the resulting work.'
  } else if (name.includes('hash')) {
    invariant = 'The key remains discoverable under the chosen hash and collision-resolution rule.'
    variant = 'The probe sequence visits a new slot or reaches its finite termination condition.'
  }

  const postcondition = `On termination, the output/state satisfies the operation contract. For this topic: ${note.example}`
  return { precondition, invariant, variant, postcondition }
}

const ALL_TOPICS = MODULES.flatMap((module) =>
  module.topics.map((topic, topicIndex) => ({ module, topic, topicIndex })),
)

export function findTopicGuide(topicId: string): TopicGuide | undefined {
  const index = ALL_TOPICS.findIndex(({ topic }) => topicSlug(topic.title) === topicId)
  if (index < 0) return undefined

  const { module, topic, topicIndex } = ALL_TOPICS[index]
  const note = NOTES[topicSlug(topic.title)]
  if (!note) return undefined
  const proof = proofLens(topic.title, note)

  return {
    module,
    topic,
    topicIndex,
    topicId,
    ...note,
    ...proof,
    steps: makeSteps(note),
    previous: ALL_TOPICS[index - 1]?.topic,
    next: ALL_TOPICS[index + 1]?.topic,
  }
}

export function getAllTopicIds() {
  return ALL_TOPICS.map(({ topic }) => topicSlug(topic.title))
}
