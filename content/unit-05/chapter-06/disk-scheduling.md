---
title: "Disk Scheduling"
lastUpdated: "2026-02-10"
---

# Disk Scheduling

## Introduction

**Disk scheduling** is the process of deciding the order in which disk I/O requests are serviced. Efficient disk scheduling minimizes seek time and improves overall system performance.

## Disk Structure

```
                     Disk Platters (Top View)
                    +------------------------+
                   /                          \
                  /     Track 0 (outermost)    \
                 /  +----------------------+    \
                /  /    Track 1             \   \
               |  |  +------------------+   |    |
               |  | |   Track 2         |   |    |
               |  | |  +-----------+    |   |    |
               |  | | |  Track n   |    |   |    |
               |  | | |  (inner)   |    |   |    |
               |  | | +-----------+     |   |    |
               |  | +------------------+    |    |
               |  +----------------------+  |    |
                \                          /    /
                 \                        /    /
                  \                      /    /
                   +--------------------+    /
                    +--------------------+ /
                     +------------------+

Tracks divided into sectors
Cylinders = same track on all platters
```

### Disk Components

```
Side View:
                    Read/Write Head
                         |
                         v
    +-------------------[H]-------------------+
    |==========================================| Platter
    +------------------------------------------+
    |==========================================| Platter
    +------------------------------------------+
    |==========================================| Platter
    +------------------------------------------+
                         |
                    Spindle
                    (rotates)

                  Arm moves in/out
                  <-------------->
```

## Disk Access Time

```
+----------------------------------------------------------+
|              DISK ACCESS TIME COMPONENTS                  |
+----------------------------------------------------------+
|                                                          |
| Total Access Time = Seek Time + Rotational Latency       |
|                   + Transfer Time                        |
|                                                          |
| +-------------+                                          |
| | Seek Time   | Time to move head to correct track       |
| +-------------+ (typically 3-15 ms)                      |
|                                                          |
| +-------------+                                          |
| | Rotational  | Time for sector to rotate under head     |
| | Latency     | Average = 1/2 rotation time              |
| +-------------+ (typically 2-6 ms for 7200 RPM)          |
|                                                          |
| +-------------+                                          |
| | Transfer    | Time to read/write data                  |
| | Time        | (typically < 1 ms)                       |
| +-------------+                                          |
|                                                          |
+----------------------------------------------------------+
```

### Seek Time Calculation

```
Seek Time = a + b * distance

Where:
  a = startup time (constant)
  b = time per track
  distance = number of tracks to cross
```

---

## Disk Scheduling Algorithms

For all examples, we use:
- Disk with tracks 0-199
- Initial head position: 53
- Request queue: 98, 183, 37, 122, 14, 124, 65, 67

### 1. FCFS (First-Come, First-Served)

Requests are serviced in the order they arrive.

```
Head Movement:
                                    199
     14    37    53  65 67    98 122 124       183
      |     |     |   | |     |  |   |          |
      v     v     v   v v     v  v   v          v
+-----|-----|-----|---|-------|--|---|----------|--+
0                                                  199

Order: 53 -> 98 -> 183 -> 37 -> 122 -> 14 -> 124 -> 65 -> 67

Seek distances:
  53 to 98  = 45
  98 to 183 = 85
  183 to 37 = 146
  37 to 122 = 85
  122 to 14 = 108
  14 to 124 = 110
  124 to 65 = 59
  65 to 67  = 2
            -----
Total      = 640 tracks
```

**Visualization:**
```
  0   14  37  53  65  98 122 124   183   199
  |    |   |   |   |   |   | |      |     |
       <---+   |   +---+   +-+      |
           |   |   |   |   | |      |
           +---+   |   +---+-+------+
               |   |       |
               +---+       |
                   |       |
                   +-------+
```

**Characteristics:**
- Simple implementation
- Fair (first-come basis)
- Can result in wild head movements

### 2. SSTF (Shortest Seek Time First)

Select the request closest to current head position.

```
Head starts at 53

Step 1: Closest to 53 = 65 (distance 12)
Step 2: Closest to 65 = 67 (distance 2)
Step 3: Closest to 67 = 37 (distance 30)
Step 4: Closest to 37 = 14 (distance 23)
Step 5: Closest to 14 = 98 (distance 84)
Step 6: Closest to 98 = 122 (distance 24)
Step 7: Closest to 122 = 124 (distance 2)
Step 8: Closest to 124 = 183 (distance 59)

Order: 53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183
```

```
Head Movement:
  0   14  37  53  65 67  98 122 124   183   199
  |    |   |   |   |  |   |   |  |     |     |
       +---+<--+---+--+   |   |  |     |
       |       |          |   |  |     |
       +-------+----------+   |  |     |
                          |   +--+-----+
                          +------------+

Seek distances:
  53 to 65  = 12
  65 to 67  = 2
  67 to 37  = 30
  37 to 14  = 23
  14 to 98  = 84
  98 to 122 = 24
  122 to 124 = 2
  124 to 183 = 59
             -----
Total       = 236 tracks
```

**Characteristics:**
- Better than FCFS
- May cause starvation for distant requests
- Not optimal

### 3. SCAN (Elevator Algorithm)

Head moves in one direction, servicing requests, then reverses.

```
Head at 53, moving towards 0 first:

Direction: Decreasing (53 -> 0)
  Service: 37, 14, then 0 (end)
Direction: Increasing (0 -> 199)
  Service: 65, 67, 98, 122, 124, 183

Order: 53 -> 37 -> 14 -> 0 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183
```

```
  0   14  37  53  65 67  98 122 124   183   199
  |    |   |   |   |  |   |   |  |     |     |
  +----+---+<--+
  |
  +------------+---+--+---+---+--+-----+

Seek distances:
  53 to 37  = 16
  37 to 14  = 23
  14 to 0   = 14
  0 to 65   = 65
  65 to 67  = 2
  67 to 98  = 31
  98 to 122 = 24
  122 to 124 = 2
  124 to 183 = 59
             -----
Total       = 236 tracks
```

**Characteristics:**
- No starvation
- Better average response than FCFS
- Head goes to end of disk (even if no requests)

### 4. C-SCAN (Circular SCAN)

Head moves in one direction only; returns to beginning without servicing.

```
Head at 53, moving towards 199:

Direction: Increasing (53 -> 199)
  Service: 65, 67, 98, 122, 124, 183, then 199 (end)
Jump to 0 (no service during return)
Direction: Increasing (0 -> 53)
  Service: 14, 37

Order: 53 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 -> 199 -> 0 -> 14 -> 37
```

```
  0   14  37  53  65 67  98 122 124   183   199
  |    |   |   |   |  |   |   |  |     |     |
       |   |   +---+--+---+---+--+-----+-----+
       |   |                                 |
       +---+<--------------------------------+
           (Jump to 0, no servicing)

Seek distances:
  53 to 65   = 12
  65 to 67   = 2
  67 to 98   = 31
  98 to 122  = 24
  122 to 124 = 2
  124 to 183 = 59
  183 to 199 = 16
  199 to 0   = 199 (or treated as 0 for seek)
  0 to 14    = 14
  14 to 37   = 23
              -----
Total        = 382 tracks (including return)
             or 183 (not counting return)
```

**Characteristics:**
- More uniform wait time
- Treats cylinder positions fairly
- Jump back adds overhead

### 5. LOOK

Like SCAN, but head reverses at the last request (not disk end).

```
Head at 53, moving towards 0:

Direction: Decreasing (53 -> 14, not 0!)
  Service: 37, 14 (last request in this direction)
Direction: Increasing (14 -> 183)
  Service: 65, 67, 98, 122, 124, 183

Order: 53 -> 37 -> 14 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183
```

```
  0   14  37  53  65 67  98 122 124   183   199
  |    |   |   |   |  |   |   |  |     |     |
       +---+<--+   |  |   |   |  |     |
       |           |  |   |   |  |     |
       +-----------+--+---+---+--+-----+

Seek distances:
  53 to 37  = 16
  37 to 14  = 23
  14 to 65  = 51
  65 to 67  = 2
  67 to 98  = 31
  98 to 122 = 24
  122 to 124 = 2
  124 to 183 = 59
             -----
Total       = 208 tracks
```

**Characteristics:**
- More efficient than SCAN
- Does not go to disk ends unnecessarily

### 6. C-LOOK

Like C-SCAN, but head returns to first request (not track 0).

```
Head at 53, moving towards 199:

Direction: Increasing (53 -> 183)
  Service: 65, 67, 98, 122, 124, 183 (last request)
Jump to 14 (first request)
  Service: 14, 37

Order: 53 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 -> 14 -> 37
```

```
  0   14  37  53  65 67  98 122 124   183   199
  |    |   |   |   |  |   |   |  |     |     |
       |   |   +---+--+---+---+--+-----+
       +---+<--------------------------+
       (Jump to first request, not 0)

Seek distances:
  53 to 65   = 12
  65 to 67   = 2
  67 to 98   = 31
  98 to 122  = 24
  122 to 124 = 2
  124 to 183 = 59
  183 to 14  = 169 (jump)
  14 to 37   = 23
              -----
Total        = 322 tracks
```

---

## Algorithm Comparison

### Summary Table

| Algorithm | Total Seek (tracks) | Characteristics |
|-----------|-------------------|-----------------|
| FCFS | 640 | Simple, fair, inefficient |
| SSTF | 236 | Efficient, may starve |
| SCAN | 236 | No starvation, goes to ends |
| C-SCAN | 382 | Uniform wait, circular |
| LOOK | 208 | Better than SCAN |
| C-LOOK | 322 | Better than C-SCAN |

### Visual Comparison

```
Seek Distance Comparison:
FCFS   : ######################################### 640
SSTF   : ############## 236
SCAN   : ############## 236
C-SCAN : ######################## 382
LOOK   : ############# 208  (Best!)
C-LOOK : #################### 322
```

---

## Numerical Example

### Problem

```
Disk has 200 tracks (0-199)
Head initially at track 100
Request queue: 55, 58, 39, 18, 90, 160, 150, 38, 184

Calculate total seek time for SCAN (moving towards 0 first)
```

### Solution

```
Initial position: 100
Direction: Decreasing (towards 0)

Step-by-step:
1. Start at 100
2. Moving down: Service 90, 58, 55, 39, 38, 18
3. Reach 0 (end of disk in this direction)
4. Reverse direction
5. Moving up: Service 150, 160, 184

Order: 100 -> 90 -> 58 -> 55 -> 39 -> 38 -> 18 -> 0 -> 150 -> 160 -> 184

Seek calculations:
  100 to 90  = 10
  90 to 58   = 32
  58 to 55   = 3
  55 to 39   = 16
  39 to 38   = 1
  38 to 18   = 20
  18 to 0    = 18
  0 to 150   = 150
  150 to 160 = 10
  160 to 184 = 24
               -----
Total        = 284 tracks
```

### Using LOOK Instead

```
Order: 100 -> 90 -> 58 -> 55 -> 39 -> 38 -> 18 -> 150 -> 160 -> 184
(Does not go to 0, reverses at 18)

Seek calculations:
  100 to 90  = 10
  90 to 58   = 32
  58 to 55   = 3
  55 to 39   = 16
  39 to 38   = 1
  38 to 18   = 20
  18 to 150  = 132  (reverses here)
  150 to 160 = 10
  160 to 184 = 24
               -----
Total        = 248 tracks

LOOK saves 284 - 248 = 36 tracks!
```

---

## Disk Scheduling Selection

```
+----------------------------------------------------------+
|           SELECTING A DISK SCHEDULING ALGORITHM           |
+----------------------------------------------------------+
|                                                          |
| Use FCFS when:                                           |
|   - Light load                                           |
|   - Fairness is critical                                 |
|                                                          |
| Use SSTF when:                                           |
|   - Heavy load                                           |
|   - Starvation is acceptable                             |
|                                                          |
| Use SCAN/LOOK when:                                      |
|   - Heavy load                                           |
|   - Fairness is important                                |
|   - Starvation must be prevented                         |
|                                                          |
| Use C-SCAN/C-LOOK when:                                  |
|   - Uniform response time needed                         |
|   - Many requests                                        |
|                                                          |
+----------------------------------------------------------+
```

---

## RAID (Redundant Array of Independent Disks)

RAID uses multiple disks to improve performance and/or reliability.

### RAID Levels

```
RAID 0 (Striping):
+------+------+------+------+
|  A1  |  A2  |  A3  |  A4  | --> Data striped across disks
+------+------+------+------+
 Disk1  Disk2  Disk3  Disk4

Performance: Best (parallel access)
Redundancy: None (any disk failure = data loss)

RAID 1 (Mirroring):
+------+------+
|  A1  |  A1  | --> Same data on both
+------+------+
|  A2  |  A2  |
+------+------+
 Disk1  Disk2

Performance: Good read, slower write
Redundancy: Full (one disk can fail)

RAID 5 (Striping with Distributed Parity):
+------+------+------+------+
|  A1  |  A2  |  A3  | Ap   | --> Parity distributed
+------+------+------+------+
|  B1  |  B2  | Bp   |  B3  |
+------+------+------+------+
|  C1  | Cp   |  C2  |  C3  |
+------+------+------+------+
| Dp   |  D1  |  D2  |  D3  |
+------+------+------+------+
 Disk1  Disk2  Disk3  Disk4

Performance: Good
Redundancy: One disk can fail (parity recovery)

RAID 6 (Double Parity):
Similar to RAID 5 but with two parity blocks
Two disks can fail simultaneously
```

### RAID Comparison

| Level | Min Disks | Capacity | Fault Tolerance | Performance |
|-------|-----------|----------|-----------------|-------------|
| 0 | 2 | 100% | None | Best |
| 1 | 2 | 50% | 1 disk | Good |
| 5 | 3 | (n-1)/n | 1 disk | Good |
| 6 | 4 | (n-2)/n | 2 disks | Good |
| 10 | 4 | 50% | 1 per mirror | Excellent |

---

## Summary

```
+----------------------------------------------------------+
|              DISK SCHEDULING SUMMARY                      |
+----------------------------------------------------------+
|                                                          |
|  Algorithms:                                             |
|  +------+  +------+  +------+  +--------+               |
|  | FCFS |  | SSTF |  | SCAN |  | C-SCAN |               |
|  +------+  +------+  +------+  +--------+               |
|  +------+  +--------+                                   |
|  | LOOK |  | C-LOOK |                                   |
|  +------+  +--------+                                   |
|                                                          |
|  Seek Time Optimization:                                 |
|  - SSTF: Minimize individual seeks                       |
|  - SCAN/LOOK: Elevator approach, no starvation          |
|  - C-SCAN/C-LOOK: Uniform wait times                    |
|                                                          |
|  RAID: Combine disks for performance/reliability        |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Disk access time** = Seek time + Rotational latency + Transfer time
2. **FCFS** is simple but inefficient for heavy loads
3. **SSTF** minimizes seek time but may cause starvation
4. **SCAN** (Elevator) prevents starvation by sweeping back and forth
5. **LOOK** improves SCAN by not going to disk ends unnecessarily
6. **C-SCAN/C-LOOK** provide more uniform wait times
7. **RAID** improves performance and/or reliability using multiple disks
8. Choice depends on workload characteristics and requirements
