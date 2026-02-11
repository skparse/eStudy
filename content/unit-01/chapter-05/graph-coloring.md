---
title: Graph Coloring
lastUpdated: 2024-02-10
---

# Graph Coloring

## Introduction

**Graph coloring** is the assignment of labels (colors) to elements of a graph subject to certain constraints. It has applications in scheduling, register allocation, map coloring, and frequency assignment.

## Vertex Coloring

### Definition

A **proper vertex coloring** of a graph G is an assignment of colors to vertices such that no two adjacent vertices have the same color.

```
Valid Coloring:                 Invalid Coloring:
    R                               R
   / \                             / \
  B---G                           R---B

R, B, G are different colors    Two adjacent R vertices!
```

### Chromatic Number

The **chromatic number** chi(G) is the minimum number of colors needed for a proper vertex coloring of G.

## Bounds on Chromatic Number

### Lower Bounds

| Bound | Formula | Reason |
|-------|---------|--------|
| Clique number | chi(G) >= omega(G) | Clique needs distinct colors |
| Odd cycle | chi(G) >= 3 | If G contains odd cycle |

### Upper Bounds

| Bound | Formula | Condition |
|-------|---------|-----------|
| Greedy | chi(G) <= Delta(G) + 1 | Delta = max degree |
| Brooks | chi(G) <= Delta(G) | Unless G is complete or odd cycle |

### Brooks' Theorem

> For a connected graph G that is not a complete graph or an odd cycle:
> chi(G) <= Delta(G)
> where Delta(G) is the maximum degree.

## Chromatic Number of Special Graphs

| Graph | chi(G) | Notes |
|-------|--------|-------|
| Complete Graph K_n | n | All vertices adjacent |
| Empty Graph (no edges) | 1 | No constraints |
| Path P_n | 2 | Alternating colors |
| Cycle C_n (n even) | 2 | Bipartite |
| Cycle C_n (n odd) | 3 | Not bipartite |
| Complete Bipartite K_{m,n} | 2 | Bipartite |
| Wheel W_n | 3 or 4 | Depends on n |
| Petersen Graph | 3 | Famous example |
| Planar Graph | <= 4 | Four Color Theorem |

### Visual Examples

```
K_4 (chi = 4):          C_5 (chi = 3):          K_{3,3} (chi = 2):
    R                        R                    R---G
   /|\                      / \                   |\ /|
  B-+-G                    B   B                  | X |
   \|/                      \ /                   |/ \|
    Y                        G                    R---G

4 colors needed          3 colors needed        2 colors needed
```

## Greedy Coloring Algorithm

### Algorithm

1. Order the vertices: v_1, v_2, ..., v_n
2. For each vertex v_i in order:
   - Assign the smallest color not used by any neighbor of v_i

### Properties

- Always produces a valid coloring
- Number of colors used depends on vertex ordering
- Uses at most Delta(G) + 1 colors
- May not give optimal coloring

### Example

```
Graph:    1---2
          |\ /|
          | 3 |
          |/ \|
          4---5

Order: 1, 2, 3, 4, 5

Coloring Process:
v1: Color 1 (no neighbors colored)
v2: Color 2 (neighbor 1 has color 1)
v3: Color 3 (neighbors 1,2 have colors 1,2)
v4: Color 2 (neighbor 1 has color 1; 2 available)
v5: Color 1 (neighbors 2,3,4 have 2,3,2; 1 available)

Result: 3 colors used
```

## Bipartite Graphs and 2-Coloring

### Theorem

> A graph is **bipartite** if and only if chi(G) <= 2.

### Equivalent Statements

- G is bipartite
- G is 2-colorable
- G contains no odd cycles

### Testing for Bipartiteness

Use BFS/DFS coloring:
1. Start with any vertex, color it A
2. Color all neighbors B
3. Color all their neighbors A
4. If conflict found (neighbor has same color), NOT bipartite

## Four Color Theorem

### Statement

> Every planar graph can be colored with at most 4 colors.

### Historical Significance

- Conjectured in 1852
- Proved in 1976 (first major theorem proved by computer)
- Verified multiple times since

### Related Results

| Result | Statement |
|--------|-----------|
| Five Color Theorem | Every planar graph is 5-colorable (easier proof) |
| Six Color Theorem | Trivial from Euler's formula |
| Four Color | Tight bound, requires computer proof |

## Edge Coloring

### Definition

A **proper edge coloring** assigns colors to edges such that no two edges sharing a vertex have the same color.

### Chromatic Index

The **chromatic index** chi'(G) is the minimum colors for edge coloring.

### Vizing's Theorem

> For any simple graph G:
> Delta(G) <= chi'(G) <= Delta(G) + 1

Graphs are classified as:
- **Class 1**: chi'(G) = Delta(G)
- **Class 2**: chi'(G) = Delta(G) + 1

### Edge Coloring Examples

| Graph | chi'(G) | Class |
|-------|---------|-------|
| K_n (n even) | n - 1 | Class 1 |
| K_n (n odd) | n | Class 2 |
| Bipartite | Delta(G) | Class 1 |
| Petersen | 4 | Class 2 |

## Applications

### Map Coloring

Regions of a map can be represented as vertices, adjacency as edges.
- Four colors suffice for any map (Four Color Theorem)

### Scheduling

- Vertices = tasks
- Edges = conflicts (cannot be scheduled together)
- Colors = time slots
- chi(G) = minimum time slots needed

### Register Allocation

- Vertices = program variables
- Edges = variables needed simultaneously
- Colors = registers
- chi(G) = minimum registers needed

### Frequency Assignment

- Vertices = transmitters
- Edges = interference constraints
- Colors = frequencies
- chi(G) = minimum frequencies needed

## Chromatic Polynomial

### Definition

P(G, k) = number of proper colorings of G using at most k colors

### Properties

- P(G, k) is a polynomial in k
- P(G, chi(G) - 1) = 0
- P(G, chi(G)) > 0

### Examples

| Graph | Chromatic Polynomial |
|-------|---------------------|
| K_n | k(k-1)(k-2)...(k-n+1) |
| Empty graph E_n | k^n |
| Path P_n | k(k-1)^(n-1) |
| Cycle C_n | (k-1)^n + (-1)^n(k-1) |

## Exam Tips

1. **Chromatic number bounds:**
   - Lower: clique number, presence of odd cycles
   - Upper: Delta + 1 (greedy), Delta (Brooks')

2. **Quick calculations:**
   - K_n: chi = n
   - Cycle: chi = 2 (even), 3 (odd)
   - Bipartite: chi = 2
   - Planar: chi <= 4

3. **Bipartite recognition:**
   - No odd cycles = bipartite = 2-colorable
   - Use BFS to test and color

4. **Four Color Theorem:**
   - Only applies to PLANAR graphs
   - Does not give algorithm, just existence

5. **Edge vs Vertex coloring:**
   - Vertex: adjacent vertices different colors
   - Edge: edges sharing vertex different colors
   - chi'(G) is between Delta and Delta + 1

6. **Common mistakes:**
   - Applying Four Color Theorem to non-planar graphs
   - Confusing chromatic number with chromatic index
   - Forgetting Brooks' theorem exceptions (K_n and odd cycles)

## Common Exam Question Types

**Type 1:** Find chromatic number
"What is chi(G) for the given graph?"
- Find clique for lower bound, try coloring for upper bound

**Type 2:** Verify k-colorability
"Is the graph 3-colorable?"
- Try to construct coloring or show why not possible

**Type 3:** Apply theorems
"Use Brooks' theorem to bound chi(G)"
- Identify maximum degree, check exceptions

**Type 4:** Bipartiteness
"Is the graph bipartite? If yes, give 2-coloring"
- Check for odd cycles, use BFS coloring

**Type 5:** Applications
"How many time slots needed to schedule exams with given conflicts?"
- Model as graph, find chromatic number
