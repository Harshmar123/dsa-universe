export type CppExample = {
  title: string
  headers: string
  code: string
  note: string
  complexity: string
}

export const CPP_EXAMPLES: Record<string, CppExample> = {
  'array-and-multidimensional-linearization': {
    title: 'Row-major 2D array address',
    headers: '#include <cstddef>',
    code: `std::size_t offset2D(std::size_t row, std::size_t col,
                     std::size_t columnCount) {
  return row * columnCount + col;
}

// Address of A[row][col]:
// baseAddress + offset2D(row, col, columnCount) * elementSize`,
    note: 'Assumes zero-based indices, row-major layout and valid row/column bounds.',
    complexity: 'O(1) time · O(1) space',
  },
  'polynomial-representation-using-array': {
    title: 'Add dense coefficient arrays',
    headers: '#include <algorithm>\n#include <vector>',
    code: `std::vector<long long> addPolynomials(
    const std::vector<long long>& a,
    const std::vector<long long>& b) {
  std::vector<long long> sum(std::max(a.size(), b.size()), 0);
  for (std::size_t i = 0; i < sum.size(); ++i) {
    if (i < a.size()) sum[i] += a[i];
    if (i < b.size()) sum[i] += b[i];
  }
  return sum; // index i stores the coefficient of x^i
}`,
    note: 'Stores dense coefficients in increasing exponent order.',
    complexity: 'O(max(m,n)) time and output space',
  },
  'sparse-matrix-using-array': {
    title: 'Convert a matrix to triplets',
    headers: '#include <vector>',
    code: `struct Triplet {
  int row;
  int col;
  int value;
};

std::vector<Triplet> toTriplets(
    const std::vector<std::vector<int>>& matrix) {
  std::vector<Triplet> terms;
  for (int r = 0; r < static_cast<int>(matrix.size()); ++r)
    for (int c = 0; c < static_cast<int>(matrix[r].size()); ++c)
      if (matrix[r][c] != 0)
        terms.push_back({r, c, matrix[r][c]});
  return terms;
}`,
    note: 'The result stores only non-zero entries; row lengths are assumed consistent.',
    complexity: 'O(rows × columns) time · O(non-zero entries) output space',
  },
  'singly-linked-list': {
    title: 'Singly linked list operations',
    headers: '#include <cstddef>',
    code: `struct Node {
  int value;
  Node* next;
};

void pushFront(Node*& head, int value) {
  head = new Node{value, head};
}

bool eraseFirst(Node*& head, int value) {
  Node** link = &head;
  while (*link && (*link)->value != value)
    link = &((*link)->next);
  if (!*link) return false;
  Node* removed = *link;
  *link = removed->next;
  delete removed;
  return true;
}`,
    note: 'Call delete on every remaining node before the list goes out of scope.',
    complexity: 'Push-front O(1) · erase O(n) time',
  },
  'doubly-linked-list': {
    title: 'Unlink a known doubly linked node',
    headers: '#include <cstddef>',
    code: `struct Node {
  int value;
  Node* prev;
  Node* next;
};

void unlink(Node*& head, Node*& tail, Node* node) {
  if (node->prev) node->prev->next = node->next;
  else head = node->next;

  if (node->next) node->next->prev = node->prev;
  else tail = node->prev;

  delete node;
}`,
    note: 'The node must belong to this list and must not be null.',
    complexity: 'O(1) time for a known node',
  },
  'stack-using-array-and-linked-list': {
    title: 'Array-backed stack',
    headers: '#include <stdexcept>\n#include <vector>',
    code: `class Stack {
  std::vector<int> items;

public:
  void push(int value) { items.push_back(value); }

  int pop() {
    if (items.empty()) throw std::underflow_error("empty stack");
    int value = items.back();
    items.pop_back();
    return value;
  }

  bool empty() const { return items.empty(); }
};`,
    note: 'A linked implementation can replace vector storage while preserving the same LIFO API.',
    complexity: 'Push/pop amortized O(1) · O(n) storage',
  },
  'infix-to-postfix-conversion': {
    title: 'Infix to postfix · single-letter operands',
    headers: '#include <cctype>\n#include <stack>\n#include <stdexcept>\n#include <string>',
    code: `int precedence(char op) {
  if (op == '^') return 3;
  if (op == '*' || op == '/') return 2;
  if (op == '+' || op == '-') return 1;
  return 0;
}

std::string toPostfix(const std::string& input) {
  std::stack<char> ops;
  std::string out;
  for (char ch : input) {
    if (std::isspace(static_cast<unsigned char>(ch))) continue;
    if (std::isalnum(static_cast<unsigned char>(ch))) out += ch;
    else if (ch == '(') ops.push(ch);
    else if (ch == ')') {
      while (!ops.empty() && ops.top() != '(') {
        out += ops.top(); ops.pop();
      }
      if (ops.empty()) throw std::invalid_argument("unmatched ')'");
      ops.pop();
    } else {
      while (!ops.empty() && ops.top() != '(' &&
             (precedence(ops.top()) > precedence(ch) ||
              (precedence(ops.top()) == precedence(ch) && ch != '^'))) {
        out += ops.top(); ops.pop();
      }
      ops.push(ch);
    }
  }
  while (!ops.empty()) {
    if (ops.top() == '(') throw std::invalid_argument("unmatched '('");
    out += ops.top(); ops.pop();
  }
  return out;
}`,
    note: 'For clarity this version treats each letter/digit as one operand; add tokenization for multi-digit numbers.',
    complexity: 'O(n) time · O(n) stack/output space',
  },
  'postfix-evaluation': {
    title: 'Evaluate space-separated postfix integers',
    headers: '#include <sstream>\n#include <stack>\n#include <stdexcept>\n#include <string>',
    code: `long long evalPostfix(const std::string& expression) {
  std::istringstream input(expression);
  std::stack<long long> values;
  std::string token;
  while (input >> token) {
    if (token.size() == 1 && std::string("+-*/").find(token[0]) != std::string::npos) {
      if (values.size() < 2) throw std::invalid_argument("bad expression");
      long long right = values.top(); values.pop();
      long long left = values.top(); values.pop();
      switch (token[0]) {
        case '+': values.push(left + right); break;
        case '-': values.push(left - right); break;
        case '*': values.push(left * right); break;
        case '/':
          if (right == 0) throw std::domain_error("division by zero");
          values.push(left / right); break;
      }
    } else {
      values.push(std::stoll(token));
    }
  }
  if (values.size() != 1) throw std::invalid_argument("bad expression");
  return values.top();
}`,
    note: 'Integer division truncates toward zero. Tokens such as 12 are parsed as one operand.',
    complexity: 'O(tokens) time · O(tokens) stack space',
  },
  'recursion-and-call-stack': {
    title: 'Recursive factorial',
    headers: '#include <stdexcept>',
    code: `unsigned long long factorial(unsigned int n) {
  if (n > 20) throw std::overflow_error("result exceeds 64-bit range");
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1);
}`,
    note: 'The base case stops recursion; the bound avoids unsigned 64-bit overflow.',
    complexity: 'O(n) time · O(n) call-stack space',
  },
  'tail-recursion': {
    title: 'Tail-recursive sum',
    headers: '#include <cstdint>',
    code: `std::int64_t sumTo(std::int64_t n, std::int64_t acc = 0) {
  if (n <= 0) return acc;
  return sumTo(n - 1, acc + n); // no work remains after the call
}`,
    note: 'C++ does not guarantee tail-call optimization; large n can still exhaust the call stack.',
    complexity: 'O(n) calls · O(n) stack without tail-call optimization',
  },
  'tower-of-hanoi': {
    title: 'Tower of Hanoi moves',
    headers: '#include <iostream>',
    code: `void hanoi(int n, char from, char spare, char to) {
  if (n <= 0) return;
  hanoi(n - 1, from, to, spare);
  std::cout << from << " -> " << to << '\\\\n';
  hanoi(n - 1, spare, from, to);
}`,
    note: 'Assumes n >= 0 and prints the optimal move sequence.',
    complexity: '2^n - 1 moves · O(n) call-stack space',
  },
  'circular-queue': {
    title: 'Fixed-capacity circular queue',
    headers: '#include <cstddef>\n#include <stdexcept>\n#include <vector>',
    code: `class CircularQueue {
  std::vector<int> data;
  std::size_t front = 0, count = 0;

public:
  explicit CircularQueue(std::size_t capacity) : data(capacity) {
    if (capacity == 0) throw std::invalid_argument("capacity is zero");
  }
  void enqueue(int value) {
    if (count == data.size()) throw std::overflow_error("queue full");
    data[(front + count) % data.size()] = value;
    ++count;
  }
  int dequeue() {
    if (count == 0) throw std::underflow_error("queue empty");
    int value = data[front];
    front = (front + 1) % data.size();
    --count;
    return value;
  }
};`,
    note: 'A count field disambiguates full and empty states while using every slot.',
    complexity: 'Enqueue/dequeue O(1) · O(capacity) storage',
  },
  'tree-traversals': {
    title: 'Binary tree traversals',
    headers: '#include <iostream>',
    code: `struct Node {
  int value;
  Node* left = nullptr;
  Node* right = nullptr;
};

void preorder(const Node* n) {
  if (!n) return;
  std::cout << n->value << ' ';
  preorder(n->left); preorder(n->right);
}
void inorder(const Node* n) {
  if (!n) return;
  inorder(n->left);
  std::cout << n->value << ' ';
  inorder(n->right);
}
void postorder(const Node* n) {
  if (!n) return;
  postorder(n->left); postorder(n->right);
  std::cout << n->value << ' ';
}`,
    note: 'The example prints values; free owned nodes after use.',
    complexity: 'O(n) time · O(h) recursion stack',
  },
  'binary-search-tree': {
    title: 'BST insert and search',
    headers: '#include <cstddef>',
    code: `struct Node {
  int key;
  Node* left = nullptr;
  Node* right = nullptr;
};

Node* insert(Node* root, int key) {
  if (!root) return new Node{key};
  if (key < root->key) root->left = insert(root->left, key);
  else if (key > root->key) root->right = insert(root->right, key);
  return root; // ignore duplicates
}

bool contains(const Node* root, int key) {
  while (root && root->key != key)
    root = key < root->key ? root->left : root->right;
  return root != nullptr;
}`,
    note: 'Unique keys; release allocated nodes with a postorder cleanup function.',
    complexity: 'O(h) time per operation · O(h) insert recursion',
  },
  'avl-tree': {
    title: 'AVL insertion and rotations',
    headers: '#include <algorithm>\n#include <cstdlib>',
    code: `struct Node {
  int key, height = 1;
  Node* left = nullptr;
  Node* right = nullptr;
  explicit Node(int k) : key(k) {}
};
int height(Node* n) { return n ? n->height : 0; }
int balance(Node* n) { return n ? height(n->left) - height(n->right) : 0; }

Node* rotateRight(Node* y) {
  Node* x = y->left; Node* t = x->right;
  x->right = y; y->left = t;
  y->height = 1 + std::max(height(y->left), height(y->right));
  x->height = 1 + std::max(height(x->left), height(x->right));
  return x;
}
Node* rotateLeft(Node* x) {
  Node* y = x->right; Node* t = y->left;
  y->left = x; x->right = t;
  x->height = 1 + std::max(height(x->left), height(x->right));
  y->height = 1 + std::max(height(y->left), height(y->right));
  return y;
}
Node* insertAVL(Node* n, int key) {
  if (!n) return new Node(key);
  if (key < n->key) n->left = insertAVL(n->left, key);
  else if (key > n->key) n->right = insertAVL(n->right, key);
  else return n;
  n->height = 1 + std::max(height(n->left), height(n->right));
  int b = balance(n);
  if (b > 1 && key < n->left->key) return rotateRight(n); // LL
  if (b < -1 && key > n->right->key) return rotateLeft(n); // RR
  if (b > 1 && key > n->left->key) { n->left = rotateLeft(n->left); return rotateRight(n); }
  if (b < -1 && key < n->right->key) { n->right = rotateRight(n->right); return rotateLeft(n); }
  return n;
}`,
    note: 'Demonstrates insertion only; AVL deletion uses additional rebalancing cases.',
    complexity: 'O(log n) insertion · O(log n) tree height',
  },
  'heap-and-priority-queue': {
    title: 'Min-priority queue',
    headers: '#include <functional>\n#include <queue>\n#include <vector>',
    code: `void demoMinPriorityQueue() {
  std::priority_queue<int, std::vector<int>, std::greater<int>> ready;
  ready.push(7);
  ready.push(2);
  ready.push(5);

  int smallest = ready.top(); // 2
  ready.pop();                // remove the minimum
}`,
    note: 'Use std::less<int> (the default) for a max-priority queue.',
    complexity: 'top O(1) · push/pop O(log n)',
  },
  'heap-sort': {
    title: 'Heap sort',
    headers: '#include <algorithm>\n#include <vector>',
    code: `void heapSort(std::vector<int>& a) {
      std::make_heap(a.begin(), a.end());
  std::sort_heap(a.begin(), a.end());
}`,
    note: 'The STL version uses the standard heap algorithms and sorts ascending.',
    complexity: 'O(n log n) time · O(1) auxiliary space',
  },
  'graph-representation': {
    title: 'Undirected adjacency list',
    headers: '#include <stdexcept>\n#include <vector>',
    code: `using Graph = std::vector<std::vector<int>>;

void addEdge(Graph& graph, int u, int v) {
  int n = static_cast<int>(graph.size());
  if (u < 0 || v < 0 || u >= n || v >= n)
    throw std::out_of_range("vertex");
  graph[u].push_back(v);
  graph[v].push_back(u); // omit for a directed edge
}`,
    note: 'The function represents an unweighted graph; store (neighbor, weight) pairs for weighted edges.',
    complexity: 'Add edge O(1) amortized · O(V + E) storage',
  },
  'dfs-and-edge-types': {
    title: 'Depth-first search',
    headers: '#include <vector>',
    code: `void dfs(int u, const std::vector<std::vector<int>>& graph,
         std::vector<bool>& seen, std::vector<int>& order) {
  seen[u] = true;
  order.push_back(u);
  for (int v : graph[u])
    if (!seen[v]) dfs(v, graph, seen, order);
}

// Start one DFS tree from every still-unvisited vertex
// to traverse a disconnected graph.`,
    note: 'For directed edge classification, record discovery/finish times and colors; this snippet shows traversal.',
    complexity: 'O(V + E) time · O(V) visited and recursion space',
  },
  bfs: {
    title: 'Breadth-first search with distances',
    headers: '#include <queue>\n#include <vector>',
    code: `std::vector<int> bfsDistances(
    const std::vector<std::vector<int>>& graph, int source) {
  std::vector<int> distance(graph.size(), -1);
  std::queue<int> q;
  distance.at(source) = 0;
  q.push(source);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : graph[u]) {
      if (distance[v] != -1) continue;
      distance[v] = distance[u] + 1; // mark on enqueue
      q.push(v);
    }
  }
  return distance;
}`,
    note: 'Returns -1 for unreachable vertices; source must be a valid vertex.',
    complexity: 'O(V + E) time · O(V) space',
  },
  'bubble-sort': {
    title: 'Bubble sort with early exit',
    headers: '#include <utility>\n#include <vector>',
    code: `void bubbleSort(std::vector<int>& a) {
  for (std::size_t end = a.size(); end > 1; --end) {
    bool swapped = false;
    for (std::size_t i = 1; i < end; ++i)
      if (a[i - 1] > a[i]) {
        std::swap(a[i - 1], a[i]);
        swapped = true;
      }
    if (!swapped) break;
  }
}`,
    note: 'Strict comparison preserves the relative order of equal keys.',
    complexity: 'Best O(n) · average/worst O(n²) · O(1) space',
  },
  'insertion-sort': {
    title: 'Insertion sort',
    headers: '#include <vector>',
    code: `void insertionSort(std::vector<int>& a) {
  for (std::size_t i = 1; i < a.size(); ++i) {
    int key = a[i];
    std::size_t j = i;
    while (j > 0 && a[j - 1] > key) {
      a[j] = a[j - 1];
      --j;
    }
    a[j] = key;
  }
}`,
    note: 'Shifting only strictly greater values makes this implementation stable.',
    complexity: 'Best O(n) · average/worst O(n²) · O(1) space',
  },
  'selection-sort': {
    title: 'Selection sort',
    headers: '#include <algorithm>\n#include <vector>',
    code: `void selectionSort(std::vector<int>& a) {
  for (std::size_t i = 0; i < a.size(); ++i) {
    std::size_t smallest = i;
    for (std::size_t j = i + 1; j < a.size(); ++j)
      if (a[j] < a[smallest]) smallest = j;
    std::swap(a[i], a[smallest]);
  }
}`,
    note: 'The standard swap-based version is in-place but not stable.',
    complexity: 'O(n²) comparisons · O(1) space',
  },
  'quick-sort': {
    title: 'Quicksort · Lomuto partition',
    headers: '#include <utility>\n#include <vector>',
    code: `int partition(std::vector<int>& a, int lo, int hi) {
  int pivot = a[hi], boundary = lo;
  for (int i = lo; i < hi; ++i)
    if (a[i] <= pivot) std::swap(a[i], a[boundary++]);
  std::swap(a[boundary], a[hi]);
  return boundary;
}
void quickSort(std::vector<int>& a, int lo, int hi) {
  if (lo >= hi) return;
  int p = partition(a, lo, hi);
  quickSort(a, lo, p - 1);
  quickSort(a, p + 1, hi);
}`,
    note: 'Call with lo = 0 and hi = size - 1; last-element pivot can degrade on sorted data.',
    complexity: 'Average O(n log n) · worst O(n²)',
  },
  'merge-sort': {
    title: 'Merge sort',
    headers: '#include <vector>',
    code: `void mergeSort(std::vector<int>& a, std::vector<int>& tmp,
               int lo, int hi) {
  if (hi - lo <= 1) return;
  int mid = lo + (hi - lo) / 2;
  mergeSort(a, tmp, lo, mid);
  mergeSort(a, tmp, mid, hi);
  int i = lo, j = mid, k = lo;
  while (i < mid && j < hi)
    tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
  while (i < mid) tmp[k++] = a[i++];
  while (j < hi) tmp[k++] = a[j++];
  for (int p = lo; p < hi; ++p) a[p] = tmp[p];
}`,
    note: 'Allocate tmp with the same size as a; call with range [0, a.size()).',
    complexity: 'O(n log n) time · O(n) auxiliary space',
  },
  'radix-sort': {
    title: 'LSD radix sort · non-negative integers',
    headers: '#include <algorithm>\n#include <vector>',
    code: `void radixSort(std::vector<int>& a) {
  if (a.empty()) return;
  int maximum = *std::max_element(a.begin(), a.end());
  std::vector<int> out(a.size());
  for (long long place = 1; maximum / place > 0; place *= 10) {
    int count[10] = {};
    for (int value : a) ++count[(value / place) % 10];
    for (int d = 1; d < 10; ++d) count[d] += count[d - 1];
    for (int i = static_cast<int>(a.size()) - 1; i >= 0; --i) {
      int digit = (a[i] / place) % 10;
      out[--count[digit]] = a[i];
    }
    a.swap(out);
  }
}`,
    note: 'Requires non-negative values; reverse placement makes each digit pass stable.',
    complexity: 'O(d(n + 10)) time · O(n + 10) auxiliary space',
  },
  'sequential-search-and-sentinel': {
    title: 'Linear search',
    headers: '#include <vector>',
    code: `int linearSearch(const std::vector<int>& a, int key) {
  for (int i = 0; i < static_cast<int>(a.size()); ++i)
    if (a[i] == key) return i;
  return -1;
}`,
    note: 'Returns the first matching index, or -1 if absent. A sentinel variant needs a writable spare slot.',
    complexity: 'Best O(1) · worst O(n) · O(1) space',
  },
  'binary-search': {
    title: 'Iterative binary search',
    headers: '#include <vector>',
    code: `int binarySearch(const std::vector<int>& a, int key) {
  int lo = 0, hi = static_cast<int>(a.size()) - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == key) return mid;
    if (a[mid] < key) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    note: 'Input must be sorted in ascending order.',
    complexity: 'O(log n) time · O(1) space',
  },
  'interpolation-search': {
    title: 'Interpolation search',
    headers: '#include <vector>',
    code: `int interpolationSearch(const std::vector<int>& a, int key) {
  int lo = 0, hi = static_cast<int>(a.size()) - 1;
  while (lo <= hi && key >= a[lo] && key <= a[hi]) {
    if (a[lo] == a[hi]) return a[lo] == key ? lo : -1;
    long long numerator = (static_cast<long long>(key) - a[lo]) * (hi - lo);
    int pos = lo + static_cast<int>(numerator / (a[hi] - a[lo]));
    if (a[pos] == key) return pos;
    if (a[pos] < key) lo = pos + 1;
    else hi = pos - 1;
  }
  return -1;
}`,
    note: 'Sorted input required; average-case advantage assumes values are roughly uniform.',
    complexity: 'Average O(log log n) under uniform distribution · worst O(n)',
  },
  'hashing-and-hash-functions': {
    title: 'Division and folding hash functions',
    headers: '#include <cstddef>\n#include <stdexcept>\n#include <string>',
    code: `std::size_t divisionHash(std::size_t key, std::size_t tableSize) {
  if (tableSize == 0) throw std::invalid_argument("empty table");
  return key % tableSize;
}

std::size_t foldingHash(const std::string& key, std::size_t tableSize) {
  if (tableSize == 0) throw std::invalid_argument("empty table");
  std::size_t sum = 0;
  for (unsigned char ch : key) sum = (sum + ch) % tableSize;
  return sum;
}`,
    note: 'Hash quality depends on the key domain; these examples use non-negative keys and are not cryptographic.',
    complexity: 'O(1) division hash · O(key length) folding hash',
  },
  'collision-resolution': {
    title: 'Linear probing · insert and lookup',
    headers: '#include <optional>\n#include <stdexcept>\n#include <vector>',
    code: `using Table = std::vector<std::optional<int>>;

bool insert(Table& table, int key) {
  if (table.empty()) throw std::invalid_argument("empty table");
  std::size_t start = static_cast<std::size_t>(key) % table.size();
  for (std::size_t i = 0; i < table.size(); ++i) {
    auto& slot = table[(start + i) % table.size()];
    if (!slot) { slot = key; return true; }
    if (*slot == key) return true;
  }
  return false; // table full
}`,
    note: 'This minimal example assumes non-negative keys and has no deletion/tombstone support.',
    complexity: 'Expected O(1) at low load · worst O(n)',
  },
}

export function getCppExample(topicId: string) {
  return CPP_EXAMPLES[topicId]
}
