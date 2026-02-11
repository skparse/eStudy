---
title: "Register Transfer Language"
lastUpdated: "2026-02-10"
---

# Register Transfer Language

Register Transfer Language (RTL) is a symbolic notation used to describe the micro-operations and data transfers that occur within a digital computer at the register level.

---

## Introduction to RTL

### What is Register Transfer?

A **register transfer** is the movement of data from one register to another. RTL provides a formal way to describe these operations.

```
Basic Register Transfer:
R2 <- R1

Meaning: Transfer the contents of R1 to R2
After transfer: R2 = R1 (R1 unchanged)
```

### Why Use RTL?

1. **Hardware description** - Describe digital systems precisely
2. **Design documentation** - Communicate design intent
3. **Synthesis** - Convert to actual hardware
4. **Simulation** - Verify correctness before building

---

## Basic RTL Notation

### Register Designation

Registers are denoted by capital letters with optional numbers:

```
Common Register Names:
R0, R1, R2, ...   - General purpose registers
PC                - Program Counter
IR                - Instruction Register
MAR               - Memory Address Register
MBR/MDR           - Memory Buffer/Data Register
AC                - Accumulator
SP                - Stack Pointer
```

### Individual Bits and Parts

```
R1          - Entire register R1
R1(0)       - Bit 0 of R1 (usually LSB)
R1(7)       - Bit 7 of R1
R1(7:0)     - Bits 0 through 7 of R1
R1(H)       - High byte of R1
R1(L)       - Low byte of R1
```

### Register Transfer Statement

```
Syntax: Destination <- Source

Examples:
R2 <- R1           Transfer R1 to R2
R3 <- R1 + R2      Add R1 and R2, store in R3
MAR <- PC          Transfer PC to MAR
```

---

## Conditional Transfer

### Control Condition

A transfer may occur only when a specific condition is met.

```
Syntax: Condition: Register Transfer

Examples:
P: R2 <- R1        If P=1, transfer R1 to R2

T: R1 <- R1 + 1    If T=1, increment R1

K'Q: R1 <- R2      If K=0 AND Q=1, transfer R2 to R1
```

### Hardware Implementation

```
                    P (control signal)
                    │
                    v
            ┌───────────────┐
R1 ────────>│     AND      │────> R2 input
            │    Gates     │
            └───────────────┘

When P=1, R1 passes through to R2
When P=0, R2 is unchanged (or gets 0)
```

### If-Then-Else in RTL

```
Multiple conditions with mutual exclusivity:

P: R1 <- R2
P': R1 <- R3

If P=1, R1 gets R2; if P=0, R1 gets R3
```

---

## Simultaneous Operations

### Parallel Transfers

Operations separated by commas occur simultaneously (in the same clock cycle).

```
Syntax: Statement1, Statement2

Example:
R1 <- R2, R2 <- R1     Swap R1 and R2 simultaneously

This is NOT sequential! Both transfers happen at once.
```

### Hardware for Swap

```
           ┌─────┐
R1 ───────>│     │────> New R2
           │ Mux │
R2 ───────>│     │────> New R1
           └─────┘
             │
           Clock
             │
           At clock edge, both registers update
```

### Sequential vs Parallel

```
Sequential (different clock cycles):
T0: R1 <- R2
T1: R2 <- R1
Result: Both registers have original R2 value

Parallel (same clock cycle):
R1 <- R2, R2 <- R1
Result: Values are swapped
```

---

## Bus and Bus Transfer

### Common Bus System

A **bus** is a shared communication path connecting multiple registers.

```
          ┌─────┐     ┌─────┐     ┌─────┐
          │ R1  │     │ R2  │     │ R3  │
          └──┬──┘     └──┬──┘     └──┬──┘
             │           │           │
             v           v           v
    ═══════════════════════════════════════  BUS
             │           │           │
             v           v           v
          ┌──┴──┐     ┌──┴──┐     ┌──┴──┐
          │ R4  │     │ R5  │     │ R6  │
          └─────┘     └─────┘     └─────┘
```

### Bus Selection

Only one register can drive the bus at a time.

```
Bus Notation:
BUS <- R1         Place R1 contents on bus
R2 <- BUS         Load R2 from bus

Combined:
BUS <- R1, R2 <- BUS    Transfer R1 to R2 via bus
```

### Multiplexer-Based Bus

```
4-register bus using 4:1 MUX:

R0 ────────┐
           │
R1 ────────┤  ┌─────┐
           ├──│ 4:1 │──────> BUS
R2 ────────┤  │ MUX │
           │  └─────┘
R3 ────────┘      ^
                  │
              S1 S0 (Select lines)

Select | Register on Bus
  00   |     R0
  01   |     R1
  10   |     R2
  11   |     R3
```

### Three-State Bus

Uses tri-state buffers for bus connection.

```
Three-State Buffer:
                Enable
                  │
                  v
Input ─────>[▷──────> Output

Enable = 1: Output = Input
Enable = 0: Output = High impedance (Z)

Bus with Tri-State:
R0 ──[▷────┐
           │
R1 ──[▷────┼──────> BUS
           │
R2 ──[▷────┤
           │
R3 ──[▷────┘

Only one enable active at a time!
```

---

## Memory Transfer

### Memory Organization

```
Memory is organized as an array of words:
- Address: Selects which word
- Data: Contents of selected word

Memory notation:
M[address] - Contents of memory at address
```

### Memory Read Operation

```
RTL Notation:
Read: DR <- M[AR]

Steps:
1. Place address in AR (Address Register)
2. Activate read signal
3. Data appears on data bus
4. Load into DR (Data Register)

Detailed:
AR <- address
Read
DR <- M[AR]
```

### Memory Write Operation

```
RTL Notation:
Write: M[AR] <- DR

Steps:
1. Place address in AR
2. Place data in DR
3. Activate write signal
4. Data written to memory
```

### Memory Access Diagram

```
                    ┌────────────────┐
AR ────────────────>│    Address     │
                    │    Decoder     │
                    │                │
                    │    MEMORY      │
                    │    ARRAY       │
                    │                │
DR <───────────────>│    Data I/O    │
                    └────────────────┘
                           ^
                           │
                    Read/Write Control
```

---

## Common Register Operations

### Increment/Decrement

```
R1 <- R1 + 1      Increment R1
R1 <- R1 - 1      Decrement R1
PC <- PC + 1      Increment program counter
SP <- SP - 1      Decrement stack pointer (push)
```

### Logical Operations

```
R3 <- R1 AND R2   Logical AND
R3 <- R1 OR R2    Logical OR
R3 <- R1 XOR R2   Exclusive OR
R2 <- NOT R1      Complement
R1 <- R1 AND R2'  Clear bits (mask)
R1 <- R1 OR R2    Set bits
```

### Shift Operations

```
R1 <- shl R1      Shift left (logical)
R1 <- shr R1      Shift right (logical)
R1 <- cil R1      Circular shift left
R1 <- cir R1      Circular shift right
R1 <- ashr R1     Arithmetic shift right
```

---

## RTL Examples for Common Operations

### Data Movement

```
Load immediate:
R1 <- 5           Load constant 5 into R1

Register to register:
R2 <- R1          Copy R1 to R2

Memory to register (Load):
R1 <- M[AR]       Load from memory

Register to memory (Store):
M[AR] <- R1       Store to memory
```

### Arithmetic Operations

```
Addition:
R3 <- R1 + R2

Subtraction:
R3 <- R1 - R2     (or R1 + R2' + 1)

Multiplication (multi-step):
T0: A <- 0
T1: If Q(0): A <- A + M
T2: A,Q <- shr(A,Q)
... repeat
```

### Conditional Branch

```
If zero flag set, branch to address:
Z: PC <- address

If not equal, branch:
Z': PC <- address, else: PC <- PC + 1

Unconditional jump:
PC <- IR(addr)
```

---

## Sample Computer RTL Description

### Fetch Cycle

```
T0: MAR <- PC           Send PC to memory address
T1: MBR <- M[MAR],      Read instruction
    PC <- PC + 1        Increment PC
T2: IR <- MBR           Move to instruction register
```

### Execute Examples

**ADD R1, R2:**
```
T3: R1 <- R1 + R2       Add registers
```

**LOAD R1, address:**
```
T3: MAR <- IR(addr)     Get address from instruction
T4: MBR <- M[MAR]       Read from memory
T5: R1 <- MBR           Load into register
```

**STORE R1, address:**
```
T3: MAR <- IR(addr)     Get address
T4: MBR <- R1           Move data to buffer
T5: M[MAR] <- MBR       Write to memory
```

---

## Bus Encoding for Multiple Sources

### Three-Register Example

To transfer between R0, R1, R2 via common bus:

```
Encoding:
S1 S0 | Source
 0  0 | None (or default)
 0  1 | R0
 1  0 | R1
 1  1 | R2

RTL with bus:
S1'S0: BUS <- R0
S1S0': BUS <- R1
S1S0:  BUS <- R2
```

### Destination Selection

```
Load signals (active high):
L0: R0 <- BUS
L1: R1 <- BUS
L2: R2 <- BUS

At any clock, exactly one load signal should be active
```

---

## Solved Examples

### Example 1: RTL for Exchange

Write RTL to exchange contents of R1 and R2 using R3.

**Sequential Method:**
```
T0: R3 <- R1      Save R1 in R3
T1: R1 <- R2      Move R2 to R1
T2: R2 <- R3      Move original R1 to R2
```

**Parallel Method:**
```
T0: R1 <- R2, R2 <- R1    Simultaneous swap
```

### Example 2: Conditional Operations

If flag C is set, add R1 to R2; otherwise subtract.

```
C: R2 <- R1 + R2      If C=1, add
C': R2 <- R2 - R1     If C=0, subtract
```

### Example 3: Memory Block Transfer

Transfer 10 words from memory starting at address 100 to registers R0-R9.

```
T0: AR <- 100, CTR <- 10, i <- 0
T1: MBR <- M[AR]
T2: R[i] <- MBR
T3: AR <- AR + 1, i <- i + 1, CTR <- CTR - 1
T4: If CTR != 0, goto T1
```

---

## Practice Problems

1. Write RTL for: If Z flag is 0, load R1 from memory address in R2.

2. Design a bus system for 8 registers using a multiplexer.

3. Write RTL to compute R1 = R2 * 4 using only shift operations.

4. Describe memory write operation using MAR, MBR, and control signals.

5. Write RTL for a stack PUSH operation (M[SP] <- R1, SP <- SP - 1).

---

## Key Concepts Summary

| Symbol | Meaning |
|--------|---------|
| <- | Transfer/Assignment |
| , | Simultaneous operations |
| : | Conditional prefix |
| M[x] | Memory contents at address x |
| R(n) | Bit n of register R |
| R(n:m) | Bits m through n of R |

### Transfer Types

| Type | Notation | Example |
|------|----------|---------|
| Register | R2 <- R1 | Copy register |
| Memory Read | R1 <- M[AR] | Load |
| Memory Write | M[AR] <- R1 | Store |
| Bus | BUS <- R1 | Drive bus |
| Conditional | P: R1 <- R2 | If P=1 |

---

## Exam Tips

1. **Simultaneous vs Sequential:** Comma means same clock cycle
2. **Condition comes first:** P: R1 <- R2 (If P then transfer)
3. **Memory needs address first:** Always load MAR before M[MAR]
4. **Bus conflicts:** Only one source can drive bus at a time
5. **Understand timing:** T0, T1, T2 are different clock cycles
6. **RTL describes WHAT, not HOW:** Implementation details handled separately
