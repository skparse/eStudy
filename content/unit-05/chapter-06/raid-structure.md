---
title: "RAID Structure"
lastUpdated: "2026-02-10"
---

# RAID Structure

## Introduction to RAID

**RAID (Redundant Array of Independent Disks)** is a storage technology that combines multiple physical disk drives into a single logical unit for improved performance, reliability, or both.

```
Traditional Single Disk:              RAID Array:
+-------------+                       +---+---+---+---+
|   Single    |                       | D | D | D | D |
|    Disk     |                       | 1 | 2 | 3 | 4 |
| - Single    |                       +---+---+---+---+
|   point of  |                           |       |
|   failure   |                       +-------------+
| - Limited   |                       | RAID        |
|   throughput|                       | Controller  |
+-------------+                       +-------------+
                                            |
                                       Single Logical
                                          Volume
```

## RAID Objectives

```
+---------------------------------------------+
|              RAID OBJECTIVES                 |
+---------------------------------------------+
|                                             |
|  1. RELIABILITY (Data Protection)           |
|     - Redundancy through mirroring          |
|     - Parity for error recovery             |
|     - Survive disk failures                 |
|                                             |
|  2. PERFORMANCE (Speed)                     |
|     - Parallel access to multiple disks     |
|     - Data striping                         |
|     - Improved read/write throughput        |
|                                             |
|  3. CAPACITY                                |
|     - Combine multiple disks                |
|     - Large logical volumes                 |
|                                             |
+---------------------------------------------+
```

## Key RAID Concepts

### 1. Striping

**Striping** distributes data across multiple disks for parallel access.

```
Without Striping:                    With Striping:
+-------------+                      +----+----+----+----+
|    Data     |                      | D1 | D2 | D3 | D4 |
| A B C D E F |                      +----+----+----+----+
| G H I J K L |                      | A  | B  | C  | D  |
+-------------+                      | E  | F  | G  | H  |
  1 Disk                             | I  | J  | K  | L  |
                                     +----+----+----+----+
Sequential Access                    Parallel Access (4x speed)
```

### 2. Mirroring

**Mirroring** duplicates data on multiple disks for redundancy.

```
+-------------+    +-------------+
|   Disk 1    |    |   Disk 2    |
|  (Primary)  |    |  (Mirror)   |
+-------------+    +-------------+
|     A       |    |     A       |
|     B       |    |     B       |
|     C       |    |     C       |
|     D       |    |     D       |
+-------------+    +-------------+
     |                   |
     +------- OR --------+
           |
    Read from either
    Write to both
```

### 3. Parity

**Parity** calculates check data to reconstruct lost data.

```
Data Blocks:     D1   D2   D3   Parity
                  |    |    |      |
Example:         01   10   11     00
                 +---------+      |
                     XOR    ------+

D1 XOR D2 XOR D3 = P
01 XOR 10 XOR 11 = 00 (Parity)

If D2 fails: D2 = D1 XOR D3 XOR P
             D2 = 01 XOR 11 XOR 00 = 10 (Recovered!)
```

## RAID Levels

### RAID 0 (Striping)

```
+------------------------------------------------+
|                    RAID 0                       |
|                   (Striping)                    |
+------------------------------------------------+
|                                                 |
|   Data: A B C D E F G H                         |
|                                                 |
|   +--------+  +--------+  +--------+  +--------+|
|   | Disk 0 |  | Disk 1 |  | Disk 2 |  | Disk 3 ||
|   +--------+  +--------+  +--------+  +--------+|
|   |   A    |  |   B    |  |   C    |  |   D    ||
|   |   E    |  |   F    |  |   G    |  |   H    ||
|   +--------+  +--------+  +--------+  +--------+|
|                                                 |
|   Stripe Width: 4 disks                         |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 2 |
| Usable Capacity | N x Disk Size |
| Fault Tolerance | None |
| Read Performance | Excellent (N times) |
| Write Performance | Excellent (N times) |
| Use Case | High performance, non-critical data |

**Advantages:**
- Maximum performance
- Full capacity utilization
- Simple implementation

**Disadvantages:**
- No fault tolerance
- One disk failure = ALL data lost

### RAID 1 (Mirroring)

```
+------------------------------------------------+
|                    RAID 1                       |
|                  (Mirroring)                    |
+------------------------------------------------+
|                                                 |
|   Data: A B C D                                 |
|                                                 |
|   +--------+       +--------+                   |
|   | Disk 0 |       | Disk 1 |                   |
|   | (Main) |       |(Mirror)|                   |
|   +--------+       +--------+                   |
|   |   A    | <===> |   A    |                   |
|   |   B    | <===> |   B    |                   |
|   |   C    | <===> |   C    |                   |
|   |   D    | <===> |   D    |                   |
|   +--------+       +--------+                   |
|                                                 |
|   Identical copies on both disks                |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 2 |
| Usable Capacity | N/2 x Disk Size (50%) |
| Fault Tolerance | 1 disk failure |
| Read Performance | Good (2x - can read from either) |
| Write Performance | Moderate (write to both) |
| Use Case | Critical data, boot drives |

**Advantages:**
- Simple to implement
- Fast reads (load balancing)
- Immediate failover

**Disadvantages:**
- 50% storage overhead
- Write performance limited by slowest disk

### RAID 2 (Bit-Level Striping with Hamming Code)

```
+------------------------------------------------+
|                    RAID 2                       |
|        (Bit-Level Striping + Hamming ECC)       |
+------------------------------------------------+
|                                                 |
|   Data Byte: 1 0 1 1 0 1 1 0                   |
|                                                 |
|   +----+----+----+----+----+----+----+----+    |
|   | D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 |    |
|   |  1 |  0 |  1 |  1 |  0 |  1 |  1 |  0 |    |
|   +----+----+----+----+----+----+----+----+    |
|     |              |              |             |
|   +----+        +----+        +----+            |
|   | P1 |        | P2 |        | P3 |  (Hamming) |
|   +----+        +----+        +----+            |
|                                                 |
|   Rarely used (expensive, complex)              |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 3+ (depends on data width) |
| Fault Tolerance | Single-bit error correction |
| Use Case | Historically used, now obsolete |

**Note:** RAID 2 is rarely used today - modern disks have built-in ECC.

### RAID 3 (Byte-Level Striping with Dedicated Parity)

```
+------------------------------------------------+
|                    RAID 3                       |
|     (Byte-Level Striping + Dedicated Parity)    |
+------------------------------------------------+
|                                                 |
|   Data: A B C D E F G H I J K L                |
|                                                 |
|   +--------+--------+--------+--------+         |
|   | Disk 0 | Disk 1 | Disk 2 | Parity |         |
|   +--------+--------+--------+--------+         |
|   |   A    |   B    |   C    |  P(ABC)|         |
|   |   D    |   E    |   F    |  P(DEF)|         |
|   |   G    |   H    |   I    |  P(GHI)|         |
|   |   J    |   K    |   L    |  P(JKL)|         |
|   +--------+--------+--------+--------+         |
|                                                 |
|   Parity = XOR of corresponding bytes           |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 3 |
| Usable Capacity | (N-1) x Disk Size |
| Fault Tolerance | 1 disk failure |
| Write Performance | Limited (parity bottleneck) |
| Use Case | Sequential read applications |

### RAID 4 (Block-Level Striping with Dedicated Parity)

```
+------------------------------------------------+
|                    RAID 4                       |
|     (Block-Level Striping + Dedicated Parity)   |
+------------------------------------------------+
|                                                 |
|   +--------+--------+--------+--------+         |
|   | Disk 0 | Disk 1 | Disk 2 | Parity |         |
|   +--------+--------+--------+--------+         |
|   | Blk 0  | Blk 1  | Blk 2  |  P0-2  |         |
|   | Blk 3  | Blk 4  | Blk 5  |  P3-5  |         |
|   | Blk 6  | Blk 7  | Blk 8  |  P6-8  |         |
|   | Blk 9  | Blk 10 | Blk 11 |  P9-11 |         |
|   +--------+--------+--------+--------+         |
|                   ^                             |
|                   |                             |
|           Dedicated Parity Disk                 |
|           (Bottleneck for writes)               |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 3 |
| Usable Capacity | (N-1) x Disk Size |
| Fault Tolerance | 1 disk failure |
| Problem | Parity disk bottleneck |

### RAID 5 (Block-Level Striping with Distributed Parity)

```
+------------------------------------------------+
|                    RAID 5                       |
|  (Block-Level Striping + Distributed Parity)    |
+------------------------------------------------+
|                                                 |
|   +--------+--------+--------+--------+         |
|   | Disk 0 | Disk 1 | Disk 2 | Disk 3 |         |
|   +--------+--------+--------+--------+         |
|   | Blk 0  | Blk 1  | Blk 2  |  P0-2  |  Row 1  |
|   | Blk 3  | Blk 4  |  P3-5  | Blk 5  |  Row 2  |
|   | Blk 6  |  P6-8  | Blk 7  | Blk 8  |  Row 3  |
|   |  P9-11 | Blk 9  | Blk 10 | Blk 11 |  Row 4  |
|   +--------+--------+--------+--------+         |
|                                                 |
|   Parity distributed across all disks           |
|   (Eliminates bottleneck)                       |
+------------------------------------------------+
```

**Parity Calculation Example:**
```
Row 1: Blk0=0110, Blk1=1010, Blk2=1100
       Parity = 0110 XOR 1010 XOR 1100 = 0000

If Disk 1 (Blk1) fails:
Blk1 = Blk0 XOR Blk2 XOR P = 0110 XOR 1100 XOR 0000 = 1010
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 3 |
| Usable Capacity | (N-1) x Disk Size |
| Fault Tolerance | 1 disk failure |
| Read Performance | Excellent |
| Write Performance | Good (write penalty for parity) |
| Use Case | General purpose, file servers |

**Advantages:**
- Good balance of performance and redundancy
- Distributed parity eliminates bottleneck
- Efficient storage utilization

**Disadvantages:**
- Write penalty (read-modify-write for parity)
- Cannot survive 2 disk failures

### RAID 6 (Block-Level Striping with Double Parity)

```
+------------------------------------------------+
|                    RAID 6                       |
|    (Block-Level Striping + Double Parity)       |
+------------------------------------------------+
|                                                 |
|   +--------+--------+--------+--------+--------+|
|   | Disk 0 | Disk 1 | Disk 2 | Disk 3 | Disk 4 ||
|   +--------+--------+--------+--------+--------+|
|   | Blk 0  | Blk 1  | Blk 2  |   P    |   Q    ||
|   | Blk 3  | Blk 4  |   P    |   Q    | Blk 5  ||
|   | Blk 6  |   P    |   Q    | Blk 7  | Blk 8  ||
|   |   P    |   Q    | Blk 9  | Blk 10 | Blk 11 ||
|   +--------+--------+--------+--------+--------+|
|                                                 |
|   P = XOR Parity                                |
|   Q = Reed-Solomon/Galois Field Parity          |
|   Can survive 2 disk failures                   |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 4 |
| Usable Capacity | (N-2) x Disk Size |
| Fault Tolerance | 2 disk failures |
| Read Performance | Excellent |
| Write Performance | Moderate (2x parity calculation) |
| Use Case | Large arrays, critical data |

**Advantages:**
- Survives 2 simultaneous disk failures
- Higher reliability for large arrays

**Disadvantages:**
- Higher write penalty than RAID 5
- More complex parity calculations

## RAID Comparison Table

| Level | Min Disks | Capacity | Fault Tolerance | Read | Write |
|-------|-----------|----------|-----------------|------|-------|
| RAID 0 | 2 | 100% | None | Excellent | Excellent |
| RAID 1 | 2 | 50% | 1 disk | Good | Moderate |
| RAID 5 | 3 | (N-1)/N | 1 disk | Excellent | Good |
| RAID 6 | 4 | (N-2)/N | 2 disks | Excellent | Moderate |
| RAID 10 | 4 | 50% | 1 per mirror | Excellent | Good |

## Nested RAID Levels

### RAID 10 (1+0) - Striped Mirrors

```
+------------------------------------------------+
|                   RAID 10                       |
|              (Striped Mirrors)                  |
+------------------------------------------------+
|                                                 |
|              RAID 0 (Stripe)                    |
|           /                   \                 |
|    +-----------+         +-----------+          |
|    |  RAID 1   |         |  RAID 1   |          |
|    |  (Mirror) |         |  (Mirror) |          |
|    +-----------+         +-----------+          |
|     /         \           /         \           |
|   +----+    +----+      +----+    +----+        |
|   | D0 |    | D1 |      | D2 |    | D3 |        |
|   |Blk0|    |Blk0|      |Blk1|    |Blk1|        |
|   |Blk2|    |Blk2|      |Blk3|    |Blk3|        |
|   +----+    +----+      +----+    +----+        |
|                                                 |
|   Data striped across mirrored pairs            |
+------------------------------------------------+
```

| Feature | Value |
|---------|-------|
| Minimum Disks | 4 |
| Usable Capacity | 50% |
| Fault Tolerance | 1 disk per mirror |
| Performance | Excellent read/write |
| Use Case | Databases, high-performance apps |

### RAID 01 (0+1) - Mirrored Stripes

```
+------------------------------------------------+
|                   RAID 01                       |
|              (Mirrored Stripes)                 |
+------------------------------------------------+
|                                                 |
|              RAID 1 (Mirror)                    |
|           /                   \                 |
|    +-----------+         +-----------+          |
|    |  RAID 0   |         |  RAID 0   |          |
|    |  (Stripe) |         |  (Stripe) |          |
|    +-----------+         +-----------+          |
|     /         \           /         \           |
|   +----+    +----+      +----+    +----+        |
|   | D0 |    | D1 |      | D2 |    | D3 |        |
|   |Blk0|    |Blk1|      |Blk0|    |Blk1|        |
|   |Blk2|    |Blk3|      |Blk2|    |Blk3|        |
|   +----+    +----+      +----+    +----+        |
|                                                 |
|   Mirror of striped sets                        |
+------------------------------------------------+
```

**RAID 10 vs RAID 01:**
- RAID 10 preferred - more fault tolerant
- RAID 01: One disk failure breaks entire stripe set

### RAID 50 (5+0)

```
+------------------------------------------------+
|                   RAID 50                       |
|         (Striped RAID 5 Arrays)                 |
+------------------------------------------------+
|                                                 |
|                RAID 0 (Stripe)                  |
|               /              \                  |
|       +-----------+    +-----------+            |
|       |  RAID 5   |    |  RAID 5   |            |
|       +-----------+    +-----------+            |
|       /    |    \      /    |    \              |
|     D0    D1    D2    D3    D4    D5            |
|                                                 |
|   Higher performance than RAID 5                |
|   Can lose one disk per RAID 5 set              |
+------------------------------------------------+
```

## RAID Implementation

### Hardware RAID

```
+------------------------------------------+
|            HARDWARE RAID                  |
+------------------------------------------+
|                                          |
|  +--------+                              |
|  | Server |                              |
|  +--------+                              |
|       |                                  |
|  +-----------+                           |
|  |   RAID    | <-- Dedicated processor   |
|  |Controller |     Cache memory          |
|  +-----------+     Battery backup        |
|       |                                  |
|  +----+----+----+----+                   |
|  | D1 | D2 | D3 | D4 |                   |
|  +----+----+----+----+                   |
|                                          |
|  - OS sees single logical disk           |
|  - Best performance                      |
|  - More expensive                        |
+------------------------------------------+
```

### Software RAID

```
+------------------------------------------+
|             SOFTWARE RAID                 |
+------------------------------------------+
|                                          |
|  +----------------------------------+    |
|  |           Operating System       |    |
|  |  +---------------------------+   |    |
|  |  |     RAID Driver/Module    |   |    |
|  |  +---------------------------+   |    |
|  +----------------------------------+    |
|       |        |        |        |       |
|  +----+   +----+   +----+   +----+       |
|  | D1 |   | D2 |   | D3 |   | D4 |       |
|  +----+   +----+   +----+   +----+       |
|                                          |
|  - Uses host CPU for RAID calculations   |
|  - Lower cost                            |
|  - More flexible                         |
|                                          |
|  Examples: mdadm (Linux), Storage Spaces |
|            (Windows), ZFS                |
+------------------------------------------+
```

### Hardware vs Software RAID

| Feature | Hardware RAID | Software RAID |
|---------|--------------|---------------|
| Performance | Better (dedicated CPU) | Uses host CPU |
| Cost | Higher | Lower |
| Portability | Vendor-specific | OS-specific |
| Boot capability | Yes | Varies by OS |
| Flexibility | Limited | High |
| Hot spare support | Yes | Yes |

## Hot Spare

A **hot spare** is an unused disk that automatically replaces a failed disk.

```
Normal Operation:
+----+----+----+----+----+
| D1 | D2 | D3 | D4 | HS |
| OK | OK | OK | OK |STBY|
+----+----+----+----+----+
              |
              | D4 Fails
              v
After Failure:
+----+----+----+----+----+
| D1 | D2 | D3 | XX | HS |
| OK | OK | OK |FAIL|ACTV|
+----+----+----+----+----+
              |
              | Auto rebuild
              v
After Rebuild:
+----+----+----+----+----+
| D1 | D2 | D3 | XX | HS |
| OK | OK | OK |DEAD| OK |
+----+----+----+----+----+
        New D4 (was HS)
```

## Exam Tips

1. **RAID 0:** No redundancy, striping only, max performance
2. **RAID 1:** Mirroring, 50% capacity, simple redundancy
3. **RAID 5:** Distributed parity, 1 disk fault tolerance, most common
4. **RAID 6:** Double parity, 2 disk fault tolerance
5. **RAID 10:** Best for databases, expensive but fast

**Capacity Formulas:**
- RAID 0: N x Disk Size
- RAID 1: N/2 x Disk Size
- RAID 5: (N-1) x Disk Size
- RAID 6: (N-2) x Disk Size
- RAID 10: N/2 x Disk Size

**Common Questions:**
- Calculate usable capacity for RAID level
- Which RAID for specific requirements?
- Explain parity calculation
- Compare RAID levels

## Summary

```
+----------------------------------------------------------+
|                    RAID SUMMARY                           |
+----------------------------------------------------------+
|                                                          |
|  RAID 0: Striping only - Performance, no redundancy      |
|  RAID 1: Mirroring - Simple redundancy, 50% overhead     |
|  RAID 5: Distributed parity - Balanced performance       |
|  RAID 6: Double parity - Higher fault tolerance          |
|  RAID 10: Striped mirrors - Best performance + redundancy|
|                                                          |
|  Key Concepts:                                           |
|  - Striping: Data spread across disks (performance)      |
|  - Mirroring: Duplicate data (redundancy)                |
|  - Parity: XOR calculation for recovery                  |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **RAID** combines multiple disks for performance, reliability, or both
2. **Striping** improves performance by parallel access
3. **Mirroring** provides redundancy through data duplication
4. **Parity** enables data recovery using XOR calculations
5. **RAID 5** is most common for general use (balance of performance and redundancy)
6. **RAID 6** recommended for large arrays (survives 2 failures)
7. **RAID 10** best for databases (combines speed and redundancy)
8. **Hot spare** enables automatic failover
