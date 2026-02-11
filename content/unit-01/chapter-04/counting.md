---
title: Counting Principles
lastUpdated: 2024-01-15
---

# Counting Principles

## Fundamental Counting Principles

### 1. Addition Principle (Sum Rule)
If task A can be done in m ways and task B can be done in n ways, and they cannot be done simultaneously, then A OR B can be done in **m + n** ways.

```
Example: Choosing a book from 5 math books OR 3 physics books
Total ways = 5 + 3 = 8
```

### 2. Multiplication Principle (Product Rule)
If task A can be done in m ways and task B can be done in n ways, then A AND B can be done in **m x n** ways.

```
Example: Choosing an outfit from 4 shirts AND 3 pants
Total ways = 4 x 3 = 12
```

## Permutations

A **permutation** is an arrangement of objects where **order matters**.

### Permutations of n Distinct Objects
Number of ways to arrange n distinct objects:
```
P(n) = n! = n x (n-1) x (n-2) x ... x 2 x 1
```

### Permutations of r Objects from n (nPr)
```
P(n, r) = n!/(n-r)!
```

**Example:** Arrange 3 letters from {A, B, C, D, E}
```
P(5, 3) = 5!/2! = 5 x 4 x 3 = 60
```

### Permutations with Repetition
If n objects have n1 identical of type 1, n2 of type 2, ..., nk of type k:
```
P = n!/(n1! x n2! x ... x nk!)
```

**Example:** Arrangements of "MISSISSIPPI"
```
Total letters = 11 (M=1, I=4, S=4, P=2)
P = 11!/(1! x 4! x 4! x 2!) = 34,650
```

### Circular Permutations
Arrangements in a circle:
```
P = (n-1)!
```

**If clockwise and anticlockwise are same:**
```
P = (n-1)!/2
```

## Combinations

A **combination** is a selection of objects where **order does not matter**.

### Combinations of r from n (nCr)
```
C(n, r) = n!/(r! x (n-r)!) = (n r) = "n choose r"
```

**Example:** Select 3 students from 5
```
C(5, 3) = 5!/(3! x 2!) = 10
```

### Key Formula
```
C(n, r) = P(n, r)/r!
```

## Permutation vs Combination

| Aspect | Permutation | Combination |
|--------|-------------|-------------|
| Order | Matters | Does not matter |
| Formula | n!/(n-r)! | n!/(r!(n-r)!) |
| Example | Arrange 3 books on shelf | Select 3 books to read |
| P(5,3) vs C(5,3) | 60 | 10 |

## Properties of Combinations

| Property | Formula |
|----------|---------|
| Symmetry | C(n, r) = C(n, n-r) |
| Sum | C(n, 0) + C(n, 1) + ... + C(n, n) = 2^n |
| Pascal's Identity | C(n, r) = C(n-1, r-1) + C(n-1, r) |
| Vandermonde's | C(m+n, r) = Sum of C(m, k)*C(n, r-k) |

## Pascal's Triangle

```
              1           n=0
            1   1         n=1
          1   2   1       n=2
        1   3   3   1     n=3
      1   4   6   4   1   n=4
    1   5  10  10   5   1 n=5
```

Each entry = sum of two entries above it.

## Binomial Theorem

```
(a + b)^n = Sum from k=0 to n of C(n,k) * a^(n-k) * b^k
```

**Expansion:**
```
(a + b)^3 = C(3,0)a^3 + C(3,1)a^2b + C(3,2)ab^2 + C(3,3)b^3
          = a^3 + 3a^2b + 3ab^2 + b^3
```

### Special Cases
```
(1 + x)^n = C(n,0) + C(n,1)x + C(n,2)x^2 + ... + C(n,n)x^n

Put x = 1: 2^n = C(n,0) + C(n,1) + ... + C(n,n)
Put x = -1: 0 = C(n,0) - C(n,1) + C(n,2) - ...
```

## Multinomial Theorem

```
(x1 + x2 + ... + xk)^n = Sum of (n!/(n1!n2!...nk!)) * x1^n1 * x2^n2 * ... * xk^nk

where n1 + n2 + ... + nk = n
```

## Counting with Constraints

### Inclusion-Exclusion Principle
```
|A U B| = |A| + |B| - |A ∩ B|
|A U B U C| = |A| + |B| + |C| - |A∩B| - |B∩C| - |A∩C| + |A∩B∩C|
```

**General form:**
```
|A1 U A2 U ... U An| = Sum|Ai| - Sum|Ai ∩ Aj| + Sum|Ai ∩ Aj ∩ Ak| - ...
```

### Derangements
A **derangement** is a permutation with no element in its original position.

```
D(n) = n! * Sum from i=0 to n of ((-1)^i / i!)
     = n! * (1 - 1/1! + 1/2! - 1/3! + ... + (-1)^n/n!)
```

**First few values:**
```
D(1) = 0
D(2) = 1
D(3) = 2
D(4) = 9
D(5) = 44
```

**Approximate:** D(n) is approximately n!/e

## Pigeonhole Principle

### Basic Form
If n items are put into m containers with n > m, at least one container has more than one item.

### Generalized Form
If n items in m containers, some container has at least ceil(n/m) items.

**Example:** In any group of 13 people, at least 2 share a birth month.
```
ceil(13/12) = 2
```

## Counting Distributions

### Distributing n Identical Items into r Distinct Boxes

```
"Stars and Bars" formula:
C(n + r - 1, r - 1) = C(n + r - 1, n)
```

**Example:** Distribute 10 identical balls into 3 distinct boxes.
```
C(10 + 3 - 1, 3 - 1) = C(12, 2) = 66 ways
```

### Distributing n Distinct Items into r Distinct Boxes
```
r^n ways
```

### Each Box Gets at Least One (Surjections)
```
r! * S(n, r)   where S(n, r) is Stirling number of second kind
```

## Summary Table

| Problem Type | Formula |
|--------------|---------|
| Arrangements of n items | n! |
| Select r from n (order matters) | P(n,r) = n!/(n-r)! |
| Select r from n (order doesn't matter) | C(n,r) = n!/(r!(n-r)!) |
| Arrangements with repetition | n!/(n1!n2!...nk!) |
| Circular arrangements | (n-1)! |
| Distribute n identical to r distinct | C(n+r-1, r-1) |
| Distribute n distinct to r distinct | r^n |
| Derangements | n!(1-1/1!+1/2!-...) |

## Exam Tips

1. **Order matters?** Permutation. Otherwise, Combination.
2. **Identical objects?** Use "stars and bars" or adjust factorial.
3. **At least one constraint?** Use complement: Total - None
4. **Exactly k?** Direct count or inclusion-exclusion
5. **Circular?** Divide by n or use (n-1)!
6. **With repetition?** Divide by factorial of repetitions

## Practice Problems

> **Problem 1:** How many 4-digit numbers can be formed using {1,2,3,4,5} with no repetition?
>
> **Solution:** P(5, 4) = 5!/1! = 5 x 4 x 3 x 2 = **120**

> **Problem 2:** Select a committee of 3 from 5 men and 4 women with at least 1 woman.
>
> **Solution:**
> Total - All men = C(9,3) - C(5,3)
> = 84 - 10 = **74 ways**

> **Problem 3:** How many ways to distribute 8 identical cookies to 3 children?
>
> **Solution:** Stars and bars: C(8+3-1, 3-1) = C(10, 2) = **45 ways**

> **Problem 4:** Find coefficient of x^3 in (1 + x)^7.
>
> **Solution:** C(7, 3) = 7!/(3!4!) = 35
> **Coefficient is 35**

---

*Add your own notes below:*
