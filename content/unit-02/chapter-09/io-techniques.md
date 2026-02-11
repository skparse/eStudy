---
title: "I/O Techniques"
lastUpdated: "2026-02-10"
---

# I/O Techniques

Input/Output (I/O) organization deals with how the CPU communicates with peripheral devices.

---

## I/O System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         CPU                                 │
└───────────────────────────┬─────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            │          System Bus           │
            │   (Address, Data, Control)    │
            └───────────────┬───────────────┘
                            │
    ┌───────────────────────┼───────────────────────┐
    │                       │                       │
┌───▼───┐              ┌────▼────┐             ┌────▼────┐
│Memory │              │   I/O   │             │   I/O   │
│       │              │Controller│             │Controller│
└───────┘              │    1    │             │    2    │
                       └────┬────┘             └────┬────┘
                            │                       │
                       ┌────▼────┐             ┌────▼────┐
                       │ Device  │             │ Device  │
                       │(Keyboard│             │ (Disk)  │
                       └─────────┘             └─────────┘
```

---

## I/O Addressing Methods

### Memory-Mapped I/O

```
Same address space for memory and I/O

Address Space:
┌─────────────────┐  0x00000000
│                 │
│     Memory      │
│                 │
├─────────────────┤  0x0FFFFFFF
│                 │
│    I/O Ports    │
│                 │
└─────────────────┘  0xFFFFFFFF

Advantages:
+ Same instructions for memory and I/O
+ Full instruction set available
+ Flexible addressing modes

Disadvantages:
- Uses memory address space
- Cache coherence issues

Example:
MOV [0xFF000000], R1    ; Write to I/O device
```

### Isolated I/O (Port-Mapped I/O)

```
Separate address spaces for memory and I/O

Memory Address Space:     I/O Address Space:
┌─────────────────┐      ┌─────────────────┐
│                 │      │                 │
│                 │      │    I/O Ports    │
│     Memory      │      │    (64K max)    │
│                 │      │                 │
│                 │      │                 │
└─────────────────┘      └─────────────────┘

Advantages:
+ Full address space for memory
+ Clear distinction
+ Simpler protection

Disadvantages:
- Special I/O instructions needed
- Limited addressing modes

Example:
IN  AL, 60h      ; Read from port 60h
OUT 60h, AL      ; Write to port 60h
```

### Comparison

| Feature | Memory-Mapped | Isolated I/O |
|---------|---------------|--------------|
| Instructions | Same as memory | Special I/O |
| Address space | Shared | Separate |
| Addressing modes | All available | Limited |
| Protection | Harder | Easier |
| Cache handling | Complex | Simple |
| Example systems | ARM, MIPS | x86 |

---

## I/O Transfer Techniques

### 1. Programmed I/O (Polling)

CPU continuously checks device status.

```
┌──────────┐                          ┌──────────┐
│   CPU    │                          │  Device  │
└────┬─────┘                          └────┬─────┘
     │                                     │
     │  ┌─────────────────────────────────►│
     │  │      Check Status                │
     │  │◄─────────────────────────────────┤
     │  │      Status = Not Ready          │
     │  │                                  │
     │  │      (Loop/Busy Wait)            │
     │  │                                  │
     │  │─────────────────────────────────►│
     │  │      Check Status                │
     │  │◄─────────────────────────────────┤
     │  │      Status = Ready              │
     │  │                                  │
     │  │─────────────────────────────────►│
     │  │      Transfer Data               │
     │  │◄─────────────────────────────────┤
     │  │                                  │
     └──┘                                  │
```

**Polling Algorithm:**
```
POLL:   READ Status_Register
        TEST Ready_Bit
        JZ POLL              ; Loop if not ready
        READ/WRITE Data_Register
```

**Advantages:**
- Simple to implement
- No special hardware

**Disadvantages:**
- CPU wastes time polling
- CPU utilization = 0% while waiting

### 2. Interrupt-Driven I/O

Device signals CPU when ready.

```
┌──────────┐                          ┌──────────┐
│   CPU    │                          │  Device  │
└────┬─────┘                          └────┬─────┘
     │                                     │
     │  Start I/O, then do other work      │
     │  ─────────────────────────────────► │
     │                                     │
     │  ... CPU executes other tasks ...   │
     │                                     │
     │  ◄───── INTERRUPT ──────────────────┤
     │        (Device Ready)               │
     │                                     │
     │  ─────────────────────────────────► │
     │        Transfer Data                │
     │  ◄───────────────────────────────── │
     │                                     │
     │  Resume other tasks                 │
     │                                     │
```

**Interrupt Handling Process:**
```
1. Device asserts interrupt signal
2. CPU completes current instruction
3. CPU acknowledges interrupt
4. CPU saves context (PC, registers)
5. CPU jumps to Interrupt Service Routine (ISR)
6. ISR handles data transfer
7. ISR signals end (EOI)
8. CPU restores context
9. CPU resumes execution
```

**Interrupt Vector Table:**
```
┌────────────────┬─────────────────────────┐
│ Interrupt #    │ Handler Address         │
├────────────────┼─────────────────────────┤
│     0          │ Divide Error Handler    │
│     1          │ Debug Handler           │
│     ...        │ ...                     │
│     32         │ Timer Handler           │
│     33         │ Keyboard Handler        │
│     ...        │ ...                     │
└────────────────┴─────────────────────────┘
```

**Advantages:**
- CPU not blocked
- Efficient CPU utilization

**Disadvantages:**
- Complex hardware
- Context switching overhead

### 3. Direct Memory Access (DMA)

Specialized controller transfers data without CPU.

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│   ┌──────────┐                          ┌──────────────┐    │
│   │   CPU    │                          │     DMA      │    │
│   │          │                          │  Controller  │    │
│   └────┬─────┘                          └──────┬───────┘    │
│        │                                       │            │
│        │                                       │            │
│   ═════╪═══════════════════════════════════════╪════════    │
│        │           System Bus                  │            │
│   ═════╪═══════════════════════════════════════╪════════    │
│        │                                       │            │
│   ┌────▼─────┐                          ┌──────▼───────┐    │
│   │  Memory  │◄─────────────────────────│    Device    │    │
│   │          │      Direct Transfer      │              │    │
│   └──────────┘                          └──────────────┘    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**DMA Transfer Process:**
```
1. CPU programs DMA controller:
   - Starting memory address
   - Number of bytes to transfer
   - Direction (read/write)
   - Device port

2. CPU initiates transfer
3. DMA takes control of bus (bus mastership)
4. DMA transfers data directly: Device ↔ Memory
5. DMA issues interrupt when complete
6. CPU handles completion
```

**DMA Controller Registers:**
```
┌───────────────────────────────────────────────┐
│              DMA Controller                   │
├───────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────┐ │
│  │ Memory Address Register (MAR)           │ │
│  ├─────────────────────────────────────────┤ │
│  │ Word Count Register (WCR)               │ │
│  ├─────────────────────────────────────────┤ │
│  │ Control Register                         │ │
│  │ (Direction, Mode, Enable)               │ │
│  ├─────────────────────────────────────────┤ │
│  │ Status Register                          │ │
│  │ (Transfer Complete, Error)              │ │
│  └─────────────────────────────────────────┘ │
└───────────────────────────────────────────────┘
```

**DMA Transfer Modes:**

| Mode | Description | Bus Usage |
|------|-------------|-----------|
| Burst | Transfer entire block | CPU stalled |
| Cycle Stealing | Transfer one word at a time | Alternates with CPU |
| Transparent | Transfer when CPU not using bus | No CPU impact |

**Advantages:**
- Fastest bulk transfers
- Minimal CPU involvement

**Disadvantages:**
- Complex hardware
- Expensive

---

## Comparison of I/O Techniques

| Feature | Programmed I/O | Interrupt I/O | DMA |
|---------|---------------|---------------|-----|
| CPU Involvement | 100% | Partial | Minimal |
| Speed | Slowest | Medium | Fastest |
| Hardware | Simple | Moderate | Complex |
| Data Rate | Low | Medium | High |
| Use Case | Simple devices | General | Bulk transfer |
| Example | LED, switch | Keyboard | Disk, Network |

### CPU Utilization

```
         CPU Time Usage

Programmed I/O:
██████████████████████████████████████████████████ 100%
         All CPU time spent on I/O

Interrupt I/O:
████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ~20%
   Useful      Interrupt handling

DMA:
██░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ~5%
 Setup    Interrupt at completion
```

---

## Interrupt System

### Types of Interrupts

```
Interrupts
├── Hardware Interrupts
│   ├── Maskable (can be disabled)
│   │   └── I/O device requests
│   └── Non-Maskable (NMI)
│       └── Critical events (memory error, power fail)
│
└── Software Interrupts
    ├── Traps (intentional)
    │   └── System calls
    └── Exceptions (errors)
        ├── Faults (recoverable)
        ├── Traps (after instruction)
        └── Aborts (severe)
```

### Interrupt Priority

```
                    ┌─────────────┐
   INT 0 ──────────►│             │
   (Highest)        │   Priority  │
   INT 1 ──────────►│   Encoder   │────► To CPU
                    │             │
   INT 2 ──────────►│             │
   (Lowest)         └─────────────┘

Priority schemes:
1. Fixed priority (INT 0 > INT 1 > INT 2)
2. Rotating priority (fair)
3. Software configurable
```

### Interrupt Latency

```
Time from interrupt request to ISR execution:

Interrupt ────────────►│◄─── Latency ───►│◄─── ISR ───►│
                       │                 │             │
                       │ ┌─────────────┐ │             │
                       │ │Finish instr │ │             │
                       │ │Save context │ │             │
                       │ │Identify INT │ │             │
                       │ │Jump to ISR  │ │             │
                       │ └─────────────┘ │             │

Components:
- Instruction completion time
- Context save time
- Interrupt acknowledgment
- Vector lookup time
```

---

## Bus Architecture

### Bus Types

```
┌─────────────────────────────────────────────────────────────┐
│                       System Bus                            │
├───────────────────┬───────────────────┬─────────────────────┤
│    Address Bus    │     Data Bus      │    Control Bus      │
│   (Unidirectional)│  (Bidirectional)  │   (Bidirectional)   │
│                   │                   │                     │
│   Specifies       │   Carries data    │   Control signals:  │
│   memory/IO       │   between         │   - Read/Write      │
│   location        │   components      │   - Interrupt       │
│                   │                   │   - Clock           │
│   Width: 32-64    │   Width: 32-64    │   - Bus request     │
│   bits            │   bits            │   - Bus grant       │
└───────────────────┴───────────────────┴─────────────────────┘
```

### Bus Timing

**Synchronous Bus:**
```
CLK     ─┐  ┌──┐  ┌──┐  ┌──┐  ┌──┐  ┌──
         └──┘  └──┘  └──┘  └──┘  └──┘

Address ────┬──────────────────────────
            │    Valid Address

Data    ────────────┬──────────────────
                    │    Valid Data

All transfers synchronized to clock
+ Simple, predictable
- Slowest device limits speed
```

**Asynchronous Bus:**
```
Request ────┐
            └──────────────────────────

Acknowledge ────────────┐
                        └──────────────

Data    ──────────┬────────────────────
                  │    Valid Data

Handshaking protocol
+ Each device at own speed
- More complex
```

### Bus Arbitration

**Centralized Arbitration:**
```
         ┌───────────────┐
         │   Arbiter     │
         └───────┬───────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
┌───▼───┐   ┌────▼───┐   ┌───▼───┐
│Device │   │Device  │   │Device │
│   A   │   │   B    │   │   C   │
└───────┘   └────────┘   └───────┘

Types:
- Daisy chain (simple, unfair)
- Independent request (fair, complex)
```

**Daisy Chain:**
```
                     ┌─────────┐
   Bus Grant ───────►│ Device  │────►│ Device  │────►│ Device  │
                     │    0    │     │    1    │     │    2    │
                     └────┬────┘     └────┬────┘     └────┬────┘
   Bus Request ◄─────────┴───────────────┴───────────────┘

Priority: Device 0 > Device 1 > Device 2
```

---

## I/O Performance

### Bandwidth Calculation

```
I/O Bandwidth = Data Size / Transfer Time

For DMA:
Bandwidth = Block Size / (Setup Time + Transfer Time)

Example:
Block = 4KB, Setup = 1μs, Transfer rate = 500 MB/s
Transfer time = 4KB / 500 MB/s = 8 μs
Bandwidth = 4KB / (1 + 8) μs = 444 MB/s
```

### Disk I/O Time

```
Access Time = Seek Time + Rotational Latency + Transfer Time

Where:
- Seek Time: Time to move head to track (~5-10 ms)
- Rotational Latency: Time to rotate to sector (avg = 0.5 revolution)
- Transfer Time: Time to read/write data

Example (7200 RPM disk):
Rotational latency = (0.5 / 7200) × 60 = 4.17 ms
```

---

## Solved Examples

### Example 1: I/O Data Rate

**Problem:** A keyboard generates 10 characters/second. Each character is 8 bits. Using interrupt I/O with 50 cycles per interrupt and 1 GHz CPU, what is CPU overhead?

**Solution:**
```
Interrupts per second = 10
Cycles per second for I/O = 10 × 50 = 500 cycles
Total CPU cycles per second = 10⁹

CPU overhead = 500 / 10⁹ = 0.00005%
Very low - interrupt I/O is efficient for slow devices
```

### Example 2: DMA vs Interrupt I/O

**Problem:** Transfer 1MB from disk. Interrupt I/O: 1000 cycles per 4-byte transfer. DMA: 1000 cycles setup + 500 cycles completion. CPU at 2 GHz.

**Solution:**
```
Interrupt I/O:
Transfers = 1MB / 4B = 262,144 transfers
Total cycles = 262,144 × 1000 = 262,144,000 cycles
Time = 262,144,000 / (2 × 10⁹) = 131 ms

DMA:
Total cycles = 1000 + 500 = 1500 cycles
Time = 1500 / (2 × 10⁹) = 0.75 μs

Speedup = 131 ms / 0.75 μs = 174,667×
```

### Example 3: Bus Bandwidth

**Problem:** A 64-bit bus runs at 400 MHz. Each transfer takes 2 cycles. Calculate peak bandwidth.

**Solution:**
```
Transfers per second = 400 MHz / 2 = 200 million
Bytes per transfer = 64 bits / 8 = 8 bytes

Bandwidth = 200 × 10⁶ × 8 = 1.6 GB/s
```

### Example 4: Polling Overhead

**Problem:** A device must be polled every 100μs. Each poll takes 50 CPU cycles. CPU runs at 1 GHz. What is the CPU overhead?

**Solution:**
```
Polls per second = 1 / 100μs = 10,000 polls/s
Cycles for polling = 10,000 × 50 = 500,000 cycles/s
Total CPU cycles = 10⁹ cycles/s

Overhead = 500,000 / 10⁹ = 0.05%
```

---

## Practice Problems

1. Compare the CPU time spent for transferring 1000 bytes:
   - Programmed I/O: 20 cycles per byte
   - Interrupt I/O: 100 cycles per interrupt, 100 bytes per interrupt
   - DMA: 2000 cycles setup, 200 cycles completion

2. A disk has seek time 8ms, 7200 RPM, and transfer rate 150 MB/s. Calculate time to read 64KB.

3. Design a priority interrupt system for 4 devices with fixed priorities.

4. Calculate the maximum data rate for a polling-based system if the device must respond within 1ms and each poll takes 100 CPU cycles at 500 MHz.

---

## Key Formulas

| Formula | Description |
|---------|-------------|
| CPU Overhead = I/O cycles / Total cycles | Percentage CPU time for I/O |
| Bus Bandwidth = Width × Frequency / Cycles | Peak transfer rate |
| Disk Access = Seek + Latency + Transfer | Total disk read/write time |
| Rotational Latency = 60 / (2 × RPM) | Average latency in seconds |
| DMA Time = Setup + Transfer + Completion | Total DMA operation time |

---

## Quick Reference

### I/O Technique Selection

| Data Rate | Volume | Best Method |
|-----------|--------|-------------|
| Low | Low | Programmed I/O |
| Low | Medium | Interrupt I/O |
| Medium | Medium | Interrupt I/O |
| High | High | DMA |

### Common Interrupts (x86)

| IRQ | Device |
|-----|--------|
| 0 | Timer |
| 1 | Keyboard |
| 2 | Cascade (to IRQ 8-15) |
| 6 | Floppy |
| 12 | Mouse |
| 14 | Primary IDE |
| 15 | Secondary IDE |
