---
title: Multiplexing
lastUpdated: 2024-01-15
---

# Multiplexing

## Overview

**Multiplexing** is a technique that allows multiple signals to share a single communication channel.

---

## Types of Multiplexing

| Type | Method | Example |
|------|--------|---------|
| FDM | Frequency bands | Radio stations |
| TDM | Time slots | Digital telephone |
| WDM | Light wavelengths | Fiber optic |
| CDMA | Unique codes | Cellular |

---

## Frequency Division Multiplexing (FDM)

Each signal modulated to different carrier frequency, all transmitted simultaneously.

**Bandwidth**: Total BW = n x (Channel BW + Guard Band)

---

## Time Division Multiplexing (TDM)

### Synchronous TDM
- Fixed time slots allocated
- T1: 24 channels x 8 bits + 1 framing = 193 bits/frame
- T1 rate: 1.544 Mbps

### Statistical TDM
- Dynamic allocation
- More efficient, no empty slots

### Digital Hierarchy

| Level | North America | Speed |
|-------|---------------|-------|
| DS1 | T1 | 1.544 Mbps |
| DS3 | T3 | 44.736 Mbps |

---

## Wavelength Division Multiplexing (WDM)

FDM for fiber optics using different wavelengths.

| Type | Spacing | Channels |
|------|---------|----------|
| CWDM | 20 nm | 18 |
| DWDM | 0.8 nm | 80+ |

---

## Code Division Multiple Access (CDMA)

Each sender assigned unique orthogonal code.

**Property**: Any two codes multiplied = 0 (orthogonal)

---

## Previous Year Questions

> **UGC-NET 2023**: T1 line has how many voice channels?
>
> **Answer**: **24 channels**

> **UGC-NET 2022**: Which multiplexing is used in optical fiber?
>
> **Answer**: **WDM**

---

*Add your own notes below:*
