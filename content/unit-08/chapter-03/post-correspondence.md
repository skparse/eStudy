---
title: Post Correspondence Problem
lastUpdated: 2024-02-10
---

# Post Correspondence Problem (PCP)

## Introduction

The **Post Correspondence Problem** (PCP) is a famous undecidable problem in computability theory. It was introduced by Emil Post in 1946 and is important because many other undecidability results can be reduced from PCP.

## Problem Definition

### Informal Description

Given a collection of "dominos" where each domino has a top string and a bottom string, can we arrange some sequence of dominos (with repetition allowed) such that the concatenation of top strings equals the concatenation of bottom strings?

### Formal Definition

**Post Correspondence Problem (PCP):**

Given an alphabet Sigma and two lists of n strings over Sigma:

```
List A = (w1, w2, ..., wn)    (top strings)
List B = (x1, x2, ..., xn)    (bottom strings)
```

Does there exist a sequence of indices i1, i2, ..., ik (where k >= 1 and each ij in {1, 2, ..., n}) such that:

```
w_i1 . w_i2 . ... . w_ik = x_i1 . x_i2 . ... . x_ik
```

The sequence (i1, i2, ..., ik) is called a **solution** or **match**.

## Domino Representation

```
A PCP instance with n pairs can be visualized as n dominos:

    Domino 1        Domino 2        Domino 3
   +--------+      +--------+      +--------+
   |   w1   |      |   w2   |      |   w3   |
   +--------+      +--------+      +--------+
   |   x1   |      |   x2   |      |   x3   |
   +--------+      +--------+      +--------+

Finding a solution means selecting a sequence of dominos such that
reading all tops gives the same string as reading all bottoms.
```

## Examples

### Example 1: PCP with a Solution

**Instance:**
```
Domino 1:  top = "a"      bottom = "ab"
Domino 2:  top = "ab"     bottom = "b"
Domino 3:  top = "b"      bottom = "a"

    [1]        [2]        [3]
   +---+      +----+     +---+
   | a |      | ab |     | b |
   +---+      +----+     +---+
   | ab|      | b  |     | a |
   +---+      +----+     +---+
```

**Finding a solution:**
```
Try sequence (1, 3, 1, 2):

Top strings:    a . b . a . ab = abab
Bottom strings: ab . a . ab . b = abab

Match found! Solution: (1, 3, 1, 2)

Visual:
   +---+---+---+----+
   | a | b | a | ab |  = abab
   +---+---+---+----+
   | ab| a | ab| b  |  = abab
   +---+---+---+----+
```

### Example 2: Another PCP with Solution

**Instance:**
```
Domino 1:  top = "1"    bottom = "111"
Domino 2:  top = "10111" bottom = "10"
Domino 3:  top = "10"   bottom = "0"
```

**Solution: (1, 1, 1, 2, 3)**
```
Top:    1 . 1 . 1 . 10111 . 10 = 111101110
Bottom: 111 . 111 . 111 . 10 . 0 = 111101110
```

### Example 3: PCP with No Solution

**Instance:**
```
Domino 1:  top = "ab"   bottom = "a"
Domino 2:  top = "b"    bottom = "ba"

Observation:
- Domino 1: top is longer than bottom
- Domino 2: bottom is longer than top

For any sequence:
- If we use more Domino 1s, top grows faster
- If we use more Domino 2s, bottom grows faster

The strings can never match. NO SOLUTION exists.
```

### Example 4: Systematic Search

**Instance:**
```
Domino 1:  top = "ab"    bottom = "abb"
Domino 2:  top = "ba"    bottom = "a"
Domino 3:  top = "b"     bottom = "bab"
```

**Search tree approach:**
```
Start with each domino as first choice:

[1]: top = "ab", bottom = "abb"
     top is prefix of bottom (ab vs abb)
     Continue searching...

[2]: top = "ba", bottom = "a"
     Neither is prefix of other
     Dead end

[3]: top = "b", bottom = "bab"
     top is prefix of bottom (b vs bab)
     Continue searching...

From [1], try extending:
[1,1]: top = "abab", bottom = "abbabb"
       top is prefix of bottom
[1,2]: top = "abba", bottom = "abba"
       MATCH! Solution: (1, 2)
```

## Modified PCP (MPCP)

The **Modified PCP** has an additional constraint: the first domino must be domino 1.

```
MPCP: Find solution starting with index 1
      i.e., i1 = 1, and find i2, i3, ..., ik

MPCP is also undecidable and is often used as intermediate
step in proofs.
```

## Undecidability of PCP

### Theorem

**The Post Correspondence Problem is undecidable.**

### Proof Sketch (Reduction from Halting Problem)

```
The proof reduces the Halting Problem to MPCP, then MPCP to PCP.

Key idea:
Encode Turing machine computation as a PCP instance where:
- A solution exists if and only if TM halts
- Dominos simulate TM transitions

Steps:
1. Given TM M and input w
2. Construct PCP instance P(M,w) such that:
   - P(M,w) has solution <=> M halts on w
3. Since Halting Problem is undecidable, PCP must be undecidable

The construction uses dominos to:
- Encode configurations
- Simulate transitions
- Detect halting states
```

### Why This Matters

```
PCP's undecidability is useful because:

1. It's simpler than Turing machines
2. Many problems reduce easily from PCP
3. It shows undecidability of:
   - Grammar ambiguity
   - Context-free grammar equivalence
   - Many other formal language problems
```

## Variants of PCP

### 1. Bounded PCP

```
Question: Does PCP have a solution of length <= k?

Bounded PCP IS decidable!
- Finite number of sequences to check
- Simply enumerate all sequences up to length k
```

### 2. Unary PCP

```
PCP over single-symbol alphabet {a}

Unary PCP IS decidable!
- Top string: a^|w_i|
- Bottom string: a^|x_i|
- Reduces to integer equation problem
```

### 3. Binary PCP (2-symbol alphabet)

```
PCP over alphabet {0, 1}

Binary PCP IS undecidable!
- Proved by reducing general PCP to binary PCP
```

### 4. PCP with 2 Dominos

```
PCP with only 2 pairs of strings

This IS decidable!
- Limited search space
- Can be solved algorithmically
```

### 5. PCP with 7+ Dominos

```
PCP with 7 or more pairs

This IS undecidable!
- 7 is the smallest known number for undecidability
- Status of 3-6 dominos is still open
```

## Applications of PCP Undecidability

### 1. CFG Ambiguity

```
Problem: Is a given CFG ambiguous?

Reduction from PCP:
- Convert PCP to CFG where:
  - Grammar generates strings encodings solutions
  - Grammar is ambiguous iff PCP has solution

Therefore: CFG ambiguity is undecidable
```

### 2. CFG Equivalence

```
Problem: Do two CFGs generate the same language?

Undecidable - reduces from PCP
```

### 3. Regular Expression Equivalence with Complement

```
Problem: Are two extended regex (with complement) equivalent?

Undecidable - reduces from PCP
```

## Solved Examples

### Example 5: Detailed Solution Search

**Instance:**
```
Domino 1:  top = "b"     bottom = "bb"
Domino 2:  top = "ab"    bottom = "a"
Domino 3:  top = "bb"    bottom = "ab"
```

**Systematic search:**
```
Level 1 - Single domino:
  [1]: top="b", bottom="bb"      (b is prefix of bb) -> continue
  [2]: top="ab", bottom="a"      (a is prefix of ab) -> continue
  [3]: top="bb", bottom="ab"     (no prefix relation) -> dead end

Level 2 - Two dominos:
  [1,1]: top="bb", bottom="bbbb"  -> continue
  [1,2]: top="bab", bottom="bba"  -> dead end (bab vs bba)
  [1,3]: top="bbb", bottom="bbab" -> continue
  [2,1]: top="abb", bottom="abb"  -> MATCH! Solution: (2,1)
  [2,2]: top="abab", bottom="aa"  -> dead end
  [2,3]: top="abbb", bottom="aab" -> dead end

Solution found: (2, 1)
Verification:
  Top = "ab" + "b" = "abb"
  Bottom = "a" + "bb" = "abb"
```

### Example 6: Proving No Solution Exists

**Instance:**
```
Domino 1:  top = "aa"    bottom = "a"

Only one domino available.
```

**Analysis:**
```
Any solution must use only domino 1:

Sequence (1):     top = "aa",   bottom = "a"     (2 != 1)
Sequence (1,1):   top = "aaaa", bottom = "aa"    (4 != 2)
Sequence (1,1,1): top = "aaaaaa", bottom = "aaa" (6 != 3)

In general:
Sequence of k copies: top length = 2k, bottom length = k

Since 2k != k for k >= 1, NO SOLUTION EXISTS.
```

### Example 7: Multiple Solutions

**Instance:**
```
Domino 1:  top = "a"     bottom = "a"
Domino 2:  top = "a"     bottom = "a"
```

**Analysis:**
```
Every sequence is a solution!

(1): "a" = "a"
(2): "a" = "a"
(1,1): "aa" = "aa"
(1,2): "aa" = "aa"
(1,1,1): "aaa" = "aaa"
...

Infinitely many solutions exist.
```

## Algorithm for Small Instances

```
Procedure TryPCP(A, B, max_depth):
    queue = [([], "", "")]  // (sequence, top_so_far, bottom_so_far)

    while queue not empty:
        (seq, top, bottom) = queue.pop()

        if len(seq) > max_depth:
            continue

        if top == bottom and len(seq) > 0:
            return seq  // Solution found!

        // Pruning: one must be prefix of other
        if not (top is prefix of bottom or bottom is prefix of top):
            continue  // Dead end

        for i in 1 to n:
            new_seq = seq + [i]
            new_top = top + A[i]
            new_bottom = bottom + B[i]
            queue.push((new_seq, new_top, new_bottom))

    return "No solution found within depth limit"
```

## Summary of Decidability Results

| Problem | Decidable? |
|---------|------------|
| General PCP | No |
| PCP with 2 pairs | Yes |
| PCP with 7+ pairs | No |
| Bounded PCP | Yes |
| Unary PCP | Yes |
| Binary PCP | No |
| MPCP | No |

## Key Relationships

```
Reduction chain for undecidability:

Halting Problem (undecidable)
        |
        v (reduces to)
Modified PCP (undecidable)
        |
        v (reduces to)
PCP (undecidable)
        |
        v (reduces to)
CFG Ambiguity (undecidable)
```

## Exam Tips

1. **Domino visualization helps:** Draw the dominos and trace solutions step by step.

2. **Check prefix conditions:** If neither string is a prefix of the other, that branch is a dead end.

3. **Small cases:** For 2-domino PCP, you can decide by analysis. For larger cases, use systematic search.

4. **Remember key facts:**
   - PCP is undecidable
   - Bounded PCP is decidable
   - 7+ dominos sufficient for undecidability

5. **Reduction direction:** PCP reduces TO other problems (proving them undecidable), not FROM them.

## Previous Year Questions

> **UGC-NET June 2023:** The Post Correspondence Problem is:
> a) Decidable
> b) Undecidable
> c) NP-Complete
> d) P-Complete
>
> **Solution:** **(b) Undecidable**

> **UGC-NET Dec 2022:** Given PCP instance with pairs (a, ab), (b, a), (ab, b), find a solution if one exists.
>
> **Solution:** Try sequence (1, 2, 1):
> Top: a + b + a = aba
> Bottom: ab + a + ab = abaab (not equal)
> Try (2, 1, 2): b + a + b = bab, a + ab + a = aaba (not equal)
> Continue searching... Solution exists: verify systematically.

> **GATE 2021:** Which of the following is decidable?
> a) Whether a PCP instance has a solution
> b) Whether a PCP instance has a solution of length at most k
> c) Whether a CFG is ambiguous
> d) Whether two CFGs are equivalent
>
> **Solution:** **(b) Bounded PCP is decidable** - only finite sequences to check.

---

*Add your own notes below:*
