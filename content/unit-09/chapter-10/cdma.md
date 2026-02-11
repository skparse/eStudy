---
title: CDMA
lastUpdated: 2024-01-15
---

# CDMA (Code Division Multiple Access)

## Overview

**CDMA** is a spread spectrum technology where each user is assigned a unique code.

```
All users transmit simultaneously on same frequency
Each user identified by unique spreading code
```

---

## CDMA Principles

### Spread Spectrum

| Technique | Description |
|-----------|-------------|
| DSSS | Direct Sequence Spread Spectrum |
| FHSS | Frequency Hopping Spread Spectrum |

### Spreading Process

```
Data bit (1):     [  1  ]
Spreading code:   [1 0 1 1 0 1]  (Chip sequence)
Spread signal:    [1 0 1 1 0 1]

Data bit (0):     [  0  ]
Spreading code:   [1 0 1 1 0 1]
Spread signal:    [0 1 0 0 1 0]  (Inverted)
```

---

## CDMA Key Concepts

### Processing Gain

```
Processing Gain = Chip Rate / Data Rate
                = Bandwidth Spread / Original Bandwidth

Example:
Chip rate: 1.2288 Mcps
Data rate: 9.6 Kbps
Gain = 1.2288M / 9600 = 128 = 21 dB
```

### Near-Far Problem

```
Problem:
Strong signal from nearby user drowns weak signal from distant user

     Near User                Far User
     (Strong)                 (Weak)
        |                        |
        v                        v
    +------+                +------+
    | #### |                |  ..  |
    +------+                +------+
           \               /
            \   Base     /
             \  Station /
              +--------+

Solution: Power control
- Mobile adjusts power based on distance
- Target: All signals arrive at equal power
```

---

## IS-95 (cdmaOne)

| Feature | Description |
|---------|-------------|
| Standard | First commercial CDMA |
| Chip Rate | 1.2288 Mcps |
| Channel BW | 1.25 MHz |
| Voice Codec | QCELP (8 Kbps) |
| Data Rate | 14.4 Kbps |

---

## CDMA2000

### Evolution

| Standard | Data Rate |
|----------|-----------|
| CDMA2000 1x | 153 Kbps |
| CDMA2000 1xEV-DO | 2.4 Mbps |
| CDMA2000 1xEV-DV | 3.1 Mbps |

---

## W-CDMA (UMTS)

| Feature | Description |
|---------|-------------|
| Chip Rate | 3.84 Mcps |
| Channel BW | 5 MHz |
| Data Rate | Up to 2 Mbps |
| Standard | 3G UMTS |

---

## CDMA vs GSM

| Feature | CDMA | GSM |
|---------|------|-----|
| Access | Code division | Time division |
| Frequency Reuse | 1 (same freq everywhere) | 1/7 to 1/3 |
| Capacity | Higher | Lower |
| Soft Handoff | Yes | No (hard handoff) |
| SIM Card | No (phone-based) | Yes |
| Global Usage | Limited | Widespread |

---

## Soft Handoff

```
CDMA Soft Handoff:
Mobile connected to multiple base stations simultaneously

        BS1         BS2
         \         /
          \       /
           Mobile
          /       \
         /         \
        BS3         BS4

Mobile receives signals from all BS
Combines for better quality
Seamless transition
```

---

## CDMA Channels

### Forward Link (Base to Mobile)

| Channel | Function |
|---------|----------|
| Pilot | Synchronization, timing |
| Sync | System parameters |
| Paging | Alerts, messages |
| Traffic | Voice/data |

### Reverse Link (Mobile to Base)

| Channel | Function |
|---------|----------|
| Access | Initial communication |
| Traffic | Voice/data |

---

## Orthogonal Codes (Walsh Codes)

```
4-User Walsh Matrix:

     W0  W1  W2  W3
U1 [ 1   1   1   1 ]
U2 [ 1  -1   1  -1 ]
U3 [ 1   1  -1  -1 ]
U4 [ 1  -1  -1   1 ]

Property: Wi * Wj = 0 (for i != j)
```

---

## CDMA Advantages

- Higher capacity than TDMA/FDMA
- Soft handoff (no dropped calls)
- Natural frequency reuse (factor 1)
- Robust against multipath fading
- Enhanced privacy

## CDMA Disadvantages

- Complex power control required
- Near-far problem
- Self-interference limits capacity
- Not globally adopted like GSM

---

## Previous Year Questions

> **UGC-NET 2023**: CDMA uses which technique?
>
> **Answer**: **Spread Spectrum (DSSS)**

> **GATE 2023**: Near-far problem is associated with:
>
> **Answer**: **CDMA**

> **UGC-NET 2022**: CDMA property of codes:
>
> **Answer**: **Orthogonal** (inner product = 0)

---

*Add your own notes below:*
