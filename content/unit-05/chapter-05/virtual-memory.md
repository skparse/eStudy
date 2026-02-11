---
title: "Virtual Memory"
lastUpdated: "2026-02-10"
---

# Virtual Memory

## Introduction

**Virtual memory** is a memory management technique that provides an illusion of a very large main memory. It allows execution of processes that are not completely in memory.

```
+----------------------------------+
|     VIRTUAL ADDRESS SPACE        |
|     (Much larger than RAM)       |
|     +------------------------+   |
|     |                        |   |
|     |     Process Space      |   |
|     |     (e.g., 4 GB)       |   |
|     |                        |   |
|     +------------------------+   |
+----------------------------------+
              |
              | Page/Segment Tables
              v
+----------------------------------+
|        PHYSICAL MEMORY           |
|        (RAM - e.g., 1 GB)        |
+----------------------------------+
              |
              | Swap In/Out
              v
+----------------------------------+
|           DISK STORAGE           |
|        (Swap/Page File)          |
+----------------------------------+
```

## Benefits of Virtual Memory

```
+----------------------------------------------------------+
|              VIRTUAL MEMORY BENEFITS                      |
+----------------------------------------------------------+
|                                                          |
| 1. LARGER ADDRESS SPACE                                  |
|    Process can be larger than physical memory            |
|                                                          |
| 2. MORE PROCESSES                                        |
|    Multiple large processes can run simultaneously       |
|                                                          |
| 3. MEMORY ISOLATION                                      |
|    Each process has its own address space                |
|                                                          |
| 4. PROTECTION                                            |
|    Processes cannot access each other's memory           |
|                                                          |
| 5. EFFICIENT MEMORY USE                                  |
|    Only needed pages in memory                           |
|                                                          |
+----------------------------------------------------------+
```

## Demand Paging

Load pages into memory only when they are **demanded** (referenced).

```
Virtual Address Space          Physical Memory           Disk
+---+                         +---+                   +---+
| 0 |---(in memory)---------->| F2|                   |   |
+---+                         +---+                   +---+
| 1 |---(on disk)---------------------------------->| P1|
+---+                         +---+                   +---+
| 2 |---(in memory)---------->| F0|                   |   |
+---+                         +---+                   +---+
| 3 |---(on disk)---------------------------------->| P3|
+---+                         +---+                   +---+
| 4 |---(in memory)---------->| F1|                   |   |
+---+                         +---+                   +---+

Only pages 0, 2, 4 are in memory
Pages 1, 3 are on disk (swapped out)
```

### Page Table with Valid-Invalid Bit

```
Page Table:
+------+-------+---------+
| Page | Frame | Valid   |
+------+-------+---------+
|  0   |   2   |    1    |  In memory (valid)
|  1   |   -   |    0    |  On disk (invalid)
|  2   |   0   |    1    |  In memory (valid)
|  3   |   -   |    0    |  On disk (invalid)
|  4   |   1   |    1    |  In memory (valid)
+------+-------+---------+

Valid = 1: Page is in physical memory
Valid = 0: Page is on disk (page fault if accessed)
```

## Page Fault

A **page fault** occurs when a process accesses a page not currently in memory.

### Page Fault Handling

```
+----------------------------------------------------------------+
|                    PAGE FAULT HANDLING                          |
+----------------------------------------------------------------+
|                                                                |
|  1. Process references page not in memory                      |
|       |                                                        |
|       v                                                        |
|  2. Trap to OS (page fault)                                    |
|       |                                                        |
|       v                                                        |
|  3. Check if reference is valid                                |
|       |                                                        |
|       +---> Invalid: Terminate process                         |
|       |                                                        |
|       v  Valid                                                 |
|  4. Find free frame                                            |
|       |                                                        |
|       +---> None: Page replacement                             |
|       |                                                        |
|       v                                                        |
|  5. Read page from disk to frame                               |
|       |                                                        |
|       v                                                        |
|  6. Update page table (frame #, valid = 1)                     |
|       |                                                        |
|       v                                                        |
|  7. Restart the instruction                                    |
|                                                                |
+----------------------------------------------------------------+
```

### Page Fault Diagram

```
           CPU                    Memory
            |                       |
            | 1. Reference          |
            |    page 3             |
            v                       |
      +----------+                  |
      |Page Table|                  |
      | Page 3:  |                  |
      | Valid=0  |--2. Page Fault-->+
      +----------+      (TRAP)      |
            |                       |
            | 3. OS handles         |
            v                       |
      +----------+                  |
      |   DISK   |                  |
      | Page 3   |--4. Load page--->|
      +----------+   to free frame  |
            |                       |
            | 5. Update page table  |
            v                       |
      +----------+                  |
      |Page Table|                  |
      | Page 3:  |                  |
      | Frame=F  |                  |
      | Valid=1  |                  |
      +----------+                  |
            |                       |
            | 6. Restart            |
            v                       |
         Continue                   |
```

## Effective Access Time (EAT)

```
EAT = (1 - p) x memory_access_time + p x page_fault_time

Where:
  p = page fault rate (0 <= p <= 1)
  memory_access_time = time to access memory (e.g., 100 ns)
  page_fault_time = time to handle page fault (e.g., 8 ms)
```

### Example Calculation

```
Given:
  Memory access time = 100 ns
  Page fault service time = 8 ms = 8,000,000 ns
  Page fault rate = 0.001 (1 in 1000 accesses)

EAT = (1 - 0.001) x 100 + 0.001 x 8,000,000
    = 0.999 x 100 + 0.001 x 8,000,000
    = 99.9 + 8,000
    = 8,099.9 ns

Slowdown factor = 8,099.9 / 100 = 81x slower!

For acceptable performance (10% slowdown):
110 = 100 + p x 8,000,000
p = 10 / 8,000,000 = 0.00000125
= 1 page fault per 800,000 accesses
```

---

## Page Replacement Algorithms

When memory is full and a page fault occurs, we must **replace** an existing page.

```
Memory Full:
+---+---+---+---+
| P1| P2| P3| P4|
+---+---+---+---+

New page P5 needed!
Which page to remove?

Page Replacement Algorithm decides!
```

### 1. FIFO (First-In, First-Out)

Replace the **oldest** page in memory.

```
Example:
Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3
Frames = 3

Step  Ref  Frame1  Frame2  Frame3  Fault?
-------------------------------------------
1     7    7       -       -       Yes
2     0    7       0       -       Yes
3     1    7       0       1       Yes
4     2    2       0       1       Yes (7 replaced)
5     0    2       0       1       No
6     3    2       3       1       Yes (0 replaced)
7     0    2       3       0       Yes (1 replaced)
8     4    4       3       0       Yes (2 replaced)
9     2    4       2       0       Yes (3 replaced)
10    3    4       2       3       Yes (0 replaced)

Page Faults = 9
```

**FIFO Queue Visualization:**
```
Initial: Empty
7 -> [7]
0 -> [7, 0]
1 -> [7, 0, 1]
2 -> [0, 1, 2] (7 out)
0 -> [0, 1, 2] (hit)
3 -> [1, 2, 3] (0 out)
0 -> [2, 3, 0] (1 out)
4 -> [3, 0, 4] (2 out)
2 -> [0, 4, 2] (3 out)
3 -> [4, 2, 3] (0 out)
```

### Belady's Anomaly

In FIFO, **more frames can cause more page faults!**

```
Reference string: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5

3 Frames: 9 page faults
4 Frames: 10 page faults  <-- MORE!

This anomaly does NOT occur with optimal or LRU algorithms.
```

### 2. Optimal (OPT) Algorithm

Replace the page that will **not be used for the longest time** in the future.

```
Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3
Frames = 3

Step  Ref  Frame1  Frame2  Frame3  Fault?  Note
----------------------------------------------------------
1     7    7       -       -       Yes
2     0    7       0       -       Yes
3     1    7       0       1       Yes
4     2    2       0       1       Yes     7 not used again
5     0    2       0       1       No
6     3    2       0       3       Yes     1 not used again
7     0    2       0       3       No
8     4    2       4       3       Yes     0 not used again
9     2    2       4       3       No
10    3    2       4       3       No

Page Faults = 6 (Optimal - minimum possible)
```

**Note:** Optimal is theoretical - requires future knowledge!

### 3. LRU (Least Recently Used)

Replace the page that has **not been used for the longest time** in the past.

```
Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3
Frames = 3

Step  Ref  Frame1  Frame2  Frame3  Fault?  LRU Order
----------------------------------------------------------
1     7    7       -       -       Yes     [7]
2     0    7       0       -       Yes     [7, 0]
3     1    7       0       1       Yes     [7, 0, 1]
4     2    2       0       1       Yes     [0, 1, 2] (7 LRU)
5     0    2       0       1       No      [1, 2, 0]
6     3    2       0       3       Yes     [2, 0, 3] (1 LRU)
7     0    2       0       3       No      [2, 3, 0]
8     4    4       0       3       Yes     [3, 0, 4] (2 LRU)
9     2    4       0       2       Yes     [0, 4, 2] (3 LRU)
10    3    4       3       2       Yes     [4, 2, 3] (0 LRU)

Page Faults = 8
```

### LRU Implementation Methods

#### Counter Method
```
Each page has a counter
Counter = time of last reference

Page Table:
+------+-------+---------+
| Page | Frame | Counter |
+------+-------+---------+
|  0   |   2   |   150   |
|  1   |   0   |   100   | <- LRU (oldest)
|  2   |   1   |   180   |
+------+-------+---------+

Replace page with smallest counter (Page 1)
```

#### Stack Method
```
Keep pages in a stack (doubly linked list)
Most recently used at top, LRU at bottom

Reference page 2:
Before: [4, 0, 3, 2, 1]  (top to bottom)
After:  [2, 4, 0, 3, 1]  (2 moved to top)

LRU = bottom of stack (Page 1)
```

### 4. LRU Approximation: Second-Chance Algorithm

Uses a reference bit for each page.

```
Algorithm:
1. Pages arranged in circular queue
2. Each page has reference bit (R)
3. When page is referenced, R = 1
4. On page fault:
   - Check page at pointer
   - If R = 0: Replace this page
   - If R = 1: Set R = 0, move to next page

Circular Queue:
        +---+
   +--->| A |R=1 --> Set R=0, move on
   |    +---+
   |    | B |R=0 --> REPLACE THIS!
   |    +---+
   |    | C |R=1
   |    +---+
   +----| D |R=0
        +---+
        ^
        |
      Pointer
```

### 5. Enhanced Second-Chance (NRU)

Uses both reference (R) and modify (M) bits.

```
Classes (priority for replacement):
+-------+-------+------------------------------------+
| (R,M) | Class | Description                        |
+-------+-------+------------------------------------+
| (0,0) |   0   | Not used, not modified (best)      |
| (0,1) |   1   | Not used recently, modified        |
| (1,0) |   2   | Recently used, not modified        |
| (1,1) |   3   | Recently used, modified (worst)    |
+-------+-------+------------------------------------+

Replace page from lowest non-empty class
```

### Algorithm Comparison

| Algorithm | Description | Page Faults | Complexity |
|-----------|-------------|-------------|------------|
| FIFO | Replace oldest | High | Simple |
| Optimal | Replace furthest future use | Minimum | Impossible |
| LRU | Replace least recently used | Good | Expensive |
| Second-Chance | FIFO with reference bit | Better than FIFO | Moderate |

---

## Thrashing

**Thrashing** occurs when a process spends more time paging than executing.

```
CPU Utilization vs. Degree of Multiprogramming:

CPU
Util
  |              Thrashing
  |                 begins
  |                   |
  |        /\         v
  |       /  \--------+
  |      /            |
  |     /             |
  |    /              |
  +---/---------------+----> Degree of Multiprogramming

Initially: More processes = higher CPU utilization
At some point: Too many processes = constant paging
Result: CPU utilization crashes!
```

### Causes of Thrashing

```
Too many processes:
+-------+  +-------+  +-------+  +-------+  +-------+
| P1    |  | P2    |  | P3    |  | P4    |  | P5    |
| needs |  | needs |  | needs |  | needs |  | needs |
| 10    |  | 8     |  | 12    |  | 7     |  | 9     |
| frames|  | frames|  | frames|  | frames|  | frames|
+-------+  +-------+  +-------+  +-------+  +-------+
           Total needed: 46 frames
           Available: 30 frames

Result: Constant page faults = THRASHING
```

### Working Set Model

The **working set** is the set of pages a process is actively using.

```
Working Set Window (delta):
+--+--+--+--+--+--+--+--+--+--+
| 1| 2| 3| 1| 4| 1| 2| 3| 5| 4|
+--+--+--+--+--+--+--+--+--+--+
              |<--- delta --->|
              Working Set = {1, 2, 3, 5, 4}
              Size = 5 pages

If process has fewer than 5 frames: THRASHING
Allocate at least 5 frames to this process
```

### Page Fault Frequency (PFF) Strategy

```
Page Fault
Rate
  |
  |     Upper Threshold
  |------------------*--------
  |                /  \
  |               /    \
  |------------------*--------
  |     Lower Threshold
  |
  +-------------------------> Frames Allocated

If fault rate > upper: Allocate more frames
If fault rate < lower: May deallocate some frames
```

---

## Numerical Example: Page Replacement

### Problem

```
Reference string: 1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3
Number of frames: 4

Calculate page faults for FIFO and LRU.
```

### FIFO Solution

```
Step  Ref  F1  F2  F3  F4   Fault?
------------------------------------
1     1    1   -   -   -    Yes
2     2    1   2   -   -    Yes
3     3    1   2   3   -    Yes
4     4    1   2   3   4    Yes
5     2    1   2   3   4    No
6     1    1   2   3   4    No
7     5    5   2   3   4    Yes (1 out)
8     6    5   6   3   4    Yes (2 out)
9     2    5   6   2   4    Yes (3 out)
10    1    5   6   2   1    Yes (4 out)
11    2    5   6   2   1    No
12    3    3   6   2   1    Yes (5 out)
13    7    3   7   2   1    Yes (6 out)
14    6    3   7   6   1    Yes (2 out)
15    3    3   7   6   1    No

FIFO Page Faults = 11
```

### LRU Solution

```
Step  Ref  F1  F2  F3  F4   Fault?  LRU Stack (MRU first)
-----------------------------------------------------------
1     1    1   -   -   -    Yes     [1]
2     2    1   2   -   -    Yes     [2,1]
3     3    1   2   3   -    Yes     [3,2,1]
4     4    1   2   3   4    Yes     [4,3,2,1]
5     2    1   2   3   4    No      [2,4,3,1]
6     1    1   2   3   4    No      [1,2,4,3]
7     5    5   2   1   4    Yes     [5,1,2,4] (3 LRU)
8     6    5   2   1   6    Yes     [6,5,1,2] (4 LRU)
9     2    5   2   1   6    No      [2,6,5,1]
10    1    5   2   1   6    No      [1,2,6,5]
11    2    5   2   1   6    No      [2,1,6,5]
12    3    3   2   1   6    Yes     [3,2,1,6] (5 LRU)
13    7    3   2   1   7    Yes     [7,3,2,1] (6 LRU)
14    6    3   2   6   7    Yes     [6,7,3,2] (1 LRU)
15    3    3   2   6   7    No      [3,6,7,2]

LRU Page Faults = 9
```

### Comparison

| Algorithm | Page Faults |
|-----------|-------------|
| FIFO | 11 |
| LRU | 9 |
| Optimal | (Would be minimum) |

---

## Summary

```
+----------------------------------------------------------+
|               VIRTUAL MEMORY CONCEPTS                     |
+----------------------------------------------------------+
|                                                          |
| Demand Paging:                                           |
| - Load pages only when needed                            |
| - Page fault when accessing non-resident page            |
|                                                          |
| Page Replacement:                                        |
| +--------+  +----------+  +-----+  +---------------+     |
| | FIFO   |  | Optimal  |  | LRU |  | Second-Chance |     |
| | Simple |  | Best but |  | Good|  | Approximate   |     |
| | Belady |  | impossibl|  | but |  | LRU           |     |
| +--------+  +----------+  | expensive               |     |
|                           +-----+  +---------------+     |
|                                                          |
| Thrashing:                                               |
| - Excessive paging, low CPU utilization                  |
| - Solution: Working set, page fault frequency            |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Virtual memory** separates logical and physical address spaces
2. **Demand paging** loads pages only when referenced
3. **Page fault** triggers disk read and table update
4. **FIFO** is simple but may have Belady's anomaly
5. **Optimal** is best but requires future knowledge
6. **LRU** approximates optimal using past behavior
7. **Thrashing** occurs when processes page excessively
8. **Working set** model prevents thrashing by allocating enough frames
