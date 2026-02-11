---
title: LP Fundamentals
lastUpdated: 2024-01-15
---

# Linear Programming Fundamentals

## What is Linear Programming?

**Linear Programming (LP)** is a mathematical method to find the best outcome (maximum or minimum) in a mathematical model with:
- Linear objective function
- Linear constraints (inequalities or equations)
- Non-negative variables (usually)

## Standard Form of LP

### Maximization Problem
```
Maximize:    Z = c1*x1 + c2*x2 + ... + cn*xn

Subject to:  a11*x1 + a12*x2 + ... + a1n*xn <= b1
             a21*x1 + a22*x2 + ... + a2n*xn <= b2
             ...
             am1*x1 + am2*x2 + ... + amn*xn <= bm

             x1, x2, ..., xn >= 0
```

### Matrix Form
```
Maximize:    Z = c^T * x
Subject to:  Ax <= b
             x >= 0
```

Where:
- c = coefficient vector (objective function)
- x = variable vector
- A = constraint coefficient matrix
- b = right-hand side vector

## LP Terminology

| Term | Definition |
|------|------------|
| Decision variables | Variables we control (x1, x2, ...) |
| Objective function | Function to maximize/minimize |
| Constraints | Restrictions on variables |
| Feasible region | Set of all points satisfying constraints |
| Feasible solution | Any point in feasible region |
| Optimal solution | Feasible solution giving best objective value |
| Slack variable | Variable added to convert <= to = |
| Surplus variable | Variable subtracted to convert >= to = |

## Converting to Standard Form

### From >= to <=
Multiply by -1:
```
2x + 3y >= 6  becomes  -2x - 3y <= -6
```

### From = to <=
Use two inequalities:
```
x + y = 5  becomes  x + y <= 5  AND  x + y >= 5
                    (equivalently: x + y <= 5  AND  -x - y <= -5)
```

### Minimization to Maximization
```
Minimize Z = 3x + 2y  is same as  Maximize Z' = -3x - 2y
```

## Graphical Method (2 Variables)

**Steps:**
1. Plot constraint lines as equations
2. Identify feasible region (intersection of all constraints)
3. Find corner points (vertices) of feasible region
4. Evaluate objective function at each corner point
5. Select corner with optimal value

### Example Problem
```
Maximize:    Z = 3x + 2y
Subject to:  x + y <= 4
             x <= 2
             y <= 3
             x, y >= 0
```

**Solution:**
```
         y
         |
       3 +-------*B
         |       |\
       2 +       | \
         |       |  \
       1 +       |   \
         |       |    \
       0 +---+---*-----*----> x
         0   1   2  C  3  4

A = (0, 0), B = (0, 3), C = (2, 0)
Corner between x=2 and x+y=4: (2, 2)
Corner between y=3 and x+y=4: (1, 3)

Corner Points:
O(0,0): Z = 0
A(2,0): Z = 6
B(2,2): Z = 10
C(1,3): Z = 9
D(0,3): Z = 6

Optimal: (2, 2) with Z = 10
```

## Types of LP Solutions

```
+--------------------+----------------------------------------+
|       Type         |              Description               |
+--------------------+----------------------------------------+
| Unique optimal     | Single corner point is optimal         |
| Multiple optimal   | Edge of feasible region is optimal     |
| Unbounded          | Objective can increase indefinitely    |
| Infeasible         | No feasible region exists              |
+--------------------+----------------------------------------+
```

### Visual Examples

**Unique Optimal:**
```
    /\
   /  \
  /    \
 /  *   \  <- Single optimal vertex
+--------+
```

**Multiple Optimal:**
```
    /\
   /  \
  *====*  <- Entire edge is optimal
 /      \
+--------+
```

**Unbounded:**
```
    ^
    |
  //|
 // |
//  |  -> No bound on objective
--------
```

**Infeasible:**
```
Region 1     Region 2
+----+       +----+
|    |       |    |  <- No overlap
+----+       +----+
```

## Fundamental Theorem of LP

1. If a feasible region exists, it is a **convex polytope**
2. If an optimal solution exists, it occurs at a **vertex** (corner point)
3. If optimal solutions exist on an edge, then all points on that edge are optimal

## Slack and Surplus Variables

### Slack Variables (for <=)
```
x + 2y <= 10  becomes  x + 2y + s1 = 10  (s1 >= 0)
```
s1 represents "unused resources"

### Surplus Variables (for >=)
```
3x + y >= 6  becomes  3x + y - s2 = 6  (s2 >= 0)
```
s2 represents "excess over minimum"

### Example: Convert to Standard Form
```
Maximize Z = 5x + 3y
Subject to: x + y <= 4
            2x + y >= 3
            x, y >= 0

Standard form:
Maximize Z = 5x + 3y
Subject to: x + y + s1 = 4
            2x + y - s2 = 3
            x, y, s1, s2 >= 0
```

## Convexity in LP

**Convex set:** For any two points in the set, the line segment connecting them lies entirely in the set.

```
Convex:           Non-convex:
  +----+            +--+
 /      \          /    \--+
+        +        +         |
 \      /          \       /
  +----+            +-----+
```

**Important:** Feasible region of LP is always convex.

## Duality in LP

Every LP (primal) has a corresponding dual LP.

### Primal Problem
```
Maximize:    Z = c^T * x
Subject to:  Ax <= b
             x >= 0
```

### Dual Problem
```
Minimize:    W = b^T * y
Subject to:  A^T * y >= c
             y >= 0
```

### Primal-Dual Conversion Rules

| Primal (Max) | Dual (Min) |
|--------------|------------|
| Variables x_i | Constraints |
| Constraints | Variables y_j |
| <= constraint | y_j >= 0 |
| >= constraint | y_j <= 0 |
| = constraint | y_j unrestricted |
| x_i >= 0 | >= constraint |
| x_i <= 0 | <= constraint |
| x_i unrestricted | = constraint |

### Duality Theorems

**Weak Duality:** If x is primal feasible and y is dual feasible, then c^T*x <= b^T*y

**Strong Duality:** If both problems have optimal solutions, then c^T*x* = b^T*y* (optimal values are equal)

**Complementary Slackness:** At optimality:
- If primal constraint is not tight, dual variable = 0
- If dual constraint is not tight, primal variable = 0

## Important Properties

| Property | Description |
|----------|-------------|
| Linearity | All functions are linear |
| Proportionality | Contribution of each variable is proportional |
| Additivity | Total effect is sum of individual effects |
| Divisibility | Variables can take fractional values |
| Certainty | All parameters are known constants |

## Exam Tips

1. **Graphical method:** Only works for 2 variables; check all corner points
2. **Standard form:** Always convert before applying simplex
3. **Unbounded:** If no optimal corner exists, objective is unbounded
4. **Infeasible:** If constraints contradict, no solution exists
5. **Multiple optimal:** When objective line is parallel to constraint
6. **Duality:** Know how to convert primal to dual

## Practice Problems

> **Problem 1:** Convert to standard form:
> Minimize Z = 2x + 3y
> Subject to: x + y >= 5, x <= 3, y >= 0

> **Solution:**
> Maximize Z' = -2x - 3y
> Subject to: -x - y <= -5 (converted >= to <=)
>             x <= 3
>             x, y >= 0

> **Problem 2:** Graphically solve:
> Maximize Z = 2x + y
> Subject to: x + y <= 3, x <= 2, y <= 2, x, y >= 0

> **Solution:**
> Corner points: (0,0), (2,0), (2,1), (1,2), (0,2)
> Z values: 0, 4, 5, 4, 2
> **Optimal: (2, 1) with Z = 5**

---

*Add your own notes below:*
