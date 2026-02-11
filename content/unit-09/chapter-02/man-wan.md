---
title: MAN and WAN
lastUpdated: 2024-01-15
---

# Metropolitan Area Network (MAN) and Wide Area Network (WAN)

## Overview

Networks are classified by their geographical coverage and scope.

```
Network Size Comparison:

PAN (Personal)     |===|              (~10m)
LAN (Local)        |==========|       (~1km)
MAN (Metropolitan) |==================|  (~100km)
WAN (Wide)         |============================...| (Unlimited)
```

---

## Network Classification

| Type | Coverage | Example |
|------|----------|---------|
| PAN | Personal space (~10m) | Bluetooth devices |
| LAN | Building/Campus (~1km) | Office network |
| MAN | City (~100km) | City-wide cable TV |
| WAN | Country/World | Internet |

---

## Metropolitan Area Network (MAN)

### Definition

A **MAN** is a network spanning a city or large campus, larger than LAN but smaller than WAN.

```
MAN Coverage:
+------------------------------------------+
|              CITY                         |
|   +------+           +------+            |
|   | LAN1 |           | LAN2 |            |
|   | Office|          |Branch |           |
|   +--+---+           +--+---+            |
|      |                  |                |
|      +-------+  +-------+                |
|              |  |                        |
|           +--+--+--+                     |
|           |  MAN   |                     |
|           |Backbone|                     |
|           +--+--+--+                     |
|              |  |                        |
|      +-------+  +-------+                |
|      |                  |                |
|   +--+---+           +--+---+            |
|   | LAN3 |           | LAN4 |            |
|   | Bank |           |Campus|            |
|   +------+           +------+            |
+------------------------------------------+
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Coverage | City or large campus (5-50 km) |
| Ownership | Public or private |
| Speed | 100 Mbps to 10 Gbps |
| Technology | Fiber optic, wireless |
| Purpose | Connect multiple LANs in a city |

### MAN Technologies

#### 1. DQDB (Distributed Queue Dual Bus)

```
IEEE 802.6 Standard

+----+    +----+    +----+    +----+
|Node|    |Node|    |Node|    |Node|
| A  |    | B  |    | C  |    | D  |
+--+-+    +--+-+    +--+-+    +--+-+
   |         |         |         |
   +=========+=========+=========+  Bus A (-->)
   |         |         |         |
   +=========+=========+=========+  Bus B (<--)
```

| Feature | Description |
|---------|-------------|
| Topology | Dual bus |
| Speed | 34-155 Mbps |
| Cell Size | 53 bytes (like ATM) |
| Access | Distributed queue |

#### 2. FDDI (Fiber Distributed Data Interface)

```
Dual Counter-Rotating Rings:

         Primary Ring (Clockwise)
    +-------->---------+
    |                  |
+---+---+          +---+---+
|Node A |          |Node B |
+---+---+          +---+---+
    |                  |
    +--------<---------+
         Secondary Ring (Counter-clockwise)
```

| Feature | Description |
|---------|-------------|
| Topology | Dual ring |
| Speed | 100 Mbps |
| Media | Fiber optic |
| Access | Token passing |
| Max nodes | 500 |
| Max distance | 100 km (total ring) |

**FDDI Fault Tolerance:**
```
Normal Operation:        Ring Wrap (Failure):
    +---->---+              +---->---+
    |        |              |   X    |
+---+  +---  +---+      +---+  +--+--+---+
|A  |  | B|  |C  |      |A  |  || ||  |C  |
+---+  +---  +---+      +---+  +--+--+---+
    |        |              |   |    |
    +----<---+              +---+----+
                        Ring wraps around failure
```

#### 3. Cable TV Network (HFC)

```
Hybrid Fiber-Coaxial (HFC):

+--------+      Fiber      +--------+      Coax      +------+
|Headend |=================>| Fiber  |===============>|Homes |
|(Source)|                  | Node   |                +------+
+--------+                  +--------+                +------+
                                 |===================>|Homes |
                                                      +------+
```

### MAN Applications

- City-wide internet service
- Cable television distribution
- Connecting university campuses
- Government networks
- Hospital networks across city

---

## Wide Area Network (WAN)

### Definition

A **WAN** is a network that spans large geographical areas, connecting LANs and MANs across cities, countries, or continents.

```
WAN Global Coverage:

    North America                  Europe
    +----------+                  +----------+
    |  +---+   |     Undersea     |   +---+  |
    |  |LAN|   |     Cable        |   |LAN|  |
    |  +---+   |==================|   +---+  |
    |     |    |                  |     |    |
    |  [Router]|                  |  [Router]|
    +-----+----+                  +-----+----+
          |                             |
          +----------+    +-------------+
                     |    |
                  +--+----+--+
                  | Internet |
                  |(WAN Core)|
                  +----------+
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Coverage | Countries, continents, worldwide |
| Ownership | Typically leased from service providers |
| Speed | Variable (Kbps to Gbps) |
| Latency | Higher than LAN/MAN |
| Cost | High (leased lines, equipment) |

### WAN Technologies

#### 1. Leased Lines (Dedicated)

```
Point-to-Point Dedicated Connection:

Site A                                    Site B
+-------+                                +-------+
|       |================================|       |
|Router |      Dedicated Line            |Router |
|       |       (Always on)              |       |
+-------+                                +-------+

Always available, fixed bandwidth, expensive
```

| Type | Speed |
|------|-------|
| T1 | 1.544 Mbps |
| T3 | 44.736 Mbps |
| E1 | 2.048 Mbps |
| E3 | 34.368 Mbps |
| OC-3 | 155 Mbps |
| OC-12 | 622 Mbps |

#### 2. Circuit Switching

```
PSTN (Public Switched Telephone Network):

    +----+        +--------+        +----+
    |Site|--------|  PSTN  |--------|Site|
    | A  |        | Switch |        | B  |
    +----+        +--------+        +----+

1. Setup: Establish dedicated path
2. Transfer: Use path exclusively
3. Teardown: Release path

Characteristics:
- Dedicated path during connection
- Guaranteed bandwidth
- Pay for connection time
- Example: Dial-up, ISDN
```

**ISDN (Integrated Services Digital Network):**

| Type | Channels | Total Speed |
|------|----------|-------------|
| BRI (Basic) | 2B + 1D | 144 Kbps (2x64 + 16) |
| PRI (Primary) | 23B + 1D (US) | 1.544 Mbps |
| PRI (Primary) | 30B + 1D (EU) | 2.048 Mbps |

#### 3. Packet Switching

```
Data divided into packets:

Original:  [===================DATA==================]

Packets:   [Pkt1][Pkt2][Pkt3][Pkt4][Pkt5][Pkt6]
              |     |     |     |     |     |
              v     v     v     v     v     v
           Different routes through network
              |     |     |     |     |     |
              +--+--+--+--+--+--+--+--+--+--+
                 |                    |
              +--v--+              +--v--+
              |Site |              |Site |
              |  A  |              |  B  |
              +-----+              +-----+
```

**X.25:**
```
Early packet switching standard

+------+     +------+     +------+
|      |     | X.25 |     |      |
| DTE  |-----| PSN  |-----| DTE  |
|(Site)|     |(Cloud)|    |(Site)|
+------+     +------+     +------+

DTE = Data Terminal Equipment
PSN = Packet Switched Network

Features:
- Virtual circuits
- Error correction
- Reliable delivery
- Speed: 64 Kbps typical
```

**Frame Relay:**
```
Faster than X.25, less error checking

+------+        +------+        +------+
|      |        |Frame |        |      |
|Router|========|Relay |========|Router|
| (A)  |        |Cloud |        | (B)  |
+------+        +------+        +------+

Features:
- Virtual circuits (PVC, SVC)
- Variable frame size
- Speed: 64 Kbps to 45 Mbps
- Less overhead than X.25
```

| Term | Description |
|------|-------------|
| PVC | Permanent Virtual Circuit (preconfigured) |
| SVC | Switched Virtual Circuit (on-demand) |
| CIR | Committed Information Rate (guaranteed) |
| DLCI | Data Link Connection Identifier |

#### 4. ATM (Asynchronous Transfer Mode)

```
Fixed-size cells (53 bytes):

+-------+------------------------------------------+
|Header |               Payload                   |
| 5 B   |               48 Bytes                  |
+-------+------------------------------------------+
         Total: 53 Bytes per cell

All data broken into uniform cells
```

| Feature | Description |
|---------|-------------|
| Cell Size | 53 bytes (5 header + 48 payload) |
| Speed | 155 Mbps to 622 Mbps |
| Switching | Hardware-based (fast) |
| QoS | Built-in quality of service |
| Circuits | Virtual Path (VP), Virtual Channel (VC) |

**ATM Service Categories:**

| Category | Description | Example |
|----------|-------------|---------|
| CBR | Constant Bit Rate | Voice, video |
| VBR | Variable Bit Rate | Compressed video |
| ABR | Available Bit Rate | File transfer |
| UBR | Unspecified Bit Rate | Email, web |

#### 5. SONET/SDH

```
SONET (Synchronous Optical Network) - North America
SDH (Synchronous Digital Hierarchy) - International

Fiber optic backbone technology:

+--------+      +--------+      +--------+
| SONET  |======| SONET  |======| SONET  |
|Terminal|      |  ADM   |      |Terminal|
+--------+      +--------+      +--------+

ADM = Add-Drop Multiplexer
```

| SONET Level | SDH Level | Speed |
|-------------|-----------|-------|
| STS-1 / OC-1 | - | 51.84 Mbps |
| STS-3 / OC-3 | STM-1 | 155.52 Mbps |
| STS-12 / OC-12 | STM-4 | 622.08 Mbps |
| STS-48 / OC-48 | STM-16 | 2.488 Gbps |
| STS-192 / OC-192 | STM-64 | 9.953 Gbps |

#### 6. MPLS (Multi-Protocol Label Switching)

```
Labels for fast forwarding:

Traditional Routing:
[Packet] --> Read IP --> Lookup --> Forward
            (Slow)

MPLS:
[Label|Packet] --> Read Label --> Forward
                   (Fast, simple lookup)
```

| Feature | Description |
|---------|-------------|
| Labels | Short, fixed-length identifiers |
| LSP | Label Switched Path |
| LER | Label Edge Router (add/remove labels) |
| LSR | Label Switching Router (forward by label) |
| VPN | Common use case |

---

## WAN vs MAN vs LAN Comparison

| Feature | LAN | MAN | WAN |
|---------|-----|-----|-----|
| Coverage | Building | City | Country/World |
| Distance | < 1 km | 5-50 km | Unlimited |
| Speed | High (1-100 Gbps) | Medium (100 Mbps-10 Gbps) | Variable |
| Latency | Very low | Low | Higher |
| Ownership | Private | Public/Private | Public (usually) |
| Cost | Low | Medium | High |
| Error Rate | Very low | Low | Higher |
| Examples | Office, Home | Cable TV | Internet |

---

## Previous Year Questions

> **UGC-NET 2023**: FDDI uses which topology?
>
> **Answer**: **Dual ring topology**

> **GATE 2023**: ATM cell size is:
>
> **Answer**: **53 bytes** (5 byte header + 48 byte payload)

> **UGC-NET 2022**: MAN spans what area?
>
> **Answer**: **City or metropolitan area (5-50 km)**

> **GATE 2022**: Frame Relay operates at which layer?
>
> **Answer**: **Data Link Layer (Layer 2)**

> **UGC-NET 2021**: T1 line speed is:
>
> **Answer**: **1.544 Mbps**

---

*Add your own notes below:*
