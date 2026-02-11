---
title: Intermediate Code
lastUpdated: 2024-01-15
---

# Intermediate Code

## Overview

**Intermediate Code** (IR - Intermediate Representation) is a machine-independent representation of the source program. It bridges the gap between the front-end (source-language-specific) and back-end (target-machine-specific) of a compiler.

```
Source Code -> [Front-End] -> IR -> [Back-End] -> Target Code
    |                                                    |
    +----- Language-specific      Machine-specific ------+
```

## Benefits of Intermediate Code

1. **Portability**: Same front-end for multiple target machines
2. **Optimization**: Machine-independent optimizations on IR
3. **Modularity**: Separate language and machine concerns
4. **Retargeting**: Easy to add new target architectures

## Types of Intermediate Representations

### 1. High-Level IR

- Close to source language
- Preserves source structure
- Examples: Abstract Syntax Tree (AST)

### 2. Medium-Level IR

- Balance between source and target
- Examples: Three-Address Code

### 3. Low-Level IR

- Close to target machine
- Examples: Stack machine code, register transfer language

## Three-Address Code (TAC)

The most common IR form. Each instruction has at most **three addresses** (operands).

### General Form

```
x = y op z    (Binary operation)
x = op y      (Unary operation)
x = y         (Copy)
```

### Types of Three-Address Statements

| Type | Format | Example |
|------|--------|---------|
| Assignment | x = y op z | t1 = a + b |
| Unary | x = op y | t1 = -a |
| Copy | x = y | t1 = a |
| Unconditional Jump | goto L | goto L1 |
| Conditional Jump | if x relop y goto L | if a < b goto L1 |
| Procedure Call | param x; call p, n | param a; call foo, 2 |
| Return | return x | return t1 |
| Indexed Assignment | x = y[i] or x[i] = y | t1 = arr[i] |
| Address/Pointer | x = &y, x = *y, *x = y | t1 = *ptr |

### Example: Expression to TAC

```
Source: a = b * -c + d

TAC:
  t1 = -c
  t2 = b * t1
  t3 = t2 + d
  a = t3
```

### Example: Control Flow to TAC

```
Source:
  if (a < b) {
    x = a;
  } else {
    x = b;
  }

TAC:
      if a < b goto L1
      goto L2
L1:   x = a
      goto L3
L2:   x = b
L3:   ...
```

### Example: Loop to TAC

```
Source:
  while (i < n) {
    sum = sum + a[i];
    i = i + 1;
  }

TAC:
L1:   if i >= n goto L2
      t1 = i * 4        (assuming int is 4 bytes)
      t2 = a[t1]
      sum = sum + t2
      i = i + 1
      goto L1
L2:   ...
```

## Representations of TAC

### 1. Quadruples

A quadruple has four fields: **op, arg1, arg2, result**

```
Source: a = b * -c + d

Quadruples:
| Index | Op    | Arg1 | Arg2 | Result |
|-------|-------|------|------|--------|
| (0)   | uminus| c    |      | t1     |
| (1)   | *     | b    | t1   | t2     |
| (2)   | +     | t2   | d    | t3     |
| (3)   | =     | t3   |      | a      |
```

**Advantages:**
- Easy to rearrange code (result explicitly named)
- Simple optimization

### 2. Triples

Uses index as implicit result (no explicit result field).

```
Source: a = b * -c + d

Triples:
| Index | Op    | Arg1 | Arg2 |
|-------|-------|------|------|
| (0)   | uminus| c    |      |
| (1)   | *     | b    | (0)  |
| (2)   | +     | (1)  | d    |
| (3)   | =     | a    | (2)  |
```

**Advantages:**
- Less space (no result field)
- Compact representation

**Disadvantages:**
- Moving statements requires updating references

### 3. Indirect Triples

Uses a list of pointers to triples, allowing reordering without updating references.

```
Triple Table:           Statement Table:
| Idx | Op | Arg1 | Arg2 |    | Ptr |
|-----|----|----- |------|    |-----|
| 14  |umin| c    |      |    | 14  |
| 15  | *  | b    | (14) |    | 15  |
| 16  | +  | (15) | d    |    | 16  |
| 17  | =  | a    | (16) |    | 17  |
```

## Static Single Assignment (SSA)

In **SSA form**, each variable is assigned exactly once. Multiple assignments use subscripts.

```
Original:
  x = 1
  y = x + 1
  x = 2
  z = x + 1

SSA Form:
  x1 = 1
  y1 = x1 + 1
  x2 = 2
  z1 = x2 + 1
```

### Phi Functions

At control flow merge points, use phi functions to select values.

```
Original:
  if (flag)
    x = 1
  else
    x = 2
  y = x + 1

SSA Form:
  if (flag)
    x1 = 1
  else
    x2 = 2
  x3 = phi(x1, x2)
  y1 = x3 + 1
```

## Syntax-Directed Translation to TAC

### Translation Scheme

```
Production          Semantic Action
-------------------------------------------------
S -> id = E         S.code = E.code ||
                    gen(id.place '=' E.place)

E -> E1 + E2        E.place = newtemp()
                    E.code = E1.code || E2.code ||
                    gen(E.place '=' E1.place '+' E2.place)

E -> -E1            E.place = newtemp()
                    E.code = E1.code ||
                    gen(E.place '=' 'uminus' E1.place)

E -> (E1)           E.place = E1.place
                    E.code = E1.code

E -> id             E.place = id.place
                    E.code = ''
```

## Array Access Translation

### One-Dimensional Array

```
A[i] where A starts at base address 'base' and element size is 'w':

Address = base + i * w

TAC:
  t1 = i * w
  t2 = base[t1]    or    t2 = base + t1; t3 = *t2
```

### Two-Dimensional Array (Row-Major)

```
A[i][j] where A is n x m array:

Address = base + (i * m + j) * w

TAC:
  t1 = i * m
  t2 = t1 + j
  t3 = t2 * w
  t4 = base[t3]
```

### Two-Dimensional Array (Column-Major)

```
A[i][j] where A is n x m array:

Address = base + (j * n + i) * w
```

## Boolean Expressions Translation

### Numerical Representation

```
true = 1, false = 0

Source: a < b

TAC:
      if a < b goto L1
      t1 = 0
      goto L2
L1:   t1 = 1
L2:   ...
```

### Short-Circuit Evaluation

```
Source: a < b && c < d

TAC:
      if a < b goto L1
      goto L3           (short-circuit: skip c < d)
L1:   if c < d goto L2
      goto L3
L2:   ... (true case)
L3:   ... (false case)
```

## Procedure Calls Translation

```
Source: result = foo(a, b, c)

TAC:
  param a
  param b
  param c
  call foo, 3
  result = return_value
```

### Activation Record Information

```
Typical Activation Record Layout:
+-------------------+
| Return Value      |
| Parameters        |
| Return Address    |
| Saved Registers   |
| Local Variables   |
| Temporaries       |
+-------------------+
```

## Backpatching

**Backpatching** is a technique to fill in jump targets later (one-pass translation).

### Lists for Backpatching

- **truelist**: List of jumps to patch when condition is true
- **falselist**: List of jumps to patch when condition is false
- **nextlist**: List of jumps to next statement

### Backpatching Example

```
Source: if (a < b) x = 1;

First pass (unknown targets):
  100:  if a < b goto ___
  101:  goto ___
  102:  x = 1
  103:  ...

After backpatching:
  100:  if a < b goto 102
  101:  goto 103
  102:  x = 1
  103:  ...
```

## Symbol Table for TAC

```
+--------+------+------+--------+--------+
| Name   | Type | Size | Offset | Scope  |
+--------+------+------+--------+--------+
| a      | int  | 4    | 0      | global |
| b      | int  | 4    | 4      | global |
| t1     | int  | 4    | 0      | temp   |
| t2     | int  | 4    | 4      | temp   |
+--------+------+------+--------+--------+
```

## Comparison of IR Forms

| Feature | Quadruples | Triples | Indirect Triples |
|---------|------------|---------|------------------|
| Space | More | Less | Medium |
| Code movement | Easy | Hard | Medium |
| Optimization | Easy | Complex | Medium |
| Implementation | Simple | Complex | Medium |

## Previous Year Questions

> **UGC-NET June 2023**: Generate three-address code for: x = a[i] + b[j]
>
> **Solution**:
> ```
> t1 = i * size_of_element
> t2 = a[t1]
> t3 = j * size_of_element
> t4 = b[t3]
> t5 = t2 + t4
> x = t5
> ```

> **GATE 2022**: How many temporary variables are needed for: a = b + c * d - e / f
>
> **Solution**: Parse expression and count:
> ```
> t1 = c * d
> t2 = e / f
> t3 = b + t1
> t4 = t3 - t2
> a = t4
> ```
> **4 temporaries** (t1, t2, t3, t4)

> **UGC-NET Dec 2022**: What is the difference between quadruples and triples?
>
> **Solution**: Quadruples have an explicit result field; triples use the instruction index as implicit result. Quadruples use more space but allow easier code movement.

---

*Add your own notes below:*
