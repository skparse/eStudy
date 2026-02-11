---
title: Code Optimization
lastUpdated: 2024-01-15
---

# Code Optimization

## Overview

**Code Optimization** improves the intermediate or target code to make the program run faster, use less memory, or consume less power while preserving the program's meaning.

## Optimization Criteria

1. **Preserve semantics**: Output must be same as unoptimized code
2. **Worth the effort**: Optimization time vs. execution improvement
3. **Focus on hot spots**: Optimize frequently executed code (loops)

## Types of Optimization

```
+------------------+--------------------+--------------------+
|  Machine-        |  Machine-          |  Machine-          |
|  Independent     |  Independent       |  Dependent         |
|  (High-level)    |  (Low-level)       |                    |
+------------------+--------------------+--------------------+
| - Constant       | - Common subexp    | - Register         |
|   folding        | - Dead code elim   |   allocation       |
| - Constant       | - Copy propagation | - Instruction      |
|   propagation    | - Loop optimization|   scheduling       |
| - Algebraic      | - Strength         | - Peephole         |
|   simplification |   reduction        |   optimization     |
+------------------+--------------------+--------------------+
```

## Local vs Global Optimization

### Local Optimization

Within a **basic block** (sequence of statements with no branches in/out except at beginning/end).

```
Basic Block Example:
  t1 = a + b
  t2 = t1 * c
  t3 = t2 - d
  x = t3
```

### Global Optimization

Across multiple basic blocks, considering control flow.

```
Control Flow Graph:
    [B1]
   /    \
[B2]    [B3]
   \    /
    [B4]
```

## Common Optimization Techniques

### 1. Constant Folding

Evaluate constant expressions at compile time.

```
Before:                 After:
  x = 2 * 3 + 4           x = 10
  y = "hello" + "world"   y = "helloworld"
```

### 2. Constant Propagation

Replace variables with their constant values.

```
Before:                 After:
  x = 5                   x = 5
  y = x + 3               y = 8
  z = y * 2               z = 16
```

### 3. Copy Propagation

Replace uses of a variable with the variable it was copied from.

```
Before:                 After:
  x = y                   x = y
  z = x + 1               z = y + 1
```

### 4. Dead Code Elimination

Remove code that doesn't affect program output.

```
Before:                 After:
  x = a + b               (removed - x never used)
  y = c * d               y = c * d
  z = y + 1               z = y + 1
```

### 5. Common Subexpression Elimination (CSE)

Avoid recomputing the same expression.

```
Before:                 After:
  t1 = a + b              t1 = a + b
  t2 = c * d              t2 = c * d
  t3 = a + b              t3 = t1        (reuse t1)
  t4 = t2 + t3            t4 = t2 + t3
```

### 6. Algebraic Simplification

Apply algebraic identities.

```
x + 0 = x                x * 1 = x
x - 0 = x                x * 0 = 0
x * 2 = x + x            x / 1 = x
x ** 2 = x * x           x - x = 0
```

### 7. Strength Reduction

Replace expensive operations with cheaper ones.

```
Before:                 After:
  x = y * 2               x = y << 1     (shift left)
  z = i * 4               z = i << 2     (shift left by 2)
  w = j ** 2              w = j * j      (multiply)
```

## Loop Optimization

Loops are prime targets for optimization since they execute many times.

### 1. Code Motion (Loop-Invariant Code Motion)

Move computations that don't change inside the loop to outside.

```
Before:                       After:
  for (i = 0; i < n; i++) {     t = x * y;          // moved out
    a[i] = x * y + i;           for (i = 0; i < n; i++) {
  }                               a[i] = t + i;
                                }
```

### 2. Induction Variable Elimination

Replace loop index computations with simpler increments.

```
Before:                       After:
  for (i = 0; i < n; i++) {     t = &a[0];
    a[i] = 0;                   limit = &a[n];
  }                             while (t < limit) {
                                  *t = 0;
                                  t++;
                                }
```

### 3. Loop Unrolling

Reduce loop overhead by replicating loop body.

```
Before:                       After:
  for (i = 0; i < 100; i++) {   for (i = 0; i < 100; i += 4) {
    a[i] = 0;                     a[i] = 0;
  }                               a[i+1] = 0;
                                  a[i+2] = 0;
                                  a[i+3] = 0;
                                }
```

### 4. Loop Fusion

Combine adjacent loops with same iteration space.

```
Before:                       After:
  for (i = 0; i < n; i++)       for (i = 0; i < n; i++) {
    a[i] = 0;                     a[i] = 0;
  for (i = 0; i < n; i++)         b[i] = 1;
    b[i] = 1;                   }
```

### 5. Loop Interchange

Change order of nested loops for better cache performance.

```
Before:                       After:
  for (i = 0; i < n; i++)       for (j = 0; j < n; j++)
    for (j = 0; j < n; j++)       for (i = 0; i < n; i++)
      a[j][i] = 0;                  a[j][i] = 0;

(Better for row-major arrays)
```

## Data Flow Analysis

Used to determine properties of data at various program points.

### Reaching Definitions

A definition **d** reaches point **p** if there's a path from d to p without another definition of the same variable.

```
d1: x = 5         d1 reaches point p
    ...
p:  y = x + 1     (x still has value from d1)
```

### Live Variable Analysis

A variable is **live** at point p if its value may be used before being redefined.

```
    x = 5         x is live here (used later)
    ...
    y = x + 1     x used here
    x = 10        x is dead here (new definition)
```

### Available Expressions

An expression is **available** at point p if it has been computed and not invalidated.

```
    t1 = a + b    a + b available after this
    ...
    t2 = a + b    can use t1 instead (if a, b unchanged)
```

## Data Flow Equations

### Generic Framework

```
OUT[B] = GEN[B] union (IN[B] - KILL[B])

For forward analysis:
  IN[B] = intersection/union of OUT[predecessors of B]

For backward analysis:
  OUT[B] = intersection/union of IN[successors of B]
```

### Example: Reaching Definitions

```
GEN[B] = definitions in B that reach end of B
KILL[B] = definitions outside B killed by definitions in B

IN[B] = union of OUT[P] for all predecessors P
OUT[B] = GEN[B] union (IN[B] - KILL[B])
```

## Peephole Optimization

Optimize small sequences of instructions (a "peephole" window).

### Common Peephole Optimizations

**1. Redundant Load/Store**
```
Before:                 After:
  MOV R1, a               MOV R1, a
  MOV a, R1               (remove redundant store)
```

**2. Unreachable Code**
```
Before:                 After:
  goto L1                 goto L1
  x = 5                   (remove unreachable)
L1: ...                 L1: ...
```

**3. Jump Optimization**
```
Before:                 After:
  goto L1                 goto L2
  ...
L1: goto L2
```

**4. Algebraic Simplification**
```
Before:                 After:
  MUL R1, 2               SHL R1, 1
  ADD R1, 0               (remove)
```

## Register Allocation

Assign variables/temporaries to limited CPU registers.

### Graph Coloring

1. Build **interference graph** (edge between vars live at same time)
2. Color graph with k colors (k = number of registers)
3. If cannot color, spill some variables to memory

```
Interference Graph Example:

    a --- b
    |   / |
    |  /  |
    c --- d

If 3 registers available:
  a = R1, b = R2, c = R3, d = R1
```

## Instruction Scheduling

Reorder instructions to avoid pipeline stalls.

```
Before:                       After:
  LOAD  R1, a   (3 cycles)      LOAD  R1, a
  ADD   R2, R1, 1  (stall)      LOAD  R3, b     (fill delay)
  LOAD  R3, b                   ADD   R2, R1, 1 (no stall)
  SUB   R4, R3, 2               SUB   R4, R3, 2
```

## Optimization Summary Table

| Optimization | Type | Effect |
|--------------|------|--------|
| Constant folding | Local | Reduce computation |
| Constant propagation | Global | Reduce memory access |
| Copy propagation | Global | Enable other opts |
| Dead code elimination | Global | Reduce code size |
| CSE | Local/Global | Reduce computation |
| Strength reduction | Local | Faster operations |
| Code motion | Loop | Reduce iterations |
| Loop unrolling | Loop | Reduce overhead |
| Register allocation | Global | Reduce memory access |
| Instruction scheduling | Local | Reduce stalls |

## Optimization Example

```
Source:
  for (i = 0; i < n; i++)
    sum = sum + a[i] * b;

Original TAC:
L1: if i >= n goto L2
    t1 = i * 4
    t2 = a + t1
    t3 = *t2
    t4 = t3 * b       // b is loop invariant
    sum = sum + t4
    i = i + 1
    goto L1
L2: ...

After Code Motion:
    t0 = b            // moved out of loop
L1: if i >= n goto L2
    t1 = i * 4
    t2 = a + t1
    t3 = *t2
    t4 = t3 * t0
    sum = sum + t4
    i = i + 1
    goto L1
L2: ...

After Strength Reduction:
    t0 = b
    t1 = a            // base address
L1: if i >= n goto L2
    t3 = *t1          // use pointer
    t4 = t3 * t0
    sum = sum + t4
    t1 = t1 + 4       // increment pointer
    i = i + 1
    goto L1
L2: ...
```

## Previous Year Questions

> **UGC-NET June 2023**: Which optimization technique moves loop-invariant code outside the loop?
> a) Strength reduction
> b) Code motion
> c) Dead code elimination
> d) Common subexpression elimination
>
> **Solution**: **b) Code motion** (also called loop-invariant code motion)

> **GATE 2022**: Apply constant folding and propagation to:
> ```
> x = 10
> y = 5 + x
> z = y * 2
> ```
>
> **Solution**:
> - Propagate x=10: y = 5 + 10
> - Fold: y = 15
> - Propagate y=15: z = 15 * 2
> - Fold: z = 30
> Final: x = 10, y = 15, z = 30

> **UGC-NET Dec 2022**: What is the purpose of data flow analysis?
>
> **Solution**: Data flow analysis collects information about the possible set of values at various points in a program. It enables optimizations like constant propagation, dead code elimination, and common subexpression elimination by determining properties like reaching definitions, live variables, and available expressions.

---

*Add your own notes below:*
