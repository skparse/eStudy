---
title: Transmission Impairments
lastUpdated: 2024-01-15
---

# Transmission Impairments

## Overview

When signals travel through transmission media, they experience various impairments that degrade signal quality. Understanding these impairments is crucial for designing reliable communication systems.

```
Ideal Signal         Impaired Signal
    ^                    ^
    |    /\  /\         |    /\  /\
    |   /  \/  \        |   /  \/  ~
    +---+------+--->    +---+------+--->
        Original            Degraded
```

---

## Types of Transmission Impairments

```
            Transmission Impairments
                      |
        +-------------+-------------+
        |             |             |
   Attenuation    Distortion      Noise
        |             |             |
    Signal       Signal shape    External
    weakening    changes        interference
```

---

## 1. Attenuation

### Definition

**Attenuation** is the gradual loss of signal strength as it travels through a medium. Signal energy is absorbed by the medium.

```
Signal Strength vs Distance:

Strength
    ^
    |***
    |   ****
    |       ****
    |           ****
    |               ****
    +--------------------> Distance

Signal gets weaker with distance
```

### Causes of Attenuation

| Medium | Cause |
|--------|-------|
| Copper wire | Resistance converts electrical energy to heat |
| Fiber optic | Absorption and scattering of light |
| Wireless | Signal spreading, absorption by atmosphere |

### Attenuation Measurement (Decibels)

```
Attenuation (dB) = 10 x log10(P2/P1)

Where:
- P1 = Input power
- P2 = Output power

Negative value indicates loss

Example:
P1 = 100 mW, P2 = 10 mW
Attenuation = 10 x log10(10/100) = 10 x (-1) = -10 dB
```

### Attenuation vs Frequency

```
Higher frequency = Higher attenuation

Loss (dB)
    ^
    |                    /
    |                  /
    |               /
    |            /
    |         /
    +--------+-------------> Frequency

High frequencies attenuate faster
```

### Solution: Amplifiers and Repeaters

```
Original          Amplifier         Receiver
Signal    -----> +----------+ ---->  Signal
[Strong]         | Amplify  |       [Strong]
                 +----------+

Without amplifier: Signal becomes too weak

Problem: Amplifiers also amplify noise!
```

### Repeaters vs Amplifiers

| Amplifier | Repeater |
|-----------|----------|
| Analog signals | Digital signals |
| Amplifies signal + noise | Regenerates clean signal |
| Noise accumulates | Noise removed |

```
Amplifier (Analog):
[Signal + Noise] --> [Amplify] --> [Stronger Signal + Stronger Noise]

Repeater (Digital):
[Degraded 0/1] --> [Detect] --> [Regenerate] --> [Clean 0/1]
```

---

## 2. Distortion

### Definition

**Distortion** is the change in signal shape due to different frequency components traveling at different speeds through the medium.

```
Original Signal:              Distorted Signal:
    +----+                        +---+
    |    |                       /    \
----+    +----               ---+      +---
   Square Wave               Rounded edges, ringing
```

### Types of Distortion

#### a) Delay Distortion (Dispersion)

```
Signal components travel at different speeds:

Original:   f1 + f2 + f3 (in phase)
After:      f1 arrives first
            f2 arrives later
            f3 arrives last

Result: Signal "smears" over time
```

```
Sent:     |____|    |____|    |____|
Received: |____----____|----______|

Bits overlap - Inter-Symbol Interference (ISI)
```

#### b) Frequency Distortion

```
Different frequencies attenuated differently:

Original Signal:
+------------------+
| f1  f2  f3  f4   |  (All same amplitude)
+------------------+

After Transmission:
+------------------+
| f1  f2  f3  f4   |
| Big Med Sml Tiny |  (High freq attenuated more)
+------------------+
```

### Inter-Symbol Interference (ISI)

```
Ideal:    [Bit 1][Bit 2][Bit 3]
           |      |      |
           v      v      v
          Clear boundaries

With ISI: [Bit 1][Bit 2][Bit 3]
            \  /\  /\  /
             \/  \/  \/
          Bits overlap - Errors!
```

### Solutions for Distortion

| Solution | Description |
|----------|-------------|
| Equalization | Compensate for frequency-dependent loss |
| Lower data rate | More time per bit reduces ISI |
| Better encoding | Manchester encoding has timing info |
| Adaptive filters | Dynamically adjust for channel |

---

## 3. Noise

### Definition

**Noise** is unwanted electrical or electromagnetic energy that interferes with the desired signal.

```
Clean Signal:
    |    /\    /\
    |   /  \  /  \
----+--/----\/----\---->

Noisy Signal:
    |    /\~  /\
    |   /~ \ /  ~\
---~+~/----~\/---~\~--->
        ^^^^ Noise added
```

### Types of Noise

#### a) Thermal Noise (White Noise/Johnson Noise)

```
Caused by random motion of electrons

Present in ALL electronic devices
Cannot be eliminated, only minimized

Characteristics:
- Uniform across all frequencies (white)
- Proportional to temperature
- Proportional to bandwidth

Formula:
N = k x T x B

Where:
k = Boltzmann's constant (1.38 x 10^-23 J/K)
T = Temperature (Kelvin)
B = Bandwidth (Hz)
```

#### b) Induced Noise

```
Caused by electromagnetic interference (EMI)

Sources:
- Motors
- Power lines
- Fluorescent lights
- Other electronic devices

          Power Line
             |||
             vvv
    +------------------+
    | Cable picks up   |
    | interference     |
    +------------------+
```

#### c) Crosstalk

```
Signal from one wire couples to adjacent wire

Wire A: ======Signal======>
             ||||||
             vvvvvv
Wire B: ------noise-------->

Common in telephone lines
(Hearing other conversations)
```

#### d) Impulse Noise

```
Short bursts of irregular high-amplitude noise

Timeline:
    |                  *
    |      *          ***
    |_____***____________ Normal signal level
           |  |       |
         Impulse    Impulse
           noise      noise

Causes:
- Lightning
- Power surges
- Switching equipment

Very damaging to digital signals!
```

### Noise Visualization

```
Signal + Noise Types:

Original:    ----/\----/\----

Thermal:     ----/\~~~~~/\~~~~ (continuous random)

Impulse:     ----/\----**/\---- (sudden spikes)

Crosstalk:   ----/\--==/\==----- (periodic interference)
```

---

## Signal-to-Noise Ratio (SNR)

### Definition

**SNR** measures the ratio of signal power to noise power.

```
SNR = Signal Power / Noise Power

SNR (dB) = 10 x log10(Signal Power / Noise Power)
```

### SNR Visualization

```
High SNR (Good):           Low SNR (Bad):
    ^                          ^
    | Signal                   | Signal
    | +--------+               | +--+
    | |        |               | |  | Noise
    | |  Noise |               | +--+---+
    | |  +--+  |               |        |
    +-------------->           +----------->

Signal >> Noise            Signal ~ Noise
```

### SNR Examples

| Application | Typical SNR |
|-------------|-------------|
| Voice quality | 40 dB (good) |
| Video | 50-60 dB |
| High-quality audio | 90-100 dB |
| Minimum for data | 10-15 dB |

### SNR and Channel Capacity

```
Shannon Capacity: C = B x log2(1 + SNR)

Higher SNR --> Higher capacity

Example:
B = 3000 Hz

SNR = 10 (10 dB):  C = 3000 x log2(11) = 10,380 bps
SNR = 100 (20 dB): C = 3000 x log2(101) = 19,980 bps
SNR = 1000 (30 dB): C = 3000 x log2(1001) = 29,910 bps
```

---

## Bit Error Rate (BER)

### Definition

**BER** measures the number of bit errors relative to total bits transmitted.

```
BER = Number of Error Bits / Total Bits Transmitted

Example:
1 error in 1,000,000 bits = 10^-6 BER
```

### Typical BER Requirements

| Application | Required BER |
|-------------|--------------|
| Voice | 10^-3 (1 in 1000) |
| Data | 10^-6 (1 in million) |
| Banking/Financial | 10^-9 (1 in billion) |
| Storage systems | 10^-12 to 10^-15 |

### Factors Affecting BER

```
+----------------+
|     BER        |
+-------+--------+
        |
+-------+--------+-------+--------+
|       |        |       |        |
SNR   Signal   Noise  Encoding  Channel
      type            scheme    condition
```

---

## Mitigation Techniques

### For Attenuation

| Technique | Description |
|-----------|-------------|
| Amplifiers | Boost analog signal strength |
| Repeaters | Regenerate digital signals |
| Shorter segments | Less distance = less attenuation |
| Better media | Fiber optic has less attenuation |

### For Distortion

| Technique | Description |
|-----------|-------------|
| Equalization | Compensate for frequency response |
| Lower bit rates | Reduce ISI |
| Training sequences | Adaptive equalization |
| Better encoding | Encoding with timing recovery |

### For Noise

| Technique | Description |
|-----------|-------------|
| Shielding | Block external interference |
| Twisted pair | Cancel induced noise |
| Filtering | Remove out-of-band noise |
| Error correction | Detect and fix bit errors |
| Signal coding | Increase redundancy |

---

## Summary Table

| Impairment | Cause | Effect | Solution |
|------------|-------|--------|----------|
| Attenuation | Medium resistance | Weak signal | Amplifiers/Repeaters |
| Distortion | Different propagation speeds | Signal shape change | Equalization |
| Thermal Noise | Electron motion | Random interference | Cannot eliminate |
| Impulse Noise | External events | Bit errors | Error correction |
| Crosstalk | Adjacent wires | Interference | Shielding, twisting |

---

## Important Formulas

```
1. Attenuation (dB):
   A = 10 x log10(P_out/P_in)

2. Signal-to-Noise Ratio:
   SNR = P_signal / P_noise
   SNR(dB) = 10 x log10(P_signal/P_noise)

3. Thermal Noise Power:
   N = k x T x B

4. Shannon Capacity:
   C = B x log2(1 + SNR)

5. Bit Error Rate:
   BER = Errors / Total Bits
```

---

## Previous Year Questions

> **UGC-NET 2023**: What is attenuation in data communication?
>
> **Answer**: **Loss of signal strength as it travels through medium**

> **GATE 2023**: Thermal noise is also known as:
>
> **Answer**: **White noise or Johnson noise**

> **UGC-NET 2022**: Crosstalk is caused by:
>
> **Answer**: **Electromagnetic coupling between adjacent wires**

> **GATE 2022**: If signal power is 100 mW and noise power is 1 mW, SNR in dB is:
>
> **Answer**: SNR(dB) = 10 x log10(100/1) = 10 x 2 = **20 dB**

> **UGC-NET 2021**: Impulse noise is characterized by:
>
> **Answer**: **Short duration, high amplitude irregular spikes**

---

*Add your own notes below:*
