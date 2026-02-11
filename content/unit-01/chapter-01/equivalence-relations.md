---
title: Equivalence Relations
lastUpdated: 2024-02-10
---

# Equivalence Relations

## Introduction

An **equivalence relation** is a special type of relation that groups elements into distinct classes based on a shared property. It is one of the most important concepts in discrete mathematics as it provides a way to partition sets into meaningful subsets.

## Definition

A relation R on a set A is called an **equivalence relation** if it satisfies three properties:

| Property | Definition | Notation |
|----------|------------|----------|
| **Reflexive** | Every element is related to itself | For all a in A: (a, a) in R |
| **Symmetric** | If a is related to b, then b is related to a | If (a, b) in R, then (b, a) in R |
| **Transitive** | If a is related to b and b is related to c, then a is related to c | If (a, b) in R and (b, c) in R, then (a, c) in R |

## Equivalence Classes

### Definition

For an equivalence relation R on set A, the **equivalence class** of an element a (denoted [a] or [a]_R) is the set of all elements related to a:

```
[a] = { x in A : (a, x) in R }
```

### Properties of Equivalence Classes

1. **Non-empty**: Every equivalence class contains at least one element (the element itself)
2. **Disjoint**: Two equivalence classes are either identical or disjoint
3. **Cover**: The union of all equivalence classes equals the original set A

```
Visual Representation of Equivalence Classes:

Set A = {1, 2, 3, 4, 5, 6}
Relation: "same parity" (both even or both odd)

+-------------------+-------------------+
|   [1] = {1,3,5}   |   [2] = {2,4,6}   |
|   Odd numbers     |   Even numbers    |
+-------------------+-------------------+
        \                   /
         \                 /
          \               /
           ---------------
            Union = A
```

## Partitions

### Definition

A **partition** of a set A is a collection of non-empty, pairwise disjoint subsets of A whose union is A.

### Fundamental Theorem of Equivalence Relations

> **Every equivalence relation on a set induces a partition of that set, and every partition of a set induces an equivalence relation.**

This establishes a one-to-one correspondence between:
- Equivalence relations on A
- Partitions of A

## Examples

### Example 1: Congruence Modulo n

The relation "congruent modulo n" on integers Z is an equivalence relation.

For n = 3:
- [0] = {..., -6, -3, 0, 3, 6, 9, ...}
- [1] = {..., -5, -2, 1, 4, 7, 10, ...}
- [2] = {..., -4, -1, 2, 5, 8, 11, ...}

**Verification:**
- Reflexive: a mod 3 = a mod 3 (always true)
- Symmetric: If a mod 3 = b mod 3, then b mod 3 = a mod 3
- Transitive: If a mod 3 = b mod 3 and b mod 3 = c mod 3, then a mod 3 = c mod 3

### Example 2: Strings of Same Length

On the set of all strings, "has same length as" is an equivalence relation.

```
[empty string] = {""}
["a"] = {"a", "b", "c", ..., "z", "0", ..., "9", ...}
["ab"] = {"ab", "cd", "aa", "zz", ...}
```

### Example 3: Triangles with Same Area

On the set of all triangles, "has the same area as" is an equivalence relation.

## Quick Reference: Testing for Equivalence Relations

| Step | Check | Question to Ask |
|------|-------|-----------------|
| 1 | Reflexive | Is every element related to itself? |
| 2 | Symmetric | If (a,b) in R, is (b,a) also in R? |
| 3 | Transitive | If (a,b) and (b,c) in R, is (a,c) in R? |
| Result | All Yes = Equivalence Relation | |

## Common Equivalence Relations

| Relation | Set | Equivalence Classes |
|----------|-----|---------------------|
| Equality (=) | Any set | Each singleton {a} |
| Congruence mod n | Integers | n classes: [0], [1], ..., [n-1] |
| Same remainder | Integers | Based on divisor |
| Same absolute value | Real numbers | {-a, a} for each a >= 0 |
| Parallel to | Lines | Sets of parallel lines |

## Number of Equivalence Classes

For a finite set A with n elements:
- Minimum number of equivalence classes: 1 (when R = A x A)
- Maximum number of equivalence classes: n (when R = equality relation)

The total number of equivalence relations on a set of n elements is given by the **Bell number** B_n.

| n | B_n |
|---|-----|
| 1 | 1 |
| 2 | 2 |
| 3 | 5 |
| 4 | 15 |
| 5 | 52 |

## Quotient Set

The **quotient set** A/R is the set of all equivalence classes of A under R:

```
A/R = { [a] : a in A }
```

Example: Z/mod3 = { [0], [1], [2] }

## Exam Tips

1. **Always verify all three properties** - Missing even one property means it is NOT an equivalence relation

2. **Common mistakes to avoid:**
   - Assuming symmetric implies reflexive (it does not)
   - Forgetting to check transitivity for all combinations
   - Confusing equivalence relations with partial orders

3. **Quick check method:** If you find any counterexample for any property, the relation is NOT an equivalence relation

4. **Remember:** The number of equivalence classes equals the number of partitions

5. **For proofs:**
   - To show R is an equivalence relation: prove all three properties
   - To show R is NOT an equivalence relation: find ONE counterexample for ANY property

6. **Bell numbers** are frequently asked - memorize at least B_1 to B_5

## Practice Problems Pattern

**Type 1:** Given a relation, determine if it is an equivalence relation
- Strategy: Check reflexive, symmetric, transitive systematically

**Type 2:** Find all equivalence classes for a given equivalence relation
- Strategy: Start with any element, find all related elements

**Type 3:** Count the number of equivalence relations on a set
- Strategy: Use Bell numbers for small sets

**Type 4:** Given a partition, write the corresponding equivalence relation
- Strategy: Two elements are related iff they are in the same partition block
