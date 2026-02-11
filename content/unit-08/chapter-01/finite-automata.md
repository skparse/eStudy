---
title: Finite Automata
lastUpdated: 2024-01-15
---

# Finite Automata

## Definition

A **Finite Automaton** (FA) is a mathematical model of computation used to recognize patterns within input. It consists of a finite number of states and transitions between these states based on input symbols.

## Formal Definition

A Finite Automaton is a 5-tuple: **M = (Q, Sigma, delta, q0, F)**

| Component | Description |
|-----------|-------------|
| Q | Finite set of states |
| Sigma | Input alphabet (finite set of symbols) |
| delta | Transition function |
| q0 | Initial/Start state (q0 in Q) |
| F | Set of final/accepting states (F subset of Q) |

## Types of Finite Automata

### 1. Deterministic Finite Automaton (DFA)

In a DFA, for each state and input symbol, there is exactly **one** transition to a next state.

**Transition Function**: delta: Q x Sigma -> Q

**Example DFA**: Accept strings ending with "01"

```
State Diagram:
                    0
              +----------+
              |          |
              v          |
        +--->(q0)-------+
        |     |
        |     | 1
        |     v
        |   (q1)
        |     |
        |     | 0
        |     v
        +--((q2))
              |
              | 1
              v
            (q1)
```

**ASCII State Diagram for DFA accepting strings ending with "01":**

```
          0               1               0
    +----------+    +----------+    +----------+
    |          |    |          |    |          |
    v          |    v          |    v          |
  +----+     +----+         +----+         +======+
  | q0 |---->| q0 |         | q0 |-------->|| q2 ||
  +----+     +----+         +----+   0     +======+
    |                         ^               |
    | 1                       |               | 1
    v                         |               v
  +----+                    +----+          +----+
  | q1 |<-------------------| q2 |<---------| q1 |
  +----+         1          +----+          +----+
```

**Simplified DFA Diagram:**

```
                 0                    1
            +--------+          +---------+
            |        |          |         |
            v        |          v         |
          +---+    +---+  0   +---+  0  +=====+
    ----> |q0 |----|q0 |------|q1 |-----|*q2 |
          +---+    +---+      +---+     +=====+
            |        ^          ^         |
            |   1    |          +---------+
            +--------+               1
```

**Transition Table:**

| Current State | Input 0 | Input 1 |
|---------------|---------|---------|
| -> q0         | q0      | q1      |
| q1            | q2      | q1      |
| *q2           | q0      | q1      |

> Note: -> indicates start state, * indicates final state

### 2. Non-deterministic Finite Automaton (NFA)

In an NFA, for each state and input symbol, there can be **zero, one, or multiple** transitions.

**Transition Function**: delta: Q x Sigma -> 2^Q (power set of Q)

**Features:**
- Multiple transitions for the same input
- Epsilon (epsilon) transitions (transitions without consuming input)
- Accepts if **any** path leads to a final state

**Example NFA**: Accept strings containing "01"

```
ASCII State Diagram:

     0,1           0             1
    +---+        +---+         +---+
    |   |        |   |         |   |
    v   |        v   |         v   |
  +----+       +----+        +=====+
  | q0 |------>| q1 |------->|*q2 |
  +----+  0    +----+   1    +=====+
    ^                          | 0,1
    |                          |
    +--------------------------+
```

**Transition Table (NFA):**

| Current State | Input 0 | Input 1 |
|---------------|---------|---------|
| -> q0         | {q0,q1} | {q0}    |
| q1            | {}      | {q2}    |
| *q2           | {q2}    | {q2}    |

## Epsilon-NFA (NFA with Epsilon Transitions)

An NFA that allows epsilon (empty string) transitions.

```
Example: Accept strings with even number of 0s OR starting with 1

                epsilon
          +----------------+
          |                |
          v                |
        +----+           +----+
  ----> | q0 |--epsilon->| q2 |
        +----+           +----+
          |                |
          | 0              | 1
          v                v
        +----+           +=====+
        | q1 |           |*q3 |
        +----+           +=====+
          |
          | 0
          v
        +=====+
        |*q0 |
        +=====+
```

## Epsilon-Closure

The **epsilon-closure** of a state q is the set of all states reachable from q using only epsilon transitions.

**epsilon-closure(q) = {q} union {all states reachable via epsilon from q}**

**Example Calculation:**

```
Given NFA:
  q0 --epsilon--> q1 --epsilon--> q2

epsilon-closure(q0) = {q0, q1, q2}
epsilon-closure(q1) = {q1, q2}
epsilon-closure(q2) = {q2}
```

## Extended Transition Function

The extended transition function delta* handles strings instead of single symbols.

**Definition:**
- delta*(q, epsilon) = {q}
- delta*(q, wa) = Union of delta(p, a) for all p in delta*(q, w)

## Language Accepted by FA

The language L(M) accepted by a finite automaton M is:

**L(M) = {w in Sigma* | delta*(q0, w) intersection F is not empty}**

In simpler terms: All strings that take the automaton from the start state to at least one final state.

## DFA vs NFA Comparison

| Feature | DFA | NFA |
|---------|-----|-----|
| Transitions per input | Exactly one | Zero or more |
| Epsilon transitions | Not allowed | Allowed |
| Determinism | Deterministic | Non-deterministic |
| Implementation | Easier | Harder |
| Number of states | Generally more | Generally fewer |
| Expressive power | Same | Same |

## Important Properties

1. **Closure Properties**: Regular languages are closed under:
   - Union
   - Intersection
   - Concatenation
   - Kleene star
   - Complement

2. **Equivalence**: DFA, NFA, and epsilon-NFA all recognize the same class of languages (Regular Languages)

3. **Minimization**: Every DFA can be minimized to a unique minimal DFA

## DFA Minimization

**Steps:**
1. Remove unreachable states
2. Create equivalence classes using table-filling algorithm
3. Merge equivalent states

**Table-Filling Algorithm:**

```
Step 1: Mark pairs (p,q) where one is final, one is not
Step 2: For unmarked pairs (p,q), if delta(p,a) and delta(q,a)
        are marked for some input a, mark (p,q)
Step 3: Repeat Step 2 until no more pairs can be marked
Step 4: Merge unmarked pairs (equivalent states)
```

## Examples

### Example 1: DFA for strings divisible by 3 (binary)

```
States represent remainder when divided by 3

         0           1           0           1
    +--------+  +--------+  +--------+  +--------+
    v        |  v        |  v        |  v        |
  +=====+  +---+      +---+      +---+
  |*q0 |-->| q0|      | q1|      | q2|
  +=====+  +---+      +---+      +---+
    |                   ^          |
    | 1                 | 0        | 1
    +----> q1 <---------+          |
           |                       |
           | 1                     v
           +--------> q2 <---------+
```

**Transition Table:**

| State | 0 | 1 |
|-------|---|---|
| *q0   | q0| q1|
| q1    | q2| q0|
| q2    | q1| q2|

### Example 2: DFA for strings with even number of 0s and 1s

```
States: q0 (even 0s, even 1s), q1 (odd 0s, even 1s)
        q2 (even 0s, odd 1s), q3 (odd 0s, odd 1s)

              0                    0
        +----------+         +----------+
        v          |         v          |
      +=====+    +---+     +---+      +---+
----> |*q0 |<--->| q1|     | q2|<---->| q3|
      +=====+    +---+     +---+      +---+
        ^          |         ^          |
        |    1     |         |    1     |
        +----------+---------+----------+
```

## Previous Year Questions

> **UGC-NET June 2023**: Design a DFA that accepts all strings over {0, 1} that start and end with the same symbol.
>
> **Solution**: Need 5 states - start, saw 0, saw 1, ends with 0 after starting with 0, ends with 1 after starting with 1.

> **UGC-NET Dec 2022**: What is the minimum number of states in a DFA that accepts strings over {a, b} where the number of a's is divisible by 3?
>
> **Solution**: **3 states** (for remainder 0, 1, 2 when counting a's mod 3)

> **GATE 2021**: The number of states in the minimal DFA accepting L = {w | w has at least 3 consecutive 0's} is:
>
> **Solution**: **4 states** (tracking 0, 1, 2, 3+ consecutive 0s)

---

*Add your own notes below:*
