---
title: Inclusion-Exclusion Principle
lastUpdated: 2024-02-10
---

# Inclusion-Exclusion Principle

## Introduction

The **Inclusion-Exclusion Principle** (PIE) is a counting technique used to find the cardinality of the union of sets. It corrects for overcounting that occurs when we simply add the sizes of overlapping sets.

## Basic Principle for Two Sets

### Formula

> |A U B| = |A| + |B| - |A ∩ B|

### Visual Explanation

```
     Set A              Set B
   +------+          +------+
   |      |          |      |
   |   +--+---+------+--+   |
   |   |  |   |      |  |   |
   |   |  | A ∩ B    |  |   |
   +---+--+---+------+--+---+
       |      |      |
       |  Counted    |
       |  TWICE if   |
       |  we just    |
       |  add A + B  |

Solution: Add A, Add B, Subtract intersection once
```

## General Inclusion-Exclusion Principle

### Formula for n Sets

|A_1 U A_2 U ... U A_n| =
  Sum of |A_i|
- Sum of |A_i ∩ A_j|
+ Sum of |A_i ∩ A_j ∩ A_k|
- ...
+ (-1)^(n+1) |A_1 ∩ A_2 ∩ ... ∩ A_n|

### Compact Notation

```
|U(i=1 to n) A_i| = Sum over non-empty S subset {1,...,n} of (-1)^(|S|+1) |∩(i in S) A_i|
```

### Three Sets Formula

|A U B U C| = |A| + |B| + |C|
            - |A ∩ B| - |A ∩ C| - |B ∩ C|
            + |A ∩ B ∩ C|

### Pattern

| Terms | Sign | Example (3 sets) |
|-------|------|------------------|
| Single sets | + | |A|, |B|, |C| |
| Pairs | - | |A∩B|, |A∩C|, |B∩C| |
| Triples | + | |A∩B∩C| |
| Quadruples | - | ... |

**Rule:** Odd intersections add, even intersections subtract.

## Applications

### Application 1: Counting with Restrictions

**Problem:** How many integers from 1 to 1000 are divisible by 2, 3, or 5?

**Solution:**
- A = divisible by 2: |A| = floor(1000/2) = 500
- B = divisible by 3: |B| = floor(1000/3) = 333
- C = divisible by 5: |C| = floor(1000/5) = 200
- |A∩B| = divisible by 6: floor(1000/6) = 166
- |A∩C| = divisible by 10: floor(1000/10) = 100
- |B∩C| = divisible by 15: floor(1000/15) = 66
- |A∩B∩C| = divisible by 30: floor(1000/30) = 33

|A U B U C| = 500 + 333 + 200 - 166 - 100 - 66 + 33 = **734**

### Application 2: Euler's Totient Function

**Euler's Totient phi(n)** = count of integers from 1 to n that are coprime to n.

Using inclusion-exclusion:
If n = p_1^(a_1) * p_2^(a_2) * ... * p_k^(a_k), then:

phi(n) = n * Product of (1 - 1/p_i) for all prime divisors p_i

**Example:** phi(12) where 12 = 2^2 * 3
phi(12) = 12 * (1 - 1/2) * (1 - 1/3) = 12 * (1/2) * (2/3) = 4

Numbers coprime to 12: {1, 5, 7, 11}

### Application 3: Derangements

A **derangement** is a permutation where no element appears in its original position.

**Formula:** D_n = n! * Sum from k=0 to n of (-1)^k / k!

**Approximation:** D_n ≈ n!/e

| n | D_n | Formula |
|---|-----|---------|
| 0 | 1 | (empty derangement) |
| 1 | 0 | |
| 2 | 1 | 2!(1 - 1 + 1/2) = 1 |
| 3 | 2 | 3!(1 - 1 + 1/2 - 1/6) = 2 |
| 4 | 9 | |
| 5 | 44 | |

**Recurrence:** D_n = (n-1)(D_(n-1) + D_(n-2))

### Application 4: Surjective Functions

**Count of surjective functions** from an n-element set to a k-element set:

S(n,k) = Sum from i=0 to k of (-1)^i * C(k,i) * (k-i)^n

This counts the number of onto functions.

## Complement Counting

Often it is easier to count the complement:

|Elements NOT in any set| = |Universal set| - |A_1 U A_2 U ... U A_n|

**Example:** How many integers from 1 to 100 are NOT divisible by 2, 3, or 5?
Answer = 100 - |divisible by 2, 3, or 5|

## Sieve Method

The inclusion-exclusion principle is also known as the **sieve method** or **sieve formula**.

```
Step 1: Start with everything
        [///////////////////////////]  Total = n

Step 2: Remove A_i's
        [///]   [///]   [///]         Subtract singles

Step 3: Add back A_i ∩ A_j's
        [+]       [+]                   Add pairs (removed twice)

Step 4: Remove A_i ∩ A_j ∩ A_k's
        [-]                             Subtract triples (added back too many)

... continue alternating
```

## Number of Terms

For n sets, inclusion-exclusion has:
- C(n,1) single set terms = n
- C(n,2) pair terms = n(n-1)/2
- ...
- Total terms = 2^n - 1

## Quick Reference

### Two Sets
|A U B| = |A| + |B| - |A ∩ B|

### Three Sets
|A U B U C| = |A| + |B| + |C| - |A∩B| - |A∩C| - |B∩C| + |A∩B∩C|

### Derangements
D_n = n! * [1 - 1/1! + 1/2! - 1/3! + ... + (-1)^n/n!]

### Euler's Totient
phi(n) = n * Product of (1 - 1/p) for each prime p dividing n

## Exam Tips

1. **Sign pattern:**
   - Odd number of sets in intersection: ADD (+)
   - Even number of sets in intersection: SUBTRACT (-)

2. **For divisibility problems:**
   - |multiples of a in {1,...,n}| = floor(n/a)
   - |multiples of a AND b| = |multiples of lcm(a,b)|

3. **Derangement formula memorization:**
   - D_n = n! * Sum of (-1)^k/k!
   - Or use: D_n ≈ n!/e (round to nearest integer)

4. **Common mistakes:**
   - Forgetting to alternate signs
   - Missing intersection terms
   - Using gcd instead of lcm for "multiples of both"

5. **Euler's totient shortcuts:**
   - phi(p) = p - 1 for prime p
   - phi(p^k) = p^k - p^(k-1) = p^(k-1)(p-1)
   - phi(mn) = phi(m)phi(n) if gcd(m,n) = 1

6. **Problem recognition:**
   - "How many satisfy at least one condition?" -> Union
   - "How many satisfy none?" -> Complement of union
   - "No element in original position" -> Derangement

## Common Exam Question Types

**Type 1:** Direct union calculation
"Find |A U B U C| given individual sizes and intersections"

**Type 2:** Divisibility counting
"How many integers in [1,n] are divisible by a, b, or c?"

**Type 3:** Coprime counting (Totient)
"Find phi(n)" or "How many integers < n are coprime to n?"

**Type 4:** Derangements
"In how many ways can n items be rearranged so none is in original position?"

**Type 5:** Complement problems
"How many integers in [1,n] are coprime to m?"
= n - |divisible by some prime factor of m|
