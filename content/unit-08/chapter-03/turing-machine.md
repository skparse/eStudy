---
title: Turing Machine Basics
lastUpdated: 2024-01-15
---

# Turing Machine Basics

## Definition

A **Turing Machine** (TM) is the most powerful computational model, capable of simulating any algorithm. It was introduced by Alan Turing in 1936 and forms the theoretical foundation for modern computers.

## Formal Definition

A Turing Machine is a 7-tuple: **M = (Q, Sigma, Gamma, delta, q0, B, F)**

| Component | Description |
|-----------|-------------|
| Q | Finite set of states |
| Sigma | Input alphabet (subset of Gamma, not including B) |
| Gamma | Tape alphabet (includes Sigma and blank) |
| delta | Transition function |
| q0 | Initial state |
| B | Blank symbol (B in Gamma - Sigma) |
| F | Set of final/accepting states |

**Transition Function**:
```
delta: Q x Gamma -> Q x Gamma x {L, R}

delta(q, X) = (p, Y, D) means:
  - In state q, reading X
  - Go to state p
  - Write Y (replacing X)
  - Move head in direction D (Left or Right)
```

## TM Components

```
Turing Machine Architecture:

        +-----+-----+-----+-----+-----+-----+-----+-----+
 Tape:  | B   | a   | a   | b   | b   | B   | B   | ... |
        +-----+-----+-----+-----+-----+-----+-----+-----+
                      ^
                      |
                +-----+-----+
    Head:       | Read/Write |
                +-----+-----+
                      |
                +-----+-----+
   Control:     |  State q  |
                +-----------+

The tape is infinite in both directions
```

## Configuration (Instantaneous Description)

A **configuration** represents the complete state of the TM at any moment:

```
Configuration: X1X2...Xi-1 q Xi...Xn

- X1X2...Xn is the tape contents (non-blank portion)
- q is the current state
- Head is on Xi (first symbol after q)
```

### Configuration Transitions

```
Movement Right: X1...Xi-1 q XiXi+1...Xn
                |- X1...Xi-1 Y p Xi+1...Xn

If delta(q, Xi) = (p, Y, R)

Movement Left:  X1...Xi-1 q XiXi+1...Xn
                |- X1...Xi-2 p Xi-1 Y Xi+1...Xn

If delta(q, Xi) = (p, Y, L)
```

## Example 1: TM for L = {0^n 1^n | n >= 1}

```
Strategy:
1. Replace leftmost 0 with X
2. Move right to find leftmost 1, replace with Y
3. Move left to find leftmost 0
4. Repeat until all 0s are X and all 1s are Y
5. Accept

States: q0 (start), q1 (moving right), q2 (moving left),
        q3 (checking done), qf (accept)

Transitions:
delta(q0, 0) = (q1, X, R)  -- Mark 0
delta(q1, 0) = (q1, 0, R)  -- Skip 0s
delta(q1, Y) = (q1, Y, R)  -- Skip Ys
delta(q1, 1) = (q2, Y, L)  -- Mark 1
delta(q2, Y) = (q2, Y, L)  -- Skip Ys
delta(q2, 0) = (q2, 0, L)  -- Skip 0s
delta(q2, X) = (q0, X, R)  -- Back to start
delta(q0, Y) = (q3, Y, R)  -- All 0s marked, check 1s
delta(q3, Y) = (q3, Y, R)  -- Skip Ys
delta(q3, B) = (qf, B, R)  -- Accept
```

**Transition Table:**

| State | 0 | 1 | X | Y | B |
|-------|---|---|---|---|---|
| q0 | (q1,X,R) | - | - | (q3,Y,R) | - |
| q1 | (q1,0,R) | (q2,Y,L) | - | (q1,Y,R) | - |
| q2 | (q2,0,L) | - | (q0,X,R) | (q2,Y,L) | - |
| q3 | - | - | - | (q3,Y,R) | (qf,B,R) |
| qf | - | - | - | - | - |

**Trace for input "0011":**

```
q0 0011
Xq1 011
X0q1 11
X0Yq2 1  (error - should be X0q2 Y1)

Let me redo:
q0 0011B
Xq1 011B
X0q1 11B
X0Yq2 1B  -- wrong, trace again

Correct trace:
q0 0011
X q1 011     -- mark first 0
X0 q1 11     -- skip 0
X0Y q2 1     -- mark first 1, go left
X0 q2 Y1    -- move left
X q2 0Y1    -- move left
q2 X0Y1     -- move left
X q0 0Y1    -- found X, move right
XX q1 Y1    -- mark second 0
XXY q1 1    -- skip Y
XXY q2 Y    -- mark second 1, at rightmost
XX q2 YY    -- move left
X q2 XYY    -- move left (past X)
XX q0 YY    -- found X, move right
XXY q3 Y    -- no more 0s, check Ys
XXYY q3 B   -- skip Y
ACCEPT at qf
```

## Example 2: TM as a Function Computer (Unary Addition)

```
Compute: f(m, n) = m + n
Input format: 0^m 1 0^n (m zeros, separator 1, n zeros)
Output: 0^(m+n)

Strategy: Replace the 1 with 0, erase one 0 from end

delta(q0, 0) = (q0, 0, R)  -- Skip 0s
delta(q0, 1) = (q1, 0, R)  -- Replace 1 with 0
delta(q1, 0) = (q1, 0, R)  -- Skip 0s
delta(q1, B) = (q2, B, L)  -- Reached end
delta(q2, 0) = (q3, B, L)  -- Erase last 0
```

## Types of Turing Machines

### 1. Standard TM
- Single tape, single head
- One-way infinite or two-way infinite tape

### 2. Multi-tape TM

```
Multiple tapes, each with own head:

Tape 1: | a | b | a | B | ...
              ^
Tape 2: | X | Y | B | B | ...
          ^
Tape 3: | 1 | 1 | 0 | B | ...
                  ^
```

**Equivalent to standard TM** (can simulate with single tape)

### 3. Multi-head TM
- Single tape with multiple read/write heads
- Equivalent to standard TM

### 4. Non-deterministic TM (NTM)
- delta can have multiple transitions for same (state, symbol)
- Accepts if ANY computation path accepts
- Equivalent to deterministic TM (but may be exponentially slower)

### 5. Two-way Infinite Tape TM
- Tape extends infinitely in both directions
- Equivalent to one-way infinite tape

### 6. Multi-dimensional TM
- 2D or higher dimensional tape
- Equivalent to standard TM

## TM as Language Acceptor

A TM **accepts** a string w if:
```
q0 w |-* alpha qf beta

for some qf in F, starting from initial configuration
```

### Acceptance Types

**1. Accept by Final State**: Reach a final state
**2. Accept by Halting**: Machine halts (no valid transition)

## Language Classes

```
L(M) = {w | M accepts w}

Recursively Enumerable (RE): Languages accepted by some TM
Recursive (Decidable): Languages where TM always halts
```

## TM Halting Behaviors

For input w, a TM can:

1. **Halt and Accept**: Enter accepting state
2. **Halt and Reject**: Enter rejecting state or no valid transition
3. **Loop Forever**: Never halt

```
Decision Problem:
  - Decidable: TM always halts (accepts or rejects)
  - Semi-decidable: TM halts on accept, may loop on reject
```

## Church-Turing Thesis

> "Any function that can be computed by an algorithm can be computed by a Turing Machine."

This is a thesis, not a theorem - it cannot be proven but is widely accepted.

## Universal Turing Machine (UTM)

A **Universal TM** can simulate any other TM:
- Input: Encoded description of TM M and input w
- Behavior: Simulates M on w

```
UTM(encode(M), w) behaves like M(w)
```

This concept is the theoretical basis for stored-program computers.

## Encoding Turing Machines

TMs can be encoded as binary strings:

```
Encoding scheme:
- States: q1, q2, ... -> 0, 00, 000, ...
- Symbols: X1, X2, ... -> 0, 00, 000, ...
- Transitions encoded as tuples

Example encoding:
  delta(qi, Xj) = (qk, Xl, D)
  -> 0^i 1 0^j 1 0^k 1 0^l 1 d

where d = 0 for L, d = 00 for R
```

## Complexity Comparison

| Model | Power | Example Language |
|-------|-------|------------------|
| DFA/NFA | Regular | a*b* |
| PDA | Context-Free | a^n b^n |
| LBA | Context-Sensitive | a^n b^n c^n |
| TM | Recursively Enumerable | Halting Problem |

## Previous Year Questions

> **UGC-NET June 2023**: Design a TM to accept L = {a^n b^n c^n | n >= 1}
>
> **Solution Strategy**:
> 1. Mark one 'a' as X
> 2. Move right, mark one 'b' as Y
> 3. Move right, mark one 'c' as Z
> 4. Move left to find next 'a'
> 5. Repeat until all marked

> **GATE 2022**: A TM with 2 states can recognize:
> a) Only finite languages
> b) Only regular languages
> c) Some non-regular languages
> d) All RE languages
>
> **Solution**: **c) Some non-regular languages** - Even 2 states with infinite tape can recognize non-regular languages

> **UGC-NET Dec 2022**: Which is more powerful?
> a) TM with one tape
> b) TM with two tapes
> c) Both are equivalent
> d) Depends on the language
>
> **Solution**: **c) Both are equivalent** - Multi-tape TMs can be simulated by single-tape TMs

---

*Add your own notes below:*
