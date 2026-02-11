---
title: "Stored Program Concept"
lastUpdated: "2026-02-10"
---

# Stored Program Concept

The stored program concept is one of the most fundamental principles in computer architecture. It allows programs and data to be stored in the same memory, making computers truly general-purpose machines.

---

## Historical Background

### Before Stored Program Computers

Early computers (1940s) were **hardwired** for specific tasks:
- ENIAC (1945) - programmed by plugboards and switches
- Reprogramming took days to weeks
- Programs existed separately from data

### The Breakthrough

**John von Neumann** and colleagues proposed (1945-1946):
- Store programs in memory just like data
- Programs become sequences of instructions in memory
- CPU fetches and executes instructions automatically

---

## The Von Neumann Architecture

### Core Principles

1. **Unified Memory** - Programs and data share same memory
2. **Sequential Execution** - Instructions executed one at a time
3. **Binary Representation** - Both instructions and data in binary
4. **Stored Program** - Instructions stored in memory

### Von Neumann Machine Structure

```
┌────────────────────────────────────────────────────────┐
│                       CPU                              │
│  ┌──────────────┐    ┌──────────────────────────────┐ │
│  │   Control    │    │    Arithmetic Logic Unit     │ │
│  │    Unit      │    │          (ALU)               │ │
│  │              │    │                              │ │
│  │  ┌────────┐  │    │  ┌────────┐   ┌──────────┐  │ │
│  │  │   PC   │  │    │  │   AC   │   │   Temp   │  │ │
│  │  └────────┘  │    │  └────────┘   └──────────┘  │ │
│  │  ┌────────┐  │    │                              │ │
│  │  │   IR   │  │    │                              │ │
│  │  └────────┘  │    │                              │ │
│  └──────────────┘    └──────────────────────────────┘ │
└────────────────────────────────────────────────────────┘
                           │
                           │ (Bus)
                           │
              ┌────────────┴────────────┐
              │         MEMORY          │
              │   ┌─────────────────┐   │
              │   │   Instructions  │   │
              │   ├─────────────────┤   │
              │   │      Data       │   │
              │   └─────────────────┘   │
              └─────────────────────────┘
                           │
                           │ (Bus)
                           │
              ┌────────────┴────────────┐
              │    INPUT/OUTPUT         │
              └─────────────────────────┘
```

### Key Components

| Component | Function |
|-----------|----------|
| Memory | Stores both programs and data |
| ALU | Performs arithmetic and logic operations |
| Control Unit | Fetches, decodes, executes instructions |
| PC | Holds address of next instruction |
| IR | Holds current instruction being executed |
| AC | Accumulator for arithmetic results |

---

## Von Neumann vs Harvard Architecture

### Von Neumann Architecture

```
┌───────┐     Single Bus     ┌──────────────┐
│  CPU  │<==================>│    Memory    │
│       │    (Data & Inst)   │ (Instructions│
└───────┘                    │   + Data)    │
                             └──────────────┘
```

**Characteristics:**
- Single memory for instructions and data
- Single bus for both
- Simpler design
- Von Neumann bottleneck (bus contention)

### Harvard Architecture

```
┌───────┐     Instruction Bus  ┌──────────────┐
│       │<====================│  Instruction │
│  CPU  │                     │    Memory    │
│       │<====================>└──────────────┘
│       │       Data Bus       ┌──────────────┐
│       │<====================│     Data     │
└───────┘                     │    Memory    │
                              └──────────────┘
```

**Characteristics:**
- Separate memories for instructions and data
- Separate buses
- Can fetch instruction and data simultaneously
- Higher performance but more complex

### Comparison Table

| Feature | Von Neumann | Harvard |
|---------|-------------|---------|
| Memory | Unified | Separate |
| Buses | Single | Multiple |
| Performance | Limited by bus | Higher throughput |
| Complexity | Simpler | More complex |
| Flexibility | Programs can be modified | Less flexible |
| Used in | General purpose CPUs | DSPs, Microcontrollers |

---

## Modified Harvard Architecture

Most modern processors use a **Modified Harvard** approach:

```
┌──────────────────────────────────────────┐
│                 CPU                      │
│   ┌────────────┐   ┌────────────┐       │
│   │ I-Cache    │   │  D-Cache   │       │
│   │ (L1)       │   │  (L1)      │       │
│   └────────────┘   └────────────┘       │
│         │               │               │
│         └───────┬───────┘               │
└─────────────────│───────────────────────┘
                  │
           ┌──────┴──────┐
           │   Unified   │
           │  L2 Cache   │
           └──────┬──────┘
                  │
           ┌──────┴──────┐
           │    Main     │
           │   Memory    │
           └─────────────┘
```

**Benefits:**
- Harvard-style at cache level (separate I-cache and D-cache)
- Von Neumann-style at main memory level
- Programs can be modified (self-modifying code possible)
- High performance through parallelism

---

## Basic Computer Registers

### Essential Registers

| Register | Name | Width | Function |
|----------|------|-------|----------|
| PC | Program Counter | Address width | Holds address of next instruction |
| IR | Instruction Register | Instruction width | Holds current instruction |
| MAR | Memory Address Register | Address width | Holds address for memory access |
| MBR/MDR | Memory Buffer/Data Register | Data width | Holds data to/from memory |
| AC | Accumulator | Data width | Holds ALU results |

### Register Functions Diagram

```
Memory Access Flow:

PC ──────> MAR ──────> Memory
             │            │
             │            v
           Address     Data
             │            │
             v            v
          ┌─────┐    ┌─────┐
          │ MAR │    │ MBR │
          └─────┘    └─────┘
                        │
                        v
                    ┌─────┐
                    │ IR  │ (for instructions)
                    └─────┘
                    ┌─────┐
                    │ AC  │ (for data)
                    └─────┘
```

### Program Counter (PC)

```
Function: Points to next instruction to fetch

Operations:
- PC <- PC + 1 (increment after fetch)
- PC <- address (jump/branch)

Example:
Before fetch: PC = 100
After fetch:  PC = 101 (sequential)
After jump:   PC = 200 (branch taken)
```

### Instruction Register (IR)

```
Holds the current instruction being executed

┌────────────────────────────────────┐
│    Opcode    │      Operand       │
├──────────────┼────────────────────┤
│   4-8 bits   │    8-12 bits       │
└──────────────┴────────────────────┘

Opcode: What operation to perform
Operand: Where to get data (address or immediate)
```

---

## Instruction Format

### Basic Instruction Structure

```
Single-Address Instruction:
┌──────────┬─────────────────────────┐
│  Opcode  │        Address          │
└──────────┴─────────────────────────┘

Example (16-bit instruction):
┌────┬────────────────────────────────┐
│ Op │           Address              │
│ 4  │              12                │
└────┴────────────────────────────────┘

Allows 16 operations (2^4)
Can address 4096 locations (2^12)
```

### Instruction Types

**Memory Reference Instructions:**
```
LDA addr    Load accumulator from memory
STA addr    Store accumulator to memory
ADD addr    Add memory to accumulator
```

**Register Reference Instructions:**
```
CLA         Clear accumulator
INC         Increment accumulator
SHR         Shift right
```

**Input-Output Instructions:**
```
INP         Input character
OUT         Output character
HLT         Halt
```

---

## Memory Organization

### Address Space

```
For n-bit address:
- Total addresses = 2^n
- Address range: 0 to 2^n - 1

Example (12-bit address):
- 4096 memory locations (4K)
- Addresses: 000 to FFF (hex)
```

### Memory Map

```
Address     Content
┌───────┬───────────────────┐
│  000  │   Program Start   │
├───────┼───────────────────┤
│       │                   │
│  ...  │   Instructions    │
│       │                   │
├───────┼───────────────────┤
│  200  │   Data Section    │
├───────┼───────────────────┤
│       │                   │
│  ...  │   Variables       │
│       │                   │
├───────┼───────────────────┤
│  F00  │   Stack           │
├───────┼───────────────────┤
│  FFF  │   End of Memory   │
└───────┴───────────────────┘
```

---

## Basic Computer Operation

### Fetch-Execute Cycle Overview

```
┌─────────────────────────────────────────────┐
│                                             │
│   ┌────────┐      ┌────────┐     ┌────────┐│
│   │ FETCH  │──────│ DECODE │─────│EXECUTE ││
│   └────────┘      └────────┘     └────────┘│
│        ^                              │     │
│        │                              │     │
│        └──────────────────────────────┘     │
│                                             │
└─────────────────────────────────────────────┘

Repeat until HALT instruction
```

### RTL Description of Basic Operation

```
Fetch Phase:
T0: MAR <- PC
T1: MBR <- M[MAR], PC <- PC + 1
T2: IR <- MBR

Decode Phase:
T3: Decode opcode in IR

Execute Phase:
T4-Tn: Execute based on instruction type
```

---

## Advantages of Stored Program Concept

### Flexibility

```
1. Program Modification
   - Can change program without hardware changes
   - Self-modifying code possible

2. General Purpose
   - Same machine runs different programs
   - Just load different program into memory

3. Program as Data
   - Programs can be copied, stored, transmitted
   - Compilers can generate programs
```

### Simplicity

```
1. Unified Memory
   - Same memory circuitry for instructions and data
   - Simpler hardware design

2. Sequential Control
   - Simple increment for next instruction
   - Branch when needed

3. Standardization
   - Common architecture across manufacturers
   - Software portability
```

---

## Von Neumann Bottleneck

### The Problem

```
CPU Speed >> Memory Speed

┌───────┐                    ┌──────────┐
│       │ ═══ Single Bus ═══ │          │
│  CPU  │    (Bottleneck)    │  Memory  │
│       │ <================  │          │
└───────┘                    └──────────┘
         CPU waits for memory
```

### Impact

- CPU idle during memory access
- Throughput limited by memory bandwidth
- "Memory wall" problem

### Solutions

```
1. Cache Memory
   - Fast memory close to CPU
   - Reduces memory access time

2. Pipelining
   - Overlap fetch, decode, execute
   - Better utilization

3. Wider Memory Bus
   - Transfer more data per cycle

4. Memory Interleaving
   - Multiple memory banks
   - Parallel access
```

---

## Solved Examples

### Example 1: Memory Requirements

A computer has 16-bit instructions with 4-bit opcode. What is the maximum addressable memory?

**Solution:**
```
Total instruction bits = 16
Opcode bits = 4
Address bits = 16 - 4 = 12

Maximum addressable memory = 2^12 = 4096 words = 4K words
```

### Example 2: Instruction Encoding

Encode "ADD 100" where ADD opcode = 0010 and address is 12-bit.

**Solution:**
```
Opcode: ADD = 0010
Address: 100 (decimal) = 000001100100 (binary, 12-bit)

Instruction: 0010 000001100100
             ^^^^
             Opcode
                  ^^^^^^^^^^^^
                    Address

Hexadecimal: 2064
```

### Example 3: Fetch Cycle RTL

Write RTL for fetching instruction at address 150.

**Solution:**
```
Initial: PC = 150

T0: MAR <- PC       ; MAR = 150
T1: MBR <- M[MAR]   ; MBR = M[150] (instruction)
    PC <- PC + 1    ; PC = 151
T2: IR <- MBR       ; IR contains instruction at 150
```

---

## Practice Problems

1. Compare Von Neumann and Harvard architectures with examples.

2. A computer has 64K memory and 8-bit opcode. Find address field width for 32-bit instructions.

3. Explain how cache memory helps overcome the Von Neumann bottleneck.

4. Draw and explain the register organization of a basic computer.

5. Why can't Harvard architecture easily support self-modifying code?

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Stored Program | Instructions stored in memory with data |
| Von Neumann | Single memory, single bus architecture |
| Harvard | Separate instruction and data memory |
| PC | Points to next instruction |
| IR | Holds current instruction |
| Von Neumann Bottleneck | Memory bandwidth limits performance |

---

## Exam Tips

1. **Know both architectures** - Von Neumann vs Harvard comparison is common

2. **Remember the bottleneck** - Single bus limits throughput

3. **Understand registers** - PC, IR, MAR, MBR functions are frequently asked

4. **Calculate address space** - Given instruction format, find addressable memory

5. **Modified Harvard** - Modern CPUs use hybrid approach

6. **Historical context** - Von Neumann's contribution to computing

7. **Program as data** - Key insight that enabled general-purpose computing
