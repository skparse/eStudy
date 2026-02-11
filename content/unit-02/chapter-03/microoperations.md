---
title: "Microoperations"
lastUpdated: "2026-02-10"
---

# Microoperations

Microoperations are elementary operations performed on data stored in registers. They are the fundamental building blocks of all computer instructions.

---

## Introduction to Microoperations

### Definition

A **microoperation** is an elementary operation performed on the information stored in one or more registers during one clock pulse.

```
Examples of Microoperations:
- Shift contents of a register
- Load data into a register
- Clear a register
- Increment a register
- Add two registers
```

### Classification of Microoperations

```
┌─────────────────────────────────────────┐
│           MICROOPERATIONS               │
├─────────────┬─────────────┬─────────────┤
│  Register   │  Arithmetic │   Logic     │
│  Transfer   │             │             │
├─────────────┼─────────────┼─────────────┤
│    Shift    │             │             │
└─────────────┴─────────────┴─────────────┘
```

Four main categories:
1. **Register Transfer** - Data movement between registers
2. **Arithmetic** - Addition, subtraction, increment, decrement
3. **Logic** - AND, OR, XOR, complement
4. **Shift** - Logical, circular, arithmetic shifts

---

## Register Transfer Microoperations

### Basic Transfers

```
R2 <- R1          Copy contents of R1 to R2
R2 <- 0           Clear R2 (load with zeros)
R2 <- R2          No operation (NOP)
R2 <- R1, R1 <- R2  Swap (simultaneous)
```

### Conditional Transfers

```
Control signal P enables transfer:
P: R2 <- R1

Hardware implementation:
      P
      │
      v
R1 ──[AND]──> R2 (each bit)
```

### Hardware for Register Transfer

```
                    Load
                      │
                      v
              ┌──────────────┐
Input ───────>│   Register   │───────> Output
              │   (n-bit)    │
              └──────────────┘
                      ^
                      │
                    Clock

Transfer occurs when:
- Load = 1
- Rising edge of Clock
```

---

## Arithmetic Microoperations

### Basic Arithmetic Operations

| RTL Notation | Description |
|--------------|-------------|
| R3 <- R1 + R2 | Addition |
| R3 <- R1 - R2 | Subtraction |
| R2 <- R2' | Complement |
| R2 <- R2' + 1 | 2's complement (negate) |
| R3 <- R1 + R2' + 1 | Subtraction using 2's complement |
| R1 <- R1 + 1 | Increment |
| R1 <- R1 - 1 | Decrement |

### Binary Adder

```
n-bit parallel binary adder:

A(n-1) B(n-1)    A1 B1        A0 B0
    │     │       │  │         │  │
    v     v       v  v         v  v
  ┌────┐       ┌────┐       ┌────┐
  │ FA │<------│ FA │<------│ FA │<-- Cin
  └────┘       └────┘       └────┘
    │             │            │
    v             v            v
  S(n-1)         S1           S0
    │
    v
   Cout
```

### Binary Adder-Subtractor

```
Mode M controls operation:
M = 0: Addition (A + B)
M = 1: Subtraction (A - B = A + B' + 1)

        B(n-1)           B1             B0
           │              │              │
           v              v              v
        [XOR]          [XOR]          [XOR]
           ^              ^              ^
           │              │              │
           └──────────────┴───── M ─────┘
           │              │              │
           v              v              v
A(n-1)──>[FA]<────────[FA]<────────[FA]<── M (Cin)
           │              │              │
           v              v              v
         S(n-1)          S1             S0
```

### Incrementer

```
A <- A + 1

Implementation using half adders:
A0 ──[HA]── S0
       │
A1 ──[HA]── S1
       │
A2 ──[HA]── S2
       │
       v
      Cout

Input carry C0 = 1 (always)
```

### Decrementer

```
A <- A - 1 = A + (-1) = A + 1111...1

Or use series of full subtractors with borrow in = 1
```

---

## Logic Microoperations

### Basic Logic Operations

| Operation | RTL | Truth Table (per bit) |
|-----------|-----|----------------------|
| AND | R1 <- R2 AND R3 | Clear bits |
| OR | R1 <- R2 OR R3 | Set bits |
| XOR | R1 <- R2 XOR R3 | Toggle bits |
| NOT | R1 <- R2' | Complement |

### Bit-wise Operations

```
Example: R1 = 1010, R2 = 1100

AND: R1 AND R2 = 1000
OR:  R1 OR R2  = 1110
XOR: R1 XOR R2 = 0110
NOT: R1'       = 0101
```

### Applications of Logic Microoperations

**Selective Set (Set specific bits to 1):**
```
R1 <- R1 OR B
Where B has 1s in positions to set

Example: Set bits 0 and 2 of R1 (8-bit)
R1 = 10110000
B  = 00000101
R1 OR B = 10110101
```

**Selective Clear (Clear specific bits to 0):**
```
R1 <- R1 AND B'
Where B has 1s in positions to clear

Example: Clear bits 4 and 5 of R1
R1 = 11111111
B  = 00110000
B' = 11001111
R1 AND B' = 11001111
```

**Selective Complement (Toggle specific bits):**
```
R1 <- R1 XOR B
Where B has 1s in positions to toggle

Example: Toggle bits 1 and 3 of R1
R1 = 10101010
B  = 00001010
R1 XOR B = 10100000
```

**Masking (Extract specific bits):**
```
R1 <- R1 AND B
Where B (mask) has 1s only in desired positions

Example: Extract lower 4 bits
R1 = 10110101
B  = 00001111
R1 AND B = 00000101
```

### Logic Microoperation Hardware

```
One-bit stage of logic unit:

A ──┐     ┌─[AND]─┐
    │     │       │
B ──┼─────┤       │   ┌─────┐
    │     ├─[OR]──┼──>│ MUX │──> Output
    │     │       │   └─────┘
    │     ├─[XOR]─┤       ^
    │     │       │       │
    └─────┴─[NOT]─┘   Select (S1,S0)

Select | Operation
  00   |   AND
  01   |   OR
  10   |   XOR
  11   |   NOT (A only)
```

---

## Shift Microoperations

### Types of Shifts

```
1. Logical Shift
2. Circular Shift (Rotate)
3. Arithmetic Shift
```

### Logical Shift

Shifts bits left or right, fills vacated positions with 0.

```
Logical Shift Left (shl):
Before: 10110100
After:  01101000 <- 0

Logical Shift Right (shr):
Before: 10110100
0 -> After: 01011010
```

**RTL Notation:**
```
R1 <- shl R1    (shift left)
R1 <- shr R1    (shift right)
```

### Circular Shift (Rotate)

Bits that shift out are shifted back in on the other side.

```
Circular Shift Left (cil/rol):
Before: 10110100
After:  01101001
        ^       ^
        └───────┘ (MSB wraps to LSB)

Circular Shift Right (cir/ror):
Before: 10110100
After:  01011010
        ^       ^
        └───────┘ (LSB wraps to MSB)
```

**RTL Notation:**
```
R1 <- cil R1    (rotate left)
R1 <- cir R1    (rotate right)
```

### Arithmetic Shift

Preserves sign bit during shift (for signed numbers).

```
Arithmetic Shift Right (ashr):
Before: 10110100 (negative number)
After:  11011010 (sign bit preserved)
        ^
        Sign bit copied

Arithmetic Shift Left (ashl):
Same as logical shift left (sign bit may change)
```

**RTL Notation:**
```
R1 <- ashr R1   (arithmetic shift right)
R1 <- ashl R1   (arithmetic shift left)
```

### Shift Through Carry

```
Shift Left Through Carry:
Before: C=1, R=10110100
After:  C=1, R=01101001
              ^       ^
              Old C   Old MSB to C

Shift Right Through Carry:
Before: C=1, R=10110100
After:  C=0, R=11011010
        ^       ^
        Old LSB Old C
```

### Hardware Shifter

```
4-bit combinational shifter:

           Serial      Serial
           input       input
           (left)      (right)
              │           │
              v           v
I3 ─────[MUX]─────────[MUX]───── O3
              ^           ^
I2 ─────[MUX]─────────[MUX]───── O2
              ^           ^
I1 ─────[MUX]─────────[MUX]───── O1
              ^           ^
I0 ─────[MUX]─────────[MUX]───── O0

Select | Operation
  00   | No shift (O = I)
  01   | Shift right
  10   | Shift left
  11   | Reserved
```

### Shift Applications

**Multiplication by 2:**
```
R1 <- shl R1
Example: 00000101 (5) -> 00001010 (10)
```

**Division by 2:**
```
R1 <- shr R1 (unsigned) or ashr R1 (signed)
Example: 00001010 (10) -> 00000101 (5)
```

**Bit extraction:**
```
Shift and mask to isolate specific bits
```

---

## Arithmetic Logic Unit (ALU)

### ALU Functions

The ALU combines arithmetic and logic operations in one unit.

```
Typical ALU Operations:
┌────────────────────────────────────┐
│ Select │ Operation                 │
├────────┼───────────────────────────┤
│  000   │ F = A                     │
│  001   │ F = A + 1                 │
│  010   │ F = A + B                 │
│  011   │ F = A + B + 1             │
│  100   │ F = A AND B               │
│  101   │ F = A OR B                │
│  110   │ F = A XOR B               │
│  111   │ F = A'                    │
└────────┴───────────────────────────┘
```

### ALU Block Diagram

```
                Select (S2,S1,S0)
                      │
                      v
A ──────────────>┌─────────┐
                 │   ALU   │──────> F (Result)
B ──────────────>│         │
                 │         │──────> Status Flags
Cin ────────────>└─────────┘        (C, Z, N, V)
```

### Status Flags

| Flag | Name | Condition |
|------|------|-----------|
| C | Carry | Carry out from MSB |
| Z | Zero | Result = 0 |
| N | Negative | MSB = 1 (result negative) |
| V | Overflow | Signed overflow occurred |

### One-Bit ALU Stage

```
           Cin
            │
            v
A ────┬───────[Arithmetic Unit]─────┐
      │                             │
B ────┼───────[Logic Unit]──────────┼──[MUX]──> Fi
      │                             │     ^
      └───────────────────────────────────┘
                                          │
                                      Select

Arithmetic unit: Adder with selectable inputs
Logic unit: AND, OR, XOR, NOT with MUX
Final MUX: Choose arithmetic or logic result
```

---

## Solved Examples

### Example 1: Selective Operations

Perform operations on R1 = 10101100:

a) Set bits 0, 1, 2
b) Clear bits 4, 5
c) Complement bits 2, 3

**Solution:**

```
a) Set bits 0, 1, 2:
   R1 = 10101100
   B  = 00000111
   R1 OR B = 10101111

b) Clear bits 4, 5:
   R1 = 10101100
   B  = 00110000
   B' = 11001111
   R1 AND B' = 10001100

c) Complement bits 2, 3:
   R1 = 10101100
   B  = 00001100
   R1 XOR B = 10100000
```

### Example 2: Shift Operations

Show the result of different shifts on R = 11010110:

**Solution:**

```
Original:         11010110

Logical left:     10101100 (fill with 0)
Logical right:    01101011 (fill with 0)

Circular left:    10101101 (MSB to LSB)
Circular right:   01101011 (LSB to MSB)

Arithmetic right: 11101011 (sign preserved)
```

### Example 3: ALU Operations

For A = 0110 and B = 0011, find results of ALU operations.

**Solution:**

```
A = 0110 (6)
B = 0011 (3)

A + B = 1001 (9)
A - B = 0011 (3) [A + B' + 1 = 0110 + 1100 + 1 = 10011, ignore carry]
A AND B = 0010
A OR B = 0111
A XOR B = 0101
A' = 1001
```

---

## Microoperation Tables

### Arithmetic Microoperations Summary

| Microoperation | Symbol | Description |
|----------------|--------|-------------|
| Add | R1 + R2 | Addition |
| Subtract | R1 - R2 | R1 + 2's comp of R2 |
| Increment | R1 + 1 | Add 1 |
| Decrement | R1 - 1 | Subtract 1 |
| Negate | -R1 | 2's complement |

### Logic Microoperations Summary

| Microoperation | Symbol | Application |
|----------------|--------|-------------|
| AND | R1 AND R2 | Clear bits, mask |
| OR | R1 OR R2 | Set bits |
| XOR | R1 XOR R2 | Toggle bits |
| NOT | R1' | Complement all |

### Shift Microoperations Summary

| Type | Left | Right |
|------|------|-------|
| Logical | shl (fill 0) | shr (fill 0) |
| Circular | cil (wrap) | cir (wrap) |
| Arithmetic | ashl | ashr (sign extend) |

---

## Practice Problems

1. Perform logical AND, OR, XOR on A = 11001010 and B = 10110011.

2. Show all shift results for R = 10011011 (logical, circular, arithmetic).

3. Design a 4-bit circuit that performs: increment, decrement, add, and subtract.

4. Using logic microoperations, swap nibbles of an 8-bit register.

5. Implement multiplication by 5 using only shifts and adds.

---

## Exam Tips

1. **Remember selective operations:**
   - Set: OR with 1s
   - Clear: AND with 0s
   - Complement: XOR with 1s

2. **Shift for multiply/divide:**
   - Left shift = multiply by 2
   - Right shift = divide by 2

3. **Arithmetic shift preserves sign** - important for signed numbers

4. **ALU combines all operations** - controlled by select lines

5. **Overflow vs Carry:**
   - Carry: result exceeds unsigned range
   - Overflow: result exceeds signed range

6. **Know the difference:** Logical shift fills with 0, arithmetic shift copies sign bit
