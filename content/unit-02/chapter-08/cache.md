---
title: "Cache Memory"
lastUpdated: "2026-02-10"
---

# Cache Memory

Cache memory is a small, fast memory that stores copies of frequently accessed data to reduce average access time.

---

## Cache Fundamentals

```
┌─────────────────────────────────────────────────────────────┐
│                        CPU                                  │
│   ┌─────────┐                                               │
│   │  Core   │                                               │
│   └────┬────┘                                               │
│        │                                                    │
│   ┌────▼────┐     Cache Hit (Fast)                         │
│   │ L1 Cache│────────────────────────►  Data               │
│   └────┬────┘                                               │
│        │ Miss                                               │
│   ┌────▼────┐                                               │
│   │ L2 Cache│────────────────────────►  Data               │
│   └────┬────┘                                               │
│        │ Miss                                               │
└────────┼────────────────────────────────────────────────────┘
         │
    ┌────▼────┐     Cache Miss (Slow)
    │  Main   │
    │ Memory  │────────────────────────►  Data
    └─────────┘
```

### Cache Terminology

| Term | Definition |
|------|------------|
| Hit | Data found in cache |
| Miss | Data not in cache |
| Hit Rate | Hits / Total Accesses |
| Miss Rate | 1 - Hit Rate |
| Hit Time | Time to access cache |
| Miss Penalty | Extra time on miss |
| Block (Line) | Unit of data transfer |
| Tag | Identifier for cached data |

---

## Cache Organization

### Address Breakdown

```
Memory Address:
┌────────────────┬────────────────┬──────────────┐
│      Tag       │     Index      │    Offset    │
└────────────────┴────────────────┴──────────────┘
       │                │                │
       │                │                └──► Selects byte within block
       │                └─────────────────► Selects cache set/line
       └──────────────────────────────────► Identifies which memory block
```

### Address Field Calculations

```
Given:
- Cache Size = C
- Block Size = B
- Number of Sets = S
- Associativity = N (ways)

Calculations:
- Number of Blocks = C / B
- Number of Sets = (C / B) / N
- Offset Bits = log₂(B)
- Index Bits = log₂(S)
- Tag Bits = Address Bits - Index Bits - Offset Bits
```

---

## Cache Mapping Techniques

### 1. Direct Mapped Cache

Each memory block maps to exactly one cache line.

```
Cache Line = (Block Address) mod (Number of Lines)

Memory Address:
┌────────────────┬────────────────┬──────────────┐
│      Tag       │     Index      │    Offset    │
└────────────────┴────────────────┴──────────────┘

                    ┌───────────┐
                    │   Cache   │
                    ├───────────┤
  Block 0,4,8...───►│  Line 0   │
                    ├───────────┤
  Block 1,5,9...───►│  Line 1   │
                    ├───────────┤
  Block 2,6,10..───►│  Line 2   │
                    ├───────────┤
  Block 3,7,11..───►│  Line 3   │
                    └───────────┘
```

**Example: 4-Line Direct Mapped Cache**
```
Memory blocks → Cache lines:
Block 0  → Line 0 (0 mod 4)
Block 1  → Line 1 (1 mod 4)
Block 2  → Line 2 (2 mod 4)
Block 3  → Line 3 (3 mod 4)
Block 4  → Line 0 (4 mod 4) ← Conflict with Block 0
Block 5  → Line 1 (5 mod 4)
...
```

**Advantages:** Simple, fast
**Disadvantages:** High conflict miss rate

### 2. Fully Associative Cache

Any memory block can go in any cache line.

```
Memory Address:
┌──────────────────────────────┬──────────────┐
│            Tag               │    Offset    │
└──────────────────────────────┴──────────────┘
              │
              │    ┌───────────┐
              │    │   Cache   │
              ▼    ├───────────┤
   Compare ───────►│  Line 0   │
   with all tags   ├───────────┤
              ────►│  Line 1   │
                   ├───────────┤
              ────►│  Line 2   │
                   ├───────────┤
              ────►│  Line 3   │
                   └───────────┘
```

**Advantages:** Lowest miss rate
**Disadvantages:** Expensive hardware (parallel tag comparison)

### 3. Set Associative Cache

Compromise between direct mapped and fully associative.

```
n-way set associative: n lines per set

Memory Address:
┌────────────────┬────────────────┬──────────────┐
│      Tag       │   Set Index    │    Offset    │
└────────────────┴────────────────┴──────────────┘

2-Way Set Associative Cache (4 sets):
                    ┌─────────────────────┐
                    │       Cache         │
                    │  Way 0    │  Way 1  │
                    ├───────────┼─────────┤
  Set 0 ───────────►│  Block    │  Block  │
                    ├───────────┼─────────┤
  Set 1 ───────────►│  Block    │  Block  │
                    ├───────────┼─────────┤
  Set 2 ───────────►│  Block    │  Block  │
                    ├───────────┼─────────┤
  Set 3 ───────────►│  Block    │  Block  │
                    └───────────┴─────────┘
```

### Mapping Comparison

| Type | Sets | Ways | Index Bits | Tag Comparisons |
|------|------|------|------------|-----------------|
| Direct Mapped | N | 1 | log₂(N) | 1 |
| n-Way Assoc. | N/n | n | log₂(N/n) | n |
| Fully Assoc. | 1 | N | 0 | N |

---

## Cache Line Structure

```
┌───────┬────────┬───────────────────────────────────────────┐
│ Valid │  Tag   │                 Data Block                │
│  Bit  │        │   (B bytes = multiple words)              │
└───────┴────────┴───────────────────────────────────────────┘
   │       │                      │
   │       │                      └──► Cached data
   │       └─────────────────────────► Identifies source address
   └─────────────────────────────────► Is this line valid?

For write-back cache:
┌───────┬───────┬────────┬───────────────────────────────────┐
│ Valid │ Dirty │  Tag   │            Data Block             │
└───────┴───────┴────────┴───────────────────────────────────┘
           │
           └──► Has this line been modified?
```

---

## Cache Operations

### Read Operation

```
                     ┌─────────────┐
                     │   Address   │
                     └──────┬──────┘
                            │
                     ┌──────▼──────┐
                     │Extract Index│
                     │  and Tag    │
                     └──────┬──────┘
                            │
                     ┌──────▼──────┐
              ┌──────│ Tag Match?  │──────┐
              │ No   │ Valid = 1?  │ Yes  │
              │      └─────────────┘      │
              │                           │
       ┌──────▼──────┐             ┌──────▼──────┐
       │ Cache MISS  │             │ Cache HIT   │
       └──────┬──────┘             └──────┬──────┘
              │                           │
       ┌──────▼──────┐             ┌──────▼──────┐
       │Fetch from   │             │Return data  │
       │Main Memory  │             │from cache   │
       └──────┬──────┘             └─────────────┘
              │
       ┌──────▼──────┐
       │Update cache │
       │line         │
       └─────────────┘
```

### Write Policies

**Write Hit Policies:**

| Policy | Description | Pros | Cons |
|--------|-------------|------|------|
| Write-Through | Write to cache and memory | Simple, consistent | Slow writes |
| Write-Back | Write to cache only, update memory later | Fast writes | Complex |

**Write Miss Policies:**

| Policy | Description |
|--------|-------------|
| Write-Allocate | Fetch block to cache, then write |
| No-Write-Allocate | Write directly to memory, no cache update |

**Common Combinations:**
- Write-Through + No-Write-Allocate
- Write-Back + Write-Allocate

### Write-Back with Dirty Bit

```
Write Hit:
1. Write to cache
2. Set dirty bit = 1

Replacement:
If dirty bit = 1:
    Write block back to memory (write-back)
Then:
    Load new block
```

---

## Replacement Policies

When cache is full and a new block must be loaded.

### LRU (Least Recently Used)

```
Track usage order, replace least recently used.

Access sequence: A, B, C, A, D (2-way cache)

Time 1: A          [A, -]
Time 2: B          [A, B]
Time 3: C          [C, B]  ← A was LRU, replaced
Time 4: A          [C, A]  ← B was LRU
Time 5: D          [D, A]  ← C was LRU, replaced
```

### FIFO (First In First Out)

```
Replace oldest block regardless of usage.

Access sequence: A, B, C, A, D (2-way cache)

Time 1: A          [A, -]
Time 2: B          [A, B]
Time 3: C          [C, B]  ← A was oldest
Time 4: A          [C, A]  ← B was oldest
Time 5: D          [C, D]  ← A was oldest (even though recently used!)
```

### Random Replacement

```
Randomly select a block to replace.
+ Simple hardware
- Unpredictable performance
Used in: ARM processors (as option)
```

### Comparison

| Policy | Hit Rate | Hardware | Complexity |
|--------|----------|----------|------------|
| LRU | Best | Complex | O(n!) states |
| FIFO | Good | Simple | O(n) counters |
| Random | Fair | Simplest | Minimal |

---

## Types of Cache Misses (3 C's)

### 1. Compulsory Miss (Cold Miss)

```
First access to a block - unavoidable

Solution: Larger block size, prefetching
```

### 2. Capacity Miss

```
Cache cannot hold all needed blocks

Solution: Larger cache
```

### 3. Conflict Miss (Collision Miss)

```
Multiple blocks compete for same cache line
(Only in direct-mapped and set-associative)

Solution: Higher associativity
```

### Miss Classification Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Total Misses                            │
├───────────────┬───────────────────┬─────────────────────────┤
│  Compulsory   │     Capacity      │       Conflict          │
│  (Cold)       │   (Size-related)  │   (Mapping-related)     │
│               │                   │                         │
│  Cannot       │   ↓ Miss rate     │   ↓ Miss rate with      │
│  eliminate    │   with larger     │   higher associativity  │
│               │   cache           │                         │
└───────────────┴───────────────────┴─────────────────────────┘
```

---

## Multi-Level Cache

### Typical Configuration

```
        ┌─────────┐
        │   CPU   │
        │  Core   │
        └────┬────┘
             │
        ┌────▼────┐
        │L1 Cache │  32-64 KB, 1-2 cycles
        │ (split) │  I-Cache + D-Cache
        └────┬────┘
             │
        ┌────▼────┐
        │L2 Cache │  256KB-1MB, 10-20 cycles
        │(unified)│  Per-core
        └────┬────┘
             │
        ┌────▼────┐
        │L3 Cache │  2-64 MB, 30-50 cycles
        │ (shared)│  Shared across cores
        └────┬────┘
             │
        ┌────▼────┐
        │  Main   │  50-100 ns
        │ Memory  │
        └─────────┘
```

### Inclusion Policies

**Inclusive:** L2 contains copy of all L1 data
**Exclusive:** Data exists in only one level
**NINE (Non-Inclusive Non-Exclusive):** No strict policy

### Local vs Global Miss Rate

```
Local Miss Rate = Misses at level / Accesses at level
Global Miss Rate = Misses at level / Total CPU accesses

Example:
L1: 5% local miss rate
L2: 20% local miss rate

L2 Global Miss Rate = 0.05 × 0.20 = 1%
```

---

## Cache Performance Analysis

### AMAT Formula

```
AMAT = Hit Time + Miss Rate × Miss Penalty

For multi-level:
AMAT = T_L1 + M_L1 × (T_L2 + M_L2 × T_mem)
```

### Speedup from Cache

```
Speedup = Time_without_cache / Time_with_cache

        = T_memory / AMAT
```

### CPU Time with Memory

```
CPU Time = (CPU Cycles + Memory Stall Cycles) × Cycle Time

Memory Stall Cycles = Read Stalls + Write Stalls
                    = Reads × Read Miss Rate × Miss Penalty
                    + Writes × Write Miss Rate × Miss Penalty
```

---

## Solved Examples

### Example 1: Address Breakdown

**Problem:** A 32-bit address space has 64KB direct-mapped cache with 64-byte blocks. Find tag, index, and offset bits.

**Solution:**
```
Block Size = 64 bytes
Offset bits = log₂(64) = 6 bits

Number of blocks = 64KB / 64 = 1024 blocks
Index bits = log₂(1024) = 10 bits

Tag bits = 32 - 10 - 6 = 16 bits

Address format:
┌─────────────┬────────────┬──────────┐
│  Tag (16)   │ Index (10) │Offset (6)│
└─────────────┴────────────┴──────────┘
```

### Example 2: Set Associative Cache

**Problem:** Design a 4-way set associative cache with 256KB size, 32-byte blocks, and 32-bit addresses.

**Solution:**
```
Total blocks = 256KB / 32B = 8192 blocks
Number of sets = 8192 / 4 = 2048 sets

Offset bits = log₂(32) = 5 bits
Index bits = log₂(2048) = 11 bits
Tag bits = 32 - 11 - 5 = 16 bits

Address format:
┌─────────────┬────────────┬──────────┐
│  Tag (16)   │ Index (11) │Offset (5)│
└─────────────┴────────────┴──────────┘
```

### Example 3: AMAT Calculation

**Problem:** A processor has L1 cache (2ns, 90% hit rate) and main memory (100ns). Calculate AMAT.

**Solution:**
```
AMAT = Hit Time + Miss Rate × Miss Penalty
     = 2 + 0.10 × 100
     = 2 + 10
     = 12 ns

Speedup vs no cache = 100 / 12 = 8.33×
```

### Example 4: Cache Mapping

**Problem:** Memory addresses 0, 4, 8, 12, 16, 20 are accessed in order. Show cache state for 4-line direct-mapped cache with 4-byte blocks.

**Solution:**
```
Block address = Memory address / Block size
Cache line = Block address mod Number of lines

Address  Block#  Line#   Result
0        0       0       Miss, load to line 0
4        1       1       Miss, load to line 1
8        2       2       Miss, load to line 2
12       3       3       Miss, load to line 3
16       4       0       Miss, replace line 0 (conflict)
20       5       1       Miss, replace line 1 (conflict)

Miss rate = 6/6 = 100% (all compulsory/conflict misses)
```

### Example 5: Write Policy Comparison

**Problem:** 1000 write operations, 80% hit rate. Memory write: 100ns. Cache write: 5ns. Compare write-through vs write-back policies.

**Solution:**
```
Write-Through:
Every write goes to memory
Total time = 1000 × (5 + 100) = 105,000 ns

Write-Back (assuming 50% dirty blocks on replacement):
Hits: 800 × 5 = 4,000 ns
Misses: 200 writes × 5ns = 1,000 ns
Write-backs: 200 × 0.5 × 100 = 10,000 ns (dirty evictions)

Total time = 4,000 + 1,000 + 10,000 = 15,000 ns

Speedup = 105,000 / 15,000 = 7× faster with write-back
```

---

## Practice Problems

1. A 16KB, 2-way set associative cache has 32-byte blocks. For a 32-bit address:
   - Calculate tag, index, and offset bits
   - How many sets are there?

2. Access sequence: 0, 8, 0, 6, 8, 12, 0, 8 on a 2-way LRU cache with 2 sets and 4-byte blocks. Show hits/misses.

3. L1 cache: 1ns, 95% hit rate. L2 cache: 10ns, 90% hit rate. Memory: 100ns. Calculate AMAT.

4. Compare conflict miss rates for 4KB direct-mapped vs 4KB 4-way set associative cache accessing array A[0..1023] where A[i] and A[i+256] are accessed alternately.

---

## Key Formulas

| Formula | Description |
|---------|-------------|
| AMAT = Hit_Time + Miss_Rate × Miss_Penalty | Average memory access time |
| Offset Bits = log₂(Block Size) | Bits for byte offset |
| Index Bits = log₂(Number of Sets) | Bits for set selection |
| Tag Bits = Address Bits - Index - Offset | Remaining bits for tag |
| Number of Sets = Cache Size / (Block Size × Associativity) | Set count |
| Miss Rate = Misses / Total Accesses | Cache miss frequency |

---

## Quick Reference Tables

### Cache Parameters

| Parameter | Formula |
|-----------|---------|
| Number of blocks | Cache Size / Block Size |
| Number of sets | Blocks / Associativity |
| Offset bits | log₂(Block Size) |
| Index bits | log₂(Sets) |
| Tag bits | Address bits - Index - Offset |

### Mapping Comparison

| Mapping | Associativity | Flexibility | Hardware |
|---------|---------------|-------------|----------|
| Direct | 1 | Low | Simple |
| 2-way | 2 | Medium | Moderate |
| 4-way | 4 | High | Complex |
| Fully | N | Highest | Most Complex |
