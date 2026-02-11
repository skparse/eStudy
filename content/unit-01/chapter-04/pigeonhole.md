---
title: Pigeonhole Principle
lastUpdated: 2024-02-10
---

# Pigeonhole Principle

## Introduction

The **Pigeonhole Principle** is one of the most powerful yet simple counting arguments in combinatorics. Despite its simplicity, it can prove surprisingly deep results.

## Basic Pigeonhole Principle

### Statement

> If n + 1 or more objects (pigeons) are placed into n boxes (pigeonholes), then at least one box contains two or more objects.

### Formal Statement

If f: A -> B is a function where |A| > |B|, then f is not injective (not one-to-one).

### Visual Representation

```
5 pigeons into 4 holes:

Pigeons: P1  P2  P3  P4  P5
          \   |   |   |   /
           \  |   |   |  /
            \ |   |   | /
             \|   |   |/
Holes:     [ H1 ][ H2 ][ H3 ][ H4 ]

At least one hole MUST contain >= 2 pigeons!
```

## Generalized Pigeonhole Principle

### Statement

> If n objects are placed into k boxes, then at least one box contains ceil(n/k) objects.

Where ceil(x) is the ceiling function (smallest integer >= x).

### Formula

If n pigeons are distributed among k pigeonholes:
- **Minimum in fullest box**: ceil(n/k)
- **Maximum in emptiest box**: floor(n/k)

### Examples

| Pigeons (n) | Holes (k) | Min in one hole |
|-------------|-----------|-----------------|
| 10 | 3 | ceil(10/3) = 4 |
| 25 | 8 | ceil(25/8) = 4 |
| 100 | 12 | ceil(100/12) = 9 |

## Classic Applications

### Example 1: Birthday Problem (Simplified)

**Statement:** In any group of 367 people, at least two share a birthday.

**Proof:**
- Pigeons: 367 people
- Holes: 366 possible birthdays (including Feb 29)
- Since 367 > 366, at least two people share a birthday.

### Example 2: Handshakes

**Statement:** In any party of n >= 2 people, at least two people have shaken the same number of hands.

**Proof:**
- Possible handshakes per person: 0, 1, 2, ..., n-1 (n values)
- But 0 and n-1 cannot both occur (if someone shook all hands, no one shook 0)
- So only n-1 possible values for n people
- By pigeonhole, two people have the same count.

### Example 3: Integers and Divisibility

**Statement:** Among any n+1 integers from {1, 2, ..., 2n}, two must be consecutive.

**Proof:**
- Create n pairs: (1,2), (3,4), ..., (2n-1, 2n)
- Pigeons: n+1 integers
- Holes: n pairs
- At least two integers fall in the same pair -> they are consecutive.

### Example 4: Subset Sum

**Statement:** Among any n+1 integers, there exist two whose difference is divisible by n.

**Proof:**
- Remainders when divided by n: 0, 1, 2, ..., n-1 (n possible values)
- Pigeons: n+1 integers
- Holes: n remainder classes
- Two integers have same remainder -> their difference is divisible by n.

## Advanced Applications

### Example 5: Points in a Square

**Statement:** If 5 points are placed in a unit square, at least two are within sqrt(2)/2 of each other.

```
Divide unit square into 4 regions:

+-------+-------+
|       |       |
|  1/2  |  1/2  |
|       |       |
+-------+-------+
|       |       |
|       |       |
|       |       |
+-------+-------+

Diagonal of small square = sqrt((1/2)^2 + (1/2)^2) = sqrt(2)/2
```

**Proof:**
- Pigeons: 5 points
- Holes: 4 small squares
- Two points in same small square -> distance <= sqrt(2)/2

### Example 6: Monotonic Subsequence

**Statement:** Any sequence of n^2 + 1 distinct numbers contains a monotonic subsequence of length n + 1.

**Proof:** (Erdos-Szekeres Theorem)
- If no increasing subsequence of length n+1, each element belongs to an increasing subsequence of length 1 to n.
- By pigeonhole, n+1 elements share the same max increasing subsequence length.
- These form a decreasing subsequence of length n+1.

## Pigeonhole Principle Variants

### Strong Form

> If the average number of pigeons per hole is greater than k, then some hole contains at least k+1 pigeons.

### Probabilistic Form

> If n items are randomly placed into k boxes, the probability that some box has 2+ items approaches 1 as n increases.

## Problem-Solving Strategy

### Step-by-Step Approach

1. **Identify the pigeons** - What objects are being distributed?
2. **Identify the holes** - What categories/boxes receive them?
3. **Count carefully** - Ensure pigeons > holes (or use generalized form)
4. **State the conclusion** - At least one hole has >= ceil(n/k) pigeons

### Common Pigeonhole Setups

| Pigeons | Holes | Conclusion |
|---------|-------|------------|
| n+1 integers | n remainder classes | Two have same remainder mod n |
| 5 points in square | 4 sub-squares | Two points close together |
| 13 people | 12 months | Two share birth month |
| 27 words | 26 letters | Two start with same letter |

## Quick Reference Table

| Scenario | Pigeons | Holes | Result |
|----------|---------|-------|--------|
| People, birthdays | n people | 366 days | If n > 366, shared birthday |
| Numbers, mod k | n numbers | k classes | If n > k, same remainder |
| Points in region | n points | k sub-regions | If n > k, two in same region |
| Socks from drawer | n socks | k colors | ceil(n/k) same color |

## Exam Tips

1. **Recognize pigeonhole problems:**
   - "At least two..."
   - "Prove there exist..."
   - "Some must have..."

2. **Common pitfalls:**
   - Miscounting pigeons or holes
   - Forgetting to use ceiling function in generalized form
   - Not considering impossible combinations (like 0 and n-1 handshakes)

3. **Problem identification:**
   - If asked to prove existence without construction, consider pigeonhole
   - If numbers seem like n+1 into n, it is likely pigeonhole

4. **Ceiling function reminder:**
   - ceil(n/k) = floor((n-1)/k) + 1 = floor(n/k) + (1 if n mod k != 0 else 0)

5. **For generalized problems:**
   - First calculate ceil(n/k)
   - Then interpret what this means in context

6. **Typical exam question values:**
   - 367 people, 366 days
   - 13 people, 12 months
   - 27 students, 26 letters
   - n+1 integers mod n

## Practice Problem Patterns

**Type 1:** Direct application
"Prove that among any 8 integers, two have the same remainder mod 7"

**Type 2:** Geometric application
"n points in a region, prove two are close"

**Type 3:** Graph theory application
"Prove a graph with n vertices has two vertices of same degree"

**Type 4:** Number theory application
"Among any n+1 elements of {1,...,2n}, two are coprime"

**Type 5:** Calculation
"How many students needed to guarantee 5 have same birth month?"
Answer: 4*12 + 1 = 49 students
