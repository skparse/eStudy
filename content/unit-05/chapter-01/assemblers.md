---
title: "Assemblers"
lastUpdated: "2026-02-10"
---

# Assemblers

## Introduction

An **assembler** is a system software that translates assembly language programs into machine code (object code). Assembly language uses mnemonic codes and symbolic addresses, making it easier for programmers to write and understand compared to raw binary machine code.

```
+------------------+     +-------------+     +------------------+
|  Assembly Code   | --> |  ASSEMBLER  | --> |   Object Code    |
|  (Source File)   |     |             |     |  (Machine Code)  |
+------------------+     +-------------+     +------------------+
        .asm                                        .obj
```

## Why Assembly Language?

| Feature | Machine Code | Assembly Language |
|---------|-------------|-------------------|
| Readability | Binary (0s and 1s) | Mnemonics (ADD, MOV) |
| Memory References | Absolute addresses | Symbolic labels |
| Maintainability | Very difficult | Relatively easier |
| Portability | Machine-specific | Machine-specific |

## Assembly Language Components

### 1. Mnemonics
Symbolic operation codes representing machine instructions:

```
ADD  -> Addition
SUB  -> Subtraction
MOV  -> Move data
JMP  -> Jump to address
CMP  -> Compare
```

### 2. Operands
Data or addresses on which operations are performed:

```
ADD AX, BX      ; AX = AX + BX (register operands)
MOV AX, [1000]  ; Move value at address 1000 to AX (memory operand)
ADD AX, 5       ; Add immediate value 5 to AX (immediate operand)
```

### 3. Labels
Symbolic names for memory addresses:

```assembly
START:  MOV AX, 0       ; START is a label
        ADD AX, BX
LOOP:   DEC CX          ; LOOP is another label
        JNZ LOOP        ; Jump to LOOP if not zero
        HLT
```

### 4. Directives (Pseudo-operations)
Instructions for the assembler, not converted to machine code:

| Directive | Purpose | Example |
|-----------|---------|---------|
| START | Define program start | START 100 |
| END | Mark program end | END START |
| EQU | Define constant | MAX EQU 100 |
| DS | Define storage | BUFFER DS 50 |
| DC | Define constant | NUM DC 25 |
| ORG | Set origin address | ORG 200 |

## Types of Assemblers

### 1. Single-Pass Assembler

Scans the source code only once.

```
+------------+     +-------------------+     +--------------+
|   Source   | --> | Single Pass Scan  | --> | Object Code  |
|   Code     |     | + Symbol Table    |     |              |
+------------+     +-------------------+     +--------------+
```

**Problem: Forward References**

```assembly
        JMP NEXT      ; NEXT is not yet defined!
        ADD AX, BX
NEXT:   MOV CX, DX    ; NEXT defined here
```

**Solution:** Use of "fix-up" or backpatching - leave address blank and fill later.

**Advantages:**
- Faster compilation
- Less memory required
- Suitable for load-and-go assemblers

**Disadvantages:**
- Cannot handle all forward references efficiently
- Limited optimization

### 2. Two-Pass Assembler

The most common type. Scans source code twice.

```
              +-------------------+
              |                   |
    +---------|   PASS 1          |
    |         | Build Symbol Table|
    |         +-------------------+
    |                 |
    v                 v
+--------+    +---------------+
| Source |    | Symbol Table  |
| Code   |    +---------------+
+--------+           |
    |                v
    |         +-------------------+
    +-------->|   PASS 2          |
              | Generate Code     |
              +-------------------+
                      |
                      v
              +---------------+
              | Object Code   |
              +---------------+
```

## Two-Pass Assembler in Detail

### Pass 1: Build Symbol Table

**Operations performed:**
1. Initialize Location Counter (LC) to starting address
2. Scan each statement
3. For labels: add to Symbol Table with current LC value
4. For instructions: increment LC by instruction length
5. For directives: process accordingly (DS, EQU, ORG, etc.)

### Pass 2: Generate Machine Code

**Operations performed:**
1. Reset LC to starting address
2. For each instruction:
   - Look up opcode in Opcode Table
   - Look up symbols in Symbol Table
   - Generate machine code
3. Handle address resolution
4. Output object code

## Data Structures Used by Assembler

### 1. Opcode Table (OPTAB)

```
+----------+--------+--------+
| Mnemonic | Opcode | Length |
+----------+--------+--------+
| ADD      |   01   |   3    |
| SUB      |   02   |   3    |
| MOV      |   03   |   3    |
| JMP      |   04   |   3    |
| HLT      |   05   |   1    |
+----------+--------+--------+
```

### 2. Symbol Table (SYMTAB)

```
+--------+---------+-------+
| Symbol | Address | Type  |
+--------+---------+-------+
| START  |  1000   | Label |
| LOOP   |  1006   | Label |
| NUM    |  1020   | Data  |
| MAX    |   100   | EQU   |
+--------+---------+-------+
```

### 3. Literal Table (LITTAB)

```
+---------+---------+-----------+
| Literal | Address | Allocated |
+---------+---------+-----------+
| =5      |  1030   |   Yes     |
| ='EOF'  |  1031   |   Yes     |
+---------+---------+-----------+
```

## Example: Two-Pass Assembly Process

### Source Program

```assembly
        START 1000
        MOV   AX, NUM
        ADD   AX, =5
        SUB   AX, TEMP
        JMP   NEXT
NEXT    MOV   BX, AX
        HLT
NUM     DS    1
TEMP    DC    10
        END   START
```

### Pass 1 Execution

| LC | Statement | Action |
|----|-----------|--------|
| 1000 | START 1000 | Initialize LC |
| 1000 | MOV AX, NUM | Instruction (3 bytes), LC = 1003 |
| 1003 | ADD AX, =5 | Instruction (3 bytes), add literal =5, LC = 1006 |
| 1006 | SUB AX, TEMP | Instruction (3 bytes), LC = 1009 |
| 1009 | JMP NEXT | Instruction (3 bytes), LC = 1012 |
| 1012 | NEXT MOV BX, AX | Add NEXT to SYMTAB with 1012, LC = 1015 |
| 1015 | HLT | Instruction (1 byte), LC = 1016 |
| 1016 | NUM DS 1 | Add NUM to SYMTAB with 1016, LC = 1017 |
| 1017 | TEMP DC 10 | Add TEMP to SYMTAB with 1017, LC = 1018 |
| 1018 | LTORG | Allocate literal =5 at 1018, LC = 1019 |

**Symbol Table after Pass 1:**

```
+--------+---------+
| Symbol | Address |
+--------+---------+
| NEXT   |  1012   |
| NUM    |  1016   |
| TEMP   |  1017   |
+--------+---------+
```

### Pass 2: Object Code Generation

| Address | Source | Machine Code |
|---------|--------|--------------|
| 1000 | MOV AX, NUM | 03 01 1016 |
| 1003 | ADD AX, =5 | 01 01 1018 |
| 1006 | SUB AX, TEMP | 02 01 1017 |
| 1009 | JMP NEXT | 04 00 1012 |
| 1012 | MOV BX, AX | 03 02 01 |
| 1015 | HLT | 05 |
| 1016 | NUM | 00 |
| 1017 | TEMP | 0A |
| 1018 | =5 | 05 |

## Handling Different Addressing Modes

```
+--------------------+----------+-----------------+
| Addressing Mode    | Example  | Address Field   |
+--------------------+----------+-----------------+
| Immediate          | ADD #5   | Value itself    |
| Direct             | ADD NUM  | Memory address  |
| Indirect           | ADD @PTR | Pointer address |
| Register           | ADD R1   | Register number |
| Indexed            | ADD X, R | Base + Index    |
+--------------------+----------+-----------------+
```

## Literals vs. Constants

### Literals (= prefix)
```assembly
ADD AX, =10     ; Literal: assembler allocates storage
ADD AX, ='EOF'  ; Character literal
```

### Constants (EQU directive)
```assembly
MAX EQU 100     ; Constant: symbolic name for value
ADD AX, MAX     ; Uses immediate value 100
```

**Key Difference:**
- Literals: Storage allocated by assembler, address used
- Constants: Value substituted directly, no storage

## Assembler Output

### Object File Format

```
+----------------------------------+
|          Header Record           |
| Program name, length, start addr |
+----------------------------------+
|          Text Records            |
|    Actual machine code bytes     |
+----------------------------------+
|      Modification Records        |
|  Addresses needing relocation    |
+----------------------------------+
|           End Record             |
|       Entry point address        |
+----------------------------------+
```

### Example Object Code Format

```
H^PROG1^001000^00001A
T^001000^0E^03011016^01011018^02011017^04001012
T^001012^07^030201^05^00^0A^05
M^001001^05
M^001004^05
E^001000
```

## Error Detection in Assemblers

| Error Type | Example | Detection Pass |
|------------|---------|----------------|
| Undefined symbol | JMP UNKNOWN | Pass 2 |
| Duplicate label | LOOP: ... LOOP: | Pass 1 |
| Invalid opcode | XYZ AX, BX | Pass 1 or 2 |
| Invalid operand | ADD AX, @@ | Pass 2 |
| Address overflow | JMP 999999 | Pass 2 |

## Machine-Dependent vs. Machine-Independent Features

### Machine-Dependent
- Instruction formats and addressing modes
- Machine-specific opcodes
- Register specifications

### Machine-Independent
- Literals and symbol handling
- Expression evaluation
- Program blocks and control sections

## Summary

| Aspect | Single-Pass | Two-Pass |
|--------|-------------|----------|
| Speed | Faster | Slower |
| Memory | Less | More |
| Forward Reference | Limited | Full support |
| Complexity | Simpler | More complex |
| Use Case | Load-and-go | General purpose |

## Key Takeaways

1. **Assemblers** translate assembly language to machine code
2. **Two-pass assemblers** solve the forward reference problem
3. **Symbol Table** maps labels to addresses
4. **Opcode Table** contains instruction encodings
5. **Directives** guide the assembler but don't generate code
6. **Pass 1** builds symbol table, **Pass 2** generates code
