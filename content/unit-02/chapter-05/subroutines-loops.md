---
title: "Subroutines and Program Loops"
lastUpdated: "2026-02-10"
---

# Subroutines and Program Loops

Subroutines and loops are fundamental programming constructs that enable code reuse and repetitive operations. Understanding their implementation at the assembly level is essential for computer architecture.

---

## Program Loops

### Definition

A **program loop** is a sequence of instructions that is executed repeatedly until a termination condition is met.

### Basic Loop Structure

```
┌─────────────────────────────────────────────────┐
│                                                 │
│    Initialize counter/condition                 │
│              │                                  │
│              v                                  │
│    ┌───────────────────┐                       │
│    │    Loop Body      │<───────┐              │
│    │  (instructions)   │        │              │
│    └─────────┬─────────┘        │              │
│              │                   │              │
│              v                   │              │
│    ┌───────────────────┐        │              │
│    │ Update counter    │        │              │
│    └─────────┬─────────┘        │              │
│              │                   │              │
│              v                   │ No          │
│    ┌───────────────────┐        │              │
│    │ Condition met?    │────────┘              │
│    └─────────┬─────────┘                       │
│              │ Yes                              │
│              v                                  │
│         Continue                                │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Counter-Controlled Loop

```assembly
; Loop that executes 10 times
        ORG     100

        LDA     COUNT       ; Load counter
LOOP:
        ; --- Loop body here ---

        ISZ     COUNT       ; Increment and skip if zero
        BUN     LOOP        ; Branch back to loop

        HLT

COUNT:  DEC     -10         ; Initialize to -10 (counts to 0)
        END
```

**How ISZ Works:**
```
ISZ addr:
  Memory[addr] <- Memory[addr] + 1
  If Memory[addr] = 0, skip next instruction

Using negative initial value:
-10 -> -9 -> -8 -> ... -> -1 -> 0 (skip at 0)
```

### Condition-Controlled Loop

```assembly
; Loop while AC > 0
        ORG     100

        LDA     VALUE       ; Load value
LOOP:
        SNA                 ; Skip if negative
        BUN     BODY        ; Continue if non-negative
        BUN     DONE        ; Exit if negative

BODY:   ; --- Loop body ---
        ADD     DECR        ; Decrement value
        BUN     LOOP        ; Check condition again

DONE:   HLT

VALUE:  DEC     10          ; Initial value
DECR:   DEC     -1          ; Decrement amount
        END
```

---

## Loop Examples

### Example 1: Sum of N Numbers

```assembly
; Sum numbers from 1 to N
        ORG     100

        CLA                 ; Clear accumulator
        STA     SUM         ; Initialize sum to 0
        LDA     N           ; Load N
        STA     I           ; Initialize counter

LOOP:   LDA     SUM         ; Load current sum
        ADD     I           ; Add counter
        STA     SUM         ; Store new sum

        LDA     I           ; Load counter
        ADD     MINUS1      ; Decrement
        STA     I           ; Store counter
        SZA                 ; Skip if zero
        BUN     LOOP        ; Continue if not zero

        LDA     SUM         ; Load final sum
        HLT

N:      DEC     10          ; Sum 1 to 10
I:      DEC     0           ; Counter
SUM:    DEC     0           ; Running sum
MINUS1: DEC     -1          ; Constant -1
        END
```

### Example 2: Array Sum with Pointer

```assembly
; Sum array elements using indirect addressing
        ORG     100

        CLA                 ; Clear sum
        STA     SUM
        LDA     PTR         ; Load array pointer
        STA     CURR        ; Current position
        LDA     N           ; Load count
        STA     CTR         ; Initialize counter (negative)

LOOP:   LDA     SUM         ; Load sum
        ADD     @CURR       ; Add element (indirect)
        STA     SUM         ; Store sum

        LDA     CURR        ; Increment pointer
        ADD     ONE
        STA     CURR

        ISZ     CTR         ; Increment counter
        BUN     LOOP        ; Loop if not zero

        LDA     SUM         ; Final sum
        HLT

PTR:    HEX     200         ; Array starts at 200
CURR:   HEX     0           ; Current pointer
N:      DEC     -5          ; 5 elements (negative)
CTR:    DEC     0           ; Counter
SUM:    DEC     0           ; Sum
ONE:    DEC     1           ; Constant 1

        ORG     200         ; Array data
        DEC     10,20,30,40,50
        END
```

### Example 3: Nested Loops (Multiplication)

```assembly
; Multiply A x B using repeated addition
        ORG     100

        CLA                 ; Clear result
        STA     PROD        ; Product = 0

        LDA     B           ; Load multiplier
        CMA                 ; Complement
        INC                 ; Negate (2's complement)
        STA     CTR         ; Counter = -B

LOOP:   LDA     PROD        ; Load product
        ADD     A           ; Add multiplicand
        STA     PROD        ; Store product

        ISZ     CTR         ; Increment counter
        BUN     LOOP        ; Loop B times

        LDA     PROD        ; Load result
        HLT

A:      DEC     7           ; Multiplicand
B:      DEC     5           ; Multiplier
PROD:   DEC     0           ; Product
CTR:    DEC     0           ; Counter
        END
```

---

## Subroutines

### Definition

A **subroutine** (procedure, function) is a sequence of instructions that performs a specific task and can be called from different points in a program.

### Advantages of Subroutines

1. **Code reuse** - Write once, use many times
2. **Modularity** - Break program into manageable pieces
3. **Maintainability** - Changes in one place affect all calls
4. **Memory efficiency** - One copy serves multiple calls

### Subroutine Mechanism

```
Main Program                  Subroutine

    ┌───────┐                ┌───────────┐
    │       │                │  SUBR:    │
    │ CALL  │═══════════════>│           │
    │ SUBR  │                │ Body...   │
    │       │                │           │
    │ Next  │<═══════════════│ RETURN    │
    │       │                └───────────┘
    └───────┘
```

### BSA Instruction (Branch and Save Return Address)

```assembly
; BSA saves return address and branches to subroutine

; Execution of BSA SUBR:
; 1. Memory[SUBR] <- PC (save return address)
; 2. PC <- SUBR + 1 (jump to first instruction of subroutine)

; Subroutine format:
SUBR:   HEX     0           ; Return address stored here
        ; Subroutine body starts here
        ...
        BUN     @SUBR       ; Return (indirect branch to saved address)
```

### Subroutine Example

```assembly
; Main program that calls a subroutine
        ORG     100

MAIN:   LDA     X           ; Load X
        BSA     INCR        ; Call increment subroutine
        STA     X           ; Store incremented X

        LDA     Y           ; Load Y
        BSA     INCR        ; Call again for Y
        STA     Y           ; Store incremented Y

        HLT

; Increment subroutine
INCR:   HEX     0           ; Return address location
        INC                 ; Increment AC
        BUN     @INCR       ; Return

X:      DEC     5           ; Data
Y:      DEC     10          ; Data
        END     MAIN
```

**Execution Trace:**
```
1. LDA X (AC = 5)
2. BSA INCR:
   - Memory[INCR] = 102 (return address)
   - PC = INCR + 1 (go to subroutine)
3. INC (AC = 6)
4. BUN @INCR (PC = 102, return to main)
5. STA X (X = 6)
... continues for Y
```

---

## Parameter Passing

### Passing Parameters Through Memory

```assembly
; Subroutine with parameters in fixed locations
        ORG     100

        LDA     NUM1        ; Load first number
        STA     PARAM1      ; Pass to subroutine
        LDA     NUM2
        STA     PARAM2

        BSA     ADDSUB      ; Call add subroutine

        LDA     RESULT      ; Get result
        HLT

ADDSUB: HEX     0           ; Return address
        LDA     PARAM1      ; Load first param
        ADD     PARAM2      ; Add second param
        STA     RESULT      ; Store result
        BUN     @ADDSUB     ; Return

PARAM1: DEC     0           ; Parameter 1
PARAM2: DEC     0           ; Parameter 2
RESULT: DEC     0           ; Result
NUM1:   DEC     25
NUM2:   DEC     15
        END
```

### Passing Parameters in Line

```assembly
; Parameters follow the BSA instruction
        ORG     100

        BSA     ADD2        ; Call subroutine
        DEC     25          ; First parameter
        DEC     15          ; Second parameter
        ; Returns here with result in AC

        STA     RESULT      ; Store result
        HLT

; Subroutine that reads parameters from after BSA
ADD2:   HEX     0           ; Return address
        LDA     @ADD2       ; Load first param (indirect)
        ISZ     ADD2        ; Increment return address
        ADD     @ADD2       ; Add second param
        ISZ     ADD2        ; Point past parameters
        BUN     @ADD2       ; Return

RESULT: DEC     0
        END
```

---

## Stack Operations

### The Stack Concept

A **stack** is a Last-In-First-Out (LIFO) data structure used for:
- Subroutine return addresses
- Parameter passing
- Local variables
- Saving registers

```
Stack Operations:
PUSH: Add item to top
POP:  Remove item from top

        ┌─────┐
        │     │ <- SP (Stack Pointer)
        ├─────┤
        │ B   │
        ├─────┤
        │ A   │
        ├─────┤
        │     │
        └─────┘

After PUSH C:
        ┌─────┐
        │ C   │ <- SP
        ├─────┤
        │ B   │
        ├─────┤
        │ A   │
        └─────┘
```

### Stack Implementation

```assembly
; Push AC onto stack
PUSH:   HEX     0
        LDA     SP          ; Load stack pointer
        ADD     MINUS1      ; Decrement SP
        STA     SP          ; Store new SP
        LDA     @PUSH       ; Load value to push
        STA     @SP         ; Store at stack top
        BUN     @PUSH       ; Return

; Pop from stack to AC
POP:    HEX     0
        LDA     @SP         ; Load from stack top
        LDA     SP          ; Load stack pointer
        ADD     ONE         ; Increment SP
        STA     SP          ; Store new SP
        BUN     @POP        ; Return

SP:     HEX     2FF         ; Stack pointer (stack at 200-2FF)
ONE:    DEC     1
MINUS1: DEC     -1
```

### Using Stack for Subroutine Calls

```assembly
; Call with return address on stack
        ORG     100

        BSA     PUSHRET     ; Push return address
        BUN     SUBR        ; Jump to subroutine
        ; Returns here
        ...
        HLT

SUBR:   ; Subroutine body
        ...
        BSA     POPRET      ; Pop return and jump to it

; Helper: Push return address
PUSHRET: HEX    0
        LDA     PUSHRET     ; Return address in AC
        BSA     PUSH        ; Push it
        BUN     @PUSHRET    ; Return to caller

; Helper: Pop return address and jump
POPRET: HEX     0
        BSA     POP         ; Pop return address
        STA     POPRET      ; Store in location
        BUN     @POPRET     ; Jump to it
```

---

## Nested Subroutines

### Problem with Simple BSA

```
Simple BSA stores return address at subroutine start.
Problem: Nested calls overwrite return address!

MAIN calls SUBR1
  SUBR1 calls SUBR2
    When SUBR2 returns to SUBR1
    SUBR1's return address was overwritten!
```

### Solution: Stack-Based Return

```assembly
; Using stack for nested subroutine calls
        ORG     100

MAIN:   BSA     CALL        ; Call subroutine A
        BUN     SUBRA
        ; Returns here
        HLT

SUBRA:
        BSA     CALL        ; Call subroutine B (nested)
        BUN     SUBRB
        ; Returns from B
        BSA     RET         ; Return to main

SUBRB:
        ; Do something
        BSA     RET         ; Return to A

; Generic CALL: Push return and jump
CALL:   HEX     0
        LDA     CALL        ; Get return address
        BSA     PUSH        ; Push it
        LDA     @CALL       ; Get target (follows BSA)
        STA     CALL        ; Store in CALL
        ISZ     CALL        ; Adjust for return
        ISZ     CALL        ; Point past BUN
        BUN     @CALL       ; Jump to subroutine

; Generic RET: Pop and return
RET:    HEX     0
        BSA     POP         ; Pop return address
        STA     RET         ; Store as return
        BUN     @RET        ; Jump to caller
```

---

## Recursive Subroutines

### Recursion Concept

A **recursive** subroutine calls itself. Requires stack to save state for each call level.

### Example: Factorial Calculation

```
Factorial(n) = n * Factorial(n-1)
Factorial(0) = 1

Factorial(3):
  3 * Factorial(2)
    2 * Factorial(1)
      1 * Factorial(0)
        = 1
      = 1 * 1 = 1
    = 2 * 1 = 2
  = 3 * 2 = 6
```

### Recursive Implementation Concept

```assembly
; Conceptual recursive factorial (simplified)
; Real implementation would need careful stack management

FACT:   HEX     0           ; Return address
        STA     N           ; Store parameter
        SZA                 ; If N = 0
        BUN     RECURSE     ; Otherwise recurse

        LDA     ONE         ; Base case: return 1
        BUN     @FACT       ; Return

RECURSE:
        BSA     PUSHN       ; Save N on stack
        ADD     MINUS1      ; N - 1
        BSA     FACT        ; Recursive call
        BSA     POPN        ; Restore N
        BSA     MULT        ; Multiply N * result
        BUN     @FACT       ; Return
```

---

## Solved Examples

### Example 1: GCD Using Recursion

Write pseudocode and assembly for GCD(a, b):
```
GCD(a, b):
  if b = 0: return a
  else: return GCD(b, a mod b)
```

**Assembly Implementation:**
```assembly
; GCD subroutine (simplified, using stack)
        ORG     100

        LDA     A           ; Load A
        BSA     GCD         ; Calculate GCD
        STA     RESULT      ; Store result
        HLT

GCD:    HEX     0
        STA     TEMP        ; Save A
        LDA     B           ; Load B
        SZA                 ; If B = 0
        BUN     CONT        ; Continue if not
        LDA     TEMP        ; Return A
        BUN     @GCD

CONT:   ; Calculate A mod B and recurse
        ; ... (modulo implementation)
        BSA     GCD         ; Recursive call
        BUN     @GCD

A:      DEC     48
B:      DEC     18
RESULT: DEC     0
TEMP:   DEC     0
        END
```

### Example 2: Loop with Subroutine Call

```assembly
; Process array using subroutine for each element
        ORG     100

        LDA     CNT         ; Load count
        STA     I           ; Initialize

LOOP:   LDA     ARRAY,I     ; Load array element
        BSA     PROCESS     ; Call processing subroutine
        STA     ARRAY,I     ; Store result

        ISZ     I           ; Increment index
        BUN     LOOP        ; Continue loop
        HLT

; Process subroutine: double the value
PROCESS: HEX    0
        ADD     AC          ; Double (add to itself... conceptual)
        BUN     @PROCESS    ; Return

CNT:    DEC     -5          ; 5 elements
I:      DEC     0           ; Index

        ORG     200
ARRAY:  DEC     10,20,30,40,50
        END
```

---

## Practice Problems

1. Write assembly to calculate N! (factorial) using a loop.

2. Implement a subroutine to find the maximum of three numbers.

3. Write nested subroutines where MAIN calls SUBR1, and SUBR1 calls SUBR2.

4. Implement PUSH and POP operations and use them to reverse an array.

5. Write a recursive subroutine to calculate Fibonacci(n).

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Loop | Repeated execution until condition met |
| ISZ | Increment and skip if zero (loop control) |
| Subroutine | Reusable code block |
| BSA | Branch and save address |
| Stack | LIFO structure for return addresses |
| Recursion | Subroutine calling itself |

### Loop Counter Methods

| Method | Initial Value | Termination |
|--------|---------------|-------------|
| ISZ | -N | Count to 0 |
| Decrement | N | Count to 0 |
| Compare | 0 | Count to N |

---

## Exam Tips

1. **Know ISZ behavior** - commonly tested for loop implementation

2. **Understand BSA mechanism** - how return address is saved

3. **Stack operations** - PUSH decrements SP, POP increments

4. **Nested calls** require stack for return addresses

5. **Trace execution** of loops and subroutine calls

6. **Parameter passing** - through memory or stack

7. **Recursion** needs base case and stack for state
