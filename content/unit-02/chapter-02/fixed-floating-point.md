---
title: "Fixed and Floating Point Representation"
lastUpdated: "2026-02-10"
---

# Fixed and Floating Point Representation

Computers need to represent both integers and real numbers. Fixed-point representation offers simplicity while floating-point provides greater range and precision for scientific computations.

---

## Fixed-Point Representation

### Concept

In fixed-point representation, the **binary point** (radix point) is at a fixed position, predetermined by the system.

```
Fixed-Point Format (8-bit example):
+---+---+---+---+---+---+---+---+
| I | I | I | I | F | F | F | F |
+---+---+---+---+---+---+---+---+
        ^           ^
    Integer      Fraction
     (4 bits)    (4 bits)

Binary point implied between bit 3 and bit 4
```

### Types of Fixed-Point

**Integer (No fraction bits):**
```
All bits for integer, binary point at rightmost position
Range: 0 to 2^n - 1 (unsigned)
```

**Fraction only (No integer bits):**
```
All bits for fraction, binary point at leftmost position
Range: 0 to 1 - 2^(-n) (unsigned)
```

**Mixed (Both integer and fraction):**
```
Binary point at fixed position in the middle
Format: Qi.f where i = integer bits, f = fraction bits
```

### Q-Format Notation

**Q notation** specifies the fixed-point format:
- **Qm.n** = m integer bits, n fraction bits (signed)
- **UQm.n** = m integer bits, n fraction bits (unsigned)

**Example: Q3.4 (signed, 8 bits total)**
```
1 sign bit + 3 integer bits + 4 fraction bits

Range: -8 to +7.9375
Resolution: 2^(-4) = 0.0625
```

### Fixed-Point Arithmetic

**Addition/Subtraction:** Align binary points (automatic if same format)

**Multiplication:** Result has double the fraction bits
```
Q3.4 * Q3.4 = Q6.8 (needs normalization)
```

### Advantages and Disadvantages

**Advantages:**
- Simple hardware implementation
- Fast operations
- Deterministic timing

**Disadvantages:**
- Limited range
- Fixed precision
- Programmer must manage scaling

---

## Floating-Point Representation

### Concept

Floating-point separates the number into:
- **Sign (S):** Positive or negative
- **Mantissa (M):** Significant digits (also called significand)
- **Exponent (E):** Position of binary point

```
Value = (-1)^S * M * 2^E
```

### Scientific Notation Analogy

```
Decimal: 6.022 * 10^23
         ^      ^  ^
    Mantissa  Base Exponent

Binary:  1.101 * 2^5
         ^      ^  ^
    Mantissa  Base Exponent
```

### General Floating-Point Format

```
+---+---------------+---------------------------+
| S |   Exponent    |        Mantissa           |
+---+---------------+---------------------------+
 1 bit   e bits            m bits
```

---

## IEEE 754 Standard

### Overview

The **IEEE 754** standard defines formats for floating-point arithmetic, ensuring portability across systems.

### Single Precision (32-bit)

```
+---+----------+---------------------------+
| S | Exponent |        Mantissa           |
+---+----------+---------------------------+
  1     8 bits          23 bits

Total: 32 bits
```

| Component | Bits | Purpose |
|-----------|------|---------|
| Sign | 1 | 0 = positive, 1 = negative |
| Exponent | 8 | Biased exponent (bias = 127) |
| Mantissa | 23 | Fractional part (implied 1.xxx) |

### Double Precision (64-bit)

```
+---+-------------+----------------------------------------+
| S |  Exponent   |              Mantissa                  |
+---+-------------+----------------------------------------+
  1    11 bits                  52 bits

Total: 64 bits
```

| Component | Bits | Purpose |
|-----------|------|---------|
| Sign | 1 | 0 = positive, 1 = negative |
| Exponent | 11 | Biased exponent (bias = 1023) |
| Mantissa | 52 | Fractional part (implied 1.xxx) |

### Comparison of IEEE 754 Formats

| Property | Single (32-bit) | Double (64-bit) |
|----------|-----------------|-----------------|
| Sign bits | 1 | 1 |
| Exponent bits | 8 | 11 |
| Mantissa bits | 23 | 52 |
| Bias | 127 | 1023 |
| Max exponent | 127 | 1023 |
| Min exponent | -126 | -1022 |
| Precision | ~7 decimal digits | ~15-16 decimal digits |
| Range | ~10^-38 to ~10^38 | ~10^-308 to ~10^308 |

---

## Normalization

### Concept

A floating-point number is **normalized** when the mantissa has exactly one non-zero digit before the binary point.

```
Normalized form: 1.xxxxx * 2^e
```

### Hidden Bit (Implicit Leading 1)

Since normalized numbers always have 1 before the point, IEEE 754 doesn't store it!

```
Stored mantissa: .10110...
Actual value:   1.10110...
                ^
            Hidden bit (not stored)
```

This gives one extra bit of precision for free.

### Normalization Process

**Example:** Normalize 0.00101101

```
0.00101101 = 1.01101 * 2^(-3)
             ^
         Move point 3 positions right

Exponent = -3
Mantissa = .01101 (hidden 1 not stored)
```

---

## Biased Exponent

### Why Use Bias?

- Allows easy comparison of floating-point numbers
- Makes exponent always positive (simplifies hardware)
- Enables sorting as unsigned integers

### Calculating Biased Exponent

```
Stored Exponent = Actual Exponent + Bias

For single precision (bias = 127):
Actual Exponent | Stored Exponent
     -126       |       1
       0        |      127
      +127      |      254
```

### Example

Represent actual exponent -5 in single precision:
```
Stored exponent = -5 + 127 = 122 = 01111010 (binary)
```

---

## Special Values in IEEE 754

### Zero

```
Exponent = 0, Mantissa = 0
+0: Sign = 0, Exp = 00000000, Mantissa = 00...0
-0: Sign = 1, Exp = 00000000, Mantissa = 00...0
```

### Infinity

```
Exponent = all 1s, Mantissa = 0
+Infinity: Sign = 0, Exp = 11111111, Mantissa = 00...0
-Infinity: Sign = 1, Exp = 11111111, Mantissa = 00...0
```

### NaN (Not a Number)

```
Exponent = all 1s, Mantissa != 0

Examples: 0/0, infinity - infinity, sqrt(-1)
```

### Denormalized Numbers

```
Exponent = 0, Mantissa != 0

Used for very small numbers (gradual underflow)
No hidden bit assumed (mantissa is 0.xxx)
```

### Summary Table

| Exponent | Mantissa | Value |
|----------|----------|-------|
| 0 | 0 | Zero (+0 or -0) |
| 0 | Non-zero | Denormalized number |
| 1 to 254 | Any | Normalized number |
| 255 | 0 | Infinity |
| 255 | Non-zero | NaN |

---

## Converting Decimal to IEEE 754

### Step-by-Step Process

1. Convert to binary
2. Normalize
3. Calculate biased exponent
4. Assemble the representation

### Example: Convert -13.625 to IEEE 754 Single Precision

**Step 1: Determine sign**
```
Negative number -> Sign bit = 1
```

**Step 2: Convert magnitude to binary**
```
13 = 1101
0.625 = 0.101 (0.625 * 2 = 1.25; 0.25 * 2 = 0.5; 0.5 * 2 = 1.0)
13.625 = 1101.101
```

**Step 3: Normalize**
```
1101.101 = 1.101101 * 2^3
```

**Step 4: Calculate biased exponent**
```
Actual exponent = 3
Biased exponent = 3 + 127 = 130 = 10000010
```

**Step 5: Extract mantissa**
```
1.101101 -> Store: 10110100000000000000000 (23 bits)
  ^hidden       ^stored
```

**Step 6: Assemble**
```
Sign:     1
Exponent: 10000010
Mantissa: 10110100000000000000000

Result: 1 10000010 10110100000000000000000
Hex: C15A0000
```

---

## Converting IEEE 754 to Decimal

### Example: Convert 0 10000100 01100000000000000000000

**Step 1: Extract components**
```
Sign = 0 (positive)
Exponent = 10000100 = 132
Mantissa = 01100000000000000000000
```

**Step 2: Calculate actual exponent**
```
Actual exponent = 132 - 127 = 5
```

**Step 3: Construct mantissa with hidden bit**
```
1.011 (hidden 1 + stored mantissa)
```

**Step 4: Calculate value**
```
Value = 1.011 * 2^5
      = 10110.0
      = 16 + 4 + 2
      = 22

Result: +22.0
```

---

## Floating-Point Arithmetic

### Addition/Subtraction Algorithm

1. **Align exponents** (shift smaller mantissa right)
2. **Add/subtract mantissas**
3. **Normalize result**
4. **Round if necessary**

### Example: Add 1.5 + 0.125

```
1.5   = 1.1 * 2^0
0.125 = 1.0 * 2^(-3)

Step 1: Align exponents (use larger, 2^0)
1.1 * 2^0
0.001 * 2^0 (shifted right by 3)

Step 2: Add mantissas
  1.100
+ 0.001
-------
  1.101

Step 3: Already normalized
Result: 1.101 * 2^0 = 1.625
```

### Multiplication Algorithm

1. **Add exponents** (subtract bias once)
2. **Multiply mantissas**
3. **Normalize result**
4. **Determine sign** (XOR of signs)

### Division Algorithm

1. **Subtract exponents** (add bias once)
2. **Divide mantissas**
3. **Normalize result**
4. **Determine sign** (XOR of signs)

---

## Rounding Modes

### IEEE 754 Rounding Modes

| Mode | Description |
|------|-------------|
| Round to Nearest Even | Default; rounds to nearest, ties to even |
| Round toward Zero | Truncation |
| Round toward +Infinity | Ceiling |
| Round toward -Infinity | Floor |

### Round to Nearest Even Example

```
Value to round (3 bits): 1.101|1 (guard bit = 1)

If guard bit is 1 and remaining bits non-zero: Round up
If guard bit is 1 and remaining bits zero: Round to even

1.101|1000 -> 1.110 (round to even, result is even)
1.100|1000 -> 1.100 (round to even, result is even)
```

---

## Precision and Accuracy Issues

### Representation Error

Not all decimal fractions can be exactly represented in binary.

```
0.1 (decimal) = 0.0001100110011... (binary, repeating)

This causes cumulative errors in calculations!
```

### Machine Epsilon

The smallest value e such that 1 + e != 1

```
Single precision: ~1.19 * 10^(-7)
Double precision: ~2.22 * 10^(-16)
```

### Common Issues

1. **Catastrophic cancellation:** Loss of precision when subtracting nearly equal numbers
2. **Absorption:** Adding small number to large number may have no effect
3. **Order sensitivity:** (a + b) + c may != a + (b + c)

---

## Solved Examples

### Example 1: IEEE 754 Conversion

Convert 0.375 to IEEE 754 single precision.

**Solution:**

```
0.375 in binary:
0.375 * 2 = 0.75 -> 0
0.75 * 2 = 1.5 -> 1
0.5 * 2 = 1.0 -> 1
0.375 = 0.011

Normalize: 1.1 * 2^(-2)

Sign = 0 (positive)
Exponent = -2 + 127 = 125 = 01111101
Mantissa = 10000000000000000000000

Result: 0 01111101 10000000000000000000000
```

### Example 2: Range Calculation

What is the smallest positive normalized number in single precision?

**Solution:**

```
Smallest exponent = 1 (biased), actual = 1 - 127 = -126
Smallest mantissa = 1.0 (just the hidden bit)

Minimum = 1.0 * 2^(-126)
        = 2^(-126)
        ~ 1.175 * 10^(-38)
```

### Example 3: Overflow and Underflow

Identify if 2^130 causes overflow in single precision.

**Solution:**

```
Maximum exponent in single precision = 127

2^130 requires exponent = 130
130 > 127, so OVERFLOW occurs

Result would be +Infinity
```

---

## Practice Problems

1. Convert -25.75 to IEEE 754 single precision format.

2. What decimal number does this single precision represent?
   `0 10000011 10100000000000000000000`

3. Perform 2.5 + 0.25 using floating-point addition algorithm.

4. What is the range of double precision floating-point numbers?

5. Why can't 0.1 be exactly represented in binary floating-point?

---

## Key Formulas Summary

### IEEE 754 Value Formula

```
Normalized: (-1)^S * 1.M * 2^(E-Bias)
Denormalized: (-1)^S * 0.M * 2^(1-Bias)
```

### Precision Characteristics

| Format | Mantissa Bits | Decimal Digits |
|--------|---------------|----------------|
| Single | 23 | ~7 |
| Double | 52 | ~15-16 |

### Exponent Range

| Format | Bias | Actual Range |
|--------|------|--------------|
| Single | 127 | -126 to +127 |
| Double | 1023 | -1022 to +1023 |

---

## Exam Tips

1. **Memorize the IEEE 754 format:** Sign (1), Exponent (8/11), Mantissa (23/52)
2. **Remember the bias:** 127 for single, 1023 for double
3. **Don't forget the hidden bit** when converting to decimal
4. **Special values:** Know zero, infinity, NaN, and denormalized conditions
5. **Watch for normalization:** Move binary point so one digit before point
6. **Common trap:** Forgetting to add bias to exponent or subtract when converting back
7. **Precision limits:** Know approximate decimal digit precision (7 for single, 15-16 for double)
