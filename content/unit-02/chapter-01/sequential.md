---
title: "Sequential Circuits"
lastUpdated: "2026-02-10"
---

# Sequential Circuits

Sequential circuits have memory and their outputs depend on both current inputs and past history (state).

---

## Sequential vs Combinational

| Feature | Combinational | Sequential |
|---------|---------------|------------|
| Memory | No | Yes |
| Output depends on | Current inputs only | Inputs + Current state |
| Feedback | No | Yes |
| Clock | Not required | Usually required |
| Examples | Adders, MUX | Flip-flops, Counters |

```
                      ┌─────────────────┐
   Inputs ───────────►│  Combinational  │───────────► Outputs
                      │     Logic       │
              ┌──────►│                 │──────┐
              │       └─────────────────┘      │
              │                                │
              │       ┌─────────────────┐      │
              └───────┤     Memory      │◄─────┘
                      │   (State)       │
                      └─────────────────┘
```

---

## Latches

Basic memory elements that are **level-triggered**.

### SR Latch (NOR Implementation)

```
          ┌─────┐
   S ────►│ NOR ├──┬─────► Q
          └─────┘  │
              ┌────┘
              │
              └────┐
          ┌─────┐  │
   R ────►│ NOR ├──┴─────► Q'
          └─────┘
```

**Characteristic Table:**

| S | R | Q(next) | State |
|---|---|---------|-------|
| 0 | 0 | Q | Hold (No change) |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | ? | Invalid |

### SR Latch (NAND Implementation)

```
          ┌──────┐
   S' ───►│ NAND ├──┬─────► Q
          └──────┘  │
              ┌─────┘
              │
              └─────┐
          ┌──────┐  │
   R' ───►│ NAND ├──┴─────► Q'
          └──────┘
```

**Note:** NAND SR latch has active-low inputs.

### Gated SR Latch

```
              ┌──────┐
   S ────────►│ NAND ├──┐    ┌──────┐
              └──────┘  └───►│ NAND ├──┬───► Q
   EN ───┬───►              └──────┘  │
         │                       ┌────┘
         │                       │
         │                       └────┐
         │               ┌──────┐     │
         └───►          │ NAND ├──┴───► Q'
              ┌──────┐  └──────┘
   R ────────►│ NAND ├──┘
              └──────┘
```

### D Latch (Transparent Latch)

Eliminates the invalid state by using single data input.

```
   D ────┬────► S ──┐
         │          │ SR    ┌───► Q
         │          │Latch  │
         └──○──► R ─┴───────┴───► Q'

   EN ──────────────►
```

**Characteristic Table:**

| EN | D | Q(next) |
|----|---|---------|
| 0  | X | Q (Hold) |
| 1  | 0 | 0 |
| 1  | 1 | 1 |

---

## Flip-Flops

Memory elements that are **edge-triggered**.

### Types of Triggering

```
Level Triggered        Positive Edge          Negative Edge
                       Triggered              Triggered
    ┌──┐                  │                      │
    │  │               ───┼►                  ►──┼───
────┘  └────             │                      │
```

### SR Flip-Flop

**Symbol:**
```
        ┌─────┐
   S ──►│     │──► Q
        │ SR  │
   R ──►│ FF  │──► Q'
        │     │
   CLK─►│     │
        └─────┘
```

**Characteristic Table:**

| S | R | Q(t+1) |
|---|---|--------|
| 0 | 0 | Q(t) |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | Invalid |

**Characteristic Equation:** Q(t+1) = S + R'Q(t)  (with constraint SR = 0)

### D Flip-Flop

**Symbol:**
```
        ┌─────┐
   D ──►│     │──► Q
        │ D   │
        │ FF  │──► Q'
        │     │
   CLK─►│     │
        └─────┘
```

**Characteristic Table:**

| D | Q(t+1) |
|---|--------|
| 0 | 0 |
| 1 | 1 |

**Characteristic Equation:** Q(t+1) = D

### JK Flip-Flop

Eliminates the invalid state problem of SR FF.

**Symbol:**
```
        ┌─────┐
   J ──►│     │──► Q
        │ JK  │
   K ──►│ FF  │──► Q'
        │     │
   CLK─►│     │
        └─────┘
```

**Characteristic Table:**

| J | K | Q(t+1) | Operation |
|---|---|--------|-----------|
| 0 | 0 | Q(t) | Hold |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | Q'(t) | Toggle |

**Characteristic Equation:** Q(t+1) = JQ'(t) + K'Q(t)

### T Flip-Flop (Toggle)

**Symbol:**
```
        ┌─────┐
   T ──►│     │──► Q
        │ T   │
        │ FF  │──► Q'
        │     │
   CLK─►│     │
        └─────┘
```

**Characteristic Table:**

| T | Q(t+1) | Operation |
|---|--------|-----------|
| 0 | Q(t) | Hold |
| 1 | Q'(t) | Toggle |

**Characteristic Equation:** Q(t+1) = T ⊕ Q(t) = TQ'(t) + T'Q(t)

---

## Flip-Flop Conversions

### Excitation Tables

**SR Flip-Flop:**
| Q(t) | Q(t+1) | S | R |
|------|--------|---|---|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | X | 0 |

**JK Flip-Flop:**
| Q(t) | Q(t+1) | J | K |
|------|--------|---|---|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | X |
| 1 | 0 | X | 1 |
| 1 | 1 | X | 0 |

**D Flip-Flop:**
| Q(t) | Q(t+1) | D |
|------|--------|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**T Flip-Flop:**
| Q(t) | Q(t+1) | T |
|------|--------|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

### Conversion Examples

**JK to D:**
- From D FF: Q(t+1) = D
- For JK: Q(t+1) = JQ' + K'Q = D
- Set J = D, K = D'

**D to T:**
- From T FF: Q(t+1) = T ⊕ Q = TQ' + T'Q
- D = TQ' + T'Q = T ⊕ Q

---

## Registers

Collection of flip-flops that store multiple bits.

### Parallel Load Register

```
   D₃ D₂ D₁ D₀
    │  │  │  │
    ▼  ▼  ▼  ▼
  ┌──┬──┬──┬──┐
  │FF│FF│FF│FF│◄── Load
  │₃ │₂ │₁ │₀ │◄── CLK
  └──┴──┴──┴──┘
    │  │  │  │
    ▼  ▼  ▼  ▼
   Q₃ Q₂ Q₁ Q₀
```

### Shift Registers

**Types:**
1. Serial In Serial Out (SISO)
2. Serial In Parallel Out (SIPO)
3. Parallel In Serial Out (PISO)
4. Parallel In Parallel Out (PIPO)

**4-bit SISO Shift Register:**
```
              CLK
               │
               ▼
   ┌───┐   ┌───┐   ┌───┐   ┌───┐
   │   │──►│   │──►│   │──►│   │──► Serial
   │FF₃│   │FF₂│   │FF₁│   │FF₀│    Out
   └───┘   └───┘   └───┘   └───┘
     ▲
     │
   Serial In
```

### Bidirectional Shift Register

```
                  Mode
                    │
                    ▼
   Left In ───►┌────────────┐◄─── Right In
               │  Shift     │
               │  Register  │
               └────────────┘
                    │
                    ▼
               Parallel Out
```

### Universal Shift Register

| S₁ | S₀ | Operation |
|----|----|-----------|
| 0  | 0  | Hold |
| 0  | 1  | Shift Right |
| 1  | 0  | Shift Left |
| 1  | 1  | Parallel Load |

---

## Counters

Sequential circuits that cycle through a sequence of states.

### Asynchronous (Ripple) Counter

**3-bit Ripple Counter:**
```
   ┌─────┐    ┌─────┐    ┌─────┐
   │ T   │───►│ T   │───►│ T   │
   │ FF₀ │ Q₀ │ FF₁ │ Q₁ │ FF₂ │ Q₂
   └──┬──┘    └──┬──┘    └──┬──┘
      │          │          │
   CLK│          │          │
      ▼          ▼          ▼
```

**Count Sequence (Up Counter):**

| CLK | Q₂ | Q₁ | Q₀ | Decimal |
|-----|----|----|-----|---------|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 2 |
| 3 | 0 | 1 | 1 | 3 |
| 4 | 1 | 0 | 0 | 4 |
| 5 | 1 | 0 | 1 | 5 |
| 6 | 1 | 1 | 0 | 6 |
| 7 | 1 | 1 | 1 | 7 |
| 8 | 0 | 0 | 0 | 0 (Repeat) |

**Modulus:** MOD-2ⁿ for n flip-flops

### Synchronous Counter

All flip-flops triggered by same clock.

**3-bit Synchronous Up Counter:**
```
           ┌─────┐       ┌─────┐       ┌─────┐
   1 ─────►│J   Q├──┬───►│J   Q├──┬───►│J   Q├──► Q₂
           │     │  │    │     │  │    │     │
   1 ─────►│K  Q'│  │ ┌─►│K  Q'│  │ ┌─►│K  Q'│
           └──┬──┘  │ │  └──┬──┘  │ │  └──┬──┘
              │     │ │     │     │ │     │
              │     │ │     │     │ │     │
   CLK ───────┴─────│─│─────┴─────│─│─────┘
                    │ │           │ │
                    └─┼───────────┼─┘
                      │           │
                      └─────AND───┘

   J₀=K₀=1, J₁=K₁=Q₀, J₂=K₂=Q₀·Q₁
```

### Comparison: Asynchronous vs Synchronous

| Feature | Asynchronous | Synchronous |
|---------|--------------|-------------|
| Clock | Only to first FF | To all FFs |
| Speed | Slower | Faster |
| Glitches | More likely | Less likely |
| Design | Simpler | More complex |
| Propagation | Cumulative | Parallel |

### MOD-N Counter Design

**Steps to design MOD-N counter:**

1. Determine number of FFs: n = ⌈log₂N⌉
2. Draw state diagram
3. Create state table
4. Use excitation tables
5. Derive FF input equations
6. Draw circuit

**Example: MOD-6 Counter (0→1→2→3→4→5→0)**

Number of FFs needed: ⌈log₂6⌉ = 3

State Table:

| Present State | Next State | J₂K₂ | J₁K₁ | J₀K₀ |
|Q₂|Q₁|Q₀|Q₂|Q₁|Q₀|||||
|0|0|0|0|0|1| 0X | 0X | 1X |
|0|0|1|0|1|0| 0X | 1X | X1 |
|0|1|0|0|1|1| 0X | X0 | 1X |
|0|1|1|1|0|0| 1X | X1 | X1 |
|1|0|0|1|0|1| X0 | 0X | 1X |
|1|0|1|0|0|0| X1 | 0X | X1 |

### Ring Counter

**4-bit Ring Counter:**
```
   ┌─────┐   ┌─────┐   ┌─────┐   ┌─────┐
   │     │──►│     │──►│     │──►│     │──┐
   │ D₃  │   │ D₂  │   │ D₁  │   │ D₀  │  │
   └──┬──┘   └──┬──┘   └──┬──┘   └──┬──┘  │
      │         │         │         │      │
      └─────────┴─────────┴─────────┴──────┘
                                   Feedback
```

**Count Sequence:** 1000 → 0100 → 0010 → 0001 → 1000

**MOD = N** (for N flip-flops)

### Johnson (Twisted Ring) Counter

```
   ┌─────┐   ┌─────┐   ┌─────┐   ┌─────┐
   │     │──►│     │──►│     │──►│     │──┐
   │ D₃  │   │ D₂  │   │ D₁  │   │ D₀  │  │
   └──┬──┘   └──┬──┘   └──┬──┘   └──┬──┘  │
      │                                    │
      └────────────────────────────○───────┘
                               Inverted Feedback
```

**Count Sequence (4-bit):**
0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000

**MOD = 2N** (for N flip-flops)

---

## Finite State Machines (FSM)

### Types of FSM

**Moore Machine:**
- Output depends only on current state
- Output is associated with states

**Mealy Machine:**
- Output depends on current state AND inputs
- Output is associated with transitions

### FSM Diagrams

**Moore Machine:**
```
        ┌─────────┐
   ────►│ State A │
        │ Out: 0  │
        └────┬────┘
             │ Input=1
             ▼
        ┌─────────┐
        │ State B │
        │ Out: 1  │
        └─────────┘
```

**Mealy Machine:**
```
        ┌─────────┐
   ────►│ State A │
        └────┬────┘
             │ Input=1/Out=1
             ▼
        ┌─────────┐
        │ State B │
        └─────────┘
```

### FSM Design Steps

1. Define states and state diagram
2. Create state assignment (binary encoding)
3. Build state transition table
4. Derive next-state logic
5. Derive output logic
6. Implement circuit

---

## Timing Parameters

### Setup and Hold Time

```
         ┌───────────────────
   CLK   │
   ──────┘

   ──────┬──────────────────
   Data  │ Valid Data
   ──────┴──────────────────
         │←tsu→│←th→│

   tsu = Setup time (data must be stable BEFORE clock edge)
   th  = Hold time (data must be stable AFTER clock edge)
```

### Propagation Delay

```
   tpd = Time from clock edge to valid output

   ┌─────────────────────────
   │  CLK
   └─────────────────────────
           │
           ├─────tpd────────►│
                             │
   ─────────────────────────┬┘
                       Q    │
   ─────────────────────────┘
```

### Maximum Clock Frequency

```
   fmax = 1 / (tpd + tsu + tskew)

   T(min) = tpd(comb) + tpd(FF) + tsu
```

---

## Solved Examples

### Example 1: Design a 2-bit Gray Code Counter

**Gray Code Sequence:** 00 → 01 → 11 → 10 → 00

**State Table:**

| Present | Next | D₁ | D₀ |
|---------|------|----|----|
| 00 | 01 | 0 | 1 |
| 01 | 11 | 1 | 1 |
| 11 | 10 | 1 | 0 |
| 10 | 00 | 0 | 0 |

**K-Map for D₁:**
```
       Q₀
     0   1
   ┌───┬───┐
 0 │ 0 │ 1 │
Q₁ ├───┼───┤
 1 │ 0 │ 1 │
   └───┴───┘

D₁ = Q₀
```

**K-Map for D₀:**
```
       Q₀
     0   1
   ┌───┬───┐
 0 │ 1 │ 1 │
Q₁ ├───┼───┤
 1 │ 0 │ 0 │
   └───┴───┘

D₀ = Q₁'
```

### Example 2: Calculate Counter Frequency

**Problem:** A 4-bit ripple counter uses FFs with tpd = 20ns. What is the maximum clock frequency?

**Solution:**
```
Total propagation delay = 4 × 20ns = 80ns
Maximum frequency = 1 / 80ns = 12.5 MHz
```

### Example 3: Sequence Detector (Moore Machine)

**Design a circuit to detect sequence "101"**

**State Diagram:**
```
         0           0
    ┌────────┐  ┌────────┐
    │        │  │        │
    ▼        │  ▼        │
  ┌───┐    ┌───┐    ┌───┐    ┌───┐
  │S0 │─1─►│S1 │─0─►│S2 │─1─►│S3 │
  │0  │    │0  │    │0  │    │1  │
  └───┘    └───┘    └───┘    └───┘
    ▲        │              1  │
    │        │              │  │
    └────0───┘              ▼  │
                         ┌───┐ │
                         │S1 │◄┘
                         └───┘
```

---

## Practice Problems

1. Design a MOD-10 (BCD) synchronous counter using JK flip-flops.

2. Convert a T flip-flop to a D flip-flop.

3. Design a 4-bit bidirectional shift register with parallel load capability.

4. What is the maximum clock frequency for a synchronous counter if each FF has tpd = 15ns and tsu = 5ns?

---

## Key Formulas

| Parameter | Formula |
|-----------|---------|
| MOD of counter | MOD = 2ⁿ (for n FFs, binary counter) |
| Ring counter MOD | MOD = N (for N FFs) |
| Johnson counter MOD | MOD = 2N (for N FFs) |
| Ripple counter delay | t = n × tpd |
| Max clock frequency | fmax = 1 / (tpd + tsu) |
| Number of FFs needed | n = ⌈log₂(MOD)⌉ |
