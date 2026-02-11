---
title: Mathematical Induction
lastUpdated: 2024-02-10
---

# Mathematical Induction

## Introduction

**Mathematical Induction** is a proof technique used to establish that a statement holds for all natural numbers. It is based on the well-ordering principle and is one of the most powerful methods in mathematics.

## Principle of Mathematical Induction (PMI)

### Statement

To prove P(n) is true for all n >= n_0, we need:

1. **Base Case**: Prove P(n_0) is true
2. **Inductive Step**: Prove that P(k) => P(k+1) for all k >= n_0

If both hold, then P(n) is true for all n >= n_0.

### Domino Analogy

```
    n_0     n_0+1    n_0+2    n_0+3    ...
    [D]  ->  [D]  ->  [D]  ->  [D]  -> ...
     |        |        |        |
   Base     Falls    Falls    Falls
   Case     because  because  because
  (push    previous previous previous
  first)    fell     fell     fell

Base case: First domino falls
Inductive step: Each domino knocks down the next
Result: ALL dominoes fall!
```

## Structure of an Induction Proof

### Template

```
Theorem: P(n) is true for all n >= n_0

Proof by Mathematical Induction:

Base Case: [Verify P(n_0)]
    Show that P(n_0) holds by direct calculation.

Inductive Hypothesis: [Assume P(k)]
    Assume P(k) is true for some arbitrary k >= n_0.

Inductive Step: [Prove P(k+1)]
    Using the inductive hypothesis, prove P(k+1).

Conclusion:
    By the Principle of Mathematical Induction,
    P(n) is true for all n >= n_0.
```

## Examples

### Example 1: Sum of First n Natural Numbers

**Prove:** 1 + 2 + 3 + ... + n = n(n+1)/2 for all n >= 1

**Base Case (n = 1):**
- LHS = 1
- RHS = 1(1+1)/2 = 1
- LHS = RHS. Base case holds.

**Inductive Hypothesis:**
Assume 1 + 2 + ... + k = k(k+1)/2 for some k >= 1

**Inductive Step (prove for k+1):**
1 + 2 + ... + k + (k+1)
= [1 + 2 + ... + k] + (k+1)
= k(k+1)/2 + (k+1)         [by IH]
= (k+1)[k/2 + 1]
= (k+1)(k+2)/2
= (k+1)((k+1)+1)/2

This is exactly the formula with n = k+1.

### Example 2: Sum of Squares

**Prove:** 1^2 + 2^2 + ... + n^2 = n(n+1)(2n+1)/6

**Base Case (n = 1):**
- LHS = 1
- RHS = 1(2)(3)/6 = 1

**Inductive Step:**
Assume formula holds for k. For k+1:
Sum = k(k+1)(2k+1)/6 + (k+1)^2
    = (k+1)[k(2k+1)/6 + (k+1)]
    = (k+1)[k(2k+1) + 6(k+1)]/6
    = (k+1)[2k^2 + k + 6k + 6]/6
    = (k+1)[2k^2 + 7k + 6]/6
    = (k+1)(k+2)(2k+3)/6

### Example 3: Divisibility

**Prove:** 6 | (n^3 - n) for all n >= 0

**Base Case (n = 0):**
0^3 - 0 = 0, and 6 | 0.

**Inductive Step:**
Assume 6 | (k^3 - k).

(k+1)^3 - (k+1)
= k^3 + 3k^2 + 3k + 1 - k - 1
= (k^3 - k) + 3k^2 + 3k
= (k^3 - k) + 3k(k + 1)

Now:
- 6 | (k^3 - k) by IH
- 6 | 3k(k+1) because k(k+1) is always even, so 3k(k+1) is divisible by 6

Therefore, 6 | [(k+1)^3 - (k+1)].

### Example 4: Inequality

**Prove:** 2^n > n for all n >= 1

**Base Case (n = 1):**
2^1 = 2 > 1.

**Inductive Step:**
Assume 2^k > k for some k >= 1.

2^(k+1) = 2 * 2^k
        > 2 * k        [by IH]
        = k + k
        >= k + 1       [since k >= 1]

## Strong Induction

### Statement

To prove P(n) for all n >= n_0:

1. **Base Case**: Prove P(n_0)
2. **Strong Inductive Step**: Prove that [P(n_0) AND P(n_0+1) AND ... AND P(k)] => P(k+1)

### When to Use Strong Induction

- When P(k+1) depends on multiple previous cases, not just P(k)
- Problems involving Fibonacci-like recurrences
- Problems about binary representations
- Optimal substructure problems

### Example: Fundamental Theorem of Arithmetic

**Prove:** Every integer n >= 2 can be expressed as a product of primes.

**Base Case (n = 2):**
2 is prime, so it is a product of primes (itself).

**Strong Inductive Step:**
Assume every integer from 2 to k can be expressed as a product of primes.

For k+1:
- If k+1 is prime, we are done.
- If k+1 is composite, then k+1 = a * b where 2 <= a, b < k+1
- By strong IH, both a and b are products of primes
- Therefore, k+1 = a * b is also a product of primes.

## Well-Ordering Principle

### Statement

Every non-empty subset of natural numbers has a least element.

### Relation to Induction

The Well-Ordering Principle is **logically equivalent** to the Principle of Mathematical Induction.

### Proof by Contradiction Using Well-Ordering

To prove P(n) for all n:
1. Assume the set S = {n : P(n) is false} is non-empty
2. By well-ordering, S has a least element m
3. Show this leads to a contradiction

## Structural Induction

For proving properties about recursively defined structures:

1. **Base**: Prove for base elements
2. **Inductive**: If property holds for components, prove it holds for the constructed structure

Used for: trees, lists, expressions, grammars

## Common Formulas to Prove by Induction

| Formula | Expression |
|---------|------------|
| Sum of n integers | n(n+1)/2 |
| Sum of squares | n(n+1)(2n+1)/6 |
| Sum of cubes | [n(n+1)/2]^2 |
| Geometric series | (r^(n+1) - 1)/(r - 1) |
| Bernoulli's inequality | (1+x)^n >= 1+nx for x >= -1 |

## Exam Tips

1. **Base case matters:**
   - Always verify the base case explicitly
   - Some problems may need multiple base cases

2. **Inductive hypothesis:**
   - Clearly state "Assume P(k) for some k >= n_0"
   - This is what you USE in the inductive step

3. **Inductive step strategy:**
   - Express P(k+1) in terms that include P(k)
   - Apply the inductive hypothesis
   - Simplify to get the desired form

4. **Common mistakes:**
   - Skipping base case
   - Not clearly stating the inductive hypothesis
   - Proving P(k) => P(k) instead of P(k) => P(k+1)
   - Circular reasoning

5. **When to use Strong Induction:**
   - Recurrences like Fibonacci
   - When k+1 case depends on multiple prior cases
   - Divisibility by composite numbers

6. **Remember:**
   - Induction proves FOR ALL n, not just specific values
   - The base case n_0 can be any integer, not just 0 or 1

## Problem-Solving Patterns

**Type 1:** Summation formulas
"Prove Sum from i=1 to n of f(i) = g(n)"

**Type 2:** Divisibility
"Prove n | f(n) for all n >= n_0"

**Type 3:** Inequalities
"Prove f(n) > g(n) for all n >= n_0"

**Type 4:** Recursive sequences
"Given recurrence, prove closed form"

**Type 5:** Structural properties
"Prove property of recursively defined objects"

## Comparison of Induction Types

| Aspect | Simple Induction | Strong Induction |
|--------|------------------|------------------|
| Hypothesis | P(k) | P(n_0), P(n_0+1), ..., P(k) |
| Use case | P(k+1) depends only on P(k) | P(k+1) depends on multiple prior cases |
| Power | Equivalent | Equivalent |
| Common in | Sums, products | Prime factorization, Fibonacci |
