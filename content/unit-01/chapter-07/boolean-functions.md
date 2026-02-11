---
title: Boolean Functions
lastUpdated: 2024-02-10
---

# Boolean Functions

## Introduction

**Boolean algebra** is the mathematical framework for analyzing digital logic and circuits. Boolean functions map binary inputs to binary outputs and form the foundation of digital electronics and computer science.

## Boolean Algebra Fundamentals

### Boolean Variables and Values

- Variables take values from the set {0, 1}
- 0 represents FALSE, LOW, OFF
- 1 represents TRUE, HIGH, ON

### Basic Operations

| Operation | Symbol | Alternative Symbols | Definition |
|-----------|--------|---------------------|------------|
| AND | . or ^ | AB, A*B | 1 only if both inputs are 1 |
| OR | + or v | A+B, A|B | 1 if at least one input is 1 |
| NOT | ' or - | A', ~A, !A | Inverts the value |

### Truth Tables for Basic Operations

```
AND (.)         OR (+)          NOT (')
A | B | A.B     A | B | A+B     A | A'
--|---|----    --|---|----     --|----
0 | 0 | 0      0 | 0 | 0       0 | 1
0 | 1 | 0      0 | 1 | 1       1 | 0
1 | 0 | 0      1 | 0 | 1
1 | 1 | 1      1 | 1 | 1
```

## Laws of Boolean Algebra

### Identity Laws
- A + 0 = A
- A . 1 = A

### Null Laws
- A + 1 = 1
- A . 0 = 0

### Idempotent Laws
- A + A = A
- A . A = A

### Complement Laws
- A + A' = 1
- A . A' = 0

### Involution Law
- (A')' = A

### Commutative Laws
- A + B = B + A
- A . B = B . A

### Associative Laws
- A + (B + C) = (A + B) + C
- A . (B . C) = (A . B) . C

### Distributive Laws
- A . (B + C) = A.B + A.C
- A + (B . C) = (A + B) . (A + C)

### Absorption Laws
- A + A.B = A
- A . (A + B) = A

### De Morgan's Theorems
- (A + B)' = A' . B'
- (A . B)' = A' + B'

## Quick Reference: Boolean Laws

```
+------------------+-------------------+-------------------+
|      Law         |    AND Form       |     OR Form       |
+------------------+-------------------+-------------------+
| Identity         | A . 1 = A         | A + 0 = A         |
| Null             | A . 0 = 0         | A + 1 = 1         |
| Idempotent       | A . A = A         | A + A = A         |
| Complement       | A . A' = 0        | A + A' = 1        |
| De Morgan        | (AB)' = A' + B'   | (A+B)' = A' . B'  |
| Distributive     | A(B+C) = AB + AC  | A+(BC) = (A+B)(A+C)|
| Absorption       | A(A+B) = A        | A + AB = A        |
+------------------+-------------------+-------------------+
```

## Boolean Functions

### Definition

A Boolean function f: {0,1}^n -> {0,1} maps n binary inputs to a single binary output.

For n variables, there are:
- 2^n possible input combinations
- 2^(2^n) possible Boolean functions

| Variables (n) | Input Combinations | Possible Functions |
|---------------|-------------------|-------------------|
| 1 | 2 | 4 |
| 2 | 4 | 16 |
| 3 | 8 | 256 |
| 4 | 16 | 65,536 |

### Representing Boolean Functions

1. **Truth Table**: Lists all input combinations and outputs
2. **Boolean Expression**: Algebraic formula
3. **Logic Circuit**: Diagram with gates
4. **Canonical Forms**: SOP or POS

## Canonical Forms

### Minterms and Maxterms

| Term | Definition | Value |
|------|------------|-------|
| **Minterm** | Product term where function = 1 | m_i |
| **Maxterm** | Sum term where function = 0 | M_i |

### Minterm Examples (3 variables A, B, C)

| Row | A | B | C | Minterm | Notation |
|-----|---|---|---|---------|----------|
| 0 | 0 | 0 | 0 | A'B'C' | m_0 |
| 1 | 0 | 0 | 1 | A'B'C | m_1 |
| 2 | 0 | 1 | 0 | A'BC' | m_2 |
| 3 | 0 | 1 | 1 | A'BC | m_3 |
| 4 | 1 | 0 | 0 | AB'C' | m_4 |
| 5 | 1 | 0 | 1 | AB'C | m_5 |
| 6 | 1 | 1 | 0 | ABC' | m_6 |
| 7 | 1 | 1 | 1 | ABC | m_7 |

### Maxterm Examples (3 variables A, B, C)

| Row | A | B | C | Maxterm | Notation |
|-----|---|---|---|---------|----------|
| 0 | 0 | 0 | 0 | A+B+C | M_0 |
| 1 | 0 | 0 | 1 | A+B+C' | M_1 |
| 2 | 0 | 1 | 0 | A+B'+C | M_2 |
| 3 | 0 | 1 | 1 | A+B'+C' | M_3 |
| 4 | 1 | 0 | 0 | A'+B+C | M_4 |
| 5 | 1 | 0 | 1 | A'+B+C' | M_5 |
| 6 | 1 | 1 | 0 | A'+B'+C | M_6 |
| 7 | 1 | 1 | 1 | A'+B'+C' | M_7 |

**Pattern:**
- Minterm: Use variable if 1, complement if 0
- Maxterm: Use complement if 1, variable if 0

### Sum of Products (SOP) - Canonical Form

OR of all minterms where function equals 1.

f = Sum of m_i for all i where f(i) = 1

**Notation:** f(A,B,C) = Sum(0,3,5,7) = m_0 + m_3 + m_5 + m_7

### Product of Sums (POS) - Canonical Form

AND of all maxterms where function equals 0.

f = Product of M_i for all i where f(i) = 0

**Notation:** f(A,B,C) = Product(1,2,4,6) = M_1 . M_2 . M_4 . M_6

### Conversion Between Forms

```
If f = Sum(1,3,5,7) then f = Product(0,2,4,6)

The indices are complements!
Minterms where f=1 <---> Maxterms where f=0
```

## Example: Converting Forms

### Given Truth Table

| A | B | C | f |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

**SOP Form:**
f = Sum(0,2,3,5,7) = A'B'C' + A'BC' + A'BC + AB'C + ABC

**POS Form:**
f = Product(1,4,6) = (A+B+C')(A'+B+C)(A'+B'+C)

## Simplification of Boolean Functions

### Algebraic Method

Using Boolean laws to simplify:

```
Example: f = AB + AB' + A'B

f = A(B + B') + A'B     [Factor A]
f = A(1) + A'B          [Complement law]
f = A + A'B             [Identity]
f = A + B               [Absorption: A + A'B = A + B]
```

### Standard Forms

After simplification, expressions should be in:
- **SOP (Sum of Products)**: OR of AND terms
- **POS (Product of Sums)**: AND of OR terms

## Logic Gates

### Basic Gates

```
AND Gate:        OR Gate:         NOT Gate:
  A ---\            A ---\           A ---|>o--- Y
        )--- Y           )--- Y
  B ---/            B ---/          Y = A'

Y = A.B          Y = A + B


NAND Gate:       NOR Gate:        XOR Gate:
  A ---\            A ---\           A ---\
        )o--- Y          )o--- Y           =)--- Y
  B ---/            B ---/           B ---/

Y = (A.B)'       Y = (A+B)'       Y = A XOR B
```

### Universal Gates

**NAND** and **NOR** are **universal gates** - any Boolean function can be implemented using only NAND gates or only NOR gates.

### XOR and XNOR

| Operation | Symbol | Output = 1 when |
|-----------|--------|-----------------|
| XOR | + (circled) | Inputs are different |
| XNOR | (circled dot) | Inputs are same |

```
A XOR B = AB' + A'B = A (+) B
A XNOR B = AB + A'B' = (A (+) B)'
```

## Functional Completeness

A set of operations is **functionally complete** if any Boolean function can be expressed using only those operations.

| Set | Complete? |
|-----|-----------|
| {AND, OR, NOT} | Yes |
| {AND, NOT} | Yes |
| {OR, NOT} | Yes |
| {NAND} | Yes |
| {NOR} | Yes |
| {AND, OR} | No (cannot create NOT) |

## Exam Tips

1. **Minterm vs Maxterm construction:**
   - Minterm: 1 -> variable, 0 -> complement
   - Maxterm: 0 -> variable, 1 -> complement

2. **Quick conversion:**
   - SOP indices + POS indices = all indices (0 to 2^n - 1)
   - Sum(a,b,c) = Product(all others)

3. **De Morgan's is crucial:**
   - (AB)' = A' + B'
   - (A+B)' = A'.B'
   - Apply repeatedly for complex expressions

4. **Absorption shortcuts:**
   - A + AB = A
   - A + A'B = A + B
   - A(A + B) = A

5. **Count functions:**
   - n variables -> 2^(2^n) possible functions
   - Frequently asked!

6. **Gate universality:**
   - NAND alone can implement any function
   - NOR alone can implement any function

## Common Exam Question Types

**Type 1:** Convert truth table to SOP/POS
- List minterms where f=1 for SOP
- List maxterms where f=0 for POS

**Type 2:** Simplify Boolean expression
- Apply Boolean laws systematically
- Look for common patterns (absorption, complement)

**Type 3:** Prove Boolean identity
- Simplify both sides to same form, or
- Use truth table to verify

**Type 4:** Express function using only NAND/NOR
- Use De Morgan's theorem
- Double negation technique

**Type 5:** Count number of Boolean functions
- n variables -> 2^(2^n) functions
