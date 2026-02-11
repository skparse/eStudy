---
title: Bezier and B-Spline Curves
lastUpdated: 2024-02-10
---

# Bezier and B-Spline Curves

Parametric curves are fundamental to computer graphics for modeling smooth curves and surfaces. **Bezier curves** and **B-spline curves** are the two most important curve representations used in CAD/CAM systems, font design, and animation.

---

## Overview of Parametric Curves

```
PARAMETRIC CURVE REPRESENTATION
================================

Point on curve: P(t) = [x(t), y(t), z(t)]

where t is the parameter, typically 0 <= t <= 1

      P(0)                                P(1)
        o---------------------------------->o
        |                                   |
        |    P(t) traces the curve as       |
        |    t varies from 0 to 1           |
        |                                   |
        +-----------------------------------+

ADVANTAGES:
- Easy to represent multi-valued functions
- Parameter provides natural way to traverse curve
- Easy to compute tangent vectors (derivatives)
```

---

## 1. Bezier Curves

### Definition

A **Bezier curve** of degree n is defined by n+1 control points P0, P1, ..., Pn:

```
                   n
P(t) = Sum   Bi,n(t) * Pi    where 0 <= t <= 1
                  i=0

Bi,n(t) = C(n,i) * t^i * (1-t)^(n-i)    (Bernstein polynomial)

C(n,i) = n! / (i! * (n-i)!)             (Binomial coefficient)
```

### Bernstein Polynomials

```
BERNSTEIN POLYNOMIALS FOR DIFFERENT DEGREES
=============================================

Linear (n=1):
B0,1(t) = (1-t)        B1,1(t) = t

Quadratic (n=2):
B0,2(t) = (1-t)^2      B1,2(t) = 2t(1-t)      B2,2(t) = t^2

Cubic (n=3):
B0,3(t) = (1-t)^3                    B1,3(t) = 3t(1-t)^2
B2,3(t) = 3t^2(1-t)                  B3,3(t) = t^3

    1.0 |      B0,3    B1,3   B2,3    B3,3
        |       \      /\     /\      /
        |        \    /  \   /  \    /
    0.5 |         \  /    \ /    \  /
        |          \/      X      \/
        |          /\     / \     /\
    0.0 +----+----+----+----+----+----+
        0   0.2  0.4  0.6  0.8   1.0  t
```

### Cubic Bezier Curve (Most Common)

```
CUBIC BEZIER CURVE (4 Control Points)
======================================

P(t) = (1-t)^3*P0 + 3t(1-t)^2*P1 + 3t^2(1-t)*P2 + t^3*P3

                    P1 o
                      /  \
                     /    \
                    /      \  Curve lies inside
                   /   ___  \ convex hull
        P0 o------/---(   )--\-----o P3
                     (_____)
                        |
                    P2 o

Properties:
- Curve passes through P0 (at t=0) and P3 (at t=1)
- Curve is tangent to P0P1 at P0
- Curve is tangent to P2P3 at P3
- Curve lies within convex hull of control points
```

### Matrix Form of Cubic Bezier

```
P(t) = [t^3  t^2  t  1] * M * [P0]
                              [P1]
                              [P2]
                              [P3]

where M (Bezier basis matrix):

      [-1   3  -3   1]
M =   [ 3  -6   3   0]
      [-3   3   0   0]
      [ 1   0   0   0]
```

### Properties of Bezier Curves

| Property | Description |
|----------|-------------|
| **Endpoint Interpolation** | Curve passes through first and last control points |
| **Tangent at Endpoints** | Tangent at P0 is along P0P1, tangent at Pn is along Pn-1Pn |
| **Convex Hull** | Curve lies within convex hull of control points |
| **Affine Invariance** | Transforming control points transforms the curve |
| **Variation Diminishing** | Curve does not oscillate more than control polygon |
| **Symmetry** | Reversing control points reverses the curve |

### De Casteljau Algorithm

An elegant recursive algorithm to evaluate Bezier curves:

```
DE CASTELJAU ALGORITHM
=======================

Given: Control points P0, P1, P2, P3 and parameter t

Step 1: Linear interpolation between consecutive points
        Q0 = (1-t)*P0 + t*P1
        Q1 = (1-t)*P1 + t*P2
        Q2 = (1-t)*P2 + t*P3

Step 2: Linear interpolation on Q points
        R0 = (1-t)*Q0 + t*Q1
        R1 = (1-t)*Q1 + t*Q2

Step 3: Final interpolation
        P(t) = (1-t)*R0 + t*R1

VISUALIZATION (t = 0.5):

    P1 o---------o Q1---------o P2
      / \       / \         / \
     /   Q0    /   R1      Q2  \
    /     \   /     \     /     \
   P0 o----R0----P(t)----R1-----o P3
```

### Code: De Casteljau Algorithm

```c
// De Casteljau algorithm for cubic Bezier curve
typedef struct { float x, y; } Point;

Point deCasteljau(Point P[], int n, float t) {
    Point temp[n];

    // Copy control points
    for (int i = 0; i < n; i++)
        temp[i] = P[i];

    // Recursive interpolation
    for (int r = 1; r < n; r++) {
        for (int i = 0; i < n - r; i++) {
            temp[i].x = (1 - t) * temp[i].x + t * temp[i + 1].x;
            temp[i].y = (1 - t) * temp[i].y + t * temp[i + 1].y;
        }
    }

    return temp[0];  // Point on curve
}

// Draw Bezier curve
void drawBezier(Point P[], int n, int steps) {
    for (int i = 0; i <= steps; i++) {
        float t = (float)i / steps;
        Point pt = deCasteljau(P, n, t);
        setPixel(pt.x, pt.y);
    }
}
```

---

## 2. B-Spline Curves

### Limitations of Bezier Curves

```
PROBLEMS WITH BEZIER CURVES
============================

1. Degree = n-1 for n control points
   - Many control points -> high degree curve
   - High degree = computational expense

2. Global control
   - Moving one control point affects ENTIRE curve
   - No local control

3. No local modification
   - Cannot modify one section without affecting others

SOLUTION: B-Spline Curves
- Local control
- Degree independent of number of control points
- Piecewise polynomial
```

### B-Spline Definition

```
B-SPLINE CURVE
===============

          n
P(t) = Sum  Ni,k(t) * Pi
         i=0

where:
- Pi are control points (i = 0 to n)
- Ni,k(t) are B-spline basis functions of degree k-1
- t is the parameter

KNOT VECTOR: T = [t0, t1, t2, ..., tm]
- m = n + k (number of knots)
- Knots divide parameter space into segments
```

### B-Spline Basis Functions (Cox-de Boor)

```
COX-DE BOOR RECURSION FORMULA
==============================

Base case (k = 1):
            | 1   if ti <= t < ti+1
Ni,1(t) =  |
            | 0   otherwise

Recursion (k > 1):
              t - ti                  ti+k - t
Ni,k(t) = ----------- Ni,k-1(t) + ------------- Ni+1,k-1(t)
           ti+k-1 - ti              ti+k - ti+1

Note: 0/0 is defined as 0
```

### Types of Knot Vectors

```
KNOT VECTOR TYPES
==================

1. UNIFORM: Equal spacing
   T = [0, 1, 2, 3, 4, 5, 6, 7]

2. OPEN (CLAMPED): Repeated end knots
   For degree k-1, repeat first and last k times
   T = [0, 0, 0, 0, 1, 2, 3, 4, 4, 4, 4]  (cubic)

   Property: Curve passes through first and last control points

3. NON-UNIFORM: Variable spacing
   T = [0, 0, 0, 1, 2, 5, 5, 8, 8, 8]
```

### Cubic B-Spline (k=4)

```
UNIFORM CUBIC B-SPLINE
=======================

For knot vector T = [..., ti, ti+1, ti+2, ti+3, ti+4, ...]

The basis function Ni,4(t) is non-zero only in [ti, ti+4)

        1 |          ___
          |         /   \
          |        /     \
          |       /       \
          |      /         \
        0 +-----+-----+-----+-----+-----
             ti   ti+1 ti+2  ti+3  ti+4

LOCAL SUPPORT: Each basis function affects only 4 segments
```

### B-Spline vs Bezier Comparison

| Feature | Bezier | B-Spline |
|---------|--------|----------|
| **Degree** | n-1 for n points | Independent of # points |
| **Control** | Global | Local |
| **Continuity** | C^infinity | C^(k-2) at knots |
| **Passes through** | First & last points | First & last (open knots) |
| **Convex hull** | Entire polygon | Local convex hull |
| **Complexity** | O(n^2) | O(n) |
| **Use case** | Few control points | Many control points |

### B-Spline Properties

```
KEY PROPERTIES OF B-SPLINE CURVES
==================================

1. LOCAL CONTROL
   Moving Pi only affects curve near Pi

   P0    P1    P2    P3    P4    P5
    o-----o-----o-----o-----o-----o
              \ | /
               \|/
          Only this portion
          affected by P2

2. PARTITION OF UNITY
   Sum of all Ni,k(t) = 1 for any t

3. NON-NEGATIVITY
   Ni,k(t) >= 0 for all t

4. CONTINUITY
   C^(k-2) continuous at knots (for degree k-1)
   Cubic B-spline: C^2 continuous

5. CONVEX HULL (LOCAL)
   Curve lies in convex hull of k consecutive control points
```

### Code: B-Spline Evaluation

```c
// B-spline basis function using Cox-de Boor recursion
float BSplineBasis(int i, int k, float t, float knots[]) {
    // Base case
    if (k == 1) {
        if (knots[i] <= t && t < knots[i + 1])
            return 1.0;
        else
            return 0.0;
    }

    // Recursive case
    float left = 0.0, right = 0.0;

    float denom1 = knots[i + k - 1] - knots[i];
    if (denom1 != 0)
        left = (t - knots[i]) / denom1 * BSplineBasis(i, k - 1, t, knots);

    float denom2 = knots[i + k] - knots[i + 1];
    if (denom2 != 0)
        right = (knots[i + k] - t) / denom2 * BSplineBasis(i + 1, k - 1, t, knots);

    return left + right;
}

// Evaluate B-spline curve
Point evaluateBSpline(Point P[], int n, float knots[], int k, float t) {
    Point result = {0, 0};

    for (int i = 0; i <= n; i++) {
        float basis = BSplineBasis(i, k, t, knots);
        result.x += basis * P[i].x;
        result.y += basis * P[i].y;
    }

    return result;
}
```

---

## 3. NURBS (Non-Uniform Rational B-Splines)

```
NURBS EXTENSION
================

NURBS add WEIGHTS to control points:

              n
             Sum  wi * Ni,k(t) * Pi
            i=0
P(t) = ----------------------------
              n
             Sum  wi * Ni,k(t)
            i=0

where wi are weights for each control point

ADVANTAGES:
- Can represent conic sections exactly (circles, ellipses)
- More control over curve shape
- Standard in CAD/CAM systems
```

### Weight Effects

```
EFFECT OF WEIGHTS
==================

Weight wi controls how strongly curve is "pulled" toward Pi

    wi = 1 (normal)     wi > 1 (stronger)    wi < 1 (weaker)

         P1                    P1                   P1
         o                     o                    o
        / \                   /|\                  / \
       /   \                 / | \                /   \
      /     \               /  |  \              /     \
     /       \             /   |   \            /       \
    o---------o           o----+----o          o---------o
   P0         P2         P0         P2        P0         P2

   Curve at             Curve pulled         Curve pushed
   normal distance      toward P1            away from P1
```

---

## 4. Curve Continuity

```
CONTINUITY CONDITIONS
======================

When joining curve segments:

C^0 (Positional): Curves meet at same point
    End of curve 1 = Start of curve 2

C^1 (Tangent): Same position AND tangent direction
    P'(1) of curve 1 = k * P'(0) of curve 2 (k > 0)

C^2 (Curvature): Same position, tangent, AND curvature
    Required for smooth-looking curves

G^1 (Geometric): Tangents same DIRECTION (not magnitude)
    Weaker than C^1


   C^0 Only          C^1 Continuous       C^2 Continuous

       \   /              \  |                \
        \ /                \ |                 \
    -----o-----         ----\|----          ----\----
                             |                   \

   Visible corner      Smooth join         Very smooth
```

---

## 5. Curve Fitting and Interpolation

```
INTERPOLATION VS APPROXIMATION
===============================

INTERPOLATION:                  APPROXIMATION:
Curve passes through            Curve approximates points
all given points                (may not pass through)

    o                              o
   /|\                            /
  / | \                          /  o
 o  |  o                        o /
    |                              \
    o                               o

Bezier/B-spline control         Bezier/B-spline control
points are NOT the              points give shape
interpolation points
```

---

## Quick Reference Table

| Concept | Formula/Value |
|---------|---------------|
| **Bezier degree** | n-1 for n control points |
| **Cubic Bezier** | P(t) = (1-t)^3*P0 + 3t(1-t)^2*P1 + 3t^2(1-t)*P2 + t^3*P3 |
| **B-spline order** | k = degree + 1 |
| **B-spline knots** | m = n + k |
| **Open knot vector** | First and last knots repeated k times |
| **Continuity** | Bezier: C^infinity, B-spline: C^(k-2) |

---

## Exam Tips

1. **Bezier Curves**: Remember the endpoint interpolation property - curve ALWAYS passes through first and last control points.

2. **Bernstein Polynomials**: Know how to compute for low degrees (linear, quadratic, cubic). Sum of all Bernstein polynomials = 1.

3. **De Casteljau**: Understand the recursive subdivision process - frequently asked in exams.

4. **B-Spline Advantage**: Local control is the KEY advantage over Bezier curves.

5. **Knot Vectors**: Open (clamped) knot vectors make B-spline pass through endpoints.

6. **Continuity**:
   - Bezier: Infinitely differentiable
   - Cubic B-spline: C^2 continuous at knots

7. **Common Question Types**:
   - Compute point on Bezier curve for given t
   - Identify properties of curves
   - Compare Bezier vs B-spline
   - Knot vector construction

8. **NURBS**: Remember that NURBS can represent conic sections exactly - circles, ellipses, parabolas.
