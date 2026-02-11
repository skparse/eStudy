---
title: Bottom-Up Parsing
lastUpdated: 2024-01-15
---

# Bottom-Up Parsing

## Overview

**Bottom-Up Parsing** starts from the leaves (input tokens) and works up to the root (start symbol). It attempts to find a rightmost derivation in reverse, using **shift-reduce** operations.

```
Parse Tree Construction:
                              S      <- End at root
                             /|\
                            A B C    <- Reduce
                           /|   |
                          a D   c    <- Reduce
                            |
                            b        <- Start from tokens
```

## Shift-Reduce Parsing

The parser uses a **stack** and **input buffer**:

### Operations

| Operation | Description |
|-----------|-------------|
| **Shift** | Push next input token onto stack |
| **Reduce** | Replace stack symbols with LHS of production |
| **Accept** | Parsing complete (start symbol on stack) |
| **Error** | Syntax error detected |

### Example

```
Grammar:
  S -> aABe
  A -> Abc | b
  B -> d

Input: abbcde

Stack           Input         Action
------------------------------------------------
$               abbcde$       Shift a
$a              bbcde$        Shift b
$ab             bcde$         Reduce A -> b
$aA             bcde$         Shift b
$aAb            cde$          Shift c
$aAbc           de$           Reduce A -> Abc
$aA             de$           Shift d
$aAd            e$            Reduce B -> d
$aAB            e$            Shift e
$aABe           $             Reduce S -> aABe
$S              $             Accept
```

## Handle

A **handle** is a substring that matches the RHS of a production and whose reduction represents one step in the reverse of a rightmost derivation.

```
In "aAbcde":
  - "Abc" is a handle (can reduce to A)
  - Reduction: aAbcde -> aAde (reverse of A -> Abc)
```

### Handle Pruning

Bottom-up parsing is essentially **handle pruning**: repeatedly find and reduce handles until only start symbol remains.

## Viable Prefix

A **viable prefix** is a prefix of a right-sentential form that can appear on the stack during parsing.

```
Right-sentential forms: aAbcde, aAde, aABe, S
Viable prefixes: a, aA, aAb, aAbc, aAd, aAB, aABe, ...
```

## LR Parsing

**LR** parsers are powerful bottom-up parsers.

- **L**: Left-to-right scan
- **R**: Rightmost derivation (in reverse)

### Types of LR Parsers

| Parser | Description | Table Size |
|--------|-------------|------------|
| LR(0) | No lookahead | Smallest |
| SLR(1) | Simple LR, uses FOLLOW | Small |
| LALR(1) | Look-Ahead LR | Medium |
| CLR(1) | Canonical LR | Largest |

## LR(0) Items

An **LR(0) item** is a production with a dot indicating parsing progress.

```
For A -> XYZ:
  A -> .XYZ    (about to see XYZ)
  A -> X.YZ    (seen X, expecting YZ)
  A -> XY.Z    (seen XY, expecting Z)
  A -> XYZ.    (complete, ready to reduce)
```

## LR(0) Automaton Construction

### Closure Operation

```
CLOSURE(I):
  Repeat:
    For each item A -> alpha . B beta in I:
      For each production B -> gamma:
        Add B -> . gamma to I
  Until no new items added
  Return I
```

### GOTO Operation

```
GOTO(I, X):
  J = {}
  For each item A -> alpha . X beta in I:
    Add A -> alpha X . beta to J
  Return CLOSURE(J)
```

### Example: LR(0) Automaton

```
Grammar (augmented):
  S' -> S
  S  -> CC
  C  -> cC | d

States:

I0 = CLOSURE({S' -> .S})
   = {S' -> .S, S -> .CC, C -> .cC, C -> .d}

GOTO(I0, S) = I1 = {S' -> S.}
GOTO(I0, C) = I2 = {S -> C.C, C -> .cC, C -> .d}
GOTO(I0, c) = I3 = {C -> c.C, C -> .cC, C -> .d}
GOTO(I0, d) = I4 = {C -> d.}

GOTO(I2, C) = I5 = {S -> CC.}
GOTO(I2, c) = I3 (same as before)
GOTO(I2, d) = I4 (same as before)

GOTO(I3, C) = I6 = {C -> cC.}
GOTO(I3, c) = I3
GOTO(I3, d) = I4
```

**State Diagram:**

```
             S
    +----> (I1) [accept]
    |
(I0)---C--->(I2)---C--->(I5) [reduce S->CC]
    |         |
    | c       | c,d
    v         v
  (I3)<------+       (I4) [reduce C->d]
    |  c
    | C
    v
  (I6) [reduce C->cC]
```

## SLR(1) Parsing Table Construction

### Algorithm

```
1. Construct LR(0) automaton (states I0, I1, ...)

2. For state Ii:
   ACTION table:
   - If A -> alpha . a beta in Ii and GOTO(Ii, a) = Ij:
     Set ACTION[i, a] = shift j
   - If A -> alpha . in Ii (A != S'):
     For each a in FOLLOW(A):
       Set ACTION[i, a] = reduce A -> alpha
   - If S' -> S . in Ii:
     Set ACTION[i, $] = accept

3. GOTO table:
   - If GOTO(Ii, A) = Ij for non-terminal A:
     Set GOTO[i, A] = j

4. Undefined entries are errors
```

### SLR Parsing Table Example

```
Grammar:
  S' -> S
  S  -> CC
  C  -> cC | d

FOLLOW(S) = {$}
FOLLOW(C) = {c, d, $}

ACTION and GOTO Tables:

State |  c   |  d   |  $   || S | C |
------+------+------+------++---+---+
  0   | s3   | s4   |      || 1 | 2 |
  1   |      |      | acc  ||   |   |
  2   | s3   | s4   |      ||   | 5 |
  3   | s3   | s4   |      ||   | 6 |
  4   | r3   | r3   | r3   ||   |   |
  5   |      |      | r1   ||   |   |
  6   | r2   | r2   | r2   ||   |   |

r1 = reduce S -> CC
r2 = reduce C -> cC
r3 = reduce C -> d
```

## LR Parsing Algorithm

```
Algorithm: LR Parse
Input: String w, ACTION/GOTO tables
Output: Parse or error

Initialize:
  - Push state 0 onto stack
  - Set input pointer to first symbol of w$

Repeat:
  Let s = top state, a = current input

  If ACTION[s, a] = shift t:
    Push a, then state t onto stack
    Advance input

  Else if ACTION[s, a] = reduce A -> beta:
    Pop 2*|beta| symbols from stack
    Let s' = new top state
    Push A, then GOTO[s', A] onto stack
    Output "A -> beta"

  Else if ACTION[s, a] = accept:
    Return success

  Else:
    Error

Until accept or error
```

### Parse Trace Example

**Input**: ccdd$

```
Stack              Input      Action
---------------------------------------------------
0                  ccdd$      shift 3
0 c 3              cdd$       shift 3
0 c 3 c 3          dd$        shift 4
0 c 3 c 3 d 4      d$         reduce C->d
0 c 3 c 3 C 6      d$         reduce C->cC
0 c 3 C 6          d$         reduce C->cC
0 C 2              d$         shift 4
0 C 2 d 4          $          reduce C->d
0 C 2 C 5          $          reduce S->CC
0 S 1              $          accept
```

## CLR(1) Parser

**CLR (Canonical LR)** uses lookahead in items to avoid unnecessary conflicts.

### LR(1) Item

```
[A -> alpha . beta, a]

- A -> alpha . beta is the core (same as LR(0))
- 'a' is the lookahead symbol
- Reduce only when lookahead matches
```

### LR(1) Closure

```
CLOSURE(I):
  Repeat:
    For each [A -> alpha . B beta, a] in I:
      For each production B -> gamma:
        For each b in FIRST(beta a):
          Add [B -> . gamma, b] to I
  Until no new items
```

### CLR vs SLR

| Feature | SLR | CLR |
|---------|-----|-----|
| Items | LR(0) | LR(1) with lookahead |
| Reduce decisions | Uses FOLLOW | Uses specific lookahead |
| States | Fewer | More (can be many more) |
| Conflicts | May have | Fewer conflicts |

## LALR(1) Parser

**LALR (Look-Ahead LR)** is a compromise between SLR and CLR.

### Construction

1. Build CLR(1) automaton
2. Merge states with same LR(0) core
3. Union the lookahead sets

### LALR vs Others

```
Power: SLR < LALR < CLR

SLR handles fewer grammars (more conflicts)
CLR handles most grammars (many states)
LALR handles most practical grammars (reasonable states)

YACC/Bison use LALR(1)
```

## Conflicts in LR Parsing

### Shift-Reduce Conflict

```
State contains:
  A -> alpha . a beta    (suggests shift)
  B -> gamma .           (suggests reduce on 'a' if a in FOLLOW(B))

Example: "dangling else" in if-then-else
```

### Reduce-Reduce Conflict

```
State contains:
  A -> alpha .           (reduce to A)
  B -> beta .            (reduce to B)

Both reductions possible for same lookahead
```

### Conflict Resolution

1. **Precedence rules**: Prefer shift or reduce based on operator precedence
2. **Associativity**: Left associativity prefers reduce, right prefers shift
3. **Default**: YACC prefers shift over reduce

## Operator Precedence Parsing

For expression grammars with operators:

```
Precedence Table:
        +    *    id   $
   +    >    <    <    >
   *    >    >    <    >
   id   >    >    E    >
   $    <    <    <    A

<  : shift
>  : reduce
E  : error
A  : accept
```

## Error Recovery in LR Parsing

### Panic Mode

```
1. Pop states until state with GOTO on error symbol found
2. Shift error symbol
3. Skip input until valid continuation found
4. Resume parsing
```

### Error Productions

```
Add error productions to grammar:
  stmt -> error ';'    (skip to semicolon)

When error occurs:
  - Match error token
  - Continue from next valid point
```

## Parser Comparison

| Parser | Grammars Accepted | Table Size | Use |
|--------|-------------------|------------|-----|
| LL(1) | Smaller set | Moderate | Hand-written |
| SLR(1) | Medium set | Small | Simple tools |
| LALR(1) | Large set | Medium | YACC/Bison |
| CLR(1) | Largest set | Large | Theoretical |

## Previous Year Questions

> **UGC-NET June 2023**: Construct SLR parsing table for:
> S -> AA, A -> aA | b
>
> **Solution**:
> States: I0={S'->.S, S->.AA, A->.aA, A->.b}
> Build automaton and table using FOLLOW sets.

> **GATE 2022**: Which parser handles the largest class of grammars?
> a) LL(1)
> b) SLR(1)
> c) LALR(1)
> d) CLR(1)
>
> **Solution**: **d) CLR(1)** - Canonical LR handles the largest class

> **UGC-NET Dec 2022**: The order of parsing power is:
>
> **Solution**: LL(1) < SLR(1) < LALR(1) < CLR(1)
> (Strictly increasing from left to right)

---

*Add your own notes below:*
