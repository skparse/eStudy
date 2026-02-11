---
title: Simplex Method
lastUpdated: 2024-01-15
---

# Simplex Method

## Overview

The **Simplex Method** is an algorithm for solving linear programming problems by systematically moving from one vertex (corner point) to an adjacent vertex with a better objective value.

## Prerequisites

Before applying simplex, convert LP to **standard form:**
- Maximization problem
- All constraints as equations (using slack/surplus)
- All variables non-negative

## Basic Terminology

| Term | Definition |
|------|------------|
| Basic Variable (BV) | Variable with value > 0 in current solution |
| Non-Basic Variable (NBV) | Variable with value = 0 in current solution |
| Basic Feasible Solution (BFS) | Vertex of feasible region |
| Pivot element | Entry used to transform tableau |
| Entering variable | NBV that will become BV |
| Leaving variable | BV that will become NBV |

## Simplex Tableau

Standard tableau format:
```
+-------+-----+-----+-----+-----+-----+-----+
|  BV   | x1  | x2  | s1  | s2  | s3  | RHS |
+-------+-----+-----+-----+-----+-----+-----+
|  s1   | a11 | a12 | 1   | 0   | 0   | b1  |
|  s2   | a21 | a22 | 0   | 1   | 0   | b2  |
|  s3   | a31 | a32 | 0   | 0   | 1   | b3  |
+-------+-----+-----+-----+-----+-----+-----+
|   Z   | -c1 | -c2 | 0   | 0   | 0   | 0   |
+-------+-----+-----+-----+-----+-----+-----+
```

## Simplex Algorithm Steps

### Step 1: Set Up Initial Tableau
1. Convert to standard form (add slack variables)
2. Create initial tableau with slack variables as basic variables

### Step 2: Check for Optimality
Look at the Z-row (bottom row):
- If all entries >= 0: **Optimal solution found**
- If any entry < 0: Continue to Step 3

### Step 3: Select Entering Variable (Pivot Column)
Choose the column with the **most negative** value in Z-row.
This variable will enter the basis.

### Step 4: Select Leaving Variable (Pivot Row)
For each positive entry in pivot column, compute:
```
Ratio = RHS / (pivot column entry)
```
Select row with **smallest non-negative ratio**.
This variable will leave the basis.

**Important:** Only consider positive entries in pivot column!

### Step 5: Pivot Operation
1. Divide pivot row by pivot element (make pivot = 1)
2. Make all other entries in pivot column = 0 using row operations

### Step 6: Repeat
Return to Step 2 and continue until optimal.

## Complete Example

**Problem:**
```
Maximize Z = 3x1 + 2x2
Subject to: x1 + x2 <= 4
            x1 <= 2
            x2 <= 3
            x1, x2 >= 0
```

**Standard Form:**
```
Maximize Z = 3x1 + 2x2
Subject to: x1 + x2 + s1 = 4
            x1 + s2 = 2
            x2 + s3 = 3
            All variables >= 0
```

### Initial Tableau
```
+-----+----+----+----+----+----+-----+
| BV  | x1 | x2 | s1 | s2 | s3 | RHS |
+-----+----+----+----+----+----+-----+
| s1  |  1 |  1 |  1 |  0 |  0 |  4  |
| s2  |  1 |  0 |  0 |  1 |  0 |  2  |
| s3  |  0 |  1 |  0 |  0 |  1 |  3  |
+-----+----+----+----+----+----+-----+
|  Z  | -3 | -2 |  0 |  0 |  0 |  0  |
+-----+----+----+----+----+----+-----+
```

**Check:** Z-row has negative values (-3, -2), not optimal.

### Iteration 1

**Entering variable:** x1 (most negative: -3)
**Ratios:**
- Row 1: 4/1 = 4
- Row 2: 2/1 = 2 (smallest)
- Row 3: 3/0 = undefined (skip)

**Leaving variable:** s2 (row 2)
**Pivot element:** 1 (row 2, column x1)

**Pivot operations:**
- Row 2 stays same (pivot = 1)
- Row 1 = Row 1 - Row 2
- Row 3 stays same
- Z-row = Z-row + 3*Row 2

```
+-----+----+----+----+----+----+-----+
| BV  | x1 | x2 | s1 | s2 | s3 | RHS |
+-----+----+----+----+----+----+-----+
| s1  |  0 |  1 |  1 | -1 |  0 |  2  |
| x1  |  1 |  0 |  0 |  1 |  0 |  2  |
| s3  |  0 |  1 |  0 |  0 |  1 |  3  |
+-----+----+----+----+----+----+-----+
|  Z  |  0 | -2 |  0 |  3 |  0 |  6  |
+-----+----+----+----+----+----+-----+
```

**Check:** Z-row still has -2, not optimal.

### Iteration 2

**Entering variable:** x2 (only negative: -2)
**Ratios:**
- Row 1: 2/1 = 2 (smallest)
- Row 2: 2/0 = undefined
- Row 3: 3/1 = 3

**Leaving variable:** s1 (row 1)
**Pivot element:** 1 (row 1, column x2)

**Pivot operations:**
```
+-----+----+----+----+----+----+-----+
| BV  | x1 | x2 | s1 | s2 | s3 | RHS |
+-----+----+----+----+----+----+-----+
| x2  |  0 |  1 |  1 | -1 |  0 |  2  |
| x1  |  1 |  0 |  0 |  1 |  0 |  2  |
| s3  |  0 |  0 | -1 |  1 |  1 |  1  |
+-----+----+----+----+----+----+-----+
|  Z  |  0 |  0 |  2 |  1 |  0 | 10  |
+-----+----+----+----+----+----+-----+
```

**Check:** All Z-row entries >= 0. **Optimal!**

### Solution
```
x1 = 2, x2 = 2, s3 = 1 (slack in constraint 3)
s1 = 0, s2 = 0 (constraints 1 and 2 are tight)
Z = 10
```

## Special Cases

### 1. Multiple Optimal Solutions
When a non-basic variable has 0 in Z-row at optimality.
- Current solution is optimal
- Alternative optimal exists on the edge

### 2. Unbounded Solution
When selecting leaving variable:
- All entries in pivot column are <= 0
- No valid ratio exists
- Objective can increase infinitely

### 3. Degeneracy
When RHS of a basic variable becomes 0.
- Multiple variables tie for leaving
- Can cause cycling (rare in practice)
- Use lexicographic rule or Bland's rule to prevent

### 4. Infeasible Solution
When no feasible starting point exists.
- Use Big-M method or Two-Phase method

## Big-M Method

For constraints with >= or =, use artificial variables:

**For >= constraint:**
```
ax + by >= c
becomes: ax + by - s + A = c  (subtract surplus, add artificial)
```

**Modify objective:** Maximize Z - M*A (where M is very large)

**If artificial variable > 0 at optimality:** Problem is infeasible

## Two-Phase Method

**Phase 1:** Minimize sum of artificial variables
- If minimum > 0: Problem infeasible
- If minimum = 0: Proceed to Phase 2

**Phase 2:** Solve original problem starting from Phase 1 solution

## Reading the Solution

From final tableau:
- **Basic variables:** Read RHS values
- **Non-basic variables:** Value = 0
- **Optimal Z:** Bottom-right entry
- **Shadow prices:** Z-row entries for slack variables

## Sensitivity Analysis

After solving, small changes in parameters:

### Change in Objective Coefficient (Non-basic Variable)
Range where current basis stays optimal.

### Change in RHS
Range where current basis stays optimal (shadow price valid).

### Shadow Price (Dual Value)
Increase in Z per unit increase in RHS of constraint.
Found in Z-row under slack variable column.

## Algorithm Summary

```
1. Convert to standard form
2. Set up initial tableau
3. While (any Z-row entry < 0):
   a. Select pivot column (most negative in Z-row)
   b. Select pivot row (minimum ratio test)
   c. If no valid pivot row: UNBOUNDED
   d. Perform pivot operation
4. Read optimal solution from tableau
```

## Exam Tips

1. **Setup:** Convert all constraints properly with slack/surplus
2. **Pivot selection:** Most negative for column, minimum ratio for row
3. **Row operations:** Keep track carefully, especially signs
4. **Special cases:** Recognize unbounded and infeasible early
5. **Verify:** Check that basic variable columns form identity matrix
6. **Shadow prices:** Read from final Z-row under slack columns

## Practice Problem

> **Problem:** Solve using Simplex:
> Maximize Z = 4x + 3y
> Subject to: 2x + y <= 6
>             x + 2y <= 6
>             x, y >= 0

> **Solution:**
> Initial tableau with s1, s2:
> After iterations, optimal: x = 2, y = 2, Z = 14

---

*Add your own notes below:*
