---
title: Wireless Networks
lastUpdated: 2024-01-15
---

# Wireless Networks

## Overview

**Wireless networks** use radio waves, infrared, or microwave signals to transmit data without physical cables.

```
Wireless Communication:
+----------+     ))))))))     +----------+
|  Device  |     Wireless     |  Device  |
|    A     | <--------------> |    B     |
+----------+     Signals      +----------+
```

---

## Classification of Wireless Networks

```
                Wireless Networks
                       |
    +-------+----------+----------+-------+
    |       |          |          |       |
   WPAN    WLAN      WMAN      WWAN
  (802.15) (802.11)  (802.16)  (Cellular)
    |       |          |          |
 Bluetooth WiFi     WiMAX      3G/4G/5G
 Zigbee
```

| Type | Range | Standard | Example |
|------|-------|----------|---------|
| WPAN | ~10m | IEEE 802.15 | Bluetooth, Zigbee |
| WLAN | ~100m | IEEE 802.11 | Wi-Fi |
| WMAN | ~50km | IEEE 802.16 | WiMAX |
| WWAN | Unlimited | 3GPP | Cellular (4G, 5G) |

---

## IEEE 802.11 (Wi-Fi)

### Wi-Fi Standards Evolution

| Standard | Year | Frequency | Max Speed | Range |
|----------|------|-----------|-----------|-------|
| 802.11 | 1997 | 2.4 GHz | 2 Mbps | 20m |
| 802.11a | 1999 | 5 GHz | 54 Mbps | 35m |
| 802.11b | 1999 | 2.4 GHz | 11 Mbps | 35m |
| 802.11g | 2003 | 2.4 GHz | 54 Mbps | 38m |
| 802.11n (Wi-Fi 4) | 2009 | 2.4/5 GHz | 600 Mbps | 70m |
| 802.11ac (Wi-Fi 5) | 2014 | 5 GHz | 6.9 Gbps | 35m |
| 802.11ax (Wi-Fi 6) | 2019 | 2.4/5/6 GHz | 9.6 Gbps | 35m |
| 802.11be (Wi-Fi 7) | 2024 | 2.4/5/6 GHz | 46 Gbps | - |

### Wi-Fi Architecture

```
Infrastructure Mode:
                   Internet
                      |
                  +---+---+
                  | Router|
                  +---+---+
                      |
                  +---+---+
                  |  AP   |  Access Point
                  +---+---+
                    / | \
                   /  |  \
                  /   |   \
            +---+ +---+ +---+
            |PC1| |PC2| |PC3|  Wireless Clients
            +---+ +---+ +---+

Ad-hoc Mode (IBSS):
            +---+
            |PC1|--------+
            +---+        |
              |    +---+ |
              +----|PC2|-+
              |    +---+ |
            +---+        |
            |PC3|--------+
            +---+
        Direct device-to-device
```

### Wi-Fi Components

| Component | Description |
|-----------|-------------|
| STA (Station) | Wireless client device |
| AP (Access Point) | Bridge between wireless and wired |
| BSS (Basic Service Set) | Single AP and its clients |
| ESS (Extended Service Set) | Multiple APs with same SSID |
| SSID | Network name (Service Set Identifier) |
| BSSID | AP's MAC address |

### BSS and ESS Architecture

```
BSS (Basic Service Set):
        +------+
        |  AP  |
        +------+
         /  |  \
        /   |   \
      STA  STA  STA

ESS (Extended Service Set):
Same SSID across all APs

   +------+         +------+
   | AP1  |         | AP2  |
   +------+         +------+
     /|\    Wired     /|\
    / | \  Backbone  / | \
   STA STA STA      STA STA STA

Client can roam between APs
```

### 802.11 Frame Format

```
+--------+--------+--------+--------+--------+--------+
| Frame  |Duration|Address |Address |Address |Sequence|
|Control | ID     |   1    |   2    |   3    |Control |
| 2B     | 2B     |  6B    |  6B    |  6B    |   2B   |
+--------+--------+--------+--------+--------+--------+
|Address |  QoS   |  HT    |        Data          |FCS |
|   4    |Control |Control |      (0-2312 B)      | 4B |
|  6B    |  2B    |  4B    |                      |    |
+--------+--------+--------+----------------------+----+
```

### Wi-Fi Security

| Protocol | Year | Security Level |
|----------|------|----------------|
| WEP | 1997 | Broken (insecure) |
| WPA | 2003 | Improved (TKIP) |
| WPA2 | 2004 | Strong (AES-CCMP) |
| WPA3 | 2018 | Strongest (SAE) |

```
Security Evolution:

WEP (Wired Equivalent Privacy):
- RC4 encryption
- 40 or 104 bit keys
- Easily cracked - DO NOT USE!

WPA (Wi-Fi Protected Access):
- TKIP (Temporal Key Integrity Protocol)
- Per-packet key mixing
- Transitional solution

WPA2:
- AES-CCMP encryption
- 128-bit keys
- Current standard for most networks

WPA3:
- SAE (Simultaneous Authentication of Equals)
- Forward secrecy
- Protection against offline attacks
```

---

## Bluetooth (IEEE 802.15.1)

### Overview

Short-range wireless technology for personal area networks (WPAN).

```
Bluetooth Piconet:
           Master
          +-----+
          |  M  |
          +--+--+
            /|\
           / | \
          /  |  \
       +--+ +--+ +--+
       |S1| |S2| |S3|  Slaves (up to 7 active)
       +--+ +--+ +--+
```

### Bluetooth Specifications

| Feature | Description |
|---------|-------------|
| Frequency | 2.4 GHz ISM band |
| Range | 10m (Class 2), 100m (Class 1) |
| Speed | 1-3 Mbps (Classic), 2 Mbps (BLE) |
| Topology | Piconet (1 master, 7 slaves) |
| Spread Spectrum | FHSS (79 channels) |

### Bluetooth Versions

| Version | Speed | Features |
|---------|-------|----------|
| 1.x | 1 Mbps | Basic audio, data |
| 2.0 + EDR | 3 Mbps | Enhanced Data Rate |
| 3.0 + HS | 24 Mbps | High Speed (Wi-Fi) |
| 4.0 (BLE) | 1 Mbps | Low Energy |
| 5.0 | 2 Mbps | Long range, IoT |
| 5.2 | 2 Mbps | LE Audio |

### Bluetooth Low Energy (BLE)

```
Classic Bluetooth vs BLE:

Classic:                    BLE:
- Always connected         - Connect when needed
- Higher power             - Very low power
- Audio streaming          - Sensors, beacons
- File transfer            - IoT devices
- Keyboards, mice          - Fitness trackers
```

---

## Zigbee (IEEE 802.15.4)

### Overview

Low-power, low-data-rate wireless technology for IoT and home automation.

```
Zigbee Network Topology:

Star:           Mesh:              Cluster Tree:
    C               C                    C
   /|\             /|\                  /|\
  / | \           / | \                / | \
 R  R  R         R--R--R              R   R   R
                  \ | /              /|\ /|\ /|\
                   \|/              E E E E E E
                    E
C = Coordinator
R = Router
E = End Device
```

| Feature | Zigbee |
|---------|--------|
| Frequency | 2.4 GHz, 915 MHz, 868 MHz |
| Data Rate | 250 Kbps |
| Range | 10-100m |
| Nodes | Up to 65,000 |
| Power | Very low (years on battery) |
| Use Cases | Smart home, industrial |

---

## WiMAX (IEEE 802.16)

### Overview

Wireless Metropolitan Area Network technology for broadband access.

```
WiMAX Architecture:

                  Internet
                     |
                +----+----+
                | WiMAX   |
                | Base    |
                | Station |
                +----+----+
                    )))
               ((((    ))))
              (( Coverage   ))
             ((   50 km      ))
              ((            ))
               (( Area    ))
                ((       ))
                 )))  (((
                    ||
           +-------+--------+
           |       |        |
         Home   Office   Mobile
```

### WiMAX vs Wi-Fi

| Feature | Wi-Fi | WiMAX |
|---------|-------|-------|
| Standard | 802.11 | 802.16 |
| Range | ~100m | ~50km |
| Usage | LAN | MAN |
| Mobility | Limited | Full |
| QoS | Basic | Advanced |
| Licensing | Unlicensed | Licensed |

---

## Infrared (IrDA)

```
Infrared Communication:

Device A          Device B
+------+          +------+
|  []  |  ~~~~>  |  []  |
+------+  Infrared +------+
           Beam

Characteristics:
- Line of sight required
- Short range (1m)
- Cannot penetrate walls
- No interference with radio
- Example: TV remotes
```

---

## Wireless Network Challenges

### 1. Hidden Terminal Problem

```
    A -------- B -------- C

A and C cannot hear each other
Both may transmit to B simultaneously
Result: Collision at B

Solution: RTS/CTS (Request to Send / Clear to Send)
```

### 2. Exposed Terminal Problem

```
    A -------- B         C -------- D

B transmitting to A
C wants to transmit to D
C can hear B, so it waits
But C->D would NOT interfere with B->A!
Result: Unnecessary waiting
```

### 3. Signal Fading

```
Types of Fading:

Path Loss:
Signal strength decreases with distance

Multipath Fading:
       Direct path
A ----------------> B
 \                 /
  \    Reflected /
   \    path    /
    \----------/
     Wall/Object

Signals arrive at different times
Can add destructively
```

---

## Wireless Frequency Bands

| Band | Frequency | Use |
|------|-----------|-----|
| ISM 2.4 GHz | 2.4-2.5 GHz | Wi-Fi, Bluetooth |
| U-NII 5 GHz | 5.15-5.85 GHz | Wi-Fi |
| CBRS | 3.5 GHz | Private LTE/5G |
| mmWave | 24-100 GHz | 5G, radar |

---

## Comparison Table

| Technology | Range | Speed | Power | Use Case |
|------------|-------|-------|-------|----------|
| Bluetooth | 10m | 3 Mbps | Low | Audio, peripherals |
| Zigbee | 100m | 250 Kbps | Very low | IoT, sensors |
| Wi-Fi | 100m | 9.6 Gbps | High | Internet access |
| WiMAX | 50 km | 1 Gbps | High | Broadband |
| NFC | 10cm | 424 Kbps | Very low | Payments |

---

## Previous Year Questions

> **UGC-NET 2023**: Wi-Fi 6 standard is:
>
> **Answer**: **IEEE 802.11ax**

> **GATE 2023**: Maximum devices in a Bluetooth piconet:
>
> **Answer**: **8** (1 master + 7 active slaves)

> **UGC-NET 2022**: WiMAX is defined by which IEEE standard?
>
> **Answer**: **IEEE 802.16**

> **GATE 2022**: Hidden terminal problem is solved by:
>
> **Answer**: **RTS/CTS mechanism**

> **UGC-NET 2021**: Zigbee is used for:
>
> **Answer**: **Low-power IoT and home automation applications**

---

*Add your own notes below:*
