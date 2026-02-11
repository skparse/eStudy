---
title: Regular Expressions
lastUpdated: 2024-01-15
---

# Regular Expressions

## Definition

A **Regular Expression** (RE or Regex) is a sequence of characters that defines a search pattern. In formal language theory, regular expressions describe exactly the class of regular languages.

## Basic Building Blocks

| Symbol | Name | Description | Example |
|--------|------|-------------|---------|
| a | Literal | Matches the character 'a' | `a` matches "a" |
| epsilon | Empty string | Matches empty string | epsilon matches "" |
| phi | Empty set | Matches nothing | L(phi) = {} |

## Operations on Regular Expressions

### 1. Union (Alternation): R1 + R2 or R1 | R2

Matches strings in either R1 or R2.

```
L(R1 + R2) = L(R1) union L(R2)

Example: a + b matches "a" or "b"
         (ab + cd) matches "ab" or "cd"
```

### 2. Concatenation: R1R2 or R1.R2

Matches strings formed by concatenating a string from R1 with a string from R2.

```
L(R1R2) = {xy | x in L(R1) and y in L(R2)}

Example: ab matches "ab"
         (a+b)(c+d) matches "ac", "ad", "bc", "bd"
```

### 3. Kleene Star (Closure): R*

Matches zero or more repetitions of R.

```
L(R*) = {epsilon} union L(R) union L(RR) union L(RRR) union ...

Example: a* matches "", "a", "aa", "aaa", ...
         (ab)* matches "", "ab", "abab", "ababab", ...
```

### 4. Kleene Plus: R+

Matches one or more repetitions of R.

```
L(R+) = L(R) union L(RR) union L(RRR) union ...
R+ = RR* = R*R

Example: a+ matches "a", "aa", "aaa", ... (not empty string)
```

## Precedence Rules

From highest to lowest:

| Precedence | Operator | Example |
|------------|----------|---------|
| 1 (highest)| Kleene Star (*) | a* |
| 2 | Concatenation | ab |
| 3 (lowest) | Union (+) | a + b |

**Example with precedence:**
```
ab*c + d = (a(b*)c) + d
         = {ac, abc, abbc, abbbc, ...} union {d}
```

## Common Regular Expression Patterns

| Language | Regular Expression |
|----------|-------------------|
| Strings starting with 'a' | a(a+b)* |
| Strings ending with 'b' | (a+b)*b |
| Strings containing "ab" | (a+b)*ab(a+b)* |
| Even length strings | ((a+b)(a+b))* |
| Odd length strings | (a+b)((a+b)(a+b))* |
| Strings with even number of a's | (b*ab*ab*)* |
| Strings not containing "aa" | (b + ab)*(a + epsilon) |
| All binary strings | (0+1)* |
| Strings with at least one 0 | (0+1)*0(0+1)* |

## Identities and Properties

### Algebraic Laws

| Property | Identity |
|----------|----------|
| Union Identity | R + phi = R |
| Union with self | R + R = R |
| Concatenation Identity | R.epsilon = epsilon.R = R |
| Concatenation with phi | R.phi = phi.R = phi |
| Distributive | R(S + T) = RS + RT |
| | (R + S)T = RT + ST |

### Kleene Star Properties

```
phi* = epsilon
epsilon* = epsilon
R** = R*
R*R* = R*
(R*)* = R*
(R + S)* = (R*S*)*
(RS)* = epsilon + R(SR)*S
R(SR)* = (RS)*R
```

## Arden's Theorem

Used to solve regular expression equations.

**Statement**: If P and Q are regular expressions over alphabet Sigma, and P does not contain epsilon, then:

```
R = Q + RP has a unique solution R = QP*
```

**Application**: Converting FA to Regular Expression

**Example:**
```
Given equations:
  q0 = epsilon + q0.a + q1.b
  q1 = q0.b + q1.a

Step 1: Solve q1 using Arden's theorem
  q1 = q0.b + q1.a
  q1 = q0.b.a* (applying R = Q + RP => R = QP*)

Step 2: Substitute in q0
  q0 = epsilon + q0.a + q0.b.a*.b
  q0 = epsilon + q0(a + ba*b)
  q0 = (a + ba*b)* (applying Arden's theorem)
```

## Converting DFA to Regular Expression

### State Elimination Method

**Steps:**
1. Add new start state with epsilon transition to original start
2. Add new final state with epsilon transitions from original finals
3. Eliminate intermediate states one by one
4. Combine parallel edges

**Example:**

```
Original DFA:
        a           b
  (q0) ---> (q1) ---> ((q2))
   |         ^
   +----b----+

After adding new start/final:
  (qs) --epsilon--> (q0) --a--> (q1) --b--> ((q2)) --epsilon--> (qf)

Eliminate q1:
  (qs) --epsilon--> (q0) --ab--> ((q2)) --epsilon--> (qf)
                     |              ^
                     +-----b-------+

Eliminate q0:
  (qs) --(ab+b)--> ((q2)) --epsilon--> (qf)

Final RE: (ab + b)* = (a+epsilon)b (simplified)
```

## Converting Regular Expression to NFA

### Thompson's Construction

Build NFA for each basic RE and combine using these rules:

**1. For symbol 'a':**
```
  (q0) --a--> ((q1))
```

**2. For R1 + R2 (Union):**
```
            epsilon    +----[NFA for R1]----+    epsilon
               +------>|                    |------+
               |       +--------------------+      |
  (new_start)--+                                   +-->(new_final)
               |       +--------------------+      |
               +------>|   [NFA for R2]    |------+
            epsilon    +--------------------+    epsilon
```

**3. For R1R2 (Concatenation):**
```
  (start)--> [NFA for R1] --epsilon--> [NFA for R2] -->(final)
```

**4. For R* (Kleene Star):**
```
                        epsilon
                    +------------+
                    |            |
                    v            |
  (new_start)--epsilon-->[NFA for R]--epsilon-->(new_final)
       |                                              ^
       +----------------epsilon-----------------------+
```

## Pumping Lemma for Regular Languages

Used to prove a language is **NOT** regular.

**Statement**: For any regular language L, there exists a pumping length p such that any string s in L with |s| >= p can be divided into three parts: s = xyz where:

1. |y| > 0 (y is not empty)
2. |xy| <= p
3. For all i >= 0, xy^i z is in L

**Using Pumping Lemma to prove non-regularity:**

**Example**: Prove L = {a^n b^n | n >= 0} is not regular.

```
Proof by contradiction:
1. Assume L is regular with pumping length p
2. Choose s = a^p b^p (clearly in L and |s| >= p)
3. s = xyz where |xy| <= p, so y = a^k for some k > 0
4. Consider xy^2z = a^(p+k) b^p
5. This has more a's than b's, so not in L
6. Contradiction! Therefore L is not regular.
```

## Regular Expression Examples

### Example 1: Strings over {a, b} with exactly two a's

```
RE: b*ab*ab*
```

### Example 2: Strings over {0, 1} where every 0 is followed by 11

```
RE: (1 + 011)*
```

### Example 3: Strings over {a, b} with no consecutive a's

```
RE: b*(ab+)*a? = (b + ab)*(epsilon + a)
```

### Example 4: Binary strings divisible by 2 (ending in 0)

```
RE: (0 + 1)*0
```

### Example 5: Strings starting and ending with same symbol

```
RE: a(a+b)*a + b(a+b)*b + a + b
```

## Important Conversions Table

| FA Type | Regular Expression |
|---------|-------------------|
| Accept all strings | (a+b)* or Sigma* |
| Accept empty string only | epsilon |
| Accept no strings | phi |
| At least one 'a' | (a+b)*a(a+b)* |
| Exactly one 'a' | b*ab* |
| At most one 'a' | b* + b*ab* |

## Previous Year Questions

> **UGC-NET June 2023**: Write a regular expression for the language over {0, 1} consisting of strings that do not contain "00" as a substring.
>
> **Solution**: **(1 + 01)*(0 + epsilon)**

> **UGC-NET Dec 2022**: The regular expression (0+1)*0(0+1)*0(0+1)* represents which language?
>
> **Solution**: **Strings containing at least two 0's**

> **GATE 2021**: Which of the following regular expressions represents all strings over {a,b} where every 'a' is immediately preceded by 'b'?
>
> **Solution**: **b*(ba)*** (every 'a' must have 'b' before it)

---

*Add your own notes below:*
