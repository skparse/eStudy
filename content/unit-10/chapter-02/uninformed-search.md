---
title: "Uninformed Search Strategies"
lastUpdated: "2026-02-10"
---

# Uninformed Search Strategies

## Introduction

**Uninformed search** (also called **blind search**) strategies have no additional information about states beyond what is provided in the problem definition. They can only generate successors and distinguish goal states from non-goal states.

## Search Tree Concepts

### Search Tree Structure

```
                    Initial State (Root)
                           A
                         / | \
                        /  |  \
                       B   C   D        ← Level 1 (depth 1)
                      /|   |   |\
                     E F   G   H I      ← Level 2 (depth 2)
                    /|     |     |\
                   J K     L     M N    ← Level 3 (depth 3)

b = branching factor (max children per node)
d = depth of shallowest goal
m = maximum depth of tree
```

### Frontier (Open List)

The **frontier** is the set of all leaf nodes available for expansion.

```
+-------------------------------------------------------+
|                     FRONTIER                          |
+-------------------------------------------------------+
| Contains: Nodes that have been generated but not yet  |
|           expanded (leaf nodes of search tree)        |
|                                                       |
| Implementation: Queue (FIFO, LIFO, or Priority)       |
+-------------------------------------------------------+
```

## Breadth-First Search (BFS)

### Concept

BFS expands the shallowest unexpanded node first. Uses a **FIFO queue** for the frontier.

### Algorithm

```
function BREADTH-FIRST-SEARCH(problem) returns solution or failure
    node ← NODE(problem.INITIAL-STATE)

    if problem.GOAL-TEST(node.STATE) then return SOLUTION(node)

    frontier ← FIFO queue with node as only element
    explored ← empty set

    loop do
        if EMPTY(frontier) then return failure

        node ← POP(frontier)          // removes first element
        add node.STATE to explored

        for each action in problem.ACTIONS(node.STATE) do
            child ← CHILD-NODE(problem, node, action)

            if child.STATE not in explored or frontier then
                if problem.GOAL-TEST(child.STATE) then
                    return SOLUTION(child)
                frontier ← INSERT(frontier, child)
```

### Example: BFS on Romania Map

**Goal:** Find path from Arad to Bucharest

```
Step 1: Start at Arad
         Frontier: [Arad]
         Explored: {}

                    [Arad]        ← Expand
                    /  |  \
                   /   |   \
              Zerind Sibiu Timisoara

Step 2: Expand Arad
         Frontier: [Zerind, Sibiu, Timisoara]
         Explored: {Arad}

                    Arad
                   / | \
         [Zerind][Sibiu][Timisoara] ← Expand all

Step 3: Expand Zerind
         Frontier: [Sibiu, Timisoara, Oradea]
         Explored: {Arad, Zerind}

Step 4: Expand Sibiu
         Frontier: [Timisoara, Oradea, Fagaras, RimnicuVilcea]
         Explored: {Arad, Zerind, Sibiu}

         ...continue until Bucharest found...

Final Tree:
                         Arad
                       /  |  \
                 Zerind Sibiu Timisoara
                   |    / \      |
               Oradea Fag. RV   Lugoj
                      |         |
                  Bucharest ← GOAL FOUND!
```

### BFS Properties

| Property | Value | Explanation |
|----------|-------|-------------|
| **Complete?** | Yes* | *If b is finite |
| **Optimal?** | Yes** | **If step costs are equal |
| **Time** | O(b^d) | Nodes generated: 1 + b + b² + ... + b^d |
| **Space** | O(b^d) | All nodes at depth d in frontier |

### BFS Complexity Analysis

```
Nodes generated at each level:
Level 0:    1        = b^0
Level 1:    b        = b^1
Level 2:    b²       = b^2
...
Level d:    b^d      = b^d

Total: 1 + b + b² + ... + b^d = O(b^d)

Example: b = 10, d = 6
Total nodes ≈ 1,111,111 nodes
```

**Memory Requirements:**

| Depth | Nodes | Time (1M nodes/sec) | Memory (1KB/node) |
|-------|-------|---------------------|-------------------|
| 2 | 111 | 0.1 ms | 111 KB |
| 4 | 11,111 | 11 ms | 11 MB |
| 6 | 10^6 | 1 sec | 1 GB |
| 8 | 10^8 | 100 sec | 100 GB |
| 10 | 10^10 | 3 hours | 10 TB |

## Depth-First Search (DFS)

### Concept

DFS expands the deepest unexpanded node first. Uses a **LIFO stack** (or recursion) for the frontier.

### Algorithm

```
function DEPTH-FIRST-SEARCH(problem) returns solution or failure
    return RECURSIVE-DFS(NODE(problem.INITIAL-STATE), problem)

function RECURSIVE-DFS(node, problem) returns solution or failure
    if problem.GOAL-TEST(node.STATE) then
        return SOLUTION(node)

    for each action in problem.ACTIONS(node.STATE) do
        child ← CHILD-NODE(problem, node, action)
        result ← RECURSIVE-DFS(child, problem)
        if result ≠ failure then return result

    return failure
```

**Iterative Version:**

```
function DEPTH-FIRST-SEARCH(problem) returns solution or failure
    frontier ← LIFO stack with NODE(problem.INITIAL-STATE)
    explored ← empty set

    loop do
        if EMPTY(frontier) then return failure

        node ← POP(frontier)          // removes last element

        if problem.GOAL-TEST(node.STATE) then
            return SOLUTION(node)

        add node.STATE to explored

        for each action in problem.ACTIONS(node.STATE) do
            child ← CHILD-NODE(problem, node, action)
            if child.STATE not in explored or frontier then
                frontier ← PUSH(frontier, child)
```

### Example: DFS Traversal

```
         A          Order of expansion: A, B, E, F, C, G, D, H
        /|\
       / | \
      B  C  D
     /|  |  |
    E F  G  H

Step-by-step:
Stack: [A]           → Pop A, Push D,C,B
Stack: [D,C,B]       → Pop B, Push F,E
Stack: [D,C,F,E]     → Pop E (leaf)
Stack: [D,C,F]       → Pop F (leaf)
Stack: [D,C]         → Pop C, Push G
Stack: [D,G]         → Pop G (leaf)
Stack: [D]           → Pop D, Push H
Stack: [H]           → Pop H (Goal!)
```

### DFS Properties

| Property | Value | Explanation |
|----------|-------|-------------|
| **Complete?** | No* | *Can get stuck in infinite branches |
| **Optimal?** | No | May find suboptimal solution first |
| **Time** | O(b^m) | m = maximum depth |
| **Space** | O(bm) | Only path from root to current node |

### DFS vs BFS Memory Comparison

```
Tree with b=10, m=12:

BFS Space: O(b^d) = O(10^12) nodes
           ≈ 10 Terabytes!

DFS Space: O(bm) = O(10 × 12) = 120 nodes
           ≈ 120 Kilobytes

DFS uses MUCH less memory!
```

## Uniform-Cost Search (UCS)

### Concept

UCS expands the node with the **lowest path cost** g(n). Uses a **priority queue** ordered by path cost.

### Algorithm

```
function UNIFORM-COST-SEARCH(problem) returns solution or failure
    node ← NODE(problem.INITIAL-STATE)
    frontier ← priority queue ordered by PATH-COST, with node
    explored ← empty set

    loop do
        if EMPTY(frontier) then return failure

        node ← POP(frontier)          // lowest cost node

        if problem.GOAL-TEST(node.STATE) then
            return SOLUTION(node)

        add node.STATE to explored

        for each action in problem.ACTIONS(node.STATE) do
            child ← CHILD-NODE(problem, node, action)

            if child.STATE not in explored or frontier then
                frontier ← INSERT(frontier, child)
            else if child.STATE in frontier with higher PATH-COST then
                replace that frontier node with child
```

### Example: UCS on Weighted Graph

**Find shortest path from S to G:**

```
        2       3
    A-------B-------G
   /|       |      /
  1 |       1     /
 /  |       |    /4
S   3       C---+
 \  |       |
  2 |       2
   \|       |
    D-------E
        1

Step-by-step UCS:

Step 1: frontier = [(S, 0)]
        Expand S
        frontier = [(A,1), (D,2)]
        explored = {S}

Step 2: Pop (A,1) - lowest cost
        Expand A
        frontier = [(D,2), (B,3), (D,4)]
        explored = {S, A}
        Note: D already in frontier with cost 2 < 4, keep original

Step 3: Pop (D,2)
        Expand D
        frontier = [(B,3), (E,3)]
        explored = {S, A, D}

Step 4: Pop (B,3) [or E,3 - tie]
        Expand B
        frontier = [(E,3), (C,4), (G,6)]
        explored = {S, A, D, B}

Step 5: Pop (E,3)
        Expand E
        frontier = [(C,4), (G,6), (C,5)]
        Note: C with cost 4 < 5, keep original
        explored = {S, A, D, B, E}

Step 6: Pop (C,4)
        Expand C
        frontier = [(G,6), (G,8)]
        Note: G with cost 6 < 8, keep original
        explored = {S, A, D, B, E, C}

Step 7: Pop (G,6)
        G is goal! Return path S→A→B→G with cost 6
```

### UCS Properties

| Property | Value | Explanation |
|----------|-------|-------------|
| **Complete?** | Yes* | *If step costs ≥ ε > 0 |
| **Optimal?** | Yes | Expands in order of increasing path cost |
| **Time** | O(b^(1+⌊C*/ε⌋)) | C* = optimal cost, ε = min step cost |
| **Space** | O(b^(1+⌊C*/ε⌋)) | Same as time complexity |

### UCS vs BFS

```
When all step costs are equal (c = 1):
  UCS behaves exactly like BFS
  Both find optimal solution

When step costs vary:
  BFS finds shallowest goal (may not be optimal)
  UCS finds least-cost goal (always optimal)
```

## Depth-Limited Search (DLS)

### Concept

DLS is DFS with a predetermined **depth limit** l. Nodes at depth l are treated as having no successors.

### Algorithm

```
function DEPTH-LIMITED-SEARCH(problem, limit) returns solution/failure/cutoff
    return RECURSIVE-DLS(NODE(problem.INITIAL-STATE), problem, limit)

function RECURSIVE-DLS(node, problem, limit) returns solution/failure/cutoff
    if problem.GOAL-TEST(node.STATE) then return SOLUTION(node)
    else if limit = 0 then return cutoff
    else
        cutoff_occurred? ← false
        for each action in problem.ACTIONS(node.STATE) do
            child ← CHILD-NODE(problem, node, action)
            result ← RECURSIVE-DLS(child, problem, limit - 1)
            if result = cutoff then cutoff_occurred? ← true
            else if result ≠ failure then return result

        if cutoff_occurred? then return cutoff
        else return failure
```

### Example: DLS with limit = 2

```
         A           Depth 0
        /|\
       / | \
      B  C  D        Depth 1
     /|  |  |
    E F  G  H        Depth 2 (limit reached - no expansion)
   /|
  I J                Depth 3 (unreachable with limit=2)

If goal is at depth 3 (e.g., I or J):
  DLS returns CUTOFF (not failure)

If goal is at depth 2 (e.g., G):
  DLS finds and returns solution
```

### DLS Properties

| Property | Value | Explanation |
|----------|-------|-------------|
| **Complete?** | No | Goal may be beyond depth limit |
| **Optimal?** | No | May find deeper solution first |
| **Time** | O(b^l) | l = depth limit |
| **Space** | O(bl) | Linear in depth limit |

### Choosing the Depth Limit

| Problem | Good Depth Limit |
|---------|------------------|
| Romania map (20 cities) | 19 (diameter of state space) |
| 8-puzzle | 31 (maximum solution length) |
| 8-queens | 8 (one queen per row) |

## Iterative Deepening Search (IDS)

### Concept

IDS repeatedly applies DLS with increasing depth limits (0, 1, 2, ...) until a solution is found.

### Algorithm

```
function ITERATIVE-DEEPENING-SEARCH(problem) returns solution or failure
    for depth = 0 to ∞ do
        result ← DEPTH-LIMITED-SEARCH(problem, depth)
        if result ≠ cutoff then return result
```

### Example: IDS Execution

```
         A                    Goal: G
        /|\
       / | \
      B  C  D
     /|  |  |\
    E F  G  H I

Iteration 1 (limit=0):
    Expand: A
    Nodes: 1
    Result: cutoff

Iteration 2 (limit=1):
    Expand: A, B, C, D
    Nodes: 4
    Result: cutoff

Iteration 3 (limit=2):
    Expand: A, B, E, F, C, G ← GOAL!
    Nodes: 6
    Result: Solution [A→C→G]

Total nodes expanded: 1 + 4 + 6 = 11
```

### IDS Properties

| Property | Value | Explanation |
|----------|-------|-------------|
| **Complete?** | Yes | Like BFS |
| **Optimal?** | Yes* | *If step costs are equal |
| **Time** | O(b^d) | Same as BFS |
| **Space** | O(bd) | Same as DFS |

### IDS Node Generation Analysis

```
Number of times each level is generated:

                     IDS          BFS
Level 0 (root):      d+1 times    1 time
Level 1:             d times      1 time
Level 2:             d-1 times    1 time
...
Level d:             1 time       1 time

IDS Total: (d+1) + d·b + (d-1)·b² + ... + b^d
BFS Total: 1 + b + b² + ... + b^d

For b = 10, d = 5:
  IDS: 6 + 50 + 400 + 3000 + 20000 + 100000 = 123,456
  BFS: 1 + 10 + 100 + 1000 + 10000 + 100000 = 111,111

Overhead ratio: 123,456 / 111,111 ≈ 1.11 (only 11% more!)
```

### Why IDS Overhead is Small

```
Formula for IDS overhead:

N(IDS) = (d+1)b^0 + d·b^1 + (d-1)b^2 + ... + 1·b^d
       = Σ(i=0 to d) (d+1-i)·b^i

N(BFS) = Σ(i=0 to d) b^i = (b^(d+1) - 1)/(b-1)

Ratio = N(IDS)/N(BFS) = b/(b-1)

For b = 10: Ratio = 10/9 ≈ 1.11
For b = 2:  Ratio = 2/1 = 2.0

Most nodes are at the deepest level, which is
generated only once by IDS anyway!
```

## Bidirectional Search

### Concept

Search simultaneously from initial state (forward) and goal state (backward) until they meet.

### Visualization

```
Forward Search:              Backward Search:
     S ─────>                     <───── G
    / \                             / \
   /   \                           /   \
  O     O          MEET!          O     O
 / \   / \        <──────>       / \   / \
O   O O   O                     O   O O   O

Instead of O(b^d), we get O(2·b^(d/2)) = O(b^(d/2))
```

### Algorithm Sketch

```
function BIDIRECTIONAL-SEARCH(problem) returns solution or failure
    frontier_f ← queue with NODE(problem.INITIAL-STATE)
    frontier_b ← queue with NODE(problem.GOAL)
    explored_f ← empty set
    explored_b ← empty set

    loop do
        if EMPTY(frontier_f) or EMPTY(frontier_b) then
            return failure

        // Expand forward frontier
        node ← POP(frontier_f)
        if node.STATE in frontier_b or explored_b then
            return JOIN-SOLUTIONS(node)
        add node.STATE to explored_f
        expand node, add children to frontier_f

        // Expand backward frontier
        node ← POP(frontier_b)
        if node.STATE in frontier_f or explored_f then
            return JOIN-SOLUTIONS(node)
        add node.STATE to explored_b
        expand node, add children to frontier_b
```

### Bidirectional Search Properties

| Property | Value | Explanation |
|----------|-------|-------------|
| **Complete?** | Yes* | *If b is finite and BFS used both directions |
| **Optimal?** | Yes* | *If step costs equal and BFS used |
| **Time** | O(b^(d/2)) | Two frontiers meet in middle |
| **Space** | O(b^(d/2)) | Must store both frontiers |

### Bidirectional Search Requirements

```
Requirements:
1. Goal state must be explicitly known
2. Predecessors must be efficiently computable
3. Meeting point detection must be efficient

Not suitable for:
- Multiple goal states
- Abstract goal descriptions (e.g., "checkmate")
- Irreversible actions
```

## Search Strategy Comparison

### Complete Summary Table

| Strategy | Complete? | Optimal? | Time | Space |
|----------|-----------|----------|------|-------|
| **BFS** | Yes* | Yes** | O(b^d) | O(b^d) |
| **UCS** | Yes† | Yes | O(b^(1+⌊C*/ε⌋)) | O(b^(1+⌊C*/ε⌋)) |
| **DFS** | No | No | O(b^m) | O(bm) |
| **DLS** | No | No | O(b^l) | O(bl) |
| **IDS** | Yes* | Yes** | O(b^d) | O(bd) |
| **Bidirectional** | Yes* | Yes** | O(b^(d/2)) | O(b^(d/2)) |

```
* = if b is finite
** = if step costs are equal
† = if step costs ≥ ε > 0

b = branching factor
d = depth of shallowest goal
m = maximum depth of search tree
l = depth limit
C* = cost of optimal solution
ε = minimum step cost
```

### When to Use Each Strategy

| Scenario | Best Strategy | Reason |
|----------|---------------|--------|
| Solution at shallow depth | BFS | Finds shallowest solution |
| Memory is limited | IDS | O(bd) space |
| All step costs equal | IDS | Optimal + memory efficient |
| Variable step costs | UCS | Guaranteed optimal |
| Goal state known | Bidirectional | O(b^(d/2)) time |
| Very deep solutions | DFS | Memory efficient |
| Known solution depth | DLS | Focused search |

## Comparison with Example

### 8-Puzzle Comparison

```
8-Puzzle: b ≈ 3, d ≈ 20 (average solution length)

Strategy        Time (nodes)      Space (nodes)
--------        ------------      -------------
BFS             3^20 ≈ 3.5×10^9   3^20 ≈ 3.5×10^9
DFS             3^m (m very large) 3m ≈ 60
IDS             3^20 ≈ 3.5×10^9   3×20 = 60
```

## Summary

| Concept | Key Points |
|---------|------------|
| **Uninformed Search** | No heuristic, only problem definition |
| **BFS** | FIFO queue, complete, optimal (equal costs), O(b^d) space |
| **DFS** | LIFO stack, incomplete, not optimal, O(bm) space |
| **UCS** | Priority queue by g(n), optimal for all costs |
| **DLS** | DFS with depth limit, may miss solutions |
| **IDS** | Repeated DLS, combines BFS optimality + DFS space |
| **Bidirectional** | Search from both ends, O(b^(d/2)) complexity |

## Key Formulas

```
BFS/IDS Time Complexity:
T(n) = O(b^d) where d = depth of shallowest goal

DFS Time Complexity:
T(n) = O(b^m) where m = maximum depth

UCS Time/Space Complexity:
T(n) = S(n) = O(b^(1+⌊C*/ε⌋))

IDS Total Nodes:
N = (d+1) + d·b + (d-1)·b² + ... + b^d

Bidirectional Improvement:
2·b^(d/2) << b^d (exponentially better)
```

## Practice Questions

1. **Trace BFS and DFS** on the following tree to find goal G:
   ```
        A
       /|\
      B C D
     /|   |\
    E F   G H
   ```

2. **Apply UCS** to find the shortest path from S to G:
   ```
   S --3-- A --2-- G
   |       |
   2       4
   |       |
   B --1-- C
   ```

3. **Calculate the number of nodes** expanded by IDS for b=2, d=4.

4. **Explain why** IDS is preferred over BFS despite generating some nodes multiple times.

5. **Under what conditions** would you prefer DFS over BFS?

6. **Design a bidirectional search** for the 8-puzzle problem. What challenges might you face?
