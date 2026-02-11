---
title: "Macro Processors"
lastUpdated: "2026-02-10"
---

# Macro Processors

## Introduction

A **macro processor** is a program that allows programmers to define shorthand notations (macros) for sequences of instructions. When the macro is invoked, it is expanded into its full form, saving time and reducing errors.

```
+------------------+     +-----------------+     +------------------+
|  Source Code     | --> | MACRO PROCESSOR | --> | Expanded Source  |
|  (with macros)   |     |                 |     |  (macros removed)|
+------------------+     +-----------------+     +------------------+
```

## What is a Macro?

A **macro** is a named sequence of statements that can be invoked by name. During processing, each macro call is replaced by the macro body.

```
Macro Definition:                 Macro Expansion:
INCR MACRO                        ; Original code with macro call:
    ADD AX, 1                     MOV AX, 5
ENDM                              INCR
                                  MOV BX, AX

                                  ; After expansion:
                                  MOV AX, 5
                                  ADD AX, 1
                                  MOV BX, AX
```

## Macro vs. Subroutine

```
MACRO (Code Substitution):          SUBROUTINE (Control Transfer):

Before:        After:               Execution:
MOV AX, 5      MOV AX, 5            MOV AX, 5
INCR           ADD AX, 1   <--+     CALL INCR_SUB ----+
MOV BX, AX     MOV BX, AX     |     MOV BX, AX        |
INCR           ADD AX, 1   <--+                       |
                                    INCR_SUB:  <------+
Code expanded at each call          ADD AX, 1
                                    RET

                                    Single copy, called multiple times
```

| Feature | Macro | Subroutine |
|---------|-------|------------|
| Code Size | Larger (expanded each time) | Smaller (single copy) |
| Execution Speed | Faster (no call overhead) | Slower (call/return) |
| Parameters | Text substitution | Stack-based |
| When Processed | Assembly/Compile time | Runtime |
| Memory | More (code duplication) | Less |

## Macro Definition and Invocation

### Basic Syntax

```assembly
; Definition
macro_name MACRO [parameters]
    ; macro body
    ; statements
ENDM

; Invocation
macro_name [arguments]
```

### Example: Simple Macro

```assembly
; Definition
CLEAR MACRO REG
    XOR REG, REG
ENDM

; Usage                    ; After Expansion
CLEAR AX                   XOR AX, AX
CLEAR BX                   XOR BX, BX
CLEAR CX                   XOR CX, CX
```

## Macro Parameters

### Positional Parameters

```assembly
; Definition with parameters
ADD_NUMS MACRO NUM1, NUM2, DEST
    MOV AX, NUM1
    ADD AX, NUM2
    MOV DEST, AX
ENDM

; Invocation
ADD_NUMS 5, 10, RESULT

; Expansion
MOV AX, 5
ADD AX, 10
MOV RESULT, AX
```

### Default Parameter Values

```assembly
DELAY MACRO COUNT=100
    MOV CX, COUNT
LOOP_START:
    DEC CX
    JNZ LOOP_START
ENDM

; Usage
DELAY           ; Uses default COUNT=100
DELAY 500       ; Uses COUNT=500
```

## Macro Processor Design

### Data Structures

```
+----------------------+
| Macro Name Table     |
| (NAMTAB)             |
+--------+-------------+
| Name   | Definition  |
|        | Pointer     |
+--------+-------------+
| INCR   | --> 0       |
| DECR   | --> 50      |
| CLEAR  | --> 100     |
+--------+-------------+

+----------------------+
| Macro Definition     |
| Table (DEFTAB)       |
+----------------------+
| 0: ADD AX, 1         |
| 1: .END              |
| ...                  |
| 50: SUB AX, 1        |
| 51: .END             |
| ...                  |
| 100: XOR &ARG, &ARG  |
| 101: .END            |
+----------------------+

+----------------------+
| Argument Table       |
| (ARGTAB)             |
+--------+-------------+
| &ARG1  | AX          |
| &ARG2  | BX          |
+--------+-------------+
```

### Processing Algorithm

```
+--------------------+
|    Read Line       |
+--------------------+
         |
         v
+--------------------+     Yes    +--------------------+
| Is it MACRO        |---------->| Store definition   |
| definition?        |           | in DEFTAB          |
+--------------------+           | Add to NAMTAB      |
         |                       +--------------------+
         | No
         v
+--------------------+     Yes    +--------------------+
| Is it Macro        |---------->| Get definition     |
| invocation?        |           | from DEFTAB        |
+--------------------+           | Substitute params  |
         |                       | Output expanded    |
         | No                    +--------------------+
         v
+--------------------+
| Output line        |
| unchanged          |
+--------------------+
```

## Macro Expansion Process

### Example with Parameters

```assembly
; Definition
SWAP MACRO A, B
    PUSH A
    MOV A, B
    POP B
ENDM

; Invocation
SWAP AX, BX

; Step-by-step expansion:
; 1. Found SWAP in NAMTAB
; 2. Get definition from DEFTAB
; 3. Build ARGTAB: A=AX, B=BX
; 4. Substitute parameters:
;    PUSH A  --> PUSH AX
;    MOV A, B --> MOV AX, BX
;    POP B   --> POP BX

; Final expansion:
PUSH AX
MOV AX, BX
POP BX
```

## Nested Macro Calls

```assembly
; Inner macro
PUSH_REG MACRO REG
    PUSH REG
ENDM

; Outer macro using inner
SAVE_ALL MACRO
    PUSH_REG AX
    PUSH_REG BX
    PUSH_REG CX
ENDM

; Invocation
SAVE_ALL

; First expansion (SAVE_ALL):
PUSH_REG AX
PUSH_REG BX
PUSH_REG CX

; Second expansion (each PUSH_REG):
PUSH AX
PUSH BX
PUSH CX
```

## Nested Macro Definitions

```assembly
; Outer macro that defines an inner macro
DEFINE_OPS MACRO PREFIX
    PREFIX&_INC MACRO REG
        ADD REG, 1
    ENDM
    PREFIX&_DEC MACRO REG
        SUB REG, 1
    ENDM
ENDM

; Invocation
DEFINE_OPS BYTE

; This creates:
BYTE_INC MACRO REG
    ADD REG, 1
ENDM
BYTE_DEC MACRO REG
    SUB REG, 1
ENDM
```

## Conditional Assembly

### IF-ELSE Directives

```assembly
DEBUG_MODE EQU 1

TRACE MACRO MSG
    IF DEBUG_MODE
        ; Code for debugging
        MOV DX, OFFSET MSG
        MOV AH, 9
        INT 21H
    ENDIF
ENDM
```

### IFE, IFDEF, IFNDEF

```assembly
; IFE - If Equal to zero
IFE RELEASE_BUILD
    ; Debug code (when RELEASE_BUILD = 0)
ENDIF

; IFDEF - If Defined
IFDEF USE_FLOAT
    ; Floating point code
ENDIF

; IFNDEF - If Not Defined
IFNDEF MAX_SIZE
    MAX_SIZE EQU 100    ; Default value
ENDIF
```

### Complex Conditional Example

```assembly
PROCESS MACRO TYPE, VALUE
    IFIDN TYPE, <BYTE>
        MOV AL, VALUE
    ELSEIFIDN TYPE, <WORD>
        MOV AX, VALUE
    ELSEIFIDN TYPE, <DWORD>
        MOV EAX, VALUE
    ELSE
        .ERR "Unknown type"
    ENDIF
ENDM

; Usage:
PROCESS BYTE, 5        ; Expands to: MOV AL, 5
PROCESS WORD, 100      ; Expands to: MOV AX, 100
```

## Repetition Directives

### REPT (Repeat)

```assembly
; Repeat block 5 times
REPT 5
    NOP
ENDM

; Expands to:
NOP
NOP
NOP
NOP
NOP
```

### IRP (Indefinite Repeat)

```assembly
; Push multiple registers
IRP REG, <AX, BX, CX, DX>
    PUSH REG
ENDM

; Expands to:
PUSH AX
PUSH BX
PUSH CX
PUSH DX
```

### IRPC (Indefinite Repeat Character)

```assembly
; Process each character
IRPC CHAR, ABCD
    DB 'CHAR'
ENDM

; Expands to:
DB 'A'
DB 'B'
DB 'C'
DB 'D'
```

## Special Operators

### Concatenation Operator (&)

```assembly
MAKE_VAR MACRO NAME, SIZE
    NAME&_BUFFER DB SIZE DUP(?)
    NAME&_PTR    DW 0
ENDM

MAKE_VAR INPUT, 100

; Expands to:
INPUT_BUFFER DB 100 DUP(?)
INPUT_PTR    DW 0
```

### Literal String Operator (<>)

```assembly
MSG MACRO TEXT
    DB <TEXT>, 0
ENDM

MSG <Hello, World!>    ; DB 'Hello, World!', 0
```

### Expression Operator (%)

```assembly
COUNT = 0
REPT 5
    COUNT = COUNT + 1
    ITEM_%COUNT DB 0    ; Creates ITEM_1, ITEM_2, etc.
ENDM
```

## Unique Label Generation

Problem: Multiple macro expansions with same labels cause conflicts.

```assembly
; Problem
DELAY MACRO
    MOV CX, 100
LOOP_START:             ; Label conflict on second call!
    DEC CX
    JNZ LOOP_START
ENDM

DELAY
DELAY                   ; Error: LOOP_START already defined!
```

Solution: Use LOCAL directive

```assembly
DELAY MACRO
    LOCAL LOOP_START    ; Generate unique label
    MOV CX, 100
LOOP_START:
    DEC CX
    JNZ LOOP_START
ENDM

DELAY                   ; Uses ??0001
DELAY                   ; Uses ??0002
```

## Macro Processor Implementation

### Two-Pass Macro Processor

```
+----------------------------------+
|           PASS 1                 |
| - Identify macro definitions     |
| - Build NAMTAB and DEFTAB        |
| - Remove definitions from source |
+----------------------------------+
              |
              v
+----------------------------------+
|           PASS 2                 |
| - Identify macro invocations     |
| - Expand macros (recursive)      |
| - Handle nested calls            |
| - Output expanded source         |
+----------------------------------+
```

### Single-Pass Macro Processor

Uses a stack for nested definitions:

```
+------------------------+
| Main Processing Loop   |
+------------------------+
         |
         v
+------------------------+
| DEFINE? --> Push level |
| ENDM?   --> Pop level  |
| CALL?   --> Expand     |
+------------------------+
```

## Complete Example

### Source with Macros

```assembly
; Macro definitions
INIT_REG MACRO REG, VAL
    MOV REG, VAL
ENDM

ADD_THREE MACRO A, B, C, DEST
    LOCAL DONE
    INIT_REG AX, A          ; Nested macro call
    ADD AX, B
    ADD AX, C
    MOV DEST, AX
DONE:
ENDM

PRINT_NUM MACRO NUM
    IF NUM GT 100
        MOV DX, OFFSET BIG_MSG
    ELSE
        MOV DX, OFFSET SMALL_MSG
    ENDIF
    MOV AH, 9
    INT 21H
ENDM

; Main program
.CODE
START:
    INIT_REG BX, 10
    ADD_THREE 5, 10, 15, RESULT
    PRINT_NUM 50
    HLT

.DATA
RESULT DW ?
BIG_MSG DB 'Number is big$'
SMALL_MSG DB 'Number is small$'
END START
```

### After Macro Expansion

```assembly
.CODE
START:
    ; INIT_REG BX, 10
    MOV BX, 10

    ; ADD_THREE 5, 10, 15, RESULT
    MOV AX, 5           ; From nested INIT_REG
    ADD AX, 10
    ADD AX, 15
    MOV RESULT, AX
??0001:

    ; PRINT_NUM 50 (50 is NOT > 100, so ELSE branch)
    MOV DX, OFFSET SMALL_MSG
    MOV AH, 9
    INT 21H

    HLT

.DATA
RESULT DW ?
BIG_MSG DB 'Number is big$'
SMALL_MSG DB 'Number is small$'
END START
```

## Applications of Macros

### 1. Code Simplification

```assembly
; Without macro
MOV AH, 2
MOV DL, 'A'
INT 21H
MOV DL, 'B'
INT 21H

; With macro
PRINTCHAR MACRO CH
    MOV AH, 2
    MOV DL, CH
    INT 21H
ENDM

PRINTCHAR 'A'
PRINTCHAR 'B'
```

### 2. System Calls

```assembly
DOS_CALL MACRO FUNC, PARAM
    MOV AH, FUNC
    MOV DX, PARAM
    INT 21H
ENDM

DOS_CALL 9, OFFSET MESSAGE    ; Print string
```

### 3. Data Structure Access

```assembly
; Define structure
POINT STRUC
    X DW ?
    Y DW ?
POINT ENDS

; Access macro
GET_X MACRO PT
    MOV AX, [PT].X
ENDM

GET_Y MACRO PT
    MOV AX, [PT].Y
ENDM
```

## Summary

```
+------------------------------------------+
|            MACRO PROCESSING              |
+------------------------------------------+
|                                          |
|  Definition     -->  Storage in tables   |
|  (MACRO...ENDM)      (NAMTAB, DEFTAB)    |
|                                          |
|  Invocation     -->  Parameter binding   |
|  (macro call)        (ARGTAB)            |
|                                          |
|  Expansion      -->  Text substitution   |
|                      + conditional       |
|                      + repetition        |
|                                          |
+------------------------------------------+
```

## Key Takeaways

1. **Macros** provide shorthand for repeated code sequences
2. **Expansion** occurs at assembly/compile time, not runtime
3. **Parameters** enable flexible, reusable macro definitions
4. **Conditional assembly** allows different code based on conditions
5. **LOCAL directive** prevents label conflicts in multiple expansions
6. **Nested macros** are supported through recursive expansion
7. Macros trade **code size** for **execution speed**
