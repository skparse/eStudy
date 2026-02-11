---
title: Network Security Protocols
lastUpdated: 2024-01-15
---

# Network Security Protocols

## Overview

Security protocols protect data during transmission.

---

## SSL/TLS

### Overview

TLS provides secure communication at transport layer.

| Feature | Description |
|---------|-------------|
| Layer | Transport |
| Port | 443 (HTTPS) |
| Functions | Encryption, Authentication, Integrity |

### TLS Versions

| Version | Status |
|---------|--------|
| SSL 3.0 | Deprecated |
| TLS 1.0/1.1 | Deprecated |
| TLS 1.2 | Widely used |
| TLS 1.3 | Recommended |

### TLS Handshake

1. ClientHello (cipher suites)
2. ServerHello (selected cipher)
3. Certificate (server's public key)
4. ClientKeyExchange (pre-master secret)
5. ChangeCipherSpec
6. Finished

---

## IPSec

### Overview

Security at network layer (IP level).

### IPSec Modes

| Mode | Description |
|------|-------------|
| Transport | Payload encrypted |
| Tunnel | Entire packet encrypted |

### IPSec Protocols

| Protocol | Function |
|----------|----------|
| AH | Authentication, integrity |
| ESP | Confidentiality, integrity, auth |
| IKE | Key exchange (port 500) |

---

## Firewalls

### Types

| Type | Layer | Function |
|------|-------|----------|
| Packet Filter | 3-4 | Basic filtering |
| Stateful | 3-4 | Connection tracking |
| Application Gateway | 7 | Deep inspection |
| NGFW | All | Comprehensive |

### DMZ

Demilitarized Zone separates public servers from internal network.

---

## VPN (Virtual Private Network)

### Types

| Type | Description |
|------|-------------|
| Site-to-Site | Connect networks |
| Remote Access | Connect individuals |

### VPN Protocols

| Protocol | Port | Use |
|----------|------|-----|
| IPSec | 500, 4500 | Site-to-site |
| OpenVPN | 1194 | Remote access |
| WireGuard | 51820 | Modern VPN |

---

## SSH (Secure Shell)

| Feature | Description |
|---------|-------------|
| Port | 22 |
| Functions | Remote login, file transfer, tunneling |
| Authentication | Password, Public key |

---

## Kerberos

Network authentication using symmetric key cryptography.

**Components**: KDC (AS + TGS), Tickets (TGT, Service)

**Process**:
1. Auth Request to AS
2. Receive TGT
3. Request service ticket from TGS
4. Access service with ticket

---

## Previous Year Questions

> **UGC-NET 2023**: TLS operates at:
>
> **Answer**: **Transport Layer**

> **GATE 2022**: IPSec ESP provides:
>
> **Answer**: **Confidentiality, Integrity, Authentication**

> **UGC-NET 2022**: SSH port:
>
> **Answer**: **22**

---

*Add your own notes below:*
