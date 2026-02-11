---
title: OSI Model
lastUpdated: 2024-01-15
---

# OSI Reference Model

## Overview

The **Open Systems Interconnection (OSI)** model is a conceptual framework that standardizes network communication into **7 layers**.

> **Mnemonic**: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way
> (Physical, Data Link, Network, Transport, Session, Presentation, Application)

---

## The 7 Layers

| Layer | Name | PDU | Function |
|-------|------|-----|----------|
| 7 | Application | Data | User interface, network services |
| 6 | Presentation | Data | Data formatting, encryption |
| 5 | Session | Data | Session management |
| 4 | Transport | Segment | End-to-end delivery, reliability |
| 3 | Network | Packet | Routing, logical addressing |
| 2 | Data Link | Frame | Physical addressing, error detection |
| 1 | Physical | Bits | Physical transmission |

---

## Layer Details

### Layer 1: Physical Layer

**Function**: Transmits raw bits over physical medium

**Responsibilities**:
- Bit synchronization
- Transmission mode (simplex, half-duplex, full-duplex)
- Physical topology
- Line configuration

**Devices**: Hub, Repeater, Modem, Cables

**Protocols**: RS-232, DSL, Ethernet physical layer

---

### Layer 2: Data Link Layer

**Function**: Node-to-node delivery, error detection

**Sub-layers**:
- **LLC** (Logical Link Control) - Flow control, error control
- **MAC** (Media Access Control) - Physical addressing

**Responsibilities**:
- Framing
- Physical addressing (MAC address)
- Error detection (CRC)
- Flow control
- Access control

**Devices**: Switch, Bridge, NIC

**Protocols**: Ethernet, PPP, HDLC, Frame Relay

---

### Layer 3: Network Layer

**Function**: Routing and logical addressing

**Responsibilities**:
- Logical addressing (IP addresses)
- Routing
- Packet forwarding
- Fragmentation and reassembly

**Devices**: Router, Layer 3 Switch

**Protocols**: IP, ICMP, IGMP, IPSec, RIP, OSPF

---

### Layer 4: Transport Layer

**Function**: End-to-end delivery, reliability

**Responsibilities**:
- Segmentation and reassembly
- Port addressing
- Flow control
- Error control
- Connection management

**Protocols**: TCP, UDP, SCTP

**Key Concepts**:
| TCP | UDP |
|-----|-----|
| Connection-oriented | Connectionless |
| Reliable | Unreliable |
| Slow | Fast |
| HTTP, FTP, SMTP | DNS, DHCP, VoIP |

---

### Layer 5: Session Layer

**Function**: Manages sessions between applications

**Responsibilities**:
- Session establishment, maintenance, termination
- Dialog control
- Synchronization (checkpoints)

**Protocols**: NetBIOS, RPC, PPTP

---

### Layer 6: Presentation Layer

**Function**: Data translation and formatting

**Responsibilities**:
- Data translation (ASCII - EBCDIC)
- Encryption/Decryption
- Compression

**Protocols**: SSL/TLS (encryption), JPEG, MPEG, GIF

---

### Layer 7: Application Layer

**Function**: Interface for network services

**Responsibilities**:
- Provide user interface
- Network services (email, file transfer, web)

**Protocols**: HTTP, FTP, SMTP, DNS, SNMP, Telnet, SSH

---

## Encapsulation

```
Application    ->  Data
Presentation   ->  Data
Session        ->  Data
Transport      ->  Segment (Header + Data)
Network        ->  Packet (Header + Segment)
Data Link      ->  Frame (Header + Packet + Trailer)
Physical       ->  Bits
```

---

## OSI vs TCP/IP Model

| OSI Model | TCP/IP Model |
|-----------|--------------|
| 7 layers | 4 layers |
| Theoretical | Practical |
| Protocol independent | Based on standard protocols |
| Layer 5,6,7 separate | Combined as Application |
| Network layer connectionless | Internet layer connectionless |

---

## Important Points

> Each layer provides services to the layer above and receives services from the layer below.

> **Peer-to-peer communication**: Same layer entities communicate using protocols.

> **Vertical communication**: Adjacent layers communicate via interfaces.

---

## Previous Year Questions

> **UGC-NET 2023**: Which layer is responsible for routing?
>
> **Answer**: **Network Layer (Layer 3)**

> **UGC-NET 2022**: The Data Link layer is divided into which two sublayers?
>
> **Answer**: **LLC (Logical Link Control)** and **MAC (Media Access Control)**

> **UGC-NET 2021**: Which layer adds trailer to the data?
>
> **Answer**: **Data Link Layer**

---

*Add your own notes below:*
