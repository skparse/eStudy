---
title: IP Addressing
lastUpdated: 2024-01-15
---

# IP Addressing

## Overview

An **IP address** is a unique numerical identifier for every device on a network.

---

## IPv4 Addressing

**32 bits** in dotted decimal notation (e.g., 192.168.1.1)

### Classes

| Class | First Bits | Range | Default Mask |
|-------|------------|-------|--------------|
| A | 0xxxxxxx | 1-126 | 255.0.0.0 |
| B | 10xxxxxx | 128-191 | 255.255.0.0 |
| C | 110xxxxx | 192-223 | 255.255.255.0 |
| D | 1110xxxx | 224-239 | Multicast |
| E | 1111xxxx | 240-255 | Reserved |

### Private IP Addresses (RFC 1918)

| Class | Range |
|-------|-------|
| A | 10.0.0.0/8 |
| B | 172.16.0.0/12 |
| C | 192.168.0.0/16 |

---

## Subnetting

**Formula**:
- Subnets = 2^n (n = borrowed bits)
- Hosts = 2^h - 2 (h = host bits)

### CIDR Notation

| CIDR | Mask | Hosts |
|------|------|-------|
| /24 | 255.255.255.0 | 254 |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |

---

## IPv6 Addressing

**128 bits** in hexadecimal with colons

### IPv6 Types

| Type | Prefix | Description |
|------|--------|-------------|
| Global Unicast | 2000::/3 | Internet routable |
| Link-Local | fe80::/10 | Single link |
| Loopback | ::1 | Localhost |

---

## NAT (Network Address Translation)

Translates private IPs to public IPs.

**PAT**: Many-to-one using ports

---

## Previous Year Questions

> **UGC-NET 2023**: Class B hosts per network:
>
> **Answer**: **65,534** (2^16 - 2)

> **UGC-NET 2021**: IPv6 address length:
>
> **Answer**: **128 bits**

---

*Add your own notes below:*
