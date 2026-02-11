---
title: Pumping Lemma for Regular Languages
lastUpdated: 2024-02-10
---

# Pumping Lemma for Regular Languages

## Introduction

The **Pumping Lemma** is a fundamental theorem used to prove that certain languages are NOT regular. It provides a necessary (but not sufficient) condition for a language to be regular.

## Statement of the Pumping Lemma

**Theorem:** If L is a regular language, then there exists a constant p >= 1 (called the pumping length) such that:

For every string w in L with |w| >= p, w can be divided into three parts w = xyz satisfying:

```
1. |xy| <= p         (x and y together are within first p symbols)
2. |y| >= 1          (y is not empty)
3. xy^i z in L       for all i >= 0  (y can be pumped)
```

## Visual Representation

```
String w with |w| >= p:

+---+---+---+---+---+---+---+---+---+---+---+---+
| a | a | b | b | a | b | b | b | a | a | b | a |
+---+---+---+---+---+---+---+---+---+---+---+---+
|<----- x ----->|<- y ->|<-------- z ---------->|
                |<- p ->|

Constraints:
- |xy| <= p (x and y must be within first p characters)
- |y| >= 1  (y cannot be empty)

Pumping:
- xy^0z = xz        (removing y)
- xy^1z = xyz       (original)
- xy^2z = xyyz      (doubling y)
- xy^3z = xyyyz     (tripling y)
```

## Understanding the Intuition

```
Why does pumping work for regular languages?

DFA with p states, processing string w (|w| >= p):

    state:  q0 -> q1 -> q2 -> ... -> qi -> ... -> qi -> ... -> qf
    input:   a    b    a          a          b         a
                              |<-- y -->|
                              (loop back to same state)

If |w| >= p, by Pigeonhole Principle, some state must repeat.
The substring between repetitions (y) can be:
- Removed (pump 0 times)
- Repeated any number of times
- And the DFA still accepts!
```

## How to Use for Proving Non-Regularity

### Proof Strategy (Adversarial Game)

```
To prove L is NOT regular:

1. Assume L is regular (proof by contradiction)
2. Let p be the pumping length (we don't choose p)
3. Choose a "clever" string w in L with |w| >= p
4. Show that for ANY way of splitting w = xyz satisfying:
   - |xy| <= p
   - |y| >= 1
   The pumped string xy^i z is NOT in L for some i >= 0
5. This contradicts the Pumping Lemma
6. Therefore, L is not regular
```

### Template for Proofs

```
Proof that L is not regular:

Assume L is regular. Then by Pumping Lemma, there exists p >= 1.

Choose w = [specific string] in L with |w| >= p.

Let w = xyz where |xy| <= p and |y| >= 1.

[Analyze what y must contain given the constraints]

Consider xy^i z for i = [specific value]:
[Show this string is NOT in L]

This contradicts that L is regular.
Therefore, L is NOT regular.
```

## Classic Examples

### Example 1: L = {a^n b^n | n >= 0}

**Claim:** L is not regular.

**Proof:**
```
Assume L is regular with pumping length p.

Choose w = a^p b^p (clearly in L, |w| = 2p >= p)

Let w = xyz where |xy| <= p and |y| >= 1.

Since |xy| <= p, and w starts with p a's:
    xy consists only of a's
    Therefore, y = a^k for some k >= 1

Consider xy^2 z = xy.y.z:
    = a^p . a^k . b^p
    = a^(p+k) b^p

Since k >= 1, we have p+k != p
Therefore a^(p+k) b^p is NOT in L.

This contradicts the Pumping Lemma.
Therefore, L = {a^n b^n | n >= 0} is NOT regular.
```

**Visualization:**
```
w = a a a ... a a b b b ... b b
    |<-- p -->|   |<-- p -->|

w = xyz where xy is within first p symbols:
    |<-- x -->|<- y ->|<---- z ---->|
    a a ... a   a...a   a...a b...b
                 ^y contains only a's

Pumping y twice:
    a a ... a a...a a...a a...a b...b
              |<- y ->|<- y ->|
    Now we have MORE a's than b's!
```

### Example 2: L = {a^(n^2) | n >= 0}

**Claim:** L (strings of a's with perfect square length) is not regular.

**Proof:**
```
Assume L is regular with pumping length p.

Choose w = a^(p^2) (clearly in L, |w| = p^2 >= p)

Let w = xyz where |xy| <= p and |y| >= 1.

Let |y| = k where 1 <= k <= p.

Consider xy^2 z:
    |xy^2 z| = |w| + |y| = p^2 + k

We need to show p^2 + k is NOT a perfect square.

Since 1 <= k <= p:
    p^2 < p^2 + k <= p^2 + p < p^2 + 2p + 1 = (p+1)^2

Therefore p^2 < p^2 + k < (p+1)^2

So p^2 + k lies strictly between consecutive perfect squares.
Therefore p^2 + k is NOT a perfect square.

This contradicts that xy^2 z should be in L.
Therefore, L is NOT regular.
```

### Example 3: L = {ww | w in {a,b}*}

**Claim:** L is not regular.

**Proof:**
```
Assume L is regular with pumping length p.

Choose w = a^p b a^p b (in L since it's (a^p b)(a^p b))
|w| = 2p + 2 >= p

Let w = xyz where |xy| <= p and |y| >= 1.

Since |xy| <= p, and w starts with p a's:
    y = a^k for some k >= 1

Consider xy^0 z = xz:
    = a^(p-k) b a^p b

For this to be in L, it must be vv for some v.
But |xz| = 2p + 2 - k, which is odd when k is odd.
If k is even, then a^(p-k) b a^p b cannot be of form vv
since the two halves would need equal a's before b.

More simply: a^(p-k) b a^p b has unequal number of a's in first
and second halves, so it's NOT of form vv.

This contradicts the Pumping Lemma.
Therefore, L is NOT regular.
```

### Example 4: L = {a^i b^j | i > j}

**Claim:** L is not regular.

**Proof:**
```
Assume L is regular with pumping length p.

Choose w = a^(p+1) b^p (in L since p+1 > p)
|w| = 2p + 1 >= p

Let w = xyz where |xy| <= p and |y| >= 1.

Since |xy| <= p < p+1 (number of a's):
    y = a^k for some k >= 1

Consider xy^0 z = xz:
    = a^(p+1-k) b^p

Since k >= 1:
    p + 1 - k <= p

So number of a's <= number of b's.
Therefore a^(p+1-k) b^p is NOT in L.

This contradicts the Pumping Lemma.
Therefore, L is NOT regular.
```

### Example 5: L = {0^n 1^n 2^n | n >= 0}

**Claim:** L is not regular.

**Proof:**
```
Assume L is regular with pumping length p.

Choose w = 0^p 1^p 2^p (in L, |w| = 3p >= p)

Let w = xyz where |xy| <= p and |y| >= 1.

Since |xy| <= p, and w starts with p 0's:
    y = 0^k for some k >= 1

Consider xy^2 z:
    = 0^(p+k) 1^p 2^p

Since k >= 1, we have more 0's than 1's and 2's.
Therefore 0^(p+k) 1^p 2^p is NOT in L.

This contradicts the Pumping Lemma.
Therefore, L is NOT regular.
```

## Languages That ARE Regular (Pumping Lemma Doesn't Help)

The Pumping Lemma can only prove NON-regularity. Some irregular-looking languages are actually regular:

```
Example: L = {a^n b^m | n, m >= 0}

This IS regular! (It's just a*b*)

Even though it looks similar to {a^n b^n}, there's no
constraint relating n and m.

DFA:
    +---+  a   +---+  b   +---+
--> |q0 |----->|q0 |----->|q1 |
    +---+      +---+      +---+
                ^    b     |
                +----------+
```

## Common Mistakes to Avoid

### Mistake 1: Wrong String Choice

```
BAD: For L = {a^n b^n}, choosing w = ab
     This has |w| = 2 which might be < p!

GOOD: Choose w = a^p b^p (guaranteed |w| >= p)
```

### Mistake 2: Fixing the Split

```
BAD: "Let x = epsilon, y = aa, z = bb..."
     You cannot choose the split! The adversary does.

GOOD: "For ANY split xyz with |xy| <= p and |y| >= 1..."
```

### Mistake 3: Wrong Pumping Direction

```
BAD: Only checking xy^2 z

GOOD: Check the value of i that gives contradiction.
      Sometimes i = 0 works (removing y).
      Sometimes i = 2 or higher is needed.
```

## Pumping Lemma Game Visualization

```
YOU                          ADVERSARY (Pumping Lemma)
----                         --------------------------
                        <--  Chooses p >= 1

Choose w in L           -->
(with |w| >= p)

                        <--  Splits w = xyz
                             (|xy| <= p, |y| >= 1)

Choose i >= 0           -->
Show xy^i z not in L

If you always win regardless of adversary's moves:
L is NOT regular!
```

## Summary Table: Common Non-Regular Languages

| Language | String Choice | Why Pumping Fails |
|----------|---------------|-------------------|
| {a^n b^n} | a^p b^p | y contains only a's |
| {a^n b^n c^n} | a^p b^p c^p | y contains only a's |
| {ww} | a^p b a^p b | y contains only a's |
| {a^(n^2)} | a^(p^2) | p^2 + k not a square |
| {a^(2^n)} | a^(2^p) | 2^p + k not power of 2 |
| {a^n b^m : n > m} | a^(p+1) b^p | Removing y breaks inequality |
| {a^p : p prime} | a^q (q prime > p) | q + k or q - k not prime |

## Advanced: Pumping Lemma for Context-Free Languages

```
The CFL Pumping Lemma has a similar structure but:
- Splits into 5 parts: w = uvxyz
- Conditions: |vxy| <= p, |vy| >= 1
- Pump v and y together: uv^i xy^i z in L

This is used to prove languages like {a^n b^n c^n} are not CFL.
```

## Exam Tips

1. **Always use p in your string:** Choose w involving p (e.g., a^p, a^p b^p, not just ab).

2. **Don't fix the split:** Argue for ALL possible splits satisfying the constraints.

3. **|xy| <= p is crucial:** This constraint limits where y can be in the string.

4. **Try i = 0 first:** Removing y (pumping down) often gives the easiest contradiction.

5. **Perfect squares/primes:** Use number theory - show the pumped length isn't in the required set.

6. **Necessary but not sufficient:** Pumping Lemma cannot PROVE regularity; it can only DISPROVE it.

## Previous Year Questions

> **UGC-NET June 2023:** Which of the following languages over {a, b} is regular?
> a) {a^n b^n | n >= 1}
> b) {a^n b^m | n != m}
> c) {a^n b^m | n, m >= 0}
> d) {ww^R | w in {a,b}*}
>
> **Solution:** **(c) {a^n b^m}** is regular (a*b*). Others require counting or matching.

> **UGC-NET Dec 2022:** Using Pumping Lemma, prove that L = {a^n b^(2n) | n >= 0} is not regular.
>
> **Solution:** Choose w = a^p b^(2p). Since |xy| <= p, y = a^k. Pumping gives a^(p+k) b^(2p), which violates 2n condition.

> **GATE 2020:** The pumping length for the minimal DFA accepting L = (a+b)*abb is:
>
> **Solution:** The minimal DFA has 4 states, so pumping length p = **4**.

---

*Add your own notes below:*
