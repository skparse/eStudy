---
title: Flow Control
lastUpdated: 2024-01-15
---

# Flow Control

## Overview

**Flow control** manages the rate of data transmission to prevent buffer overflow at the receiver.

---

## Flow Control Protocols

### 1. Stop-and-Wait

Send one frame, wait for ACK, then send next.

**Efficiency**: 1 / (1 + 2a) where a = Tp/Tt

**Problem**: Very inefficient for high latency

### 2. Sliding Window

Send multiple frames using window of outstanding frames.

**Efficiency**: W / (1 + 2a) for W < (1+2a)

---

## ARQ Protocols

### Go-Back-N ARQ

- Retransmit all frames from error onwards
- Window Size: W = 2^n - 1
- Cumulative ACK

### Selective Repeat ARQ

- Only retransmit errored frames
- Window Size: W <= 2^(n-1)
- Individual ACK

---

## Comparison

| Feature | Stop-Wait | Go-Back-N | Selective Repeat |
|---------|-----------|-----------|------------------|
| Sender Window | 1 | 2^n - 1 | 2^(n-1) |
| Receiver Window | 1 | 1 | 2^(n-1) |
| Efficiency | Low | Medium | High |
| Complexity | Simple | Medium | Complex |

---

## Piggybacking

Attach ACK to outgoing data frame in bidirectional communication.

---

## Previous Year Questions

> **UGC-NET 2023**: Go-Back-N with 4-bit sequence, max window:
>
> **Answer**: **15** (2^4 - 1)

> **GATE 2023**: Selective Repeat with 3-bit sequence, max window:
>
> **Answer**: **4** (2^(3-1))

---

*Add your own notes below:*
