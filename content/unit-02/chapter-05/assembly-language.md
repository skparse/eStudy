---
title: "Machine and Assembly Language"
lastUpdated: "2026-02-10"
---

# Machine and Assembly Language

Machine language is the lowest-level programming language that computers directly understand. Assembly language provides a human-readable representation of machine code using mnemonics.

---

## Machine Language

### Definition

**Machine language** consists of binary instructions that the CPU can directly execute. Each instruction is a pattern of bits.

```
Machine Language Instruction Example:
Binary:  0001 0000 1100 0100
Hex:     10C4

This might mean: ADD contents of address 0C4 to accumulator
```

### Characteristics of Machine Language

| Feature | Description |
|---------|-------------|
| Format | Pure binary (0s and 1s) |
| Execution | Directly by CPU |
| Speed | Fastest (no translation) |
| Readability | Very difficult |
| Portability | Not portable (CPU-specific) |
| Error-prone | Very easy to make mistakes |

### Instruction Format

```
Typical Machine Instruction Format:

┌──────────────┬────────────────────────────────┐
│    Opcode    │           Operand              │
│   (4 bits)   │          (12 bits)             │
└──────────────┴────────────────────────────────┘

Opcode: Operation to perform
Operand: Address, register, or immediate value
```

---

## Assembly Language

### Definition

**Assembly language** uses symbolic names (mnemonics) to represent machine instructions, making programs more readable.

```
Machine Code         Assembly Language
0001 0000 1100 0100  ADD    0C4
0010 0000 1100 0101  LDA    0C5
0011 0000 1100 0110  STA    0C6
```

### Assembly Language Components

```
┌────────────────────────────────────────────────────────────┐
│                 ASSEMBLY INSTRUCTION                        │
│                                                             │
│  Label:    Mnemonic    Operand(s)    ; Comment             │
│                                                             │
│  LOOP:     ADD         COUNT         ; Add count to AC     │
│    │         │           │              │                   │
│    │         │           │              └─> Optional comment│
│    │         │           └─> Data/Address                   │
│    │         └─> Operation code                             │
│    └─> Optional name for address                            │
└────────────────────────────────────────────────────────────┘
```

### Example Assembly Program

```assembly
; Simple addition program
        ORG     100         ; Start at address 100
START:  LDA     NUM1        ; Load first number
        ADD     NUM2        ; Add second number
        STA     RESULT      ; Store result
        HLT                 ; Halt execution

NUM1:   DEC     25          ; First number (decimal 25)
NUM2:   DEC     15          ; Second number
RESULT: DEC     0           ; Result location

        END     START       ; End, entry point START
```

---

## The Assembler

### What is an Assembler?

An **assembler** is a program that translates assembly language into machine code.

```
┌──────────────┐    ┌───────────┐    ┌───────────────┐
│   Assembly   │───>│ Assembler │───>│ Machine Code  │
│ Source Code  │    │           │    │ (Object File) │
│   (.asm)     │    │           │    │   (.obj)      │
└──────────────┘    └───────────┘    └───────────────┘
```

### Two-Pass Assembler

Most assemblers use two passes over the source code:

**Pass 1 (First Pass):**
- Assign addresses to all statements
- Build symbol table (labels and their addresses)
- Check for syntax errors

**Pass 2 (Second Pass):**
- Translate mnemonics to opcodes
- Resolve symbols using symbol table
- Generate machine code

### Symbol Table Example

```
Source Code:              Symbol Table:
        ORG   100         ┌────────┬─────────┐
START:  LDA   NUM         │ Symbol │ Address │
        ADD   COUNT       ├────────┼─────────┤
        STA   RESULT      │ START  │   100   │
        HLT               │ NUM    │   104   │
NUM:    DEC   5           │ COUNT  │   105   │
COUNT:  DEC   10          │ RESULT │   106   │
RESULT: DEC   0           └────────┴─────────┘
```

---

## Instruction Types

### Memory Reference Instructions

Instructions that access memory:

```
LDA addr    ; Load accumulator from memory
STA addr    ; Store accumulator to memory
ADD addr    ; Add memory to accumulator
SUB addr    ; Subtract memory from accumulator
AND addr    ; Logical AND with memory
OR  addr    ; Logical OR with memory
```

**Addressing Modes:**

```
Direct:     LDA 200      ; Address is 200
Indirect:   LDA @200     ; Address is in location 200
Immediate:  LDA #5       ; Value is 5 (not address)
```

### Register Reference Instructions

Instructions that operate only on registers:

```
CLA         ; Clear accumulator (AC <- 0)
CMA         ; Complement accumulator (AC <- AC')
INC         ; Increment accumulator (AC <- AC + 1)
SPA         ; Skip if AC positive
SNA         ; Skip if AC negative
SZA         ; Skip if AC zero
```

### Input/Output Instructions

Instructions for I/O operations:

```
INP         ; Input character to AC
OUT         ; Output character from AC
SKI         ; Skip if input flag set
SKO         ; Skip if output flag set
ION         ; Enable interrupts
IOF         ; Disable interrupts
```

---

## Assembler Directives

### Definition

**Directives** (pseudo-operations) are instructions to the assembler, not translated to machine code.

### Common Directives

| Directive | Purpose | Example |
|-----------|---------|---------|
| ORG | Set origin address | ORG 100 |
| END | End of program | END START |
| DEC | Define decimal value | DEC 25 |
| HEX | Define hex value | HEX 1A |
| BSS | Reserve storage | BSS 10 |
| EQU | Equate symbol to value | MAX EQU 100 |

### Directive Examples

```assembly
; Origin - start assembly at address 200
        ORG     200

; Define constants
MAX     EQU     100         ; MAX equals 100
MIN     EQU     0           ; MIN equals 0

; Data definitions
VALUE:  DEC     50          ; Decimal 50
MASK:   HEX     FF          ; Hex FF (255)

; Reserve storage
BUFFER: BSS     20          ; 20 words of storage

; End of program
        END
```

---

## Addressing Modes

### Immediate Addressing

Operand is the actual value:

```
LDA #25         ; Load 25 into AC (not from address 25)

Machine code contains the value directly:
┌────────┬───────────────────┐
│ Opcode │      Value        │
└────────┴───────────────────┘
```

### Direct Addressing

Operand is the address of the value:

```
LDA 200         ; Load AC from memory[200]

┌────────┬───────────────────┐
│ Opcode │     Address       │──────> Memory[Address]
└────────┴───────────────────┘             │
                                           v
                                        Operand
```

### Indirect Addressing

Operand is address of address of value:

```
LDA @200        ; Address is in memory[200]

┌────────┬───────────────────┐
│ Opcode │     Address1      │──────> Memory[Address1]
└────────┴───────────────────┘             │
                                           v
                                       Address2
                                           │
                              Memory[Address2]
                                           │
                                           v
                                        Operand
```

### Register Addressing

Operand is in a register:

```
ADD R1          ; Add contents of R1 to AC

┌────────┬───────────────────┐
│ Opcode │   Register #      │──────> Register
└────────┴───────────────────┘           │
                                         v
                                      Operand
```

### Indexed Addressing

Effective address = Base + Index:

```
LDA 100,X       ; Load from (100 + X)

Effective Address = 100 + [X register]
```

### Comparison of Addressing Modes

| Mode | Operand Location | Example | Effective Address |
|------|-----------------|---------|-------------------|
| Immediate | In instruction | LDA #5 | - (value is 5) |
| Direct | In memory | LDA 200 | 200 |
| Indirect | Pointer in memory | LDA @200 | [200] |
| Register | In register | ADD R1 | R1 |
| Indexed | Base + Index | LDA 100,X | 100 + X |

---

## Assembly Programming Examples

### Example 1: Add Two Numbers

```assembly
; Program to add two numbers
        ORG     100

        LDA     A           ; Load first number
        ADD     B           ; Add second number
        STA     C           ; Store result
        HLT                 ; Stop

A:      DEC     35          ; First operand
B:      DEC     20          ; Second operand
C:      DEC     0           ; Result

        END
```

**Memory Map:**
```
100: LDA A     (instruction)
101: ADD B     (instruction)
102: STA C     (instruction)
103: HLT       (instruction)
104: 35        (data - A)
105: 20        (data - B)
106: 0         (data - C, becomes 55)
```

### Example 2: Find Maximum of Two Numbers

```assembly
; Find maximum of A and B, store in MAX
        ORG     100

        LDA     A           ; Load A
        SUB     B           ; A - B
        SPA                 ; Skip if positive (A > B)
        BUN     BMAX        ; Branch if A <= B

        LDA     A           ; A is larger
        STA     MAX
        BUN     DONE

BMAX:   LDA     B           ; B is larger
        STA     MAX

DONE:   HLT

A:      DEC     45
B:      DEC     30
MAX:    DEC     0

        END
```

### Example 3: Sum of Array

```assembly
; Sum elements of array
        ORG     100

        LDA     N           ; Load count
        STA     CTR         ; Initialize counter
        CLA                 ; Clear accumulator (sum = 0)
        STA     SUM         ; Initialize sum

LOOP:   LDA     SUM         ; Load current sum
        ADD     ARRAY,I     ; Add array element (indexed)
        STA     SUM         ; Store new sum

        ISZ     CTR         ; Increment counter, skip if zero
        BUN     LOOP        ; Continue loop

        LDA     SUM         ; Load final sum
        HLT

N:      DEC     -5          ; Count (negative for ISZ)
CTR:    DEC     0           ; Counter
SUM:    DEC     0           ; Running sum
ARRAY:  DEC     10,20,30,40,50  ; Array elements

        END
```

---

## Machine Code Generation

### Assembly to Machine Code Translation

```
Symbol Table:
LOOP = 102
NUM = 108
COUNT = 109

Assembly Code:              Machine Code:
        ORG   100
100:    LDA   NUM          100: 2108 (opcode 2, addr 108)
101:    ADD   COUNT        101: 1109 (opcode 1, addr 109)
102:    BUN   LOOP         102: 4102 (opcode 4, addr 102)
```

### Instruction Encoding

```
Assume 16-bit instruction:
- 4 bits opcode
- 12 bits address

Opcodes:
LDA = 0010 (2)
STA = 0011 (3)
ADD = 0001 (1)
BUN = 0100 (4)
HLT = 0111 (7)

Encoding LDA 108:
Opcode: 0010
Address: 000001101000 (108 in binary)
Machine Code: 0010 000001101000 = 2068 hex
```

---

## Solved Examples

### Example 1: Hand Assemble Program

Assemble the following program:

```assembly
        ORG     200
START:  LDA     X
        ADD     Y
        STA     Z
        HLT
X:      DEC     10
Y:      DEC     5
Z:      DEC     0
        END     START
```

**Solution:**

```
Pass 1 - Build Symbol Table:
Address  Label    Content
200      START    LDA X
201               ADD Y
202               STA Z
203               HLT
204      X        10
205      Y        5
206      Z        0

Symbol Table:
START = 200
X = 204
Y = 205
Z = 206

Pass 2 - Generate Machine Code:
200: 2204 (LDA 204)
201: 1205 (ADD 205)
202: 3206 (STA 206)
203: 7000 (HLT)
204: 000A (decimal 10)
205: 0005 (decimal 5)
206: 0000 (decimal 0)
```

### Example 2: Decode Machine Code

Given machine code at address 100: 2050, 1051, 3052, 7000
Decode and explain the program.

**Solution:**

```
Assume: LDA=2, ADD=1, STA=3, HLT=7

100: 2050 -> Opcode=2 (LDA), Address=050
             LDA 050 (Load from address 50)

101: 1051 -> Opcode=1 (ADD), Address=051
             ADD 051 (Add contents of address 51)

102: 3052 -> Opcode=3 (STA), Address=052
             STA 052 (Store to address 52)

103: 7000 -> Opcode=7 (HLT)
             HLT (Stop)

Program adds contents of 050 and 051, stores in 052.
```

---

## Practice Problems

1. Write assembly to multiply two numbers using repeated addition.

2. Assemble the following and show symbol table:
   ```
   ORG 100
   LDA A
   SUB B
   SZA
   BUN NEG
   LDA A
   BUN DONE
   NEG: LDA B
   DONE: HLT
   A: DEC 20
   B: DEC 15
   ```

3. Write assembly to count 1-bits in a number.

4. Explain the difference between LDA 100, LDA #100, and LDA @100.

5. What are the advantages and disadvantages of assembly vs high-level languages?

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Machine Language | Binary instructions executed by CPU |
| Assembly Language | Symbolic representation of machine code |
| Assembler | Translates assembly to machine code |
| Mnemonic | Symbolic name for operation (ADD, LDA) |
| Directive | Instruction to assembler (ORG, END) |
| Symbol Table | Maps labels to addresses |

### Addressing Mode Summary

| Mode | Notation | Effective Address |
|------|----------|-------------------|
| Direct | LDA addr | addr |
| Indirect | LDA @addr | Memory[addr] |
| Immediate | LDA #value | - (value itself) |
| Indexed | LDA addr,X | addr + X |

---

## Exam Tips

1. **Know common mnemonics** - LDA, STA, ADD, JMP, HLT, etc.

2. **Understand addressing modes** - direct, indirect, immediate

3. **Hand-assemble programs** - common exam question

4. **Build symbol tables** - two-pass assembly process

5. **Know directives** - ORG, END, DEC, HEX, EQU

6. **Decode machine code** - reverse of assembly

7. **Differentiate** machine language vs assembly language
