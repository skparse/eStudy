---
title: Set Theory Basics
lastUpdated: 2024-01-15
---

# Set Theory Basics

## Definition

A **set** is a well-defined collection of distinct objects. The objects in a set are called **elements** or **members**.

## Notation

- Set notation: `A = {1, 2, 3, 4, 5}`
- Element notation: `x ∈ A` (x belongs to A)
- Not an element: `x ∉ A` (x does not belong to A)

## Types of Sets

| Type | Description | Example |
|------|-------------|---------|
| Empty Set | No elements | `∅` or `{}` |
| Singleton | One element | `{5}` |
| Finite Set | Countable elements | `{1, 2, 3}` |
| Infinite Set | Uncountable elements | `{1, 2, 3, ...}` |
| Universal Set | Contains all elements | `U` |

## Subsets

A set **A** is a subset of **B** (written A ⊆ B) if every element of A is also in B.

- **Proper Subset**: A ⊂ B means A ⊆ B and A ≠ B
- **Power Set**: P(A) = set of all subsets of A
  - If |A| = n, then |P(A)| = 2^n

## Set Operations

### Union (A ∪ B)
Elements in A **or** B (or both).

```
A = {1, 2, 3}
B = {3, 4, 5}
A ∪ B = {1, 2, 3, 4, 5}
```

### Intersection (A ∩ B)
Elements in **both** A and B.

```
A = {1, 2, 3}
B = {3, 4, 5}
A ∩ B = {3}
```

### Difference (A - B)
Elements in A but **not** in B.

```
A = {1, 2, 3}
B = {3, 4, 5}
A - B = {1, 2}
```

### Complement (A')
Elements **not** in A (relative to universal set U).

```
U = {1, 2, 3, 4, 5}
A = {1, 2, 3}
A' = {4, 5}
```

## Important Formulas

- **Inclusion-Exclusion**: |A ∪ B| = |A| + |B| - |A ∩ B|
- **Power Set Size**: |P(A)| = 2^n where n = |A|
- **De Morgan's Laws**:
  - (A ∪ B)' = A' ∩ B'
  - (A ∩ B)' = A' ∪ B'

## Properties

| Property | Union | Intersection |
|----------|-------|--------------|
| Commutative | A ∪ B = B ∪ A | A ∩ B = B ∩ A |
| Associative | (A ∪ B) ∪ C = A ∪ (B ∪ C) | (A ∩ B) ∩ C = A ∩ (B ∩ C) |
| Identity | A ∪ ∅ = A | A ∩ U = A |
| Idempotent | A ∪ A = A | A ∩ A = A |
| Distributive | A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) | A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) |

## Previous Year Questions

> **UGC-NET Dec 2023**: If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find |P(A ∩ B)|.
>
> **Solution**: A ∩ B = {3, 4}, so |A ∩ B| = 2, therefore |P(A ∩ B)| = 2² = **4**

---

*Add your own notes below:*
