---
title: Data Encoding
lastUpdated: 2024-01-15
---

# Data Encoding

## Overview

**Data encoding** is the process of converting digital or analog data into a signal suitable for transmission over a physical medium.

---

## Types of Encoding

| Conversion | Description | Example |
|------------|-------------|---------|
| Digital-to-Digital | Digital data to digital signal | NRZ, Manchester |
| Digital-to-Analog | Digital data to analog signal | ASK, FSK, PSK |
| Analog-to-Digital | Analog data to digital signal | PCM, Delta Modulation |
| Analog-to-Analog | Analog data to analog signal | AM, FM, PM |

---

## Digital-to-Digital Encoding

### Line Coding Schemes

**NRZ-L (Non-Return to Zero Level)**:
- 1 = Positive voltage
- 0 = Negative voltage

**NRZ-I (Non-Return to Zero Inverted)**:
- 1 = Transition at beginning
- 0 = No transition

**Manchester Encoding**:
- 1 = High-to-Low transition (mid-bit)
- 0 = Low-to-High transition (mid-bit)
- Self-clocking, no DC component

**Differential Manchester**:
- 0 = Transition at beginning
- 1 = No transition at beginning
- Always has transition at middle

**AMI (Alternate Mark Inversion)**:
- 0 = Zero voltage
- 1 = Alternating positive and negative

### Line Coding Comparison

| Scheme | Sync | DC Component | Bandwidth |
|--------|------|--------------|-----------|
| NRZ-L | Poor | Yes | Low |
| NRZ-I | Better | Yes | Low |
| Manchester | Excellent | No | High (2x) |
| AMI | Moderate | No | Low |

---

## Digital-to-Analog Modulation

### ASK (Amplitude Shift Keying)
- Vary amplitude of carrier wave
- Simple but susceptible to noise

### FSK (Frequency Shift Keying)
- Vary frequency of carrier wave
- Less susceptible to noise than ASK

### PSK (Phase Shift Keying)
- Vary phase of carrier wave
- BPSK: 2 phases (1 bit/symbol)
- QPSK: 4 phases (2 bits/symbol)

### QAM (Quadrature Amplitude Modulation)
- Combine ASK and PSK
- 16-QAM: 4 bits/symbol
- 64-QAM: 6 bits/symbol

---

## Important Formulas

**Bit Rate = Baud Rate x bits per symbol**

**Nyquist Bit Rate**: Max Rate = 2 x B x log2(L)

**Shannon Capacity**: C = B x log2(1 + SNR)

---

## Previous Year Questions

> **UGC-NET 2023**: In Manchester encoding, transition occurs at:
>
> **Answer**: **Middle of each bit period**

> **UGC-NET 2022**: Which encoding scheme has no DC component?
>
> **Answer**: **Manchester Encoding**

---

*Add your own notes below:*
