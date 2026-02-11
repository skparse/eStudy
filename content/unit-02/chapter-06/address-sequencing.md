---
title: "Address Sequencing"
lastUpdated: "2026-02-10"
---

# Address Sequencing

Address sequencing determines how the control unit selects the next microinstruction address. It is crucial for implementing conditional operations, loops, and subroutines within microprograms.

---

## Introduction to Address Sequencing

### The Need for Address Sequencing

Microprograms require various ways to determine the next microinstruction:

```
1. Sequential execution (next address)
2. Unconditional branch
3. Conditional branch (based on status)
4. Mapping (from opcode to routine)
5. Subroutine call and return
```

### Address Sequencing Unit

```
┌─────────────────────────────────────────────────────────────┐
│              ADDRESS SEQUENCING UNIT                        │
│                                                             │
│  Inputs:                           Output:                  │
│  ┌─────────────┐                   ┌──────────────┐        │
│  │ Incrementer │─────┐             │              │        │
│  │  (CAR + 1)  │     │             │    Control   │        │
│  └─────────────┘     │             │    Address   │        │
│                      │             │    Register  │        │
│  ┌─────────────┐     │   ┌─────┐   │     (CAR)   │        │
│  │   Branch    │────>├──>│ MUX │──>│              │        │
│  │   Address   │     │   └─────┘   └──────────────┘        │
│  └─────────────┘     │       ^                             │
│                      │       │                             │
│  ┌─────────────┐     │    Select                          │
│  │   Mapping   │─────┤                                     │
│  │   Logic     │     │                                     │
│  └─────────────┘     │                                     │
│                      │                                     │
│  ┌─────────────┐     │                                     │
│  │  Subroutine │─────┘                                     │
│  │   Return    │                                           │
│  └─────────────┘                                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Sequential Execution

### Incrementing CAR

The simplest case: next microinstruction follows current one.

```
CAR <- CAR + 1

Example:
If CAR = 05, after execution, CAR becomes 06.

┌──────┐     ┌───────────┐     ┌──────┐
│ CAR  │────>│ Incrementer │────>│ CAR  │
│  05  │     │   (+1)     │     │  06  │
└──────┘     └───────────┘     └──────┘
```

### Implementation

```
n-bit incrementer:

CAR(n-1:0) ──────> n-bit Adder ──────> CAR(n-1:0)
                      ^
                      │
                    "1" (constant)
```

---

## Unconditional Branch

### Branch Address Field

Jump to address specified in the microinstruction.

```
CAR <- AD (address field)

Microinstruction:
┌─────────────────────┬───────────────────┐
│    Control Fields   │   AD (Address)    │
└─────────────────────┴───────────────────┘
                              │
                              v
                            CAR
```

### Example

```
Microinstruction at address 15:
... BR=01, AD=30

Execution:
Before: CAR = 15
After:  CAR = 30 (unconditional jump to address 30)
```

---

## Conditional Branch

### Status Flags

Branch depends on condition flags:

| Flag | Meaning |
|------|---------|
| Z (Zero) | Result is zero |
| N (Negative) | Result is negative (MSB = 1) |
| C (Carry) | Carry out occurred |
| V (Overflow) | Signed overflow occurred |
| I (Indirect) | Indirect addressing bit |

### Conditional Branch Logic

```
┌───────────────────────────────────────────────────────────┐
│           CONDITIONAL BRANCH LOGIC                        │
│                                                           │
│  ┌──────────┐                                            │
│  │   CD     │──┐                                         │
│  │(condition)│  │    ┌─────────┐     ┌──────────────┐   │
│  └──────────┘  └───>│ Condition│────>│              │   │
│                     │   MUX    │     │   AND Gate   │───>Branch
│  ┌──────────┐  ┌───>│          │     │              │   │ Taken
│  │  Status  │──┤    └─────────┘     └──────────────┘   │
│  │  Flags   │  │          ^                ^            │
│  └──────────┘  │          │                │            │
│     (Z,N,C,V,I)└──────────┘            BR Field         │
│                                     (branch enable)      │
└───────────────────────────────────────────────────────────┘
```

### Condition Selection Table

```
CD Field | Condition Selected
   00    | Always (unconditional)
   01    | Zero flag (Z)
   10    | Negative flag (N)
   11    | Indirect bit (I)

BR Field | Action
   00    | CAR <- CAR + 1 (no branch)
   01    | CAR <- AD (unconditional)
   10    | CAR <- AD if condition true
   11    | CAR <- MAP (opcode mapping)
```

### Example: Conditional Branch

```
Branch if Zero flag is set:

Microinstruction: F1=xxx, F2=xxx, F3=xxx, CD=01, BR=10, AD=40

Logic:
If (BR = 10) AND (CD selects Z) AND (Z = 1):
    CAR <- AD (40)
Else:
    CAR <- CAR + 1
```

---

## Opcode Mapping

### Purpose

Map from machine instruction opcode to starting address of its microprogram.

```
Opcode (from IR) ──> Mapping Logic ──> Microprogram Address

Example:
Opcode 0001 (ADD) maps to microprogram starting at address 20
Opcode 0010 (LDA) maps to microprogram starting at address 30
```

### Mapping Methods

**Method 1: Direct Mapping**

Use opcode bits as part of address.

```
If opcode is n bits, and microprogram addresses start at
multiples of m (where m >= max microprogram length):

Address = opcode * m

Example (4-bit opcode, m=16):
Opcode 0001 -> Address 1 * 16 = 16
Opcode 0010 -> Address 2 * 16 = 32
```

**Method 2: Mapping ROM**

Use separate ROM to translate opcodes.

```
┌──────────┐     ┌─────────────┐     ┌────────────┐
│  Opcode  │────>│ Mapping ROM │────>│ Start Addr │
│ (4 bits) │     │ (16 x 7)    │     │  (7 bits)  │
└──────────┘     └─────────────┘     └────────────┘

Mapping ROM Contents:
Opcode | Output Address
 0000  |    00 (NOP)
 0001  |    20 (ADD)
 0010  |    30 (LDA)
 0011  |    40 (STA)
 ...   |    ...
```

**Method 3: PLA Mapping**

Programmable Logic Array for mapping.

```
Opcode bits ──> AND Array ──> OR Array ──> Address bits

More flexible than ROM, can handle sparse mappings.
```

### Mapping Circuit Example

```
4-bit opcode to 7-bit address with 4 fixed MSBs:

Opcode: D3 D2 D1 D0
Address: 0  1  D3 D2 D1 D0 0

This maps:
Opcode 0000 -> 0100000 (32)
Opcode 0001 -> 0100010 (34)
Opcode 0010 -> 0100100 (36)
...

The pattern places each routine 2 addresses apart,
with common prefix 01.
```

---

## Microprogram Subroutines

### Why Microprogram Subroutines?

Many microprograms share common sequences:
- Memory read operation
- Memory write operation
- Indirect address resolution

### Subroutine Register (SBR)

A special register saves the return address.

```
┌─────────────────────────────────────────────────────────┐
│          SUBROUTINE CALL MECHANISM                      │
│                                                         │
│  CALL:                                                  │
│  SBR <- CAR + 1      ; Save return address              │
│  CAR <- AD           ; Jump to subroutine               │
│                                                         │
│  RETURN:                                                │
│  CAR <- SBR          ; Restore return address           │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Hardware for Subroutines

```
┌───────────────────────────────────────────────────────────┐
│                                                           │
│  ┌──────┐                            ┌──────┐            │
│  │ CAR  │─────────────────────┬─────>│      │            │
│  └──────┘                     │      │ MUX  │───> CAR    │
│      │                        │      │      │            │
│      v                        │      │      │            │
│  ┌──────┐     ┌─────┐         │      └──────┘            │
│  │ +1   │────>│ SBR │─────────┘          ^               │
│  └──────┘     └─────┘                    │               │
│      │                              Select (from BR)     │
│      │                                                   │
│  On CALL: SBR <- CAR + 1                                 │
│  On RETURN: CAR <- SBR                                   │
│                                                          │
└───────────────────────────────────────────────────────────┘
```

### Subroutine Example

```
; Microprogram with subroutine for memory read

FETCH:
  00: MAR <- PC, CALL MEMREAD   ; Save 01 in SBR, goto MEMREAD
  01: PC <- PC + 1
  02: IR <- MBR, MAP

MEMREAD subroutine (starting at 60):
  60: MBR <- M[MAR]
  61: RETURN                    ; CAR <- SBR

When FETCH calls MEMREAD:
- SBR = 01 (return address)
- CAR = 60 (subroutine start)

When MEMREAD returns:
- CAR = SBR = 01 (continue fetch)
```

---

## Complete Address Sequencing Logic

### Multiplexer Selection

```
┌────────────────────────────────────────────────────────────┐
│           COMPLETE ADDRESS SEQUENCING                      │
│                                                            │
│                    ┌─────────────────┐                    │
│  CAR + 1 ─────────>│                 │                    │
│                    │                 │                    │
│  AD (branch) ─────>│    4:1 MUX     │────────> New CAR   │
│                    │                 │                    │
│  MAP (opcode) ────>│                 │                    │
│                    │                 │                    │
│  SBR (return) ────>│                 │                    │
│                    └────────┬────────┘                    │
│                             │                             │
│                          Select                           │
│                             ^                             │
│                    ┌────────┴────────┐                    │
│                    │                 │                    │
│  BR Field ────────>│  Sequencing    │                    │
│                    │  Control       │                    │
│  CD Field ────────>│                │                    │
│                    │                 │                    │
│  Status Flags ───>│                 │                    │
│                    └─────────────────┘                    │
│                                                            │
└────────────────────────────────────────────────────────────┘

BR | CD | Condition | Action
00 | xx |     -     | CAR <- CAR + 1
01 | xx |     -     | CAR <- AD
10 | 00 |   true    | CAR <- AD if always
10 | 01 |     Z     | CAR <- AD if Z=1
10 | 10 |     N     | CAR <- AD if N=1
10 | 11 |     I     | CAR <- AD if I=1
11 | xx |     -     | CAR <- MAP
```

### Truth Table for MUX Select

```
BR(1) | BR(0) | Cond | Select | Source
------+-------+------+--------+----------
  0   |   0   |   x  |   00   | CAR + 1
  0   |   1   |   x  |   01   | AD
  1   |   0   |   0  |   00   | CAR + 1 (cond false)
  1   |   0   |   1  |   01   | AD (cond true)
  1   |   1   |   x  |   10   | MAP
```

---

## Example: Complete Microprogram

### Instruction Set

```
Opcode | Instruction | Operation
 0000  |    NOP      | No operation
 0001  |    LDA      | AC <- M[addr]
 0010  |    STA      | M[addr] <- AC
 0011  |    ADD      | AC <- AC + M[addr]
 0100  |    JMP      | PC <- addr
 0101  |    JZ       | if Z: PC <- addr
 0110  |    HLT      | Stop
```

### Control Memory Contents

```
; FETCH routine (addresses 00-03)
00: F1=000, F2=010, F3=011, CD=00, BR=00, AD=01  ; MAR <- PC
01: F1=000, F2=101, F3=100, CD=00, BR=00, AD=02  ; MBR <- M[MAR]
02: F1=001, F2=010, F3=010, CD=00, BR=00, AD=03  ; PC <- PC + 1
03: F1=000, F2=011, F3=111, CD=00, BR=11, AD=00  ; IR <- MBR, MAP

; NOP routine (address 10)
10: F1=000, F2=000, F3=000, CD=00, BR=01, AD=00  ; Goto FETCH

; LDA routine (addresses 20-22)
20: F1=000, F2=100, F3=011, CD=00, BR=00, AD=21  ; MAR <- IR(addr)
21: F1=000, F2=101, F3=100, CD=00, BR=00, AD=22  ; MBR <- M[MAR]
22: F1=000, F2=011, F3=001, CD=00, BR=01, AD=00  ; AC <- MBR, FETCH

; STA routine (addresses 30-32)
30: F1=000, F2=100, F3=011, CD=00, BR=00, AD=31  ; MAR <- IR(addr)
31: F1=000, F2=001, F3=100, CD=00, BR=00, AD=32  ; MBR <- AC
32: F1=000, F2=100, F3=101, CD=00, BR=01, AD=00  ; M[MAR]<-MBR, FETCH

; ADD routine (addresses 40-42)
40: F1=000, F2=100, F3=011, CD=00, BR=00, AD=41  ; MAR <- IR(addr)
41: F1=000, F2=101, F3=100, CD=00, BR=00, AD=42  ; MBR <- M[MAR]
42: F1=001, F2=011, F3=001, CD=00, BR=01, AD=00  ; AC<-AC+MBR, FETCH

; JMP routine (address 50)
50: F1=000, F2=100, F3=010, CD=00, BR=01, AD=00  ; PC <- IR(addr), FETCH

; JZ routine (addresses 60-61)
60: F1=000, F2=100, F3=010, CD=01, BR=10, AD=00  ; If Z: PC<-IR, FETCH
61: F1=000, F2=000, F3=000, CD=00, BR=01, AD=00  ; Else: FETCH

; HLT routine (address 70)
70: (HALT - stop clock or loop)
```

### Mapping Function

```
Opcode -> Start Address
  0000    10  (NOP)
  0001    20  (LDA)
  0010    30  (STA)
  0011    40  (ADD)
  0100    50  (JMP)
  0101    60  (JZ)
  0110    70  (HLT)

Mapping: Address = 10 + (opcode * 10)
Or use mapping ROM for arbitrary mapping.
```

---

## Solved Examples

### Example 1: Trace Execution

Trace microprogram execution for LDA 100, starting at FETCH.

**Solution:**
```
Initial: CAR=00, PC=50, IR=?, Memory[50]="LDA 100", Memory[100]=42

Step 1: CAR=00, Execute: MAR <- PC
        MAR = 50
        Next: CAR = 01

Step 2: CAR=01, Execute: MBR <- M[MAR]
        MBR = "LDA 100"
        Next: CAR = 02

Step 3: CAR=02, Execute: PC <- PC + 1
        PC = 51
        Next: CAR = 03

Step 4: CAR=03, Execute: IR <- MBR, MAP
        IR = "LDA 100", opcode = 0001
        Next: CAR = MAP(0001) = 20

Step 5: CAR=20, Execute: MAR <- IR(addr)
        MAR = 100
        Next: CAR = 21

Step 6: CAR=21, Execute: MBR <- M[MAR]
        MBR = 42
        Next: CAR = 22

Step 7: CAR=22, Execute: AC <- MBR, goto FETCH
        AC = 42
        Next: CAR = 00 (back to FETCH)

Result: AC = 42, PC = 51
```

### Example 2: Design Conditional Branch

Design microprogram for JNZ (Jump if Not Zero).

**Solution:**
```
JNZ addr: If Z = 0, PC <- addr; else continue

; JNZ routine (addresses 80-81)
80: CD=01, BR=10, AD=81          ; If Z=1, skip to 81
    F1=000, F2=100, F3=010       ; PC <- IR(addr)
    (if Z=0, this executes and jumps)

Wait - need to invert the condition. Better approach:

80: F1=000, F2=100, F3=010, CD=01, BR=10, AD=00
    ; This branches to FETCH if Z=1 (not what we want)
    ; If Z=0, falls through to 81

81: F1=000, F2=100, F3=010, CD=00, BR=01, AD=00
    ; PC <- IR(addr), then FETCH

Actually simpler:
80: Check Z: if Z=1, goto 81 (no jump)
             if Z=0, continue to execute jump

80: F1=000, F2=000, F3=000, CD=01, BR=10, AD=81  ; Skip if Z=1
    (next is PC update)
    BR=00 means if condition false, CAR+1 which has PC<-IR

Better reorganization:
80: If NOT Z (i.e., Z=0): PC <- IR(addr)
    CD would need to select NOT Z, or use different logic
```

---

## Practice Problems

1. Design address sequencing logic for a 64-word control memory with 2 condition bits.

2. Write microprogram for indirect addressing: LDA @addr.

3. Implement microprogram subroutine for memory write and show call/return mechanism.

4. Design mapping logic for 8 opcodes to control memory addresses.

5. Trace execution of ADD instruction through complete microprogram.

---

## Key Concepts Summary

| Mechanism | Purpose | Implementation |
|-----------|---------|----------------|
| Increment | Sequential execution | Adder (CAR + 1) |
| Branch | Jump to address | MUX selects AD field |
| Conditional | Branch on flag | Status AND branch enable |
| Mapping | Opcode to address | ROM or direct calculation |
| Subroutine | Save/restore address | SBR register |

---

## Exam Tips

1. **Know all sequencing modes** - increment, branch, conditional, map, return

2. **Trace microprograms** - step by step execution

3. **Understand mapping** - from opcode to start address

4. **Design conditional logic** - flag selection and branch decision

5. **MUX selection** - which source based on BR and CD fields

6. **Subroutine mechanism** - SBR saves CAR + 1

7. **Complete examples** - be able to write full microprograms
