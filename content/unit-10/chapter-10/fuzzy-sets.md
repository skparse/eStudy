---
title: "Fuzzy Sets and Membership"
lastUpdated: "2024-02-10"
---

# Fuzzy Sets and Membership

## Introduction

**Fuzzy Sets** extend classical set theory by allowing elements to have degrees of membership between 0 and 1, rather than strict membership (0 or 1). This enables modeling of vague, imprecise concepts common in human reasoning.

> **Key Insight**: In fuzzy logic, an element can partially belong to a set, capturing the "gray areas" that classical logic cannot handle.

## Crisp Sets vs Fuzzy Sets

### Classical (Crisp) Sets

```
Crisp Set: An element either belongs (1) or doesn't (0)

Example: "Tall people" (height > 180cm)

Height:  160cm  170cm  180cm  190cm  200cm
         +------+------+------+------+
Tall:    |  0   |  0   |  1   |  1   |
         +------+------+------+------+

Membership Function (Crisp):
mu
 1|           +------------------
  |           |
  |           |
 0|___________+
  +-----|-----|-----|-----|-----> Height
       160   180   200
```

### Fuzzy Sets

```
Fuzzy Set: An element has degree of membership [0, 1]

Example: "Tall people" (fuzzy)

Height:  160cm  170cm  180cm  190cm  200cm
         +------+------+------+------+
Tall:    | 0.0  | 0.3  | 0.7  | 0.9  | 1.0  |
         +------+------+------+------+

Membership Function (Fuzzy):
mu
 1|                    ●─────────
  |                   /
  |                  /
  |                 /
 0|────────────────●
  +-----|-----|-----|-----|-----> Height
       160   180   200

Gradual transition from "not tall" to "tall"
```

## Formal Definition

### Fuzzy Set Definition

```
Fuzzy Set A on universe X:

A = {(x, muA(x)) | x in X}

Where:
  X = Universe of discourse (all possible values)
  muA: X -> [0, 1] = Membership function
  muA(x) = Degree of membership of x in A

Notation:
A = {muA(x1)/x1 + muA(x2)/x2 + ... + muA(xn)/xn}

Example: Fuzzy set "Young"
Universe: Age = {20, 30, 40, 50, 60}
Young = {1.0/20 + 0.8/30 + 0.5/40 + 0.2/50 + 0.0/60}
```

### Properties of Membership Functions

| Property | Description | Formula |
|----------|-------------|---------|
| **Core** | Elements with mu = 1 | Core(A) = {x : muA(x) = 1} |
| **Support** | Elements with mu > 0 | Supp(A) = {x : muA(x) > 0} |
| **Boundary** | Elements with 0 < mu < 1 | Bound(A) = {x : 0 < muA(x) < 1} |
| **Height** | Maximum membership value | h(A) = max muA(x) |
| **Normal** | Height equals 1 | h(A) = 1 |

## Membership Functions

### Common Membership Function Shapes

```
1. TRIANGULAR:
                    *
                   /|\
                  / | \
                 /  |  \
                /   |   \
   ____________/    |    \____________
               a    m    b

   mu(x) = { 0           if x <= a
           { (x-a)/(m-a) if a < x <= m
           { (b-x)/(b-m) if m < x < b
           { 0           if x >= b


2. TRAPEZOIDAL:
              ___________
             /           \
            /             \
           /               \
   _______/                 \________
          a    b       c    d

   mu(x) = { 0           if x <= a
           { (x-a)/(b-a) if a < x < b
           { 1           if b <= x <= c
           { (d-x)/(d-c) if c < x < d
           { 0           if x >= d


3. GAUSSIAN:
                   *
                 *   *
               *       *
             *           *
         * *               * *
   ____*_____________________*____
            c (center)

   mu(x) = exp(-(x-c)^2 / (2*sigma^2))


4. SIGMOID:
                         ___________
                       /
                      /
                     /
   ________________/
                  a (crossover)

   mu(x) = 1 / (1 + exp(-a*(x-c)))
```

### Membership Function Examples

```
Example: Temperature Fuzzy Sets

Cold         Comfortable        Hot
  *               *               *
  |\             /|\             /|
  | \           / | \           / |
  |  \         /  |  \         /  |
  |   \       /   |   \       /   |
  |    \     /    |    \     /    |
  |     \   /     |     \   /     |
__|______\_/______|______\_/______|__
   0    15  20   25    30  35    50   (Celsius)

For temperature = 22C:
  muCold(22) = 0.0
  muComfortable(22) = 0.7
  muHot(22) = 0.0
```

## Linguistic Variables

### Definition

```
Linguistic Variable:

A variable whose values are words or sentences
rather than numbers.

Components:
1. Name of variable (e.g., "Temperature")
2. Term set (e.g., {Cold, Comfortable, Hot})
3. Universe of discourse (e.g., [0, 50] Celsius)
4. Membership functions for each term

Example: Height Linguistic Variable
Name: Height
Terms: {Very Short, Short, Medium, Tall, Very Tall}
Universe: [140, 210] cm

Membership Functions:
     VS      S       M       T      VT
  |   *     *       *       *      *   |
  |   |\   /|\     /|\     /|\    /|   |
  |   | \ / | \   / | \   / | \  / |   |
  |   |  X  |  \ /  |  \ /  |  \/  |   |
  |___|_/ \_|___X___|___X___|__/\__|___|
      140   155   170   185   200   210
```

### Hedges (Linguistic Modifiers)

```
Hedges modify the shape of membership functions:

1. VERY (Concentration): mu_very(x) = [mu(x)]^2
   Makes the set more specific

2. SOMEWHAT (Dilation): mu_somewhat(x) = sqrt(mu(x))
   Makes the set broader

3. NOT (Complement): mu_not(x) = 1 - mu(x)
   Inverts the set

Example: "Tall" vs "Very Tall"

mu
1 |     Tall         Very Tall
  |      *              *
  |     /|\            /|
  |    / | \          / |
  |   /  |  \        /  |
  |  /   |   \______/   |
  | /    |              |
  |/     |              |
0 +------+------+-------+------> Height
        175    185     195

Very Tall = Tall^2 (squares membership values)
```

## Alpha-Cuts

### Definition

```
Alpha-Cut (Level Set):

The alpha-cut of fuzzy set A is the crisp set:
Aalpha = {x in X : muA(x) >= alpha}

Example:
A = {0.2/1 + 0.5/2 + 0.8/3 + 1.0/4 + 0.7/5 + 0.3/6}

A0.5 = {2, 3, 4, 5}  (elements with mu >= 0.5)
A0.8 = {3, 4}        (elements with mu >= 0.8)
A0.0 = {1, 2, 3, 4, 5, 6} = Support(A)

Visual:
mu
1.0|            *
   |           /|\
0.8|----------/-+-\---------- A0.8
   |         /  |  \
0.5|--------/---+---\-------- A0.5
   |       /    |    \
0.2|------/-----+-----\------ A0.2
   |     /      |      \
0  |____/_______|_______\____
        1  2  3  4  5  6
```

### Properties of Alpha-Cuts

| Property | Description |
|----------|-------------|
| **Nested** | If alpha1 > alpha2, then Aalpha1 is subset of Aalpha2 |
| **Decomposition** | A = Union of alpha * Aalpha for all alpha |
| **Intersection** | (A intersect B)alpha = Aalpha intersect Balpha |
| **Union** | (A union B)alpha = Aalpha union Balpha |

## Convex Fuzzy Sets

### Definition

```
A fuzzy set A is CONVEX if:
muA(lambda*x1 + (1-lambda)*x2) >= min(muA(x1), muA(x2))

For all x1, x2 in X and lambda in [0,1]

Convex:                    Non-Convex:
    *                          *     *
   /|\                        /|\   /|\
  / | \                      / | \ / | \
 /  |  \                    /  |  X  |  \
/   |   \                  /   | / \ |   \
                          /    |/   \|    \

Convex sets have single "peak"
Non-convex sets have multiple peaks
```

## Summary

| Concept | Description |
|---------|-------------|
| **Fuzzy Set** | Set with degree of membership [0,1] |
| **Membership Function** | Maps elements to membership degree |
| **Linguistic Variable** | Variable with word values |
| **Core** | Elements with membership = 1 |
| **Support** | Elements with membership > 0 |
| **Alpha-Cut** | Crisp set at threshold alpha |
| **Hedge** | Modifier (very, somewhat, not) |

## Key Formulas

```
Membership Function:
muA: X -> [0, 1]

Triangular MF:
mu(x) = max(0, min((x-a)/(m-a), (b-x)/(b-m)))

Gaussian MF:
mu(x) = exp(-(x-c)^2 / (2*sigma^2))

Hedges:
Very: mu^2
Somewhat: sqrt(mu)
Not: 1 - mu

Alpha-Cut:
Aalpha = {x : muA(x) >= alpha}
```

## Exam Tips

1. **Membership values**: Always between 0 and 1 inclusive

2. **Draw membership functions**: Know triangular, trapezoidal, Gaussian shapes

3. **Alpha-cuts**: Threshold-based crisp sets, nested property

4. **Hedges**: Very (concentration, square), Somewhat (dilation, sqrt)

5. **Linguistic variables**: Variable + terms + universe + membership functions

6. **Support vs Core**: Support (mu > 0), Core (mu = 1)

## Practice Questions

1. **Define a fuzzy set** for "Middle-aged" with triangular membership over ages 0-100.

2. **Calculate membership values** for temperature = 25C given Cold, Warm, Hot fuzzy sets.

3. **Find the alpha-cut** A0.6 for A = {0.3/1 + 0.6/2 + 0.9/3 + 0.7/4 + 0.4/5}.

4. **Apply hedges "very"** and "somewhat" to mu(x) = 0.8. What are the new values?

5. **Design linguistic variable** "Speed" with terms Slow, Medium, Fast over [0, 200] km/h.

6. **Is the following fuzzy set convex?** A = {0.2/1 + 0.6/2 + 0.4/3 + 0.8/4 + 0.5/5}
