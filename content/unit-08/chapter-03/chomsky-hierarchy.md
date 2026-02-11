---
title: Chomsky Hierarchy
lastUpdated: 2024-02-10
---

# Chomsky Hierarchy

## Introduction

The **Chomsky Hierarchy** is a containment hierarchy of classes of formal grammars, described by Noam Chomsky in 1956. It classifies grammars into four types based on the form of their production rules, each corresponding to different computational models and language classes.

## The Four Types

```
Chomsky Hierarchy (most to least restrictive):

Type 3: Regular Grammars
    |
    v (subset)
Type 2: Context-Free Grammars
    |
    v (subset)
Type 1: Context-Sensitive Grammars
    |
    v (subset)
Type 0: Unrestricted Grammars (Recursively Enumerable)
```

## Visual Representation

```
+--------------------------------------------------+
|                                                  |
|  Type 0 - Recursively Enumerable Languages       |
|  (Turing Machines)                               |
|                                                  |
|  +------------------------------------------+    |
|  |                                          |    |
|  |  Type 1 - Context-Sensitive Languages    |    |
|  |  (Linear Bounded Automata)               |    |
|  |                                          |    |
|  |  +----------------------------------+    |    |
|  |  |                                  |    |    |
|  |  |  Type 2 - Context-Free Languages |    |    |
|  |  |  (Pushdown Automata)             |    |    |
|  |  |                                  |    |    |
|  |  |  +------------------------+      |    |    |
|  |  |  |                        |      |    |    |
|  |  |  |  Type 3 - Regular      |      |    |    |
|  |  |  |  Languages (FA)        |      |    |    |
|  |  |  |                        |      |    |    |
|  |  |  +------------------------+      |    |    |
|  |  +----------------------------------+    |    |
|  +------------------------------------------+    |
+--------------------------------------------------+
```

## Detailed Type Descriptions

### Type 3: Regular Grammars

**Production Rule Form:**
```
Right-Linear Grammar:
    A -> aB    (non-terminal -> terminal followed by non-terminal)
    A -> a     (non-terminal -> terminal)
    A -> epsilon  (allowed for start symbol only)

Left-Linear Grammar:
    A -> Ba    (non-terminal -> non-terminal followed by terminal)
    A -> a
    A -> epsilon

Where: A, B are non-terminals; a is a terminal
```

**Characteristics:**
- Equivalent to Finite Automata (DFA/NFA)
- Equivalent to Regular Expressions
- Cannot count or match patterns (no memory)
- Most restricted but efficiently recognizable

**Example:**
```
Grammar for L = {a^n b | n >= 0}:
    S -> aS | b

Derivation of "aab":
    S => aS => aaS => aab
```

### Type 2: Context-Free Grammars (CFG)

**Production Rule Form:**
```
    A -> alpha

Where: A is a single non-terminal
       alpha is any string of terminals and non-terminals
       (alpha can be empty, giving A -> epsilon)
```

**Characteristics:**
- Equivalent to Pushdown Automata (PDA)
- Can handle nested structures (parentheses, blocks)
- Used for programming language syntax
- Left side must be exactly one non-terminal

**Example:**
```
Grammar for L = {a^n b^n | n >= 0}:
    S -> aSb | epsilon

Derivation of "aabb":
    S => aSb => aaSbb => aabb
```

### Type 1: Context-Sensitive Grammars (CSG)

**Production Rule Form:**
```
    alpha A beta -> alpha gamma beta

Where: A is a non-terminal
       alpha, beta are strings of terminals/non-terminals
       gamma is a non-empty string
       |alpha A beta| <= |alpha gamma beta|

Simplified form:
    alpha -> beta  where |alpha| <= |beta|
    (productions don't decrease string length)
```

**Characteristics:**
- Equivalent to Linear Bounded Automata (LBA)
- Can express more complex counting
- Productions never shorten the string
- More powerful than CFG but less practical

**Example:**
```
Grammar for L = {a^n b^n c^n | n >= 1}:
    S -> aSBC | aBC
    CB -> BC
    aB -> ab
    bB -> bb
    bC -> bc
    cC -> cc

Derivation of "aabbcc":
    S => aSBC => aaBCBC => aaBBCC => aabBCC
      => aabbCC => aabbcC => aabbcc
```

### Type 0: Unrestricted Grammars (Phrase Structure)

**Production Rule Form:**
```
    alpha -> beta

Where: alpha contains at least one non-terminal
       beta can be any string (including epsilon)
       No restrictions on production form
```

**Characteristics:**
- Equivalent to Turing Machines
- Most powerful grammar class
- Languages may be undecidable
- Productions can shorten strings

**Example:**
```
Grammar that can generate any recursively enumerable language.
No practical restrictions - any valid production allowed.
```

## Comparison Table

| Type | Grammar | Automaton | Language | Production Form |
|------|---------|-----------|----------|-----------------|
| 3 | Regular | FA (DFA/NFA) | Regular | A -> aB or A -> a |
| 2 | Context-Free | PDA | CFL | A -> alpha |
| 1 | Context-Sensitive | LBA | CSL | alpha -> beta, |alpha| <= |beta| |
| 0 | Unrestricted | TM | RE | alpha -> beta |

## Automaton Comparison

```
+--------------------+------------------+-------------------+
| Automaton          | Memory           | Acceptance        |
+--------------------+------------------+-------------------+
| Finite Automaton   | No memory        | State-based       |
| (DFA/NFA)          | (finite states)  |                   |
+--------------------+------------------+-------------------+
| Pushdown Automaton | Stack            | State + empty     |
| (PDA)              | (LIFO)           | stack             |
+--------------------+------------------+-------------------+
| Linear Bounded     | Tape = input     | State-based       |
| Automaton (LBA)    | length           |                   |
+--------------------+------------------+-------------------+
| Turing Machine     | Infinite tape    | Halt in accept    |
| (TM)               |                  | state             |
+--------------------+------------------+-------------------+
```

## Language Examples by Type

### Regular Languages (Type 3)
```
- L = {a^n | n >= 0}           (any number of a's)
- L = {w | w ends with ab}
- L = {w | |w| is even}
- L = (a|b)*abb                 (strings ending in "abb")
- All finite languages
```

### Context-Free but Not Regular (Type 2 - Type 3)
```
- L = {a^n b^n | n >= 0}       (equal a's and b's)
- L = {ww^R | w in Sigma*}     (palindromes)
- L = {balanced parentheses}
- L = {a^n b^m | n <= m}
```

### Context-Sensitive but Not CF (Type 1 - Type 2)
```
- L = {a^n b^n c^n | n >= 1}   (equal a's, b's, c's)
- L = {ww | w in Sigma*}       (repeated strings)
- L = {a^(n^2) | n >= 1}       (square numbers)
- L = {a^(2^n) | n >= 0}       (powers of 2)
```

### Recursively Enumerable but Not CS (Type 0 - Type 1)
```
- L = {<M> | M halts on empty input}
- Languages involving Turing machine acceptance
- Diagonalization languages
```

## Closure Properties

```
+-------------+-------+-------+--------+-------+-------+--------+
| Operation   | Type 3| Type 2| Type 1 | Type 0| Notes          |
+-------------+-------+-------+--------+-------+----------------+
| Union       |  Yes  |  Yes  |  Yes   |  Yes  | All closed     |
| Concatenation| Yes  |  Yes  |  Yes   |  Yes  | All closed     |
| Kleene Star |  Yes  |  Yes  |  Yes   |  Yes  | All closed     |
| Intersection|  Yes  |  No*  |  Yes   |  Yes  | *CFL not closed|
| Complement  |  Yes  |  No*  |  Yes   |  No*  | *See notes     |
| Homomorphism|  Yes  |  Yes  |  No    |  Yes  |                |
| Inverse Hom |  Yes  |  Yes  |  Yes   |  Yes  |                |
+-------------+-------+-------+--------+-------+----------------+

* CFLs not closed under intersection or complement
* RE languages not closed under complement
```

## Decidability Properties

```
+----------------------+--------+--------+---------+--------+
| Property             | Type 3 | Type 2 | Type 1  | Type 0 |
+----------------------+--------+--------+---------+--------+
| Membership (w in L?) |  Yes   |  Yes   |  Yes    |  No    |
| Emptiness (L = {}?)  |  Yes   |  Yes   |  No     |  No    |
| Finiteness           |  Yes   |  Yes   |  No     |  No    |
| Equivalence          |  Yes   |  No    |  No     |  No    |
| Subset               |  Yes   |  No    |  No     |  No    |
| Universality         |  Yes   |  No    |  No     |  No    |
+----------------------+--------+--------+---------+--------+
```

## Linear Bounded Automaton (LBA)

```
LBA is a restricted Turing Machine where:
- Tape is limited to input length
- Head cannot move beyond input boundaries

+---+---+---+---+---+---+---+
| # | a | b | c | a | b | # |   <- Bounded tape
+---+---+---+---+---+---+---+
      ^
      |
    Head (cannot go past # markers)

LBA = TM with space O(n) where n = input length
```

## Proving Language Classification

### Proving a Language is NOT Regular (Type 3)
```
Use Pumping Lemma for Regular Languages
- Choose appropriate string w with |w| >= p
- Show pumping leads to contradiction
```

### Proving a Language is NOT Context-Free (Type 2)
```
Use Pumping Lemma for CFLs
- Five-part division: w = uvxyz
- |vxy| <= p, |vy| >= 1
- Show pumping uv^i xy^i z leads to contradiction
```

### Proving a Language IS Regular
```
- Construct DFA/NFA
- Construct regular expression
- Construct right-linear grammar
```

### Proving a Language IS Context-Free
```
- Construct CFG
- Construct PDA
```

## Example: Classifying Languages

### Example 1: L = {a^n b^n | n >= 0}
```
Step 1: Is it Regular?
  - Apply Pumping Lemma with w = a^p b^p
  - Pumping y (all a's) gives a^(p+k) b^p
  - NOT REGULAR

Step 2: Is it Context-Free?
  - CFG: S -> aSb | epsilon
  - YES, it's Context-Free

Classification: Type 2 (CFL but not Regular)
```

### Example 2: L = {a^n b^n c^n | n >= 1}
```
Step 1: Is it Context-Free?
  - Apply CFL Pumping Lemma
  - For w = a^p b^p c^p, vxy can't contain all three symbols
  - Pumping disturbs balance
  - NOT Context-Free

Step 2: Is it Context-Sensitive?
  - CSG exists (shown earlier)
  - YES, it's Context-Sensitive

Classification: Type 1 (CSL but not CFL)
```

### Example 3: L = {ww | w in {a,b}*}
```
This language (copying) is:
- NOT Context-Free (CFL Pumping Lemma)
- IS Context-Sensitive (CSG exists)

Classification: Type 1
```

## Memory Model Intuition

```
+---------------+------------------------------------------+
| Type          | Memory Intuition                         |
+---------------+------------------------------------------+
| Regular       | No memory - just remember current state  |
| (Type 3)      | Cannot count arbitrarily                 |
+---------------+------------------------------------------+
| Context-Free  | Stack - can match nested patterns        |
| (Type 2)      | LIFO access only                         |
+---------------+------------------------------------------+
| Context-Sens. | Limited tape - can compare/copy patterns |
| (Type 1)      | Polynomial space                         |
+---------------+------------------------------------------+
| Unrestricted  | Unlimited tape - full computation        |
| (Type 0)      | May not halt                             |
+---------------+------------------------------------------+
```

## Quick Classification Guide

```
To classify a language:

1. Can a finite automaton recognize it?
   - No counting needed? -> Probably Regular
   - Needs arbitrary counting? -> At least CFL

2. Does it need to match/compare patterns?
   - Simple nesting (a^n b^n)? -> CFL
   - Three-way matching (a^n b^n c^n)? -> CSL
   - Copying (ww)? -> CSL

3. Is it decidable?
   - Yes, with bounded space -> At most CSL
   - Involves halting problem -> RE (Type 0)
```

## Exam Tips

1. **Hierarchy is strict:** Type 3 strictly subset Type 2 strictly subset Type 1 strictly subset Type 0.

2. **Key language examples:**
   - a^n b^n: CFL (Type 2)
   - a^n b^n c^n: CSL (Type 1)
   - ww: CSL (Type 1)
   - ww^R (palindrome): CFL (Type 2)

3. **Production rules matter:**
   - One non-terminal on left -> CFG
   - Non-decreasing length -> CSG
   - Any form -> Unrestricted

4. **Closure under intersection:**
   - CFLs NOT closed
   - All others ARE closed

5. **Remember equivalences:**
   - Type 3 = FA = Regex
   - Type 2 = PDA
   - Type 1 = LBA
   - Type 0 = TM

## Previous Year Questions

> **UGC-NET June 2023:** Which type of grammar generates context-sensitive languages?
> a) Type 0  b) Type 1  c) Type 2  d) Type 3
>
> **Solution:** **(b) Type 1**

> **UGC-NET Dec 2022:** The language L = {a^n b^n c^n | n >= 1} is:
> a) Regular
> b) Context-Free but not Regular
> c) Context-Sensitive but not Context-Free
> d) Recursively Enumerable but not Context-Sensitive
>
> **Solution:** **(c) Context-Sensitive but not Context-Free**

> **GATE 2021:** Which of the following is TRUE?
> a) CFLs are closed under intersection
> b) CSLs are closed under complement
> c) Regular languages are not closed under complement
> d) RE languages are closed under complement
>
> **Solution:** **(b) CSLs are closed under complement**

---

*Add your own notes below:*
