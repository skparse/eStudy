---
title: Transmission Media
lastUpdated: 2024-01-15
---

# Transmission Media

## Overview

**Transmission media** refers to the physical path between transmitter and receiver in a communication system. It is the channel through which data is transmitted from one device to another.

```
+----------+                              +----------+
| Sender   |====== Transmission ========>| Receiver |
|          |====== Media       =========>|          |
+----------+                              +----------+
```

---

## Classification of Transmission Media

```
                    Transmission Media
                           |
          +----------------+----------------+
          |                                 |
     Guided Media                    Unguided Media
    (Wired/Bounded)                (Wireless/Unbounded)
          |                                 |
    +-----+-----+                    +------+------+
    |     |     |                    |      |      |
 Twisted Coaxial Fiber           Radio  Microwave Infrared
  Pair   Cable  Optic            Wave
```

---

## Guided (Wired) Media

### 1. Twisted Pair Cable

**Description**: Two insulated copper wires twisted together to reduce electromagnetic interference.

**Types**:

| Type | Full Name | Description | Use Case |
|------|-----------|-------------|----------|
| UTP | Unshielded Twisted Pair | No shielding, cost-effective | LANs, telephone |
| STP | Shielded Twisted Pair | Metal shielding, less interference | Industrial environments |
| FTP | Foiled Twisted Pair | Foil shielding around all pairs | Moderate EMI environments |

**Categories of UTP**:

| Category | Bandwidth | Max Speed | Application |
|----------|-----------|-----------|-------------|
| Cat 3 | 16 MHz | 10 Mbps | Voice, 10BASE-T |
| Cat 5 | 100 MHz | 100 Mbps | 100BASE-TX |
| Cat 5e | 100 MHz | 1 Gbps | Gigabit Ethernet |
| Cat 6 | 250 MHz | 10 Gbps (55m) | 10GBASE-T |
| Cat 6a | 500 MHz | 10 Gbps (100m) | Data centers |
| Cat 7 | 600 MHz | 10 Gbps | High-speed networks |
| Cat 8 | 2000 MHz | 40 Gbps | Data centers |

**Advantages**: Inexpensive, easy to install, flexible, widely available

**Disadvantages**: Limited bandwidth, susceptible to EMI, short transmission distance

---

### 2. Coaxial Cable

**Description**: Central conductor surrounded by insulation, metallic shield, and outer jacket.

**Types**:

| Type | Impedance | Application |
|------|-----------|-------------|
| Thinnet (10BASE2) | 50 ohm | Ethernet (185m max) |
| Thicknet (10BASE5) | 50 ohm | Backbone (500m max) |
| RG-59 | 75 ohm | Cable TV |
| RG-6 | 75 ohm | Cable TV, Internet |

**Connectors**: BNC (Bayonet Neill-Concelman)

**Advantages**: Higher bandwidth than twisted pair, better shielding

**Disadvantages**: More expensive, less flexible, difficult to install

---

### 3. Fiber Optic Cable

**Description**: Transmits data as light pulses through glass or plastic fibers.

**Types**:

| Feature | Single-Mode Fiber (SMF) | Multi-Mode Fiber (MMF) |
|---------|------------------------|------------------------|
| Core Diameter | 8-10 microns | 50-62.5 microns |
| Light Source | Laser | LED |
| Bandwidth | Higher (up to 100 Gbps) | Lower (up to 10 Gbps) |
| Distance | Up to 100 km | Up to 2 km |
| Cost | Higher | Lower |
| Application | Long-haul, WAN | LAN, short distances |

**Connectors**: SC, LC, ST, FC, MTP/MPO

**Advantages**: Extremely high bandwidth, very long distance, immune to EMI, secure

**Disadvantages**: Expensive, difficult to install/splice, fragile

---

## Unguided (Wireless) Media

### 1. Radio Waves

**Frequency Range**: 3 kHz to 1 GHz

**Characteristics**: Omnidirectional propagation, penetrates buildings

**Applications**: AM/FM radio, Television, Cellular networks, Wi-Fi

### 2. Microwave

**Frequency Range**: 1 GHz to 300 GHz

**Types**: Terrestrial (tower-to-tower), Satellite (earth station to satellite)

**Advantages**: High bandwidth, no cable installation
**Disadvantages**: Line-of-sight required, affected by weather

### 3. Infrared

**Frequency Range**: 300 GHz to 400 THz

**Characteristics**: Very short range, cannot penetrate walls, no licensing required

**Applications**: TV remote controls, IrDA, short-range device communication

---

## Comparison Table

| Property | Twisted Pair | Coaxial | Fiber Optic | Radio | Microwave |
|----------|--------------|---------|-------------|-------|-----------|
| Bandwidth | Low-Medium | Medium | Very High | Low-Medium | High |
| Cost | Low | Medium | High | Medium | High |
| Distance | Short (100m) | Medium (500m) | Long (100km) | Variable | Long |
| EMI Immunity | Low | Medium | High | Low | Medium |
| Security | Low | Medium | High | Low | Low |

---

## Important Formulas

**Channel Capacity (Shannon's Theorem)**:
```
C = B x log2(1 + SNR)

Where:
C = Channel capacity (bps)
B = Bandwidth (Hz)
SNR = Signal-to-Noise Ratio
```

---

## Previous Year Questions

> **UGC-NET 2023**: Which transmission medium provides the highest bandwidth?
>
> **Answer**: **Fiber Optic Cable**

> **UGC-NET 2022**: Which type of cable is immune to electromagnetic interference?
>
> **Answer**: **Fiber Optic Cable**

> **UGC-NET 2021**: Maximum segment length for 10BASE-T using Cat 5 UTP is:
>
> **Answer**: **100 meters**

---

*Add your own notes below:*
