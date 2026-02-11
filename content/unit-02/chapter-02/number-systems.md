---
title: "Number Systems and Conversions"
lastUpdated: "2026-02-10"
---

# Number Systems and Conversions

Number systems form the foundation of digital computing. Computers use binary internally, but we interact with them using decimal, octal, and hexadecimal representations.

---

## Introduction to Number Systems

### What is a Number System?

A **number system** is a writing system for expressing numbers using digits or symbols in a consistent manner. Each system has a **base** (or **radix**) that determines the number of unique digits used.

### Common Number Systems in Computing

| System | Base | Digits Used | Prefix |
|--------|------|-------------|--------|
| Binary | 2 | 0, 1 | 0b |
| Octal | 8 | 0-7 | 0o |
| Decimal | 10 | 0-9 | None |
| Hexadecimal | 16 | 0-9, A-F | 0x |

---

## Positional Notation

### General Formula

For any number system with base **r**, a number can be expressed as:

```
N = d(n-1) * r^(n-1) + d(n-2) * r^(n-2) + ... + d(1) * r^1 + d(0) * r^0
    + d(-1) * r^(-1) + d(-2) * r^(-2) + ...

Where:
- d(i) = digit at position i
- r = radix (base)
- Integer part: positions 0 to n-1
- Fractional part: positions -1, -2, ...
```

### Example: Decimal Number 725.34

```
725.34 = 7 * 10^2 + 2 * 10^1 + 5 * 10^0 + 3 * 10^(-1) + 4 * 10^(-2)
       = 700 + 20 + 5 + 0.3 + 0.04
       = 725.34
```

---

## Binary Number System (Base 2)

### Characteristics
- Uses only two digits: **0** and **1**
- Each digit is called a **bit** (binary digit)
- Directly maps to electronic states (ON/OFF, HIGH/LOW)

### Binary Place Values

```
Position:    7     6     5     4     3     2     1     0
Value:      128   64    32    16    8     4     2     1
            2^7   2^6   2^5   2^4   2^3   2^2   2^1   2^0
```

### Binary to Decimal Conversion

**Example:** Convert (1011001)_2 to decimal

```
1011001 = 1*2^6 + 0*2^5 + 1*2^4 + 1*2^3 + 0*2^2 + 0*2^1 + 1*2^0
        = 64 + 0 + 16 + 8 + 0 + 0 + 1
        = 89

Therefore, (1011001)_2 = (89)_10
```

### Decimal to Binary Conversion

**Method:** Repeated division by 2

**Example:** Convert (45)_10 to binary

```
45 / 2 = 22  remainder 1  (LSB)
22 / 2 = 11  remainder 0
11 / 2 = 5   remainder 1
5 / 2  = 2   remainder 1
2 / 2  = 1   remainder 0
1 / 2  = 0   remainder 1  (MSB)

Read remainders from bottom to top: 101101
Therefore, (45)_10 = (101101)_2
```

### Binary Fraction Conversion

**Decimal Fraction to Binary:** Repeated multiplication by 2

**Example:** Convert (0.625)_10 to binary

```
0.625 * 2 = 1.25  -> 1 (MSB)
0.25  * 2 = 0.5   -> 0
0.5   * 2 = 1.0   -> 1 (LSB)

Therefore, (0.625)_10 = (0.101)_2
```

---

## Octal Number System (Base 8)

### Characteristics
- Uses digits: 0, 1, 2, 3, 4, 5, 6, 7
- Each octal digit represents exactly 3 binary bits
- Compact representation of binary numbers

### Octal-Binary Equivalents

| Octal | Binary |
|-------|--------|
| 0 | 000 |
| 1 | 001 |
| 2 | 010 |
| 3 | 011 |
| 4 | 100 |
| 5 | 101 |
| 6 | 110 |
| 7 | 111 |

### Binary to Octal Conversion

**Method:** Group binary digits in sets of 3 (from right)

**Example:** Convert (110101011)_2 to octal

```
Binary:  110  101  011
Octal:    6    5    3

Therefore, (110101011)_2 = (653)_8
```

### Octal to Binary Conversion

**Method:** Replace each octal digit with 3 binary bits

**Example:** Convert (274)_8 to binary

```
Octal:    2     7     4
Binary:  010   111   100

Therefore, (274)_8 = (010111100)_2 = (10111100)_2
```

### Octal to Decimal Conversion

**Example:** Convert (527)_8 to decimal

```
527 = 5*8^2 + 2*8^1 + 7*8^0
    = 5*64 + 2*8 + 7*1
    = 320 + 16 + 7
    = 343

Therefore, (527)_8 = (343)_10
```

---

## Hexadecimal Number System (Base 16)

### Characteristics
- Uses digits: 0-9 and letters A-F
- Each hex digit represents exactly 4 binary bits
- Most compact representation for binary data

### Hexadecimal-Binary Equivalents

| Hex | Decimal | Binary |
|-----|---------|--------|
| 0 | 0 | 0000 |
| 1 | 1 | 0001 |
| 2 | 2 | 0010 |
| 3 | 3 | 0011 |
| 4 | 4 | 0100 |
| 5 | 5 | 0101 |
| 6 | 6 | 0110 |
| 7 | 7 | 0111 |
| 8 | 8 | 1000 |
| 9 | 9 | 1001 |
| A | 10 | 1010 |
| B | 11 | 1011 |
| C | 12 | 1100 |
| D | 13 | 1101 |
| E | 14 | 1110 |
| F | 15 | 1111 |

### Binary to Hexadecimal Conversion

**Method:** Group binary digits in sets of 4 (from right)

**Example:** Convert (11010110101)_2 to hexadecimal

```
Binary:  0110  1011  0101
         (pad with leading 0)
Hex:       6     B     5

Therefore, (11010110101)_2 = (6B5)_16
```

### Hexadecimal to Binary Conversion

**Example:** Convert (3AF)_16 to binary

```
Hex:      3      A      F
Binary:  0011   1010   1111

Therefore, (3AF)_16 = (001110101111)_2
```

### Hexadecimal to Decimal Conversion

**Example:** Convert (2CA)_16 to decimal

```
2CA = 2*16^2 + C*16^1 + A*16^0
    = 2*256 + 12*16 + 10*1
    = 512 + 192 + 10
    = 714

Therefore, (2CA)_16 = (714)_10
```

---

## Conversion Summary Chart

```
                    BINARY
                   /      \
                  /        \
           (Group 3)    (Group 4)
                /            \
               /              \
           OCTAL           HEXADECIMAL
              \               /
               \             /
         (via Decimal or direct)
                 \         /
                  \       /
                   DECIMAL
```

### Quick Conversion Methods

| From | To | Method |
|------|----|--------|
| Binary | Decimal | Sum of powers of 2 |
| Decimal | Binary | Repeated division by 2 |
| Binary | Octal | Group by 3 bits |
| Octal | Binary | Expand to 3 bits |
| Binary | Hex | Group by 4 bits |
| Hex | Binary | Expand to 4 bits |
| Octal | Hex | Via Binary |
| Hex | Octal | Via Binary |

---

## Direct Conversion Between Octal and Hexadecimal

### Method: Convert through Binary

**Example:** Convert (752)_8 to hexadecimal

```
Step 1: Octal to Binary
  7     5     2
 111   101   010
Binary: 111101010

Step 2: Binary to Hexadecimal
  0001  1110  1010
    1     E     A
Hexadecimal: 1EA

Therefore, (752)_8 = (1EA)_16
```

---

## Special Binary Patterns

### Powers of 2 in Binary

| Decimal | Binary | Pattern |
|---------|--------|---------|
| 1 | 1 | Single 1 |
| 2 | 10 | 1 followed by one 0 |
| 4 | 100 | 1 followed by two 0s |
| 8 | 1000 | 1 followed by three 0s |
| 16 | 10000 | 1 followed by four 0s |
| 2^n | 1 followed by n zeros |

### (2^n - 1) Pattern

| Decimal | Binary | Pattern |
|---------|--------|---------|
| 1 | 1 | One 1 |
| 3 | 11 | Two 1s |
| 7 | 111 | Three 1s |
| 15 | 1111 | Four 1s |
| 31 | 11111 | Five 1s |
| 2^n - 1 | n consecutive 1s |

---

## Solved Examples

### Example 1: Complete Conversion

Convert (156)_10 to binary, octal, and hexadecimal.

**Solution:**

**Decimal to Binary:**
```
156 / 2 = 78  r=0
78 / 2  = 39  r=0
39 / 2  = 19  r=1
19 / 2  = 9   r=1
9 / 2   = 4   r=1
4 / 2   = 2   r=0
2 / 2   = 1   r=0
1 / 2   = 0   r=1

Binary: (10011100)_2
```

**Binary to Octal:**
```
010  011  100
 2    3    4

Octal: (234)_8
```

**Binary to Hexadecimal:**
```
1001  1100
  9     C

Hexadecimal: (9C)_16
```

### Example 2: Mixed Number Conversion

Convert (25.375)_10 to binary.

**Solution:**

**Integer part (25):**
```
25 / 2 = 12  r=1
12 / 2 = 6   r=0
6 / 2  = 3   r=0
3 / 2  = 1   r=1
1 / 2  = 0   r=1

Integer: 11001
```

**Fractional part (0.375):**
```
0.375 * 2 = 0.75  -> 0
0.75 * 2  = 1.5   -> 1
0.5 * 2   = 1.0   -> 1

Fraction: .011
```

**Result:** (25.375)_10 = (11001.011)_2

### Example 3: Verification

Verify: (A5)_16 = (245)_8

**Solution:**

**Convert both to binary:**
```
(A5)_16:  A=1010, 5=0101 -> 10100101
(245)_8:  2=010, 4=100, 5=101 -> 010100101 = 10100101
```

Both equal (10100101)_2, so the conversion is **verified**.

---

## Practice Problems

1. Convert (275)_10 to binary, octal, and hexadecimal.

2. Convert (1101110.101)_2 to decimal.

3. Convert (7654)_8 to hexadecimal.

4. Convert (BEEF)_16 to decimal.

5. Find the binary representation of (0.7)_10 up to 6 binary places.

---

## Common Exam Questions

### Type 1: Direct Conversion
"Convert (xyz)_base1 to base2"

### Type 2: Arithmetic in Different Bases
"Add (101)_2 + (110)_2" or "Multiply (23)_8 * (5)_8"

### Type 3: Finding Unknown Base
"If (25)_r = (21)_10, find r"

**Solution:**
```
2*r + 5 = 21
2r = 16
r = 8
```

---

## Key Formulas and Tips

### Range of n-digit Numbers

| Base | Minimum | Maximum | Total Numbers |
|------|---------|---------|---------------|
| r | 0 | r^n - 1 | r^n |
| 2 (n bits) | 0 | 2^n - 1 | 2^n |
| 8 (n digits) | 0 | 8^n - 1 | 8^n |
| 16 (n digits) | 0 | 16^n - 1 | 16^n |

### Quick Mental Math

- **8 bits** can represent 0 to 255 (256 values)
- **16 bits** can represent 0 to 65,535
- **32 bits** can represent 0 to ~4.29 billion

### Memory Size Conversions

```
1 byte = 8 bits
1 KB = 2^10 bytes = 1024 bytes
1 MB = 2^20 bytes = 1,048,576 bytes
1 GB = 2^30 bytes
1 TB = 2^40 bytes
```

---

## Exam Tips

1. **Always verify** conversions by converting back to the original base
2. **Remember grouping**: 3 bits for octal, 4 bits for hexadecimal
3. **For fractions**, repeated multiplication may not terminate - know when to stop
4. **Memorize hex-binary table** - saves significant time
5. **Watch for leading zeros** - they may be significant in some contexts
6. **Common trap**: Confusing A-F in hexadecimal (A=10, not 1)
