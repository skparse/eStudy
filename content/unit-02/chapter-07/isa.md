---
title: "Instruction Set Architecture"
lastUpdated: "2026-02-10"
---

# Instruction Set Architecture (ISA)

The Instruction Set Architecture defines the interface between hardware and software, specifying the instructions a CPU can execute.

---

## ISA Components

```
┌─────────────────────────────────────────────────────────────┐
│                  Instruction Set Architecture               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Instructions │  │  Data Types  │  │ Addressing Modes │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Registers   │  │ Memory Model │  │ Interrupt/IO     │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Instruction Format

### General Format

```
┌──────────┬─────────┬─────────┬─────────┐
│  Opcode  │ Operand1│ Operand2│ Operand3│
└──────────┴─────────┴─────────┴─────────┘
   (what)     (where)   (where)   (where)
```

### Types by Operand Count

**Zero-Address (Stack):**
```
┌──────────┐
│  Opcode  │
└──────────┘

Example: PUSH, POP, ADD (stack operations)
```

**One-Address (Accumulator):**
```
┌──────────┬───────────┐
│  Opcode  │  Address  │
└──────────┴───────────┘

Example: ADD X    ; ACC ← ACC + M[X]
```

**Two-Address:**
```
┌──────────┬─────────┬─────────┐
│  Opcode  │   Dest  │  Source │
└──────────┴─────────┴─────────┘

Example: ADD R1, R2    ; R1 ← R1 + R2
```

**Three-Address:**
```
┌──────────┬─────────┬─────────┬─────────┐
│  Opcode  │   Dest  │  Src1   │  Src2   │
└──────────┴─────────┴─────────┴─────────┘

Example: ADD R1, R2, R3    ; R1 ← R2 + R3
```

### Comparison of Address Formats

| Format | Instruction Count | Code Size | Speed |
|--------|-------------------|-----------|-------|
| 0-Address | High | Small | Slow |
| 1-Address | Medium | Medium | Medium |
| 2-Address | Medium | Medium | Fast |
| 3-Address | Low | Large | Fastest |

### Example: Evaluate X = (A + B) × (C + D)

**Three-Address:**
```
ADD R1, A, B      ; R1 ← A + B
ADD R2, C, D      ; R2 ← C + D
MUL X, R1, R2     ; X ← R1 × R2
3 instructions
```

**Two-Address:**
```
MOV R1, A         ; R1 ← A
ADD R1, B         ; R1 ← R1 + B
MOV R2, C         ; R2 ← C
ADD R2, D         ; R2 ← R2 + D
MUL R1, R2        ; R1 ← R1 × R2
MOV X, R1         ; X ← R1
6 instructions
```

**One-Address:**
```
LOAD A            ; ACC ← A
ADD B             ; ACC ← ACC + B
STORE T           ; T ← ACC
LOAD C            ; ACC ← C
ADD D             ; ACC ← ACC + D
MUL T             ; ACC ← ACC × T
STORE X           ; X ← ACC
7 instructions
```

**Zero-Address (Stack):**
```
PUSH A
PUSH B
ADD               ; TOS ← A + B
PUSH C
PUSH D
ADD               ; TOS ← C + D
MUL               ; TOS ← (A+B) × (C+D)
POP X
8 instructions
```

---

## Addressing Modes

### Overview

| Mode | Example | Effective Address |
|------|---------|-------------------|
| Immediate | ADD R1, #5 | Operand = 5 |
| Register | ADD R1, R2 | EA = R2 |
| Direct | ADD R1, [1000] | EA = 1000 |
| Indirect | ADD R1, @R2 | EA = M[R2] |
| Register Indirect | ADD R1, [R2] | EA = R2 contents |
| Indexed | ADD R1, 100[R2] | EA = 100 + R2 |
| Base+Offset | ADD R1, [R2+100] | EA = R2 + 100 |
| Auto-increment | ADD R1, [R2]+ | EA = R2, R2++ |
| Auto-decrement | ADD R1, -[R2] | R2--, EA = R2 |

### Detailed Addressing Modes

**1. Immediate Addressing:**
```
   Operand is part of instruction

   ┌────────┬────────────┐
   │ Opcode │ Immediate  │
   └────────┴────────────┘

   MOV R1, #100    ; R1 ← 100

   + Fast, no memory access for operand
   - Limited operand size
```

**2. Register Addressing:**
```
   Operand is in a register

   ┌────────┬──────────┐
   │ Opcode │ Register │
   └────────┴──────────┘

   ADD R1, R2    ; R1 ← R1 + R2

   + Fastest mode
   - Limited number of registers
```

**3. Direct (Absolute) Addressing:**
```
   Address field contains memory address

   ┌────────┬─────────────┐
   │ Opcode │   Address   │───────┐
   └────────┴─────────────┘       │
                                  ▼
                            ┌─────────┐
                            │ Operand │ Memory
                            └─────────┘

   LOAD R1, [2000]    ; R1 ← M[2000]

   + Simple
   - Large address field needed
```

**4. Indirect Addressing:**
```
   Address field points to address of operand

   ┌────────┬─────────────┐
   │ Opcode │   Address   │───┐
   └────────┴─────────────┘   │
                              ▼
                        ┌───────────┐
                        │ Pointer   │───┐ Memory
                        └───────────┘   │
                                        ▼
                                  ┌─────────┐
                                  │ Operand │ Memory
                                  └─────────┘

   LOAD R1, @2000    ; R1 ← M[M[2000]]

   + Flexible, good for pointers
   - Extra memory access
```

**5. Register Indirect:**
```
   Register contains address of operand

   ┌────────┬────────┐
   │ Opcode │ Reg    │
   └────────┴───┬────┘
               │
               ▼
          ┌────────┐        ┌─────────┐
          │  R2    │───────►│ Operand │ Memory
          │ (addr) │        └─────────┘
          └────────┘

   LOAD R1, [R2]    ; R1 ← M[R2]

   + Good for array access
   - One extra register
```

**6. Indexed Addressing:**
```
   EA = Index Register + Displacement

   ┌────────┬───────┬──────────────┐
   │ Opcode │ Index │ Displacement │
   └────────┴───┬───┴───────┬──────┘
               │            │
               │    ┌───────┘
               ▼    ▼
          ┌──────────────┐
          │   ADD        │───────► EA
          └──────────────┘

   LOAD R1, 100[R2]    ; R1 ← M[100 + R2]

   + Perfect for array access: A[i] = base + i
   - Requires addition
```

**7. Base-Offset Addressing:**
```
   EA = Base Register + Offset

   Similar to indexed, but base is pointer, offset is constant

   LOAD R1, [R2 + 16]    ; R1 ← M[R2 + 16]

   Used for: Structure fields, stack variables
```

**8. Auto-Increment/Decrement:**
```
   Auto-Increment:
   LOAD R1, [R2]+    ; R1 ← M[R2], R2 ← R2 + size

   Auto-Decrement:
   LOAD R1, -[R2]    ; R2 ← R2 - size, R1 ← M[R2]

   Used for: Stack operations, array traversal
```

### Addressing Mode Summary Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Addressing Modes                        │
├─────────────────────────────────────────────────────────────┤
│  Immediate          Register          Memory                │
│  ┌────────┐         ┌────────┐        ┌────────┐           │
│  │Operand │         │Register│        │Address │           │
│  └────────┘         └────────┘        └────┬───┘           │
│      │                  │                   │               │
│      ▼                  ▼                   ▼               │
│  ┌────────┐         ┌────────┐        ┌────────┐           │
│  │  Data  │         │  Data  │        │  Data  │ Memory    │
│  └────────┘         └────────┘        └────────┘           │
└─────────────────────────────────────────────────────────────┘
```

---

## Instruction Types

### Data Transfer Instructions

| Instruction | Operation | Example |
|-------------|-----------|---------|
| MOV | Copy data | MOV R1, R2 |
| LOAD | Memory to register | LOAD R1, [addr] |
| STORE | Register to memory | STORE [addr], R1 |
| PUSH | Push to stack | PUSH R1 |
| POP | Pop from stack | POP R1 |
| XCHG | Exchange | XCHG R1, R2 |

### Arithmetic Instructions

| Instruction | Operation | Example |
|-------------|-----------|---------|
| ADD | Addition | ADD R1, R2, R3 |
| SUB | Subtraction | SUB R1, R2, R3 |
| MUL | Multiplication | MUL R1, R2 |
| DIV | Division | DIV R1, R2 |
| INC | Increment | INC R1 |
| DEC | Decrement | DEC R1 |
| NEG | Negate | NEG R1 |

### Logical Instructions

| Instruction | Operation | Example |
|-------------|-----------|---------|
| AND | Bitwise AND | AND R1, R2 |
| OR | Bitwise OR | OR R1, R2 |
| XOR | Bitwise XOR | XOR R1, R2 |
| NOT | Bitwise NOT | NOT R1 |
| SHL | Shift left | SHL R1, #2 |
| SHR | Shift right | SHR R1, #1 |

### Control Transfer Instructions

| Instruction | Operation | Example |
|-------------|-----------|---------|
| JMP | Unconditional jump | JMP label |
| JZ/JE | Jump if zero | JZ label |
| JNZ/JNE | Jump if not zero | JNZ label |
| JG/JGT | Jump if greater | JG label |
| JL/JLT | Jump if less | JL label |
| CALL | Call subroutine | CALL func |
| RET | Return | RET |

---

## RISC vs CISC

### CISC (Complex Instruction Set Computer)

```
Characteristics:
- Many instructions (100-300+)
- Variable instruction length
- Complex addressing modes
- Instructions may take multiple cycles
- Micro-programmed control unit
- Memory-to-memory operations

Examples: Intel x86, AMD, Motorola 68k
```

### RISC (Reduced Instruction Set Computer)

```
Characteristics:
- Few instructions (50-100)
- Fixed instruction length
- Simple addressing modes
- Most instructions complete in 1 cycle
- Hardwired control unit
- Load/Store architecture

Examples: ARM, MIPS, RISC-V, SPARC
```

### Comparison Table

| Feature | RISC | CISC |
|---------|------|------|
| Instructions | Few, simple | Many, complex |
| Instruction length | Fixed | Variable |
| Instruction cycles | Single (mostly) | Multiple |
| Addressing modes | Few (3-5) | Many (12-20) |
| Control unit | Hardwired | Microprogrammed |
| Registers | Many (32+) | Few (8-16) |
| Memory access | Load/Store only | Any instruction |
| Code size | Larger | Smaller |
| Pipelining | Easy | Difficult |
| Compiler complexity | High | Low |

### RISC Design Principles

```
1. Simple instructions
   - One operation per instruction
   - Execute in single cycle

2. Load/Store architecture
   - Only LOAD and STORE access memory
   - All other operations use registers

3. Fixed instruction format
   - Same length for all instructions
   - Simplifies decoding

4. Large register file
   - Reduces memory traffic
   - Enables register windowing

5. Pipelining-friendly
   - Simple instructions
   - Predictable execution time
```

---

## Instruction Encoding

### Fixed-Length Encoding (RISC)

```
32-bit MIPS Instruction Formats:

R-Type (Register):
┌──────┬─────┬─────┬─────┬─────┬──────┐
│  op  │  rs │  rt │  rd │shamt│funct │
│ 6bit │5bit │5bit │5bit │5bit │ 6bit │
└──────┴─────┴─────┴─────┴─────┴──────┘

I-Type (Immediate):
┌──────┬─────┬─────┬───────────────────┐
│  op  │  rs │  rt │    immediate      │
│ 6bit │5bit │5bit │      16bit        │
└──────┴─────┴─────┴───────────────────┘

J-Type (Jump):
┌──────┬─────────────────────────────────┐
│  op  │           address               │
│ 6bit │            26bit                │
└──────┴─────────────────────────────────┘
```

### Variable-Length Encoding (CISC)

```
x86 Instruction Format:
┌────────┬───────┬─────┬────────┬─────────────┬───────────┐
│Prefixes│ Opcode│ModRM│  SIB   │Displacement │ Immediate │
│ 0-4B   │ 1-3B  │ 0-1B│ 0-1B   │   0-4B      │   0-4B    │
└────────┴───────┴─────┴────────┴─────────────┴───────────┘

Instruction length: 1-15 bytes
```

---

## Special Instructions

### Privileged Instructions

```
Only executed in kernel/supervisor mode:
- I/O operations
- Memory management
- Interrupt control
- Halt processor
```

### Atomic Instructions

```
For synchronization (uninterruptible):
- Test-and-Set
- Compare-and-Swap
- Load-Linked/Store-Conditional
```

### SIMD Instructions

```
Single Instruction, Multiple Data:
- Process multiple data elements simultaneously
- Examples: SSE, AVX (x86), NEON (ARM)

┌────┬────┬────┬────┐   ┌────┬────┬────┬────┐
│ A1 │ A2 │ A3 │ A4 │ + │ B1 │ B2 │ B3 │ B4 │
└────┴────┴────┴────┘   └────┴────┴────┴────┘
          │                       │
          └───────────┬───────────┘
                      ▼
          ┌────┬────┬────┬────┐
          │A1+B1│A2+B2│A3+B3│A4+B4│
          └────┴────┴────┴────┘
```

---

## Solved Examples

### Example 1: Effective Address Calculation

**Problem:** Given R1 = 1000, R2 = 200, and M[1200] = 5000. Find EA for:

a) Direct: LOAD R3, [1200]
b) Register Indirect: LOAD R3, [R2]  (R2 = 200)
c) Indexed: LOAD R3, 100[R2]  (R2 = 200)
d) Indirect: LOAD R3, @1200

**Solution:**
```
a) EA = 1200 (direct address)
b) EA = 200 (contents of R2)
c) EA = 100 + 200 = 300
d) EA = M[1200] = 5000 (value at address 1200)
```

### Example 2: Instruction Count Comparison

**Problem:** Compute A = B + C - D using different instruction formats.

**Three-Address:**
```
ADD T, B, C      ; T ← B + C
SUB A, T, D      ; A ← T - D
Total: 2 instructions
```

**Two-Address:**
```
MOV A, B         ; A ← B
ADD A, C         ; A ← A + C
SUB A, D         ; A ← A - D
Total: 3 instructions
```

**One-Address:**
```
LOAD B           ; ACC ← B
ADD C            ; ACC ← ACC + C
SUB D            ; ACC ← ACC - D
STORE A          ; A ← ACC
Total: 4 instructions
```

### Example 3: MIPS Instruction Encoding

**Problem:** Encode `ADD $t0, $s1, $s2` in MIPS.

**Given:** $t0 = 8, $s1 = 17, $s2 = 18, ADD funct = 32

**Solution:**
```
R-Type format: op | rs | rt | rd | shamt | funct

op = 0 (R-type)
rs = 17 ($s1) = 10001
rt = 18 ($s2) = 10010
rd = 8 ($t0)  = 01000
shamt = 0     = 00000
funct = 32    = 100000

Binary: 000000 10001 10010 01000 00000 100000
Hex:    0x02324020
```

---

## Practice Problems

1. Convert `MOV R1, [R2 + 100]` to accumulator-based architecture.

2. How many memory references for each addressing mode to fetch operand:
   - Immediate
   - Direct
   - Indirect
   - Register Indirect

3. Encode MIPS instruction: `LW $t0, 100($s1)`

4. Compare code size for computing X = (A×B) + (C×D) using 2-address vs 3-address format.

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| ISA | Interface between hardware and software |
| Opcode | Specifies operation to perform |
| Operand | Data or address for operation |
| Addressing Mode | Method to calculate effective address |
| RISC | Simple, fixed-length instructions |
| CISC | Complex, variable-length instructions |
| EA | Effective Address (actual memory location) |

---

## Quick Reference: Addressing Modes

| Mode | Notation | EA Formula |
|------|----------|------------|
| Immediate | #value | Operand itself |
| Register | Rn | Register contents |
| Direct | [addr] | addr |
| Register Indirect | [Rn] | Rn |
| Indexed | disp[Rn] | disp + Rn |
| Base+Offset | [Rn + disp] | Rn + disp |
| Indirect | @addr | M[addr] |
| Auto-increment | [Rn]+ | Rn (then Rn++) |
| Auto-decrement | -[Rn] | Rn-1 (after Rn--) |
