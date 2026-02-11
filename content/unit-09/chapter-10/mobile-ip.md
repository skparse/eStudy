---
title: Mobile IP
lastUpdated: 2024-01-15
---

# Mobile IP

## Overview

**Mobile IP** allows devices to maintain IP connectivity while moving between networks.

---

## Problem: IP Mobility

```
Traditional IP: Address tied to location

Home Network          Foreign Network
+----------+          +----------+
| IP: 10.1 |  Move    | IP: ???  |
| Mobile   | -------> | Mobile   |
+----------+          +----------+

Problem: IP address changes when moving
         Connections break
```

---

## Mobile IP Solution

```
Home Network              Foreign Network
+----------+              +----------+
|   HA     |              |    FA    |
|(Home     |              |(Foreign  |
| Agent)   |              | Agent)   |
+----------+              +----------+
    |                          |
    +---- IP Tunnel -----------+
    |                          |
+-------+                  +-------+
| MN at |    Move to       | MN at |
| Home  | --------------->| Foreign|
+-------+                  +-------+
```

---

## Mobile IP Components

| Component | Description |
|-----------|-------------|
| Mobile Node (MN) | Device that moves |
| Home Agent (HA) | Router in home network |
| Foreign Agent (FA) | Router in foreign network |
| Home Address | Permanent IP address |
| Care-of Address (CoA) | Temporary address in foreign network |

---

## Mobile IP Operation

### 1. Agent Discovery

```
HA/FA broadcast agent advertisements
MN discovers available agents

Agent Advertisement:
- Agent type (HA, FA, or both)
- Care-of addresses available
- Registration lifetime
```

### 2. Registration

```
MN --> Registration Request --> FA --> HA

Registration Request contains:
- Home address
- Home agent address
- Care-of address
- Lifetime

HA --> Registration Reply --> FA --> MN
```

### 3. Tunneling

```
Correspondent Node (CN) --> HA --> Tunnel --> FA --> MN

1. CN sends packet to MN's home address
2. HA intercepts packet
3. HA encapsulates packet (IP-in-IP)
4. HA sends through tunnel to CoA
5. FA decapsulates
6. FA delivers to MN
```

---

## Care-of Address Types

| Type | Description |
|------|-------------|
| Foreign Agent CoA | FA's address (shared) |
| Co-located CoA | MN's own address (from DHCP) |

```
FA CoA:
MN registered with FA's address
Multiple MNs can share FA's CoA

Co-located CoA:
MN gets own IP via DHCP
No FA required
```

---

## Mobile IP Message Flow

```
1. CN sends to MN:
   CN --> [To: MN Home Address] --> Home Network

2. HA intercepts and tunnels:
   HA --> [To: CoA][Original Packet] --> Foreign Network

3. FA delivers:
   FA --> [Original Packet] --> MN

4. MN replies (may be direct or via HA):
   MN --> [To: CN] --> Internet --> CN
```

---

## Triangle Routing Problem

```
Inefficient path:

    CN ----------+
     |           |
     |           v
     |          HA ------- Tunnel -------> FA
     |                                      |
     +<----- Direct Reply -----------------+
                                           MN

Packet goes: CN --> HA --> FA --> MN
Reply goes:  MN --> CN (direct)

Solution: Route Optimization
```

---

## Route Optimization

```
Binding Update allows CN to cache MN's CoA

After binding update:
CN --> [To: CoA] --> FA --> MN

Direct path, no triangle routing
```

---

## Mobile IPv6

| Feature | Mobile IPv4 | Mobile IPv6 |
|---------|-------------|-------------|
| Foreign Agent | Required | Not needed |
| Binding | HA only | HA and CNs |
| Route Optimization | Optional | Built-in |
| Address Space | 32 bits | 128 bits |

---

## Mobile IP Security

### Authentication

| Association | Protection |
|-------------|------------|
| MN - HA | Registration messages |
| MN - FA | Registration messages |
| HA - FA | Tunnel protection |

### Threats

| Threat | Protection |
|--------|------------|
| Registration spoofing | Authentication |
| Replay attacks | Timestamps, nonces |
| Eavesdropping | IPSec tunnel |

---

## Applications of Mobile IP

| Application | Use Case |
|-------------|----------|
| Corporate VPN | Roaming employees |
| Vehicle networks | Moving vehicles |
| Emergency services | First responders |
| Military | Mobile command |

---

## Previous Year Questions

> **UGC-NET 2023**: In Mobile IP, Home Agent is located in:
>
> **Answer**: **Home Network**

> **GATE 2023**: Care-of Address is assigned by:
>
> **Answer**: **Foreign Agent or DHCP**

> **UGC-NET 2022**: Triangle routing problem occurs because:
>
> **Answer**: **Packets go through Home Agent even when not necessary**

---

*Add your own notes below:*
