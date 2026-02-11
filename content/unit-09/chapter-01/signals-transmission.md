---
title: Signals and Transmission
lastUpdated: 2024-01-15
---

# Signals and Transmission

## Overview

**Signals** are electromagnetic or electrical representations of data. Understanding signals and their transmission characteristics is fundamental to data communication.

```
Data --> [Encoding] --> Signal --> [Transmission Medium] --> [Decoding] --> Data
```

---

## Types of Signals

```
                    Signals
                       |
           +-----------+-----------+
           |                       |
        Analog                  Digital
    (Continuous)             (Discrete)
           |                       |
     Sine waves              Pulses (0,1)
```

---

## Analog Signals

### Definition

An **analog signal** is a continuous signal that varies smoothly over time. It can have infinite values within a range.

```
Analog Signal (Sine Wave):
Amplitude
    ^
    |    /\      /\      /\
    |   /  \    /  \    /  \
    +--/----\--/----\--/----\--> Time
    |        \/      \/      \
    |
```

### Characteristics of Analog Signals

| Parameter | Description | Formula/Unit |
|-----------|-------------|--------------|
| Amplitude (A) | Height/strength of signal | Volts (V) |
| Frequency (f) | Cycles per second | Hertz (Hz) |
| Period (T) | Time for one complete cycle | T = 1/f seconds |
| Phase | Position of waveform at time t=0 | Degrees or Radians |
| Wavelength | Physical length of one cycle | meters (m) |

### Sine Wave Equation

```
s(t) = A * sin(2*pi*f*t + phase)

Where:
- A = Amplitude
- f = Frequency
- t = Time
- phase = Phase angle

Example:
A = 5V, f = 100 Hz, phase = 0

s(t) = 5 * sin(2*pi*100*t)
```

### Signal Parameters Visualization

```
Amplitude (A)
    ^
    |  A ----+----
    |       /|\
    |      / | \
    |     /  |  \
    +----+---+---+---> Time
    |   |   T   |
    |   |<----->|
    |   One Period
    |

Frequency = 1/T cycles per second
Higher frequency = More cycles in same time
```

---

## Digital Signals

### Definition

A **digital signal** is a discrete signal with a finite number of values, typically representing binary data (0 and 1).

```
Digital Signal:
Voltage
    ^
    |   +----+    +----+    +----+
  1 |   |    |    |    |    |    |
    +---+    +----+    +----+    +---> Time
  0 |
    |
    Bit: 1    0    1    0    1    0
```

### Characteristics of Digital Signals

| Parameter | Description |
|-----------|-------------|
| Bit Interval | Time to send one bit |
| Bit Rate | Number of bits per second (bps) |
| Signal Levels | Number of voltage levels used |
| Voltage Levels | High (1) and Low (0) typically |

### Bit Rate Calculation

```
Bit Rate = Number of bits / Time

Example:
Sending 1000 bits in 1 second
Bit Rate = 1000/1 = 1000 bps = 1 Kbps

Common Units:
- bps (bits per second)
- Kbps (Kilobits per second) = 10^3 bps
- Mbps (Megabits per second) = 10^6 bps
- Gbps (Gigabits per second) = 10^9 bps
```

---

## Analog vs Digital Signals

| Feature | Analog | Digital |
|---------|--------|---------|
| Values | Continuous (infinite) | Discrete (finite) |
| Representation | Sine waves | Square pulses |
| Noise immunity | Low | High |
| Signal degradation | Amplification adds noise | Regeneration restores signal |
| Processing | Complex | Simple |
| Storage | Difficult | Easy |
| Bandwidth | Lower | Higher |
| Examples | Voice, video | Computer data |

---

## Bandwidth

### Definition

**Bandwidth** is the range of frequencies a signal contains or a channel can transmit.

```
Frequency Spectrum:

Power
  ^
  |      +--------+
  |     /|        |\
  |    / |        | \
  |   /  |        |  \
  +--+---+--------+---+--> Frequency
     f1           f2

     Bandwidth = f2 - f1
```

### Types of Bandwidth

| Type | Description |
|------|-------------|
| Signal Bandwidth | Range of frequencies in the signal |
| Channel Bandwidth | Range of frequencies the medium can support |

### Bandwidth Examples

```
Voice Signal:     300 Hz - 3400 Hz = 3100 Hz bandwidth
Telephone Line:   0 - 4000 Hz = 4 KHz bandwidth
TV Channel:       6 MHz bandwidth
FM Radio:         200 KHz per station

Higher bandwidth = More data can be transmitted
```

---

## Throughput

### Definition

**Throughput** is the actual rate at which data is successfully transmitted over a network.

```
                    Maximum
                    Bandwidth
                       |
+----------------------+----------------------+
|                                             |
|    Actual Throughput                        |
|    +------------------+                     |
|    |                  |                     |
+----+------------------+---------------------+

Throughput <= Bandwidth (always)
```

### Throughput vs Bandwidth

| Bandwidth | Throughput |
|-----------|------------|
| Maximum theoretical capacity | Actual achieved rate |
| Fixed by hardware | Varies with conditions |
| Marketing specification | Real-world performance |

### Factors Affecting Throughput

```
Bandwidth (Max Capacity)
     |
     v
Throughput reduced by:
  - Network congestion
  - Protocol overhead
  - Packet loss
  - Latency
  - Hardware limitations
  - Error retransmissions
```

### Example Calculation

```
Scenario:
- Bandwidth: 100 Mbps
- File size: 100 MB = 800 Mb

Theoretical time = 800 Mb / 100 Mbps = 8 seconds

Actual time with 70% throughput:
- Actual throughput: 70 Mbps
- Time = 800 Mb / 70 Mbps = 11.4 seconds
```

---

## Latency (Delay)

### Definition

**Latency** is the time delay for data to travel from source to destination.

### Components of Latency

```
Total Latency = Propagation + Transmission + Queuing + Processing

+------------+    +--------+    +--------+    +------------+
| Propagation| + | Trans- | + | Queuing| + | Processing |
|   Delay    |    | mission|    | Delay  |    |   Delay    |
+------------+    +--------+    +--------+    +------------+
```

| Component | Description | Formula |
|-----------|-------------|---------|
| Propagation Delay | Time for signal to travel | Distance / Speed |
| Transmission Delay | Time to push bits onto link | Data size / Bandwidth |
| Queuing Delay | Time waiting in router queues | Variable |
| Processing Delay | Time to process packet headers | Usually negligible |

### Propagation Delay Calculation

```
Propagation Delay = Distance / Propagation Speed

Propagation Speeds:
- Copper wire: ~2 x 10^8 m/s
- Fiber optic: ~2 x 10^8 m/s
- Wireless: 3 x 10^8 m/s (speed of light)

Example:
Distance: 5000 km = 5,000,000 m
Speed: 2 x 10^8 m/s

Propagation Delay = 5,000,000 / (2 x 10^8) = 0.025 s = 25 ms
```

### Transmission Delay Calculation

```
Transmission Delay = Packet Size / Bandwidth

Example:
Packet: 1000 bytes = 8000 bits
Bandwidth: 1 Mbps = 1,000,000 bps

Transmission Delay = 8000 / 1,000,000 = 0.008 s = 8 ms
```

---

## Data Rate Limits

### Nyquist Bit Rate (Noiseless Channel)

```
Maximum Bit Rate = 2 x B x log2(L)

Where:
- B = Bandwidth (Hz)
- L = Number of signal levels

Example:
B = 3000 Hz, L = 2 (binary)
Max Rate = 2 x 3000 x log2(2) = 6000 bps
```

### Shannon Capacity (Noisy Channel)

```
C = B x log2(1 + SNR)

Where:
- C = Channel capacity (bps)
- B = Bandwidth (Hz)
- SNR = Signal-to-Noise Ratio (linear, not dB)

Example:
B = 3000 Hz, SNR = 1000 (30 dB)
C = 3000 x log2(1001) = 3000 x 9.97 = 29,910 bps
```

### SNR Conversion

```
SNR(dB) = 10 x log10(SNR)

SNR(linear) = 10^(SNR(dB)/10)

Example:
30 dB = 10^(30/10) = 10^3 = 1000
```

---

## Baud Rate vs Bit Rate

### Definitions

| Term | Definition |
|------|------------|
| Baud Rate | Number of signal units (symbols) per second |
| Bit Rate | Number of bits per second |

### Relationship

```
Bit Rate = Baud Rate x bits per symbol

                    = Baud Rate x log2(L)

Where L = number of signal levels
```

### Example

```
Modulation: 16-QAM (16 signal levels)
Baud Rate: 1000 symbols/second

Bits per symbol = log2(16) = 4 bits

Bit Rate = 1000 x 4 = 4000 bps = 4 Kbps
```

### Comparison Table

| Modulation | Levels | Bits/Symbol | Baud Rate | Bit Rate |
|------------|--------|-------------|-----------|----------|
| Binary | 2 | 1 | 1000 | 1000 bps |
| 4-level | 4 | 2 | 1000 | 2000 bps |
| 8-level | 8 | 3 | 1000 | 3000 bps |
| 16-level | 16 | 4 | 1000 | 4000 bps |

---

## Baseband vs Broadband

```
Baseband:
- Digital signals
- Uses entire channel
- Single signal at a time
+----------------------------------+
|    [====Digital Signal====]     |
+----------------------------------+

Broadband:
- Analog signals
- Multiple channels using FDM
+----------------------------------+
| [Ch1] [Ch2] [Ch3] [Ch4] [Ch5]   |
+----------------------------------+
```

| Feature | Baseband | Broadband |
|---------|----------|-----------|
| Signal Type | Digital | Analog |
| Transmission | Bidirectional | Unidirectional |
| Channels | Single | Multiple (FDM) |
| Distance | Short | Long |
| Example | Ethernet LAN | Cable TV |

---

## Important Formulas Summary

```
1. Frequency and Period:
   f = 1/T,  T = 1/f

2. Wavelength:
   wavelength = c/f  (c = speed of light)

3. Nyquist Rate:
   Max Bit Rate = 2 x B x log2(L)

4. Shannon Capacity:
   C = B x log2(1 + SNR)

5. Bit Rate vs Baud Rate:
   Bit Rate = Baud Rate x log2(L)

6. Propagation Delay:
   Tp = Distance / Speed

7. Transmission Delay:
   Tt = Data Size / Bandwidth
```

---

## Previous Year Questions

> **UGC-NET 2023**: Shannon capacity formula is:
>
> **Answer**: **C = B x log2(1 + SNR)**

> **GATE 2023**: If bandwidth is 4000 Hz and SNR is 255, channel capacity is:
>
> **Answer**: C = 4000 x log2(256) = 4000 x 8 = **32,000 bps**

> **UGC-NET 2022**: Propagation delay depends on:
>
> **Answer**: **Distance and propagation speed of the medium**

> **GATE 2022**: Difference between bit rate and baud rate:
>
> **Answer**: **Bit rate = Baud rate x bits per signal element**

---

*Add your own notes below:*
