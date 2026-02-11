---
title: "Complements"
lastUpdated: "2026-02-10"
---

# Complements

Complements are used in digital computers for simplifying subtraction operations and representing negative numbers. There are two types of complements for each base-r system.

---

## Introduction to Complements

### Why Use Complements?

1. **Simplify subtraction** - Convert subtraction to addition
2. **Represent negative numbers** - Efficient signed number representation
3. **Hardware efficiency** - Use same circuit for addition and subtraction

### Types of Complements

For any number system with base **r**:

| Complement Type | Name | Formula |
|-----------------|------|---------|
| r's complement | Radix complement | r^n - N |
| (r-1)'s complement | Diminished radix complement | r^n - 1 - N |

---

## Complements in Decimal System (Base 10)

### 9's Complement (Diminished Radix)

**Definition:** Subtract each digit from 9

**Formula:** (10^n - 1) - N, where n is number of digits

**Example:** Find 9's complement of 546

```
  999
- 546
-----
  453

9's complement of 546 = 453
```

**Quick Method:** Subtract each digit from 9
```
9-5 = 4, 9-4 = 5, 9-6 = 3
Result: 453
```

### 10's Complement (Radix)

**Definition:** r's complement = (r-1)'s complement + 1

**Formula:** 10^n - N = (9's complement) + 1

**Example:** Find 10's complement of 546

```
9's complement of 546 = 453
10's complement = 453 + 1 = 454
```

**Alternative Method:** Find rightmost non-zero digit, subtract from 10; subtract all others from 9

```
546:
6 -> 10-6 = 4 (rightmost non-zero)
4 -> 9-4 = 5
5 -> 9-5 = 4
Result: 454
```

### Special Cases

**Number with trailing zeros:**

10's complement of 2500:
```
9's complement: 9999 - 2500 = 7499
10's complement: 7499 + 1 = 7500

OR (quick method):
Leave trailing zeros, subtract rightmost non-zero from 10, others from 9
2500 -> 7500
```

---

## Complements in Binary System (Base 2)

### 1's Complement (Diminished Radix)

**Definition:** Flip all bits (0 becomes 1, 1 becomes 0)

**Formula:** (2^n - 1) - N

**Example:** Find 1's complement of 1011001

```
Original:     1011001
1's comp:     0100110

Simply flip each bit!
```

### 2's Complement (Radix)

**Definition:** 1's complement + 1

**Formula:** 2^n - N = (1's complement) + 1

**Example:** Find 2's complement of 1011001

```
Original:      1011001
1's complement: 0100110
Add 1:        + 0000001
              ---------
2's complement: 0100111
```

**Quick Method:** Starting from right, keep all bits including first '1', then flip remaining

```
1011001
    ^^^-- Keep (001)
^^^^----- Flip these: 0100

Result: 0100111
```

### Visual Representation of 2's Complement Method

```
Original:    1 0 1 1 0 0 1
                       ^
                       |
             First 1 from right

Keep:        _ _ _ _ 0 0 1
Flip:        0 1 0 0 _ _ _

Result:      0 1 0 0 1 1 1
```

---

## Signed Number Representation

### Sign-Magnitude Representation

- **MSB (leftmost bit)** indicates sign: 0 = positive, 1 = negative
- Remaining bits represent magnitude

```
+5 = 0101  (8-bit: 00000101)
-5 = 1101  (8-bit: 10000101)
```

**Problems:**
- Two representations for zero (+0 and -0)
- Subtraction requires separate logic

### 1's Complement Representation

- Positive numbers: Same as binary
- Negative numbers: 1's complement of positive

```
+5 = 0101  -> 00000101
-5 = 1010  -> 11111010 (1's complement of 00000101)
```

**Range for n bits:** -(2^(n-1) - 1) to +(2^(n-1) - 1)

**Problem:** Two representations for zero
```
+0 = 00000000
-0 = 11111111
```

### 2's Complement Representation

- **Most commonly used** in modern computers
- Positive numbers: Same as binary
- Negative numbers: 2's complement of positive

```
+5 = 0101  -> 00000101
-5:
  Step 1: Binary of 5 = 00000101
  Step 2: 1's complement = 11111010
  Step 3: Add 1 = 11111011

-5 = 11111011
```

**Range for n bits:** -2^(n-1) to +(2^(n-1) - 1)

**Advantage:** Only one representation for zero

### Comparison of Representations (4-bit)

| Decimal | Sign-Magnitude | 1's Complement | 2's Complement |
|---------|----------------|----------------|----------------|
| +7 | 0111 | 0111 | 0111 |
| +6 | 0110 | 0110 | 0110 |
| +5 | 0101 | 0101 | 0101 |
| +4 | 0100 | 0100 | 0100 |
| +3 | 0011 | 0011 | 0011 |
| +2 | 0010 | 0010 | 0010 |
| +1 | 0001 | 0001 | 0001 |
| +0 | 0000 | 0000 | 0000 |
| -0 | 1000 | 1111 | - |
| -1 | 1001 | 1110 | 1111 |
| -2 | 1010 | 1101 | 1110 |
| -3 | 1011 | 1100 | 1101 |
| -4 | 1100 | 1011 | 1100 |
| -5 | 1101 | 1010 | 1011 |
| -6 | 1110 | 1001 | 1010 |
| -7 | 1111 | 1000 | 1001 |
| -8 | - | - | 1000 |

---

## Arithmetic Using Complements

### Subtraction Using 10's Complement

**To compute A - B:**
1. Find 10's complement of B
2. Add A + (10's complement of B)
3. If result has carry, discard it (result is positive)
4. If no carry, take 10's complement of result and add negative sign

**Example 1:** 725 - 436 (A > B)

```
10's complement of 436 = 564
725 + 564 = 1289
           ^
           Carry (discard)

Result: 289 (positive)
```

**Example 2:** 436 - 725 (A < B)

```
10's complement of 725 = 275
436 + 275 = 711
            ^
            No carry

10's complement of 711 = 289
Result: -289
```

### Subtraction Using 2's Complement

**To compute A - B:**
1. Find 2's complement of B
2. Add A + (2's complement of B)
3. Discard carry if present (result is positive)
4. If no carry, result is negative (take 2's complement to find magnitude)

**Example:** 1010 - 0110 (8-bit)

```
A = 00001010 (10 in decimal)
B = 00000110 (6 in decimal)

2's complement of B:
1's complement: 11111001
Add 1:          11111010

A + 2's complement of B:
  00001010
+ 11111010
----------
1 00000100
^
Carry (discard)

Result: 00000100 = 4 (positive)
```

---

## Sign Extension

When converting a signed number to a larger bit size, extend the sign bit.

### 2's Complement Sign Extension

```
4-bit to 8-bit:

+5:  0101 -> 00000101 (extend with 0s)
-5:  1011 -> 11111011 (extend with 1s)
```

### Example

```
-3 in 4-bit:  1101
-3 in 8-bit:  11111101
-3 in 16-bit: 1111111111111101

The value remains -3 in all cases!
```

---

## Overflow Detection

### 2's Complement Overflow

Overflow occurs when:
- Adding two positive numbers gives negative result
- Adding two negative numbers gives positive result

**Detection Methods:**

**Method 1: Sign Bit Check**
```
If sign(A) = sign(B) and sign(Result) != sign(A)
   -> Overflow occurred
```

**Method 2: Carry Check**
```
If Carry_in to MSB != Carry_out from MSB
   -> Overflow occurred
```

### Example: Overflow Detection

**Adding +7 and +3 in 4-bit 2's complement:**

```
  0111  (+7)
+ 0011  (+3)
------
  1010  (-6 in 2's complement!)

Both inputs positive, result negative -> OVERFLOW!
Expected: +10, but 4-bit 2's complement max is +7
```

---

## Converting Between Decimal and 2's Complement

### Decimal to 2's Complement

**For positive numbers:** Convert to binary normally

**For negative numbers:**
1. Convert magnitude to binary
2. Extend to required bits
3. Take 2's complement

**Example:** Convert -45 to 8-bit 2's complement

```
Step 1: 45 in binary = 101101
Step 2: 8-bit: 00101101
Step 3: 1's complement: 11010010
        Add 1:          11010011

-45 = 11010011
```

### 2's Complement to Decimal

**If MSB = 0:** Positive, convert normally

**If MSB = 1:** Negative
1. Take 2's complement to get magnitude
2. Convert to decimal
3. Add negative sign

**Example:** Convert 11010011 to decimal

```
MSB = 1, so negative

2's complement of 11010011:
1's complement: 00101100
Add 1:          00101101 = 45

Result: -45
```

---

## Complements in Octal and Hexadecimal

### 7's and 8's Complement (Octal)

**7's complement:** Subtract each digit from 7

```
7's complement of 526:
7-5=2, 7-2=5, 7-6=1
Result: 251
```

**8's complement:** 7's complement + 1

```
8's complement of 526 = 251 + 1 = 252
```

### 15's and 16's Complement (Hexadecimal)

**15's complement:** Subtract each digit from F(15)

```
15's complement of A3C:
F-A=5, F-3=C, F-C=3
Result: 5C3
```

**16's complement:** 15's complement + 1

```
16's complement of A3C = 5C3 + 1 = 5C4
```

---

## Solved Examples

### Example 1: Subtraction Using 2's Complement

Perform (27)_10 - (45)_10 using 8-bit 2's complement.

**Solution:**

```
27 = 00011011
45 = 00101101

2's complement of 45:
1's complement: 11010010
Add 1:          11010011

Addition:
  00011011
+ 11010011
----------
  11101110  (No carry out)

Result is negative. Find magnitude:
2's complement of 11101110:
1's complement: 00010001
Add 1:          00010010 = 18

Answer: -18
```

### Example 2: Verify 2's Complement Properties

Show that taking 2's complement twice gives original number.

**Solution:**

```
Original: 01011010 (90 in decimal)

First 2's complement:
1's comp: 10100101
Add 1:    10100110

Second 2's complement:
1's comp: 01011001
Add 1:    01011010 (Original number!)
```

### Example 3: Range Calculation

What is the range of integers representable in 12-bit 2's complement?

**Solution:**

```
For n-bit 2's complement:
Minimum = -2^(n-1) = -2^11 = -2048
Maximum = 2^(n-1) - 1 = 2^11 - 1 = 2047

Range: -2048 to +2047
Total values: 2^12 = 4096
```

---

## Practice Problems

1. Find the 9's and 10's complement of 234500.

2. Find the 1's and 2's complement of 10110100.

3. Represent -67 in 8-bit 2's complement form.

4. Perform 85 - 127 using 8-bit 2's complement arithmetic.

5. What decimal number does the 8-bit 2's complement 10110101 represent?

---

## Key Formulas Summary

| System | (r-1)'s Complement | r's Complement |
|--------|-------------------|----------------|
| Decimal | 9's: subtract from 9 | 10's: 9's + 1 |
| Binary | 1's: flip bits | 2's: 1's + 1 |
| Octal | 7's: subtract from 7 | 8's: 7's + 1 |
| Hex | 15's: subtract from F | 16's: 15's + 1 |

### Range for n-bit Signed Numbers

| Representation | Range |
|----------------|-------|
| Sign-Magnitude | -(2^(n-1) - 1) to +(2^(n-1) - 1) |
| 1's Complement | -(2^(n-1) - 1) to +(2^(n-1) - 1) |
| 2's Complement | -2^(n-1) to +(2^(n-1) - 1) |

---

## Exam Tips

1. **2's complement is most important** - Focus on mastering it
2. **Quick method for 2's complement:** Keep bits from right up to and including first 1, flip the rest
3. **Overflow detection:** Same sign inputs, different sign output = overflow
4. **Sign extension:** Copy the sign bit when extending
5. **Double complement = original:** Useful for verification
6. **Watch for special case:** 2's complement of most negative number (e.g., 1000...0) overflows
