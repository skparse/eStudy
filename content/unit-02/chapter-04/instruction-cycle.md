---
title: "Instruction Cycle"
lastUpdated: "2026-02-10"
---

# Instruction Cycle

The instruction cycle (also called fetch-decode-execute cycle) is the basic operational process of a computer. It describes the sequence of steps the CPU performs to execute each machine instruction.

---

## Basic Instruction Cycle

### Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    INSTRUCTION CYCLE                        │
│                                                             │
│    ┌─────────┐    ┌─────────┐    ┌─────────┐              │
│    │  FETCH  │───>│  DECODE │───>│ EXECUTE │──┐           │
│    └─────────┘    └─────────┘    └─────────┘  │           │
│         ^                                      │           │
│         │                                      │           │
│         └──────────────────────────────────────┘           │
│                                                             │
│                 Repeat until HALT                           │
└─────────────────────────────────────────────────────────────┘
```

### Three Main Phases

| Phase | Purpose | Key Operations |
|-------|---------|----------------|
| Fetch | Get instruction from memory | MAR <- PC, MBR <- M[MAR], IR <- MBR |
| Decode | Interpret instruction | Identify opcode, determine operands |
| Execute | Perform operation | ALU operation, memory access, etc. |

---

## Detailed Fetch Phase

### Fetch Cycle Steps

```
Step 1: Send PC to MAR
        MAR <- PC

Step 2: Read memory and increment PC
        MBR <- M[MAR]
        PC <- PC + 1

Step 3: Transfer to IR
        IR <- MBR
```

### Fetch Cycle Diagram

```
        PC                    Memory
        │                       │
        │   ┌───────────────────┼───────────────┐
        │   │                   │               │
        v   v                   v               │
      ┌─────┐              ┌─────────┐          │
      │ MAR │─────────────>│  Address │          │
      └─────┘              │  Decoder │          │
                          └─────────┘          │
                               │               │
                               v               │
                          ┌─────────┐          │
                          │  Data   │          │
                          │   Out   │          │
                          └─────────┘          │
                               │               │
        ┌──────────────────────┘               │
        │                                      │
        v                                      │
      ┌─────┐                                  │
      │ MBR │──────────────────────────────────┘
      └─────┘
        │
        v
      ┌─────┐
      │ IR  │
      └─────┘
```

### RTL for Fetch

```
T0: MAR <- PC           ; Address of instruction to MAR
T1: MBR <- M[MAR]       ; Read instruction from memory
    PC <- PC + 1        ; Point to next instruction
T2: IR <- MBR           ; Copy instruction to IR
```

---

## Decode Phase

### Decoding Process

The decode phase interprets the instruction in IR:

```
Instruction in IR:
┌────────────┬─────────────────────────────┐
│   Opcode   │        Operand/Address      │
└────────────┴─────────────────────────────┘
     │                    │
     v                    v
  Decoder            Address to
                     MAR (if needed)
```

### Opcode Decoding

```
Opcode -> Control Signals

Example 4-bit opcode decoding:
┌────────┬────────────────────┐
│ Opcode │     Operation      │
├────────┼────────────────────┤
│  0000  │       NOP          │
│  0001  │       LDA          │
│  0010  │       STA          │
│  0011  │       ADD          │
│  0100  │       SUB          │
│  0101  │       AND          │
│  0110  │       OR           │
│  0111  │       JMP          │
│  1000  │       JZ           │
│  ...   │       ...          │
└────────┴────────────────────┘
```

### Instruction Decoder Circuit

```
          IR (Opcode bits)
               │
               v
         ┌───────────┐
         │   4:16    │
         │  Decoder  │
         └───────────┘
               │
    ┌──────────┼──────────┐
    │     │    │    │     │
    v     v    v    v     v
   D0    D1   D2   D3   ...D15
  (NOP) (LDA)(STA)(ADD)   ...

Only one output active at a time
```

---

## Execute Phase

### Execution Depends on Instruction Type

```
┌──────────────────────────────────────────────────────────┐
│                     EXECUTE PHASE                        │
│                                                          │
│    ┌─────────────────┐                                   │
│    │ Memory Reference│──> Read/Write memory              │
│    │   Instructions  │    (LDA, STA, ADD, etc.)          │
│    └─────────────────┘                                   │
│                                                          │
│    ┌─────────────────┐                                   │
│    │    Register     │──> Operate on registers           │
│    │   Instructions  │    (CLA, INC, CMA, etc.)          │
│    └─────────────────┘                                   │
│                                                          │
│    ┌─────────────────┐                                   │
│    │   Input/Output  │──> Transfer data                  │
│    │   Instructions  │    (INP, OUT, SKI, etc.)          │
│    └─────────────────┘                                   │
└──────────────────────────────────────────────────────────┘
```

### Execute Examples

**LDA (Load Accumulator):**
```
T3: MAR <- IR(addr)     ; Get address from instruction
T4: MBR <- M[MAR]       ; Read data from memory
T5: AC <- MBR           ; Load into accumulator
```

**STA (Store Accumulator):**
```
T3: MAR <- IR(addr)     ; Get address from instruction
T4: MBR <- AC           ; Copy accumulator to buffer
T5: M[MAR] <- MBR       ; Write to memory
```

**ADD (Add to Accumulator):**
```
T3: MAR <- IR(addr)     ; Get address
T4: MBR <- M[MAR]       ; Read operand
T5: AC <- AC + MBR      ; Add to accumulator
```

**JMP (Unconditional Jump):**
```
T3: PC <- IR(addr)      ; Load address into PC
```

**JZ (Jump if Zero):**
```
T3: if (Z = 1) then PC <- IR(addr)
    ; Jump only if zero flag is set
```

---

## Complete Instruction Cycle Timing

### Timing Diagram

```
Clock:  ___     ___     ___     ___     ___     ___
       |   |   |   |   |   |   |   |   |   |   |   |
    ───┘   └───┘   └───┘   └───┘   └───┘   └───┘   └───

T0: ────┐
        │ MAR <- PC
T1: ────┴───┐
            │ MBR <- M[MAR], PC <- PC + 1
T2: ────────┴───┐
                │ IR <- MBR (Decode)
T3: ────────────┴───┐
                    │ Execute step 1
T4: ────────────────┴───┐
                        │ Execute step 2
T5: ────────────────────┴───┐
                            │ Execute step 3
                            └─── Next instruction (T0)
```

### Machine Cycle vs Instruction Cycle

```
Machine Cycle: Time for one basic operation (memory read/write)
Instruction Cycle: Total time to complete one instruction

Instruction Cycle = n * Machine Cycles

Typical breakdown:
- Fetch: 3 machine cycles (T0, T1, T2)
- Execute: 1-3 machine cycles (depends on instruction)
```

---

## Interrupt Cycle

### Handling Interrupts

After execute phase, CPU checks for interrupts:

```
┌────────────────────────────────────────────────────────┐
│                                                        │
│   FETCH ──> DECODE ──> EXECUTE ──> INTERRUPT CHECK    │
│     ^                                    │             │
│     │                                    v             │
│     │                            ┌──────────────┐      │
│     │          No                │ Interrupt?   │      │
│     │<───────────────────────────│              │      │
│     │                            └──────┬───────┘      │
│     │                                   │ Yes         │
│     │                                   v             │
│     │                          ┌──────────────┐       │
│     │                          │   INTERRUPT  │       │
│     │                          │    CYCLE     │       │
│     │                          └──────┬───────┘       │
│     │                                 │               │
│     └─────────────────────────────────┘               │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Interrupt Cycle RTL

```
If (IEN = 1) AND (Interrupt Request):
    T0: MBR <- PC           ; Save return address
    T1: MAR <- 0            ; Address 0 for save
        PC <- 0             ; Will become 1 after save
    T2: M[MAR] <- MBR       ; Save PC to memory[0]
        PC <- PC + 1        ; PC = 1 (interrupt vector)
        IEN <- 0            ; Disable further interrupts
```

---

## State Diagram Representation

### Instruction Cycle State Diagram

```
              ┌───────────────────┐
              │                   │
              v                   │
         ┌─────────┐              │
    ┌───>│  Fetch  │              │
    │    │ (T0-T2) │              │
    │    └────┬────┘              │
    │         │                   │
    │         v                   │
    │    ┌─────────┐              │
    │    │ Decode  │              │
    │    │  (T3)   │              │
    │    └────┬────┘              │
    │         │                   │
    │    ┌────┴────────┬──────────┼────────┐
    │    v             v          v        v
    │ ┌──────┐    ┌──────┐   ┌──────┐  ┌──────┐
    │ │ Mem  │    │ Reg  │   │ I/O  │  │ Jump │
    │ │ Ref  │    │ Ref  │   │      │  │      │
    │ └──┬───┘    └──┬───┘   └──┬───┘  └──┬───┘
    │    │           │          │         │
    │    └───────────┴──────────┴─────────┘
    │                   │
    │              ┌────┴────┐
    │              │Interrupt│
    │         No   │ Check   │
    └──────────────┤         │
                   └────┬────┘
                        │ Yes
                   ┌────┴────┐
                   │Interrupt│
                   │ Cycle   │
                   └────┬────┘
                        │
              Back to Fetch
```

---

## Micro-operations Summary Table

### Fetch Cycle Micro-operations

| Timing | RTL | Description |
|--------|-----|-------------|
| T0 | MAR <- PC | Send address |
| T1 | MBR <- M[MAR], PC <- PC+1 | Read, increment |
| T2 | IR <- MBR | Load instruction |

### Memory Reference Instructions

| Instruction | RTL | Description |
|-------------|-----|-------------|
| LDA addr | AC <- M[addr] | Load accumulator |
| STA addr | M[addr] <- AC | Store accumulator |
| ADD addr | AC <- AC + M[addr] | Add to accumulator |
| AND addr | AC <- AC AND M[addr] | AND with accumulator |

### Register Reference Instructions

| Instruction | RTL | Description |
|-------------|-----|-------------|
| CLA | AC <- 0 | Clear accumulator |
| CMA | AC <- AC' | Complement AC |
| INC | AC <- AC + 1 | Increment AC |
| SPA | if(AC>0) PC <- PC+1 | Skip if positive |
| SNA | if(AC<0) PC <- PC+1 | Skip if negative |
| SZA | if(AC=0) PC <- PC+1 | Skip if zero |

---

## Instruction Cycle Variations

### Single-Cycle Implementation

```
All instructions complete in one clock cycle
- Simple but slow (cycle time = longest instruction)
- Not common in modern CPUs

     One Clock Cycle
    ├─────────────────┤
    │ Fetch+Decode+   │
    │    Execute      │
    └─────────────────┘
```

### Multi-Cycle Implementation

```
Instructions take variable number of cycles
- More efficient use of hardware
- Different instructions have different cycle counts

    LDA: ├──T0──┼──T1──┼──T2──┼──T3──┼──T4──┼──T5──┤
    CLA: ├──T0──┼──T1──┼──T2──┼──T3──┤
```

### Pipelined Implementation

```
Overlap execution of multiple instructions
- Fetch Instruction 2 while executing Instruction 1

Time: ├──T0──┼──T1──┼──T2──┼──T3──┼──T4──┼──T5──┤
I1:   │  F   │  D   │  E   │      │      │      │
I2:   │      │  F   │  D   │  E   │      │      │
I3:   │      │      │  F   │  D   │  E   │      │
I4:   │      │      │      │  F   │  D   │  E   │
```

---

## Solved Examples

### Example 1: Instruction Execution Trace

Trace execution of LDA 200 (Load from address 200), given PC=100.

**Solution:**

```
Initial State:
PC = 100, Memory[100] = "LDA 200", Memory[200] = 50

Fetch Cycle:
T0: MAR <- PC           ; MAR = 100
T1: MBR <- M[MAR]       ; MBR = "LDA 200"
    PC <- PC + 1        ; PC = 101
T2: IR <- MBR           ; IR = "LDA 200"

Decode: Opcode = LDA, Address = 200

Execute Cycle:
T3: MAR <- IR(addr)     ; MAR = 200
T4: MBR <- M[MAR]       ; MBR = 50
T5: AC <- MBR           ; AC = 50

Final State: PC = 101, AC = 50
```

### Example 2: Instruction Cycle Count

How many clock cycles for these instructions?
- ADD 300
- CLA
- JMP 400

**Solution:**

```
ADD 300:
  Fetch: 3 cycles (T0, T1, T2)
  Execute: 3 cycles (get address, read memory, add)
  Total: 6 cycles

CLA:
  Fetch: 3 cycles
  Execute: 1 cycle (just clear AC)
  Total: 4 cycles

JMP 400:
  Fetch: 3 cycles
  Execute: 1 cycle (just load PC)
  Total: 4 cycles
```

### Example 3: Complete Program Trace

Execute program starting at address 100:
```
100: LDA 200    ; Load from 200
101: ADD 201    ; Add contents of 201
102: STA 202    ; Store to 202
103: HLT        ; Halt

200: 5
201: 3
202: 0
```

**Solution:**

```
Initial: PC=100, AC=0

Instruction 1: LDA 200
  Fetch from 100, Execute: AC <- M[200] = 5
  PC = 101, AC = 5

Instruction 2: ADD 201
  Fetch from 101, Execute: AC <- AC + M[201] = 5 + 3 = 8
  PC = 102, AC = 8

Instruction 3: STA 202
  Fetch from 102, Execute: M[202] <- AC = 8
  PC = 103, AC = 8, M[202] = 8

Instruction 4: HLT
  Fetch from 103, Execute: Stop
  Final: PC = 104, AC = 8, M[202] = 8
```

---

## Practice Problems

1. Write the RTL for a SUB (subtract) instruction that subtracts memory content from AC.

2. Calculate total clock cycles for this program: LDA 100, ADD 101, ADD 102, STA 103, HLT.

3. Describe what happens during interrupt cycle if interrupt occurs after ADD instruction.

4. Design state diagram for a simple CPU with only LDA, STA, ADD, and HLT instructions.

5. Compare single-cycle and multi-cycle implementations for the instruction set.

---

## Key Concepts Summary

| Phase | Operations | Timing |
|-------|------------|--------|
| Fetch | Get instruction from memory | T0-T2 |
| Decode | Interpret opcode and operands | T3 |
| Execute | Perform operation | T4-Tn |
| Interrupt | Handle external events | After execute |

### Cycle Relationships

```
Instruction Cycle = Fetch + Decode + Execute
Machine Cycle = One memory access or register operation
Clock Cycle = One tick of system clock

Instruction Cycle >= Machine Cycle >= Clock Cycle
```

---

## Exam Tips

1. **Know the RTL** for fetch cycle - asked frequently

2. **Trace instructions** step by step - common exam question

3. **Understand timing** - T0, T1, T2... sequence is important

4. **Different instruction types** have different execute phases

5. **Interrupt handling** - know when and how interrupts are processed

6. **Calculate cycle counts** - add fetch + execute cycles

7. **State diagrams** - useful for understanding control flow
