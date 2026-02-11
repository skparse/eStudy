---
title: Transportation and Assignment Problems
lastUpdated: 2024-02-10
---

# Transportation and Assignment Problems

## Introduction

Transportation and Assignment problems are special types of Linear Programming problems with specific structures that allow for efficient solution methods. These problems deal with optimal allocation of resources.

## Transportation Problem

### Definition

The transportation problem involves finding the optimal way to transport goods from multiple sources (supply points) to multiple destinations (demand points) while minimizing total transportation cost.

### Problem Structure

```
             Destinations
            D1    D2    D3    D4   Supply
        +-----+-----+-----+-----+
Sources |     |     |     |     |
   S1   | c11 | c12 | c13 | c14 |  s1
        +-----+-----+-----+-----+
   S2   | c21 | c22 | c23 | c24 |  s2
        +-----+-----+-----+-----+
   S3   | c31 | c32 | c33 | c34 |  s3
        +-----+-----+-----+-----+
Demand    d1    d2    d3    d4

c_ij = cost per unit from source i to destination j
s_i = supply at source i
d_j = demand at destination j
```

### Mathematical Formulation

**Minimize:** Z = Sum of c_ij * x_ij (total cost)

**Subject to:**
- Sum over j of x_ij = s_i (supply constraints)
- Sum over i of x_ij = d_j (demand constraints)
- x_ij >= 0 (non-negativity)

### Balanced vs Unbalanced Problems

| Type | Condition | Action |
|------|-----------|--------|
| **Balanced** | Total Supply = Total Demand | Solve directly |
| **Unbalanced** | Total Supply != Total Demand | Add dummy row/column |

## Initial Basic Feasible Solution (IBFS)

Three methods to find an initial solution:

### 1. North-West Corner Method (NWCM)

**Procedure:**
1. Start at top-left (north-west) cell
2. Allocate maximum possible to current cell
3. Cross out satisfied row or column
4. Move right if row exhausted, down if column exhausted
5. Repeat until all allocations made

```
Example:
        D1   D2   D3  Supply
     +----+----+----+
S1   |[20]|    |    |  20
     +----+----+----+
S2   | 10 |[25]| 5  |  40
     +----+----+----+
S3   |    |    |[35]|  35
     +----+----+----+
Demand 30   25   40

Allocation: S1->D1=20, S2->D1=10, S2->D2=25, S2->D3=5, S3->D3=35
```

**Pros:** Simple and fast
**Cons:** May not give good initial solution

### 2. Least Cost Method (LCM)

**Procedure:**
1. Find cell with minimum cost
2. Allocate maximum possible to that cell
3. Cross out satisfied row or column
4. Repeat with remaining cells

```
Example (same problem, with costs):
        D1   D2   D3  Supply
     +----+----+----+
S1   | 8  | 6  |[10]|  20     Step 1: Min cost = 3 (S2,D1)
     +----+----+----+         Allocate 30 to S2->D1
S2   |[3] | 5  | 7  |  40
     +----+----+----+
S3   | 4  | 9  | 2  |  35
     +----+----+----+
Demand 30   25   40
```

**Pros:** Better initial solution than NWCM
**Cons:** Slightly more complex

### 3. Vogel's Approximation Method (VAM)

**Procedure:**
1. Calculate penalty for each row and column (difference between two smallest costs)
2. Select row/column with maximum penalty
3. Allocate maximum to cell with minimum cost in that row/column
4. Cross out satisfied row/column
5. Recalculate penalties and repeat

```
Penalty calculation:
Row penalty = (Second smallest cost) - (Smallest cost) in that row
Column penalty = (Second smallest cost) - (Smallest cost) in that column
```

**Pros:** Usually gives solution close to optimal
**Cons:** Most time-consuming of the three

### Comparison of IBFS Methods

| Method | Quality | Computation | Typical Use |
|--------|---------|-------------|-------------|
| NWCM | Poor | Fast | Quick estimate |
| LCM | Good | Medium | Reasonable solution |
| VAM | Best | Slow | Near-optimal start |

## Optimality Test: MODI Method

### UV Method (Modified Distribution)

Also called the **MODI method** or **u-v method**.

**Steps:**
1. Find u_i and v_j values for basic cells: c_ij = u_i + v_j
2. Calculate opportunity cost for non-basic cells: Delta_ij = c_ij - u_i - v_j
3. If all Delta_ij >= 0, solution is optimal
4. If any Delta_ij < 0, solution can be improved

### Stepping Stone Method

Alternative to MODI for finding entering variable:
1. For each empty cell, trace a closed loop
2. Calculate net cost change
3. Negative change indicates improvement possible

## Degeneracy

### Definition

A transportation problem is **degenerate** if the number of basic variables < m + n - 1.

### Resolution

Add a small quantity epsilon (or 0) to make an empty cell basic, maintaining m + n - 1 basic cells.

## Assignment Problem

### Definition

Special case of transportation problem where:
- Number of sources = Number of destinations
- Each source supplies exactly 1 unit
- Each destination requires exactly 1 unit
- Goal: One-to-one assignment minimizing total cost

### Mathematical Formulation

**Minimize:** Z = Sum of c_ij * x_ij

**Subject to:**
- Sum over j of x_ij = 1 (each row assigned once)
- Sum over i of x_ij = 1 (each column assigned once)
- x_ij in {0, 1}

### Hungarian Method (Kuhn-Munkres Algorithm)

**Step 1: Row Reduction**
Subtract minimum element of each row from all elements in that row.

**Step 2: Column Reduction**
Subtract minimum element of each column from all elements in that column.

**Step 3: Cover Zeros**
Draw minimum number of lines (horizontal and vertical) to cover all zeros.

**Step 4: Test for Optimality**
- If number of lines = n, optimal assignment exists
- If lines < n, go to Step 5

**Step 5: Create More Zeros**
- Find minimum uncovered element
- Subtract it from all uncovered elements
- Add it to elements covered by two lines
- Go to Step 3

**Step 6: Make Assignment**
Find assignment using zeros (one per row and column).

### Hungarian Method Example

```
Initial Matrix:           After Row Reduction:     After Column Reduction:
    J1  J2  J3  J4           J1  J2  J3  J4           J1  J2  J3  J4
P1  10  5   13  15       P1  5   0   8   10       P1  5   0   6   7
P2  3   9   18  13   ->  P2  0   6   15  10   ->  P2  0   6   13  7
P3  10  7   3   14       P3  7   4   0   11       P3  7   4   0   8
P4  12  11  15  13       P4  1   0   4   2        P4  1   0   2   0

Cover zeros with minimum lines, create more zeros if needed, then assign.
```

### Types of Assignment Problems

| Type | Handling |
|------|----------|
| **Balanced** (n x n) | Solve directly |
| **Unbalanced** | Add dummy rows/columns with cost 0 |
| **Maximization** | Convert to minimization: c'_ij = max(c_ij) - c_ij |
| **Prohibited Assignment** | Assign very large cost (M) to prohibited cells |

## Maximization Problems

### For Transportation

Convert to minimization:
New cost = Maximum cost in table - Original cost

### For Assignment

Same approach:
c'_ij = max(c_ij) - c_ij

## Special Cases

### Transshipment Problem

- Allows goods to pass through intermediate points
- Sources can also be transshipment points
- More flexible than basic transportation

### Traveling Salesman Problem (TSP)

- Special assignment problem
- Find shortest route visiting all cities exactly once
- Additional constraint: no subtours

## Quick Reference

### Transportation Problem Steps

1. Check balance (add dummy if needed)
2. Find IBFS (NWCM/LCM/VAM)
3. Test optimality (MODI/Stepping Stone)
4. Improve solution if not optimal
5. Repeat until optimal

### Assignment Problem Steps (Hungarian)

1. Row reduction
2. Column reduction
3. Cover zeros with minimum lines
4. If lines = n, make assignment
5. Else, modify matrix and repeat

## Exam Tips

1. **Check balance first:**
   - Total supply must equal total demand
   - Add dummy source/destination if not balanced

2. **IBFS method choice:**
   - VAM gives best initial solution
   - NWCM is fastest to compute
   - Know all three methods

3. **Optimality conditions:**
   - Transportation: All Delta_ij >= 0
   - Assignment: Can assign using n zeros (one per row/column)

4. **Degeneracy handling:**
   - Check: basic variables should be m + n - 1
   - Add epsilon to empty cells if degenerate

5. **Maximization conversion:**
   - Subtract all costs from maximum cost
   - Then solve as minimization

6. **Hungarian method tips:**
   - Row reduction first, then column
   - Minimum lines through zeros
   - Modify matrix systematically

## Common Exam Question Types

**Type 1:** Find IBFS using NWCM/LCM/VAM
- Apply method step by step
- Calculate total cost

**Type 2:** Test optimality and improve
- Use MODI method
- Find negative Delta_ij cells
- Perform improvement iteration

**Type 3:** Solve assignment problem
- Apply Hungarian method
- Show all steps clearly

**Type 4:** Handle special cases
- Unbalanced problems (add dummy)
- Maximization (convert)
- Prohibited assignments (use M)

**Type 5:** Calculate total cost
- After finding optimal solution
- Sum of (allocation x cost) for all assigned cells
