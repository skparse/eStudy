---
title: Error Detection and Correction
lastUpdated: 2024-01-15
---

# Error Detection and Correction

## Overview

**Error detection** identifies corrupted data, while **error correction** recovers the original data.

---

## Types of Errors

| Type | Description |
|------|-------------|
| Single-Bit | One bit altered |
| Burst | Multiple consecutive bits altered |

---

## Error Detection Techniques

### 1. Parity Check

**Simple Parity (VRC)**: Add one bit to make 1s even or odd

**Limitations**: Cannot detect even number of errors

**Two-Dimensional Parity (LRC)**: Row and column parity
- Can detect and correct single-bit errors

### 2. Checksum

Add all data units, send complement as checksum.
**Used in**: IP, TCP, UDP headers

### 3. CRC (Cyclic Redundancy Check)

Most powerful using polynomial division.

**Standard Polynomials**:
| Name | Used In |
|------|---------|
| CRC-16 | USB, HDLC |
| CRC-32 | Ethernet, ZIP |

**Detection**: All single-bit, double-bit, odd-number bit errors

---

## Error Correction - Hamming Code

**Hamming Distance**: Minimum bits different between valid codewords

**Number of parity bits**: 2^r >= m + r + 1

**Parity positions**: Powers of 2 (1, 2, 4, 8...)

### Example
Data: 1011 (4 bits) needs r=3 parity bits
Position: P1 P2 D1 P4 D2 D3 D4

---

## Comparison

| Method | Detection | Correction | Overhead |
|--------|-----------|------------|----------|
| Parity | 1-bit | No | 1 bit |
| CRC | Most errors | No | Fixed |
| Hamming | 2-bit | 1-bit | log2(n) |

---

## Previous Year Questions

> **UGC-NET 2023**: CRC stands for:
>
> **Answer**: **Cyclic Redundancy Check**

> **GATE 2023**: Minimum Hamming distance to correct 1 error:
>
> **Answer**: **3**

---

*Add your own notes below:*
