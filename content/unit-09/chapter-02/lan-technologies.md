---
title: LAN Technologies
lastUpdated: 2024-01-15
---

# LAN Technologies and Topologies

## Overview

A **Local Area Network (LAN)** is a network that connects devices within a limited geographical area such as a building, office, or campus.

```
LAN Characteristics:
+----------------------------------+
| Coverage:    Small area (1-2 km) |
| Ownership:   Private             |
| Speed:       High (100Mbps-10Gbps)|
| Error Rate:  Low                 |
| Cost:        Lower than WAN      |
+----------------------------------+
```

---

## Network Topologies

**Topology** refers to the physical or logical arrangement of nodes in a network.

```
                Network Topologies
                        |
    +-------+-------+---+---+-------+-------+
    |       |       |       |       |       |
   Bus    Star   Ring    Mesh   Tree   Hybrid
```

---

## 1. Bus Topology

### Structure

All devices connected to a single cable (backbone/trunk).

```
            Terminator                    Terminator
               |                              |
    +----------+------------------------------+----------+
    |                    BUS                             |
    +--+-----------+-----------+-----------+-------------+
       |           |           |           |
    +--+--+     +--+--+     +--+--+     +--+--+
    | PC1 |     | PC2 |     | PC3 |     | PC4 |
    +-----+     +-----+     +-----+     +-----+

    All devices share the same cable
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Cable Type | Coaxial cable (typically) |
| Terminators | Required at both ends to absorb signals |
| Data Transmission | Broadcast - all devices receive all data |
| Protocol | CSMA/CD |
| Max Length | 185m (10Base2), 500m (10Base5) |

### Signal Propagation

```
PC1 sends data:

                Signal travels both directions
                <-------------------------->
    +--+-----------+-----------+-----------+---+
       |           |           |           |
    [PC1]       [PC2]       [PC3]       [PC4]
    Sender      Receives    Receives    Receives
                and checks  and checks  and checks
                destination destination destination
```

### Advantages
- Simple to implement
- Easy to extend
- Less cable than star topology
- Cost-effective for small networks

### Disadvantages
- Single point of failure (cable break affects entire network)
- Performance degrades with more devices
- Difficult to troubleshoot
- Limited cable length and number of nodes
- Security issues (all nodes see all data)

---

## 2. Star Topology

### Structure

All devices connected to a central hub or switch.

```
                    +-------+
                    | Hub/  |
                    |Switch |
                    +---+---+
                        |
           +------+-----+-----+------+
           |      |     |     |      |
        +--+--+ +-+-+ +-+-+ +-+-+ +--+--+
        | PC1 | |PC2| |PC3| |PC4| | PC5 |
        +-----+ +---+ +---+ +---+ +-----+

        All communication goes through central device
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Central Device | Hub (half-duplex) or Switch (full-duplex) |
| Cable Type | Twisted pair (Cat5e, Cat6) |
| Protocol | Ethernet (CSMA/CD with hub, switching with switch) |
| Max Distance | 100m from hub/switch to device |

### Communication Flow

```
With Hub (Broadcast):
PC1 --> Hub --> [PC2, PC3, PC4, PC5]
                 All receive the data

With Switch (Unicast):
PC1 --> Switch --> PC3 only
        Switch learns MAC addresses
```

### Hub vs Switch

| Hub | Switch |
|-----|--------|
| Layer 1 (Physical) | Layer 2 (Data Link) |
| Broadcasts all data | Forwards to specific port |
| Half-duplex | Full-duplex |
| Shared bandwidth | Dedicated bandwidth per port |
| Collisions possible | No collisions |

### Advantages
- Easy to install and configure
- Easy to troubleshoot (isolate faults)
- Failure of one node doesn't affect others
- Easy to add new devices
- Centralized management

### Disadvantages
- Central device is single point of failure
- More cabling required
- Higher cost (switch/hub + cables)
- Limited by number of ports on central device

---

## 3. Ring Topology

### Structure

Devices connected in a circular chain; each device has exactly two neighbors.

```
             +-----+
             | PC1 |
             +--+--+
               / \
              /   \
         +---+     +---+
         |PC4|     |PC2|
         +---+     +---+
              \   /
               \ /
             +--+--+
             | PC3 |
             +-----+

        Data travels in one direction (or both in dual ring)
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Direction | Unidirectional or Bidirectional (dual ring) |
| Protocol | Token passing |
| Access Method | Device must have token to transmit |
| Example | Token Ring (IEEE 802.5), FDDI |

### Token Passing Mechanism

```
Step 1: Token circulates
    PC1 --> PC2 --> PC3 --> PC4 --> PC1...

Step 2: PC2 wants to send data
    PC2 captures token, attaches data
    [Token + Data] --> PC3 --> PC4 --> PC1...

Step 3: Data reaches destination (PC4)
    PC4 copies data, marks as received
    [Token + Data (copied)] --> PC1 --> PC2

Step 4: Sender removes data, releases token
    PC2 releases empty token
    [Token] --> PC3 --> PC4...
```

### Advantages
- Equal access for all devices
- No collisions (token controls access)
- Performs better under heavy load
- Easy to locate faults

### Disadvantages
- Failure of one device affects entire network
- Adding/removing devices disrupts network
- More expensive than bus
- Troubleshooting is difficult
- Token loss requires recovery mechanism

---

## 4. Mesh Topology

### Structure

Every device connected to every other device.

```
Full Mesh:
        PC1---------PC2
        /|\         /|\
       / | \       / | \
      /  |  \     /  |  \
     /   |   \   /   |   \
    PC4--+----+-+----+---PC3
         |       |
         +-------+

Partial Mesh:
        PC1---------PC2
        |   \      /
        |    \    /
        |     \  /
        |      \/
        PC4----PC3

Not all devices connected to all others
```

### Characteristics

| Type | Connections | Formula |
|------|-------------|---------|
| Full Mesh | Every node to every node | n(n-1)/2 links |
| Partial Mesh | Some nodes interconnected | Varies |

### Number of Links Calculation

```
Full Mesh with n nodes:
Links = n(n-1)/2

Example:
5 nodes: 5(4)/2 = 10 links
10 nodes: 10(9)/2 = 45 links
100 nodes: 100(99)/2 = 4950 links  (impractical!)
```

### Advantages
- High redundancy and reliability
- Multiple paths for data
- No traffic problems
- Privacy/Security (dedicated links)
- Easy fault isolation

### Disadvantages
- Very expensive (cables + ports)
- Complex installation
- Difficult to manage
- Impractical for large networks

---

## 5. Tree Topology (Hierarchical)

### Structure

Combination of star topologies connected in hierarchy.

```
                    +-------+
                    | Root  |
                    | Hub   |
                    +---+---+
                        |
            +-----------+-----------+
            |                       |
        +---+---+               +---+---+
        | Hub1  |               | Hub2  |
        +---+---+               +---+---+
            |                       |
       +----+----+             +----+----+
       |    |    |             |    |    |
      PC1  PC2  PC3           PC4  PC5  PC6

        Hierarchical structure - like inverted tree
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Structure | Multiple star networks connected |
| Levels | Root, branches, leaves |
| Scalability | Easy to expand |
| Use Case | Large organizations |

### Advantages
- Scalable and easy to expand
- Hierarchical management
- Error detection easy
- Point-to-point wiring for segments

### Disadvantages
- Root hub failure affects entire network
- More cabling than simple star
- Complex configuration
- Heavily dependent on backbone

---

## 6. Hybrid Topology

### Structure

Combination of two or more topologies.

```
Example: Star-Bus Hybrid

        +---+       +---+
        |Hub|       |Hub|
        +-+-+       +-+-+
          |    BUS    |
    +-----+===========+-----+
    |     |           |     |
   PC1   PC2         PC3   PC4

Example: Star-Ring Hybrid
(Commonly used in Token Ring networks)
```

### Advantages
- Flexible design
- Scalable
- Fault tolerance
- Combines benefits of multiple topologies

### Disadvantages
- Complex design and management
- Expensive
- Difficult to troubleshoot

---

## Ethernet Standards

### IEEE 802.3 Ethernet

| Standard | Speed | Cable | Max Distance |
|----------|-------|-------|--------------|
| 10Base2 | 10 Mbps | Thin coax | 185m |
| 10Base5 | 10 Mbps | Thick coax | 500m |
| 10BaseT | 10 Mbps | Twisted pair | 100m |
| 100BaseT | 100 Mbps | Cat5 UTP | 100m |
| 100BaseFX | 100 Mbps | Fiber | 2km |
| 1000BaseT | 1 Gbps | Cat5e/Cat6 | 100m |
| 1000BaseSX | 1 Gbps | Multi-mode fiber | 550m |
| 1000BaseLX | 1 Gbps | Single-mode fiber | 5km |
| 10GBaseT | 10 Gbps | Cat6a/Cat7 | 100m |

### Standard Naming Convention

```
10     Base    T
 |       |     |
Speed   Signal Type
(Mbps)  Band   (T=Twisted pair,
        Base   F=Fiber, number=coax length/100m)
```

---

## Topology Comparison

| Feature | Bus | Star | Ring | Mesh | Tree |
|---------|-----|------|------|------|------|
| Cable Required | Low | Moderate | Moderate | High | Moderate |
| Cost | Low | Moderate | Moderate | High | Moderate |
| Reliability | Low | Moderate | Low | High | Moderate |
| Scalability | Limited | Good | Limited | Limited | Good |
| Troubleshooting | Hard | Easy | Hard | Moderate | Moderate |
| Single Point of Failure | Cable | Hub | Any node | None | Root |

---

## Previous Year Questions

> **UGC-NET 2023**: In which topology does each device have a dedicated point-to-point link to every other device?
>
> **Answer**: **Mesh Topology**

> **GATE 2023**: Number of cables required for a full mesh network with 6 nodes:
>
> **Answer**: 6(5)/2 = **15 cables**

> **UGC-NET 2022**: Which topology uses token passing?
>
> **Answer**: **Ring Topology**

> **GATE 2022**: Central device failure affects the entire network in:
>
> **Answer**: **Star Topology**

> **UGC-NET 2021**: 10BaseT standard uses which cable type?
>
> **Answer**: **Twisted Pair (UTP)**

---

*Add your own notes below:*
