---
title: UDP (User Datagram Protocol)
lastUpdated: 2024-01-15
---

# UDP (User Datagram Protocol)

## Overview

**UDP** is a connectionless, unreliable transport layer protocol.

| Feature | Description |
|---------|-------------|
| Connection | Connectionless |
| Reliability | Unreliable |
| Ordering | Not guaranteed |
| Flow Control | None |
| Header Size | 8 bytes |

---

## UDP Header

**Fixed 8 bytes**:
- Source Port (16 bits)
- Destination Port (16 bits)
- Length (16 bits)
- Checksum (16 bits)

**Max Data**: 65,507 bytes

---

## UDP Applications

| Application | Why UDP |
|-------------|---------|
| DNS | Simple query-response |
| VoIP | Real-time, loss tolerable |
| Gaming | Low latency critical |
| Streaming | Continuous, no retransmit |
| DHCP | Discovery phase |

---

## UDP vs TCP

| Feature | TCP | UDP |
|---------|-----|-----|
| Connection | Yes | No |
| Reliability | Yes | No |
| Ordering | Yes | No |
| Header | 20-60 B | 8 B |
| Speed | Slower | Faster |

---

## Common UDP Ports

| Port | Service |
|------|---------|
| 53 | DNS |
| 67/68 | DHCP |
| 69 | TFTP |
| 123 | NTP |
| 161 | SNMP |

---

## QUIC Protocol

UDP-based protocol for HTTP/3.
- 0-RTT connection
- Built-in encryption
- Connection migration

---

## Previous Year Questions

> **UGC-NET 2023**: UDP header size:
>
> **Answer**: **8 bytes**

> **GATE 2023**: DNS uses:
>
> **Answer**: **UDP** (port 53)

---

*Add your own notes below:*
