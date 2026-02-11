---
title: Network Protocols
lastUpdated: 2024-01-15
---

# Network Layer Protocols

## Overview

Network layer protocols handle logical addressing, routing, and packet forwarding.

---

## IP (Internet Protocol)

**IPv4 Header Fields**:
- Version (4 bits)
- IHL (4 bits)
- TTL (8 bits)
- Protocol (8 bits): 1=ICMP, 6=TCP, 17=UDP
- Source/Destination Address (32 bits each)

---

## ICMP (Internet Control Message Protocol)

Error reporting and diagnostics.

| Type | Code | Description |
|------|------|-------------|
| 0 | 0 | Echo Reply |
| 3 | 0-3 | Destination Unreachable |
| 8 | 0 | Echo Request |
| 11 | 0 | TTL Exceeded |

**Ping**: Echo Request (8) / Echo Reply (0)

**Traceroute**: Uses TTL to discover path

---

## ARP (Address Resolution Protocol)

Maps IP to MAC address on local network.

**Process**: Broadcast request, unicast reply

---

## RARP (Reverse ARP)

Maps MAC to IP (replaced by DHCP).

---

## DHCP (Dynamic Host Configuration Protocol)

Automatically assigns IP addresses.

**DORA Process**:
1. Discover (broadcast)
2. Offer
3. Request (broadcast)
4. Acknowledge

**Ports**: Client 68, Server 67 (UDP)

---

## IGMP (Internet Group Management Protocol)

Manages multicast group membership.

---

## Protocol Comparison

| Protocol | Purpose | Transport |
|----------|---------|-----------|
| IP | Addressing | N/A |
| ICMP | Diagnostics | IP |
| ARP | IP to MAC | Direct |
| DHCP | IP assignment | UDP |

---

## Previous Year Questions

> **UGC-NET 2023**: IP to MAC mapping protocol:
>
> **Answer**: **ARP**

> **GATE 2022**: DHCP message order:
>
> **Answer**: **DORA**

---

*Add your own notes below:*
