---
title: "Deadlock Concepts"
lastUpdated: "2026-02-10"
---

# Deadlock Concepts

## What is a Deadlock?

A **deadlock** is a situation where a set of processes are blocked because each process is holding a resource and waiting for another resource held by some other process.

```
+------------+                    +------------+
|  Process A |                    |  Process B |
+------------+                    +------------+
      |                                 |
      | holds                           | holds
      v                                 v
+------------+     wants          +------------+
| Resource 1 | <----------------- |  Process B |
+------------+                    +------------+
      ^                                 ^
      |                                 |
+------------+     wants          +------------+
|  Process A | -----------------> | Resource 2 |
+------------+                    +------------+

Both waiting forever = DEADLOCK!
```

## Real-World Analogy

```
Traffic Deadlock:
        |     |
        |  C  |
        v     v
   --> +-------+ <--
   A   |       |   D
   --> |       | <--
        ^     ^
        |  B  |
        |     |

Four cars at intersection:
- Car A waiting for Car B
- Car B waiting for Car C
- Car C waiting for Car D
- Car D waiting for Car A
None can move!
```

## Necessary Conditions for Deadlock

All four conditions must hold simultaneously for a deadlock to occur:

```
+----------------------------------------------------------+
|          FOUR CONDITIONS FOR DEADLOCK                     |
+----------------------------------------------------------+
|                                                          |
| 1. MUTUAL EXCLUSION                                      |
|    +----------+                                          |
|    | Resource | <- Only one process can use at a time    |
|    +----------+                                          |
|                                                          |
| 2. HOLD AND WAIT                                         |
|    Process holding resource(s) waits for more            |
|    +---+                                                 |
|    | P |--holds-->[R1]                                   |
|    |   |--waits-->[R2]                                   |
|    +---+                                                 |
|                                                          |
| 3. NO PREEMPTION                                         |
|    Resources cannot be forcibly taken away               |
|    +---+                                                 |
|    | P |--holds-->[R] (cannot be snatched)               |
|    +---+                                                 |
|                                                          |
| 4. CIRCULAR WAIT                                         |
|    P1 -> R1 -> P2 -> R2 -> P3 -> R3 -> P1                |
|    (Circular chain of waiting)                           |
|                                                          |
+----------------------------------------------------------+
```

## Resource Allocation Graph (RAG)

A directed graph showing resource allocation and requests.

### Components

```
Symbols:
+---+
| P |  = Process (Circle)
+---+

[===]  = Resource (Rectangle)
 |.|     . = Instance

Edges:
P --> R  = Request Edge (Process wants Resource)
R --> P  = Assignment Edge (Resource held by Process)
```

### Example RAG

```
                Request
        P1 --------------> R1
        ^                  |
        |                  | Assignment
        |                  v
        |                  P2
        |                  |
        | Assignment       | Request
        |                  v
        R2 <-------------- P2

P1 holds R2, wants R1
P2 holds R1, wants R2
DEADLOCK!
```

### RAG with Multiple Instances

```
        R1 [.|.]          R2 [.|.]
          /   \              /   \
    assign     assign   assign    assign
        /       \          /        \
       v         v        v          v
     P1           P2     P2          P3
       \         /        \          /
        \       /          \        /
     request request    request  request
          \   /              \    /
           v v                v  v
        R1 [.|.]           R2 [.|.]

May or may not be deadlock depending on allocation
```

### Deadlock Detection in RAG

```
Single Instance Resources:          Multiple Instance Resources:
+------------------------+          +---------------------------+
| Cycle = Deadlock       |          | Cycle = Possible Deadlock |
+------------------------+          | (Need algorithm to verify)|
                                    +---------------------------+
```

---

## Handling Deadlocks

```
+----------------------------------------------------------+
|            DEADLOCK HANDLING STRATEGIES                   |
+----------------------------------------------------------+
|                                                          |
|  1. Prevention        2. Avoidance                       |
|     (Design-time)        (Run-time checking)             |
|     |                    |                               |
|     v                    v                               |
|  Ensure one          Check before                        |
|  condition           allocating                          |
|  never holds         (Banker's Algo)                     |
|                                                          |
|  3. Detection &      4. Ignorance                        |
|     Recovery            (Ostrich Algorithm)              |
|     |                    |                               |
|     v                    v                               |
|  Detect and          Pretend deadlocks                   |
|  break deadlock      don't happen                        |
|                      (Most OSes do this!)                |
|                                                          |
+----------------------------------------------------------+
```

---

## 1. Deadlock Prevention

Prevent deadlock by ensuring at least one necessary condition cannot hold.

### Breaking Mutual Exclusion

```
Not always possible!
Some resources inherently non-sharable:
- Printers
- File locks
- Hardware devices

Sharable resources don't cause deadlocks:
- Read-only files
- Shared memory (read)
```

### Breaking Hold and Wait

**Method 1: Request all resources at once**
```
Process must request ALL needed resources before starting:

Before:
P: wait(R1)     <- Got it
P: wait(R2)     <- Got it
P: wait(R3)     <- Blocked!

After:
P: request(R1, R2, R3)  <- All or nothing
   If any unavailable, wait with no resources held
```

**Method 2: Release before requesting**
```
P: wait(R1)
P: ... use R1 ...
P: signal(R1)   <- Release first
P: wait(R2)     <- Then request new
```

**Disadvantages:**
- Low resource utilization
- Possible starvation

### Breaking No Preemption

```
If process requests unavailable resource:
1. Release all currently held resources
2. Add released resources to available pool
3. Process restarts when all resources available

Only works for resources with saveable state:
- CPU registers (can context switch)
- Memory (can swap out)

Does NOT work for:
- Printers (mid-print)
- Tape drives
```

### Breaking Circular Wait

**Impose ordering on resources:**

```
Define order: R1 < R2 < R3 < R4 < R5

Rule: Can only request resources in increasing order

P1: wait(R1)  OK
P1: wait(R3)  OK (3 > 1)
P1: wait(R2)  NOT ALLOWED! (2 < 3)

This prevents cycles:
If P1 holds Ri and wants Rj where j > i
And P2 holds Rj and wants Rk where k > j
Then P2 cannot want Ri (since i < j)
No cycle possible!
```

**Example Ordering:**
```
Resource          Order Number
-------------     ------------
Tape drive        1
Disk drive        5
Printer           12
Keyboard          15
Display           20

Process must request in this order only
```

---

## 2. Deadlock Avoidance

Allow the first three conditions but use careful resource allocation.

### Safe State

A state is **safe** if there exists a sequence of processes that can all complete.

```
Safe State:
+---------+       +--------+       +---------+
| Allocate|  -->  | Process|  -->  | Release |  --> Next process
| to P1   |       | P1 runs|       | P1 done |
+---------+       +--------+       +---------+

Can allocate to P1, P2, P3,... and all can complete
```

```
Unsafe State:
                    +---+
                   /    \
              +---+      +---+
              | P1|      | P2|
              +---+      +---+
                \        /
                 \      /
                  +----+
               Not enough resources for either to complete

Unsafe != Deadlock, but may lead to deadlock
```

### Safe State Diagram

```
                 All States
            /              \
           /                \
      Safe States      Unsafe States
           |                /     \
           |               /       \
       (No deadlock)  (Possible   Deadlock
                       deadlock)   States
```

---

## Banker's Algorithm

A deadlock avoidance algorithm for multiple resource instances.

### Data Structures

```
n = number of processes
m = number of resource types

Available[m]:      Available[j] = instances of Rj available
Max[n][m]:         Max[i][j] = max demand of Pi for Rj
Allocation[n][m]:  Allocation[i][j] = currently allocated
Need[n][m]:        Need[i][j] = Max[i][j] - Allocation[i][j]
```

### Safety Algorithm

```
1. Initialize:
   Work = Available (copy)
   Finish[i] = false for all i

2. Find process i such that:
   Finish[i] = false AND Need[i] <= Work

3. If found:
   Work = Work + Allocation[i]
   Finish[i] = true
   Go to step 2

4. If all Finish[i] = true, system is SAFE
```

### Example: Banker's Algorithm

**System State:**
- 5 processes: P0, P1, P2, P3, P4
- 3 resource types: A (10), B (5), C (7)

```
              Allocation    Max         Need
              A  B  C      A  B  C     A  B  C
    P0        0  1  0      7  5  3     7  4  3
    P1        2  0  0      3  2  2     1  2  2
    P2        3  0  2      9  0  2     6  0  0
    P3        2  1  1      2  2  2     0  1  1
    P4        0  0  2      4  3  3     4  3  1

    Available: A=3, B=3, C=2
```

**Safety Check:**

```
Step 1: Work = [3, 3, 2], Finish = [F, F, F, F, F]

Step 2: Find process where Need <= Work
        P0: Need[7,4,3] <= [3,3,2]? NO
        P1: Need[1,2,2] <= [3,3,2]? YES!

        Execute P1:
        Work = [3,3,2] + [2,0,0] = [5,3,2]
        Finish = [F, T, F, F, F]

Step 3: Find next process
        P0: Need[7,4,3] <= [5,3,2]? NO
        P3: Need[0,1,1] <= [5,3,2]? YES!

        Execute P3:
        Work = [5,3,2] + [2,1,1] = [7,4,3]
        Finish = [F, T, F, T, F]

Step 4: Continue...
        P4: Need[4,3,1] <= [7,4,3]? YES!
        Work = [7,4,3] + [0,0,2] = [7,4,5]
        Finish = [F, T, F, T, T]

Step 5:
        P0: Need[7,4,3] <= [7,4,5]? YES!
        Work = [7,4,5] + [0,1,0] = [7,5,5]
        Finish = [T, T, F, T, T]

Step 6:
        P2: Need[6,0,0] <= [7,5,5]? YES!
        Work = [7,5,5] + [3,0,2] = [10,5,7]
        Finish = [T, T, T, T, T]

Safe sequence: <P1, P3, P4, P0, P2>
System is SAFE!
```

### Resource Request Algorithm

When process Pi requests resources Request[i]:

```
1. If Request[i] > Need[i], ERROR (exceeded max claim)

2. If Request[i] > Available, Pi must wait

3. Pretend to allocate:
   Available = Available - Request[i]
   Allocation[i] = Allocation[i] + Request[i]
   Need[i] = Need[i] - Request[i]

4. Run Safety Algorithm:
   If safe: allocate for real
   If unsafe: restore old state, Pi waits
```

---

## 3. Deadlock Detection

Allow deadlocks to occur, then detect and recover.

### Detection Algorithm (Wait-For Graph)

For single-instance resources:

```
Wait-For Graph (derived from RAG):
Remove resource nodes, connect processes directly

RAG:                    Wait-For Graph:
P1 --> R1 --> P2        P1 --> P2
P2 --> R2 --> P1        P2 --> P1

Cycle in Wait-For Graph = DEADLOCK
```

### Detection Algorithm (Multiple Instances)

Similar to Banker's Safety Algorithm:

```
1. Initialize:
   Work = Available
   For each Pi: If Allocation[i] != 0, Finish[i] = false
                Else Finish[i] = true

2. Find process Pi such that:
   Finish[i] = false AND Request[i] <= Work

3. If found:
   Work = Work + Allocation[i]
   Finish[i] = true
   Go to step 2

4. If any Finish[i] = false, those processes are DEADLOCKED
```

### When to Run Detection?

```
+----------------------------------+
| Detection Frequency vs. Overhead |
+----------------------------------+
|                                  |
| Every request:                   |
|   + Immediate detection          |
|   - High overhead                |
|                                  |
| Periodically:                    |
|   + Lower overhead               |
|   - Delayed detection            |
|                                  |
| When CPU utilization drops:      |
|   + Targeted detection           |
|   - May miss some deadlocks      |
|                                  |
+----------------------------------+
```

---

## 4. Deadlock Recovery

### Process Termination

**Option 1: Abort all deadlocked processes**
```
P1, P2, P3 in deadlock
Terminate all three
Clean but expensive (lose all work)
```

**Option 2: Abort one process at a time**
```
1. Select victim process
2. Terminate victim
3. Check if deadlock resolved
4. If not, repeat

Selection criteria:
- Process priority
- How long it has computed
- Resources it holds
- Resources it needs
- How many processes must be terminated
```

### Resource Preemption

```
Steps:
1. Select victim process
2. Rollback victim to safe state
3. Give victim's resources to others
4. Victim restarts later

Issues:
- Rollback: How far back?
- Starvation: Same process picked repeatedly

Solution: Include rollback count in selection criteria
```

---

## Numerical Example: Complete Analysis

### Problem

```
System with:
- 3 resource types: A=9, B=3, C=6
- 3 processes: P1, P2, P3

Current State:
           Allocation    Max        Need
           A  B  C      A  B  C    A  B  C
    P1     1  0  0      3  2  2    2  2  2
    P2     6  1  2      6  1  3    0  0  1
    P3     2  1  1      3  1  4    1  0  3

    Available: A=0, B=1, C=3
```

### Question: Is system in safe state?

**Solution:**

```
Work = [0, 1, 3]
Finish = [F, F, F]

Iteration 1:
  P1: Need[2,2,2] <= [0,1,3]? 2>0, NO
  P2: Need[0,0,1] <= [0,1,3]? YES!

  Work = [0,1,3] + [6,1,2] = [6,2,5]
  Finish = [F, T, F]

Iteration 2:
  P1: Need[2,2,2] <= [6,2,5]? YES!

  Work = [6,2,5] + [1,0,0] = [7,2,5]
  Finish = [T, T, F]

Iteration 3:
  P3: Need[1,0,3] <= [7,2,5]? YES!

  Work = [7,2,5] + [2,1,1] = [9,3,6]
  Finish = [T, T, T]

Safe Sequence: <P2, P1, P3>
System is SAFE!
```

### Question: Can P3 request (1, 0, 1)?

```
Request = [1, 0, 1]

Step 1: Request <= Need?
        [1,0,1] <= [1,0,3]? YES

Step 2: Request <= Available?
        [1,0,1] <= [0,1,3]? 1>0, NO!

P3 must WAIT!
```

### Question: Can P2 request (0, 0, 1)?

```
Request = [0, 0, 1]

Step 1: Request <= Need?
        [0,0,1] <= [0,0,1]? YES

Step 2: Request <= Available?
        [0,0,1] <= [0,1,3]? YES

Step 3: Tentatively allocate:
        Available = [0,1,3] - [0,0,1] = [0,1,2]
        Allocation[P2] = [6,1,2] + [0,0,1] = [6,1,3]
        Need[P2] = [0,0,1] - [0,0,1] = [0,0,0]

Step 4: Safety check with new state:
        Work = [0, 1, 2]

        P1: Need[2,2,2] <= [0,1,2]? NO
        P2: Need[0,0,0] <= [0,1,2]? YES!
            Work = [0,1,2] + [6,1,3] = [6,2,5]
        P1: Need[2,2,2] <= [6,2,5]? YES!
            Work = [6,2,5] + [1,0,0] = [7,2,5]
        P3: Need[1,0,3] <= [7,2,5]? YES!

SAFE! Request can be GRANTED.
```

---

## Summary

```
+----------------------------------------------------------+
|                DEADLOCK HANDLING SUMMARY                  |
+----------------------------------------------------------+
|                                                          |
|  Prevention: Break one of four conditions                |
|    - Mutual Exclusion (usually impossible)               |
|    - Hold & Wait (request all at once)                   |
|    - No Preemption (forcibly take resources)             |
|    - Circular Wait (impose ordering)                     |
|                                                          |
|  Avoidance: Careful allocation (Banker's Algorithm)      |
|    - Check if allocation leads to safe state             |
|    - Deny unsafe requests                                |
|                                                          |
|  Detection: Periodic checking                            |
|    - Use Wait-For Graph or detection algorithm           |
|                                                          |
|  Recovery: When deadlock detected                        |
|    - Process termination                                 |
|    - Resource preemption                                 |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Deadlock** requires all four conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait
2. **Resource Allocation Graph** visualizes resource allocation and requests
3. **Safe state** guarantees processes can complete without deadlock
4. **Banker's Algorithm** avoids deadlock by checking safety before allocation
5. **Detection algorithms** find deadlocked processes
6. **Recovery** involves termination or preemption
7. Many real systems use **ostrich algorithm** (ignore deadlocks)
