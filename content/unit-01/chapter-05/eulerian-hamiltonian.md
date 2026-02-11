---
title: Eulerian and Hamiltonian Paths
lastUpdated: 2024-02-10
---

# Eulerian and Hamiltonian Paths

## Introduction

Eulerian and Hamiltonian paths are fundamental concepts in graph theory that address the question of traversing graphs in specific ways. Understanding the distinction and conditions for their existence is crucial for UGC-NET.

## Historical Background: Seven Bridges of Konigsberg

```
The city of Konigsberg (now Kaliningrad) had 7 bridges:

        +---+
        | A |
    ----+   +----
   /    +---+    \
  /       |       \
 B--------+--------C
  \       |       /
   \    +---+    /
    ----+ D +----
        +---+

Question: Can you walk through the city crossing each bridge exactly once?

Euler proved: NO - this is impossible!
This problem gave birth to Graph Theory.
```

## Eulerian Paths and Circuits

### Definitions

| Term | Definition |
|------|------------|
| **Eulerian Path** | A path that visits every **edge** exactly once |
| **Eulerian Circuit** | An Eulerian path that starts and ends at the same vertex |
| **Eulerian Graph** | A graph that has an Eulerian circuit |
| **Semi-Eulerian Graph** | A graph that has an Eulerian path but not a circuit |

### Conditions for Existence (Undirected Graphs)

| Type | Condition |
|------|-----------|
| **Eulerian Circuit** | All vertices have **even degree** |
| **Eulerian Path** | Exactly **0 or 2 vertices** have odd degree |

### Visual Examples

```
Eulerian Circuit Exists:           Eulerian Path Only:
(All even degrees)                 (Exactly 2 odd vertices)

    2       2                          1       3
    A-------B                          A-------B
    |       |                         /|       |\
  2 |       | 2                      / |       | \
    |       |                       /  |       |  \
    D-------C                      E   D-------C   F
    2       2                      1   2       2   1

Degrees: All 2 (even)              Degrees: A=3, B=3, rest even
Has Eulerian Circuit               Has Eulerian Path (A to B or B to A)
```

### Conditions for Directed Graphs

| Type | Condition |
|------|-----------|
| **Eulerian Circuit** | For every vertex: in-degree = out-degree |
| **Eulerian Path** | At most one vertex: out-degree - in-degree = 1 (start), At most one vertex: in-degree - out-degree = 1 (end), All others: in-degree = out-degree |

## Finding Eulerian Paths: Fleury's Algorithm

### Steps

1. Start at a vertex of odd degree (if exists) or any vertex
2. At each step, choose an edge that is NOT a bridge (unless no choice)
3. Delete the edge after traversing
4. Repeat until all edges are traversed

### Bridge Detection Rule

An edge is a **bridge** if its removal disconnects the graph. Avoid bridges unless it is the only option.

## Hamiltonian Paths and Cycles

### Definitions

| Term | Definition |
|------|------------|
| **Hamiltonian Path** | A path that visits every **vertex** exactly once |
| **Hamiltonian Cycle** | A Hamiltonian path that returns to the starting vertex |
| **Hamiltonian Graph** | A graph that has a Hamiltonian cycle |

### Key Difference from Eulerian

| Eulerian | Hamiltonian |
|----------|-------------|
| Visits every **edge** once | Visits every **vertex** once |
| Easy to determine (degree condition) | NP-complete to determine |
| Polynomial algorithm exists | No efficient algorithm known |

```
Comparison:

Graph:    A---B
          |\ /|
          | X |
          |/ \|
          D---C

Eulerian path: Must traverse all 6 edges
Hamiltonian path: Must visit A, B, C, D exactly once (4 vertices)
```

## Sufficient Conditions for Hamiltonian Graphs

Unlike Eulerian graphs, there is NO simple necessary and sufficient condition for Hamiltonian graphs. However, several sufficient conditions exist:

### Dirac's Theorem

> If G is a simple graph with n >= 3 vertices and every vertex has degree >= n/2, then G is Hamiltonian.

### Ore's Theorem

> If G is a simple graph with n >= 3 vertices and for every pair of non-adjacent vertices u, v: deg(u) + deg(v) >= n, then G is Hamiltonian.

### Quick Reference for Sufficient Conditions

| Theorem | Condition | Conclusion |
|---------|-----------|------------|
| Dirac | deg(v) >= n/2 for all v | Hamiltonian |
| Ore | deg(u) + deg(v) >= n for non-adjacent pairs | Hamiltonian |
| Complete Graph | K_n for n >= 3 | Hamiltonian |

## Necessary Conditions

### For Hamiltonian Path/Cycle

1. Graph must be connected
2. Removing any vertex should not create more than 1 + (vertices of degree 1) components

### Useful Non-Existence Criteria

A graph is NOT Hamiltonian if:
- It has a cut vertex whose removal creates more than 2 components
- It is bipartite with unequal partition sizes (for cycle)

## Special Graphs

### Complete Graph K_n

| Property | K_n |
|----------|-----|
| Eulerian Circuit | Only when n is odd |
| Hamiltonian Cycle | Always (for n >= 3) |
| Number of Hamiltonian Cycles | (n-1)!/2 |

### Complete Bipartite Graph K_{m,n}

| Property | K_{m,n} |
|----------|---------|
| Eulerian Circuit | When m and n are both even |
| Hamiltonian Cycle | Only when m = n |
| Hamiltonian Path | When |m - n| <= 1 |

### Hypercube Q_n

| Property | Q_n |
|----------|-----|
| Vertices | 2^n |
| Edges | n * 2^(n-1) |
| Hamiltonian | Yes (for all n >= 2) |
| Eulerian Circuit | When n is even |

## Quick Comparison Table

| Aspect | Eulerian | Hamiltonian |
|--------|----------|-------------|
| Visits | Every edge once | Every vertex once |
| Easy to check | Yes (degree counting) | No (NP-complete) |
| Circuit condition | All degrees even | No simple condition |
| Path condition | 0 or 2 odd vertices | No simple condition |
| Algorithm complexity | Polynomial | Exponential (brute force) |

## Problem-Solving Strategy

### For Eulerian Problems

1. Count the degree of each vertex
2. Count vertices with odd degree
3. Apply the theorem:
   - 0 odd vertices -> Eulerian circuit exists
   - 2 odd vertices -> Eulerian path exists (between odd vertices)
   - More than 2 odd -> Neither exists

### For Hamiltonian Problems

1. Check necessary conditions (connectivity, no bad cut vertices)
2. Try to apply sufficient conditions (Dirac, Ore)
3. For small graphs, try to construct the path/cycle
4. Look for structural reasons why it cannot exist

## Exam Tips

1. **Degree counting is key for Eulerian:**
   - Sum of degrees = 2 * |E|
   - Number of odd-degree vertices is always even

2. **Eulerian vs Hamiltonian confusion:**
   - Euler = Edges
   - Hamilton = Vertices
   - Mnemonic: "E" comes before "H" in alphabet, "Edges" come before "Vertices" in complexity

3. **Quick checks for Hamiltonian:**
   - If minimum degree >= n/2, it is Hamiltonian (Dirac)
   - Complete graphs K_n (n >= 3) are always Hamiltonian

4. **For bipartite graphs:**
   - Hamiltonian cycle requires equal partitions
   - Color vertices and count

5. **Common exam patterns:**
   - "Can all bridges be crossed exactly once?" -> Eulerian
   - "Can all cities be visited exactly once?" -> Hamiltonian

6. **Remember the history:**
   - Konigsberg bridges -> Eulerian
   - Traveling salesman -> Hamiltonian

## Common Exam Question Types

**Type 1:** Determine if Eulerian path/circuit exists
"Given a graph, does it have an Eulerian circuit?"
- Count odd-degree vertices

**Type 2:** Find Eulerian path
"Find an Eulerian path in the given graph"
- Start from odd-degree vertex, use Fleury's algorithm

**Type 3:** Apply Dirac/Ore theorem
"Show that graph G with property X is Hamiltonian"
- Verify degree conditions

**Type 4:** Counterexamples
"Give an example of a graph that is Eulerian but not Hamiltonian"
- Consider degree sequences carefully

**Type 5:** Special graphs
"Is K_n / K_{m,n} / Q_n Eulerian/Hamiltonian?"
- Apply known results for special graph families
