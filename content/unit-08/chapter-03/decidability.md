---
title: Decidability
lastUpdated: 2024-01-15
---

# Decidability

## Overview

**Decidability** is concerned with whether problems can be solved algorithmically. A problem is decidable if there exists an algorithm (Turing Machine) that always terminates and gives a correct yes/no answer.

## Key Definitions

### Recursive (Decidable) Language

A language L is **recursive** (decidable) if there exists a TM M such that:
- For all w in L: M accepts w (halts in accepting state)
- For all w not in L: M rejects w (halts in rejecting state)

```
TM M is a DECIDER for L:
  - M always halts
  - M accepts exactly the strings in L
```

### Recursively Enumerable (RE) Language

A language L is **recursively enumerable** (semi-decidable) if there exists a TM M such that:
- For all w in L: M accepts w
- For all w not in L: M may reject OR loop forever

```
TM M is a RECOGNIZER for L:
  - M halts and accepts on strings in L
  - M may not halt on strings not in L
```

## Language Hierarchy

```
        All Languages
              |
    +---------+---------+
    |                   |
Non-RE              Recursively
Languages           Enumerable (RE)
                        |
              +---------+---------+
              |                   |
         RE but not           Recursive
         Recursive            (Decidable)

Examples:
- Recursive: {a^n b^n | n >= 0}
- RE but not Recursive: Halting Problem
- Non-RE: Complement of Halting Problem
```

## The Halting Problem

The **Halting Problem** asks: Given a TM M and input w, does M halt on w?

### Formal Definition

```
HALT = {<M, w> | M is a TM and M halts on input w}
```

### Theorem: The Halting Problem is Undecidable

**Proof by contradiction:**

```
Assume H is a TM that decides HALT:
  H(<M, w>) = accept if M halts on w
  H(<M, w>) = reject if M doesn't halt on w

Construct TM D:
  D(<M>) =
    Run H(<M, <M>>)
    If H accepts (M halts on <M>):
      Loop forever
    If H rejects (M doesn't halt on <M>):
      Halt and accept

Now consider D(<D>):
  Case 1: D halts on <D>
    Then H(<D, <D>>) accepts
    Then D loops forever on <D>
    Contradiction!

  Case 2: D doesn't halt on <D>
    Then H(<D, <D>>) rejects
    Then D halts on <D>
    Contradiction!

Therefore, H cannot exist. HALT is undecidable.
```

### Diagonalization Argument (Visual)

```
         <M1>  <M2>  <M3>  <M4>  ...
<M1>      H     L     H     H    ...
<M2>      L     H     L     H    ...
<M3>      H     H     H     L    ...
<M4>      L     L     H     H    ...
...

H = Halts, L = Loops

D is constructed to differ from every Mi on the diagonal:
D(<Mi>) does opposite of Mi(<Mi>)

D cannot equal any Mi, but D is also a TM - contradiction!
```

## Other Undecidable Problems

### 1. The Acceptance Problem

```
A_TM = {<M, w> | M is a TM and M accepts w}
```

**Undecidable** - proof by reduction from HALT

### 2. The Emptiness Problem

```
E_TM = {<M> | M is a TM and L(M) = empty}
```

**Undecidable**

### 3. The Equivalence Problem

```
EQ_TM = {<M1, M2> | L(M1) = L(M2)}
```

**Undecidable**

### 4. Rice's Theorem

> Any non-trivial property of the language recognized by a TM is undecidable.

**Non-trivial**: Some TMs have the property, some don't.

**Examples of undecidable properties:**
- Is L(M) empty?
- Is L(M) finite?
- Is L(M) regular?
- Is L(M) = Sigma*?

## Decidable Problems

### Problems About Regular Languages

| Problem | Question | Decidable? |
|---------|----------|------------|
| Acceptance | Does DFA M accept w? | Yes - O(n) |
| Emptiness | Is L(M) = empty? | Yes - O(n) |
| Finiteness | Is L(M) finite? | Yes - O(n) |
| Equivalence | L(M1) = L(M2)? | Yes - O(n^2) |
| Subset | L(M1) subset of L(M2)? | Yes |

### Problems About CFLs

| Problem | Question | Decidable? |
|---------|----------|------------|
| Acceptance | Does PDA M accept w? | Yes - O(n^3) |
| Emptiness | Is L(G) = empty? | Yes |
| Finiteness | Is L(G) finite? | Yes |
| Equivalence | L(G1) = L(G2)? | **No** |
| Ambiguity | Is G ambiguous? | **No** |

## Reductions

**Reduction** is a technique to prove undecidability by showing one problem is at least as hard as another.

### Mapping Reduction

```
A <=m B (A reduces to B)

If A <=m B and B is decidable, then A is decidable.
Contrapositive: If A <=m B and A is undecidable, then B is undecidable.
```

### Reduction Example

**Prove**: E_TM (emptiness) is undecidable

```
Reduce A_TM to E_TM:

Given <M, w>, construct M' where:
  M' on input x:
    If x != w, reject
    Else run M on w
    If M accepts, accept

Then:
  L(M') = {w} if M accepts w
  L(M') = empty if M rejects/loops on w

So: <M, w> in A_TM iff <M'> not in E_TM

Since A_TM is undecidable, E_TM is undecidable.
```

## Closure Properties

### Recursive Languages

Closed under:
- Union
- Intersection
- Complement
- Concatenation
- Kleene star

### RE Languages

Closed under:
- Union
- Intersection
- Concatenation
- Kleene star

**NOT closed under**:
- Complement

### Important Result

```
L is recursive iff both L and L-complement are RE.

Proof:
(=>) If L is recursive, decider for L can be modified
    to decide L-complement.

(<=) If both L and complement(L) are RE:
    Run recognizers for L and complement(L) in parallel.
    One must accept (since every string is in L or complement(L)).
    If L's recognizer accepts first, accept.
    If complement(L)'s recognizer accepts first, reject.
```

## Post's Correspondence Problem (PCP)

**Instance**: Two lists of strings over Sigma:
```
A = (a1, a2, ..., ak)
B = (b1, b2, ..., bk)
```

**Question**: Is there a sequence of indices i1, i2, ..., in such that:
```
a_i1 a_i2 ... a_in = b_i1 b_i2 ... b_in
```

**PCP is undecidable** (useful for proving other problems undecidable)

### PCP Example

```
A = (a, ab, bba)
B = (baa, aa, bb)

Index 1: a vs baa (no match yet)
Index 1,2,3: a.ab.bba = aabbba vs baa.aa.bb = baaaabb (no match)

Finding: 3,2,3,1 gives:
  A: bba.ab.bba.a = bbaabbaa
  B: bb.aa.bb.baa = bbaabbaa
  MATCH!
```

## Complexity Classes Preview

```
P: Problems solvable in polynomial time
NP: Problems verifiable in polynomial time
PSPACE: Problems solvable in polynomial space
EXPTIME: Problems solvable in exponential time

P subset of NP subset of PSPACE subset of EXPTIME

Undecidable problems are outside all these classes.
```

## Summary Table

| Problem | DFA/NFA | CFG/PDA | TM |
|---------|---------|---------|-----|
| Acceptance | Decidable | Decidable | Undecidable |
| Emptiness | Decidable | Decidable | Undecidable |
| Finiteness | Decidable | Decidable | Undecidable |
| Equivalence | Decidable | Undecidable | Undecidable |
| Universality | Decidable | Undecidable | Undecidable |
| Regularity | N/A | Undecidable | Undecidable |

## Decision Procedure Summary

```
For Regular Languages (DFA with n states):
  - Acceptance: O(|w|) - simulate DFA
  - Emptiness: O(n) - check if final state reachable
  - Equivalence: O(n^2) - minimize and compare

For CFLs (Grammar with n productions):
  - Acceptance: O(n|w|^3) - CYK algorithm
  - Emptiness: O(n) - find generating symbols

For TMs:
  - Most interesting properties are undecidable
```

## Previous Year Questions

> **UGC-NET June 2023**: Which of the following problems is decidable?
> a) Whether a TM halts on all inputs
> b) Whether the language of a CFG is empty
> c) Whether two TMs accept the same language
> d) Whether a TM accepts any string
>
> **Solution**: **b) Whether the language of a CFG is empty** - Decidable using the algorithm to find generating symbols

> **GATE 2022**: If L1 is recursive and L2 is RE but not recursive, then L1 intersection L2 is:
> a) Always recursive
> b) Always RE but not recursive
> c) RE but may or may not be recursive
> d) Not necessarily RE
>
> **Solution**: **c) RE but may or may not be recursive** - Intersection of recursive and RE is RE, but could be either recursive or not

> **UGC-NET Dec 2022**: The complement of a recursively enumerable language is:
> a) Always recursive
> b) Always RE
> c) May or may not be RE
> d) Never RE
>
> **Solution**: **c) May or may not be RE** - If L is RE, complement(L) may or may not be RE. If both are RE, then L is recursive.

---

*Add your own notes below:*
