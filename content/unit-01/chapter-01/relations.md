---
title: Relations and Properties
lastUpdated: 2024-01-15
---

# Relations and Properties

## Definition

A **relation** R from set A to set B is a subset of the Cartesian product A x B. If (a, b) is in R, we write aRb or R(a, b).

A relation on a set A is a relation from A to A (subset of A x A).

## Cartesian Product

The Cartesian product of sets A and B:
```
A x B = {(a, b) | a in A and b in B}
```

**Example:**
```
A = {1, 2}, B = {x, y}
A x B = {(1, x), (1, y), (2, x), (2, y)}
|A x B| = |A| x |B| = 2 x 2 = 4
```

## Representing Relations

### 1. Set of Ordered Pairs
```
R = {(1, 2), (2, 3), (3, 1)}
```

### 2. Matrix Representation
For A = {1, 2, 3} with relation R = {(1, 1), (1, 2), (2, 3)}:
```
    1  2  3
  +--------+
1 | 1  1  0 |
2 | 0  0  1 |
3 | 0  0  0 |
  +--------+
```
M[i][j] = 1 if (i, j) is in R, else 0

### 3. Directed Graph (Digraph)
```
    +---+     +---+
    | 1 |---->| 2 |
    +---+     +---+
      |         |
      v         v
    +---+     +---+
    | 3 |<----| 4 |
    +---+     +---+
```

## Properties of Relations

| Property | Definition | Matrix Test | Graph Test |
|----------|------------|-------------|------------|
| Reflexive | aRa for all a in A | All diagonal entries = 1 | Loop at every vertex |
| Irreflexive | aRa for no a in A | All diagonal entries = 0 | No loops |
| Symmetric | aRb implies bRa | M = M^T | Edges go both ways |
| Antisymmetric | aRb and bRa implies a = b | If M[i][j] = 1 and i != j, then M[j][i] = 0 | No two-way edges |
| Asymmetric | aRb implies not bRa | If M[i][j] = 1, then M[j][i] = 0 | All edges one-way, no loops |
| Transitive | aRb and bRc implies aRc | M^2 has 1 implies M has 1 | Path of length 2 implies direct edge |

## Property Examples

Let A = {1, 2, 3}

### Reflexive
```
R = {(1,1), (2,2), (3,3), (1,2)}
Every element relates to itself
```

### Symmetric
```
R = {(1,2), (2,1), (2,3), (3,2)}
If a relates to b, then b relates to a
```

### Antisymmetric
```
R = {(1,2), (2,3), (1,1)}
No mutual relationships between different elements
```

### Transitive
```
R = {(1,2), (2,3), (1,3)}
If 1->2 and 2->3, then 1->3
```

## Special Relations

### Equivalence Relation
A relation that is **reflexive**, **symmetric**, and **transitive**.

**Example:** "has the same remainder when divided by 3"
- Reflexive: a mod 3 = a mod 3
- Symmetric: if a mod 3 = b mod 3, then b mod 3 = a mod 3
- Transitive: if a mod 3 = b mod 3 and b mod 3 = c mod 3, then a mod 3 = c mod 3

### Partial Order Relation (POSET)
A relation that is **reflexive**, **antisymmetric**, and **transitive**.

**Example:** "less than or equal to" (<=) on integers
- Reflexive: a <= a
- Antisymmetric: a <= b and b <= a implies a = b
- Transitive: a <= b and b <= c implies a <= c

### Total Order
A partial order where every pair of elements is comparable.

**Example:** <= on real numbers (for any a, b: either a <= b or b <= a)

## Equivalence Classes

For an equivalence relation R on set A, the equivalence class of element a:
```
[a] = {x in A | xRa}
```

**Properties:**
- Every element belongs to exactly one equivalence class
- Equivalence classes partition the set A
- [a] = [b] if and only if aRb

**Example:** For mod 3 equivalence on {0, 1, 2, 3, 4, 5}:
```
[0] = {0, 3} - remainder 0
[1] = {1, 4} - remainder 1
[2] = {2, 5} - remainder 2
```

## Closure of Relations

| Closure | Add to R | Result |
|---------|----------|--------|
| Reflexive | All (a, a) pairs | R U {(a, a) : a in A} |
| Symmetric | (b, a) for every (a, b) | R U R^(-1) |
| Transitive | All implied pairs | R U R^2 U R^3 U ... |

### Transitive Closure Algorithm (Warshall's Algorithm)
```
For k = 1 to n:
  For i = 1 to n:
    For j = 1 to n:
      W[i][j] = W[i][j] OR (W[i][k] AND W[k][j])
```

## Composition of Relations

If R is from A to B and S is from B to C:
```
S o R = {(a, c) | exists b: (a, b) in R and (b, c) in S}
```

**Matrix computation:** M(S o R) = M(R) x M(S) (Boolean multiplication)

## Important Formulas

- **Number of relations on set A:** 2^(n^2) where n = |A|
- **Number of reflexive relations:** 2^(n^2 - n)
- **Number of symmetric relations:** 2^(n(n+1)/2)
- **Number of reflexive and symmetric:** 2^(n(n-1)/2)
- **Number of equivalence relations:** Bell number B_n

## Quick Reference: Relation Types

```
+------------------+------------+--------------+------------+
|    Relation      | Reflexive  | Symmetric    | Transitive |
+------------------+------------+--------------+------------+
| Equivalence      |     Yes    |     Yes      |    Yes     |
| Partial Order    |     Yes    |     No       |    Yes     |
| Strict Order     |     No     |     No       |    Yes     |
+------------------+------------+--------------+------------+
```

## Exam Tips

1. **To check transitivity:** Look for all pairs (a,b) and (b,c) and verify (a,c) exists
2. **Equivalence relation questions:** Often involve congruence modulo n
3. **POSET questions:** Common examples are divisibility, subset relations
4. **Matrix method:** Quick way to verify properties - memorize the patterns
5. **Counting formulas:** Frequently asked in competitive exams

## Practice Problem

> **Question:** Let R = {(1,1), (1,2), (2,1), (2,2), (3,3)} on A = {1, 2, 3}. Is R an equivalence relation?
>
> **Solution:**
> - Reflexive: (1,1), (2,2), (3,3) all present - Yes
> - Symmetric: (1,2) and (2,1) both present - Yes
> - Transitive: Check all pairs - Yes
>
> **Answer:** R is an equivalence relation with classes: {1, 2} and {3}

---

*Add your own notes below:*
