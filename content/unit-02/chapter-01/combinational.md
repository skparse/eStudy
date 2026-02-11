---
title: "Combinational Circuits"
lastUpdated: "2026-02-10"
---

# Combinational Circuits

Combinational circuits produce outputs that depend only on the current inputs, with no memory of previous states.

---

## Characteristics

| Property | Description |
|----------|-------------|
| Memory | No memory elements |
| Output | Depends only on current inputs |
| Feedback | No feedback paths |
| Examples | Adders, Multiplexers, Decoders |

```
                    ┌─────────────────┐
   Inputs ─────────►│  Combinational  │─────────► Outputs
   (n bits)         │     Circuit     │          (m bits)
                    └─────────────────┘
```

---

## Half Adder

Adds two single bits and produces a sum and carry.

### Truth Table

| A | B | Sum | Carry |
|---|---|-----|-------|
| 0 | 0 |  0  |   0   |
| 0 | 1 |  1  |   0   |
| 1 | 0 |  1  |   0   |
| 1 | 1 |  0  |   1   |

### Equations
```
Sum = A ⊕ B = A'B + AB'
Carry = A · B
```

### Circuit Diagram
```
        ┌─────┐
   A ───┤     │
        │ XOR ├─── Sum
   B ───┤     │
    │   └─────┘
    │   ┌─────┐
    └───┤     │
        │ AND ├─── Carry
   B ───┤     │
        └─────┘
```

---

## Full Adder

Adds three single bits (two inputs + carry-in) and produces sum and carry-out.

### Truth Table

| A | B | Cᵢₙ | Sum | Cₒᵤₜ |
|---|---|-----|-----|------|
| 0 | 0 |  0  |  0  |  0   |
| 0 | 0 |  1  |  1  |  0   |
| 0 | 1 |  0  |  1  |  0   |
| 0 | 1 |  1  |  0  |  1   |
| 1 | 0 |  0  |  1  |  0   |
| 1 | 0 |  1  |  0  |  1   |
| 1 | 1 |  0  |  0  |  1   |
| 1 | 1 |  1  |  1  |  1   |

### Equations
```
Sum = A ⊕ B ⊕ Cᵢₙ
Cₒᵤₜ = AB + Cᵢₙ(A ⊕ B)
```

### Circuit Using Two Half Adders
```
              Half Adder 1      Half Adder 2
        A ──────┬───────┐          ┌───────────── Sum
                │  HA   ├──────────┤   HA   │
        B ──────┴───────┤    S1    └───────┬┘
                    C1  │                  │
                        │          Cᵢₙ ────┘
                        │               C2
                        └──────┬OR├──────── Cₒᵤₜ
                               │  │
                        C2 ────┘  └────
```

---

## Ripple Carry Adder (n-bit)

Chains full adders to add n-bit numbers.

### 4-bit Ripple Carry Adder
```
    A₃ B₃        A₂ B₂        A₁ B₁        A₀ B₀
     │ │          │ │          │ │          │ │
     ▼ ▼          ▼ ▼          ▼ ▼          ▼ ▼
   ┌─────┐      ┌─────┐      ┌─────┐      ┌─────┐
   │ FA  │◄─────│ FA  │◄─────│ FA  │◄─────│ FA  │◄── C₀ (0)
   └──┬──┘      └──┬──┘      └──┬──┘      └──┬──┘
      │            │            │            │
   C₄ │         S₃ │         S₂ │         S₁ │         S₀
      ▼            ▼            ▼            ▼
   Overflow      Sum₃        Sum₂        Sum₁        Sum₀
```

### Propagation Delay
```
Total Delay = n × (Delay of one FA)

For n-bit adder: t = n × 2Δt (where Δt is gate delay)
```

---

## Carry Look-Ahead Adder (CLA)

Faster adder that computes carries in parallel.

### Key Concepts
```
Generate (G): Gᵢ = Aᵢ · Bᵢ     (carry generated at stage i)
Propagate (P): Pᵢ = Aᵢ ⊕ Bᵢ    (carry propagated through stage i)

Carry equations:
C₁ = G₀ + P₀C₀
C₂ = G₁ + P₁C₁ = G₁ + P₁G₀ + P₁P₀C₀
C₃ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀
C₄ = G₃ + P₃G₂ + P₃P₂G₁ + P₃P₂P₁G₀ + P₃P₂P₁P₀C₀
```

### Comparison: Ripple vs CLA

| Feature | Ripple Carry | Carry Look-Ahead |
|---------|--------------|------------------|
| Speed | O(n) | O(log n) |
| Hardware | Less | More |
| Complexity | Simple | Complex |
| Cost | Low | High |

---

## Subtractor

### Half Subtractor

| A | B | Difference | Borrow |
|---|---|------------|--------|
| 0 | 0 |     0      |   0    |
| 0 | 1 |     1      |   1    |
| 1 | 0 |     1      |   0    |
| 1 | 1 |     0      |   0    |

```
Difference = A ⊕ B
Borrow = A' · B
```

### Full Subtractor

```
Difference = A ⊕ B ⊕ Bᵢₙ
Bₒᵤₜ = A'B + Bᵢₙ(A ⊕ B)'
```

---

## Multiplexer (MUX)

Selects one of several input lines and forwards it to output.

### 2:1 MUX

```
            ┌───────┐
   I₀ ──────┤       │
            │  MUX  ├───── Y
   I₁ ──────┤  2:1  │
            └───┬───┘
                │
               S₀
```

**Equation:** Y = S₀'I₀ + S₀I₁

### 4:1 MUX

```
            ┌───────┐
   I₀ ──────┤       │
   I₁ ──────┤  MUX  │
   I₂ ──────┤  4:1  ├───── Y
   I₃ ──────┤       │
            └───┬───┘
               ││
              S₁S₀
```

**Equation:** Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃

### MUX Specifications

| MUX Size | Inputs | Select Lines | Formula |
|----------|--------|--------------|---------|
| 2:1 | 2 | 1 | 2¹ = 2 |
| 4:1 | 4 | 2 | 2² = 4 |
| 8:1 | 8 | 3 | 2³ = 8 |
| 16:1 | 16 | 4 | 2⁴ = 16 |
| 2ⁿ:1 | 2ⁿ | n | — |

### Implementing Functions with MUX

**Example:** Implement F(A,B,C) = Σm(1,2,6,7) using 8:1 MUX

Connect minterms to '1' and others to '0':
```
I₀ = 0    (m₀)
I₁ = 1    (m₁)
I₂ = 1    (m₂)
I₃ = 0    (m₃)
I₄ = 0    (m₄)
I₅ = 0    (m₅)
I₆ = 1    (m₆)
I₇ = 1    (m₇)

Select lines: S₂=A, S₁=B, S₀=C
```

---

## Demultiplexer (DEMUX)

Routes a single input to one of several outputs based on select lines.

### 1:4 DEMUX

```
               ┌────────┐
               │        ├───── Y₀
   Input ──────┤ DEMUX  ├───── Y₁
               │  1:4   ├───── Y₂
               │        ├───── Y₃
               └────┬───┘
                   ││
                  S₁S₀
```

**Equations:**
```
Y₀ = Input · S₁' · S₀'
Y₁ = Input · S₁' · S₀
Y₂ = Input · S₁ · S₀'
Y₃ = Input · S₁ · S₀
```

---

## Decoder

Converts n-bit binary input to 2ⁿ outputs (one-hot encoding).

### 2:4 Decoder

```
              ┌────────┐
              │        ├───── Y₀ (= A'B')
   A ─────────┤Decoder ├───── Y₁ (= A'B)
   B ─────────┤  2:4   ├───── Y₂ (= AB')
              │        ├───── Y₃ (= AB)
              └────────┘
```

### 2:4 Decoder Truth Table

| A | B | Y₀ | Y₁ | Y₂ | Y₃ |
|---|---|----|----|----|----|
| 0 | 0 | 1  | 0  | 0  | 0  |
| 0 | 1 | 0  | 1  | 0  | 0  |
| 1 | 0 | 0  | 0  | 1  | 0  |
| 1 | 1 | 0  | 0  | 0  | 1  |

### 3:8 Decoder

```
              ┌────────┐
              │        ├───── Y₀ (000)
   A ─────────┤        ├───── Y₁ (001)
   B ─────────┤Decoder ├───── Y₂ (010)
   C ─────────┤  3:8   ├───── Y₃ (011)
              │        ├───── Y₄ (100)
              │        ├───── Y₅ (101)
              │        ├───── Y₆ (110)
              │        ├───── Y₇ (111)
              └────────┘
```

### Implementing Functions with Decoder

**Example:** Implement F(A,B,C) = Σm(1,3,5,7) using 3:8 decoder

```
   A ─────┐   ┌────────┐
   B ─────┼───┤Decoder ├─── Y₁ ───┐
   C ─────┘   │  3:8   ├─── Y₃ ───┼──┬─OR─── F
              │        ├─── Y₅ ───┘  │
              │        ├─── Y₇ ──────┘
              └────────┘
```

---

## Encoder

Converts 2ⁿ inputs to n-bit binary output (reverse of decoder).

### 4:2 Encoder Truth Table

| D₃ | D₂ | D₁ | D₀ | A₁ | A₀ |
|----|----|----|----|----|-----|
| 0  | 0  | 0  | 1  | 0  | 0   |
| 0  | 0  | 1  | 0  | 0  | 1   |
| 0  | 1  | 0  | 0  | 1  | 0   |
| 1  | 0  | 0  | 0  | 1  | 1   |

### Priority Encoder

Handles multiple active inputs by selecting highest priority.

**4:2 Priority Encoder:**

| D₃ | D₂ | D₁ | D₀ | Y₁ | Y₀ | V |
|----|----|----|----|----|-----|---|
| 0  | 0  | 0  | 0  | X  | X   | 0 |
| 0  | 0  | 0  | 1  | 0  | 0   | 1 |
| 0  | 0  | 1  | X  | 0  | 1   | 1 |
| 0  | 1  | X  | X  | 1  | 0   | 1 |
| 1  | X  | X  | X  | 1  | 1   | 1 |

V = Valid output indicator

---

## Comparator

Compares two binary numbers.

### 1-bit Comparator

| A | B | A>B | A=B | A<B |
|---|---|-----|-----|-----|
| 0 | 0 |  0  |  1  |  0  |
| 0 | 1 |  0  |  0  |  1  |
| 1 | 0 |  1  |  0  |  0  |
| 1 | 1 |  0  |  1  |  0  |

```
A > B = A · B'
A = B = A ⊙ B = AB + A'B'
A < B = A' · B
```

### 4-bit Comparator (74LS85)
```
         ┌───────────────┐
   A₃-A₀ │               │
         │   4-bit       ├── A > B
   B₃-B₀ │  Comparator   ├── A = B
         │               ├── A < B
   (A>B)ᵢₙ│               │
   (A=B)ᵢₙ│               │
   (A<B)ᵢₙ│               │
         └───────────────┘
```

---

## Parity Generator/Checker

### Even Parity Generator

Generates parity bit so total number of 1s is even.

```
Parity = D₀ ⊕ D₁ ⊕ D₂ ⊕ D₃ ⊕ ... ⊕ Dₙ₋₁
```

### Example: 3-bit Even Parity

| D₂ | D₁ | D₀ | P (even) |
|----|----|----|----------|
| 0  | 0  | 0  |    0     |
| 0  | 0  | 1  |    1     |
| 0  | 1  | 0  |    1     |
| 0  | 1  | 1  |    0     |
| 1  | 0  | 0  |    1     |
| 1  | 0  | 1  |    0     |
| 1  | 1  | 0  |    0     |
| 1  | 1  | 1  |    1     |

---

## Solved Examples

### Example 1: Design a 4:1 MUX using 2:1 MUXes

```
                    ┌───────┐
   I₀ ──────────────┤       │
                    │ 2:1   ├──────┐
   I₁ ──────────────┤ MUX   │      │
                    └───┬───┘      │    ┌───────┐
                       S₀          └────┤       │
                                        │ 2:1   ├──── Y
                    ┌───────┐      ┌────┤ MUX   │
   I₂ ──────────────┤       │      │    └───┬───┘
                    │ 2:1   ├──────┘       S₁
   I₃ ──────────────┤ MUX   │
                    └───┬───┘
                       S₀
```

### Example 2: 4-bit Addition Problem

**Add:** A = 1011 (11₁₀) and B = 0110 (6₁₀)

```
       1 1 1 0    ← Carries
         1 0 1 1  ← A
       + 0 1 1 0  ← B
       ─────────
       1 0 0 0 1  ← Sum = 17₁₀
```

### Example 3: Implement F(A,B,C) = Σm(0,2,5,7) using 4:1 MUX

Use A and B as select lines, C as variable input:

| A | B | Minterms | Output |
|---|---|----------|--------|
| 0 | 0 | m₀, m₁ | m₀=1, m₁=0 → C' |
| 0 | 1 | m₂, m₃ | m₂=1, m₃=0 → C' |
| 1 | 0 | m₄, m₅ | m₄=0, m₅=1 → C |
| 1 | 1 | m₆, m₇ | m₆=0, m₇=1 → C |

```
            ┌───────┐
   I₀=C' ───┤       │
   I₁=C' ───┤  MUX  │
   I₂=C  ───┤  4:1  ├───── F
   I₃=C  ───┤       │
            └───┬───┘
               ││
              A  B
```

---

## Practice Problems

1. Design a 4-bit subtractor using 4-bit adder (2's complement method).

2. Implement F(A,B,C,D) = Σm(0,1,4,5,12,13) using 8:1 MUX.

3. Design a BCD to 7-segment decoder.

4. How many 2:1 MUXes are needed to build a 16:1 MUX?

---

## Key Formulas

| Circuit | Formula |
|---------|---------|
| n:1 MUX | Requires n inputs, log₂n select lines |
| Decoder | n inputs → 2ⁿ outputs |
| Encoder | 2ⁿ inputs → n outputs |
| n-bit Adder Delay | n × (2 gate delays) for ripple carry |
| CLA Delay | O(log n) gate delays |
