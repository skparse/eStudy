---
title: Reducibility
lastUpdated: 2024-01-15
---

# Reducibility

## Definition

**Reducibility** is a technique to relate the computational difficulty of problems. If problem A **reduces** to problem B, then B is at least as hard as A.

```
A reduces to B (written A <=_p B or A <=_m B):

  Instance of A -----> Instance of B
       |                    |
  Algorithm for B      Algorithm for B
       |                    |
       v                    v
  Solution for A <----- Solution for B

If we can solve B, we can solve A.
B is at least as hard as A.
```

## Types of Reductions

### 1. Polynomial-Time Mapping Reduction (Karp Reduction)

```
A <=_p B (A polynomial-time reduces to B)

Definition:
There exists a polynomial-time computable function f such that:
x in A <=> f(x) in B

Properties:
- f computable in polynomial time
- Maps yes-instances to yes-instances
- Maps no-instances to no-instances
- One-directional transformation
```

### 2. Polynomial-Time Turing Reduction (Cook Reduction)

```
A <=_T B (A Turing reduces to B)

Definition:
A can be decided in polynomial time using an oracle for B

Oracle: Black box that solves B in one step

Properties:
- Can make multiple queries to B
- More powerful than Karp reduction
- Used for function problems
```

### Comparison

```
Karp Reduction:           Cook Reduction:

Instance x --> f(x)       Instance x
    |                          |
    v                     Query 1 --> B
   B?                          |
    |                     Query 2 --> B
    v                          |
Answer for x              ... (poly many queries)
                               |
                          Answer for x

Karp: Single transformation
Cook: Multiple oracle queries allowed

Every Karp reduction is also a Cook reduction
```

## Properties of Polynomial Reductions

### Transitivity

```
If A <=_p B and B <=_p C, then A <=_p C

Proof:
- Let f reduce A to B
- Let g reduce B to C
- Then g(f(x)) reduces A to C
- Composition of poly-time functions is poly-time
```

### Reflexivity

```
A <=_p A for all A

Proof: Use identity function f(x) = x
```

### Implications for Complexity

```
If A <=_p B:
1. If B in P, then A in P
2. If B in NP, then A in NP
3. If A is NP-hard, then B is NP-hard
4. If A is not in P, then B is not in P
```

## Reduction Technique Template

### Steps to Prove B is NP-Complete

```
1. Show B is in NP:
   - Define certificate
   - Show polynomial verification

2. Choose known NP-complete A (e.g., 3-SAT)

3. Construct reduction f from A to B:
   - f must be computable in polynomial time
   - f(x) must be "yes" instance of B iff x is "yes" instance of A

4. Prove correctness:
   - If x in A (yes), then f(x) in B (yes)
   - If x not in A (no), then f(x) not in B (no)

5. Prove polynomial time:
   - Show f(x) computes in O(n^k) time
```

## Example: 3-SAT to CLIQUE

### Problem Definitions

```
3-SAT:
- Input: CNF formula F with exactly 3 literals per clause
- Question: Is F satisfiable?

CLIQUE:
- Input: Graph G, integer k
- Question: Does G have a clique of size k?
```

### Reduction Construction

```
Given 3-SAT formula F with m clauses:
F = C1 AND C2 AND ... AND Cm
Ci = (li1 OR li2 OR li3)

Construct graph G = (V, E):

Vertices V:
- Create vertex vij for each literal lij in clause Ci
- Total: 3m vertices

Edges E:
- Connect vij and vkl if:
  1. i != k (different clauses)
  2. lij != NOT lkl (not complementary)

Set k = m (one vertex per clause)
```

### Example

```
F = (x1 OR NOT x2 OR x3) AND (NOT x1 OR x2 OR NOT x3)

Clause 1 vertices: v11=x1, v12=NOT x2, v13=x3
Clause 2 vertices: v21=NOT x1, v22=x2, v23=NOT x3

Edges (different clause, not complementary):
v11--v22 (x1, x2 compatible)
v11--v23 (x1, NOT x3 compatible)
v12--v21 (NOT x2, NOT x1 compatible)
v12--v22 (NOT x2, x2 NOT compatible - NO EDGE)
v12--v23 (NOT x2, NOT x3 compatible)
v13--v21 (x3, NOT x1 compatible)
v13--v22 (x3, x2 compatible)
v13--v23 (x3, NOT x3 NOT compatible - NO EDGE)

v11---v12---v13
 |  \   |  X  |
 |   \  | / \ |
 |    \ |/   \|
v21---v22---v23

k = 2 (number of clauses)

Clique of size 2: {v11, v22} corresponds to x1=T, x2=T
Satisfies F: (T OR F OR T) AND (F OR T OR F) = T
```

### Correctness Proof

```
Claim: F satisfiable <=> G has k-clique

(=>) F satisfiable implies k-clique exists:
- Fix a satisfying assignment
- Pick one true literal from each clause
- These k vertices form a clique:
  * One from each clause (different clauses)
  * No two are complementary (both true)
  * All pairs connected by definition

(<=) k-clique implies F satisfiable:
- Let S be a k-clique
- S has exactly one vertex from each clause
- No two vertices in S are complementary
- Set each literal in S to true
- Assignment is consistent (no contradictions)
- Each clause has at least one true literal
- F is satisfied
```

### Time Complexity

```
Construction:
- Create 3m vertices: O(m)
- Create edges: O(m^2) pairs to check
- Each check: O(1)
- Total: O(m^2) polynomial

Size of output:
- |V| = 3m
- |E| <= O(m^2)
- k = m
```

## Example: VERTEX COVER to SUBSET SUM

### Reduction Outline

```
Given: Graph G = (V, E), integer k

Construct set S and target t:
- Encode vertices and edges as numbers
- Target encodes "exactly k vertices covering all edges"

Complexity: More intricate encoding required
```

## Common Reduction Patterns

### 1. Variable Gadgets

```
Encode Boolean variables as graph structures:

True/False choice:
    x ---- NOT x
    |        |
   ...      ...

One of x or NOT x must be selected
```

### 2. Clause Gadgets

```
Encode clauses ensuring at least one literal true:

Triangle for (a OR b OR c):
    a---b
     \ /
      c
```

### 3. Communication Gadgets

```
Link variable and clause gadgets:

Variable x appears in clause C:
Connect x's gadget to C's gadget
```

## Reducibility and Complexity Classes

```
Closure Properties:

P is closed under <=_p:
- If A <=_p B and B in P, then A in P

NP is closed under <=_p:
- If A <=_p B and B in NP, then A in NP

NP-hard is upward closed:
- If A is NP-hard and A <=_p B, then B is NP-hard
```

## Reduction Strategies

### 1. Component Design

```
Build graph/structure components:
- Variable components (choice gadgets)
- Constraint components (clause gadgets)
- Connection components (linking gadgets)

Combine components systematically
```

### 2. Encoding Values

```
For SUBSET-SUM reductions:
- Encode choices in different digit positions
- Base determines independence
- Target encodes desired outcome
```

### 3. Local Replacement

```
For restricted variants:
- Replace general construct with restricted one
- E.g., SAT to 3-SAT: replace large clauses with chains
```

## Summary of Key Reductions

```
3-SAT <=_p CLIQUE
- Vertices: literals in clauses
- Edges: compatible literals from different clauses

3-SAT <=_p VERTEX-COVER
- Similar construction using complement graph

CLIQUE <=_p INDEPENDENT-SET
- Complement graph transformation

VERTEX-COVER <=_p HAMILTONIAN-CYCLE
- Path gadgets for vertices and edges

3-SAT <=_p 3-COLORING
- Variable and clause gadgets with color constraints
```

## Important Points

> **Karp reduction: single polynomial-time transformation**

> **Cook reduction: polynomial-time with oracle access**

> **Transitivity: if A <=_p B <=_p C, then A <=_p C**

> **Reduction preserves hardness upward**

> **Standard pattern: show in NP, then reduce from known NP-Complete**

> **Gadget-based construction is common technique**

## Common Errors in Reductions

```
ERROR 1: Wrong direction
- Showing A <=_p B when need B <=_p A

ERROR 2: Non-polynomial transformation
- Exponential-size output

ERROR 3: Incomplete proof
- Only showing one direction of equivalence

ERROR 4: Incorrect mapping
- Yes instances not mapping to yes instances
```

## Previous Year Questions

> **UGC-NET June 2023**: What is polynomial-time reduction?
>
> **Solution**: A **polynomial-time reduction** from A to B is a function f computable in polynomial time such that x is in A if and only if f(x) is in B.

> **UGC-NET Dec 2022**: If problem A reduces to problem B in polynomial time, and B is in P, what can we conclude about A?
>
> **Solution**: **A is also in P**. We can solve A by transforming to B (polynomial time) and solving B (polynomial time).

> **UGC-NET June 2022**: What is the difference between Karp and Cook reductions?
>
> **Solution**: **Karp reduction** uses a single transformation function. **Cook reduction** allows polynomial-time computation with oracle access, potentially making multiple queries to the target problem.

> **UGC-NET Dec 2021**: How do you prove a problem is NP-Complete using reduction?
>
> **Solution**: 1) Show the problem is in NP (polynomial verification). 2) Choose a known NP-Complete problem and reduce it to the target problem in polynomial time.

---

*Add your own notes below:*
