---
title: TCP/IP Model
lastUpdated: 2024-01-15
---

# TCP/IP Model

## Overview

The **TCP/IP (Transmission Control Protocol/Internet Protocol)** model is a practical, four-layer network architecture that forms the foundation of the modern Internet.

> **Key Point**: TCP/IP is implementation-based, not theoretical like OSI. It was developed by DARPA (Defense Advanced Research Projects Agency).

---

## The 4 Layers

```
+---------------------------+
|    Application Layer      |  (HTTP, FTP, DNS, SMTP)
+---------------------------+
|     Transport Layer       |  (TCP, UDP)
+---------------------------+
|      Internet Layer       |  (IP, ICMP, ARP, RARP)
+---------------------------+
| Network Access Layer      |  (Ethernet, Wi-Fi, PPP)
+---------------------------+
```

| Layer | Name | Protocols | Function |
|-------|------|-----------|----------|
| 4 | Application | HTTP, FTP, DNS, SMTP, Telnet | User services, data representation |
| 3 | Transport | TCP, UDP | End-to-end communication |
| 2 | Internet | IP, ICMP, ARP, RARP, IGMP | Logical addressing, routing |
| 1 | Network Access | Ethernet, Token Ring, PPP | Physical transmission |

---

## Layer Details

### Layer 1: Network Access Layer (Link Layer)

**Function**: Physical transmission of data over the network medium

**Responsibilities**:
- Physical addressing (MAC addresses)
- Frame formatting
- Error detection at frame level
- Media access control

**Protocols & Technologies**:
- Ethernet (IEEE 802.3)
- Wi-Fi (IEEE 802.11)
- PPP (Point-to-Point Protocol)
- Token Ring
- FDDI

---

### Layer 2: Internet Layer

**Function**: Logical addressing and routing across networks

**Responsibilities**:
- Logical addressing (IP addresses)
- Routing packets between networks
- Packet fragmentation and reassembly
- Error reporting

**Key Protocols**:

| Protocol | Full Name | Function |
|----------|-----------|----------|
| IP | Internet Protocol | Logical addressing, routing |
| ICMP | Internet Control Message Protocol | Error reporting, diagnostics |
| ARP | Address Resolution Protocol | IP to MAC mapping |
| RARP | Reverse ARP | MAC to IP mapping |
| IGMP | Internet Group Management Protocol | Multicast group management |

---

### Layer 3: Transport Layer

**Function**: End-to-end communication between processes

**Responsibilities**:
- Process-to-process delivery
- Segmentation and reassembly
- Flow control
- Error control (TCP)
- Congestion control (TCP)

**Key Protocols**:

| Feature | TCP | UDP |
|---------|-----|-----|
| Connection | Connection-oriented | Connectionless |
| Reliability | Reliable (acknowledgments) | Unreliable |
| Ordering | Guaranteed order | No ordering |
| Speed | Slower | Faster |
| Header Size | 20-60 bytes | 8 bytes |
| Flow Control | Yes (sliding window) | No |
| Use Cases | HTTP, FTP, SMTP, SSH | DNS, DHCP, VoIP, Gaming |

**Port Numbers**:
```
+----------------+------------------+
|  Port Range    |    Category      |
+----------------+------------------+
|   0 - 1023     | Well-known ports |
| 1024 - 49151   | Registered ports |
| 49152 - 65535  | Dynamic/Private  |
+----------------+------------------+

Common Ports:
- HTTP: 80       - HTTPS: 443
- FTP: 20, 21    - SSH: 22
- Telnet: 23    - SMTP: 25
- DNS: 53       - DHCP: 67, 68
```

---

### Layer 4: Application Layer

**Function**: Provides network services directly to users

**Responsibilities**:
- User interface for network services
- Data representation
- Session management
- High-level protocols

**Key Protocols**:

| Protocol | Port | Function |
|----------|------|----------|
| HTTP/HTTPS | 80/443 | Web browsing |
| FTP | 20, 21 | File transfer |
| SMTP | 25 | Email sending |
| POP3 | 110 | Email retrieval |
| IMAP | 143 | Email access |
| DNS | 53 | Domain name resolution |
| DHCP | 67, 68 | IP address assignment |
| SNMP | 161, 162 | Network management |
| Telnet | 23 | Remote login (insecure) |
| SSH | 22 | Secure remote login |

---

## TCP/IP vs OSI Model

| Aspect | OSI Model | TCP/IP Model |
|--------|-----------|--------------|
| Layers | 7 layers | 4 layers |
| Development | ISO standard | DARPA/DoD |
| Approach | Theoretical framework | Practical implementation |
| Flexibility | Protocol independent | Protocol dependent |
| Session/Presentation | Separate layers | Merged in Application |
| Reliability | Transport layer | Transport layer |
| Documentation | Detailed | Less formal |

---

## Encapsulation in TCP/IP

```
Application Layer:
+------------------------+
|         Data           |
+------------------------+
            |
            v
Transport Layer:
+--------+------------------------+
| TCP/UDP|         Data           |
| Header |                        |
+--------+------------------------+
         Segment
            |
            v
Internet Layer:
+--------+--------+------------------------+
|   IP   | TCP/UDP|         Data           |
| Header | Header |                        |
+--------+--------+------------------------+
              Packet/Datagram
            |
            v
Network Access Layer:
+--------+--------+--------+------------------------+--------+
| Frame  |   IP   | TCP/UDP|         Data           | Frame  |
| Header | Header | Header |                        | Trailer|
+--------+--------+--------+------------------------+--------+
                       Frame
            |
            v
         Bits (Physical Transmission)
```

---

## Advantages of TCP/IP Model

1. **Industry Standard**: Universally adopted for Internet communication
2. **Interoperability**: Works across different hardware and software
3. **Scalability**: Handles networks of any size
4. **Flexibility**: Supports multiple routing protocols
5. **Open Standards**: Not proprietary, freely available

---

## Disadvantages of TCP/IP Model

1. **No clear separation** between services, interfaces, and protocols
2. **Not suitable** for describing other protocol stacks
3. **Network Access Layer** is not really a layer (too broad)
4. **Does not distinguish** between physical and data link layers

---

## Important Points for Exams

> **Remember**: TCP/IP has 4 layers, OSI has 7 layers. TCP/IP is practical, OSI is theoretical.

> **Key Difference**: TCP/IP's Application layer = OSI's Application + Presentation + Session

> **Protocol Mapping**:
> - Application: HTTP, FTP, DNS, SMTP
> - Transport: TCP, UDP
> - Internet: IP, ICMP, ARP
> - Network Access: Ethernet, PPP

---

## Previous Year Questions

> **UGC-NET 2023**: How many layers are there in TCP/IP model?
>
> **Answer**: **4 layers** (Application, Transport, Internet, Network Access)

> **UGC-NET 2022**: Which protocol resolves IP address to MAC address?
>
> **Answer**: **ARP (Address Resolution Protocol)**

> **UGC-NET 2021**: TCP/IP model was developed by which organization?
>
> **Answer**: **DARPA (Defense Advanced Research Projects Agency)**

> **GATE 2023**: At which layer does a router operate in TCP/IP model?
>
> **Answer**: **Internet Layer**

---

*Add your own notes below:*
