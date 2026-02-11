---
title: Medium Access Control (MAC)
lastUpdated: 2024-01-15
---

# Medium Access Control (MAC)

## Overview

**MAC protocols** determine how multiple devices share a common communication channel.

---

## Classification

| Type | Examples |
|------|----------|
| Random Access | ALOHA, CSMA, CSMA/CD, CSMA/CA |
| Controlled Access | Polling, Token Passing |
| Channelization | FDMA, TDMA, CDMA |

---

## Random Access Protocols

### ALOHA

**Pure ALOHA**: Transmit anytime, max throughput 18.4%

**Slotted ALOHA**: Transmit at slot boundaries, max throughput 36.8%

### CSMA (Carrier Sense Multiple Access)

Listen before transmitting.

**Types**:
- 1-Persistent: Transmit immediately when idle
- Non-Persistent: Wait random time if busy
- p-Persistent: Transmit with probability p

### CSMA/CD (Collision Detection)

- Listen while transmitting
- Stop if collision detected
- Binary Exponential Backoff
- **Used in**: Ethernet
- **Min Frame Size**: 64 bytes (Ethernet)

### CSMA/CA (Collision Avoidance)

- Avoid collisions before they happen
- **Used in**: Wi-Fi (802.11)
- **RTS/CTS**: Solves hidden terminal problem

---

## Controlled Access

### Token Passing

Only token holder can transmit.

**Advantages**: No collisions, guaranteed access

---

## Throughput Formulas

```
Pure ALOHA: S = G x e^(-2G), max 18.4%
Slotted ALOHA: S = G x e^(-G), max 36.8%
```

---

## IEEE 802 Standards

| Standard | Name | MAC |
|----------|------|-----|
| 802.3 | Ethernet | CSMA/CD |
| 802.5 | Token Ring | Token Passing |
| 802.11 | Wi-Fi | CSMA/CA |

---

## Previous Year Questions

> **UGC-NET 2023**: Maximum throughput of pure ALOHA:
>
> **Answer**: **18.4%**

> **GATE 2023**: CSMA/CD used in:
>
> **Answer**: **Ethernet (IEEE 802.3)**

---

*Add your own notes below:*
