---
title: Wireless LANs
lastUpdated: 2024-01-15
---

# Wireless LANs

## Overview

**WLAN** provides local network connectivity using radio waves instead of cables.

---

## IEEE 802.11 Standards

| Standard | Frequency | Max Speed | Range |
|----------|-----------|-----------|-------|
| 802.11a | 5 GHz | 54 Mbps | 35m |
| 802.11b | 2.4 GHz | 11 Mbps | 35m |
| 802.11g | 2.4 GHz | 54 Mbps | 38m |
| 802.11n (Wi-Fi 4) | 2.4/5 GHz | 600 Mbps | 70m |
| 802.11ac (Wi-Fi 5) | 5 GHz | 6.9 Gbps | 35m |
| 802.11ax (Wi-Fi 6) | 2.4/5/6 GHz | 9.6 Gbps | 35m |

---

## WLAN Architecture

### Infrastructure Mode

```
           Internet
              |
          +---+---+
          | Router|
          +---+---+
              |
          +---+---+
          |  AP   |  Access Point
          +---+---+
           /  |  \
          /   |   \
      STA   STA   STA
```

### Ad-Hoc Mode (IBSS)

```
    STA ---- STA
     |   \  /  |
     |    \/   |
     |    /\   |
     |   /  \  |
    STA ---- STA
```

---

## WLAN Components

| Component | Description |
|-----------|-------------|
| STA | Station (client device) |
| AP | Access Point |
| BSS | Basic Service Set (one AP) |
| ESS | Extended Service Set (multiple APs) |
| SSID | Network name |
| BSSID | AP's MAC address |

---

## WLAN MAC Protocol: CSMA/CA

### Basic Access

```
1. Sense channel for DIFS
2. If idle: transmit
3. If busy: wait + random backoff
4. Wait for ACK
5. No ACK: retransmit
```

### RTS/CTS (Request to Send / Clear to Send)

```
Sender                AP                  Others
  |--- RTS ----------->|                    |
  |                    |                    |
  |<-- CTS ------------|---- CTS --------->|
  |                    |                   NAV
  |--- DATA ---------->|                    |
  |                    |                    |
  |<-- ACK ------------|                    |
```

**NAV**: Network Allocation Vector (virtual carrier sense)

---

## Hidden Terminal Problem

```
    A -------- B -------- C

A and C can't hear each other
Both may transmit to B simultaneously
RTS/CTS solves this
```

---

## WLAN Security

| Protocol | Security Level | Algorithm |
|----------|----------------|-----------|
| WEP | Broken | RC4 |
| WPA | Improved | TKIP |
| WPA2 | Strong | AES-CCMP |
| WPA3 | Strongest | SAE |

### WPA2 Authentication

| Mode | Use |
|------|-----|
| Personal (PSK) | Home, small office |
| Enterprise (802.1X) | Corporate |

---

## 802.11 Frame Types

| Type | Examples |
|------|----------|
| Management | Beacon, Probe, Association |
| Control | RTS, CTS, ACK |
| Data | User data |

---

## WLAN Channels

### 2.4 GHz Band

```
Non-overlapping channels: 1, 6, 11

Channel:  1   2   3   4   5   6   7   8   9  10  11
         [===]       [===]       [===]
```

### 5 GHz Band

More non-overlapping channels available.

---

## WLAN Configuration

| Parameter | Description |
|-----------|-------------|
| SSID | Network name |
| Channel | Radio channel |
| Security | WPA2/WPA3 |
| Password | Pre-shared key |
| MAC Filter | Device whitelist/blacklist |

---

## WLAN Performance Factors

| Factor | Impact |
|--------|--------|
| Distance | Signal weakens |
| Obstacles | Walls, floors reduce signal |
| Interference | Other devices, networks |
| Congestion | Many users slow network |

---

## Enterprise WLAN Features

| Feature | Description |
|---------|-------------|
| WLAN Controller | Centralized AP management |
| Roaming | Seamless movement between APs |
| Load Balancing | Distribute users across APs |
| QoS | Prioritize voice/video |
| Guest Network | Isolated network for visitors |

---

## WLAN vs Wired LAN

| Feature | WLAN | Wired LAN |
|---------|------|-----------|
| Mobility | Yes | No |
| Speed | Moderate | High |
| Security | Moderate | Higher |
| Installation | Easy | Complex |
| Interference | Yes | No |
| Cost | Lower | Higher (cabling) |

---

## Previous Year Questions

> **UGC-NET 2023**: Wi-Fi 6 standard:
>
> **Answer**: **IEEE 802.11ax**

> **GATE 2023**: CSMA/CA used in:
>
> **Answer**: **Wireless LAN (IEEE 802.11)**

> **UGC-NET 2022**: Hidden terminal solved by:
>
> **Answer**: **RTS/CTS mechanism**

> **UGC-NET 2021**: Non-overlapping 2.4 GHz channels:
>
> **Answer**: **1, 6, and 11**

---

*Add your own notes below:*
