---
title: "Boolean Algebra"
lastUpdated: "2026-02-10"
---

# Boolean Algebra

Boolean algebra is the mathematical foundation for digital logic design. It deals with binary variables and logical operations.

---

## Basic Concepts

### Binary Variables
- Can only have two values: **0** (FALSE) or **1** (TRUE)
- Named after mathematician George Boole

### Truth Values

| Value | Meaning | Voltage Level (TTL) |
|-------|---------|---------------------|
| 0     | FALSE   | 0V - 0.8V          |
| 1     | TRUE    | 2V - 5V            |

---

## Logic Gates

### Basic Gates

```
AND Gate                OR Gate                 NOT Gate
   A ──┐                   A ──┐                   A ──┬──○── Y
       │ D──── Y               │  )──── Y              │
   B ──┘                   B ──┘                    (Inverter)

   Y = A · B               Y = A + B               Y = A'
```

### Truth Tables for Basic Gates

**AND Gate (Y = A · B)**
| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**OR Gate (Y = A + B)**
| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

**NOT Gate (Y = A')**
| A | Y |
|---|---|
| 0 | 1 |
| 1 | 0 |

### Universal Gates

```
NAND Gate               NOR Gate
   A ──┐                   A ──┐
       │ D──○── Y              │  )──○── Y
   B ──┘                   B ──┘

   Y = (A · B)'            Y = (A + B)'
```

**NAND Gate (Y = (A · B)')**
| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

**NOR Gate (Y = (A + B)')**
| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

### XOR and XNOR Gates

```
XOR Gate                XNOR Gate
   A ──┐                   A ──┐
       │=)──── Y               │=)──○── Y
   B ──┘                   B ──┘

   Y = A ⊕ B               Y = (A ⊕ B)'
```

**XOR Gate (Y = A ⊕ B)**
| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

---

## Boolean Laws and Theorems

### Identity Laws
```
A + 0 = A          (OR Identity)
A · 1 = A          (AND Identity)
```

### Null Laws
```
A + 1 = 1          (OR Null)
A · 0 = 0          (AND Null)
```

### Idempotent Laws
```
A + A = A
A · A = A
```

### Complement Laws
```
A + A' = 1
A · A' = 0
```

### Involution Law
```
(A')' = A
```

### Commutative Laws
```
A + B = B + A
A · B = B · A
```

### Associative Laws
```
(A + B) + C = A + (B + C)
(A · B) · C = A · (B · C)
```

### Distributive Laws
```
A · (B + C) = A·B + A·C
A + (B · C) = (A+B) · (A+C)
```

### Absorption Laws
```
A + A·B = A
A · (A + B) = A
```

### De Morgan's Theorems
```
(A + B)' = A' · B'
(A · B)' = A' + B'
```

---

## Summary Table of Boolean Laws

| Law | OR Form | AND Form |
|-----|---------|----------|
| Identity | A + 0 = A | A · 1 = A |
| Null | A + 1 = 1 | A · 0 = 0 |
| Idempotent | A + A = A | A · A = A |
| Complement | A + A' = 1 | A · A' = 0 |
| Commutative | A + B = B + A | A · B = B · A |
| Associative | (A+B)+C = A+(B+C) | (A·B)·C = A·(B·C) |
| Distributive | A+(B·C) = (A+B)·(A+C) | A·(B+C) = A·B + A·C |
| Absorption | A + A·B = A | A·(A+B) = A |
| De Morgan | (A+B)' = A'·B' | (A·B)' = A'+B' |

---

## Canonical Forms

### Sum of Products (SOP)
- Also called **Minterm** form
- OR of AND terms
- Each term contains all variables

**Example:** F(A,B,C) = A'B'C + A'BC + ABC

### Product of Sums (POS)
- Also called **Maxterm** form
- AND of OR terms
- Each term contains all variables

**Example:** F(A,B,C) = (A+B+C)(A+B'+C)(A'+B+C')

### Minterm and Maxterm Table

| A | B | C | Minterm | Symbol | Maxterm | Symbol |
|---|---|---|---------|--------|---------|--------|
| 0 | 0 | 0 | A'B'C' | m₀ | A+B+C | M₀ |
| 0 | 0 | 1 | A'B'C | m₁ | A+B+C' | M₁ |
| 0 | 1 | 0 | A'BC' | m₂ | A+B'+C | M₂ |
| 0 | 1 | 1 | A'BC | m₃ | A+B'+C' | M₃ |
| 1 | 0 | 0 | AB'C' | m₄ | A'+B+C | M₄ |
| 1 | 0 | 1 | AB'C | m₅ | A'+B+C' | M₅ |
| 1 | 1 | 0 | ABC' | m₆ | A'+B'+C | M₆ |
| 1 | 1 | 1 | ABC | m₇ | A'+B'+C' | M₇ |

---

## Karnaugh Maps (K-Maps)

K-Maps provide a graphical method for simplifying Boolean expressions.

### 2-Variable K-Map

```
        B
      ┌───┬───┐
    0 │ 0 │ 1 │
  A   ├───┼───┤
    1 │ 2 │ 3 │
      └───┴───┘
```

### 3-Variable K-Map

```
          BC
        00  01  11  10
      ┌───┬───┬───┬───┐
    0 │ 0 │ 1 │ 3 │ 2 │
  A   ├───┼───┼───┼───┤
    1 │ 4 │ 5 │ 7 │ 6 │
      └───┴───┴───┴───┘
```

### 4-Variable K-Map

```
            CD
          00  01  11  10
        ┌───┬───┬───┬───┐
     00 │ 0 │ 1 │ 3 │ 2 │
        ├───┼───┼───┼───┤
     01 │ 4 │ 5 │ 7 │ 6 │
  AB    ├───┼───┼───┼───┤
     11 │12 │13 │15 │14 │
        ├───┼───┼───┼───┤
     10 │ 8 │ 9 │11 │10 │
        └───┴───┴───┴───┘
```

### K-Map Simplification Rules

1. **Group sizes:** Must be powers of 2 (1, 2, 4, 8, 16...)
2. **Group shapes:** Must be rectangular
3. **Wrap around:** K-maps wrap around edges
4. **Maximize groups:** Larger groups give simpler expressions
5. **Cover all 1s:** Every 1 must be in at least one group

---

## Solved Examples

### Example 1: Simplify using Boolean Laws

**Simplify:** F = AB + AB'C + A'BC

**Solution:**
```
F = AB + AB'C + A'BC
F = AB(1) + AB'C + A'BC           [Identity: A·1 = A]
F = AB(C + C') + AB'C + A'BC      [Complement: C + C' = 1]
F = ABC + ABC' + AB'C + A'BC      [Distributive]
F = AC(B + B') + BC(A + A')       [Factoring]
F = AC(1) + BC(1)                 [Complement]
F = AC + BC                       [Identity]
F = C(A + B)                      [Factoring]
```

### Example 2: K-Map Simplification

**Simplify:** F(A,B,C,D) = Σm(0,1,2,5,8,9,10)

**K-Map:**
```
            CD
          00  01  11  10
        ┌───┬───┬───┬───┐
     00 │ 1 │ 1 │ 0 │ 1 │
        ├───┼───┼───┼───┤
     01 │ 0 │ 1 │ 0 │ 0 │
  AB    ├───┼───┼───┼───┤
     11 │ 0 │ 0 │ 0 │ 0 │
        ├───┼───┼───┼───┤
     10 │ 1 │ 1 │ 0 │ 1 │
        └───┴───┴───┴───┘
```

**Groups:**
- Group 1 (corners): cells 0, 2, 8, 10 → B'D'
- Group 2: cells 0, 1, 8, 9 → B'C'

**Result:** F = B'D' + B'C' = B'(C' + D')

### Example 3: Converting to NAND-only Implementation

**Given:** F = AB + CD

**Using De Morgan's Theorem:**
```
F = AB + CD
F = ((AB + CD)')'           [Double complement]
F = ((AB)' · (CD)')'        [De Morgan's]
F = NAND(NAND(A,B), NAND(C,D))
```

**Circuit:**
```
A ──┐
    │NAND├──┐
B ──┘       │
            │NAND├── F
C ──┐       │
    │NAND├──┘
D ──┘
```

---

## Practice Problems

1. **Simplify using Boolean laws:** F = A'B + AB' + AB

2. **Simplify using K-Map:** F(A,B,C) = Σm(1,3,5,7)

3. **Express in SOP form:** F = (A+B)(A'+C)(B+C')

4. **Implement using NAND gates only:** F = A + BC

---

## Key Formulas Summary

| Operation | Symbol | Expression |
|-----------|--------|------------|
| AND | · | Y = A · B |
| OR | + | Y = A + B |
| NOT | ' | Y = A' |
| NAND | ↑ | Y = (A · B)' |
| NOR | ↓ | Y = (A + B)' |
| XOR | ⊕ | Y = A'B + AB' |
| XNOR | ⊙ | Y = AB + A'B' |

---

## Quick Reference: Gate Conversions

**Implementing NOT:**
- Using NAND: A' = A NAND A
- Using NOR: A' = A NOR A

**Implementing AND using NAND:**
- A · B = ((A NAND B) NAND (A NAND B))

**Implementing OR using NAND:**
- A + B = (A NAND A) NAND (B NAND B)
