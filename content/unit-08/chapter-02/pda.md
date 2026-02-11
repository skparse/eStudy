---
title: Pushdown Automata
lastUpdated: 2024-01-15
---

# Pushdown Automata (PDA)

## Definition

A **Pushdown Automaton** (PDA) is a finite automaton augmented with a **stack**. PDAs recognize exactly the class of **context-free languages**, making them more powerful than finite automata.

## Formal Definition

A PDA is a 7-tuple: **M = (Q, Sigma, Gamma, delta, q0, Z0, F)**

| Component | Description |
|-----------|-------------|
| Q | Finite set of states |
| Sigma | Input alphabet |
| Gamma | Stack alphabet |
| delta | Transition function |
| q0 | Initial state (q0 in Q) |
| Z0 | Initial stack symbol (Z0 in Gamma) |
| F | Set of final states (F subset of Q) |

**Transition Function**:
```
delta: Q x (Sigma union {epsilon}) x Gamma -> finite subsets of Q x Gamma*
```

A transition delta(q, a, X) = {(p1, gamma1), (p2, gamma2), ...} means:
- In state q
- Reading input a (or epsilon for no input)
- With X on top of stack
- Can move to state pi and replace X with gammai

## PDA Configuration

A **configuration** (or instantaneous description) is a triple: **(q, w, gamma)**

- q: current state
- w: remaining input
- gamma: current stack contents (leftmost symbol is top)

**Configuration Transition**:
```
(q, aw, Xbeta) |- (p, w, alphabeta)

if (p, alpha) is in delta(q, a, X)
```

## Acceptance Modes

### 1. Acceptance by Final State

A string w is accepted if:
```
(q0, w, Z0) |-* (qf, epsilon, gamma)

where qf in F and gamma is any stack content
```

### 2. Acceptance by Empty Stack

A string w is accepted if:
```
(q0, w, Z0) |-* (q, epsilon, epsilon)

Stack becomes empty after reading entire input
```

### Equivalence

Both acceptance modes are equivalent in power - any language accepted by one mode can be accepted by the other (with appropriate PDA modification).

## Example 1: PDA for L = {a^n b^n | n >= 1}

```
M = ({q0, q1, q2}, {a, b}, {A, Z0}, delta, q0, Z0, {q2})

Transitions:
delta(q0, a, Z0) = {(q0, AZ0)}    -- Push A on first 'a'
delta(q0, a, A)  = {(q0, AA)}     -- Push A for each 'a'
delta(q0, b, A)  = {(q1, epsilon)} -- Pop A on first 'b', go to q1
delta(q1, b, A)  = {(q1, epsilon)} -- Pop A for each 'b'
delta(q1, epsilon, Z0) = {(q2, Z0)} -- Accept if stack has only Z0
```

**ASCII State Diagram:**

```
                a, Z0 -> AZ0        b, A -> epsilon
                a, A -> AA
              +----------+        +----------+
              |          |        |          |
              v          |        v          |
  Start    (q0)---------+      (q1)---------+
    |         |                   |
    +-------->+                   | epsilon, Z0 -> Z0
              |     b, A -> eps   v
              +---------------->((q2))
```

**Trace for input "aabb":**

```
(q0, aabb, Z0)
|- (q0, abb, AZ0)       -- push A
|- (q0, bb, AAZ0)       -- push A
|- (q1, b, AZ0)         -- pop A, change state
|- (q1, epsilon, Z0)    -- pop A
|- (q2, epsilon, Z0)    -- ACCEPT
```

## Example 2: PDA for Palindromes (w w^R)

```
M = ({q0, q1, q2}, {a, b}, {A, B, Z0}, delta, q0, Z0, {q2})

Transitions:
-- Push phase (guess first half)
delta(q0, a, Z0) = {(q0, AZ0)}
delta(q0, b, Z0) = {(q0, BZ0)}
delta(q0, a, A)  = {(q0, AA)}
delta(q0, a, B)  = {(q0, AB)}
delta(q0, b, A)  = {(q0, BA)}
delta(q0, b, B)  = {(q0, BB)}

-- Guess middle (non-deterministic)
delta(q0, epsilon, A) = {(q1, A)}
delta(q0, epsilon, B) = {(q1, B)}
delta(q0, epsilon, Z0) = {(q1, Z0)}

-- Pop phase (verify second half)
delta(q1, a, A) = {(q1, epsilon)}
delta(q1, b, B) = {(q1, epsilon)}
delta(q1, epsilon, Z0) = {(q2, Z0)}
```

## Example 3: PDA for Balanced Parentheses

```
Acceptance by empty stack:
M = ({q0}, {(, )}, {Z}, delta, q0, Z, {})

delta(q0, (, Z) = {(q0, ZZ)}    -- Push on (
delta(q0, (, Z) = {(q0, ZZ)}    -- Push on (
delta(q0, ), Z) = {(q0, epsilon)} -- Pop on )
```

## Deterministic vs Non-deterministic PDA

### Deterministic PDA (DPDA)

A PDA is deterministic if for every configuration, there is at most one possible move:

```
For all q in Q, a in Sigma union {epsilon}, X in Gamma:
1. |delta(q, a, X)| <= 1
2. If delta(q, epsilon, X) is not empty, then delta(q, a, X) = empty for all a
```

### DPDA vs NPDA

| Feature | DPDA | NPDA |
|---------|------|------|
| Languages | Deterministic CFLs | All CFLs |
| Power | Less powerful | More powerful |
| Closure under complement | Yes | No |
| Parsing | Efficient (linear) | Backtracking needed |

**Example of inherently non-deterministic CFL**:
```
L = {ww^R | w in {a,b}*}  -- palindromes

Requires non-determinism to guess the middle
```

## Converting CFG to PDA

Every CFG can be converted to an equivalent PDA.

**Construction:**

Given CFG G = (V, T, P, S), construct PDA:
```
M = ({q}, T, V union T, delta, q, S, {})

For each production A -> alpha:
  delta(q, epsilon, A) contains (q, alpha)

For each terminal a:
  delta(q, a, a) = {(q, epsilon)}

Acceptance by empty stack.
```

**Example:**

```
CFG: S -> aSb | epsilon

PDA:
  delta(q, epsilon, S) = {(q, aSb), (q, epsilon)}
  delta(q, a, a) = {(q, epsilon)}
  delta(q, b, b) = {(q, epsilon)}
```

## Converting PDA to CFG

Every PDA can be converted to an equivalent CFG (proof that PDAs and CFGs are equivalent).

**Key idea**: Create non-terminal [q, A, p] representing:
"Starting in state q with A on stack, reach state p with A popped"

## Two-Stack PDA

A PDA with **two stacks** is equivalent in power to a **Turing Machine** and can recognize recursively enumerable languages.

## Transition Table Notation

**Format**: (state, input, stack top) -> (new state, stack operation)

| Current | Input | Stack Top | Next State | Stack Action |
|---------|-------|-----------|------------|--------------|
| q0 | a | Z0 | q0 | push A |
| q0 | a | A | q0 | push A |
| q0 | b | A | q1 | pop |
| q1 | b | A | q1 | pop |
| q1 | epsilon | Z0 | q2 | no change |

## Stack Operations Summary

| Operation | Notation | Description |
|-----------|----------|-------------|
| Push B | X -> BX | Add B above X |
| Pop | X -> epsilon | Remove X |
| Replace | X -> B | Replace X with B |
| No change | X -> X | Keep X |
| Push multiple | X -> ABC | Replace X with ABC (A on top) |

## Languages and Automata Hierarchy

```
Regular Languages (FA)
       |
       | (subset)
       v
Deterministic CFLs (DPDA)
       |
       | (subset)
       v
Context-Free Languages (NPDA)
       |
       | (subset)
       v
Context-Sensitive Languages
       |
       | (subset)
       v
Recursively Enumerable (Turing Machine)
```

## Important Properties

1. **Every regular language is context-free** (FA is PDA with no stack usage)

2. **CFLs closed under**:
   - Union: L1 union L2
   - Concatenation: L1.L2
   - Kleene star: L*

3. **CFLs NOT closed under**:
   - Intersection
   - Complement

4. **CFL intersection Regular = CFL** (useful for proofs)

## Previous Year Questions

> **UGC-NET June 2023**: Design a PDA that accepts L = {a^n b^m | n <= m <= 2n}.
>
> **Solution**: Push two symbols for each 'a', pop one or two for each 'b'.
> ```
> delta(q0, a, Z) = {(q0, AAZ)}
> delta(q0, a, A) = {(q0, AAA)}
> delta(q0, b, A) = {(q1, epsilon), (q1, A)}  -- pop 1 or keep 1
> delta(q1, b, A) = {(q1, epsilon)}
> delta(q1, epsilon, Z) = {(q2, epsilon)}
> ```

> **GATE 2022**: Which of the following is TRUE?
> a) DPDA and NPDA have same expressive power
> b) Every CFL is accepted by some DPDA
> c) Every DCFL is closed under complement
> d) CFLs are closed under intersection
>
> **Solution**: **c) Every DCFL is closed under complement**

> **UGC-NET Dec 2022**: The language L = {wcw^R | w in {a,b}*} is:
> a) Regular
> b) DCFL but not regular
> c) CFL but not DCFL
> d) Not CFL
>
> **Solution**: **b) DCFL** (the 'c' marks the middle, making it deterministic)

---

*Add your own notes below:*
