---
title: "Control Memory"
lastUpdated: "2026-02-10"
---

# Control Memory

Control memory stores microprograms that implement machine instructions. This approach, called microprogrammed control, provides flexibility in designing the control unit of a processor.

---

## Introduction to Microprogrammed Control

### Concept

Instead of using hardwired logic to generate control signals, **microprogrammed control** stores control information in a special memory called **control memory**.

```
┌───────────────────────────────────────────────────────────┐
│              MICROPROGRAMMED CONTROL                       │
│                                                            │
│  ┌────────────────┐     ┌─────────────────────────────┐  │
│  │ Control Memory │────>│ Control Word (Microinstruction)│  │
│  │ (stores micro- │     │                              │  │
│  │   programs)    │     │  ┌───┬───┬───┬───┬───┬───┐  │  │
│  └────────────────┘     │  │C1 │C2 │C3 │C4 │...│Cn │  │  │
│         ^               │  └───┴───┴───┴───┴───┴───┘  │  │
│         │               │         │                    │  │
│  ┌──────┴─────┐         │         │                    │  │
│  │  Address   │         │         v                    │  │
│  │ Sequencer  │         │   Control Signals            │  │
│  └────────────┘         │   to Datapath                │  │
│                         └─────────────────────────────┘  │
└───────────────────────────────────────────────────────────┘
```

### Key Terminology

| Term | Definition |
|------|------------|
| Microinstruction | Single control word from control memory |
| Microprogram | Sequence of microinstructions |
| Control Word | Bit pattern that generates control signals |
| Micro-operation | Elementary operation performed in one clock |
| Firmware | Microprograms stored in ROM (between hardware and software) |

---

## Control Memory Organization

### Basic Structure

```
Control Memory (ROM or Writable)
┌─────────────────────────────────────────────────────┐
│ Address │           Control Word (n bits)           │
├─────────┼───────────────────────────────────────────┤
│   0     │  Control signals for micro-op 0           │
│   1     │  Control signals for micro-op 1           │
│   2     │  Control signals for micro-op 2           │
│   ...   │  ...                                      │
│   m-1   │  Control signals for micro-op m-1         │
└─────────┴───────────────────────────────────────────┘

m addresses = 2^k words (k address bits)
n bits per word (control word width)
```

### Control Memory vs Main Memory

| Feature | Control Memory | Main Memory |
|---------|----------------|-------------|
| Purpose | Store microprograms | Store programs/data |
| Type | Usually ROM | RAM |
| Speed | Very fast | Slower |
| Width | Wide (many control bits) | Data word width |
| Access | Sequential/branch | Random |

---

## Microinstruction Format

### Horizontal Microinstruction

Each bit directly controls one signal (maximum parallelism).

```
Horizontal Format:
┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐
│PC │MAR│MBR│IR │AC │ALU│MEM│...│BR │CD │AD │...│
│out│in │in │in │in │op │rd │   │   │   │   │   │
└───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘
 Control Signals                 Sequencing

Wide word (many bits)
Each bit = one control signal
Maximum parallelism
```

**Advantages:**
- Maximum parallelism
- Simple decoding
- Fast execution

**Disadvantages:**
- Very wide control word
- Many bits often unused
- Expensive memory

### Vertical Microinstruction

Encoded fields select operations (narrower word).

```
Vertical Format:
┌──────────┬──────────┬──────────┬──────────┐
│  ALU Op  │  Source  │   Dest   │ Sequence │
│  (4 bits)│ (3 bits) │ (3 bits) │ (6 bits) │
└──────────┴──────────┴──────────┴──────────┘

Narrower word (fewer bits)
Fields are encoded
Decoder needed for each field
Less parallelism
```

**Advantages:**
- Narrower control word
- More efficient memory use
- Easier to program

**Disadvantages:**
- Requires decoding
- Limited parallelism
- Slower execution

### Comparison

| Feature | Horizontal | Vertical |
|---------|------------|----------|
| Word width | Wide (100+ bits) | Narrow (16-32 bits) |
| Encoding | None (direct) | Encoded fields |
| Parallelism | Maximum | Limited |
| Decoding | Minimal | Required |
| Speed | Faster | Slower |
| Memory cost | Higher | Lower |

---

## Control Word Fields

### Typical Fields in a Microinstruction

```
┌─────────────────────────────────────────────────────────────┐
│                     MICROINSTRUCTION                        │
├───────────┬──────────┬──────────┬──────────┬───────────────┤
│    F1     │    F2    │    F3    │   CD     │      AD       │
│ (ALU op)  │ (Source) │  (Dest)  │(Condition)│(Next Address) │
│  3 bits   │  3 bits  │  3 bits  │  2 bits  │    7 bits     │
└───────────┴──────────┴──────────┴──────────┴───────────────┘
```

### Field Definitions

**F1: ALU Operation**
```
F1 Code | Operation
  000   | NOP (no operation)
  001   | ADD
  010   | SUB
  011   | AND
  100   | OR
  101   | XOR
  110   | Complement
  111   | Shift
```

**F2: Source Selection**
```
F2 Code | Source
  000   | None
  001   | AC
  010   | PC
  011   | MBR
  100   | IR address
  101   | Memory
  110   | Input
  111   | Constant
```

**F3: Destination Selection**
```
F3 Code | Destination
  000   | None
  001   | AC
  010   | PC
  011   | MAR
  100   | MBR
  101   | Memory
  110   | Output
  111   | IR
```

**CD: Condition for Branch**
```
CD Code | Condition
   00   | Unconditional
   01   | Zero flag
   10   | Sign flag
   11   | Indirect bit
```

**AD: Next Address**
```
7-bit address field allows jumping to any of 128 locations
in control memory for branching.
```

---

## Microprogram Example

### Machine Instruction Implementation

Implement the machine instruction: **ADD addr**
(Add contents of memory to accumulator)

```
ADD instruction microprogam:

Step 1: Fetch address
  MAR <- IR(addr)

Step 2: Read from memory
  MBR <- M[MAR]

Step 3: Add to accumulator
  AC <- AC + MBR

Microinstructions:
┌─────┬─────┬─────┬─────┬─────┬─────────────────────────────┐
│Addr │ F1  │ F2  │ F3  │ CD  │ AD    │ RTL                  │
├─────┼─────┼─────┼─────┼─────┼───────┼──────────────────────┤
│ 20  │ 000 │ 100 │ 011 │ 00  │ 21    │ MAR <- IR(addr)      │
│ 21  │ 000 │ 101 │ 100 │ 00  │ 22    │ MBR <- M[MAR]        │
│ 22  │ 001 │ 011 │ 001 │ 00  │ 00    │ AC <- AC + MBR, FETCH│
└─────┴─────┴─────┴─────┴─────┴───────┴──────────────────────┘
```

### Fetch Cycle Microprogram

```
Fetch routine (common to all instructions):

┌─────┬─────┬─────┬─────┬─────┬─────────────────────────────┐
│Addr │ F1  │ F2  │ F3  │ CD  │ AD    │ RTL                  │
├─────┼─────┼─────┼─────┼─────┼───────┼──────────────────────┤
│ 00  │ 000 │ 010 │ 011 │ 00  │ 01    │ MAR <- PC            │
│ 01  │ 000 │ 101 │ 100 │ 00  │ 02    │ MBR <- M[MAR]        │
│ 02  │ 001 │ 010 │ 010 │ 00  │ 03    │ PC <- PC + 1         │
│ 03  │ 000 │ 011 │ 111 │ 00  │ MAP   │ IR <- MBR, Map to exec│
└─────┴─────┴─────┴─────┴─────┴───────┴──────────────────────┘

After fetch, MAP operation uses opcode to determine
which execute routine to jump to.
```

---

## Control Memory Hardware

### Basic Control Unit Structure

```
           ┌─────────────────────────────────────────────────────┐
           │              MICROPROGRAMMED CONTROL UNIT            │
           │                                                      │
   IR ────>│ ┌───────────┐                                        │
(opcode)   │ │  Mapping  │                                        │
           │ │   Logic   │                                        │
           │ └─────┬─────┘                                        │
           │       │                                              │
           │       v                                              │
           │ ┌───────────────────────────────────────────────┐   │
           │ │           Control Address Register (CAR)       │   │
           │ └───────────────────────┬───────────────────────┘   │
           │                         │                            │
           │                         v                            │
           │               ┌─────────────────┐                   │
           │               │  Control Memory │                   │
           │               │      (ROM)      │                   │
           │               └────────┬────────┘                   │
           │                        │                            │
           │                        v                            │
           │ ┌────────────────────────────────────────────────┐  │
           │ │        Microinstruction Register (MIR)         │  │
           │ └─┬───────────┬───────────┬───────────┬─────────┘  │
           │   │           │           │           │             │
           │   v           v           v           v             │
           │  F1          F2          F3      Sequencing         │
           │ (ALU)     (Source)     (Dest)    Control            │
           │   │           │           │           │             │
           └───┼───────────┼───────────┼───────────┼─────────────┘
               │           │           │           │
               v           v           v           v
         Control Signals to Datapath    Next Address Logic
```

### Control Address Register (CAR)

Holds the address of the next microinstruction to fetch.

```
Sources for CAR:
1. Increment (CAR + 1) - sequential
2. Branch address from AD field
3. Mapping from opcode
4. Subroutine return address
```

### Microinstruction Register (MIR)

Holds the current microinstruction being executed.

```
MIR <- Control_Memory[CAR]

Control signals derived from MIR fields.
```

---

## Example: Complete Microprogrammed CPU

### Microinstruction Format

```
20-bit microinstruction:
┌────┬────┬────┬────┬───┬───────┐
│ F1 │ F2 │ F3 │ CD │BR │  AD   │
│ 3  │ 3  │ 3  │ 2  │ 2 │  7    │
└────┴────┴────┴────┴───┴───────┘

BR (Branch control):
00 - CAR <- CAR + 1 (next)
01 - CAR <- AD (unconditional jump)
10 - CAR <- AD if condition
11 - CAR <- MAP (opcode mapping)
```

### Control Memory Contents

```
Address | Microinstruction | Comment
--------|------------------|------------------
  00    | F1=000,F2=010,F3=011,CD=00,BR=00,AD=01 | MAR <- PC
  01    | F1=000,F2=101,F3=100,CD=00,BR=00,AD=02 | MBR <- M[MAR]
  02    | F1=001,F2=010,F3=010,CD=00,BR=00,AD=03 | PC <- PC+1
  03    | F1=000,F2=011,F3=111,CD=00,BR=11,AD=00 | IR<-MBR, MAP

  ; LDA execute routine (mapped to address 10)
  10    | F1=000,F2=100,F3=011,CD=00,BR=00,AD=11 | MAR <- IR(addr)
  11    | F1=000,F2=101,F3=100,CD=00,BR=00,AD=12 | MBR <- M[MAR]
  12    | F1=000,F2=011,F3=001,CD=00,BR=01,AD=00 | AC <- MBR, FETCH

  ; ADD execute routine (mapped to address 20)
  20    | F1=000,F2=100,F3=011,CD=00,BR=00,AD=21 | MAR <- IR(addr)
  21    | F1=000,F2=101,F3=100,CD=00,BR=00,AD=22 | MBR <- M[MAR]
  22    | F1=001,F2=011,F3=001,CD=00,BR=01,AD=00 | AC <- AC+MBR, FETCH
```

---

## Advantages and Disadvantages

### Advantages of Microprogrammed Control

1. **Flexibility** - Easy to modify or add instructions
2. **Systematic Design** - Organized approach
3. **Regular Structure** - Memory array vs random logic
4. **Debugging** - Microprograms easier to test
5. **Complex Instructions** - Can implement sophisticated operations
6. **Emulation** - Can emulate other instruction sets

### Disadvantages

1. **Speed** - Slower than hardwired (control memory access)
2. **Memory Cost** - Requires additional ROM
3. **Design Overhead** - Need microcode development tools
4. **Size** - Control unit is larger

---

## Solved Examples

### Example 1: Microinstruction Decoding

Given microinstruction: 001 011 001 00 00 0010110

Decode and explain.

**Solution:**
```
F1 = 001 = ADD operation
F2 = 011 = MBR (source)
F3 = 001 = AC (destination)
CD = 00 = Unconditional
BR = 00 = Sequential (CAR + 1)
AD = 0010110 = 22 (next address if branching)

RTL: AC <- AC + MBR
Next: Go to address CAR + 1

This performs: Add MBR to AC, then fetch next microinstruction.
```

### Example 2: Write Microprogram

Write microprogram for STA (Store Accumulator) instruction.

**Solution:**
```
STA addr: Store AC to memory[addr]

Required steps:
1. MAR <- IR(addr)     ; Get address
2. MBR <- AC           ; Copy AC to buffer
3. M[MAR] <- MBR       ; Write to memory
4. Return to fetch

Microprogram (starting at address 30):
┌─────┬─────┬─────┬─────┬────┬────┬───────┐
│Addr │ F1  │ F2  │ F3  │ CD │ BR │  AD   │
├─────┼─────┼─────┼─────┼────┼────┼───────┤
│ 30  │ 000 │ 100 │ 011 │ 00 │ 00 │ 31    │
│ 31  │ 000 │ 001 │ 100 │ 00 │ 00 │ 32    │
│ 32  │ 000 │ 100 │ 101 │ 00 │ 01 │ 00    │
└─────┴─────┴─────┴─────┴────┴────┴───────┘

30: MAR <- IR(addr)
31: MBR <- AC
32: M[MAR] <- MBR, Jump to FETCH (00)
```

---

## Practice Problems

1. Design a 16-bit microinstruction format for a simple CPU with:
   - 4 ALU operations
   - 4 source selections
   - 4 destination selections
   - Conditional and unconditional branches

2. Write the microprogram for AND instruction.

3. Compare horizontal and vertical microinstruction formats for the same operation.

4. Calculate control memory size for a CPU with 32 machine instructions, each requiring up to 8 microinstructions.

5. Design the mapping logic from opcode to control memory address.

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Control Memory | ROM storing microprograms |
| Microinstruction | Single control word |
| Microprogram | Sequence implementing one instruction |
| Horizontal | Wide word, direct control |
| Vertical | Narrow word, encoded fields |
| Firmware | Microprograms (between HW and SW) |

---

## Exam Tips

1. **Know both formats** - horizontal vs vertical trade-offs

2. **Decode microinstructions** - common exam question

3. **Write microprograms** - for basic instructions (LDA, STA, ADD)

4. **Understand sequencing** - how next address is determined

5. **Calculate sizes** - control memory dimensions

6. **Compare with hardwired** - advantages and disadvantages

7. **Field encoding** - know what each field controls
