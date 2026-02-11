---
title: "CPU Architecture"
lastUpdated: "2026-02-10"
---

# CPU Architecture

The Central Processing Unit (CPU) is the brain of a computer that executes instructions and processes data.

---

## CPU Components

```
┌─────────────────────────────────────────────────────────────┐
│                          CPU                                 │
│  ┌─────────────────┐       ┌──────────────────────────────┐ │
│  │  Control Unit   │       │     Arithmetic Logic Unit    │ │
│  │                 │       │           (ALU)              │ │
│  │  ┌───────────┐  │       │  ┌────────┐  ┌────────────┐ │ │
│  │  │ Instruction│  │◄─────►│  │Arithmetic│  │  Logic    │ │ │
│  │  │ Decoder    │  │       │  │ Circuit │  │  Circuit  │ │ │
│  │  └───────────┘  │       │  └────────┘  └────────────┘ │ │
│  │  ┌───────────┐  │       └──────────────────────────────┘ │
│  │  │ Timing &  │  │                                        │
│  │  │ Control   │  │       ┌──────────────────────────────┐ │
│  │  └───────────┘  │       │         Registers            │ │
│  └─────────────────┘       │  ┌────┐ ┌────┐ ┌────┐ ┌────┐│ │
│                            │  │ PC │ │ IR │ │ MAR│ │ MDR││ │
│                            │  └────┘ └────┘ └────┘ └────┘│ │
│                            │  ┌────┐ ┌────┐ ┌────┐ ┌────┐│ │
│                            │  │ ACC│ │ SP │ │ R0 │ │ R1 ││ │
│                            │  └────┘ └────┘ └────┘ └────┘│ │
│                            └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │   System Bus     │
                    └──────────────────┘
```

---

## Registers

### Types of Registers

| Register | Full Name | Purpose |
|----------|-----------|---------|
| PC | Program Counter | Address of next instruction |
| IR | Instruction Register | Current instruction being executed |
| MAR | Memory Address Register | Address for memory access |
| MDR | Memory Data Register | Data to/from memory |
| ACC | Accumulator | Primary arithmetic results |
| SP | Stack Pointer | Top of stack address |
| PSW | Program Status Word | Flags and status bits |
| GPR | General Purpose Registers | General data storage |

### Special Registers

**Program Counter (PC):**
```
┌───────────────────────────────┐
│ Address of Next Instruction   │
│         (16/32/64 bits)       │
└───────────────────────────────┘

Operations:
- PC ← PC + instruction_length (after fetch)
- PC ← target_address (for jumps/branches)
```

**Status Register (Flags):**
```
┌───┬───┬───┬───┬───┬───┬───┬───┐
│ S │ Z │ AC│ P │ - │ - │ C │ O │
└───┴───┴───┴───┴───┴───┴───┴───┘
  │   │   │   │           │   │
  │   │   │   │           │   └─ Overflow flag
  │   │   │   │           └───── Carry flag
  │   │   │   └───────────────── Parity flag
  │   │   └───────────────────── Auxiliary Carry
  │   └───────────────────────── Zero flag
  └───────────────────────────── Sign flag
```

---

## Arithmetic Logic Unit (ALU)

The ALU performs arithmetic and logical operations.

### ALU Block Diagram

```
          A               B
          │               │
          ▼               ▼
    ┌─────────────────────────┐
    │                         │
    │          ALU            │
    │                         │
    │  ┌──────────────────┐   │
    │  │ Operation Select │◄──┼── Control Signals
    │  └──────────────────┘   │
    │                         │
    └───────────┬─────────────┘
                │
        ┌───────┴───────┐
        │               │
        ▼               ▼
      Result          Flags
```

### ALU Operations

**Arithmetic Operations:**
| Operation | Description |
|-----------|-------------|
| ADD | A + B |
| SUB | A - B |
| INC | A + 1 |
| DEC | A - 1 |
| NEG | -A (2's complement) |
| MUL | A × B |
| DIV | A ÷ B |

**Logical Operations:**
| Operation | Description |
|-----------|-------------|
| AND | A AND B |
| OR | A OR B |
| XOR | A XOR B |
| NOT | NOT A |
| SHL | Shift Left |
| SHR | Shift Right |
| ROL | Rotate Left |
| ROR | Rotate Right |

### Simple 1-bit ALU

```
   A ──┬──────────────────────────────────┐
       │                                   │
   B ──┼───┬──────────────────────────┐   │
       │   │                           │   │
       │   │  ┌─────┐                  │   │
       └───┼─►│ AND ├─►┐               │   │
           │  └─────┘  │               │   │
           │  ┌─────┐  │    ┌─────┐    │   │
           └─►│ OR  ├──┼───►│     │    │   │
              └─────┘  │    │ MUX │───►│  Result
              ┌─────┐  │    │ 4:1 │    │
   A ────────►│ NOT ├──┼───►│     │    │
              └─────┘  │    └──┬──┘    │
              ┌─────┐  │       │       │
   A,B,Cin───►│ ADD ├──┘       │       │
              └─────┘      Select      │
                           Lines       │
```

---

## Control Unit

The Control Unit directs all operations within the CPU.

### Functions

1. **Fetch** instructions from memory
2. **Decode** instructions
3. **Generate** control signals
4. **Sequence** operations

### Control Unit Types

**1. Hardwired Control:**
```
┌────────────┐    ┌──────────────┐    ┌────────────┐
│ Instruction│───►│  Decoder     │───►│  Control   │
│  Register  │    │  Logic       │    │  Signals   │
└────────────┘    └──────────────┘    └────────────┘
                        │
                        ▼
                  ┌──────────┐
                  │  Timing  │
                  │  Signals │
                  └──────────┘

Advantages: Fast, efficient
Disadvantages: Complex design, hard to modify
```

**2. Microprogrammed Control:**
```
┌────────────┐    ┌──────────────┐    ┌────────────┐
│ Instruction│───►│  Control     │───►│  Micro-    │
│  Register  │    │  Memory      │    │instruction │
└────────────┘    │  (ROM)       │    │  Register  │
                  └──────────────┘    └────────────┘
                        │                    │
                        │                    ▼
                  ┌─────┴─────┐        ┌──────────┐
                  │  Micro-PC │        │  Control │
                  └───────────┘        │  Signals │
                                       └──────────┘

Advantages: Flexible, easy to modify
Disadvantages: Slower than hardwired
```

### Comparison

| Feature | Hardwired | Microprogrammed |
|---------|-----------|-----------------|
| Speed | Faster | Slower |
| Design | Complex | Simpler |
| Flexibility | Low | High |
| Cost | Lower for simple | Lower for complex |
| Modification | Difficult | Easy |

---

## Instruction Cycle

### Basic Cycle

```
    ┌─────────┐     ┌─────────┐     ┌─────────┐
    │  FETCH  │────►│ DECODE  │────►│ EXECUTE │
    └─────────┘     └─────────┘     └─────────┘
         ▲                               │
         └───────────────────────────────┘
```

### Detailed Instruction Cycle

```
┌─────────────────────────────────────────────────────────────┐
│                    INSTRUCTION CYCLE                        │
│                                                             │
│  ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────────┐ │
│  │ FETCH   │──►│ DECODE  │──►│OPERAND  │──►│   EXECUTE   │ │
│  │Instruction│  │Instruction│  │ FETCH   │  │             │ │
│  └─────────┘   └─────────┘   └─────────┘   └──────┬──────┘ │
│       │                                           │        │
│       │                                           ▼        │
│       │                                    ┌─────────────┐ │
│       │                                    │STORE RESULT │ │
│       │                                    └──────┬──────┘ │
│       │                                           │        │
│       └───────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### Fetch Cycle Steps

```
Step 1: MAR ← PC           (Copy PC to MAR)
Step 2: MDR ← Memory[MAR]  (Read memory)
Step 3: IR ← MDR           (Copy to IR)
Step 4: PC ← PC + 1        (Increment PC)
```

### Example: ADD R1, R2

```
Fetch Cycle:
   T0: MAR ← PC
   T1: MDR ← M[MAR], PC ← PC + 1
   T2: IR ← MDR

Decode Cycle:
   T3: Decode opcode, identify operands

Execute Cycle:
   T4: R1 ← R1 + R2
```

---

## Data Path

The data path is the collection of functional units and buses.

### Single Bus Architecture

```
                    ┌─────────────────┐
                    │     Memory      │
                    └────────┬────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
  ┌─────┐   ┌─────┐ │ ┌─────┐  ┌─────┐│  ┌─────┐
  │ PC  │   │ MAR │ │ │ MDR │  │ IR  ││  │ ACC │
  └──┬──┘   └──┬──┘ │ └──┬──┘  └──┬──┘│  └──┬──┘
     │         │    │    │        │   │     │
  ═══╪═════════╪════╪════╪════════╪═══╪═════╪═══ SYSTEM BUS
     │         │         │        │         │
     └─────────┴─────────┴────────┴─────────┘
                         │
                    ┌────┴────┐
                    │   ALU   │
                    └─────────┘
```

### Multi-Bus Architecture

```
     ┌─────────────────── BUS A ──────────────────┐
     │                                             │
  ┌──┴──┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌──┴──┐
  │ R0  │  │ R1  │  │ R2  │  │ R3  │  │ PC  │  │ MAR │
  └──┬──┘  └──┬──┘  └──┬──┘  └──┬──┘  └──┬──┘  └─────┘
     │        │        │        │        │
     └────────┴────────┴────────┴────────┴─────────┐
                                                   │
                         ┌─────────────┐           │
                         │    ALU      │◄──────────┘
                         └──────┬──────┘
                                │
     ┌──────────────────────────┴────────────────────┐
     │                                               │
     └─────────────────── BUS B ─────────────────────┘
```

---

## CPU Performance

### Performance Metrics

| Metric | Formula | Description |
|--------|---------|-------------|
| Clock Rate | f = 1/T | Clock cycles per second |
| CPI | Cycles/Instruction | Average cycles per instruction |
| MIPS | (f × 10⁻⁶)/CPI | Million instructions per second |
| CPU Time | IC × CPI × T | Time to execute program |

### CPU Time Calculation

```
CPU Time = Instruction Count × CPI × Clock Period

         = IC × CPI × (1/f)

         = IC × CPI / Clock Rate
```

### Example Calculation

**Problem:** A program has 10⁶ instructions. The CPU runs at 2 GHz with CPI = 2. Calculate execution time.

**Solution:**
```
CPU Time = IC × CPI / f
         = 10⁶ × 2 / (2 × 10⁹)
         = 2 × 10⁶ / (2 × 10⁹)
         = 10⁻³ seconds
         = 1 millisecond
```

### MIPS Calculation

```
MIPS = Instruction Count / (Execution Time × 10⁶)
     = Clock Rate / (CPI × 10⁶)
```

**Example:** For the above problem:
```
MIPS = 2 × 10⁹ / (2 × 10⁶)
     = 1000 MIPS
```

---

## CPU Organization Types

### Accumulator-Based

```
   One special register (ACC) for all operations

   ADD X    ; ACC ← ACC + M[X]

   Advantages: Simple addressing
   Disadvantages: Bottleneck, many memory accesses
```

### Stack-Based

```
   Operations use stack top elements

   PUSH A   ; Push A onto stack
   PUSH B   ; Push B onto stack
   ADD      ; Pop A, B; Push A+B

   Advantages: Simple instructions, no explicit operands
   Disadvantages: Stack management overhead
```

### Register-Based

```
   Multiple general-purpose registers

   ADD R1, R2, R3    ; R1 ← R2 + R3

   Advantages: Fast, fewer memory accesses
   Disadvantages: Limited registers, larger instructions
```

### Comparison

| Architecture | Memory Access | Instruction Size | Speed |
|--------------|---------------|------------------|-------|
| Accumulator | High | Medium | Slow |
| Stack | Medium | Small | Medium |
| Register | Low | Large | Fast |

---

## Solved Examples

### Example 1: Instruction Cycle Timing

**Problem:** An instruction fetch takes 2 clock cycles, decode takes 1 cycle, and execute takes 3 cycles. How many cycles for 100 instructions?

**Solution:**
```
Total cycles per instruction = 2 + 1 + 3 = 6 cycles
Total cycles = 100 × 6 = 600 cycles
```

### Example 2: CPU Performance Comparison

**Problem:** CPU A has clock rate 4 GHz and CPI = 1.5. CPU B has clock rate 3 GHz and CPI = 1.0. Which is faster for a program with 10⁹ instructions?

**Solution:**
```
CPU A Time = IC × CPI / f = 10⁹ × 1.5 / (4 × 10⁹) = 0.375 seconds
CPU B Time = IC × CPI / f = 10⁹ × 1.0 / (3 × 10⁹) = 0.333 seconds

CPU B is faster (lower execution time)
```

### Example 3: MIPS Calculation

**Problem:** A processor executes 30 million instructions in 0.5 seconds. Calculate MIPS.

**Solution:**
```
MIPS = Instructions / (Time × 10⁶)
     = 30 × 10⁶ / (0.5 × 10⁶)
     = 60 MIPS
```

---

## Practice Problems

1. A 2.5 GHz processor has CPI of 1.8. Calculate the MIPS rating.

2. Program A has 10⁸ instructions with CPI = 2, Program B has 2×10⁸ instructions with CPI = 1. Which takes longer on a 1 GHz processor?

3. Draw the data path for executing `MOV R1, [R2]` instruction.

4. Compare hardwired and microprogrammed control for a RISC processor.

---

## Key Formulas

| Formula | Description |
|---------|-------------|
| CPU Time = IC × CPI × T | Total execution time |
| MIPS = f / (CPI × 10⁶) | Million instructions per second |
| CPI = Σ(CPIᵢ × Fᵢ) | Weighted average CPI |
| Speedup = Old Time / New Time | Performance improvement |
| T = 1/f | Clock period |
