---
title: Top-Down Parsing
lastUpdated: 2024-01-15
---

# Top-Down Parsing

## Overview

**Top-Down Parsing** starts from the root (start symbol) of the parse tree and works down to the leaves (input tokens). It attempts to find a leftmost derivation for the input string.

```
Parse Tree Construction:
      S           Start from root
     /|\
    A B C         Expand downward
   /|   |
  a D   c         Until reaching terminals
    |
    b
```

## Types of Top-Down Parsers

1. **Recursive Descent Parser** - Uses recursive procedures
2. **Predictive Parser (LL(1))** - Uses parsing table
3. **LL(k) Parser** - Uses k lookahead tokens

## Recursive Descent Parsing

A **Recursive Descent Parser** uses a set of recursive procedures, one for each non-terminal.

### Example Grammar

```
E  -> T E'
E' -> + T E' | epsilon
T  -> F T'
T' -> * F T' | epsilon
F  -> ( E ) | id
```

### Recursive Descent Code

```c
void E() {
    T();
    E_prime();
}

void E_prime() {
    if (lookahead == '+') {
        match('+');
        T();
        E_prime();
    }
    // else: epsilon production (do nothing)
}

void T() {
    F();
    T_prime();
}

void T_prime() {
    if (lookahead == '*') {
        match('*');
        F();
        T_prime();
    }
    // else: epsilon production
}

void F() {
    if (lookahead == '(') {
        match('(');
        E();
        match(')');
    } else if (lookahead == ID) {
        match(ID);
    } else {
        error("Expected ( or id");
    }
}

void match(token t) {
    if (lookahead == t)
        lookahead = getNextToken();
    else
        error("Unexpected token");
}
```

## LL(1) Parsing

**LL(1)** means:
- **L**: Left-to-right scan of input
- **L**: Leftmost derivation
- **1**: One lookahead token

### Requirements for LL(1) Grammar

A grammar is LL(1) if and only if for any two productions A -> alpha | beta:

1. FIRST(alpha) and FIRST(beta) are disjoint
2. If epsilon is in FIRST(alpha), then FIRST(beta) and FOLLOW(A) are disjoint

## FIRST and FOLLOW Sets

### FIRST Set

**FIRST(X)** = set of terminals that can begin strings derived from X

**Rules:**
```
1. If X is a terminal: FIRST(X) = {X}

2. If X -> epsilon: add epsilon to FIRST(X)

3. If X -> Y1Y2...Yk:
   - Add FIRST(Y1) - {epsilon} to FIRST(X)
   - If epsilon in FIRST(Y1), add FIRST(Y2) - {epsilon}
   - Continue until Yi doesn't have epsilon
   - If all Yi have epsilon, add epsilon to FIRST(X)
```

### FOLLOW Set

**FOLLOW(A)** = set of terminals that can appear immediately after A

**Rules:**
```
1. Add $ to FOLLOW(S) where S is start symbol

2. If A -> alpha B beta:
   - Add FIRST(beta) - {epsilon} to FOLLOW(B)

3. If A -> alpha B, or A -> alpha B beta where epsilon in FIRST(beta):
   - Add FOLLOW(A) to FOLLOW(B)
```

### FIRST/FOLLOW Example

```
Grammar:
  E  -> T E'
  E' -> + T E' | epsilon
  T  -> F T'
  T' -> * F T' | epsilon
  F  -> ( E ) | id

FIRST Sets:
  FIRST(F)  = { (, id }
  FIRST(T') = { *, epsilon }
  FIRST(T)  = { (, id }           (same as FIRST(F))
  FIRST(E') = { +, epsilon }
  FIRST(E)  = { (, id }           (same as FIRST(T))

FOLLOW Sets:
  FOLLOW(E)  = { $, ) }           ($ for start, ) from F -> (E))
  FOLLOW(E') = { $, ) }           (same as FOLLOW(E))
  FOLLOW(T)  = { +, $, ) }        (+ from E', rest from FOLLOW(E'))
  FOLLOW(T') = { +, $, ) }        (same as FOLLOW(T))
  FOLLOW(F)  = { *, +, $, ) }     (* from T', rest from FOLLOW(T'))
```

### Calculation Steps

```
Step-by-step FIRST(E):

E -> T E'
  FIRST(T) needed first

T -> F T'
  FIRST(F) needed first

F -> ( E ) | id
  FIRST(F) = FIRST('(') union FIRST('id') = { (, id }

Back to T:
  FIRST(T) = FIRST(F) = { (, id }
  (T' doesn't contribute since F doesn't have epsilon)

Back to E:
  FIRST(E) = FIRST(T) = { (, id }
```

## LL(1) Parsing Table Construction

### Algorithm

```
For each production A -> alpha:
  1. For each terminal a in FIRST(alpha):
     - Add A -> alpha to M[A, a]

  2. If epsilon in FIRST(alpha):
     - For each terminal b in FOLLOW(A):
       - Add A -> alpha to M[A, b]
     - If $ in FOLLOW(A):
       - Add A -> alpha to M[A, $]
```

### LL(1) Parsing Table Example

```
For grammar:
  E  -> T E'
  E' -> + T E' | epsilon
  T  -> F T'
  T' -> * F T' | epsilon
  F  -> ( E ) | id

Parsing Table:

        |   id    |    +    |    *    |    (    |    )    |    $    |
--------+---------+---------+---------+---------+---------+---------+
   E    | E->TE'  |         |         | E->TE'  |         |         |
--------+---------+---------+---------+---------+---------+---------+
   E'   |         | E'->+TE'|         |         | E'->eps | E'->eps |
--------+---------+---------+---------+---------+---------+---------+
   T    | T->FT'  |         |         | T->FT'  |         |         |
--------+---------+---------+---------+---------+---------+---------+
   T'   |         | T'->eps | T'->*FT'|         | T'->eps | T'->eps |
--------+---------+---------+---------+---------+---------+---------+
   F    | F->id   |         |         | F->(E)  |         |         |
--------+---------+---------+---------+---------+---------+---------+
```

## LL(1) Parsing Algorithm

```
Algorithm: LL(1) Parse
Input: String w, Parsing table M
Output: Leftmost derivation or error

Initialize:
  - Push $ then S onto stack
  - Set input pointer ip to first symbol of w$

Repeat:
  Let X = top of stack, a = current input

  If X is a terminal:
    If X == a:
      Pop X, advance ip
    Else:
      Error

  Else X is a non-terminal:
    If M[X, a] = X -> Y1Y2...Yk:
      Pop X
      Push Yk, Yk-1, ..., Y1 (Y1 on top)
      Output "X -> Y1Y2...Yk"
    Else:
      Error

Until stack is empty
```

### Parse Trace Example

**Input**: id + id * id $

```
Stack           Input           Action
-------------------------------------------------------
$ E             id + id * id $  E -> T E'
$ E' T          id + id * id $  T -> F T'
$ E' T' F       id + id * id $  F -> id
$ E' T' id      id + id * id $  match id
$ E' T'         + id * id $     T' -> epsilon
$ E'            + id * id $     E' -> + T E'
$ E' T +        + id * id $     match +
$ E' T          id * id $       T -> F T'
$ E' T' F       id * id $       F -> id
$ E' T' id      id * id $       match id
$ E' T'         * id $          T' -> * F T'
$ E' T' F *     * id $          match *
$ E' T' F       id $            F -> id
$ E' T' id      id $            match id
$ E' T'         $               T' -> epsilon
$ E'            $               E' -> epsilon
$               $               ACCEPT
```

## Left Recursion Elimination

**Left recursion** causes infinite loops in top-down parsing.

### Direct Left Recursion

```
A -> A alpha | beta

Remove by:
A  -> beta A'
A' -> alpha A' | epsilon
```

### Example

```
Before (left recursive):
  E -> E + T | T

After:
  E  -> T E'
  E' -> + T E' | epsilon
```

### Indirect Left Recursion

```
A -> B alpha
B -> A beta

Eliminate by:
1. Order non-terminals A1, A2, ..., An
2. For i = 1 to n:
   For j = 1 to i-1:
     Replace Ai -> Aj gamma with
     Ai -> delta1 gamma | delta2 gamma | ...
     where Aj -> delta1 | delta2 | ...
   Eliminate direct left recursion from Ai
```

## Left Factoring

When two productions start with the same symbols, factor out the common prefix.

```
Before:
  A -> alpha beta1 | alpha beta2

After:
  A  -> alpha A'
  A' -> beta1 | beta2
```

### Example

```
Before:
  stmt -> if expr then stmt else stmt
        | if expr then stmt

After:
  stmt      -> if expr then stmt stmt_tail
  stmt_tail -> else stmt | epsilon
```

## LL(1) Conflicts

A grammar is **not LL(1)** if the parsing table has multiple entries in any cell.

### Types of Conflicts

**1. FIRST-FIRST Conflict**
```
A -> alpha | beta
where FIRST(alpha) intersection FIRST(beta) != empty

Example:
  S -> aB | aC    (both start with 'a')
```

**2. FIRST-FOLLOW Conflict**
```
A -> alpha | epsilon
where FIRST(alpha) intersection FOLLOW(A) != empty

Example:
  S -> aS | epsilon  with FOLLOW(S) containing 'a'
```

## Error Recovery in LL(1)

### Panic Mode

```
When M[A, a] is empty:
1. Skip input symbols until synchronizing token found
2. Synchronizing tokens: FOLLOW(A) union {$}
3. Pop A from stack and continue
```

### Phrase-Level Recovery

```
Insert error production in table:
M[A, a] = synch (synchronize)

On synch entry:
  Pop A and continue (assume A derived epsilon)
```

## Comparison: Recursive Descent vs Table-Driven

| Feature | Recursive Descent | Table-Driven |
|---------|-------------------|--------------|
| Implementation | Recursive procedures | Stack + Table |
| Flexibility | Easy to add actions | Table modification |
| Error messages | Natural, specific | Generic |
| Efficiency | Overhead of recursion | Efficient loop |
| Debugging | Easy to trace | Harder to trace |

## Grammar Transformation Summary

```
Original Grammar (may not be LL(1))
           |
           v
    Eliminate Left Recursion
           |
           v
    Apply Left Factoring
           |
           v
    LL(1) Grammar (hopefully)
           |
           v
    Build Parsing Table
           |
           v
    Check for Conflicts
```

## Previous Year Questions

> **UGC-NET June 2023**: Compute FIRST and FOLLOW for:
> S -> aAB, A -> bB | epsilon, B -> cA | d
>
> **Solution**:
> ```
> FIRST(S) = {a}
> FIRST(A) = {b, epsilon}
> FIRST(B) = {c, d}
>
> FOLLOW(S) = {$}
> FOLLOW(A) = FIRST(B) = {c, d}
> FOLLOW(B) = FOLLOW(S) union FOLLOW(A) = {$, c, d}
> ```

> **GATE 2022**: A grammar is LL(1) if and only if:
>
> **Solution**: For each non-terminal A with productions A -> alpha | beta:
> 1. FIRST(alpha) and FIRST(beta) are disjoint
> 2. If epsilon in FIRST(alpha), then FIRST(beta) and FOLLOW(A) are disjoint

> **UGC-NET Dec 2022**: The first L in LL(1) stands for:
> a) Left recursion
> b) Left-to-right scan
> c) Leftmost derivation
> d) Left factoring
>
> **Solution**: **b) Left-to-right scan** (second L is Leftmost derivation)

---

*Add your own notes below:*
