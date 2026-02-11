---
title: CFG Simplification
lastUpdated: 2024-01-15
---

# CFG Simplification

## Overview

CFG simplification involves transforming a grammar into an equivalent, cleaner form by removing unnecessary elements. The main goals are to eliminate:

1. Useless symbols
2. Epsilon (null) productions
3. Unit productions

These simplifications are prerequisites for converting to **Chomsky Normal Form (CNF)** or **Greibach Normal Form (GNF)**.

## 1. Removing Useless Symbols

A symbol X is **useful** if it can appear in some derivation S =>* alpha X beta =>* w where w is a string of terminals.

A symbol is **useless** if it is not useful.

### Two Conditions for Usefulness

**1. Generating**: X can derive some terminal string
```
X =>* w for some w in T*
```

**2. Reachable**: X can be reached from start symbol
```
S =>* alpha X beta for some alpha, beta
```

### Algorithm: Remove Useless Symbols

```
Step 1: Find all GENERATING symbols
  - All terminals are generating
  - A non-terminal A is generating if A -> alpha where all
    symbols in alpha are generating
  - Repeat until no new generating symbols found

Step 2: Remove non-generating symbols and their productions

Step 3: Find all REACHABLE symbols from S
  - S is reachable
  - If A is reachable and A -> alpha, then all symbols in
    alpha are reachable
  - Repeat until no new reachable symbols found

Step 4: Remove unreachable symbols and their productions
```

### Example

```
Grammar G:
  S -> AB | a
  A -> b
  B -> CD
  C -> c
  D -> d
  E -> e

Step 1: Find generating symbols
  - Terminals: {a, b, c, d, e} - all generating
  - A -> b (b is generating) => A is generating
  - C -> c => C is generating
  - D -> d => D is generating
  - S -> a => S is generating
  - B -> CD (C, D generating) => B is generating
  - E -> e => E is generating

Step 2: All symbols are generating, no removal

Step 3: Find reachable from S
  - S is reachable
  - S -> AB => A, B reachable
  - S -> a => a reachable
  - A -> b => b reachable
  - B -> CD => C, D reachable
  - C -> c => c reachable
  - D -> d => d reachable
  - E is NOT reachable!

Step 4: Remove E
  Final grammar:
    S -> AB | a
    A -> b
    B -> CD
    C -> c
    D -> d
```

## 2. Removing Epsilon Productions

An **epsilon production** is of the form A -> epsilon.

A non-terminal A is **nullable** if A =>* epsilon.

### Algorithm: Remove Epsilon Productions

```
Step 1: Find all NULLABLE non-terminals
  - If A -> epsilon, A is nullable
  - If A -> B1B2...Bk where all Bi are nullable, A is nullable
  - Repeat until no new nullable symbols

Step 2: For each production A -> X1X2...Xn:
  - Add all productions formed by removing combinations
    of nullable symbols
  - Don't add A -> epsilon

Step 3: If S is nullable, add new start S' -> S | epsilon
```

### Example

```
Grammar G:
  S -> ABa
  A -> aB | epsilon
  B -> bA | epsilon

Step 1: Find nullable symbols
  - A -> epsilon => A is nullable
  - B -> epsilon => B is nullable
  - S -> ABa (A, B nullable but 'a' is not) => S not nullable

Step 2: Modify productions
  S -> ABa
    Combinations: ABa, Aa, Ba, a
    New: S -> ABa | Aa | Ba | a

  A -> aB
    Combinations: aB, a
    New: A -> aB | a
    (remove A -> epsilon)

  B -> bA
    Combinations: bA, b
    New: B -> bA | b
    (remove B -> epsilon)

Final Grammar:
  S -> ABa | Aa | Ba | a
  A -> aB | a
  B -> bA | b
```

## 3. Removing Unit Productions

A **unit production** is of the form A -> B (single non-terminal on right side).

### Algorithm: Remove Unit Productions

```
Step 1: Compute unit pairs
  For each non-terminal A:
    - (A, A) is a unit pair
    - If (A, B) is a unit pair and B -> C exists, then
      (A, C) is a unit pair
    - Repeat until no new pairs

Step 2: For each unit pair (A, B):
  - For each non-unit production B -> alpha:
    - Add A -> alpha

Step 3: Remove all unit productions
```

### Example

```
Grammar G:
  S -> A | bb
  A -> B | b
  B -> S | a

Step 1: Find unit pairs
  Initial: (S,S), (A,A), (B,B)

  S -> A => (S,A)
  A -> B => (A,B), and since (S,A), also (S,B)
  B -> S => (B,S), and since (A,B), also (A,S)

  Continue: (S,A) and A has (A,B) => (S,B)
            (S,B) and B has (B,S) => already have (S,S)
            etc.

  Unit pairs: {(S,S), (S,A), (S,B), (A,A), (A,B), (A,S),
               (B,B), (B,S), (B,A)}

Step 2: Add non-unit productions
  For S:
    (S,S): S -> bb (already there)
    (S,A): A -> b  => add S -> b
    (S,B): B -> a  => add S -> a

  For A:
    (A,A): A -> b (already there)
    (A,B): B -> a  => add A -> a
    (A,S): S -> bb => add A -> bb

  For B:
    (B,B): B -> a (already there)
    (B,S): S -> bb => add B -> bb
    (B,A): A -> b  => add B -> b

Step 3: Remove unit productions

Final Grammar:
  S -> bb | b | a
  A -> b | a | bb
  B -> a | bb | b
```

## Chomsky Normal Form (CNF)

A CFG is in **Chomsky Normal Form** if every production is of the form:
- A -> BC (two non-terminals)
- A -> a (single terminal)
- S -> epsilon (only if S doesn't appear on RHS)

### Algorithm: Convert to CNF

```
Step 1: Eliminate epsilon productions
Step 2: Eliminate unit productions
Step 3: Eliminate useless symbols

Step 4: Replace terminals in long productions
  For each production with |RHS| >= 2:
    Replace each terminal 'a' with new non-terminal Ta
    Add Ta -> a

Step 5: Break long productions
  For A -> B1B2...Bk (k > 2):
    Replace with:
      A -> B1C1
      C1 -> B2C2
      ...
      Ck-2 -> Bk-1Bk
```

### CNF Example

```
Grammar:
  S -> bA | aB
  A -> bAA | aS | a
  B -> aBB | bS | b

Step 4: Replace terminals
  Add: Tb -> b, Ta -> a

  S -> TbA | TaB
  A -> TbAA | TaS | a
  B -> TaBB | TbS | b
  Tb -> b
  Ta -> a

Step 5: Break long productions
  A -> TbAA becomes A -> TbC1, C1 -> AA
  B -> TaBB becomes B -> TaC2, C2 -> BB

Final CNF:
  S -> TbA | TaB
  A -> TbC1 | TaS | a
  B -> TaC2 | TbS | b
  C1 -> AA
  C2 -> BB
  Tb -> b
  Ta -> a
```

## Greibach Normal Form (GNF)

A CFG is in **Greibach Normal Form** if every production is of the form:
- A -> a alpha (terminal followed by zero or more non-terminals)
- S -> epsilon (only if S doesn't appear on RHS)

### Properties of GNF

1. Every derivation of length n consumes exactly n terminals
2. Useful for constructing PDAs
3. No left recursion (important for parsing)

### Algorithm: Convert to GNF

```
Step 1: Convert to CNF

Step 2: Order non-terminals A1, A2, ..., An

Step 3: Transform to form Ai -> Aj gamma where j > i
  (eliminate left recursion)

Step 4: Substitute to get terminal at start of each production
```

### Removing Left Recursion

**Direct Left Recursion**: A -> A alpha | beta

```
Replace with:
  A -> beta A'
  A' -> alpha A' | epsilon
```

**Indirect Left Recursion**: A -> B alpha, B -> A beta

```
Substitute B's production into A's, then remove direct recursion
```

### GNF Example

```
Grammar:
  S -> AB
  A -> aA | a
  B -> bB | b

This is almost in GNF. Convert:
  S -> AB means S starts with whatever A starts with

  S -> aAB | aB  (substituting A)
  A -> aA | a
  B -> bB | b

Final GNF:
  S -> aAB | aB
  A -> aA | a
  B -> bB | b
```

## Summary: Order of Simplifications

```
+--------------------+
| Original Grammar   |
+--------------------+
         |
         v
+--------------------+
| Remove epsilon     |
| productions        |
+--------------------+
         |
         v
+--------------------+
| Remove unit        |
| productions        |
+--------------------+
         |
         v
+--------------------+
| Remove useless     |
| symbols            |
+--------------------+
         |
         v
+--------------------+
| CNF/GNF conversion |
+--------------------+
```

## Comparison: CNF vs GNF

| Feature | CNF | GNF |
|---------|-----|-----|
| Production form | A -> BC or A -> a | A -> a alpha |
| RHS length | Exactly 2 or 1 | 1 terminal + non-terminals |
| Left recursion | May exist | None |
| Use case | CYK parsing algorithm | LL parsing, PDA construction |
| Derivation tree | Binary tree | N-ary tree |

## Previous Year Questions

> **UGC-NET June 2023**: Convert the following grammar to CNF:
> S -> aAa | bBb | epsilon
> A -> C | a
> B -> C | b
> C -> S | epsilon
>
> **Solution Steps**:
> 1. Remove epsilon (S, C nullable)
> 2. Remove unit productions (A -> C, B -> C)
> 3. Convert to CNF form

> **GATE 2022**: The minimum number of productions in CNF for a grammar with n productions (all useful) is:
>
> **Solution**: Converting to CNF may increase productions due to terminal replacements and breaking long productions.

> **UGC-NET Dec 2022**: Identify nullable symbols in:
> S -> ABC, A -> aA | epsilon, B -> bB | epsilon, C -> c
>
> **Solution**: **A and B** are nullable (both have epsilon productions). C is not nullable, so S is not nullable.

---

*Add your own notes below:*
