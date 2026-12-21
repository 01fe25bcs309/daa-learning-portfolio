/* ==========================================================================
   SUDHA · DAA Learning Portfolio — script.js
   Clean Vanilla JavaScript (no external frameworks, no inline handlers)
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. UTILITIES
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  // Lightweight, safe C++ syntax highlighter applied after escaping HTML
  function highlightCpp(rawCode) {
    const src = escapeHtml(rawCode);
    const tokenRe = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:include|using|namespace|return|if|else|for|while|do|break|continue|struct|const|auto|void|true|false|new|delete)\b|\b(?:int|long|double|float|char|bool|string|vector|size_t|ll|chrono|steady_clock|high_resolution_clock|micro)\b|\b\d+(?:\.\d+)?\b|^#(?:include|define)\b)/gm;

    return src.replace(tokenRe, (match) => {
      if (match.startsWith("//") || match.startsWith("/*")) {
        return `<span class="tok-com">${match}</span>`;
      }
      if (match.startsWith('"') || match.startsWith("'")) {
        return `<span class="tok-str">${match}</span>`;
      }
      if (match.startsWith("#")) {
        return `<span class="tok-pp">${match}</span>`;
      }
      if (/^\d/.test(match)) {
        return `<span class="tok-num">${match}</span>`;
      }
      if (/^(?:int|long|double|float|char|bool|string|vector|size_t|ll|chrono|steady_clock|high_resolution_clock|micro)$/.test(match)) {
        return `<span class="tok-type">${match}</span>`;
      }
      return `<span class="tok-kw">${match}</span>`;
    });
  }

  function renderCodeBlock(title, code, isCpp = false) {
    const body = isCpp ? highlightCpp(code) : escapeHtml(code);
    return `
      <div class="code-box">
        <div class="code-toolbar">
          <span>${escapeHtml(title)}</span>
          <button type="button" class="copy-btn" data-copy="true">Copy Code</button>
        </div>
        <pre><code>${body}</code></pre>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     2. ACADEMIC DATA — PART A: THEORY (7 Topics from daa.sample.txt)
     ------------------------------------------------------------------------ */
  const theoryTopics = [
    {
      num: "01",
      title: "Master's Theorem",
      tag: "Divide & Conquer",
      complexity: "Depends on case",
      summary: "A systematic mathematical method for solving divide-and-conquer recurrence relations of the form T(n) = aT(n/b) + f(n).",
      introduction: [
        "Many algorithms solve a problem by dividing it into smaller subproblems and combining their results (divide-and-conquer). Their running time is often expressed as a recurrence relation in terms of smaller instances of the same problem.",
        "The Master Theorem provides a systematic method for solving certain recurrence relations and determining their asymptotic time complexity without repeatedly expanding them."
      ],
      objectives: [
        "Understand how recurrence relations model recursive algorithms.",
        "Identify the parameters a, b, and f(n) in T(n) = aT(n/b) + f(n).",
        "Compare f(n) with the critical term n^(log_b a) across the three cases.",
        "Determine tight asymptotic bounds for classic divide-and-conquer algorithms."
      ],
      concept: `
        <p>The Master Theorem applies to recurrence relations of the form:</p>
        <div class="io-box">T(n) = aT(n/b) + f(n)   where a ≥ 1, b > 1</div>
        <ul>
          <li><strong>a:</strong> Number of subproblems created.</li>
          <li><strong>b:</strong> Factor by which the problem size is reduced.</li>
          <li><strong>n:</strong> Size of the original problem.</li>
          <li><strong>f(n):</strong> Work performed outside the recursive calls.</li>
          <li><strong>n<sup>log<sub>b</sub> a</sup>:</strong> Critical term representing the contribution of recursive subproblems.</li>
        </ul>
      `,
      workingPrinciple: `
        <p>Compare the growth rate of <strong>f(n)</strong> with the critical term <strong>n<sup>log<sub>b</sub> a</sup></strong>:</p>
        <div class="table-scroll">
          <table class="data-table compact">
            <thead>
              <tr><th>Case</th><th>Condition</th><th>Result</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Case 1</strong> (Recursive dominates)</td>
                <td>f(n) = O(n<sup>log<sub>b</sub> a − ε</sup>) for some ε &gt; 0</td>
                <td>Θ(n<sup>log<sub>b</sub> a</sup>)</td>
              </tr>
              <tr>
                <td><strong>Case 2</strong> (Balanced)</td>
                <td>f(n) = Θ(n<sup>log<sub>b</sub> a</sup> log<sup>k</sup> n) for k ≥ 0</td>
                <td>Θ(n<sup>log<sub>b</sub> a</sup> log<sup>k+1</sup> n)</td>
              </tr>
              <tr>
                <td><strong>Case 3</strong> (Non-recursive dominates)</td>
                <td>f(n) = Ω(n<sup>log<sub>b</sub> a + ε</sup>) and a·f(n/b) ≤ c·f(n), 0 ≤ c &lt; 1</td>
                <td>Θ(f(n))</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
      steps: [
        "Verify that the recurrence follows T(n) = aT(n/b) + f(n) with a ≥ 1, b > 1, and approximately equal subproblem sizes.",
        "Identify the values of a, b, and f(n).",
        "Calculate the critical term n^(log_b a).",
        "Compare the growth rate of f(n) with n^(log_b a) to match Case 1, Case 2, or Case 3.",
        "For Case 3, confirm the regularity condition a·f(n/b) ≤ c·f(n) holds for some constant 0 ≤ c < 1.",
        "State the resulting asymptotic complexity T(n)."
      ],
      cppNote: "This is a theoretical mathematical analysis topic in daa.sample.txt. No C++ implementation is included for Master's Theorem in the source material.",
      example: `
        <ul>
          <li><strong>Example 1 (Case 1):</strong> T(n) = 2T(n/2) + 1 → a = 2, b = 2, f(n) = 1. Critical term n<sup>log₂ 2</sup> = n. Since f(n) = O(n<sup>1−1</sup>), Case 1 applies.</li>
          <li><strong>Example 2 (Case 2):</strong> T(n) = 2T(n/2) + n → a = 2, b = 2, f(n) = n. Critical term = n. f(n) = Θ(n) with k = 0, so Case 2 applies.</li>
          <li><strong>Example 3 (Case 3):</strong> T(n) = 2T(n/2) + n² → a = 2, b = 2, f(n) = n². Critical term = n. Regularity check: 2(n/2)² = n²/2 ≤ (1/2)n², so Case 3 applies.</li>
        </ul>
      `,
      output: "Example 1: T(n) = Θ(n)\nExample 2: T(n) = Θ(n log n)\nExample 3: T(n) = Θ(n²)",
      timeComplexity: "Master's Theorem itself is an analysis tool rather than a single algorithm. Classic results from daa.sample.txt: Binary Search T(n)=T(n/2)+1 → Θ(log n); Merge Sort T(n)=2T(n/2)+n → Θ(n log n); Strassen's Algorithm T(n)=7T(n/2)+n² → Θ(n^(log₂ 7)).",
      spaceComplexity: "Not applicable directly — space complexity depends on the specific recursive algorithm being analysed.",
      applications: [
        "Merge Sort: Analysing its Θ(n log n) running time.",
        "Binary Search: Analysing its Θ(log n) logarithmic running time.",
        "Strassen's Algorithm: Analysing recursive matrix multiplication.",
        "Divide-and-Conquer Algorithms: Estimating efficiency without expanding recursion trees."
      ],
      conclusion: "The Master Theorem simplifies the analysis of recursive algorithms by providing three clear cases based on the relative growth of recursive and non-recursive work. It cannot solve recurrences with unequal subproblem sizes or irregular structures that violate its conditions.",
      learningOutcome: "I understood how recurrence relations represent recursive running times and how comparing f(n) with n^(log_b a) quickly determines asymptotic time complexity."
    },
    {
      num: "02",
      title: "Strassen's Matrix Multiplication",
      tag: "Divide & Conquer",
      complexity: "Θ(n^2.807)",
      summary: "Reduces recursive matrix block multiplications from 8 to 7 using algebraic combinations to beat the conventional O(n³) bound.",
      introduction: [
        "Conventional multiplication of two n × n matrices requires Θ(n³) scalar multiplications. When matrices are divided into four n/2 × n/2 submatrices, standard divide-and-conquer still performs 8 recursive block multiplications.",
        "Strassen's Matrix Multiplication uses clever algebraic additions and subtractions to reduce those 8 recursive multiplications to 7, yielding a better asymptotic time complexity."
      ],
      objectives: [
        "Compare conventional matrix multiplication against divide-and-conquer.",
        "Formulate Strassen's seven intermediate products M1 through M7.",
        "Combine the products into output blocks C11, C12, C21, and C22.",
        "Derive time complexity using the Master Theorem."
      ],
      concept: `
        <p>When matrices A and B are partitioned into four blocks (A11, A12, A21, A22 and B11, B12, B21, B22), Strassen computes seven products:</p>
        <div class="io-box">M1 = (A11 + A22)(B11 + B22)
M2 = (A21 + A22)B11
M3 = A11(B12 − B22)
M4 = A22(B21 − B11)
M5 = (A11 + A12)B22
M6 = (A21 − A11)(B11 + B12)
M7 = (A12 − A22)(B21 + B22)

C11 = M1 + M4 − M5 + M7
C12 = M3 + M5
C21 = M2 + M4
C22 = M1 − M2 + M3 + M6</div>
      `,
      workingPrinciple: `<p>Each recursive call splits both n × n matrices into four n/2 × n/2 submatrices, computes M1–M7 recursively, and combines them with matrix additions and subtractions until reaching the 1 × 1 base case. Non-power-of-two matrices can be padded with zeros to the next power of two.</p>`,
      steps: [
        "If n = 1, return the scalar product A × B.",
        "Divide input matrices A and B into four equal submatrices.",
        "Compute the seven intermediate products M1 through M7 recursively.",
        "Combine M1–M7 to form C11, C12, C21, and C22.",
        "Merge the four blocks and return the product matrix C."
      ],
      pseudocode: `STRASSEN(A, B, n)
  If n = 1:
    Return A × B

  Divide A and B into four submatrices.
  Calculate M1, M2, M3, M4, M5, M6 and M7 recursively.

  C11 = M1 + M4 − M5 + M7
  C12 = M3 + M5
  C21 = M2 + M4
  C22 = M1 − M2 + M3 + M6

  Combine the four submatrices.
  Return C.`,
      cppNote: "The Part A Theory section in daa.sample.txt provides pseudocode and worked examples only; no C++ source code is embedded for this topic.",
      example: `
        <p><strong>2 × 2 Example:</strong> A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]</p>
        <ul>
          <li>M1 = (1+4)(5+8) = 65, M2 = (3+4)×5 = 35, M3 = 1×(6−8) = −2</li>
          <li>M4 = 4×(7−5) = 8, M5 = (1+2)×8 = 24, M6 = (3−1)(5+6) = 22, M7 = (2−4)(7+8) = −30</li>
          <li>C11 = 65+8−24−30 = 19, C12 = −2+24 = 22, C21 = 35+8 = 43, C22 = 65−35−2+22 = 50</li>
        </ul>
        <p>The source material also verifies negative elements (A=[[1,−1],[2,0]], B=[[3,2],[−1,4]] → C=[[4,−2],[6,4]]) and a recursive 4 × 4 diagonal block example.</p>
      `,
      output: "2 × 2 Product C = [ [19, 22], [43, 50] ]\nNegative Elements C = [ [4, −2], [6, 4] ]\n4 × 4 Diagonal Product C = diag(3, 3, 8, 8)",
      timeComplexity: "T(n) = 7T(n/2) + Θ(n²). By Case 1 of Master's Theorem (a=7, b=2), Time Complexity = Θ(n^(log₂ 7)) ≈ Θ(n^2.807), improving over conventional Θ(n³).",
      spaceComplexity: "O(n²) auxiliary space in a conventional implementation storing intermediate matrices and recursive calls (exact usage depends on allocation/reuse strategy).",
      applications: [
        "Scientific Computing: Large-scale mathematical computations.",
        "Computer Graphics: Matrix operations in transformations.",
        "Machine Learning: Large matrix numerical workloads.",
        "Numerical Linear Algebra & Parallel Computing."
      ],
      conclusion: "Strassen's algorithm shows how mathematical insight can lower asymptotic complexity from Θ(n³) to roughly Θ(n^2.807), though extra additions, memory usage, and recursion overhead can make it slower for small matrices.",
      learningOutcome: "I learned how trading one recursive multiplication for extra additions changes the recurrence and leads to a lower asymptotic bound under the Master Theorem."
    },
    {
      num: "03",
      title: "Generating Combinatorial Objects",
      tag: "Recursion & Backtracking",
      complexity: "O(n · n!) / O(n · 2ⁿ)",
      summary: "Systematic generation of permutations, combinations, and subsets using recursion and backtracking.",
      introduction: [
        "Combinatorial generation produces all valid arrangements or selections from a collection of objects systematically, without repetition.",
        "Using recursion and backtracking (Choose → Explore → Undo → Next), algorithms can generate permutations (order matters), combinations (order does not matter, size r), and subsets (all 2ⁿ selections)."
      ],
      objectives: [
        "Distinguish between permutations, combinations, and subsets.",
        "Apply backtracking to explore solution spaces cleanly.",
        "Trace subset generation on small input sets.",
        "Understand how output count dominates time complexity."
      ],
      concept: `
        <div class="table-scroll">
          <table class="data-table compact">
            <thead>
              <tr><th>Concept</th><th>Order</th><th>Output Count</th><th>Time (with output)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Permutations</strong></td><td>Matters</td><td>n!</td><td>O(n × n!)</td></tr>
              <tr><td><strong>Combinations</strong></td><td>Does not matter</td><td>C(n, r)</td><td>O(r × C(n, r))</td></tr>
              <tr><td><strong>Subsets</strong></td><td>Does not matter</td><td>2ⁿ</td><td>O(n × 2ⁿ)</td></tr>
            </tbody>
          </table>
        </div>
      `,
      workingPrinciple: `<p>Backtracking builds a solution incrementally: <strong>Choose → Explore → Undo the choice → Try the next possibility</strong>. For subsets, every element has exactly two branches: include it in the current subset or exclude it.</p>`,
      steps: [
        "Start with an empty selection (current).",
        "Consider the element at the current index.",
        "Include the element and recurse on index + 1.",
        "Remove the element (backtrack) to restore the previous state.",
        "Exclude the element and recurse on index + 1.",
        "Print the current subset when index reaches n."
      ],
      pseudocode: `GENERATE_SUBSETS(A, index, current)
  IF index = n
    PRINT current
    RETURN

  // Include the current element
  ADD A[index] TO current
  GENERATE_SUBSETS(A, index + 1, current)
  REMOVE LAST ELEMENT FROM current

  // Exclude the current element
  GENERATE_SUBSETS(A, index + 1, current)`,
      cppNote: "The Part A Theory section in daa.sample.txt covers concepts, worked examples, and pseudocode; no C++ source code is embedded in the file for this topic.",
      example: `<p><strong>Example 1:</strong> Set A = {1, 2} yields 2² = 4 subsets.<br><strong>Example 2:</strong> Set A = {A, B, C} yields 2³ = 8 subsets.</p>`,
      output: "A = {1, 2} → {}, {1}, {2}, {1, 2}  (Total: 4)\nA = {A, B, C} → {}, {C}, {B}, {B, C}, {A}, {A, C}, {A, B}, {A, B, C}  (Total: 8)",
      timeComplexity: "Output-sensitive: Permutations O(n × n!), Combinations O(r × C(n, r)), Subsets O(n × 2ⁿ).",
      spaceComplexity: "O(n) auxiliary space for the recursion stack and temporary selection array (plus output-dependent storage if all results are kept).",
      applications: [
        "Task scheduling and exploring execution orders.",
        "Optimization problems exploring candidate combinations.",
        "Artificial Intelligence state-space search and planning.",
        "Team selection, game development, and cryptographic analysis."
      ],
      conclusion: "Combinatorial generation demonstrates how recursive backtracking systematically navigates large solution spaces while avoiding duplicate results.",
      learningOutcome: "I learned to separate order-sensitive arrangements from unordered selections and appreciate how rapidly combinatorial output counts grow."
    },
    {
      num: "04",
      title: "Topological Sorting",
      tag: "Graph Algorithms",
      complexity: "O(V + E)",
      summary: "Linear ordering of vertices in a Directed Acyclic Graph (DAG) using Kahn's indegree algorithm and DFS finishing times.",
      introduction: [
        "Topological Sorting arranges the vertices of a Directed Acyclic Graph (DAG) into a linear sequence such that for every directed edge u → v, vertex u appears before v.",
        "It is applicable exclusively to DAGs; graphs containing directed cycles have no valid topological ordering."
      ],
      objectives: [
        "Explain Directed Acyclic Graphs (DAGs) and vertex indegree.",
        "Perform Topological Sorting using Kahn's Algorithm (BFS/Queue).",
        "Perform Topological Sorting using DFS finishing times (Stack).",
        "Compare both approaches on cycle detection and complexity."
      ],
      concept: `
        <div class="table-scroll">
          <table class="data-table compact">
            <thead>
              <tr><th>Parameter</th><th>Kahn's Algorithm</th><th>DFS Approach</th></tr>
            </thead>
            <tbody>
              <tr><td>Technique</td><td>BFS-based (indegree)</td><td>DFS-based (finishing time)</td></tr>
              <tr><td>Data Structure</td><td>Queue</td><td>Stack</td></tr>
              <tr><td>Cycle Detection</td><td>Directly via processed vertex count</td><td>Requires extra recursion-stack / 3-state tracking</td></tr>
              <tr><td>Time / Space</td><td>O(V + E) / O(V)</td><td>O(V + E) / O(V)</td></tr>
            </tbody>
          </table>
        </div>
      `,
      workingPrinciple: `<p><strong>Kahn's Algorithm</strong> repeatedly removes vertices with indegree 0 using a queue and decrements their neighbors' indegrees. If fewer than V vertices are processed, a cycle exists. <strong>DFS-Based Sorting</strong> recursively explores neighbors and pushes each vertex onto a stack only after all its descendants finish; popping the stack yields the topological order.</p>`,
      steps: [
        "Compute the indegree (number of incoming edges) for every vertex.",
        "Enqueue all vertices whose indegree is 0.",
        "Dequeue vertex u and append it to the result list.",
        "For every outgoing edge u → v, decrement indegree[v] by 1.",
        "If indegree[v] becomes 0, enqueue v.",
        "Repeat until the queue is empty. If result size < V, report a cycle."
      ],
      pseudocode: `KahnTopologicalSort(Graph):
  Calculate indegree of every vertex
  Create empty queue and result list
  For each vertex:
    If indegree[vertex] == 0: Enqueue(vertex)
  While queue is not empty:
    u = Dequeue()
    Add u to result
    For each adjacent vertex v of u:
      indegree[v] = indegree[v] - 1
      If indegree[v] == 0: Enqueue(v)
  If size(result) != number of vertices:
    Print "Cycle detected"
  Else:
    Print result`,
      cppNote: "The Part A Theory section in daa.sample.txt presents both Kahn's and DFS pseudocode with a worked trace; no C++ source code is embedded for this topic.",
      example: `<p><strong>Graph:</strong> Vertices {A, B, C, D, E}; Edges: A→C, B→C, B→D, C→E, D→E.<br>Initial indegrees: A=0, B=0, C=2, D=1, E=2. Queue starts with [A, B].</p>`,
      output: "Valid Topological Ordering: A → B → C → D → E\n(Other valid orderings are possible depending on tie-breaking.)",
      timeComplexity: "O(V + E) for both Kahn's Algorithm and DFS using an adjacency list (each vertex and edge processed a constant number of times).",
      spaceComplexity: "O(V) auxiliary space for the queue/stack, indegree array, visited array, and recursion stack.",
      applications: [
        "Task scheduling with dependencies.",
        "Course prerequisite ordering.",
        "Software build systems and module compilation order.",
        "Project management and package dependency resolution."
      ],
      conclusion: "Topological sorting provides a linear-time solution for dependency ordering in DAGs, with Kahn's algorithm offering straightforward built-in cycle detection.",
      learningOutcome: "I understood how indegree reduction and DFS finishing times both establish valid dependency orderings in O(V + E) time."
    },
    {
      num: "05",
      title: "Skip Lists",
      tag: "Probabilistic DS",
      complexity: "O(log n) exp.",
      summary: "A multi-level linked list using randomized forward pointers to support expected logarithmic search, insertion, and deletion.",
      introduction: [
        "A Skip List is a probabilistic data structure that maintains sorted elements across multiple linked-list levels. Higher levels act as express lanes that skip over intermediate nodes at lower levels.",
        "It provides a simpler randomized alternative to strictly balanced binary search trees."
      ],
      objectives: [
        "Understand the multi-level header and forward-pointer structure.",
        "Trace Search, Insertion, and Deletion operations.",
        "Contrast expected vs worst-case complexity.",
        "Compare Skip Lists against standard singly linked lists."
      ],
      concept: `
        <div class="table-scroll">
          <table class="data-table compact">
            <thead>
              <tr><th>Operation</th><th>Linked List</th><th>Skip List (Expected)</th><th>Skip List (Worst)</th></tr>
            </thead>
            <tbody>
              <tr><td>Search</td><td>O(n)</td><td>O(log n)</td><td>O(n)</td></tr>
              <tr><td>Insertion</td><td>O(n)</td><td>O(log n)</td><td>O(n)</td></tr>
              <tr><td>Deletion</td><td>O(n)</td><td>O(log n)</td><td>O(n)</td></tr>
            </tbody>
          </table>
        </div>
      `,
      workingPrinciple: `<p>Every operation starts at the highest active level of the header node and moves forward while the next key is smaller than the target, dropping down one level whenever it cannot advance further. Insertion and deletion track predecessor nodes in an <code>update[]</code> array to rewire forward pointers across levels.</p>`,
      steps: [
        "Start at the highest level of the header node.",
        "Move forward while current.forward[level].key < target.",
        "If the next key is ≥ target (or NULL), record predecessor in update[level] and drop down one level.",
        "At level 0, inspect current.forward[0] for an exact match.",
        "For insertion, generate a random level and splice the new node into levels 0..newLevel.",
        "For deletion, bypass the target node at every level and shrink highestLevel if top levels become empty."
      ],
      pseudocode: `Search(header, key):
  current = header
  For level = highestLevel down to 0:
    While current.forward[level] != NULL AND current.forward[level].key < key:
      current = current.forward[level]
  current = current.forward[0]
  If current != NULL AND current.key == key:
    Return current
  Return NOT FOUND`,
      cppNote: "See Laboratory Lab 04 for the Skip List vs AVL Tree lab report. No inline C++ code is included in Part A or Part B of daa.sample.txt for Skip Lists.",
      example: `
        <p><strong>Initial Structure (fixed illustrative levels):</strong></p>
        <div class="io-box">Level 2: HEAD ------------> 30
Level 1: HEAD --> 20 -----> 30 ------> 50
Level 0: HEAD --> 10 --> 20 --> 30 --> 40 --> 50</div>
        <p>Operations traced: Search(40) → Found; Insert(25) at level 0 between 20 and 30; Delete(30) bypassing pointers at levels 0–2.</p>
      `,
      output: "Search 40: Present in the Skip List\nAfter Insert 25 & Delete 30: 10, 20, 25, 40, 50",
      timeComplexity: "Expected O(log n) for Search, Insertion, and Deletion; Worst-case O(n) if random levels fail to create useful shortcuts.",
      spaceComplexity: "Expected O(n) total storage, since only a fraction of nodes are promoted to higher levels.",
      applications: [
        "Database systems and ordered indexing.",
        "In-memory sorted collections.",
        "Concurrent systems (lock-free variants).",
        "Ordered sets, maps, and range queries."
      ],
      conclusion: "Skip Lists achieve expected O(log n) operations without complex deterministic tree rotations, trading strict worst-case guarantees for simplicity.",
      learningOutcome: "I learned how layered probabilistic shortcuts transform linear linked-list traversal into expected logarithmic performance."
    },
    {
      num: "06",
      title: "Boyer–Moore Pattern Matching",
      tag: "String Matching",
      complexity: "O(nm) worst / fast avg",
      summary: "Right-to-left pattern matching powered by the Bad-Character and Good-Suffix heuristics to skip unnecessary comparisons.",
      introduction: [
        "Boyer–Moore is an efficient string-matching algorithm that searches for a pattern P (length m) inside a text T (length n) by comparing characters from right to left.",
        "When a mismatch occurs, it uses the Bad-Character and Good-Suffix heuristics to shift the pattern by more than one position safely."
      ],
      objectives: [
        "Understand right-to-left pattern alignment.",
        "Build and apply the Bad-Character shift rule.",
        "Understand the Good-Suffix shift rule.",
        "Compare Boyer–Moore against Brute-Force string matching."
      ],
      concept: `
        <ul>
          <li><strong>Bad-Character Heuristic:</strong> Aligns the mismatched text character with its last occurrence in the pattern (or skips past it if absent).</li>
          <li><strong>Good-Suffix Heuristic:</strong> Shifts the already matched suffix to another occurrence in the pattern (or a matching prefix).</li>
          <li><strong>Combined Shift:</strong> Takes <code>max(1, badShift, goodShift)</code> at each mismatch.</li>
        </ul>
      `,
      workingPrinciple: `<p>Preprocess the pattern to construct the last-occurrence table and good-suffix shift table. Align the pattern at index <code>s</code> and scan backward from <code>j = m - 1</code>. On mismatch, shift by the larger safe heuristic value.</p>`,
      steps: [
        "Preprocess the pattern to build the bad-character (last-occurrence) table.",
        "Preprocess the pattern to build the good-suffix shift table.",
        "Initialize alignment s = 0.",
        "Compare pattern[j] with text[s + j] from right to left (j = m − 1 down to 0).",
        "If j < 0, report match at s and shift by goodSuffixShift[0].",
        "Otherwise shift s by max(1, j − lastOccurrence[text[s+j]], goodSuffixShift[j+1])."
      ],
      pseudocode: `BoyerMoore(text, pattern):
  n = length(text), m = length(pattern)
  Preprocess bad-character and good-suffix tables
  s = 0
  While s <= n - m:
    j = m - 1
    While j >= 0 AND pattern[j] == text[s + j]:
      j = j - 1
    If j < 0:
      Print "Pattern found at index", s
      s = s + goodSuffixShift[0]
    Else:
      badShift = j - lastOccurrence[text[s + j]]
      goodShift = goodSuffixShift[j + 1]
      s = s + max(1, badShift, goodShift)`,
      cppNote: "Full working C++17 source code for Boyer–Moore is included in Laboratory Lab 05 (see the Laboratory section).",
      example: `
        <ul>
          <li><strong>Example 1:</strong> Text = <code>ABCDEFGH</code>, Pattern = <code>ABC</code> → Right-to-left C=C, B=B, A=A match.</li>
          <li><strong>Example 2:</strong> Text = <code>HERE IS A SIMPLE EXAMPLE</code>, Pattern = <code>SIMPLE</code>.</li>
          <li><strong>Example 3:</strong> Text = <code>ABCDEFGHIJK</code>, Pattern = <code>XYZ</code> → C not in XYZ, skips past C.</li>
        </ul>
      `,
      output: "Example 1: Pattern found at index 0\nExample 2: Pattern found at index 10 (0-based)\nExample 3: Pattern not found in the given text",
      timeComplexity: "Bad-character preprocessing O(m + σ), Good-suffix preprocessing O(m). Search is often sublinear in practice; basic worst case is O(nm).",
      spaceComplexity: "O(m + σ) auxiliary space for the shift tables (σ = alphabet size).",
      applications: [
        "Text editors and find-in-document features.",
        "Search utilities scanning large text files.",
        "Document processing and keyword location.",
        "Information retrieval and text analysis."
      ],
      conclusion: "By combining right-to-left scanning with the bad-character and good-suffix heuristics, Boyer–Moore skips large portions of text and excels on longer patterns in big documents.",
      learningOutcome: "I understood how preprocessing a small pattern allows intelligent jumps during text search, avoiding repeated comparisons."
    },
    {
      num: "07",
      title: "Travelling Salesperson Problem",
      tag: "Branch & Bound",
      complexity: "O(n!) worst case",
      summary: "Finding the minimum-cost Hamiltonian cycle across weighted cities using state-space exploration and lower-bound pruning.",
      introduction: [
        "The Travelling Salesperson Problem (TSP) seeks a minimum-cost tour starting at a city, visiting every other city exactly once, and returning to the origin—a minimum-cost Hamiltonian cycle in a weighted graph.",
        "Because the number of possible tours grows factorially with n, Branch and Bound uses lower bounds to prune partial tours that cannot improve the best solution found so far."
      ],
      objectives: [
        "Model TSP as a weighted graph optimization problem.",
        "Contrast Brute-Force exhaustive search with Branch and Bound.",
        "Compute a lower-bound estimate for pruning.",
        "Recognize why TSP remains computationally expensive even with pruning."
      ],
      concept: `
        <p><strong>Pruning Condition:</strong> Discard any partial state whenever:</p>
        <div class="io-box">Lower Bound ≥ Upper Bound (best complete tour cost so far)</div>
        <p>For symmetric TSP, one simple initial lower bound sums the two smallest edge weights incident to each city and divides by 2.</p>
      `,
      workingPrinciple: `<p>Branch and Bound organizes candidate partial tours as a state-space tree. Once a complete tour sets an upper bound, every partial branch whose lower bound meets or exceeds that upper bound is pruned without further expansion.</p>`,
      steps: [
        "Represent cities and travel costs as an n × n weighted matrix.",
        "Fix a starting city (e.g., A) to eliminate rotational duplicates.",
        "Compute the initial lower bound of the root state.",
        "Expand partial tours in a state-space tree.",
        "Whenever a complete tour is found, update the upper bound (best cost) if improved.",
        "Prune any partial branch whose lower bound ≥ current upper bound."
      ],
      cppNote: "Full working C++ source code for TSP using Branch and Bound (with MST lower bound and Brute Force comparison) is included in Laboratory Lab 06.",
      example: `
        <p><strong>4-City Matrix (A, B, C, D):</strong></p>
        <div class="io-box">    A   B   C   D
A   0  10  15  20
B  10   0  35  25
C  15  35   0  30
D  20  25  30   0</div>
        <p>Initial Lower Bound = (25 + 35 + 45 + 45) / 2 = 75. Complete tour A → B → D → C → A costs 10 + 25 + 30 + 15 = 80.</p>
      `,
      output: "4-City Optimal Tour: A → B → D → C → A  (Cost: 80)\nReverse cycle: A → C → D → B → A  (Cost: 80)\n3-City Example (A-B:4, B-C:6, A-C:8): Optimal Cost = 18",
      timeComplexity: "Brute Force: O(n!). Branch and Bound: O(n!) worst case, though pruning can substantially reduce practical search.",
      spaceComplexity: "Brute Force: O(n) auxiliary space. Branch and Bound: may grow exponentially in the worst case depending on search strategy (priority queue vs DFS).",
      applications: [
        "Logistics and delivery vehicle routing.",
        "Transportation planning.",
        "Manufacturing tool-path optimization.",
        "Robotics, computer chip layout, and DNA sequencing."
      ],
      conclusion: "TSP highlights the challenge of combinatorial optimization. Branch and Bound preserves exact optimality while pruning unpromising regions of the search tree, though its worst case remains factorial.",
      learningOutcome: "I understood how valid lower bounds prune a state-space tree without losing the optimal solution, and why exact TSP does not scale easily."
    }
  ];

  /* ------------------------------------------------------------------------
     3. ACADEMIC DATA — PART B: LABORATORY (4 Labs present in daa.sample.txt)
     ------------------------------------------------------------------------ */
  const labExperiments = [
    {
      num: "LAB 01",
      title: "Strassen's Matrix Multiplication",
      tag: "Divide & Conquer",
      complexity: "O(n^2.807)",
      summary: "Compare conventional O(n³) and Strassen's 7-product recursive matrix multiplication with zero-padding and verification.",
      problemStatement: "Given two square matrices A and B of order n (1 ≤ n ≤ 256), compute their product C = A × B using both conventional and Strassen methods, display both results, and verify they are identical. Non-power-of-two orders are zero-padded internally.",
      objective: "To implement Strassen's divide-and-conquer matrix multiplication, verify equivalence against conventional multiplication, and observe performance across matrix sizes.",
      conceptUsed: "Divide-and-Conquer, Strassen's 7 intermediate products (M1–M7), internal zero-padding to the next power of two.",
      algorithm: `Conventional: C[i][j] += A[i][k] * B[k][j]  (O(n³))

Strassen's 7 Products:
M1 = (A11 + A22)(B11 + B22)
M2 = (A21 + A22)B11
M3 = A11(B12 - B22)
M4 = A22(B21 - B11)
M5 = (A11 + A12)B22
M6 = (A21 - A11)(B11 + B12)
M7 = (A12 - A22)(B21 + B22)

C11 = M1 + M4 - M5 + M7   C12 = M3 + M5
C21 = M2 + M4             C22 = M1 - M2 + M3 + M6`,
      cppCode: null,
      cppMissingNote: "daa.sample.txt references a separate source file (Strassen_Matrix_Multiplication.cpp) compiled with:\ng++ -std=c++17 -O2 -Wall -Wextra -pedantic Strassen_Matrix_Multiplication.cpp -o strassen\nRun normally: ./strassen  |  Benchmark: ./strassen --bench\nBecause that .cpp file is not present in this folder, no fabricated code is shown.",
      sampleInput: "Test 1 (2×2): 2  1 2 3 4  5 6 7 8\nTest 2 (1×1): 1  3  4",
      sampleOutput: "Test 1:\nConventional product: 19 22 43 50\nStrassen product:     19 22 43 50\nVerification: Both results are identical.\n\nTest 2:\nConventional product: 12\nStrassen product:     12\nVerification: Both results are identical.",
      timeComplexity: "Conventional: O(n³). Strassen: T(n) = 7T(n/2) + O(n²) → O(n^(log₂ 7)) ≈ O(n^2.807).",
      spaceComplexity: "Conventional: O(n²) result storage. Strassen: O(n²) auxiliary peak space in sequential recursive implementation.",
      result: "Both conventional and Strassen methods produce identical products on 1×1, 2×2, 3×3 (padded to 4×4), and negative-entry matrices. Benchmark CSV timings for sizes 2..64 should be measured directly on the target machine.",
      learningOutcome: "I learned that reducing asymptotic complexity via Strassen's method introduces recursion and addition overhead that matters on small matrices, requiring empirical measurement to find the practical crossover point."
    },
    {
      num: "LAB 04",
      title: "Skip Lists vs AVL Tree",
      tag: "Probabilistic vs Balanced",
      complexity: "O(log n) exp. / guar.",
      summary: "Menu-driven comparison of Skip List (expected O(log n)) and AVL Tree (guaranteed O(log n)) on search, insertion, and deletion.",
      problemStatement: "Design a menu-driven C++ program maintaining unique integer keys in sorted order across both a Skip List and an AVL Tree. Support insertion, deletion, search, level/inorder display, duplicate rejection, and benchmark CSV output.",
      objective: "To implement node creation, search, insertion, deletion, and level display in a Skip List and compare its performance with a self-balancing AVL Tree.",
      conceptUsed: "Probabilistic multi-level linked list (promotion probability p = 0.5, max level = 16) vs deterministic height-balanced AVL Tree rotations.",
      algorithm: `SEARCH(key):
  current = header
  for level = highest down to 0:
    while next node exists and next.key < key:
      current = current.forward[level]
  current = current.forward[0]
  return current exists and current.key == key

INSERT(key):
  record predecessors in update[]
  if key already exists: stop
  newLevel = RANDOM_LEVEL()
  link new node after update[i] for i = 0..newLevel

DELETE(key):
  record predecessors in update[]
  if key does not exist: stop
  bypass target node at every level, free node, shrink highest level`,
      cppCode: null,
      cppMissingNote: "daa.sample.txt references a separate source file (SkipList_vs_AVL.cpp) compiled with:\ng++ -std=c++17 -O2 -Wall -Wextra -pedantic SkipList_vs_AVL.cpp -o SkipList_vs_AVL\nRun: ./SkipList_vs_AVL (or SkipList_vs_AVL.exe on Windows)\nBecause that .cpp file is not present in this folder, no fabricated code is shown.",
      sampleInput: "Test 1 (Insert & Search): 1 10 1 20 1 30 3 20 0\nTest 2 (Unsuccessful):    1 10 1 20 1 30 3 99 0\nTest 3 (Delete & Verify): 1 10 1 20 1 30 2 20 3 20 4 0",
      sampleOutput: "Test 1: Inserted in both structures (×3). Skip List: Found | AVL Tree: Found\nTest 2: Skip List: Not found | AVL Tree: Not found\nTest 3: Deleted from both structures. Skip List: Not found | AVL Tree: Not found\n        Skip List (top to bottom): Level 0: HEAD -> 10 -> 30 -> NULL\n        AVL Tree (inorder): 10 30",
      timeComplexity: "Skip List: O(log n) expected, O(n) worst for search/insert/delete. AVL Tree: O(log n) guaranteed worst-case for all three operations.",
      spaceComplexity: "Skip List: O(n) expected (multiple forward pointers per node). AVL Tree: O(n) (two child pointers + height/balance info).",
      result: "Both structures agreed across normal insert/search, missing-key search, deletion verification, and duplicate rejection test cases. Benchmark table values (n = 1,000 to 32,000) remain placeholders until measured on the target machine.",
      learningOutcome: "I understood the trade-off between probabilistic simplicity in Skip Lists and deterministic worst-case balance guarantees in AVL Trees."
    },
    {
      num: "LAB 05",
      title: "Boyer–Moore Pattern Matching",
      tag: "String Algorithms",
      complexity: "O(nm) worst / fast avg",
      summary: "Full C++17 implementation comparing Boyer–Moore (Bad-Character + Good-Suffix) against Brute-Force matching with built-in benchmarking.",
      problemStatement: "Given a text T of length n and a non-empty pattern P of length m, find all zero-based starting indices where P occurs in T (including overlapping matches), verify agreement between Brute Force and Boyer–Moore, and benchmark execution times.",
      objective: "To implement Boyer–Moore using both bad-character and good-suffix heuristics, verify correctness against brute force, and compare average runtime across text sizes 1,000–32,000.",
      conceptUsed: "Right-to-left pattern comparison, Bad-Character last-occurrence table (256-entry byte table), Good-Suffix shift & border preprocessing.",
      algorithm: `BOYER_MOORE(text, pattern):
  Build last-occurrence table for pattern
  Preprocess pattern to calculate good-suffix shifts
  s = 0
  while s <= text.length - pattern.length:
    j = pattern.length - 1
    while j >= 0 and pattern[j] == text[s + j]:
      j = j - 1
    if j < 0:
      report s
      s = s + goodSuffixShift[0]
    else:
      bad = j - lastOccurrence[text[s + j]]
      good = goodSuffixShift[j + 1]
      s = s + max(1, bad, good)`,
      cppCode: `#include <bits/stdc++.h>
using namespace std;

vector<int> bruteForce(const string& text, const string& pattern) {
    vector<int> matches;
    int n = (int)text.size(), m = (int)pattern.size();
    if (m == 0) return matches;
    for (int i = 0; i <= n - m; ++i) {
        int j = 0;
        while (j < m && text[i + j] == pattern[j]) ++j;
        if (j == m) matches.push_back(i);
    }
    return matches;
}

void preprocessGoodSuffix(const string& pattern, vector<int>& shift, vector<int>& border) {
    int m = (int)pattern.size();
    shift.assign(m + 1, 0);
    border.assign(m + 1, 0);
    int i = m, j = m + 1;
    border[i] = j;
    while (i > 0) {
        while (j <= m && pattern[i - 1] != pattern[j - 1]) {
            if (shift[j] == 0) shift[j] = j - i;
            j = border[j];
        }
        --i;
        --j;
        border[i] = j;
    }
    j = border[0];
    for (i = 0; i <= m; ++i) {
        if (shift[i] == 0) shift[i] = j;
        if (i == j) j = border[j];
    }
}

vector<int> boyerMoore(const string& text, const string& pattern) {
    vector<int> matches;
    int n = (int)text.size(), m = (int)pattern.size();
    if (m == 0 || m > n) return matches;

    vector<int> last(256, -1);
    for (int i = 0; i < m; ++i)
        last[(unsigned char)pattern[i]] = i;

    vector<int> shift, border;
    preprocessGoodSuffix(pattern, shift, border);

    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && pattern[j] == text[s + j]) --j;
        if (j < 0) {
            matches.push_back(s);
            s += shift[0]; // Shift after a complete match; allows overlapping matches.
        } else {
            int badCharacterShift = j - last[(unsigned char)text[s + j]];
            int goodSuffixShift = shift[j + 1];
            s += max(1, max(badCharacterShift, goodSuffixShift));
        }
    }
    return matches;
}

string makeText(int n) {
    string text;
    text.reserve(n);
    for (int i = 0; i < n; ++i)
        text.push_back(char('a' + (i * 17 + i / 7) % 26));
    return text;
}

void runBenchmark() {
    const string pattern = "xyzxyz";
    const int sizes[] = {1000, 2000, 4000, 8000, 16000, 32000};
    const int repetitions = 200;
    cout << "\\nBENCHMARK (average microseconds per search; " << repetitions << " repetitions)\\n";
    cout << "N,BruteForce_us,BoyerMoore_us\\n";
    for (int n : sizes) {
        string text = makeText(n);
        volatile size_t checksum = 0;
        auto start = chrono::steady_clock::now();
        for (int r = 0; r < repetitions; ++r) checksum += bruteForce(text, pattern).size();
        auto middle = chrono::steady_clock::now();
        for (int r = 0; r < repetitions; ++r) checksum += boyerMoore(text, pattern).size();
        auto finish = chrono::steady_clock::now();
        double bruteUs = chrono::duration<double, micro>(middle - start).count() / repetitions;
        double bmUs = chrono::duration<double, micro>(finish - middle).count() / repetitions;
        cout << n << ',' << fixed << setprecision(3) << bruteUs << ',' << bmUs << '\\n';
        (void)checksum;
    }
    cout << "Copy the CSV rows into a spreadsheet to create the required input-size vs running-time graph.\\n";
}

int main() {
    string text, pattern;
    cout << "Enter text: ";
    getline(cin, text);
    cout << "Enter pattern: ";
    getline(cin, pattern);

    if (pattern.empty()) {
        cout << "Error: Pattern must not be empty.\\n";
        return 0;
    }

    vector<int> brute = bruteForce(text, pattern);
    vector<int> bm = boyerMoore(text, pattern);

    cout << "\\nBrute Force Matches (0-based positions): ";
    if (brute.empty()) cout << "No match";
    else for (int p : brute) cout << p << ' ';
    cout << "\\nBoyer-Moore Matches (0-based positions): ";
    if (bm.empty()) cout << "No match";
    else for (int p : bm) cout << p << ' ';
    cout << "\\nResults match: " << (brute == bm ? "YES" : "NO") << '\\n';

    runBenchmark();
    return 0;
}`,
      compileCmd: "g++ -std=c++17 -O2 -Wall -Wextra -pedantic BoyerMoore.cpp -o BoyerMoore",
      sampleInput: "Test 1 (Normal):      Text = ABAAABCDABC | Pattern = ABC\nTest 2 (Overlapping): Text = AAAAA       | Pattern = AAA\nTest 3 (Not present): Text = HELLOWORLD  | Pattern = XYZ",
      sampleOutput: "Test 1: Brute Force: 4 8 | Boyer-Moore: 4 8 | Results match: YES\nTest 2: Brute Force: 0 1 2 | Boyer-Moore: 0 1 2 | Results match: YES\nTest 3: Brute Force: No match | Boyer-Moore: No match | Results match: YES",
      timeComplexity: "Brute Force: Best O(n), Avg/Worst O(nm). Boyer–Moore: Preprocessing O(m + 256); Best can approach O(n/m); Worst O(nm) for this standard implementation.",
      spaceComplexity: "O(m + 256) auxiliary space for the good-suffix arrays and 256-entry bad-character table.",
      result: "Boyer–Moore matches Brute Force across normal, overlapping, missing-pattern, boundary, and pattern-longer-than-text cases. It prints CSV benchmark rows for text sizes 1,000 to 32,000.",
      learningOutcome: "I learned how implementing both heuristics properly handles overlapping occurrences safely and how preprocessing overhead interacts with text length."
    },
    {
      num: "LAB 06",
      title: "TSP using Branch and Bound",
      tag: "State-Space Pruning",
      complexity: "O(n! · n²) worst",
      summary: "Full C++ implementation solving symmetric Travelling Salesperson Problem using MST lower-bound pruning vs Brute Force.",
      problemStatement: "Given n cities (2–10) and an n × n symmetric cost matrix (non-negative integers, 0 diagonal), find the minimum-cost tour starting and ending at city A using both Branch and Bound (MST lower bound) and Brute Force, reporting search statistics and execution time.",
      objective: "To implement exact TSP solving with Branch and Bound using a Prim's MST lower bound over unvisited cities, verify optimal cost against Brute Force, and count explored vs pruned states.",
      conceptUsed: "State-space tree search, Prim's Minimum Spanning Tree (MST) lower bound, edge-cost ordering, pruning when bound ≥ best cost.",
      algorithm: `Lower Bound Formula:
LB = currentCost
   + min connection from current city to remaining unvisited cities
   + MST cost of remaining unvisited cities (via dense Prim's)
   + min return connection from remaining unvisited cities to start

Search(current, visited, path, currentCost):
  if path.size() == n: update best using currentCost + cost[current][start]
  compute LB; if LB >= best.cost: increment pruned and return
  sort unvisited candidates by increasing cost[current][next]
  recurse on each candidate and backtrack`,
      cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
#include <chrono>
#include <iomanip>
#include <limits>
#include <numeric>
using namespace std;

using ll = long long;
const ll INF = numeric_limits<ll>::max() / 4;

struct Result {
    ll cost = INF;
    vector<int> path;
    long long explored = 0, pruned = 0;
};

ll mstCost(const vector<vector<ll>>& cost, const vector<int>& nodes) {
    int k = (int)nodes.size();
    if (k <= 1) return 0;
    vector<ll> key(k, INF);
    vector<bool> used(k, false);
    key[0] = 0;
    ll total = 0;
    for (int i = 0; i < k; ++i) {
        int u = -1;
        for (int j = 0; j < k; ++j)
            if (!used[j] && (u == -1 || key[j] < key[u])) u = j;
        if (u == -1 || key[u] == INF) return INF;
        used[u] = true;
        total += key[u];
        for (int v = 0; v < k; ++v)
            if (!used[v]) key[v] = min(key[v], cost[nodes[u]][nodes[v]]);
    }
    return total;
}

ll lowerBound(const vector<vector<ll>>& cost, int current, int start,
              const vector<bool>& visited, ll currentCost) {
    vector<int> remaining;
    for (int i = 0; i < (int)visited.size(); ++i)
        if (!visited[i]) remaining.push_back(i);
    if (remaining.empty()) return currentCost + cost[current][start];

    ll fromCurrent = INF, toStart = INF;
    for (int city : remaining) {
        fromCurrent = min(fromCurrent, cost[current][city]);
        toStart = min(toStart, cost[city][start]);
    }
    ll middle = mstCost(cost, remaining);
    if (middle == INF || fromCurrent == INF || toStart == INF) return INF;
    return currentCost + fromCurrent + middle + toStart;
}

void searchBB(const vector<vector<ll>>& cost, int start, int current,
              vector<bool>& visited, vector<int>& path, ll currentCost,
              Result& best) {
    ++best.explored;
    int n = (int)cost.size();
    if ((int)path.size() == n) {
        ll total = currentCost + cost[current][start];
        if (total < best.cost) {
            best.cost = total;
            best.path = path;
            best.path.push_back(start);
        }
        return;
    }

    ll bound = lowerBound(cost, current, start, visited, currentCost);
    if (bound >= best.cost) {
        ++best.pruned;
        return;
    }

    vector<int> candidates;
    for (int city = 0; city < n; ++city)
        if (!visited[city]) candidates.push_back(city);
    sort(candidates.begin(), candidates.end(), [&](int a, int b) {
        return cost[current][a] < cost[current][b];
    });

    for (int next : candidates) {
        visited[next] = true;
        path.push_back(next);
        searchBB(cost, start, next, visited, path,
                 currentCost + cost[current][next], best);
        path.pop_back();
        visited[next] = false;
    }
}

Result branchAndBound(const vector<vector<ll>>& cost) {
    Result result;
    int n = (int)cost.size();
    if (n == 1) { result.cost = 0; result.path = {0, 0}; return result; }
    vector<bool> visited(n, false);
    vector<int> path = {0};
    visited[0] = true;
    searchBB(cost, 0, 0, visited, path, 0, result);
    return result;
}

Result bruteForce(const vector<vector<ll>>& cost) {
    Result result;
    int n = (int)cost.size();
    if (n == 1) { result.cost = 0; result.path = {0, 0}; return result; }
    vector<int> order;
    for (int i = 1; i < n; ++i) order.push_back(i);
    do {
        ++result.explored;
        ll total = 0;
        int previous = 0;
        for (int city : order) {
            total += cost[previous][city];
            previous = city;
        }
        total += cost[previous][0];
        if (total < result.cost) {
            result.cost = total;
            result.path = {0};
            result.path.insert(result.path.end(), order.begin(), order.end());
            result.path.push_back(0);
        }
    } while (next_permutation(order.begin(), order.end()));
    return result;
}

void printPath(const vector<int>& path) {
    for (int i = 0; i < (int)path.size(); ++i) {
        cout << char('A' + path[i]);
        if (i + 1 < (int)path.size()) cout << " -> ";
    }
}

int main() {
    int n;
    cout << "Enter number of cities (2-10): ";
    if (!(cin >> n) || n < 2 || n > 10) {
        cout << "Invalid number of cities. Enter a value from 2 to 10.\\n";
        return 0;
    }
    vector<vector<ll>> cost(n, vector<ll>(n));
    cout << "Enter the symmetric cost matrix (use 0 on the diagonal):\\n";
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
            if (!(cin >> cost[i][j]) || cost[i][j] < 0) {
                cout << "Invalid cost. Costs must be non-negative integers.\\n";
                return 0;
            }
        }
    }
    for (int i = 0; i < n; ++i) {
        if (cost[i][i] != 0) {
            cout << "Invalid matrix: diagonal entries must be 0.\\n";
            return 0;
        }
        for (int j = i + 1; j < n; ++j) {
            if (cost[i][j] != cost[j][i]) {
                cout << "Invalid matrix: costs must be symmetric.\\n";
                return 0;
            }
        }
    }

    auto startBB = chrono::high_resolution_clock::now();
    Result bb = branchAndBound(cost);
    auto endBB = chrono::high_resolution_clock::now();
    auto startBF = chrono::high_resolution_clock::now();
    Result bf = bruteForce(cost);
    auto endBF = chrono::high_resolution_clock::now();
    double bbTime = chrono::duration<double, micro>(endBB - startBB).count();
    double bfTime = chrono::duration<double, micro>(endBF - startBF).count();

    cout << "\\n--- BRANCH AND BOUND ---\\nMinimum tour cost: " << bb.cost << "\\nTour: ";
    printPath(bb.path);
    cout << "\\nSearch nodes explored: " << bb.explored
         << "\\nBranches pruned: " << bb.pruned
         << "\\nExecution time: " << fixed << setprecision(3) << bbTime << " microseconds\\n";

    cout << "\\n--- BRUTE FORCE ---\\nMinimum tour cost: " << bf.cost << "\\nTour: ";
    printPath(bf.path);
    cout << "\\nTours checked: " << bf.explored
         << "\\nExecution time: " << fixed << setprecision(3) << bfTime << " microseconds\\n";

    cout << "\\nVerification: "
         << (bb.cost == bf.cost ? "Both approaches produced the same optimal cost.\\n"
                                : "Mismatch detected.\\n");
    return 0;
}`,
      compileCmd: "g++ -std=c++17 -O2 TSP_BranchAndBound.cpp -o tsp",
      sampleInput: "Test 1 (4 cities):\n4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0\n\nTest 2 (5 cities): 5 | expected optimal cost 85\nTest 3 (2 cities): 2 | 0 7 / 7 0",
      sampleOutput: "Test 1:\n--- BRANCH AND BOUND ---\nMinimum tour cost: 80 | Tour: A -> B -> D -> C -> A\n--- BRUTE FORCE ---\nMinimum tour cost: 80 | Tour: A -> B -> D -> C -> A\nVerification: Both approaches produced the same optimal cost.\n\nTest 2: Optimal Cost = 85 (Pass)\nTest 3: Tour A -> B -> A | Optimal Cost = 14 (Pass)",
      timeComplexity: "Brute Force: O(n · (n−1)!). Branch and Bound (MST-bound implementation): O(n! · n²) worst case (dense Prim's takes O(n²) per state).",
      spaceComplexity: "O(n) worst-case auxiliary space (recursion depth, visited array, current path, and temporary Prim arrays).",
      result: "All three verified test cases (4-city: 80, 5-city: 85, 2-city: 14) passed with Branch and Bound matching Brute Force. Performance measurements for 4–9 cities should be recorded on the target machine.",
      learningOutcome: "I learned how ordering candidate edges by smallest cost helps find a tight upper bound early, enabling more effective pruning with an MST-based lower bound."
    }
  ];

  /* ------------------------------------------------------------------------
     4. RENDER CARDS & DETAIL MODAL
     ------------------------------------------------------------------------ */
  const theoryGrid = document.getElementById("theoryGrid");
  const labGrid = document.getElementById("labGrid");

  function renderCards() {
    theoryGrid.innerHTML = theoryTopics.map((t, i) => `
      <button type="button" class="topic-card reveal" data-type="theory" data-index="${i}">
        <div class="topic-card-top">
          <span class="topic-number">${escapeHtml(t.num)}</span>
          <span class="badge">${escapeHtml(t.complexity)}</span>
        </div>
        <h3>${escapeHtml(t.title)}</h3>
        <p>${escapeHtml(t.summary)}</p>
        <div class="topic-card-foot">
          <span class="topic-tag">${escapeHtml(t.tag)}</span>
          <span class="topic-open">Read Topic →</span>
        </div>
      </button>
    `).join("");

    labGrid.innerHTML = labExperiments.map((l, i) => `
      <button type="button" class="topic-card reveal" data-type="lab" data-index="${i}">
        <div class="topic-card-top">
          <span class="topic-number">${escapeHtml(l.num)}</span>
          <span class="badge">${escapeHtml(l.complexity)}</span>
        </div>
        <h3>${escapeHtml(l.title)}</h3>
        <p>${escapeHtml(l.summary)}</p>
        <div class="topic-card-foot">
          <span class="topic-tag">${escapeHtml(l.tag)}</span>
          <span class="topic-open">Open Lab Report →</span>
        </div>
      </button>
    `).join("");
  }

  const modal = document.getElementById("topicModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");

  let activeModal = { type: null, index: 0 };

  function buildTheoryHtml(t) {
    return `
      <div class="detail-block">
        <h3>Introduction</h3>
        ${t.introduction.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
      </div>
      <div class="detail-block">
        <h3>Learning Objectives</h3>
        <ul>${t.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h3>Concept Explanation</h3>
        ${t.concept}
      </div>
      <div class="detail-block">
        <h3>Working Principle</h3>
        ${t.workingPrinciple}
      </div>
      <div class="detail-block">
        <h3>Algorithm / Steps</h3>
        <ol>${t.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
        ${t.pseudocode ? renderCodeBlock("Pseudocode", t.pseudocode, false) : ""}
      </div>
      <div class="detail-block">
        <h3>C++ Implementation</h3>
        <p class="missing-note">${escapeHtml(t.cppNote)}</p>
      </div>
      <div class="detail-block">
        <h3>Example</h3>
        ${t.example}
      </div>
      <div class="detail-block">
        <h3>Output</h3>
        <div class="io-box">${escapeHtml(t.output)}</div>
      </div>
      <div class="detail-block">
        <h3>Time Complexity</h3>
        <p>${escapeHtml(t.timeComplexity)}</p>
      </div>
      <div class="detail-block">
        <h3>Space Complexity</h3>
        <p>${escapeHtml(t.spaceComplexity)}</p>
      </div>
      <div class="detail-block">
        <h3>Applications</h3>
        <ul>${t.applications.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h3>Conclusion</h3>
        <p>${escapeHtml(t.conclusion)}</p>
      </div>
      <div class="detail-block">
        <h3>Personal Learning Outcome</h3>
        <p>${escapeHtml(t.learningOutcome)}</p>
      </div>
    `;
  }

  function buildLabHtml(l) {
    const codeSection = l.cppCode
      ? `${l.compileCmd ? `<p><strong>Compile:</strong> <code>${escapeHtml(l.compileCmd)}</code></p>` : ""}${renderCodeBlock(`${l.num} · C++ Source Code`, l.cppCode, true)}`
      : `<p class="missing-note">${escapeHtml(l.cppMissingNote).replace(/\n/g, "<br>")}</p>`;

    return `
      <div class="detail-block">
        <h3>1. Experiment Number</h3>
        <p><strong>${escapeHtml(l.num)}</strong></p>
      </div>
      <div class="detail-block">
        <h3>2. Experiment Title</h3>
        <p>${escapeHtml(l.title)}</p>
      </div>
      <div class="detail-block">
        <h3>3. Problem Statement</h3>
        <p>${escapeHtml(l.problemStatement)}</p>
      </div>
      <div class="detail-block">
        <h3>4. Objective</h3>
        <p>${escapeHtml(l.objective)}</p>
      </div>
      <div class="detail-block">
        <h3>5. Concept Used</h3>
        <p>${escapeHtml(l.conceptUsed)}</p>
      </div>
      <div class="detail-block">
        <h3>6. Algorithm</h3>
        ${renderCodeBlock("Algorithm / Pseudocode", l.algorithm, false)}
      </div>
      <div class="detail-block">
        <h3>7. C++ Program</h3>
        ${codeSection}
      </div>
      <div class="detail-block">
        <h3>8. Sample Input</h3>
        <div class="io-box">${escapeHtml(l.sampleInput)}</div>
      </div>
      <div class="detail-block">
        <h3>9. Sample Output</h3>
        <div class="io-box">${escapeHtml(l.sampleOutput)}</div>
      </div>
      <div class="detail-block">
        <h3>10. Time Complexity</h3>
        <p>${escapeHtml(l.timeComplexity)}</p>
      </div>
      <div class="detail-block">
        <h3>11. Space Complexity</h3>
        <p>${escapeHtml(l.spaceComplexity)}</p>
      </div>
      <div class="detail-block">
        <h3>12. Result</h3>
        <p>${escapeHtml(l.result)}</p>
      </div>
      <div class="detail-block">
        <h3>13. Learning Outcome</h3>
        <p>${escapeHtml(l.learningOutcome)}</p>
      </div>
    `;
  }

  function openModal(type, index) {
    const list = type === "theory" ? theoryTopics : labExperiments;
    const item = list[index];
    if (!item) return;

    activeModal = { type, index };
    modalKicker.textContent = type === "theory" ? `PART A · THEORY · TOPIC ${item.num}` : `PART B · LABORATORY · ${item.num}`;
    modalTitle.textContent = item.title;
    modalMeta.innerHTML = `
      <span class="badge">${escapeHtml(item.tag)}</span>
      <span class="badge">${escapeHtml(item.complexity)}</span>
    `;
    modalBody.innerHTML = type === "theory" ? buildTheoryHtml(item) : buildLabHtml(item);
    modalBody.scrollTop = 0;

    modalPrevBtn.disabled = index === 0;
    modalNextBtn.disabled = index === list.length - 1;
    modalPrevBtn.style.opacity = index === 0 ? "0.45" : "1";
    modalNextBtn.style.opacity = index === list.length - 1 ? "0.45" : "1";

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".topic-card[data-type]");
    if (card) {
      openModal(card.dataset.type, Number(card.dataset.index));
      return;
    }

    const copyBtn = e.target.closest(".copy-btn");
    if (copyBtn) {
      const codeEl = copyBtn.closest(".code-box")?.querySelector("pre code");
      if (!codeEl) return;
      const text = codeEl.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showCopied(copyBtn)).catch(() => fallbackCopy(text, copyBtn));
      } else {
        fallbackCopy(text, copyBtn);
      }
    }
  });

  function showCopied(btn) {
    const prev = btn.textContent;
    btn.textContent = "Copied!";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = prev;
      btn.classList.remove("copied");
    }, 1600);
  }

  function fallbackCopy(text, btn) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showCopied(btn);
    } catch {
      btn.textContent = "Select & Copy";
    }
    document.body.removeChild(ta);
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  modalPrevBtn.addEventListener("click", () => {
    if (activeModal.index > 0) openModal(activeModal.type, activeModal.index - 1);
  });
  modalNextBtn.addEventListener("click", () => {
    const list = activeModal.type === "theory" ? theoryTopics : labExperiments;
    if (activeModal.index < list.length - 1) openModal(activeModal.type, activeModal.index + 1);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  /* ------------------------------------------------------------------------
     5. NAVIGATION, SCROLL REVEAL & BACK-TO-TOP
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const dropdown = document.getElementById("selfLearningDropdown");
  const dropdownToggle = document.getElementById("dropdownToggle");
  const backToTop = document.getElementById("backToTop");

  function closeMobileNav() {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  dropdownToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("open");
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
      dropdownToggle.setAttribute("aria-expanded", "false");
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMobileNav());
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 24);
    backToTop.classList.toggle("visible", y > 480);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function setupObservers() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
      reveals.forEach((el) => revealObs.observe(el));

      const sections = document.querySelectorAll("section[id]");
      const navItems = document.querySelectorAll(".nav-links .nav-link, .dropdown-item");
      const navObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navItems.forEach((item) => item.classList.remove("active"));
          if (id === "theory" || id === "lab") {
            dropdownToggle.classList.add("active");
            const sub = document.querySelector(`.dropdown-item[href="#${id}"]`);
            if (sub) sub.classList.add("active");
          } else {
            const match = document.querySelector(`.nav-link[href="#${id}"]`);
            if (match) match.classList.add("active");
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach((sec) => navObs.observe(sec));
    } else {
      reveals.forEach((el) => el.classList.add("in-view"));
    }
  }

  /* ------------------------------------------------------------------------
     6. HOSTELNEXUS — INTERACTIVE LIVE DEMONSTRATION
     ------------------------------------------------------------------------ */
  let hostelStudents = [
    { id: "101", name: "Ananya Rao", marks: 86, room: null, isDemo: true },
    { id: "102", name: "Rahul Patil", marks: 74, room: null, isDemo: true },
    { id: "103", name: "Meera Joshi", marks: 92, room: null, isDemo: true },
    { id: "104", name: "Arjun Kumar", marks: 81, room: null, isDemo: true }
  ];

  let hostelRooms = [
    { id: "A-101", capacity: 2, students: [] },
    { id: "A-102", capacity: 3, students: [] },
    { id: "B-201", capacity: 2, students: [] },
    { id: "B-202", capacity: 3, students: [] }
  ];

  const campusGraph = {
    "Main Gate": ["Admin Block", "Hostel A"],
    "Admin Block": ["Main Gate", "Library"],
    "Hostel A": ["Main Gate", "Hostel B"],
    "Hostel B": ["Hostel A", "Canteen"],
    "Library": ["Admin Block", "Canteen"],
    "Canteen": ["Library", "Hostel B"]
  };

  const nodeCoords = {
    "Main Gate": { x: 75, y: 120 },
    "Admin Block": { x: 205, y: 55 },
    "Hostel A": { x: 205, y: 185 },
    "Library": { x: 355, y: 55 },
    "Hostel B": { x: 355, y: 185 },
    "Canteen": { x: 465, y: 120 }
  };

  function setFeedback(elId, message, type = "info") {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `<div class="alert alert-${escapeHtml(type)}">${message}</div>`;
  }

  function renderHostel() {
    const totalRooms = hostelRooms.length;
    const totalBeds = hostelRooms.reduce((sum, r) => sum + r.capacity, 0);
    const occupiedBeds = hostelRooms.reduce((sum, r) => sum + r.students.length, 0);
    const availableBeds = totalBeds - occupiedBeds;

    document.getElementById("kpiStudents").textContent = String(hostelStudents.length);
    document.getElementById("kpiTotalRooms").textContent = String(totalRooms);
    document.getElementById("kpiTotalBeds").textContent = String(totalBeds);
    document.getElementById("kpiOccupiedBeds").textContent = String(occupiedBeds);
    document.getElementById("kpiAvailableBeds").textContent = String(availableBeds);
    document.getElementById("recordCountBadge").textContent = `${hostelStudents.length} ${hostelStudents.length === 1 ? "record" : "records"}`;

    // Student Records table
    document.getElementById("studentTableWrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Marks</th>
            <th>Allocated Room</th>
          </tr>
        </thead>
        <tbody>
          ${hostelStudents.map((s) => `
            <tr>
              <td><strong>${escapeHtml(s.id)}</strong></td>
              <td>${escapeHtml(s.name)} ${s.isDemo ? '<span class="badge">Sample</span>' : ""}</td>
              <td>${escapeHtml(s.marks)}</td>
              <td>${s.room
                ? `<span class="room-badge room-assigned">${escapeHtml(s.room)}</span>`
                : `<span class="room-badge room-unassigned">Not allocated</span>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;

    // Room Occupancy cards
    document.getElementById("roomDisplay").innerHTML = hostelRooms.map((r) => {
      const occ = r.students.length;
      const avail = r.capacity - occ;
      const pct = Math.round((occ / r.capacity) * 100);
      const occupantNames = r.students
        .map((sid) => hostelStudents.find((s) => s.id === sid)?.name || sid)
        .map(escapeHtml)
        .join(", ");

      return `
        <div class="room-card">
          <div class="room-card-top">
            <strong>Room ${escapeHtml(r.id)}</strong>
            <span class="badge">${occ}/${r.capacity}</span>
          </div>
          <p>Capacity: <strong>${r.capacity}</strong> · Available: <strong>${avail}</strong></p>
          <div class="capacity-bar" role="progressbar" aria-valuenow="${occ}" aria-valuemin="0" aria-valuemax="${r.capacity}">
            <div class="capacity-fill" style="width:${pct}%"></div>
          </div>
          <div class="room-occupants">${occupantNames || "<em>Empty</em>"}</div>
        </div>
      `;
    }).join("");
  }

  // Feature 1: Register Student
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idInput = document.getElementById("studentId");
    const nameInput = document.getElementById("studentName");
    const marksInput = document.getElementById("studentMarks");

    const id = idInput.value.trim();
    const name = nameInput.value.trim();
    const rawMarks = marksInput.value.trim();
    const marks = Number(rawMarks);

    if (!id || !name || rawMarks === "") {
      setFeedback("registerMsg", "Please fill in Student ID, Student Name, and Marks.", "error");
      return;
    }
    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
      setFeedback("registerMsg", "Marks must be a valid number between 0 and 100.", "error");
      return;
    }
    if (hostelStudents.some((s) => s.id.toLowerCase() === id.toLowerCase())) {
      setFeedback("registerMsg", `Student ID <strong>${escapeHtml(id)}</strong> already exists. Duplicate IDs are not allowed.`, "error");
      return;
    }

    hostelStudents.push({ id, name, marks, room: null, isDemo: false });
    idInput.value = "";
    nameInput.value = "";
    marksInput.value = "";
    setFeedback("registerMsg", `Registered <strong>${escapeHtml(name)}</strong> (ID: ${escapeHtml(id)}, Marks: ${escapeHtml(marks)}) successfully.`, "success");
    renderHostel();
  });

  // Feature 3: Search Student by ID (Linear Search)
  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document.getElementById("findId").value.trim();
    if (!query) {
      setFeedback("searchMsg", "Please enter a Student ID to search.", "error");
      return;
    }

    let found = null;
    for (let i = 0; i < hostelStudents.length; i++) {
      if (hostelStudents[i].id.toLowerCase() === query.toLowerCase()) {
        found = hostelStudents[i];
        break;
      }
    }

    if (found) {
      setFeedback(
        "searchMsg",
        `Found: <strong>${escapeHtml(found.name)}</strong> · ID: ${escapeHtml(found.id)} · Marks: ${escapeHtml(found.marks)} · Room: ${found.room ? escapeHtml(found.room) : "Not allocated"}`,
        "success"
      );
    } else {
      setFeedback("searchMsg", `No student found with ID <strong>${escapeHtml(query)}</strong>.`, "error");
    }
  });

  // Feature 4: Selection Sort (descending by marks)
  document.getElementById("sortBtn").addEventListener("click", () => {
    const arr = hostelStudents.slice();
    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < arr.length - 1; i++) {
      let maxIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        comparisons++;
        if (arr[j].marks > arr[maxIdx].marks) {
          maxIdx = j;
        }
      }
      if (maxIdx !== i) {
        const temp = arr[i];
        arr[i] = arr[maxIdx];
        arr[maxIdx] = temp;
        swaps++;
      }
    }

    document.getElementById("sortResult").innerHTML = `
      <div class="alert alert-info" style="margin-bottom:10px;">
        Sorted ${arr.length} students in descending order using <strong>Selection Sort</strong> (Θ(n²) time · ${comparisons} comparisons, ${swaps} swaps).
      </div>
      <div class="table-scroll">
        <table class="data-table compact">
          <thead>
            <tr><th>Rank</th><th>ID</th><th>Student Name</th><th>Marks</th></tr>
          </thead>
          <tbody>
            ${arr.map((s, idx) => `
              <tr>
                <td><strong>#${idx + 1}</strong></td>
                <td>${escapeHtml(s.id)}</td>
                <td>${escapeHtml(s.name)}</td>
                <td><strong>${escapeHtml(s.marks)}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  });

  // Feature 5: Greedy Room Allocation & Reset
  document.getElementById("allocateBtn").addEventListener("click", () => {
    hostelRooms.forEach((r) => { r.students = []; });
    hostelStudents.forEach((s) => { s.room = null; });

    let allocatedCount = 0;
    const unallocated = [];

    for (const student of hostelStudents) {
      const openRoom = hostelRooms.find((r) => r.students.length < r.capacity);
      if (openRoom) {
        openRoom.students.push(student.id);
        student.room = openRoom.id;
        allocatedCount++;
      } else {
        unallocated.push(student.name);
      }
    }

    if (unallocated.length === 0) {
      setFeedback("allocationMsg", `Greedy allocation complete: <strong>${allocatedCount} of ${hostelStudents.length}</strong> students allocated to available rooms.`, "success");
    } else {
      setFeedback("allocationMsg", `Allocated <strong>${allocatedCount} of ${hostelStudents.length}</strong> students. All rooms are full — unallocated: ${unallocated.map(escapeHtml).join(", ")}.`, "info");
    }
    renderHostel();
  });

  document.getElementById("resetRoomsBtn").addEventListener("click", () => {
    hostelRooms.forEach((r) => { r.students = []; });
    hostelStudents.forEach((s) => { s.room = null; });
    setFeedback("allocationMsg", "All room allocations have been reset.", "info");
    renderHostel();
  });

  // Feature 7: Campus Navigation — BFS & Interactive SVG Graph
  function setupCampusBFS() {
    const locations = Object.keys(campusGraph);
    const startSel = document.getElementById("bfsStart");
    const endSel = document.getElementById("bfsEnd");
    const options = locations.map((loc) => `<option value="${escapeHtml(loc)}">${escapeHtml(loc)}</option>`).join("");
    startSel.innerHTML = options;
    endSel.innerHTML = options;
    startSel.value = "Main Gate";
    endSel.value = "Canteen";
    drawCampusGraph([]);
  }

  function runBFS(start, end) {
    if (start === end) return [start];
    const queue = [[start]];
    const visited = new Set([start]);

    while (queue.length > 0) {
      const path = queue.shift();
      const current = path[path.length - 1];
      for (const neighbor of campusGraph[current] || []) {
        if (neighbor === end) return [...path, neighbor];
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...path, neighbor]);
        }
      }
    }
    return null;
  }

  function drawCampusGraph(activePath) {
    const edgeGroup = document.getElementById("campusEdges");
    const nodeGroup = document.getElementById("campusNodes");

    const activeEdges = new Set();
    for (let i = 0; i < activePath.length - 1; i++) {
      const a = activePath[i];
      const b = activePath[i + 1];
      activeEdges.add(`${a}|${b}`);
      activeEdges.add(`${b}|${a}`);
    }

    const drawn = new Set();
    let edgesHtml = "";
    Object.entries(campusGraph).forEach(([u, neighbors]) => {
      neighbors.forEach((v) => {
        const key = [u, v].sort().join("|");
        if (drawn.has(key)) return;
        drawn.add(key);
        const p1 = nodeCoords[u];
        const p2 = nodeCoords[v];
        const isAct = activeEdges.has(`${u}|${v}`);
        edgesHtml += `<line class="graph-edge${isAct ? " active" : ""}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}"></line>`;
      });
    });
    edgeGroup.innerHTML = edgesHtml;

    const activeSet = new Set(activePath);
    const startNode = activePath[0];
    const endNode = activePath[activePath.length - 1];

    nodeGroup.innerHTML = Object.entries(nodeCoords).map(([name, pos]) => {
      const isEndpoint = activePath.length > 0 && (name === startNode || name === endNode);
      const isAct = activeSet.has(name);
      const cls = isEndpoint ? "graph-node endpoint" : isAct ? "graph-node active" : "graph-node";
      const labelY = pos.y < 100 ? pos.y - 26 : pos.y + 34;
      return `
        <g class="${cls}">
          <circle cx="${pos.x}" cy="${pos.y}" r="18"></circle>
          <text x="${pos.x}" y="${labelY}">${escapeHtml(name)}</text>
        </g>
      `;
    }).join("");
  }

  document.getElementById("bfsBtn").addEventListener("click", () => {
    const start = document.getElementById("bfsStart").value;
    const end = document.getElementById("bfsEnd").value;
    const path = runBFS(start, end);

    if (path) {
      drawCampusGraph(path);
      const hops = path.length - 1;
      setFeedback(
        "bfsResult",
        `Shortest route found (${hops} ${hops === 1 ? "edge" : "edges"}):<br><strong>${path.map(escapeHtml).join(" → ")}</strong>`,
        "success"
      );
    } else {
      drawCampusGraph([]);
      setFeedback("bfsResult", "No route found between the selected locations.", "error");
    }
  });

  /* ------------------------------------------------------------------------
     7. INITIALIZE
     ------------------------------------------------------------------------ */
  renderCards();
  renderHostel();
  setupCampusBFS();
  setupObservers();
})();
