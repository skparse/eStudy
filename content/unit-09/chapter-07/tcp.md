---
title: TCP (Transmission Control Protocol)
lastUpdated: 2024-01-15
---

# TCP (Transmission Control Protocol)

## Overview

**TCP** is a connection-oriented, reliable transport layer protocol.

| Feature | Description |
|---------|-------------|
| Connection | Connection-oriented |
| Reliability | ACKs, retransmission |
| Ordering | Guaranteed |
| Flow Control | Sliding window |
| Congestion Control | Yes |

---

## TCP Header

**Size**: 20-60 bytes

**Key Fields**:
- Source/Destination Port (16 bits each)
- Sequence Number (32 bits)
- Acknowledgment Number (32 bits)
- Flags: URG, ACK, PSH, RST, SYN, FIN
- Window (16 bits)

---

## Three-Way Handshake

```
Client --> SYN --> Server
Client <-- SYN-ACK <-- Server
Client --> ACK --> Server
```

---

## Connection Termination

```
Client --> FIN --> Server
Client <-- ACK <-- Server
Client <-- FIN <-- Server
Client --> ACK --> Server
```

---

## Flow Control

**Sliding Window**: Receiver advertises window size

**Nagle's Algorithm**: Buffer small segments

---

## Congestion Control

**Slow Start**: cwnd doubles each RTT (exponential)

**Congestion Avoidance**: cwnd increases by 1 MSS per RTT (linear)

**AIMD**: Additive Increase, Multiplicative Decrease

**On Timeout**: cwnd = 1 MSS, enter slow start

**On 3 Dup ACKs**: Fast Recovery

---

## TCP Timers

| Timer | Purpose |
|-------|---------|
| Retransmission | Retransmit unacked segments |
| Persistence | Prevent window=0 deadlock |
| Keep-Alive | Check connection alive |
| TIME-WAIT | Wait before port reuse |

---

## Common Ports

| Port | Service |
|------|---------|
| 80 | HTTP |
| 443 | HTTPS |
| 22 | SSH |
| 25 | SMTP |

---

## Previous Year Questions

> **UGC-NET 2023**: TCP handshake:
>
> **Answer**: **Three-way handshake**

> **GATE 2022**: TCP slow start cwnd growth:
>
> **Answer**: **Exponential**

---

*Add your own notes below:*
