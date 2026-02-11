---
title: Formal Language Basics
lastUpdated: 2024-02-10
---

# Formal Language Basics

## Introduction

Formal language theory provides the mathematical foundation for understanding computation, automata, and compilers. It defines the precise structure of languages that computers can recognize and process.

## Fundamental Definitions

### Alphabet (Sigma)

An **alphabet** is a finite, non-empty set of symbols.

**Examples:**
- Binary alphabet: Sigma = {0, 1}
- English lowercase: Sigma = {a, b, c, ..., z}
- Programming tokens: Sigma = {if, else, while, id, num, +, -, ...}

### Symbol

A **symbol** is an atomic element from an alphabet. Also called a letter or character.

### String (Word)

A **string** is a finite sequence of symbols from an alphabet.

**Notation:**
- String w over alphabet Sigma
- Length of string: |w|
- Empty string: epsilon (length 0)

**Examples over Sigma = {a, b}:**
- w = ab (length 2)
- w = aabba (length 5)
- w = epsilon (length 0)

### String Operations

#### 1. Concatenation

Joining two strings end-to-end.

```
If x = ab and y = cd, then xy = abcd

Properties:
- |xy| = |x| + |y|
- x . epsilon = epsilon . x = x  (identity)
- (xy)z = x(yz)                  (associative)
- xy != yx in general            (not commutative)
```

#### 2. Reversal

Reversing the order of symbols.

```
If w = abc, then w^R = cba

Properties:
- (w^R)^R = w
- (xy)^R = y^R x^R
- epsilon^R = epsilon
```

#### 3. Power (Exponentiation)

Concatenating a string with itself n times.

```
w^0 = epsilon
w^1 = w
w^2 = ww
w^n = w . w^(n-1)

Example: If w = ab
- w^0 = epsilon
- w^1 = ab
- w^2 = abab
- w^3 = ababab
```

#### 4. Prefix, Suffix, and Substring

For string w = abc:

```
Prefixes: epsilon, a, ab, abc
Suffixes: epsilon, c, bc, abc
Substrings: epsilon, a, b, c, ab, bc, abc

Proper prefix: Prefix that is not the whole string
Proper suffix: Suffix that is not the whole string
```

## Kleene Star and Kleene Plus

### Kleene Star (Sigma*)

The set of **all strings** (including epsilon) that can be formed from alphabet Sigma.

```
Sigma* = Sigma^0 U Sigma^1 U Sigma^2 U Sigma^3 U ...

For Sigma = {a, b}:
Sigma* = {epsilon, a, b, aa, ab, ba, bb, aaa, aab, ...}
```

### Kleene Plus (Sigma+)

The set of **all non-empty strings** from alphabet Sigma.

```
Sigma+ = Sigma^1 U Sigma^2 U Sigma^3 U ...
Sigma+ = Sigma* - {epsilon}

For Sigma = {a, b}:
Sigma+ = {a, b, aa, ab, ba, bb, aaa, aab, ...}
```

**Relationship:**
```
Sigma* = Sigma+ U {epsilon}
Sigma+ = Sigma* . Sigma = Sigma . Sigma*
```

## Language

### Definition

A **language** L over alphabet Sigma is any subset of Sigma*.

```
L is a subset of Sigma*
```

**Examples over Sigma = {0, 1}:**
- L1 = {} (empty language)
- L2 = {epsilon}
- L3 = {0, 1, 00, 11}
- L4 = {0^n 1^n | n >= 0} = {epsilon, 01, 0011, 000111, ...}
- L5 = Sigma* (all strings)

### Language Cardinality

```
|L| = number of strings in L

- Finite language: |L| is finite
- Infinite language: |L| is infinite (countably infinite)
```

## Operations on Languages

### 1. Union

```
L1 U L2 = {w | w in L1 or w in L2}

Example:
L1 = {a, ab}, L2 = {b, ba}
L1 U L2 = {a, ab, b, ba}
```

### 2. Intersection

```
L1 intersection L2 = {w | w in L1 and w in L2}

Example:
L1 = {a, ab, abc}, L2 = {ab, abc, abcd}
L1 intersection L2 = {ab, abc}
```

### 3. Complement

```
L' = Sigma* - L = {w in Sigma* | w not in L}

Example: If L = {strings starting with 0}
L' = {strings not starting with 0} = {epsilon} U {strings starting with 1}
```

### 4. Concatenation

```
L1 . L2 = {xy | x in L1 and y in L2}

Example:
L1 = {a, ab}, L2 = {c, cd}
L1 . L2 = {ac, acd, abc, abcd}
```

### 5. Kleene Star of Language

```
L* = L^0 U L^1 U L^2 U L^3 U ...
   = {epsilon} U L U LL U LLL U ...

L^0 = {epsilon}
L^1 = L
L^n = L . L^(n-1)

Example:
L = {a, bb}
L^0 = {epsilon}
L^1 = {a, bb}
L^2 = {aa, abb, bba, bbbb}
L* = {epsilon, a, bb, aa, abb, bba, bbbb, aaa, ...}
```

### 6. Kleene Plus of Language

```
L+ = L^1 U L^2 U L^3 U ...
L+ = L* - {epsilon}  (only if epsilon not in L)
L+ = L . L* = L* . L

Note: If epsilon in L, then L+ = L*
```

### 7. Reversal of Language

```
L^R = {w^R | w in L}

Example:
L = {ab, cd, ef}
L^R = {ba, dc, fe}
```

### 8. Difference

```
L1 - L2 = {w | w in L1 and w not in L2}
L1 - L2 = L1 intersection L2'
```

## Properties of Language Operations

### Closure Properties Table

| Operation | Formula | Notes |
|-----------|---------|-------|
| Union | L1 U L2 | Commutative, Associative |
| Intersection | L1 intersection L2 | Commutative, Associative |
| Concatenation | L1 . L2 | Associative, NOT Commutative |
| Kleene Star | L* | Always contains epsilon |
| Complement | L' = Sigma* - L | Depends on Sigma |

### Identities and Properties

```
Identity Elements:
- L U {} = L                   (union identity)
- L intersection Sigma* = L    (intersection identity)
- L . {epsilon} = {epsilon} . L = L  (concatenation identity)

Annihilator Elements:
- L intersection {} = {}
- L . {} = {}

Idempotent Laws:
- L U L = L
- L intersection L = L

De Morgan's Laws:
- (L1 U L2)' = L1' intersection L2'
- (L1 intersection L2)' = L1' U L2'

Star Properties:
- {}* = {epsilon}
- {epsilon}* = {epsilon}
- (L*)* = L*
- L* . L* = L*
- L+ = L . L* = L* . L
```

## Homomorphism

A **homomorphism** h is a function from Sigma* to Delta* such that:
- h(epsilon) = epsilon
- h(xy) = h(x)h(y)

```
h is defined by specifying h(a) for each symbol a in Sigma

Example:
h(0) = ab, h(1) = c
h(011) = h(0)h(1)h(1) = ab.c.c = abcc
```

**Inverse Homomorphism:**
```
h^(-1)(L) = {w in Sigma* | h(w) in L}
```

## Grammar Notation Preview

```
Grammar G = (V, T, P, S) where:

V = Variables (non-terminals)
T = Terminals (alphabet)
P = Production rules
S = Start symbol

Example:
G = ({S, A}, {a, b}, P, S)
P: S -> aA
   A -> b | aA

This generates: L(G) = {a^n b | n >= 1}
```

## Important Counting Results

### Number of Strings

```
Over alphabet with |Sigma| = k symbols:

Strings of length n: k^n
Strings of length <= n: (k^(n+1) - 1) / (k - 1)
Strings of length < n: (k^n - 1) / (k - 1)

Example (Sigma = {0, 1}, k = 2):
- Length 3 strings: 2^3 = 8
- Length <= 3 strings: 1 + 2 + 4 + 8 = 15
```

### Number of Languages

```
Over Sigma* (infinite), there are uncountably many languages.
This is why not all languages can be recognized by finite automata!
```

## Solved Examples

### Example 1: String Operations

**Problem:** Given w = abba over Sigma = {a, b}, find:
1. |w|
2. w^R
3. w^2
4. All prefixes

**Solution:**
```
1. |w| = 4

2. w^R = abba reversed = abba (palindrome!)

3. w^2 = abba.abba = abbaabba

4. Prefixes: {epsilon, a, ab, abb, abba}
```

### Example 2: Language Operations

**Problem:** Let L1 = {a, ab} and L2 = {b, ba}. Find:
1. L1 U L2
2. L1 . L2
3. L1^2

**Solution:**
```
1. L1 U L2 = {a, ab, b, ba}

2. L1 . L2 = {ab, aba, abb, abba}
   (a.b = ab, a.ba = aba, ab.b = abb, ab.ba = abba)

3. L1^2 = L1 . L1 = {aa, aab, aba, abab}
   (a.a = aa, a.ab = aab, ab.a = aba, ab.ab = abab)
```

### Example 3: Kleene Star

**Problem:** Let L = {ab, c}. List elements of L* up to length 4.

**Solution:**
```
L^0 = {epsilon}
L^1 = {ab, c}
L^2 = {abab, abc, cab, cc}
L^3 would include strings of length 5 or 6

L* (up to length 4) = {epsilon, ab, c, cc, abc, cab, ccc, abab, abcc, ccab, cccc}

Note: Length 4 strings from L^2: abab, abcc, ccab, cccc
      Length 3 strings: abc, cab, ccc
```

### Example 4: Proving Language Properties

**Problem:** Prove that (L1 U L2)* = (L1* U L2*)*

**Solution:**
```
This is actually NOT always true. Counterexample:

Let L1 = {a}, L2 = {b}

(L1 U L2)* = {a, b}* = all strings over {a, b}
           = {epsilon, a, b, aa, ab, ba, bb, ...}

L1* = {epsilon, a, aa, aaa, ...}
L2* = {epsilon, b, bb, bbb, ...}
L1* U L2* = {epsilon, a, b, aa, bb, aaa, bbb, ...}
(L1* U L2*)* = same as L1* U L2* = does NOT include ab, ba, etc.

Therefore: (L1 U L2)* != (L1* U L2*)* in general

However: (L1* . L2*)* = (L1 U L2)* is TRUE
```

## Common Exam Patterns

```
Pattern 1: Counting strings
Q: How many strings of length 5 over {0, 1}?
A: 2^5 = 32

Pattern 2: Language description
Q: Describe L = {w in {a,b}* | |w| is even}
A: All strings with even length, including epsilon

Pattern 3: Operation result
Q: If L = {a}, what is L*?
A: L* = {epsilon, a, aa, aaa, ...} = {a^n | n >= 0}

Pattern 4: Closure properties
Q: Is the set of finite languages closed under concatenation?
A: No. {a}* is infinite but results from finite languages.
```

## Exam Tips

1. **Empty vs Epsilon:** The empty language {} and {epsilon} are different. {} has no strings, {epsilon} has one string (the empty string).

2. **Star Always Includes Epsilon:** L* always contains epsilon, even if L = {} (in which case {}* = {epsilon}).

3. **Concatenation Order Matters:** L1.L2 != L2.L1 in general.

4. **Counting Questions:** Remember k^n for n-length strings over k symbols.

5. **Sigma* is Infinite:** Even for a single-symbol alphabet, Sigma* is countably infinite.

6. **Language vs String:** A language is a SET of strings. Don't confuse string operations with language operations.

## Previous Year Questions

> **UGC-NET June 2023:** If Sigma = {0, 1}, how many strings of length exactly 4 are in Sigma*?
>
> **Solution:** 2^4 = **16 strings**

> **UGC-NET Dec 2022:** For L = {ab, a}, what is |L^2|?
>
> **Solution:** L^2 = {abab, aba, aab, aa}, so |L^2| = **4**

> **GATE 2021:** Which of the following is true?
> a) {}* = {}
> b) {epsilon}* = {}
> c) {}* = {epsilon}
> d) L+ always contains epsilon
>
> **Solution:** **(c) {}* = {epsilon}** because any language raised to power 0 gives {epsilon}

---

*Add your own notes below:*
