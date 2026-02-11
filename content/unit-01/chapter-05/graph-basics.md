---
title: Graph Basics
lastUpdated: 2024-01-15
---

# Graph Basics

## Definition

A **graph** G = (V, E) consists of:
- **V:** A finite non-empty set of vertices (nodes)
- **E:** A set of edges connecting pairs of vertices

```
Simple Graph Example:
    (A)-----(B)
     |       |
     |       |
    (C)-----(D)

V = {A, B, C, D}
E = {(A,B), (A,C), (B,D), (C,D)}
```

## Types of Graphs

| Type | Description | Edges |
|------|-------------|-------|
| Undirected | Edges have no direction | {u, v} |
| Directed (Digraph) | Edges have direction | (u, v) means u -> v |
| Simple | No loops, no multiple edges | At most one edge per pair |
| Multigraph | Multiple edges allowed | Can have parallel edges |
| Pseudograph | Loops and multiple edges | Self-loops allowed |
| Weighted | Edges have weights | Each edge has a value |
| Bipartite | Vertices in two disjoint sets | Edges only between sets |
| Complete | All vertices connected | Edge between every pair |

## Graph Terminology

### Vertex Degree
- **Degree (deg(v)):** Number of edges incident to v
- **In-degree (in digraph):** Edges coming into v
- **Out-degree (in digraph):** Edges going out of v

```
    (A)-----(B)
     |\     /|
     | \   / |
     |  (E)  |
     | /   \ |
     |/     \|
    (C)-----(D)

deg(A) = 3, deg(B) = 3, deg(E) = 4
```

### Handshaking Lemma
Sum of all degrees = 2 * |E|
```
Sum deg(v) = 2|E|
```

**Corollary:** Number of vertices with odd degree is always even.

### Path and Cycle
- **Path:** Sequence of vertices connected by edges (no repeated vertex)
- **Walk:** Sequence that may repeat vertices
- **Trail:** Walk with no repeated edges
- **Cycle:** Path that starts and ends at same vertex (length >= 3)

### Connectivity
- **Connected:** Path exists between every pair of vertices
- **Connected Component:** Maximal connected subgraph
- **Strongly Connected (digraph):** Directed path both ways between every pair
- **Weakly Connected (digraph):** Connected if edges are undirected

## Special Graphs

### Complete Graph (K_n)
Every vertex connected to every other.
```
K_4:        K_5:
  A---B       A---B
  |\ /|      /|\ /|\
  | X |     / | X | \
  |/ \|    C--D---E--
  C---D

|E| = C(n,2) = n(n-1)/2
```

### Complete Bipartite Graph (K_{m,n})
Two sets of m and n vertices; every vertex in one set connected to all in other.
```
K_{2,3}:
  A   B
  |\X/|
  | X |
  |/X\|
  C D E

|E| = m * n
```

### Cycle Graph (C_n)
n vertices forming a single cycle.
```
C_4:         C_5:
 A---B         A
 |   |        / \
 D---C       E   B
             |   |
             D---C
```

### Path Graph (P_n)
n vertices forming a single path.
```
P_4: A---B---C---D
|E| = n - 1
```

### Regular Graph
All vertices have same degree.
```
3-regular (cubic):
    A---B
   /|   |\
  / |   | \
 C--D---E--F
```

## Graph Representations

### 1. Adjacency Matrix
n x n matrix where A[i][j] = 1 if edge exists.

```
Graph:          Matrix:
  1---2           1 2 3 4
  |   |         1[0 1 1 0]
  3---4         2[1 0 0 1]
                3[1 0 0 1]
                4[0 1 1 0]
```

**Properties:**
- Symmetric for undirected graphs
- Space: O(V^2)
- Edge check: O(1)
- Finding neighbors: O(V)

### 2. Adjacency List
Array of lists; each vertex has list of neighbors.

```
Graph:          List:
  1---2         1: [2, 3]
  |   |         2: [1, 4]
  3---4         3: [1, 4]
                4: [2, 3]
```

**Properties:**
- Space: O(V + E)
- Edge check: O(degree)
- Finding neighbors: O(1) to start iterating

### 3. Incidence Matrix
V x E matrix where M[v][e] = 1 if vertex v is endpoint of edge e.

```
Graph:          Matrix (edges: e1=12, e2=13, e3=24, e4=34):
  1---2           e1 e2 e3 e4
  |   |         1[ 1  1  0  0]
  3---4         2[ 1  0  1  0]
                3[ 0  1  0  1]
                4[ 0  0  1  1]
```

### Comparison

| Representation | Space | Edge Check | Add Edge | Iterate Neighbors |
|----------------|-------|------------|----------|-------------------|
| Adjacency Matrix | O(V^2) | O(1) | O(1) | O(V) |
| Adjacency List | O(V+E) | O(degree) | O(1) | O(degree) |
| Incidence Matrix | O(V*E) | O(E) | O(V*E) | O(E) |

## Important Graph Properties

### Subgraph
H is subgraph of G if V(H) is subset of V(G) and E(H) is subset of E(G).

### Induced Subgraph
Subgraph with all edges from G between included vertices.

### Isomorphism
Graphs G and H are **isomorphic** if there exists bijection f: V(G) -> V(H) preserving adjacency.

**Necessary conditions for isomorphism:**
- Same number of vertices
- Same number of edges
- Same degree sequence

## Graph Metrics

| Metric | Definition |
|--------|------------|
| Distance d(u,v) | Length of shortest path |
| Eccentricity e(v) | max d(v, u) for all u |
| Diameter | max eccentricity |
| Radius | min eccentricity |
| Center | Vertices with eccentricity = radius |

## Important Formulas

| Formula | Description |
|---------|-------------|
| Sum deg(v) = 2|E| | Handshaking lemma |
| |E| <= C(n,2) = n(n-1)/2 | Max edges in simple graph |
| |E| in tree = n - 1 | Tree has n-1 edges |
| K_n has n(n-1)/2 edges | Complete graph |
| K_{m,n} has m*n edges | Complete bipartite |

## Eulerian and Hamiltonian Graphs

### Eulerian
- **Eulerian Path:** Uses every edge exactly once
- **Eulerian Circuit:** Eulerian path that starts and ends at same vertex

**Conditions:**
- Eulerian circuit exists iff all vertices have even degree
- Eulerian path exists iff exactly 0 or 2 vertices have odd degree

### Hamiltonian
- **Hamiltonian Path:** Visits every vertex exactly once
- **Hamiltonian Cycle:** Hamiltonian path forming a cycle

**Note:** No simple necessary and sufficient condition exists (NP-complete problem).

**Sufficient conditions:**
- Ore's Theorem: deg(u) + deg(v) >= n for non-adjacent u, v implies Hamiltonian
- Dirac's Theorem: deg(v) >= n/2 for all v implies Hamiltonian

## Exam Tips

1. **Count degrees:** Use handshaking lemma for verification
2. **Isomorphism:** Check vertices, edges, degree sequence first
3. **Eulerian:** Count odd-degree vertices
4. **Matrix representation:** Remember which is more space-efficient
5. **Bipartite test:** Graph is bipartite iff no odd-length cycle

## Practice Problems

> **Problem 1:** A graph has 10 vertices. What's the maximum number of edges?
>
> **Solution:** C(10, 2) = 10*9/2 = **45 edges**

> **Problem 2:** Does K_4 have an Eulerian circuit?
>
> **Solution:** In K_4, every vertex has degree 3 (odd).
> For Eulerian circuit, all degrees must be even.
> **No, K_4 has no Eulerian circuit.**

> **Problem 3:** Is K_{3,3} bipartite?
>
> **Solution:** By definition, K_{m,n} is bipartite (vertices divided into two sets).
> **Yes, K_{3,3} is bipartite.**

---

*Add your own notes below:*
