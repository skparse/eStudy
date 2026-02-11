---
title: Functions
lastUpdated: 2024-01-15
---

# Functions

## Definition

A **function** f from set A to set B (written f: A -> B) is a relation where every element in A is associated with exactly one element in B.

- **Domain:** Set A (input set)
- **Codomain:** Set B (possible output set)
- **Range:** Actual outputs = {f(a) | a in A} (subset of codomain)

```
Domain A          Codomain B
+-----+           +-----+
|  1  |---------->|  a  |
|  2  |---------->|  b  |
|  3  |---------->|  c  |
+-----+     f     |  d  |  <- not in range
                  +-----+
```

## Function vs Relation

| Criterion | Relation | Function |
|-----------|----------|----------|
| Definition | Subset of A x B | Special relation |
| Mapping | Any to any | Each input to exactly one output |
| Vertical Line Test | May fail | Always passes |

## Types of Functions

### 1. Injective (One-to-One)
Different inputs give different outputs: f(a) = f(b) implies a = b

```
  A           B
+---+       +---+
| 1 |------>| a |
| 2 |------>| b |
| 3 |------>| c |
+---+       | d |
            +---+
Each element in B has at most one arrow
```

### 2. Surjective (Onto)
Every element in B is mapped to: Range = Codomain

```
  A           B
+---+       +---+
| 1 |------>| a |
| 2 |--+--->| b |
| 3 |--+    +---+
+---+
Every element in B has at least one arrow
```

### 3. Bijective (One-to-One and Onto)
Both injective and surjective: Perfect pairing

```
  A           B
+---+       +---+
| 1 |------>| a |
| 2 |------>| b |
| 3 |------>| c |
+---+       +---+
Every element in B has exactly one arrow
```

## Quick Reference Table

| Type | Each in A maps to | Each in B receives |
|------|-------------------|-------------------|
| Function | Exactly 1 in B | 0 or more |
| Injective | Exactly 1 (unique) in B | At most 1 |
| Surjective | At least 1 in B | At least 1 |
| Bijective | Exactly 1 in B | Exactly 1 |

## Counting Functions

Let |A| = m and |B| = n

| Function Type | Count | Condition |
|--------------|-------|-----------|
| Total functions | n^m | Always |
| Injective | n!/(n-m)! = P(n,m) | m <= n |
| Surjective | n! * S(m,n) | m >= n |
| Bijective | n! | m = n |

Where S(m,n) is Stirling number of the second kind.

**Examples:** A = {1, 2}, B = {a, b, c}
- Total functions: 3^2 = 9
- Injective: P(3,2) = 3!/1! = 6

## Composition of Functions

For f: A -> B and g: B -> C, the composition g o f: A -> C is:
```
(g o f)(x) = g(f(x))
```

```
    f           g
A -----> B -----> C
    \           /
     \---------/
       g o f
```

**Properties:**
- Associative: h o (g o f) = (h o g) o f
- NOT commutative: g o f != f o g (generally)
- If f and g are injective, so is g o f
- If f and g are surjective, so is g o f
- If f and g are bijective, so is g o f

## Inverse Functions

For bijective f: A -> B, the inverse f^(-1): B -> A exists where:
```
f^(-1)(f(a)) = a  and  f(f^(-1)(b)) = b
```

**Properties:**
- Only bijective functions have inverses
- (f^(-1))^(-1) = f
- (g o f)^(-1) = f^(-1) o g^(-1)

## Identity Function

The identity function I_A: A -> A where I_A(a) = a for all a.

**Properties:**
- f o I_A = f
- I_A o f = f
- f o f^(-1) = I_B
- f^(-1) o f = I_A

## Special Functions

### Floor Function (Greatest Integer)
```
floor(x) = [x] = largest integer <= x

floor(3.7) = 3
floor(-2.3) = -3
floor(5) = 5
```

### Ceiling Function
```
ceil(x) = smallest integer >= x

ceil(3.2) = 4
ceil(-2.7) = -2
ceil(5) = 5
```

### Properties
```
floor(x) <= x < floor(x) + 1
ceil(x) - 1 < x <= ceil(x)
floor(-x) = -ceil(x)
ceil(-x) = -floor(x)
```

## Important Formulas

### Pigeonhole Principle
If n items are put into m containers with n > m, at least one container has more than one item.

**Generalized:** If n items in m containers, some container has at least ceil(n/m) items.

### Counting Surjections (Inclusion-Exclusion)
Number of surjections from m-set to n-set:
```
Sum from k=0 to n of: (-1)^k * C(n,k) * (n-k)^m
```

### Stirling Numbers of Second Kind S(n,k)
Number of ways to partition n elements into k non-empty subsets:
```
S(n,k) = k*S(n-1,k) + S(n-1,k-1)
S(n,1) = S(n,n) = 1
```

## Function Growth (Asymptotic Notation)

| Notation | Meaning | Intuition |
|----------|---------|-----------|
| O(g(n)) | f(n) <= c*g(n) | Upper bound |
| Omega(g(n)) | f(n) >= c*g(n) | Lower bound |
| Theta(g(n)) | c1*g(n) <= f(n) <= c2*g(n) | Tight bound |

**Common Growth Rates:**
```
1 < log n < sqrt(n) < n < n log n < n^2 < n^3 < 2^n < n!
```

## Exam Tips

1. **To check if function:** Verify every domain element has exactly one image
2. **Injective test:** If f(a) = f(b), can you prove a = b?
3. **Surjective test:** For any y in codomain, can you find x such that f(x) = y?
4. **Counting problems:** Remember the formulas for different function types
5. **Composition:** Apply inner function first, then outer
6. **Floor/Ceiling:** Be careful with negative numbers

## Practice Problems

> **Problem 1:** How many bijections exist from A = {1,2,3,4} to B = {a,b,c,d}?
>
> **Solution:** Number of bijections = 4! = 24

> **Problem 2:** f: R -> R where f(x) = 2x + 3. Is f bijective?
>
> **Solution:**
> - Injective: f(a) = f(b) => 2a+3 = 2b+3 => a = b (Yes)
> - Surjective: For any y, x = (y-3)/2 exists (Yes)
> - **Answer:** Yes, f is bijective

> **Problem 3:** Find floor(-3.5) and ceil(-3.5).
>
> **Solution:**
> - floor(-3.5) = -4 (largest integer <= -3.5)
> - ceil(-3.5) = -3 (smallest integer >= -3.5)

---

*Add your own notes below:*
