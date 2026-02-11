---
title: Planar Graphs
lastUpdated: 2024-02-10
---

# Planar Graphs

## Introduction

A graph is **planar** if it can be drawn in the plane without any edges crossing. Planar graphs have important applications in circuit design, geography, and network layouts.

## Definitions

| Term | Definition |
|------|------------|
| **Planar Graph** | A graph that can be embedded in the plane without edge crossings |
| **Plane Graph** | A planar graph with a specific embedding (drawing) |
| **Face/Region** | A connected region bounded by edges |
| **Outer Face** | The unbounded infinite region |
| **Crossing Number** | Minimum number of crossings in any drawing |

## Faces and Regions

```
Example plane graph:

         v1
        /| \
       / |  \
      /  |   \
    v4---+---v2
      \  |  /
       \ | /
        \|/
         v3

Faces:
- f1: Triangle v1-v2-v3 (interior)
- f2: Triangle v1-v3-v4 (interior)
- f3: Triangle v1-v2-v4 (interior)
- f4: Outer infinite face

Total: 4 faces
```

## Euler's Formula

### Statement

For a **connected** plane graph with V vertices, E edges, and F faces:

> **V - E + F = 2**

### Examples

| Graph | V | E | F | V - E + F |
|-------|---|---|---|-----------|
| Triangle | 3 | 3 | 2 | 3 - 3 + 2 = 2 |
| K_4 | 4 | 6 | 4 | 4 - 6 + 4 = 2 |
| Cube | 8 | 12 | 6 | 8 - 12 + 6 = 2 |
| Tree (n vertices) | n | n-1 | 1 | n - (n-1) + 1 = 2 |

### Generalization for Multiple Components

For a plane graph with C connected components:
> V - E + F = C + 1

## Consequences of Euler's Formula

### For Simple Planar Graphs (V >= 3)

**Edge Bound:**
> E <= 3V - 6

**Face Bound:**
> F <= 2V - 4

### For Triangle-Free Planar Graphs (no K_3)

> E <= 2V - 4

### Derivation of Edge Bound

Each face is bounded by at least 3 edges, and each edge borders at most 2 faces:
- 3F <= 2E (handshaking for faces)
- From V - E + F = 2: F = 2 - V + E
- 3(2 - V + E) <= 2E
- 6 - 3V + 3E <= 2E
- **E <= 3V - 6**

## Non-Planar Graphs

### K_5 (Complete Graph on 5 Vertices)

```
K_5:
      1
     /|\\\
    / | \ \
   2--+--3 |
    \ | /  |
     \|/  /
      4--5

V = 5, E = 10
Check: E <= 3V - 6
       10 <= 3(5) - 6 = 9
       10 <= 9 is FALSE

Therefore K_5 is NOT planar!
```

### K_{3,3} (Complete Bipartite Graph)

```
K_{3,3}:
    1   2   3
    |\ /|\ /|
    | X | X |
    |/ \|/ \|
    4   5   6

V = 6, E = 9
Check: E <= 3V - 6
       9 <= 3(6) - 6 = 12 (satisfied, but...)

Since K_{3,3} has no triangles, use:
E <= 2V - 4
9 <= 2(6) - 4 = 8
9 <= 8 is FALSE

Therefore K_{3,3} is NOT planar!
```

## Kuratowski's Theorem

### Statement

> A graph is planar if and only if it contains no subgraph homeomorphic to K_5 or K_{3,3}.

### Subdivision/Homeomorphism

Two graphs are **homeomorphic** if one can be obtained from the other by:
- Subdividing edges (inserting vertices of degree 2)
- Smoothing degree-2 vertices

```
Subdivision example:

Original:     Subdivision:
  A-----B     A---x---B

Edge AB subdivided by vertex x
```

### Using Kuratowski's Theorem

To prove a graph is NOT planar:
1. Find a subgraph
2. Show it can be reduced to K_5 or K_{3,3} by smoothing degree-2 vertices

## Wagner's Theorem

### Statement

> A graph is planar if and only if it has no K_5 minor and no K_{3,3} minor.

### Minor vs Homeomorphism

A **minor** is obtained by:
- Deleting vertices
- Deleting edges
- Contracting edges

Wagner's theorem is equivalent to Kuratowski's but sometimes easier to apply.

## Platonic Solids as Planar Graphs

| Solid | V | E | F | Degree |
|-------|---|---|---|--------|
| Tetrahedron | 4 | 6 | 4 | 3 |
| Cube | 8 | 12 | 6 | 3 |
| Octahedron | 6 | 12 | 8 | 4 |
| Dodecahedron | 20 | 30 | 12 | 3 |
| Icosahedron | 12 | 30 | 20 | 5 |

All satisfy V - E + F = 2.

## Dual Graphs

### Definition

The **dual graph** G* of a plane graph G:
- Each face of G becomes a vertex in G*
- Each edge of G becomes an edge in G* connecting the faces it separates

### Properties

| Property | Relation |
|----------|----------|
| V(G*) | = F(G) |
| E(G*) | = E(G) |
| F(G*) | = V(G) |
| (G*)* | = G |

### Example

```
Graph G:           Dual G*:
    A---B             1
    |   |            /|\
    D---C           2-+-3
                     \|/
                      4

G has 4 faces -> G* has 4 vertices
G has 4 edges -> G* has 4 edges
G has 4 vertices -> G* has 4 faces
```

## Planarity Testing Algorithms

| Algorithm | Complexity | Notes |
|-----------|------------|-------|
| Kuratowski-based | Exponential | Theoretical |
| Hopcroft-Tarjan | O(V) | Linear time |
| Left-Right Planarity | O(V) | Linear time |

## Quick Tests for Planarity

### Necessary Conditions (If violated, NOT planar)

1. E <= 3V - 6 (for V >= 3)
2. E <= 2V - 4 (for triangle-free graphs)
3. No K_5 or K_{3,3} subgraph

### Sufficient Conditions (If satisfied, planar)

1. V <= 4 (any simple graph with 4 or fewer vertices)
2. E <= 3V - 6 AND no K_5 or K_{3,3}
3. Graph is outerplanar (all vertices on outer face)
4. Graph is a tree

## Special Classes of Planar Graphs

### Outerplanar Graphs

- All vertices lie on the outer face
- chi(G) <= 3
- No K_4 or K_{2,3} minor

### Maximal Planar Graphs

- Cannot add any edge without losing planarity
- E = 3V - 6 (exactly)
- Every face is a triangle (triangulation)

### Series-Parallel Graphs

- Built from single edges by series and parallel composition
- Always planar
- Efficient algorithms for many NP-hard problems

## Applications

| Application | Graph | Planar Condition |
|-------------|-------|------------------|
| PCB Design | Components, connections | Avoid crossings |
| Road Networks | Intersections, roads | Natural planarity |
| Floor Plans | Rooms, walls | Inherently planar |
| VLSI Design | Gates, wires | Minimize crossings |

## Exam Tips

1. **Euler's formula V - E + F = 2:**
   - Only for CONNECTED plane graphs
   - For multiple components: V - E + F = C + 1

2. **Quick non-planarity checks:**
   - Calculate E and compare with 3V - 6
   - For bipartite graphs, use 2V - 4
   - Look for K_5 or K_{3,3} substructures

3. **Common planar graphs:**
   - K_4 is planar (last complete graph that is)
   - K_5 and beyond are NOT planar
   - K_{2,3} is planar, K_{3,3} is NOT

4. **Face counting:**
   - Always count the outer (infinite) face
   - F = 2 - V + E (from Euler's formula)

5. **Kuratowski's theorem application:**
   - Remove degree-2 vertices by smoothing
   - Look for structure matching K_5 or K_{3,3}

6. **Remember the bounds:**
   - E <= 3V - 6 (general)
   - E <= 2V - 4 (triangle-free)
   - These are necessary but NOT sufficient for planarity

## Common Exam Question Types

**Type 1:** Verify planarity using Euler's formula
"Is a graph with V=10, E=25 planar?"
- Check E <= 3V - 6 = 24, so NO

**Type 2:** Count faces
"A planar graph has 8 vertices and 12 edges. How many faces?"
- F = 2 - V + E = 2 - 8 + 12 = 6

**Type 3:** Prove non-planarity
"Show K_5 is not planar"
- Either use edge bound or Kuratowski

**Type 4:** Find planar embedding
"Draw K_4 without crossings"
- Draw triangular base with center vertex

**Type 5:** Apply theorems
"What is the maximum edges in a planar graph with 7 vertices?"
- E <= 3(7) - 6 = 15 edges
