---
title: Comparison Trees
lastUpdated: 2024-01-15
---

# Comparison Trees (Decision Trees)

## Definition

A **Comparison Tree** (also called **Decision Tree**) is a binary tree that models the execution of a comparison-based algorithm. Each internal node represents a comparison between elements, and each leaf represents a possible outcome of the algorithm.

```
Comparison Tree for sorting 3 elements (a, b, c):

                    a:b?
                   /    \
                 a<b    a>b
                /          \
             a:c?          a:c?
            /    \        /    \
          a<c   a>c     a<c   a>c
          /       \     /       \
        b:c?     b:c? b:c?     b:c?
        / \      / \  / \      / \
      abc acb  cab bac bca   cba

Each leaf = one possible ordering
Total leaves = 3! = 6 (all permutations)
```

## Purpose of Comparison Trees

1. **Model Algorithm Execution**: Represent all possible paths through comparison-based algorithms
2. **Prove Lower Bounds**: Establish minimum comparisons needed
3. **Analyze Complexity**: Determine best, worst, and average cases
4. **Understand Optimality**: Prove certain algorithms are optimal

## Structure

```
Internal Node: Represents a comparison (a < b?)
               /                              \
           Yes (a < b)                    No (a >= b)

Leaf Node: Represents an outcome (sorted order, element found, etc.)

Properties:
- Binary tree (each comparison has 2 outcomes)
- Height = maximum comparisons in worst case
- Number of leaves >= number of possible outcomes
```

## Lower Bound for Comparison-Based Sorting

### Theorem

Any comparison-based sorting algorithm must perform at least **Omega(n log n)** comparisons in the worst case.

### Proof

```
Given: n elements to sort
Possible outcomes: n! (all permutations)
Minimum leaves in comparison tree: n!

For a binary tree with L leaves:
Height h >= ceil(log2(L))

Therefore:
h >= ceil(log2(n!))

Using Stirling's approximation:
n! ~ sqrt(2*pi*n) * (n/e)^n

log2(n!) = n*log2(n) - n*log2(e) + O(log n)
         = n*log2(n) - 1.44n + O(log n)
         = Theta(n log n)

Lower Bound: Omega(n log n) comparisons
```

### Visual Proof

```
For n = 3:
Leaves needed: 3! = 6
Minimum height: ceil(log2(6)) = ceil(2.58) = 3

Optimal tree (height 3):
                    a:b?
                   /    \
                a:c?    a:c?
               /   \    /   \
             b:c? (acb) b:c? (bac)
            /   \      /   \
         (abc) (bac) (bca) (cba)

3 comparisons suffice for 3 elements
```

## Lower Bound for Comparison-Based Searching

### Binary Search is Optimal

```
Given: Sorted array of n elements
Possible outcomes: n+1 (element at position 0,1,...,n-1, or not found)

Minimum comparisons = ceil(log2(n+1))

For n = 7:
Leaves needed: 8
Height: ceil(log2(8)) = 3

Binary search: 3 comparisons maximum
Therefore, binary search is OPTIMAL
```

### Comparison Tree for Binary Search

```
Search in [1, 2, 3, 4, 5, 6, 7]

                    x:4?
                   /    \
                x<4     x>4
                /          \
             x:2?          x:6?
            /    \        /    \
          x<2   x>2     x<6   x>6
          /       \     /       \
        x:1?     x:3? x:5?     x:7?
        / \      / \  / \      / \
       <1 =1   =2 =3 =5 =6   =6 =7
       (not    (found) (found) (not
       found)               found at >7)

Height = 3 = ceil(log2(8))
```

## Lower Bound for Finding Maximum

### Problem

Find the maximum element in an array of n elements.

### Analysis

```
Any algorithm must compare each element at least once
(otherwise, an uncomapred element could be maximum)

Lower bound: n - 1 comparisons

Proof:
- Consider tournament analogy
- Maximum must "beat" all other elements
- Each element except max loses at least once
- n - 1 elements must lose
- n - 1 comparisons needed

Simple max algorithm achieves this: OPTIMAL
```

## Lower Bound for Finding Both Max and Min

### Naive Approach

```
2(n - 1) comparisons:
- n - 1 to find maximum
- n - 1 to find minimum
```

### Optimal Approach

```
ceil(3n/2) - 2 comparisons using pairs:

Algorithm:
1. Compare elements in pairs: (n/2 comparisons)
2. Find max among winners: (n/2 - 1 comparisons)
3. Find min among losers: (n/2 - 1 comparisons)

Total: n/2 + (n/2 - 1) + (n/2 - 1) = 3n/2 - 2

For n = 8:
Naive: 2(7) = 14
Optimal: 3(8)/2 - 2 = 10
```

### Proof of Lower Bound

```
Information-theoretic argument:

Define:
- W = elements that could be maximum (winners)
- L = elements that could be minimum (losers)

Initially: All n elements in W and L
Finally: 1 element in W (max), 1 in L (min)

Need to remove:
- (n-1) elements from W
- (n-1) elements from L
- Total: 2(n-1) = 2n - 2 "removals"

Each comparison removes at most:
- 2 elements (if comparing fresh elements)
- 1 element (otherwise)

First n/2 comparisons can each remove 2
Remaining comparisons remove 1 each

Minimum comparisons:
n/2 + (2n - 2 - n) = n/2 + n - 2 = 3n/2 - 2
```

## Lower Bound for Merging Two Sorted Lists

### Problem

Merge two sorted lists of sizes m and n.

### Lower Bound

```
Minimum comparisons: m + n - 1

Proof by adversary argument:
- Final merged list has m + n elements
- Each element's position relative to others must be determined
- In worst case, elements interleave completely
- Need m + n - 1 comparisons

Example: Merge [1, 3, 5] and [2, 4, 6]
Interleaved: 1 < 2 < 3 < 4 < 5 < 6
Comparisons: 1:2, 2:3, 3:4, 4:5, 5:6 = 5 = 3 + 3 - 1
```

## Adversary Arguments

An **adversary** is an entity that answers comparisons in a way that maximizes the algorithm's work.

```
Strategy: Be consistent but force maximum work

Example: Find maximum in [a, b, c, d]

Adversary maintains:
- Elements that could be maximum
- Answers to force all possibilities

Algorithm asks: a < b?
Adversary: If both could be max, answer to keep both viable
           Eventually must give consistent answers

Result: Algorithm forced to make maximum comparisons
```

## Decision Tree for Selection (Finding k-th Smallest)

### Problem

Find the k-th smallest element in n elements.

### Lower Bound

```
Leaves needed >= C(n, k) * k! * (n-k)!
              = n! / (k! * (n-k)!) * k! * (n-k)!
              = n!

Wait, this suggests Omega(n log n)...

But selection can be done in O(n)!
This shows comparison trees don't always give tight bounds.

Actually: For selection, lower bound = n - 1
(Every element must be compared at least once)
```

## Important Decision Tree Results

| Problem | Lower Bound | Optimal Algorithm |
|---------|-------------|-------------------|
| Sorting n elements | Omega(n log n) | Merge Sort, Heap Sort |
| Binary Search | Omega(log n) | Binary Search |
| Finding Max | n - 1 | Linear Scan |
| Finding Max and Min | ceil(3n/2) - 2 | Pair comparison |
| Merging two sorted lists | m + n - 1 | Merge procedure |

## Non-Comparison Sorting

```
Lower bound Omega(n log n) applies ONLY to comparison-based sorts!

Counter-examples (non-comparison based):
- Counting Sort: O(n + k), k = range
- Radix Sort: O(d * (n + k)), d = digits
- Bucket Sort: O(n) average

These exploit additional properties beyond comparisons.
```

## Example: Sorting Network Lower Bound

```
Sorting networks use comparison-exchange operations.

For n = 4, optimal network has 5 comparisons:

Input:  a  b  c  d
        |  |  |  |
        +--+  +--+   Compare (a,b), (c,d)
        |  |  |  |
        +-----+      Compare (a,c)
        |  |  |  |
        |  +--+  |   Compare (b,c)
        |  |  |  |
           +--+      Compare (b,d)

Output: sorted (min to max)

Lower bound: ceil(log2(4!)) = 5
Network achieves: 5
Optimal!
```

## Complexity Analysis

| Analysis Type | Method | Result |
|---------------|--------|--------|
| Upper Bound | Algorithm design | O(f(n)) |
| Lower Bound | Decision tree | Omega(g(n)) |
| Tight Bound | When O = Omega | Theta(h(n)) |

## Important Points

> **Decision trees model comparison-based algorithms**

> **Leaves represent possible outcomes**

> **Height = worst-case comparisons**

> **Sorting lower bound: Omega(n log n)**

> **Searching lower bound: Omega(log n)**

> **Lower bounds apply only to comparison-based algorithms**

> **Non-comparison algorithms can beat these bounds**

## Previous Year Questions

> **UGC-NET June 2023**: What is the minimum number of comparisons needed to sort n elements using comparison-based sorting?
>
> **Solution**: **Omega(n log n)** comparisons, as proven by the decision tree model with n! leaves.

> **UGC-NET Dec 2022**: Why can counting sort achieve O(n) complexity for sorting?
>
> **Solution**: Counting sort is **not comparison-based**; it uses element values directly as indices, bypassing the Omega(n log n) lower bound.

> **UGC-NET June 2022**: What is the minimum number of comparisons to find the maximum element in an array of n elements?
>
> **Solution**: **n - 1** comparisons. Each element except the maximum must "lose" at least one comparison.

> **UGC-NET Dec 2021**: In a comparison tree for sorting, what do the leaves represent?
>
> **Solution**: Each leaf represents a **possible permutation** (sorted order) of the input elements. For n elements, there are n! leaves.

---

*Add your own notes below:*
