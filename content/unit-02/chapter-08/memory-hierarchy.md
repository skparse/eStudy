---
title: "Memory Hierarchy"
lastUpdated: "2026-02-10"
---

# Memory Hierarchy

Memory hierarchy organizes storage systems by speed, cost, and capacity to optimize performance and cost-effectiveness.

---

## Memory Hierarchy Pyramid

```
                    ▲
                   /│\        Faster
                  / │ \       Smaller
                 /  │  \      More Expensive
                /   │   \
               / CPU│Reg \    ← Registers (< 1 ns)
              /─────┼─────\
             /   L1 │Cache \   ← L1 Cache (1-2 ns)
            /───────┼───────\
           /    L2  │ Cache  \  ← L2 Cache (3-10 ns)
          /─────────┼─────────\
         /      L3  │  Cache   \ ← L3 Cache (10-20 ns)
        /───────────┼───────────\
       /     Main   │  Memory    \ ← RAM (50-100 ns)
      /─────────────┼─────────────\
     /    Secondary │   Storage    \ ← SSD/HDD (μs-ms)
    /───────────────┼───────────────\
   /     Tertiary   │    Storage     \ ← Tape/Cloud
  ▼─────────────────┴─────────────────▼
                  Slower
                  Larger
                  Cheaper
```

---

## Memory Types Comparison

| Memory Type | Access Time | Capacity | Cost/GB | Volatility |
|-------------|-------------|----------|---------|------------|
| Registers | < 1 ns | ~1 KB | - | Volatile |
| L1 Cache | 1-2 ns | 32-64 KB | Very High | Volatile |
| L2 Cache | 3-10 ns | 256 KB-1 MB | High | Volatile |
| L3 Cache | 10-20 ns | 2-64 MB | Medium-High | Volatile |
| Main Memory (RAM) | 50-100 ns | 4-256 GB | ~$5 | Volatile |
| SSD | 50-150 μs | 256 GB-8 TB | ~$0.10 | Non-volatile |
| HDD | 5-10 ms | 1-20 TB | ~$0.02 | Non-volatile |
| Magnetic Tape | Seconds | TB-PB | ~$0.01 | Non-volatile |

---

## Locality of Reference

The foundation of memory hierarchy effectiveness.

### Temporal Locality

```
Recently accessed data is likely to be accessed again soon.

Example:
for (i = 0; i < 1000; i++) {
    sum = sum + a[i];    // 'sum' accessed repeatedly
}

   Time →
   ┌───┬───┬───┬───┬───┬───┬───┬───┐
   │sum│sum│sum│sum│sum│sum│sum│sum│  ← Same location
   └───┴───┴───┴───┴───┴───┴───┴───┘
```

### Spatial Locality

```
Data near recently accessed data is likely to be accessed soon.

Example:
for (i = 0; i < 1000; i++) {
    sum = sum + a[i];    // Sequential array access
}

   Memory →
   ┌────┬────┬────┬────┬────┬────┬────┐
   │a[0]│a[1]│a[2]│a[3]│a[4]│a[5]│... │  ← Adjacent locations
   └────┴────┴────┴────┴────┴────┴────┘
```

---

## Main Memory (RAM)

### Types of RAM

**SRAM (Static RAM):**
```
┌─────────────────────────────────────┐
│           SRAM Cell                 │
│    Uses 6 transistors per bit       │
│                                     │
│    ┌───┐     ┌───┐                 │
│    │INV├─────┤INV│                 │
│    └─┬─┘     └─┬─┘                 │
│      │   ×     │                   │
│      └─────────┘                   │
│                                     │
│  + Fast (1-10 ns)                  │
│  + No refresh needed               │
│  - Expensive                       │
│  - Low density                     │
│  Used for: Cache memory            │
└─────────────────────────────────────┘
```

**DRAM (Dynamic RAM):**
```
┌─────────────────────────────────────┐
│           DRAM Cell                 │
│    Uses 1 transistor + 1 capacitor  │
│                                     │
│         Word Line                   │
│            │                        │
│        ┌───┴───┐                   │
│        │       │                   │
│    ────┤  FET  ├────┐              │
│        │       │    │              │
│        └───────┘   ═══ Capacitor   │
│                     │              │
│        Bit Line ────┘              │
│                                     │
│  + Cheap                           │
│  + High density                    │
│  - Slower (50-100 ns)              │
│  - Requires refresh (every 64ms)   │
│  Used for: Main memory             │
└─────────────────────────────────────┘
```

### DRAM Types Evolution

| Type | Data Rate | Typical Speed | Bandwidth |
|------|-----------|---------------|-----------|
| SDRAM | 1x clock | 100-133 MHz | 800 MB/s |
| DDR | 2x clock | 200-400 MHz | 1.6 GB/s |
| DDR2 | 4x clock | 400-800 MHz | 6.4 GB/s |
| DDR3 | 8x clock | 800-1600 MHz | 12.8 GB/s |
| DDR4 | 8x clock | 1600-3200 MHz | 25.6 GB/s |
| DDR5 | 8x clock | 3200-6400 MHz | 51.2 GB/s |

---

## ROM (Read-Only Memory)

### Types of ROM

| Type | Write | Erase | Use Case |
|------|-------|-------|----------|
| Mask ROM | Factory only | Never | High-volume products |
| PROM | Once (OTP) | Never | Prototyping |
| EPROM | Multiple | UV light | Development |
| EEPROM | Multiple | Electrical | Configuration storage |
| Flash | Multiple | Electrical | SSDs, USB drives |

### Flash Memory

```
┌─────────────────────────────────────┐
│         Flash Memory Cell           │
│                                     │
│         Control Gate                │
│             │                       │
│    ┌────────┴────────┐             │
│    │  Floating Gate  │ ← Stores electrons
│    └────────┬────────┘             │
│             │                       │
│    Source ──┴── Drain               │
│                                     │
│  Types:                             │
│  - NOR Flash: Random access, XIP    │
│  - NAND Flash: Sequential, storage  │
└─────────────────────────────────────┘
```

---

## Memory Organization

### Byte Ordering

**Big Endian:**
```
Address:    100   101   102   103
            ┌─────┬─────┬─────┬─────┐
Value:      │ 12  │ 34  │ 56  │ 78  │
0x12345678  └─────┴─────┴─────┴─────┘
              MSB                LSB

MSB (Most Significant Byte) at lowest address
Used by: Motorola, IBM, network protocols
```

**Little Endian:**
```
Address:    100   101   102   103
            ┌─────┬─────┬─────┬─────┐
Value:      │ 78  │ 56  │ 34  │ 12  │
0x12345678  └─────┴─────┴─────┴─────┘
              LSB                MSB

LSB (Least Significant Byte) at lowest address
Used by: Intel, AMD, ARM (configurable)
```

### Memory Interleaving

Increases effective bandwidth by accessing multiple banks simultaneously.

```
Without Interleaving:
┌──────────────────────────────────────────────┐
│                  Memory Bank                 │
│  Address 0, 1, 2, 3, 4, 5, 6, 7 ...          │
└──────────────────────────────────────────────┘

With 4-Way Interleaving:
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│  Bank 0  │ │  Bank 1  │ │  Bank 2  │ │  Bank 3  │
│ 0,4,8,12 │ │ 1,5,9,13 │ │ 2,6,10,14│ │ 3,7,11,15│
└──────────┘ └──────────┘ └──────────┘ └──────────┘

Bank Selection: Address mod N (where N = number of banks)
```

**Interleaving Benefit:**
```
Access Time Overlap:
Bank 0: ████████
Bank 1:   ████████
Bank 2:     ████████
Bank 3:       ████████
             ↓
Effective bandwidth = N × single bank bandwidth
```

---

## Virtual Memory

Virtual memory allows programs to use more memory than physically available.

### Address Translation

```
┌─────────────────────────────────────────────────────────────┐
│                   Virtual Address                           │
│    ┌────────────────────┬────────────────────┐             │
│    │   Virtual Page #   │    Page Offset     │             │
│    └─────────┬──────────┴────────────────────┘             │
│              │                                              │
│              ▼                                              │
│    ┌─────────────────────┐                                 │
│    │    Page Table       │                                 │
│    │  ┌───────┬───────┐  │                                 │
│    │  │ VPN   │ PPN   │  │                                 │
│    │  ├───────┼───────┤  │                                 │
│    │  │  ...  │  ...  │  │                                 │
│    │  └───────┴───────┘  │                                 │
│    └──────────┬──────────┘                                 │
│               │                                             │
│               ▼                                             │
│    ┌────────────────────┬────────────────────┐             │
│    │  Physical Page #   │    Page Offset     │             │
│    └────────────────────┴────────────────────┘             │
│                   Physical Address                          │
└─────────────────────────────────────────────────────────────┘
```

### Page Table Entry (PTE)

```
┌───┬───┬───┬───┬───┬───┬────────────────────────┐
│ V │ R │ M │ P │ W │ X │   Physical Page Number │
└───┴───┴───┴───┴───┴───┴────────────────────────┘
  │   │   │   │   │   │
  │   │   │   │   │   └── Execute permission
  │   │   │   │   └────── Write permission
  │   │   │   └────────── Present (in memory)
  │   │   └────────────── Modified (dirty bit)
  │   └────────────────── Referenced (accessed)
  └────────────────────── Valid bit
```

### Translation Lookaside Buffer (TLB)

```
┌─────────────────────────────────────────────────────────────┐
│                         TLB                                 │
│  ┌───────────┬───────────┬───────────────────────────────┐ │
│  │    Tag    │    VPN    │           PPN                 │ │
│  ├───────────┼───────────┼───────────────────────────────┤ │
│  │    ...    │    ...    │           ...                 │ │
│  └───────────┴───────────┴───────────────────────────────┘ │
│                                                             │
│  TLB Hit: Fast translation (1-2 cycles)                    │
│  TLB Miss: Page table lookup (10-100+ cycles)              │
└─────────────────────────────────────────────────────────────┘
```

### Page Replacement Algorithms

| Algorithm | Description | Overhead |
|-----------|-------------|----------|
| FIFO | Replace oldest page | Low |
| LRU | Replace least recently used | High |
| Clock | Approximation of LRU | Medium |
| Optimal | Replace page used farthest in future | Theoretical |

**Clock (Second Chance) Algorithm:**
```
        ┌───────────────────────────┐
        │                           │
   ┌────▼────┐  ┌─────────┐  ┌─────┴───┐
   │ Page 0  │──│ Page 1  │──│ Page 2  │
   │  R=1    │  │  R=0    │  │  R=1    │
   └─────────┘  └────┬────┘  └─────────┘
                     │
                   Pointer (victim when R=0)

   If R=1: Clear R, move to next
   If R=0: Replace this page
```

---

## Memory Performance

### Average Memory Access Time (AMAT)

```
AMAT = Hit Time + (Miss Rate × Miss Penalty)

For multi-level hierarchy:
AMAT = T₁ + M₁ × (T₂ + M₂ × (T₃ + ...))

Where:
T = Access time at level
M = Miss rate at level
```

### Example Calculation

**Problem:** L1 cache: 2ns, 5% miss rate. L2 cache: 20ns, 2% miss rate. Memory: 100ns. Calculate AMAT.

**Solution:**
```
AMAT = T_L1 + M_L1 × (T_L2 + M_L2 × T_mem)
     = 2 + 0.05 × (20 + 0.02 × 100)
     = 2 + 0.05 × (20 + 2)
     = 2 + 0.05 × 22
     = 2 + 1.1
     = 3.1 ns
```

---

## Memory Bandwidth

### Bandwidth Calculation

```
Bandwidth = (Bus Width × Clock Rate) / Cycles per transfer

DDR4-3200 Example:
Bandwidth = (64 bits × 3200 MHz × 2) / 8
          = 25.6 GB/s (per channel)

For dual channel: 51.2 GB/s
```

### Memory Latency vs Bandwidth

```
         Bandwidth
             │
    High ────┼────────────────────────●
             │                       /
             │                      /
             │                     /
             │                    /
             │                   /
    Low  ────┼──●───────────────/
             └──┼───────────────┼──── Latency
              Low              High

Modern systems: Bandwidth ↑↑, Latency ↓ (slowly)
```

---

## Solved Examples

### Example 1: Memory Hierarchy Access

**Problem:** A system has:
- L1: 95% hit rate, 2ns access
- L2: 80% hit rate (for L1 misses), 15ns access
- Main Memory: 100ns access

Calculate effective access time.

**Solution:**
```
Method 1 (Direct):
EAT = 0.95 × 2 + 0.05 × 0.80 × (2+15) + 0.05 × 0.20 × (2+15+100)
    = 1.9 + 0.04 × 17 + 0.01 × 117
    = 1.9 + 0.68 + 1.17
    = 3.75 ns

Method 2 (AMAT formula):
AMAT = 2 + 0.05 × (15 + 0.20 × 100)
     = 2 + 0.05 × 35
     = 2 + 1.75
     = 3.75 ns
```

### Example 2: Virtual Memory

**Problem:** A system has 32-bit virtual addresses, 4KB pages, and 512MB physical memory. Calculate:
a) Page offset bits
b) Virtual page number bits
c) Physical page number bits
d) Number of page table entries

**Solution:**
```
a) Page offset = log₂(4KB) = log₂(4096) = 12 bits

b) Virtual page number = 32 - 12 = 20 bits

c) Physical memory pages = 512MB / 4KB = 131,072 pages
   Physical page number = log₂(131,072) = 17 bits

d) Page table entries = 2^20 = 1,048,576 entries
```

### Example 3: TLB Performance

**Problem:** TLB access: 1ns, hit rate 98%. Page table access: 50ns. Memory access: 100ns. Calculate effective memory access time.

**Solution:**
```
With TLB hit (98%):
Time = TLB + Memory = 1 + 100 = 101 ns

With TLB miss (2%):
Time = TLB + Page Table + Memory = 1 + 50 + 100 = 151 ns

Effective time = 0.98 × 101 + 0.02 × 151
               = 98.98 + 3.02
               = 102 ns
```

---

## Practice Problems

1. A system has 64KB L1 cache (1ns), 1MB L2 cache (10ns), and main memory (80ns). L1 miss rate is 4%, L2 miss rate is 20%. Calculate AMAT.

2. Virtual address is 48 bits, page size is 8KB, and physical memory is 16GB. Find:
   - Number of bits for page offset
   - Number of virtual pages
   - Number of physical frames

3. Compare SRAM and DRAM for a 64KB cache vs 4GB main memory application.

4. Design a 4-way interleaved memory system for 256MB with access time optimization.

---

## Key Formulas

| Formula | Description |
|---------|-------------|
| AMAT = Hit Time + Miss Rate × Miss Penalty | Average memory access time |
| Bandwidth = Width × Frequency / 8 | Memory bandwidth (bytes/s) |
| Page Offset = log₂(Page Size) | Bits for offset within page |
| Pages = Memory Size / Page Size | Number of pages/frames |
| TLB EAT = h×(t_TLB+t_m) + (1-h)×(t_TLB+t_pt+t_m) | Effective access with TLB |

---

## Quick Reference

| Memory Level | Access Time | Size Range |
|--------------|-------------|------------|
| Registers | < 1 ns | < 1 KB |
| L1 Cache | 1-2 ns | 32-64 KB |
| L2 Cache | 3-10 ns | 256 KB - 1 MB |
| L3 Cache | 10-20 ns | 2-64 MB |
| RAM | 50-100 ns | 4-256 GB |
| SSD | 50-150 μs | 256 GB - 8 TB |
| HDD | 5-10 ms | 1-20 TB |
