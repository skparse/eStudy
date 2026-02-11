---
title: "Computer Arithmetic"
lastUpdated: "2026-02-10"
---

# Computer Arithmetic

Computer arithmetic deals with algorithms and hardware implementations for performing mathematical operations on binary numbers. Understanding these operations is crucial for computer architecture.

---

## Binary Addition

### Basic Rules

```
0 + 0 = 0
0 + 1 = 1
1 + 0 = 1
1 + 1 = 10 (0 with carry 1)
1 + 1 + 1 = 11 (1 with carry 1)
```

### Example: Multi-bit Addition

```
    1 1 1 1  <- Carries
      1 0 1 1  (11)
    + 0 1 1 0  (6)
    ---------
    1 0 0 0 1  (17)
```

### Half Adder

Adds two single bits, produces Sum and Carry.

```
Inputs: A, B
Outputs: Sum (S), Carry (C)

Truth Table:
A | B | S | C
0 | 0 | 0 | 0
0 | 1 | 1 | 0
1 | 0 | 1 | 0
1 | 1 | 0 | 1

Equations:
S = A XOR B
C = A AND B

Circuit:
A ──┬──[XOR]── S
    │
B ──┼──[AND]── C
    │
    └──────────┘
```

### Full Adder

Adds three bits (two inputs + carry in), produces Sum and Carry out.

```
Inputs: A, B, Cin
Outputs: Sum (S), Cout

Truth Table:
A | B | Cin | S | Cout
0 | 0 |  0  | 0 |  0
0 | 0 |  1  | 1 |  0
0 | 1 |  0  | 1 |  0
0 | 1 |  1  | 0 |  1
1 | 0 |  0  | 1 |  0
1 | 0 |  1  | 0 |  1
1 | 1 |  0  | 0 |  1
1 | 1 |  1  | 1 |  1

Equations:
S = A XOR B XOR Cin
Cout = AB + BCin + ACin = AB + (A XOR B)Cin
```

### Full Adder Block Diagram

```
        ┌─────────────┐
A ─────>│             │───> Sum
        │  Full Adder │
B ─────>│             │───> Cout
        │             │
Cin ───>│             │
        └─────────────┘
```

### Ripple Carry Adder (4-bit)

```
    A3 B3      A2 B2      A1 B1      A0 B0
     │  │       │  │       │  │       │  │
     v  v       v  v       v  v       v  v
   ┌────┐     ┌────┐     ┌────┐     ┌────┐
   │ FA │<────│ FA │<────│ FA │<────│ FA │<── C0 (usually 0)
   └────┘     └────┘     └────┘     └────┘
     │          │          │          │
     v          v          v          v
    S3         S2         S1         S0
     │
     v
   C4 (Cout)
```

**Delay:** 4 full adders in series = 4 * (2 gate delays) = 8 gate delays

---

## Binary Subtraction

### Using Complements

**A - B = A + (2's complement of B)**

### Example: 1011 - 0110 (11 - 6 = 5)

```
A = 1011
B = 0110

2's complement of B:
1's complement: 1001
Add 1:          1010

Addition:
    1 0 1 1
  + 1 0 1 0
  ---------
  1 0 1 0 1
  ^
  Discard carry

Result: 0101 = 5
```

### Adder-Subtractor Circuit

```
                Mode (M)
                  │
                  v
B0 ──[XOR]───────────> B0'
B1 ──[XOR]───────────> B1'
B2 ──[XOR]───────────> B2'
B3 ──[XOR]───────────> B3'

When M = 0: B' = B (Addition: A + B)
When M = 1: B' = B' (Subtraction: A + B' + 1 = A - B)

Cin = M (provides the +1 for 2's complement)
```

---

## Overflow Detection

### Signed Number Overflow

Overflow occurs when result cannot be represented in the given number of bits.

**Conditions for overflow:**
- Adding two positive numbers gives negative result
- Adding two negative numbers gives positive result

### Detection Method

```
Overflow = Cn XOR Cn-1

Where:
Cn = Carry out from MSB
Cn-1 = Carry into MSB
```

### Example: Adding +7 and +5 in 4-bit

```
  0111  (+7)
+ 0101  (+5)
------
  1100  (-4 in 2's complement)

Expected +12, but got -4 -> OVERFLOW!

Carry into MSB (C2→C3) = 1
Carry out of MSB (C3) = 0
Overflow = 1 XOR 0 = 1 (Overflow detected!)
```

---

## Binary Multiplication

### Paper-and-Pencil Method

```
        1 0 1 1  (11 - Multiplicand)
      x 1 0 1 0  (10 - Multiplier)
      ---------
        0 0 0 0  (1011 x 0)
      1 0 1 1    (1011 x 1, shifted)
    0 0 0 0      (1011 x 0, shifted)
  1 0 1 1        (1011 x 1, shifted)
  -------------
  0 1 1 0 1 1 0  (110)

11 x 10 = 110 (Verified!)
```

### Unsigned Multiplication Algorithm

```
Product = 0
For i = 0 to n-1:
    If Multiplier[i] = 1:
        Product = Product + (Multiplicand << i)
Return Product
```

### Hardware Multiplier (Basic)

```
n-bit x n-bit multiplication requires:
- 2n-bit product register
- n additions
- n shifts
```

### Array Multiplier

Uses combinational logic for parallel multiplication.

```
For 4x4 multiplier:
- 16 AND gates (partial products)
- Multiple adders arranged in array
- Faster but more hardware
```

---

## Booth's Multiplication Algorithm

### Purpose
Efficient multiplication of signed numbers, especially when multiplier has consecutive 1s.

### Algorithm

```
1. Initialize: A = 0, Q = Multiplier, Q-1 = 0, M = Multiplicand
2. Repeat n times:
   - If Q0Q-1 = 10: A = A - M
   - If Q0Q-1 = 01: A = A + M
   - If Q0Q-1 = 00 or 11: No operation
   - Arithmetic right shift (A, Q, Q-1)
3. Result is in A and Q
```

### Example: Multiply 7 (0111) by 3 (0011) using Booth's

```
M = 0111 (7)
-M = 1001 (2's complement)
Q = 0011 (3)
Q-1 = 0

Initial: A = 0000, Q = 0011, Q-1 = 0

Step 1: Q0Q-1 = 10 -> A = A - M
        A = 0000 - 0111 = 1001
        Shift: A = 1100, Q = 1001, Q-1 = 1

Step 2: Q0Q-1 = 11 -> No operation
        Shift: A = 1110, Q = 0100, Q-1 = 1

Step 3: Q0Q-1 = 01 -> A = A + M
        A = 1110 + 0111 = 0101
        Shift: A = 0010, Q = 1010, Q-1 = 0

Step 4: Q0Q-1 = 00 -> No operation
        Shift: A = 0001, Q = 0101, Q-1 = 0

Result: AQ = 00010101 = 21 (7 x 3 = 21) Verified!
```

### Booth's Recording

```
Multiplier bit pair | Action
       00          | 0 (no operation)
       01          | +M
       10          | -M
       11          | 0 (no operation)
```

---

## Binary Division

### Restoring Division Algorithm

```
1. Initialize: A = 0, Q = Dividend, M = Divisor
2. Repeat n times:
   - Left shift (A, Q)
   - A = A - M
   - If A < 0:
       Q0 = 0
       A = A + M (restore)
   - Else:
       Q0 = 1
3. Quotient in Q, Remainder in A
```

### Example: Divide 7 (0111) by 2 (0010)

```
M = 0010, Q = 0111, A = 0000

Step 1: Shift: A = 0000, Q = 1110 (shifted)
        A = A - M = 0000 - 0010 = 1110 (negative)
        Restore: A = 0000, Q0 = 0
        Q = 1110, A = 0000

Step 2: Shift: A = 0001, Q = 1100
        A = A - M = 0001 - 0010 = 1111 (negative)
        Restore: A = 0001, Q0 = 0
        Q = 1100, A = 0001

Step 3: Shift: A = 0011, Q = 1000
        A = A - M = 0011 - 0010 = 0001 (positive)
        Q0 = 1
        Q = 1001, A = 0001

Step 4: Shift: A = 0010, Q = 0010
        A = A - M = 0010 - 0010 = 0000 (positive)
        Q0 = 1
        Q = 0011, A = 0000

Result: Quotient = 0011 (3), Remainder = 0001 (1)
7 / 2 = 3 remainder 1 (Verified!)
```

### Non-Restoring Division

- More efficient than restoring
- Does not restore A after subtraction
- If A negative, next step adds M instead of subtracting

---

## Fast Adders

### Carry Lookahead Adder (CLA)

**Problem with Ripple Carry:** Each bit must wait for previous carry (slow)

**Solution:** Calculate all carries in parallel using:

```
Generate (G): Gi = Ai AND Bi
Propagate (P): Pi = Ai XOR Bi

Carry equations:
C1 = G0 + P0*C0
C2 = G1 + P1*G0 + P1*P0*C0
C3 = G2 + P2*G1 + P2*P1*G0 + P2*P1*P0*C0
C4 = G3 + P3*G2 + P3*P2*G1 + P3*P2*P1*G0 + P3*P2*P1*P0*C0
```

### CLA Block Diagram

```
A3B3  A2B2  A1B1  A0B0
  │     │     │     │
  v     v     v     v
┌─────────────────────┐
│    Generate and     │
│ Propagate Logic     │
│   (G3,P3...G0,P0)   │
└─────────────────────┘
         │
         v
┌─────────────────────┐
│  Carry Lookahead    │───> C4, C3, C2, C1
│       Unit          │
└─────────────────────┘
         │
         v
      S3 S2 S1 S0
```

**Delay:** Only 2-3 gate delays regardless of width!

### Carry Select Adder

```
Idea: Compute two results in parallel
- One assuming Cin = 0
- One assuming Cin = 1
- Select correct result when actual carry known

Structure for 8-bit:
┌──────────────┐  ┌──────────────┐
│ 4-bit adder  │  │ 4-bit adder  │
│  (Low 4)     │  │  (High 4)    │
│              │  │  Cin=0       │
└──────────────┘  └──────────────┘
       │                │
       │          ┌──────────────┐
       │          │ 4-bit adder  │
       │          │  (High 4)    │
       │          │  Cin=1       │
       │          └──────────────┘
       │                │
       v                v
    Cout ──────> [2:1 MUX] ───> High result
                    │
                    v
              Selected output
```

### Carry Save Adder (CSA)

Used for adding multiple numbers (3 or more).

```
Instead of propagating carries:
- Save carries as separate vector
- Add carry vector in final step

Useful in multipliers for adding partial products
```

---

## Arithmetic Logic Unit (ALU)

### Basic ALU Operations

| Operation | Code | Function |
|-----------|------|----------|
| ADD | 000 | A + B |
| SUB | 001 | A - B |
| AND | 010 | A AND B |
| OR | 011 | A OR B |
| XOR | 100 | A XOR B |
| NOT | 101 | NOT A |
| SHL | 110 | Shift left |
| SHR | 111 | Shift right |

### 1-bit ALU Slice

```
           A                B
           │                │
           v                v
      ┌────────────────────────┐
      │       ALU Slice        │
      │  ┌───┐ ┌───┐ ┌───┐     │
      │  │AND│ │OR │ │XOR│     │
      │  └─┬─┘ └─┬─┘ └─┬─┘     │
      │    │     │     │       │
      │    v     v     v       │
      │   ┌─────────────┐      │
Cin ──│──>│     MUX     │──────│──> Result
      │   └─────────────┘      │
      │          ^             │
      │          │             │
      │    Op Select           │
      │                        │──> Cout
      └────────────────────────┘
```

---

## Solved Examples

### Example 1: Booth's Multiplication

Multiply -3 by -2 using 4-bit Booth's algorithm.

**Solution:**

```
M = -3 = 1101 (in 2's complement)
-M = 0011
Q = -2 = 1110
n = 4

Initial: A = 0000, Q = 1110, Q-1 = 0

Step 1: Q0Q-1 = 00 -> No operation
        Shift: A = 0000, Q = 0111, Q-1 = 0

Step 2: Q0Q-1 = 10 -> A = A - M
        A = 0000 - 1101 = 0011
        Shift: A = 0001, Q = 1011, Q-1 = 1

Step 3: Q0Q-1 = 11 -> No operation
        Shift: A = 0000, Q = 1101, Q-1 = 1

Step 4: Q0Q-1 = 11 -> No operation
        Shift: A = 0000, Q = 0110, Q-1 = 1

Result: 00000110 = 6 (-3 x -2 = 6) Verified!
```

### Example 2: Overflow Detection

Does adding 01100100 and 00110010 cause overflow in 8-bit signed arithmetic?

**Solution:**

```
  01100100  (100)
+ 00110010  (50)
----------
  10010110  (-106 in 2's complement)

Both inputs positive (MSB = 0)
Result negative (MSB = 1)
OVERFLOW occurred!

Check: C6 (carry into MSB) = 1, C7 (carry out) = 0
Overflow = 1 XOR 0 = 1 (Confirmed!)
```

### Example 3: CLA Carry Calculation

For A = 1011, B = 0110, calculate carries using CLA.

**Solution:**

```
Generate: G = A AND B = 0010
Propagate: P = A XOR B = 1101

Carries (assuming C0 = 0):
C1 = G0 + P0*C0 = 0 + 1*0 = 0
C2 = G1 + P1*G0 + P1*P0*C0 = 1 + 0 + 0 = 1
C3 = G2 + P2*G1 + P2*P1*G0 + P2*P1*P0*C0
   = 0 + 0 + 0 + 0 = 0
C4 = G3 + P3*G2 + P3*P2*G1 + P3*P2*P1*G0 + P3*P2*P1*P0*C0
   = 0 + 0 + 1*0*1 + 0 + 0 = 0

Wait, let me recalculate properly:
G3=1&0=0, G2=0&1=0, G1=1&1=1, G0=1&0=0
P3=1^0=1, P2=0^1=1, P1=1^1=0, P0=1^0=1

C1 = G0 + P0*C0 = 0 + 1*0 = 0
C2 = G1 + P1*C1 = 1 + 0*0 = 1
C3 = G2 + P2*C2 = 0 + 1*1 = 1
C4 = G3 + P3*C3 = 0 + 1*1 = 1

Verify: 1011 + 0110 = 10001 (C4=1, Sum=0001)
```

---

## Practice Problems

1. Perform 25 - 17 using 8-bit 2's complement arithmetic.

2. Multiply 5 by -3 using Booth's algorithm.

3. Divide 13 by 3 using restoring division.

4. Design the carry equations for an 8-bit CLA.

5. What is the maximum delay in a 32-bit ripple carry adder if each full adder has 2 gate delays?

---

## Key Formulas Summary

### Adder Equations

```
Half Adder: S = A XOR B, C = A AND B
Full Adder: S = A XOR B XOR Cin, Cout = AB + (A XOR B)Cin
```

### CLA Equations

```
Generate: Gi = Ai AND Bi
Propagate: Pi = Ai XOR Bi
Carry: Ci+1 = Gi + Pi*Ci
```

### Overflow Detection

```
Overflow = Cn XOR Cn-1
```

### Booth's Algorithm Actions

```
Q0Q-1 = 00: No operation
Q0Q-1 = 01: A = A + M
Q0Q-1 = 10: A = A - M
Q0Q-1 = 11: No operation
```

---

## Exam Tips

1. **Know the full adder equations** - commonly asked
2. **Practice Booth's algorithm** step by step - high frequency question
3. **Understand overflow** - when it occurs and how to detect
4. **CLA advantage:** O(1) carry propagation vs O(n) for ripple
5. **Remember:** Multiplication of n-bit numbers gives 2n-bit result
6. **Division:** Quotient has same bits as dividend, remainder has same bits as divisor
7. **Restoring vs Non-restoring:** Non-restoring is more efficient but more complex
