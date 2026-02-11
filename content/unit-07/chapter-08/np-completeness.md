---
title: NP-Completeness
lastUpdated: 2024-01-15
---

# NP-Completeness

## Definition

A problem is **NP-Complete** if:
1. It is in NP (verifiable in polynomial time)
2. Every problem in NP can be reduced to it in polynomial time (NP-hard)

```
NP-Complete = NP intersection NP-hard

        +------------------+
        |        NP        |
        |    +---------+   |
        |    |   NP-   |   |
        |    |Complete |   |
        |    +---------+   |
        +------------------+

NP-hard (outside NP):
Problems at least as hard as NP-complete
but may not be in NP (not verifiable)
```

## NP-Hard vs NP-Complete

| Property | NP-Hard | NP-Complete |
|----------|---------|-------------|
| In NP | Not necessarily | Yes |
| All NP reduces to it | Yes | Yes |
| Verifiable | Maybe not | Yes (polynomial) |
| Example | Halting Problem | SAT |

```
NP-Hard:
        +------------------+
        |        NP        |
        |    +------+      |
        |    | NP-C |      |
        |    +------+      |
        +------------------+
                |
        +-------+-------+
        |    NP-Hard    |
        | (outside NP)  |
        +---------------+

Examples of NP-Hard but NOT NP-Complete:
- Halting Problem (undecidable)
- Optimization versions (finding optimal TSP tour)
```

## Cook's Theorem (Cook-Levin Theorem)

### Statement

**SAT** (Boolean Satisfiability) is **NP-Complete**.

### SAT Problem

```
Input: Boolean formula F in Conjunctive Normal Form (CNF)
Question: Is there an assignment making F true?

CNF Form:
F = (x1 OR x2 OR NOT x3) AND (NOT x1 OR x3) AND (x2 OR x3)

Clause: Disjunction of literals (x1 OR x2 OR NOT x3)
Literal: Variable or its negation (x1, NOT x1)
```

### Proof Outline

```
To prove SAT is NP-Complete:

1. SAT is in NP:
   Certificate: Variable assignment
   Verification: Evaluate formula O(n)

2. Every NP problem reduces to SAT:
   For any L in NP with verifier V:
   - Encode V's computation as Boolean circuit
   - Convert circuit to CNF formula
   - Formula satisfiable <=> V accepts <=> x in L

Key insight: Turing machine computation can be
expressed as Boolean constraints
```

## 3-SAT

### Definition

```
3-SAT: SAT restricted to exactly 3 literals per clause

Input: F = (l1 OR l2 OR l3) AND (l4 OR l5 OR l6) AND ...
Question: Is F satisfiable?

Example:
F = (x1 OR x2 OR x3) AND (NOT x1 OR x2 OR NOT x3) AND (x1 OR NOT x2 OR x3)

Assignment: x1=T, x2=T, x3=F
Satisfies: (T OR T OR F) AND (F OR T OR T) AND (T OR F OR F) = T
```

### 3-SAT is NP-Complete

```
Proof: Reduce SAT to 3-SAT

For clauses with != 3 literals:

1. 1-literal clause: (a)
   Replace with: (a OR y1 OR y2) AND (a OR y1 OR NOT y2)
                 AND (a OR NOT y1 OR y2) AND (a OR NOT y1 OR NOT y2)
   Only satisfiable if a = T

2. 2-literal clause: (a OR b)
   Replace with: (a OR b OR y) AND (a OR b OR NOT y)

3. k-literal clause (k > 3): (a1 OR a2 OR ... OR ak)
   Replace with chain:
   (a1 OR a2 OR y1) AND
   (NOT y1 OR a3 OR y2) AND
   (NOT y2 OR a4 OR y3) AND
   ...
   (NOT yk-3 OR ak-1 OR ak)

Polynomial transformation preserves satisfiability.
```

## Standard NP-Complete Problems

### 1. CLIQUE

```
Input: Graph G = (V, E), integer k
Question: Does G have a clique of size k?

Clique: Subset of vertices, all pairwise connected

        1---2
        |\ /|
        | X |
        |/ \|
        3---4

Clique of size 4: {1, 2, 3, 4} (complete K4)

Reduction: 3-SAT <= CLIQUE
```

### 2. VERTEX COVER

```
Input: Graph G = (V, E), integer k
Question: Is there a vertex cover of size <= k?

Vertex Cover: Subset S such that every edge has at least one endpoint in S

        1---2
        |   |
        3---4

Vertex Cover size 2: {1, 4} or {2, 3}

Reduction: CLIQUE <= VERTEX-COVER
(Using complement graph)
```

### 3. INDEPENDENT SET

```
Input: Graph G = (V, E), integer k
Question: Is there an independent set of size >= k?

Independent Set: Subset with NO edges between vertices

        1---2
        |   |
        3---4

Independent Set size 2: {1, 4} or {2, 3}

Fact: Independent Set in G = Clique in complement of G
```

### 4. HAMILTONIAN PATH/CYCLE

```
Hamiltonian Path:
Input: Graph G
Question: Is there a path visiting each vertex exactly once?

Hamiltonian Cycle:
Input: Graph G
Question: Is there a cycle visiting each vertex exactly once?

Both are NP-Complete
```

### 5. TRAVELING SALESMAN (Decision)

```
Input: Complete graph G with edge weights, integer k
Question: Is there a tour visiting all vertices with total weight <= k?

Note: Optimization version (find minimum tour) is NP-hard but not NP-complete
(no polynomial certificate to verify optimality)
```

### 6. SUBSET SUM

```
Input: Set S = {s1, s2, ..., sn} of integers, target t
Question: Is there a subset summing to exactly t?

Example:
S = {3, 7, 1, 8, 4}, t = 11
Answer: Yes (3 + 8 = 11 or 7 + 4 = 11)

Reduction: 3-SAT <= SUBSET-SUM (complex encoding)
```

### 7. PARTITION

```
Input: Set S of integers
Question: Can S be partitioned into two subsets with equal sum?

Example:
S = {1, 5, 11, 5}
Sum = 22, target per partition = 11
Answer: Yes ({1, 5, 5} and {11})

Reduction: SUBSET-SUM <= PARTITION
```

### 8. GRAPH COLORING

```
Input: Graph G, integer k
Question: Can G be colored with k colors such that no adjacent vertices have same color?

3-COLORING (k=3) is NP-Complete

Example:
        1---2
        |\ /|
        | X |
        |/ \|
        3---4

K4 needs 4 colors (not 3-colorable)
```

## Reduction Chain

```
SAT (Cook's Theorem)
 |
 v
3-SAT
 |
 +-------+-------+--------+
 |       |       |        |
 v       v       v        v
CLIQUE  VERTEX  SUBSET   HAMILTONIAN
        COVER    SUM      CYCLE
 |               |        |
 v               v        v
INDEP.   PARTITION    TSP
SET
```

## Proving NP-Completeness

### Standard Method

```
To prove problem X is NP-Complete:

1. Show X is in NP:
   - Define certificate (polynomial size)
   - Show verification is polynomial

2. Show X is NP-hard (reduction):
   - Choose known NP-complete problem Y
   - Show Y <= X (polynomial reduction)
   - Prove: Yes instances of Y -> Yes instances of X
           No instances of Y -> No instances of X
```

### Example: CLIQUE is NP-Complete

```
1. CLIQUE is in NP:
   Certificate: k vertices {v1, v2, ..., vk}
   Verify: Check all C(k,2) pairs are edges, O(k^2)

2. 3-SAT <= CLIQUE:

Construction:
For formula F with m clauses and n variables:
- Create 3m vertices (one per literal in each clause)
- Connect vi and vj if:
  a) They're from different clauses
  b) They're not complementary (not x and NOT x)

Claim: F satisfiable <=> Graph has clique of size m

Proof:
(=>) If F satisfiable, pick one true literal from each clause
     These m vertices form a clique

(<=) If clique of size m exists, it has one vertex per clause
     Setting those literals true satisfies F
```

## Example Reduction: 3-SAT to CLIQUE

```
Formula: (x1 OR NOT x2 OR x3) AND (NOT x1 OR x2 OR x3)

Vertices:
Clause 1: v1=x1, v2=NOT x2, v3=x3
Clause 2: v4=NOT x1, v5=x2, v6=x3

Edges: Connect vertices from different clauses
       if they're not complementary

v1--v5 (x1 and x2 compatible)
v1--v6 (x1 and x3 compatible)
v2--v4 (NOT x2 and NOT x1 compatible)
v2--v5 (NOT x2 and x2 NOT compatible - NO EDGE)
v2--v6 (NOT x2 and x3 compatible)
v3--v4 (x3 and NOT x1 compatible)
v3--v5 (x3 and x2 compatible)
v3--v6 (x3 and x3 compatible)

        v1    v2    v3
         *-----*-----*
         |\   / \   /|
         | \ /   \ / |
         |  X     X  |
         | / \   / \ |
         |/   \ /   \|
         *-----*-----*
        v4    v5    v6

Clique of size 2: {v3, v6} or {v1, v5} etc.
Satisfying assignment: x3 = T (or x1 = T, x2 = T)
```

## Complexity Table

| Problem | Complexity Class | Certificate |
|---------|-----------------|-------------|
| SAT | NP-Complete | Assignment |
| 3-SAT | NP-Complete | Assignment |
| CLIQUE | NP-Complete | Vertex set |
| VERTEX-COVER | NP-Complete | Vertex set |
| INDEPENDENT-SET | NP-Complete | Vertex set |
| HAM-PATH | NP-Complete | Path sequence |
| TSP (decision) | NP-Complete | Tour |
| SUBSET-SUM | NP-Complete | Subset |

## Implications of NP-Completeness

```
If ANY NP-Complete problem has polynomial algorithm:
- ALL NP problems have polynomial algorithms
- P = NP

If ANY NP-Complete problem proven to have no poly algorithm:
- No NP-Complete problem has polynomial algorithm
- P != NP

This is why one NP-Complete problem's status
determines all others!
```

## Important Points

> **NP-Complete = NP AND NP-hard**

> **NP-hard means all NP problems reduce to it**

> **Cook's theorem: SAT is the first NP-Complete problem**

> **To prove NP-Completeness: show in NP + reduce from known NP-Complete**

> **All NP-Complete problems are polynomially equivalent**

> **Solving one NP-Complete in polynomial time solves all**

## Previous Year Questions

> **UGC-NET June 2023**: What are the two conditions for a problem to be NP-Complete?
>
> **Solution**: 1) The problem must be **in NP** (verifiable in polynomial time). 2) The problem must be **NP-hard** (all NP problems reduce to it in polynomial time).

> **UGC-NET Dec 2022**: Why is SAT important in complexity theory?
>
> **Solution**: SAT was the **first problem proven NP-Complete** (Cook-Levin theorem). All other NP-completeness proofs build upon SAT through reductions.

> **UGC-NET June 2022**: What is the difference between NP-hard and NP-Complete?
>
> **Solution**: **NP-hard** problems have all NP problems reducible to them but may not be in NP. **NP-Complete** problems are NP-hard AND in NP. Example: Halting problem is NP-hard but not NP-Complete (undecidable).

> **UGC-NET Dec 2021**: If a polynomial-time algorithm is found for any NP-Complete problem, what would be the consequence?
>
> **Solution**: **P = NP** would be proven, and all NP problems would have polynomial-time algorithms.

---

*Add your own notes below:*
