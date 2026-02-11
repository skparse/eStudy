---
title: GSM Architecture
lastUpdated: 2024-01-15
---

# GSM Architecture

## Overview

**GSM (Global System for Mobile Communications)** is a 2G digital cellular standard.

---

## GSM Network Architecture

```
+--------+     +-------+     +-------+     +------+
| Mobile |<--->|  BTS  |<--->|  BSC  |<--->|  MSC |
| Station|     +-------+     +-------+     +------+
+--------+          |             |            |
                    |             |            |
                +-------+     +-------+    +------+
                |  BTS  |     |  BSC  |    | VLR  |
                +-------+     +-------+    +------+

                          BSS              NSS
```

---

## GSM Components

### Mobile Station (MS)

| Component | Function |
|-----------|----------|
| ME (Mobile Equipment) | Handset |
| SIM (Subscriber Identity Module) | User identity, security |
| IMEI | Equipment identifier |
| IMSI | Subscriber identifier |

### Base Station Subsystem (BSS)

| Component | Function |
|-----------|----------|
| BTS (Base Transceiver Station) | Radio interface |
| BSC (Base Station Controller) | Manages multiple BTS, handover |

### Network Switching Subsystem (NSS)

| Component | Function |
|-----------|----------|
| MSC (Mobile Switching Center) | Call routing, switching |
| HLR (Home Location Register) | Permanent subscriber database |
| VLR (Visitor Location Register) | Temporary subscriber info |
| AuC (Authentication Center) | Security, encryption keys |
| EIR (Equipment Identity Register) | IMEI database |

---

## GSM Identifiers

| Identifier | Description |
|------------|-------------|
| IMSI | International Mobile Subscriber Identity |
| IMEI | International Mobile Equipment Identity |
| MSISDN | Mobile phone number |
| TMSI | Temporary Mobile Subscriber Identity |
| LAI | Location Area Identity |

---

## GSM Channels

### Logical Channels

| Type | Channel | Function |
|------|---------|----------|
| Traffic | TCH | Voice/data |
| Control | BCCH | Broadcast information |
| Control | CCCH | Common signaling |
| Control | DCCH | Dedicated signaling |

### Physical Channels

- **TDMA**: 8 time slots per carrier
- **FDMA**: Multiple frequency channels
- **Frame**: 4.615 ms duration

---

## GSM Frequency Bands

| Band | Uplink | Downlink |
|------|--------|----------|
| GSM 900 | 890-915 MHz | 935-960 MHz |
| GSM 1800 | 1710-1785 MHz | 1805-1880 MHz |
| GSM 1900 | 1850-1910 MHz | 1930-1990 MHz |

---

## GSM Services

### Bearer Services
- Data transfer: 9.6 Kbps
- Fax transmission
- SMS: 160 characters

### Teleservices
- Voice calls
- Emergency calls
- SMS

### Supplementary Services
- Call forwarding
- Call waiting
- Caller ID

---

## GSM Security

### Authentication

```
MS --> RAND --> MS
MS <-- RAND <-- Network (from AuC)
MS calculates SRES using Ki and A3 algorithm
MS --> SRES --> Network
Network verifies SRES
```

### Encryption

- A5/1, A5/2, A5/3 algorithms
- Kc = encryption key
- Air interface encryption

---

## Handover in GSM

| Type | Description |
|------|-------------|
| Intra-cell | Same cell, different slot |
| Intra-BSC | Same BSC, different BTS |
| Inter-BSC | Different BSC, same MSC |
| Inter-MSC | Different MSC |

---

## GSM Evolution

| Generation | Technology | Speed |
|------------|------------|-------|
| 2G | GSM | 9.6 Kbps |
| 2.5G | GPRS | 171 Kbps |
| 2.75G | EDGE | 384 Kbps |
| 3G | UMTS | 2 Mbps |

---

## Previous Year Questions

> **UGC-NET 2023**: GSM is which generation technology?
>
> **Answer**: **2G (Second Generation)**

> **GATE 2023**: HLR stores:
>
> **Answer**: **Permanent subscriber information**

> **UGC-NET 2022**: SIM card stores:
>
> **Answer**: **IMSI, Ki (authentication key), subscriber data**

---

*Add your own notes below:*
