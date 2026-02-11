---
title: "Multiprocessor Architecture"
lastUpdated: "2026-02-10"
---

# Multiprocessor Architecture

Multiprocessors are computer systems with multiple processors that can work together to execute programs in parallel. They implement the MIMD (Multiple Instruction, Multiple Data) paradigm.

---

## Introduction to Multiprocessors

### Definition

A **multiprocessor** is a computer system with two or more CPUs that share memory and/or I/O facilities and are controlled by a single operating system.

```
Multiprocessor System:
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│   ┌─────┐    ┌─────┐    ┌─────┐          ┌─────┐           │
│   │CPU 0│    │CPU 1│    │CPU 2│   ...    │CPU n│           │
│   └──┬──┘    └──┬──┘    └──┬──┘          └──┬──┘           │
│      │          │          │                │               │
│   ══════════════════════════════════════════════════════    │
│                  Interconnection Network                     │
│   ══════════════════════════════════════════════════════    │
│      │          │          │                │               │
│   ┌──┴──┐    ┌──┴──┐    ┌──┴──┐          ┌──┴──┐           │
│   │ M 0 │    │ M 1 │    │ M 2 │   ...    │ M n │           │
│   │Memory│    │Memory│    │Memory│         │Memory│          │
│   └─────┘    └─────┘    └─────┘          └─────┘           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### MIMD Classification

```
MIMD (Multiple Instruction, Multiple Data):

┌──────────────────────────────────────────────────────────────┐
│                         MIMD                                 │
├────────────────────────────┬─────────────────────────────────┤
│     Shared Memory          │       Distributed Memory        │
│    (Multiprocessors)       │        (Multicomputers)         │
│                            │                                 │
│  ┌────────────────────┐    │    ┌────────────────────┐      │
│  │ UMA (Uniform       │    │    │ Message Passing     │      │
│  │ Memory Access)     │    │    │ (Clusters, MPP)     │      │
│  └────────────────────┘    │    └────────────────────┘      │
│  ┌────────────────────┐    │                                 │
│  │ NUMA (Non-Uniform  │    │                                 │
│  │ Memory Access)     │    │                                 │
│  └────────────────────┘    │                                 │
└────────────────────────────┴─────────────────────────────────┘
```

---

## Shared Memory Architectures

### UMA (Uniform Memory Access)

All processors have equal access time to all memory locations.

```
UMA (Symmetric Multiprocessor - SMP):

┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐
│ P0  │  │ P1  │  │ P2  │  │ P3  │
│Cache│  │Cache│  │Cache│  │Cache│
└──┬──┘  └──┬──┘  └──┬──┘  └──┬──┘
   │        │        │        │
═══╧════════╧════════╧════════╧═══  System Bus
                    │
              ┌─────┴─────┐
              │   Main    │
              │  Memory   │
              │  (Shared) │
              └───────────┘

All processors:
- Equal distance to memory
- Same access time
- Symmetric

Typical: 2-8 processors
Limited by bus bandwidth
```

### NUMA (Non-Uniform Memory Access)

Memory access time depends on memory location relative to processor.

```
NUMA Architecture:

┌──────────────────────┐    ┌──────────────────────┐
│      Node 0          │    │      Node 1          │
│  ┌───┐ ┌───┐ ┌────┐ │    │ ┌────┐ ┌───┐ ┌───┐ │
│  │P0 │ │P1 │ │ M0 │ │    │ │ M1 │ │P2 │ │P3 │ │
│  └─┬─┘ └─┬─┘ └──┬─┘ │    │ └──┬─┘ └─┬─┘ └─┬─┘ │
│    └─────┴──────┘   │    │    └─────┴──────┘   │
│          │          │    │          │          │
└──────────┼──────────┘    └──────────┼──────────┘
           │                          │
           └────── Interconnect ──────┘

Local memory access: Fast (e.g., 100ns)
Remote memory access: Slow (e.g., 300ns)

Ratio = Remote/Local = NUMA factor
```

### CC-NUMA (Cache Coherent NUMA)

```
CC-NUMA: NUMA with hardware cache coherence

┌──────────────────────┐    ┌──────────────────────┐
│      Node 0          │    │      Node 1          │
│  ┌───────────────┐  │    │  ┌───────────────┐  │
│  │  P0  │  P1    │  │    │  │  P2  │  P3    │  │
│  │Cache │ Cache  │  │    │  │Cache │ Cache  │  │
│  └───────┬───────┘  │    │  └───────┬───────┘  │
│          │          │    │          │          │
│    ┌─────┴─────┐    │    │    ┌─────┴─────┐    │
│    │ Directory │    │    │    │ Directory │    │
│    │  Memory   │    │    │    │  Memory   │    │
│    └───────────┘    │    │    └───────────┘    │
└──────────┬──────────┘    └──────────┬──────────┘
           │                          │
           └────── Interconnect ──────┘

Directory tracks which caches have copies of data
Maintains coherence across nodes
```

### Comparison: UMA vs NUMA

| Feature | UMA (SMP) | NUMA |
|---------|-----------|------|
| Memory access | Uniform | Non-uniform |
| Scalability | Limited (8-16) | Better (100+) |
| Complexity | Simpler | More complex |
| Programming | Easier | Harder (locality matters) |
| Bus | Single bus | Interconnection network |
| Cost | Lower | Higher |
| Examples | Small servers | Large servers, HPC |

---

## Interconnection Networks

### Bus-Based Interconnect

```
Simple shared bus:
┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐
│ P0  │  │ P1  │  │ P2  │  │ P3  │
└──┬──┘  └──┬──┘  └──┬──┘  └──┬──┘
═══╧════════╧════════╧════════╧════ Shared Bus

+ Simple, low cost
+ Good for small systems
- Bandwidth limited
- Single point of failure
- Scalability: ~16 processors max
```

### Crossbar Switch

```
Full crossbar (N×M):
         Memory Modules
         M0   M1   M2   M3
        ┌───┬───┬───┬───┐
   P0 ──┼─●─┼───┼───┼───┤
        ├───┼───┼───┼───┤
   P1 ──┼───┼─●─┼───┼───┤
        ├───┼───┼───┼───┤
   P2 ──┼───┼───┼─●─┼───┤
        ├───┼───┼───┼───┤
   P3 ──┼───┼───┼───┼─●─┤
        └───┴───┴───┴───┘

+ Non-blocking (simultaneous connections)
+ Full bandwidth
- Cost: O(N²) switches
- Scalability limited by cost
```

### Multistage Interconnection Networks (MIN)

```
Omega Network (8×8):

Input          Stage 1      Stage 2      Stage 3      Output
  0 ────────┐   ┌────┐   ┌───────┐   ┌────┐   ┌────── 0
            └───│    │───│       │───│    │───┘
  1 ────────┐   │ 2×2│   │  2×2  │   │2×2 │   ┌────── 1
            └───│    │───│       │───│    │───┘
  2 ────────┐   └────┘   │       │   └────┘   ┌────── 2
            └───┐        │       │        ┌───┘
  3 ────────┐   │ ┌────┐ │       │ ┌────┐ │   ┌────── 3
            └───┴─│    │─┘       └─│    │─┴───┘
  4 ────────┐   ┌─│ 2×2│─┐       ┌─│2×2 │─┐   ┌────── 4
            └───┤ └────┘ ├───────┤ └────┘ ├───┘
  5 ────────┐   │        │       │        │   ┌────── 5
            └───┤        ├───────┤        ├───┘
  6 ────────┐   │ ┌────┐ │       │ ┌────┐ │   ┌────── 6
            └───┴─│    │─┘       └─│    │─┴───┘
  7 ────────────────│2×2 │───────────│2×2 │────────── 7
                  └────┘           └────┘

Stages = log₂N
Switches per stage = N/2
Total switches = (N/2) × log₂N
```

### Network Comparison

| Network | Switches | Bandwidth | Blocking |
|---------|----------|-----------|----------|
| Bus | 1 | Limited | Yes |
| Crossbar | N² | Full | No |
| Omega | (N/2)log₂N | Good | Yes |
| Mesh | 4N | Good | No |

---

## Memory Consistency Models

### Sequential Consistency

The result of execution is as if all operations were executed in some sequential order, and operations of each processor appear in program order.

```
Sequential Consistency:

P1:                    P2:
W(x,1)   // x = 1     W(y,1)   // y = 1
R(y)     // read y    R(x)     // read x

Valid outcomes:
P1.R(y) = 0 or 1, P2.R(x) = 0 or 1

Invalid:
P1.R(y) = 0 AND P2.R(x) = 0
(Would require seeing each other's reads before writes)
```

### Relaxed Consistency Models

Allow some reordering for performance:

| Model | Reorderings Allowed |
|-------|---------------------|
| Sequential | None |
| Total Store Order (TSO) | W-R reorder |
| Processor Consistency | W-R reorder |
| Weak Ordering | All, with sync points |
| Release Consistency | All, with acquire/release |

### Memory Fences

```
Memory barriers enforce ordering:

P1:
STORE x, 1
FENCE          // Ensure store completes
STORE flag, 1  // Signal to other processors

P2:
LOOP: LOAD flag
      IF flag == 0 GOTO LOOP
      FENCE        // Ensure flag load complete
      LOAD x       // Guaranteed to see x = 1
```

---

## Synchronization

### Lock-Based Synchronization

```
Spin Lock (Test-and-Set):

acquire_lock:
    TSL R, lock        // Test-and-set lock
    CMP R, #0          // Was lock free?
    JNE acquire_lock   // No, spin
    RET                // Yes, acquired

release_lock:
    MOV lock, #0       // Release lock
    RET
```

### Atomic Operations

| Operation | Description |
|-----------|-------------|
| Test-and-Set | Read and set to 1 atomically |
| Compare-and-Swap | Compare and swap if equal |
| Fetch-and-Add | Read and increment atomically |
| Load-Linked/Store-Conditional | Conditional store |

### Compare-and-Swap (CAS)

```
CAS(memory_location, expected, new_value):
    atomically {
        if (*memory_location == expected) {
            *memory_location = new_value
            return true
        } else {
            return false
        }
    }
```

### Barrier Synchronization

```
All threads must reach barrier before any proceed:

Thread 0    Thread 1    Thread 2    Thread 3
   │           │           │           │
   │           │           │           │
   ▼           ▼           ▼           ▼
═══════════════════════════════════════════  BARRIER
   │           │           │           │
   │           │           │           │
   ▼           ▼           ▼           ▼

Implementation using counter:
barrier(count):
    atomic_increment(&arrived)
    while (arrived < count) { }  // Spin until all arrive
```

---

## Parallel Programming Models

### Shared Memory Model

```
OpenMP example:

#pragma omp parallel for
for (int i = 0; i < N; i++) {
    C[i] = A[i] + B[i];  // Automatically parallelized
}

Threads share variables A, B, C
Private loop variable i per thread
```

### Message Passing Model

```
MPI example:

if (rank == 0) {
    // Send data to process 1
    MPI_Send(&data, count, MPI_INT, 1, tag, MPI_COMM_WORLD);
} else if (rank == 1) {
    // Receive data from process 0
    MPI_Recv(&data, count, MPI_INT, 0, tag, MPI_COMM_WORLD, &status);
}

No shared memory - explicit communication
```

### Comparison

| Feature | Shared Memory | Message Passing |
|---------|---------------|-----------------|
| Communication | Implicit (memory) | Explicit (messages) |
| Programming | Easier | More complex |
| Debugging | Harder (races) | Easier |
| Scalability | Limited | Better |
| Hardware | Multiprocessor | Cluster/Network |

---

## Solved Examples

### Example 1: NUMA Access Time

A NUMA system has local access time 100ns and remote access time 300ns. A program has 70% local accesses.

**Solution:**
```
Average access time = 0.70 × 100 + 0.30 × 300
                    = 70 + 90
                    = 160 ns

NUMA factor = Remote/Local = 300/100 = 3
```

### Example 2: Crossbar Cost

Compare crossbar and omega network for 64 processors.

**Solution:**
```
Crossbar:
Switches = N² = 64² = 4096 crosspoints

Omega Network:
Stages = log₂(64) = 6
Switches per stage = N/2 = 32
Total = 6 × 32 = 192 switches (2×2 each)

Crossbar is 4096/192 = 21× more expensive
but non-blocking
```

### Example 3: Speedup Calculation

4-processor system, 80% parallelizable code.

**Solution:**
```
Amdahl's Law:
Speedup = 1 / ((1-f) + f/N)
        = 1 / (0.2 + 0.8/4)
        = 1 / (0.2 + 0.2)
        = 1 / 0.4
        = 2.5×

Maximum possible (N → ∞) = 1/0.2 = 5×
```

---

## Practice Problems

1. A NUMA system has 4 nodes. Local access: 80ns, 1-hop: 150ns, 2-hop: 220ns. If accesses are 60% local, 30% 1-hop, 10% 2-hop, find average access time.

2. Design an omega network for 16 processors. How many switches needed?

3. Compare bus bandwidth requirements for 4 vs 8 processors, each generating 1 GB/s traffic.

4. Implement a simple spin lock using compare-and-swap.

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| UMA | Uniform memory access time |
| NUMA | Non-uniform memory access |
| SMP | Symmetric multiprocessor |
| Crossbar | Full connectivity switch |
| Omega | Multistage network |
| Barrier | Synchronization point |

---

## Exam Tips

1. **Know UMA vs NUMA** - access time uniformity

2. **Calculate NUMA average** - weighted by access percentages

3. **Crossbar cost** - O(N²) switches

4. **Omega network** - (N/2)×log₂N switches

5. **Amdahl's law** - limits parallel speedup

6. **Synchronization primitives** - TSL, CAS, barriers

7. **Sequential consistency** - strictest memory model
