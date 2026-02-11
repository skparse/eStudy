---
title: "Memory Allocation"
lastUpdated: "2026-02-10"
---

# Memory Allocation

## Introduction

**Memory management** is the process of controlling and coordinating computer memory, assigning portions called blocks to various running programs to optimize overall system performance.

```
+--------------------------------------------------+
|                    MEMORY                         |
+--------------------------------------------------+
|     Operating System (Kernel)                     |
+--------------------------------------------------+
|                                                  |
|     User Space                                   |
|                                                  |
|     +-------------+  +-------------+             |
|     | Process A   |  | Process B   |             |
|     +-------------+  +-------------+             |
|                                                  |
|     +-------------+                              |
|     | Process C   |                              |
|     +-------------+                              |
|                                                  |
|     [ Free Space ]                               |
|                                                  |
+--------------------------------------------------+
```

## Address Binding

The process of associating program instructions and data with actual physical memory addresses.

```
+-------------------+    +-------------------+    +-------------------+
|  Symbolic Address |    | Relocatable Addr  |    | Physical Address  |
|  (Source Code)    | -> |  (Object Code)    | -> |  (Memory)         |
+-------------------+    +-------------------+    +-------------------+
    int x;                    14 bytes from          0x7FFF0000
    x = 10;                   module start
```

### Binding Times

| Binding Time | Description | Flexibility |
|--------------|-------------|-------------|
| Compile Time | Address known at compile | None (absolute code) |
| Load Time | Binding during loading | Relocatable code |
| Execution Time | Binding while running | Most flexible |

```
Compile-time:   Fixed addresses (embedded systems)
                Address = 1000 (always)

Load-time:      Determined when loaded
                Address = 1000 OR 5000 (depending on available memory)

Execution-time: Can change during execution
                Address = 1000 -> 5000 -> 3000 (process can be moved)
```

## Logical vs. Physical Address

```
+------------------+          +------------------+
|  CPU             |          |  Memory          |
| +-------------+  |          | +-------------+  |
| | Logical     |--|--MMU---->| | Physical    |  |
| | Address     |  |          | | Address     |  |
| | (Virtual)   |  |          | | (Real)      |  |
| +-------------+  |          | +-------------+  |
+------------------+          +------------------+

Example:
Logical Address: 346
Base Register: 14000
Physical Address: 14000 + 346 = 14346
```

### Memory Management Unit (MMU)

```
     CPU                    MMU                    Memory
+----------+          +------------+          +------------+
|          |          |            |          |            |
| Logical  |--------->| Base: 14000|--------->| Physical   |
| Addr: 346|          | Limit: 1000|          | Addr: 14346|
|          |          |            |          |            |
+----------+          +------------+          +------------+

If Logical Address > Limit: TRAP (addressing error)
```

---

## Contiguous Memory Allocation

Each process occupies a single contiguous section of memory.

### Single Partition Allocation

```
+---------------------------+
|    Operating System       |
+---------------------------+ <- Fence
|                           |
|    Single User Process    |
|                           |
+---------------------------+

Simple but only one process at a time!
```

### Multiple Partition Allocation

#### Fixed Partitions

```
+---------------------------+
|    Operating System       |
+---------------------------+
|    Partition 1 (2 KB)     |
+---------------------------+
|    Partition 2 (4 KB)     |
+---------------------------+
|    Partition 3 (6 KB)     |
+---------------------------+
|    Partition 4 (8 KB)     |
+---------------------------+

Problem: Process (3 KB) in Partition 3 (6 KB) wastes 3 KB!
```

**Internal Fragmentation:**
```
+------------------------+
| Partition: 6 KB        |
| +--------------------+ |
| | Process: 3 KB      | |
| +--------------------+ |
| | WASTED: 3 KB       | | <- Internal Fragmentation
| +--------------------+ |
+------------------------+
```

#### Variable Partitions

```
Initially:
+---------------------------+
|    Operating System       |
+---------------------------+
|                           |
|    Free Memory (100 KB)   |
|                           |
+---------------------------+

After allocations:
+---------------------------+
|    Operating System       |
+---------------------------+
|    Process A (20 KB)      |
+---------------------------+
|    Process B (30 KB)      |
+---------------------------+
|    Free (10 KB)           | <- Hole
+---------------------------+
|    Process C (25 KB)      |
+---------------------------+
|    Free (15 KB)           | <- Hole
+---------------------------+
```

**External Fragmentation:**
```
Total free: 10 + 15 = 25 KB
Process D needs: 20 KB

+---------------------------+
|    Process A (20 KB)      |
+---------------------------+
|    Process B (30 KB)      |
+---------------------------+
|    Free (10 KB)           | <- Too small!
+---------------------------+
|    Process C (25 KB)      |
+---------------------------+
|    Free (15 KB)           | <- Too small!
+---------------------------+

Cannot fit Process D even though total free = 25 KB!
This is EXTERNAL FRAGMENTATION.
```

---

## Dynamic Storage Allocation Strategies

How to satisfy a request of size n from a list of free holes?

### 1. First Fit

Allocate the **first** hole that is big enough.

```
Free List: [100KB] -> [500KB] -> [200KB] -> [300KB]

Request: 150KB

Search: 100KB < 150KB (skip)
        500KB >= 150KB (ALLOCATE!)

Result: [100KB] -> [350KB] -> [200KB] -> [300KB]
                    ^
              150KB used, 350KB remains
```

**Advantages:**
- Fast (stops at first fit)
- Simple implementation

### 2. Best Fit

Allocate the **smallest** hole that is big enough.

```
Free List: [100KB] -> [500KB] -> [200KB] -> [300KB]

Request: 150KB

Search all: 100KB < 150KB (no)
            500KB >= 150KB (candidate)
            200KB >= 150KB (better! smaller)
            300KB >= 150KB (bigger than 200)

Best: 200KB (smallest sufficient)

Result: [100KB] -> [500KB] -> [50KB] -> [300KB]
                               ^
              150KB used, 50KB remains
```

**Advantages:**
- Produces smallest leftover hole
- Better memory utilization (theoretically)

**Disadvantages:**
- Must search entire list
- Creates many tiny unusable holes

### 3. Worst Fit

Allocate the **largest** hole.

```
Free List: [100KB] -> [500KB] -> [200KB] -> [300KB]

Request: 150KB

Search all: Find largest = 500KB

Result: [100KB] -> [350KB] -> [200KB] -> [300KB]
                    ^
              150KB used, 350KB remains
```

**Advantages:**
- Leaves larger remaining holes
- May be more useful for future requests

**Disadvantages:**
- Must search entire list
- Quickly fragments large holes

### Comparison

| Strategy | Search | Memory Utilization | Speed |
|----------|--------|-------------------|-------|
| First Fit | Partial | Good | Fast |
| Best Fit | Complete | Better | Slower |
| Worst Fit | Complete | Poor | Slower |

**Generally:** First Fit and Best Fit are better than Worst Fit.

---

## Compaction

Solution to external fragmentation: move processes to create one large free block.

```
Before Compaction:            After Compaction:
+------------------+          +------------------+
|    OS            |          |    OS            |
+------------------+          +------------------+
|    P1 (20KB)     |          |    P1 (20KB)     |
+------------------+          +------------------+
|    Free (10KB)   |          |    P2 (30KB)     |
+------------------+          +------------------+
|    P2 (30KB)     |          |    P3 (25KB)     |
+------------------+          +------------------+
|    Free (15KB)   |          |                  |
+------------------+          |    Free (25KB)   |
|    P3 (25KB)     |          |                  |
+------------------+          +------------------+

External fragmentation eliminated!
```

**Disadvantages:**
- Expensive (copying memory)
- Requires relocation at execution time
- May cause noticeable pause

---

## Paging

Divide physical memory into fixed-size **frames** and logical memory into same-size **pages**.

```
Logical Memory (Pages):        Physical Memory (Frames):
+---------+                    +---------+
| Page 0  |----------+         | Frame 0 |
+---------+          |         +---------+
| Page 1  |-------+  |    +----| Frame 1 |
+---------+       |  |    |    +---------+
| Page 2  |----+  |  +----|----| Frame 2 |
+---------+    |  |       |    +---------+
| Page 3  |-+  |  +-------|----| Frame 3 |
+---------+ |  |          |    +---------+
            |  +----------|----| Frame 4 |
            |             |    +---------+
            +-------------+----| Frame 5 |
                               +---------+

Pages can be in any frame!
No external fragmentation!
```

### Page Table

Maps logical pages to physical frames.

```
Page Table for Process P:
+-------+-------+
| Page  | Frame |
+-------+-------+
|   0   |   2   |
|   1   |   4   |
|   2   |   5   |
|   3   |   1   |
+-------+-------+
```

### Address Translation

```
Logical Address = Page Number + Page Offset

Example:
Page size = 4 bytes (2 bits for offset)
Logical address = 5 (binary: 0101)

  +-------+--------+
  | Page  | Offset |
  | 01    | 01     |
  +-------+--------+
  Page 1, Offset 1

Page Table: Page 1 -> Frame 4

Physical address = Frame 4, Offset 1
                 = 4 * 4 + 1 = 17
```

### Numerical Example

```
Given:
- Page size = 1 KB (1024 bytes)
- Logical address = 3500
- Page table: Page 0->5, Page 1->6, Page 2->1, Page 3->2

Solution:
Page number = floor(3500 / 1024) = floor(3.41) = 3
Page offset = 3500 mod 1024 = 3500 - (3 * 1024) = 428

Page 3 -> Frame 2

Physical address = 2 * 1024 + 428 = 2476
```

### Internal Fragmentation in Paging

```
Process size = 5000 bytes
Page size = 1024 bytes

Pages needed = ceil(5000 / 1024) = 5 pages
Memory allocated = 5 * 1024 = 5120 bytes
Wasted (internal fragmentation) = 5120 - 5000 = 120 bytes

Internal fragmentation is at most (page_size - 1) bytes
```

### Page Table Structure

```
                 CPU
                  |
                  v
        +-------------------+
        | Logical Address   |
        | +-----+--------+  |
        | | p   | d      |  |
        | +-----+--------+  |
        +-------------------+
              |
              v
        +-------------------+
        | Page Table        |
        |   p -> f          |
        +-------------------+
              |
              v
        +-------------------+
        | Physical Address  |
        | +-----+--------+  |
        | | f   | d      |  |
        | +-----+--------+  |
        +-------------------+
              |
              v
         Physical Memory
```

---

## Segmentation

Divide program into logical segments (code, data, stack, etc.).

```
User's View:                  Physical Memory:
+------------------+
|    Main Program  |------+   +------------------+
+------------------+      |   |                  |
|    Function      |---+  +-->| Main (at 1400)   |
+------------------+   |      +------------------+
|    Stack         |-+ |      |                  |
+------------------+ | +----->| Function (at 4300)|
|    Symbol Table  |+|        +------------------+
+------------------+||        |                  |
                    |+------->| Symbol Table (6300)|
                    |         +------------------+
                    +-------->| Stack (at 3200)  |
                              +------------------+
```

### Segment Table

```
Segment Table:
+--------+------+-------+
| Segment| Base | Limit |
+--------+------+-------+
|   0    | 1400 |  1000 |  Main program
|   1    | 6300 |   400 |  Symbol table
|   2    | 4300 |   400 |  Function
|   3    | 3200 |  1100 |  Stack
+--------+------+-------+
```

### Address Translation

```
Logical Address = (Segment Number, Offset)

Example: (2, 53)
Segment 2: Base = 4300, Limit = 400

Check: Offset (53) < Limit (400)? YES

Physical Address = 4300 + 53 = 4353
```

### Comparison: Paging vs. Segmentation

| Feature | Paging | Segmentation |
|---------|--------|--------------|
| Division | Fixed-size pages | Variable-size segments |
| View | Physical memory view | Programmer's logical view |
| Fragmentation | Internal | External |
| Protection | Page-level | Segment-level |
| Sharing | Harder | Easier (share segments) |

---

## Segmentation with Paging

Combines both: segment the logical address space, then page each segment.

```
Logical Address:
+----------+--------+--------+
| Segment  | Page   | Offset |
+----------+--------+--------+

Translation:
1. Use segment number to find segment table entry
2. Segment entry points to page table for that segment
3. Use page number to find frame in page table
4. Combine frame and offset for physical address
```

```
Segment Table          Page Tables            Physical Memory
+---+--------+
| 0 |   *----+-------> Page Table 0           +-------------+
+---+--------+         +-----+------+         |             |
| 1 |   *----+----+    | 0   | F3   |-------->| Frame 3     |
+---+--------+    |    | 1   | F5   |         +-------------+
| 2 |   *-+  |    |    +-----+------+         |             |
+---+-----+  |    |                           | Frame 5     |
          |  |    +--> Page Table 1           +-------------+
          |  |         +-----+------+
          |  |         | 0   | F1   |
          |  |         | 1   | F4   |
          |  |         +-----+------+
          |  |
          +--+-------> Page Table 2
                       +-----+------+
                       | 0   | F2   |
                       +-----+------+
```

---

## Memory Allocation Summary

```
+----------------------------------------------------------+
|              MEMORY ALLOCATION TECHNIQUES                 |
+----------------------------------------------------------+
|                                                          |
|  Contiguous:                                             |
|  +------------+  +------------+  +------------+          |
|  | First Fit  |  | Best Fit   |  | Worst Fit  |          |
|  +------------+  +------------+  +------------+          |
|  External fragmentation problem                          |
|                                                          |
|  Non-Contiguous:                                         |
|  +------------+  +---------------+  +-----------+        |
|  |  Paging    |  | Segmentation  |  | Paged     |        |
|  |            |  |               |  | Segments  |        |
|  +------------+  +---------------+  +-----------+        |
|  Internal       External            Best of both         |
|  fragmentation  fragmentation                            |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Logical address** is generated by CPU; **physical address** is actual memory location
2. **Contiguous allocation** is simple but suffers from fragmentation
3. **First Fit** is generally faster; **Best Fit** produces smaller holes
4. **External fragmentation**: free memory exists but not contiguous
5. **Internal fragmentation**: allocated memory larger than needed
6. **Paging** eliminates external fragmentation with fixed-size pages
7. **Segmentation** provides logical division but has external fragmentation
8. **Compaction** solves external fragmentation but is expensive
