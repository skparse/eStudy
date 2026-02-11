---
title: K-Map Simplification
lastUpdated: 2024-02-10
---

# K-Map Simplification

## Introduction

The **Karnaugh Map (K-Map)** is a graphical method for simplifying Boolean expressions. It provides a visual way to identify and eliminate redundant terms, leading to minimal SOP (Sum of Products) or POS (Product of Sums) forms.

## K-Map Structure

### 2-Variable K-Map

```
        B
        0   1
      +---+---+
A  0  | 0 | 1 |    Cell values are minterm indices
      +---+---+
   1  | 2 | 3 |
      +---+---+

Cell 0: A'B' (m0)
Cell 1: A'B  (m1)
Cell 2: AB'  (m2)
Cell 3: AB   (m3)
```

### 3-Variable K-Map

```
          BC
         00  01  11  10
       +---+---+---+---+
A   0  | 0 | 1 | 3 | 2 |
       +---+---+---+---+
    1  | 4 | 5 | 7 | 6 |
       +---+---+---+---+

Note: Column order is 00, 01, 11, 10 (Gray code)
Adjacent columns differ by only one bit!
```

### 4-Variable K-Map

```
            CD
           00  01  11  10
         +---+---+---+---+
AB  00   | 0 | 1 | 3 | 2 |
         +---+---+---+---+
    01   | 4 | 5 | 7 | 6 |
         +---+---+---+---+
    11   |12 |13 |15 |14 |
         +---+---+---+---+
    10   | 8 | 9 |11 |10 |
         +---+---+---+---+

Row order: 00, 01, 11, 10 (Gray code)
Column order: 00, 01, 11, 10 (Gray code)
```

## Gray Code Ordering

**Gray code** ensures adjacent cells differ by exactly one variable:

| Decimal | Binary | Gray Code |
|---------|--------|-----------|
| 0 | 00 | 00 |
| 1 | 01 | 01 |
| 2 | 10 | 11 |
| 3 | 11 | 10 |

**Why Gray code?**
- Adjacent cells can be combined (they differ by one variable)
- Enables visual grouping for simplification

## K-Map Simplification Rules

### Grouping Rules

1. **Group Size**: Groups must contain 1, 2, 4, 8, 16... (powers of 2) cells
2. **Group Shape**: Groups must be rectangular (including squares)
3. **Adjacency**: All cells in a group must be adjacent
4. **Wrapping**: K-map wraps around edges (left-right, top-bottom)
5. **Overlap OK**: A cell can be in multiple groups
6. **Maximize Size**: Make groups as large as possible
7. **Minimize Count**: Use minimum number of groups to cover all 1s

### Reading Groups

| Group Size | Variables Eliminated |
|------------|---------------------|
| 1 cell | None (minterm) |
| 2 cells | 1 variable |
| 4 cells | 2 variables |
| 8 cells | 3 variables |
| 16 cells | 4 variables (= 1) |

**Rule**: Variables that change within the group are eliminated from the product term.

## Step-by-Step Procedure

### For SOP (Sum of Products)

1. Fill K-map with 1s where function is true (and don't cares if any)
2. Form groups of 1s (powers of 2, as large as possible)
3. Cover all 1s with minimum number of groups
4. For each group, write the product term (variables that don't change)
5. OR all product terms together

### For POS (Product of Sums)

1. Fill K-map with 0s where function is false
2. Form groups of 0s (powers of 2, as large as possible)
3. For each group, write the sum term (complement of SOP logic)
4. AND all sum terms together

## Examples

### Example 1: 3-Variable K-Map

f(A,B,C) = Sum(0,2,4,5,6)

```
        BC
       00  01  11  10
     +---+---+---+---+
A  0 | 1 | 0 | 0 | 1 |     Group 1: Cells 0,2 (A=0, C=0) -> A'C'
     +---+---+---+---+     Group 2: Cells 4,6 (A=1, C=0) -> AC'
   1 | 1 | 1 | 0 | 1 |     Group 3: Cells 4,5 (A=1, B=0) -> AB'
     +---+---+---+---+

Or use larger groups:
     +---+---+---+---+
A  0 |[1]| 0 | 0 |[1]|     Group 1: Cells 0,2,4,6 (C=0) -> C'
     +---+---+---+---+     Group 2: Cells 4,5 (A=1, B=0) -> AB'
   1 |[1]|[1]| 0 |[1]|
     +---+---+---+---+

f = C' + AB'
```

### Example 2: 4-Variable K-Map

f(A,B,C,D) = Sum(0,1,2,5,8,9,10)

```
            CD
           00  01  11  10
         +---+---+---+---+
AB  00   | 1 | 1 | 0 | 1 |
         +---+---+---+---+
    01   | 0 | 1 | 0 | 0 |
         +---+---+---+---+
    11   | 0 | 0 | 0 | 0 |
         +---+---+---+---+
    10   | 1 | 1 | 0 | 1 |
         +---+---+---+---+

Groups:
1. Cells 0,1,8,9 (B=0, C=0) -> B'C'
2. Cells 0,2,8,10 (B=0, D=0) -> B'D'
3. Cell 5 (A'BC'D) -> A'BC'D

f = B'C' + B'D' + A'BC'D

Better grouping:
1. Cells 0,1,2,8,9,10: corners and edges -> B'
Wait, let's recheck...

Groups:
1. Cells 0,2,8,10 (corners, wrap around): B'D'
2. Cells 0,1,8,9 (left column): B'C'
3. Cell 5 alone: A'BC'D

f = B'C' + B'D' + A'BC'D
```

## Don't Care Conditions

### Definition

**Don't care** conditions (denoted X or d) occur when:
- Certain input combinations never occur
- Output value doesn't matter for some inputs

### Using Don't Cares

- Treat don't cares as 1 or 0, whichever gives simpler expression
- Don't cares provide flexibility in grouping
- Include don't cares in groups if it makes groups larger
- Don't create groups of only don't cares

### Example with Don't Cares

f(A,B,C) = Sum(1,3,7) + d(0,5)

```
        BC
       00  01  11  10
     +---+---+---+---+
A  0 | X | 1 | 1 | 0 |     With don't cares:
     +---+---+---+---+     Group cells 0,1 and 1,3,5,7
   1 | 0 | X | 1 | 0 |
     +---+---+---+---+

Using d(0): Cells 0,1 -> A'C'... no
Using d(5): Cells 1,3,5,7 -> C (all have C=1)

Better:
Group 1: Cells 1,3 -> A'C
Group 2: Cells 3,7 -> BC

With d(5):
Group 1: Cells 1,3,5,7 -> C

f = C
```

## Prime Implicants

### Definitions

| Term | Definition |
|------|------------|
| **Implicant** | Any group of 1s (product term that implies f=1) |
| **Prime Implicant (PI)** | Implicant not contained in any larger implicant |
| **Essential Prime Implicant (EPI)** | PI that covers a minterm not covered by any other PI |

### Finding Minimal Expression

1. Identify all prime implicants
2. Identify essential prime implicants (must be included)
3. Cover remaining minterms with minimum additional PIs

## K-Map Adjacencies

### Wrap-Around Adjacencies

```
4-Variable K-Map Wrap-around:

Column wrap:              Row wrap:
Cell 0 adjacent to 2      Cell 0 adjacent to 8
Cell 1 adjacent to 3      Cell 2 adjacent to 10
Cell 4 adjacent to 6      etc.
etc.

         +---+---+---+---+
         | 0 | 1 | 3 | 2 |<--+
         +---+---+---+---+   |
         | 4 | 5 | 7 | 6 |   | wrap
         +---+---+---+---+   |
         |12 |13 |15 |14 |   |
         +---+---+---+---+   |
      +->| 8 | 9 |11 |10 |---+
      |  +---+---+---+---+
      +------ wrap -------
```

### Corner Groups

The four corners (0, 2, 8, 10 in 4-variable K-map) are all adjacent:

```
         +---+       +---+
         |[0]|.......|[2]|   Corners form valid
         +---+       +---+   group of 4!
           :           :
           :           :
         +---+       +---+
         |[8]|.......|10]|
         +---+       +---+
```

## Common Patterns

### All 1s in a Row

```
        CD
       00  01  11  10
     +---+---+---+---+
AB=00| 1 | 1 | 1 | 1 |  -> A'B' (entire row)
     +---+---+---+---+
```

### All 1s in a Column

```
        CD=00
     +---+
AB 00| 1 |
     +---+
   01| 1 |  -> C'D' (entire column)
     +---+
   11| 1 |
     +---+
   10| 1 |
     +---+
```

### Checkerboard Pattern

Cannot be simplified (no adjacent 1s)

## Exam Tips

1. **Gray code is essential:**
   - Memorize: 00, 01, 11, 10
   - Adjacent cells differ by ONE variable only

2. **Don't forget wrap-around:**
   - Left-right edges are adjacent
   - Top-bottom edges are adjacent
   - Corners can form a group

3. **Group size powers of 2:**
   - 1, 2, 4, 8, 16 cells only
   - No groups of 3, 5, 6, 7 cells

4. **Reading product terms:**
   - Write variables that DON'T change in the group
   - Use complement if variable is 0

5. **Don't care strategy:**
   - Include don't cares to make larger groups
   - Never create groups of only don't cares

6. **Verify your answer:**
   - Check that all 1s are covered
   - Check that no group can be made larger

7. **Prime implicants:**
   - Essential PIs must be in final answer
   - Non-essential PIs may or may not be needed

## Common Exam Question Types

**Type 1:** Simplify given function using K-map
- Draw K-map, mark 1s, form groups, write expression

**Type 2:** Simplify with don't cares
- Same as above, use don't cares to maximize group sizes

**Type 3:** Find all prime implicants
- List every maximal group of 1s

**Type 4:** Find essential prime implicants
- Identify PIs that cover unique minterms

**Type 5:** Convert between forms
- K-map for SOP -> complement for POS
- Group 0s instead of 1s for direct POS
