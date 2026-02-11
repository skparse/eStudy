---
title: IoT Basics
lastUpdated: 2024-01-15
---

# IoT (Internet of Things) Basics

## Overview

**IoT** connects physical devices to the Internet, enabling them to collect, share, and act on data.

```
+--------+     +----------+     +-------+     +---------+
| Sensor | --> | Gateway  | --> | Cloud | --> | Actions |
| Device |     | (Edge)   |     |Platform|    |Analytics|
+--------+     +----------+     +-------+     +---------+
```

---

## IoT Architecture

### Three-Layer Architecture

```
+---------------------------+
|    Application Layer      |  Smart apps, dashboards
+---------------------------+
|      Network Layer        |  Data transmission
+---------------------------+
|     Perception Layer      |  Sensors, actuators
+---------------------------+
```

### Five-Layer Architecture

| Layer | Function |
|-------|----------|
| Business | Business models, analytics |
| Application | User applications |
| Middleware | Data processing, storage |
| Network | Data transmission |
| Perception | Sensors, actuators |

---

## IoT Components

### Sensors

| Type | Measures |
|------|----------|
| Temperature | Heat levels |
| Humidity | Moisture |
| Motion | Movement |
| Light | Illumination |
| Pressure | Force |
| Proximity | Distance |
| GPS | Location |
| Accelerometer | Acceleration |

### Actuators

| Type | Action |
|------|--------|
| Motors | Movement |
| Relays | Switching |
| Valves | Flow control |
| Speakers | Sound output |
| LEDs | Light output |

### Microcontrollers

| Platform | Features |
|----------|----------|
| Arduino | Easy to use, many sensors |
| Raspberry Pi | Full computer, Linux |
| ESP8266/ESP32 | WiFi built-in |
| NodeMCU | WiFi, Lua/Python |

---

## IoT Communication Protocols

### Short-Range

| Protocol | Range | Speed | Use |
|----------|-------|-------|-----|
| Bluetooth | 10m | 3 Mbps | Wearables |
| ZigBee | 100m | 250 Kbps | Smart home |
| Z-Wave | 30m | 100 Kbps | Home automation |
| NFC | 10cm | 424 Kbps | Payments |

### Long-Range (LPWAN)

| Protocol | Range | Use |
|----------|-------|-----|
| LoRaWAN | 15km | Smart cities |
| Sigfox | 50km | Asset tracking |
| NB-IoT | 10km | Metering |
| LTE-M | 10km | Mobile IoT |

### Application Protocols

| Protocol | Description |
|----------|-------------|
| MQTT | Lightweight publish/subscribe |
| CoAP | REST for constrained devices |
| HTTP | Standard web protocol |
| AMQP | Enterprise messaging |

---

## MQTT Protocol

### Overview

| Feature | Description |
|---------|-------------|
| Pattern | Publish/Subscribe |
| Broker | Central message server |
| QoS Levels | 0, 1, 2 |
| Port | 1883 (plain), 8883 (TLS) |

### MQTT Architecture

```
Publisher A                    Subscribers
    |                          /    |    \
    v                         /     |     \
+--------+ --- Topic A ---> Sub1  Sub2  Sub3
|  MQTT  |
| Broker | --- Topic B ---> Sub4  Sub5
+--------+
    ^
    |
Publisher B
```

### QoS Levels

| Level | Guarantee |
|-------|-----------|
| 0 | At most once (fire and forget) |
| 1 | At least once (acknowledged) |
| 2 | Exactly once (assured) |

---

## IoT Applications

### Smart Home

| Application | Devices |
|-------------|---------|
| Lighting | Smart bulbs, switches |
| Security | Cameras, locks, sensors |
| Climate | Thermostats, AC control |
| Entertainment | Smart TVs, speakers |

### Smart City

| Application | Use |
|-------------|-----|
| Traffic | Smart signals, parking |
| Utilities | Smart meters, grid |
| Environment | Air quality, waste |
| Safety | Surveillance, emergency |

### Industrial IoT (IIoT)

| Application | Use |
|-------------|-----|
| Manufacturing | Predictive maintenance |
| Agriculture | Precision farming |
| Healthcare | Remote monitoring |
| Logistics | Asset tracking |

---

## IoT Security Challenges

| Challenge | Description |
|-----------|-------------|
| Device Constraints | Limited processing, memory |
| Authentication | Weak or default credentials |
| Encryption | Often not implemented |
| Updates | Difficult to patch |
| Physical Access | Devices in exposed locations |

### Security Measures

| Measure | Description |
|---------|-------------|
| Encryption | TLS, DTLS |
| Authentication | Certificates, tokens |
| Secure Boot | Verified startup |
| Updates | OTA (Over-The-Air) |
| Network Segmentation | Isolate IoT networks |

---

## Edge Computing

### Concept

Process data near the source instead of sending everything to cloud.

```
Traditional:
Devices --> [All Data] --> Cloud --> Response

Edge Computing:
Devices --> [Process locally] --> Only relevant data --> Cloud
            Edge Gateway
```

### Benefits

| Benefit | Description |
|---------|-------------|
| Lower Latency | Faster response |
| Bandwidth Savings | Less data to cloud |
| Privacy | Data stays local |
| Reliability | Works offline |

---

## IoT Platforms

| Platform | Provider |
|----------|----------|
| AWS IoT Core | Amazon |
| Azure IoT Hub | Microsoft |
| Google Cloud IoT | Google |
| ThingSpeak | MathWorks |
| IBM Watson IoT | IBM |

---

## IoT Standards

| Standard | Organization | Focus |
|----------|--------------|-------|
| IEEE 802.15.4 | IEEE | Low-rate WPAN |
| 6LoWPAN | IETF | IPv6 over low-power |
| Thread | Thread Group | Home automation |
| Matter | CSA | Smart home interop |

---

## Previous Year Questions

> **UGC-NET 2023**: MQTT uses which pattern?
>
> **Answer**: **Publish/Subscribe**

> **GATE 2023**: Low-power IoT protocol for long range:
>
> **Answer**: **LoRaWAN, Sigfox, NB-IoT**

> **UGC-NET 2022**: IoT Perception layer contains:
>
> **Answer**: **Sensors and Actuators**

> **UGC-NET 2021**: Edge computing in IoT means:
>
> **Answer**: **Processing data near the source/devices**

---

*Add your own notes below:*
