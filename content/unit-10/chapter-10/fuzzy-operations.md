---
title: "Fuzzy Operations"
lastUpdated: "2024-02-10"
---

# Fuzzy Operations

## Introduction

**Fuzzy Operations** extend classical set operations (union, intersection, complement) to work with fuzzy sets. These operations are fundamental to fuzzy logic and fuzzy inference systems.

> **Key Principle**: Fuzzy operations generalize Boolean operations to continuous values in [0, 1].

## Basic Fuzzy Operations

### Standard Operations

```
Given fuzzy sets A and B on universe X:

COMPLEMENT (NOT):
muA'(x) = 1 - muA(x)

UNION (OR):
mu(A∪B)(x) = max(muA(x), muB(x))

INTERSECTION (AND):
mu(A∩B)(x) = min(muA(x), muB(x))


Visual Example:
Set A:        Set B:         A ∪ B (max):    A ∩ B (min):
   /\           /\              /\              .
  /  \         /  \            /  \            / \
 /    \       /    \          /    \          /   \
/      \     /      \        /  \/  \        .     .
   x=5         x=5              x=5            x=5

At x = 5:
muA(5) = 0.8
muB(5) = 0.5
mu(A∪B)(5) = max(0.8, 0.5) = 0.8
mu(A∩B)(5) = min(0.8, 0.5) = 0.5
muA'(5) = 1 - 0.8 = 0.2
```

### Numerical Example

```
Given:
A = {0.2/x1 + 0.7/x2 + 1.0/x3 + 0.5/x4}
B = {0.6/x1 + 0.3/x2 + 0.8/x3 + 0.9/x4}

Complement of A:
A' = {0.8/x1 + 0.3/x2 + 0.0/x3 + 0.5/x4}

Union A ∪ B (max):
A ∪ B = {0.6/x1 + 0.7/x2 + 1.0/x3 + 0.9/x4}

Calculation:
  x1: max(0.2, 0.6) = 0.6
  x2: max(0.7, 0.3) = 0.7
  x3: max(1.0, 0.8) = 1.0
  x4: max(0.5, 0.9) = 0.9

Intersection A ∩ B (min):
A ∩ B = {0.2/x1 + 0.3/x2 + 0.8/x3 + 0.5/x4}

Calculation:
  x1: min(0.2, 0.6) = 0.2
  x2: min(0.7, 0.3) = 0.3
  x3: min(1.0, 0.8) = 0.8
  x4: min(0.5, 0.9) = 0.5
```

## T-Norms and T-Conorms

### T-Norms (Triangular Norms)

```
T-Norm: Generalized AND operation
T: [0,1] x [0,1] -> [0,1]

Properties:
1. Boundary:      T(a, 1) = a
2. Commutativity: T(a, b) = T(b, a)
3. Associativity: T(a, T(b, c)) = T(T(a, b), c)
4. Monotonicity:  If a ≤ c, then T(a, b) ≤ T(c, b)

Common T-Norms:
+-------------------+------------------------+------------+
| Name              | Formula                | T(0.6,0.8) |
+-------------------+------------------------+------------+
| Minimum (Zadeh)   | min(a, b)              | 0.6        |
+-------------------+------------------------+------------+
| Algebraic Product | a * b                  | 0.48       |
+-------------------+------------------------+------------+
| Bounded Product   | max(0, a + b - 1)      | 0.4        |
| (Lukasiewicz)     |                        |            |
+-------------------+------------------------+------------+
| Drastic Product   | min(a,b) if max=1      | 0.0        |
|                   | 0 otherwise            |            |
+-------------------+------------------------+------------+
```

### T-Conorms (S-Norms)

```
T-Conorm (S-Norm): Generalized OR operation
S: [0,1] x [0,1] -> [0,1]

Properties:
1. Boundary:      S(a, 0) = a
2. Commutativity: S(a, b) = S(b, a)
3. Associativity: S(a, S(b, c)) = S(S(a, b), c)
4. Monotonicity:  If a ≤ c, then S(a, b) ≤ S(c, b)

Common T-Conorms:
+-------------------+------------------------+------------+
| Name              | Formula                | S(0.6,0.8) |
+-------------------+------------------------+------------+
| Maximum (Zadeh)   | max(a, b)              | 0.8        |
+-------------------+------------------------+------------+
| Algebraic Sum     | a + b - a*b            | 0.92       |
+-------------------+------------------------+------------+
| Bounded Sum       | min(1, a + b)          | 1.0        |
| (Lukasiewicz)     |                        |            |
+-------------------+------------------------+------------+
| Drastic Sum       | max(a,b) if min=0      | 1.0        |
|                   | 1 otherwise            |            |
+-------------------+------------------------+------------+
```

### Duality

```
T-Norm and T-Conorm Duality:

A T-norm and T-conorm are dual if:
S(a, b) = 1 - T(1-a, 1-b)

Dual Pairs:
+-------------------+-------------------+
| T-Norm            | Dual T-Conorm     |
+-------------------+-------------------+
| min(a, b)         | max(a, b)         |
+-------------------+-------------------+
| a * b             | a + b - a*b       |
+-------------------+-------------------+
| max(0, a+b-1)     | min(1, a+b)       |
+-------------------+-------------------+
```

## De Morgan's Laws in Fuzzy Logic

### Extended De Morgan's Laws

```
Classical De Morgan's Laws:
NOT(A AND B) = (NOT A) OR (NOT B)
NOT(A OR B) = (NOT A) AND (NOT B)

Fuzzy De Morgan's Laws (using standard operations):

1 - min(a, b) = max(1-a, 1-b)  ✓
1 - max(a, b) = min(1-a, 1-b)  ✓

Verification:
Let a = 0.3, b = 0.7

LHS: 1 - min(0.3, 0.7) = 1 - 0.3 = 0.7
RHS: max(1-0.3, 1-0.7) = max(0.7, 0.3) = 0.7  ✓

LHS: 1 - max(0.3, 0.7) = 1 - 0.7 = 0.3
RHS: min(1-0.3, 1-0.7) = min(0.7, 0.3) = 0.3  ✓
```

## Properties that DON'T Hold

### Law of Excluded Middle

```
Classical Logic:
A OR (NOT A) = TRUE (always)

Fuzzy Logic:
max(muA(x), 1 - muA(x)) may not equal 1

Example:
muA(x) = 0.6
max(0.6, 1-0.6) = max(0.6, 0.4) = 0.6 ≠ 1

This means fuzzy logic does NOT satisfy
the law of excluded middle.
```

### Law of Contradiction

```
Classical Logic:
A AND (NOT A) = FALSE (always)

Fuzzy Logic:
min(muA(x), 1 - muA(x)) may not equal 0

Example:
muA(x) = 0.6
min(0.6, 1-0.6) = min(0.6, 0.4) = 0.4 ≠ 0

This means fuzzy logic does NOT satisfy
the law of contradiction.
```

### Comparison Table

| Property | Classical | Fuzzy |
|----------|-----------|-------|
| A ∪ A' = Universe | Yes | No |
| A ∩ A' = Empty | Yes | No |
| Double Negation | Yes | Yes |
| De Morgan's Laws | Yes | Yes |
| Commutativity | Yes | Yes |
| Associativity | Yes | Yes |
| Distributivity | Yes | Yes |

## Fuzzy Relations

### Definition

```
Fuzzy Relation R on X × Y:

R = {((x, y), muR(x, y)) | x ∈ X, y ∈ Y}

Where muR: X × Y -> [0, 1]

Example: "x is much greater than y"
X = Y = {1, 2, 3, 4}

        y=1   y=2   y=3   y=4
      +-----+-----+-----+-----+
x=1   | 0.0 | 0.0 | 0.0 | 0.0 |
      +-----+-----+-----+-----+
x=2   | 0.5 | 0.0 | 0.0 | 0.0 |
      +-----+-----+-----+-----+
x=3   | 1.0 | 0.5 | 0.0 | 0.0 |
      +-----+-----+-----+-----+
x=4   | 1.0 | 1.0 | 0.5 | 0.0 |
      +-----+-----+-----+-----+
```

### Composition of Fuzzy Relations

```
Max-Min Composition (R ∘ S):

Given R: X × Y and S: Y × Z
(R ∘ S): X × Z

mu(R∘S)(x, z) = max over y [min(muR(x, y), muS(y, z))]

Example:
R (X × Y):          S (Y × Z):
    y1   y2             z1   z2
   +----+----+         +----+----+
x1 |0.7 |0.3 |      y1 |0.8 |0.2 |
   +----+----+         +----+----+
x2 |0.4 |0.9 |      y2 |0.5 |0.6 |
   +----+----+         +----+----+

R ∘ S (X × Z):

mu(R∘S)(x1, z1) = max[min(0.7,0.8), min(0.3,0.5)]
                = max[0.7, 0.3] = 0.7

mu(R∘S)(x1, z2) = max[min(0.7,0.2), min(0.3,0.6)]
                = max[0.2, 0.3] = 0.3

mu(R∘S)(x2, z1) = max[min(0.4,0.8), min(0.9,0.5)]
                = max[0.4, 0.5] = 0.5

mu(R∘S)(x2, z2) = max[min(0.4,0.2), min(0.9,0.6)]
                = max[0.2, 0.6] = 0.6

Result R ∘ S:
    z1   z2
   +----+----+
x1 |0.7 |0.3 |
   +----+----+
x2 |0.5 |0.6 |
   +----+----+
```

## Cartesian Product

### Fuzzy Cartesian Product

```
Cartesian Product of Fuzzy Sets A and B:

A × B is a fuzzy relation on X × Y where:
mu(A×B)(x, y) = min(muA(x), muB(y))

Example:
A = {0.8/x1 + 0.4/x2}  (on X)
B = {0.6/y1 + 0.9/y2}  (on Y)

A × B:
         y1           y2
      +----------+----------+
x1    |min(0.8,  |min(0.8,  |
      |    0.6)  |    0.9)  |
      |  = 0.6   |  = 0.8   |
      +----------+----------+
x2    |min(0.4,  |min(0.4,  |
      |    0.6)  |    0.9)  |
      |  = 0.4   |  = 0.4   |
      +----------+----------+
```

## Extension Principle

### Definition

```
Zadeh's Extension Principle:

Extends a function f: X -> Y to fuzzy sets.

If A is fuzzy set on X, then f(A) on Y:

muB(y) = max{muA(x) : f(x) = y}  if f^(-1)(y) ≠ empty
       = 0                       otherwise

Example:
f(x) = x^2
A = {1.0/1 + 0.7/2 + 0.3/3}

f(1) = 1, f(2) = 4, f(3) = 9

B = f(A) = {1.0/1 + 0.7/4 + 0.3/9}
```

## Summary

| Operation | Standard Formula | Alternative |
|-----------|-----------------|-------------|
| **Complement** | 1 - mu(x) | Various |
| **Union (OR)** | max(muA, muB) | T-conorms |
| **Intersection (AND)** | min(muA, muB) | T-norms |
| **Cartesian Product** | min(muA, muB) | Product |
| **Composition** | max-min | max-product |

## Key Formulas

```
Standard Operations:
A'(x) = 1 - muA(x)
(A ∪ B)(x) = max(muA(x), muB(x))
(A ∩ B)(x) = min(muA(x), muB(x))

T-Norms:
Minimum: min(a, b)
Product: a * b
Lukasiewicz: max(0, a + b - 1)

T-Conorms:
Maximum: max(a, b)
Probabilistic Sum: a + b - ab
Bounded Sum: min(1, a + b)

Composition:
(R ∘ S)(x,z) = max_y[min(R(x,y), S(y,z))]
```

## Exam Tips

1. **Standard operations**: Max for OR, Min for AND, 1-mu for NOT

2. **T-norms**: Know minimum, product, bounded (Lukasiewicz)

3. **Laws that fail**: Excluded middle and contradiction don't hold

4. **De Morgan's Laws**: DO hold in fuzzy logic

5. **Composition**: max-min composition, step-by-step calculation

6. **Common calculation**: Apply operations to given fuzzy sets

## Practice Questions

1. **Calculate** A ∩ B and A ∪ B for:
   A = {0.3/1 + 0.7/2 + 0.9/3}
   B = {0.5/1 + 0.4/2 + 0.8/3}

2. **Compute** the complement of A = {0.2/a + 0.6/b + 1.0/c + 0.4/d}

3. **Show that** the law of excluded middle does not hold for mu(x) = 0.5

4. **Calculate** T-norm values using min, product, and bounded product for (0.7, 0.4)

5. **Perform max-min composition** for the given relations R and S

6. **Apply the extension principle** to f(x) = 2x for A = {0.5/1 + 0.8/2 + 0.3/3}
