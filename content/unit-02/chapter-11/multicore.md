---
title: "Multicore Processors"
lastUpdated: "2026-02-10"
---

# Multicore Processors

Multicore processors integrate multiple processing cores on a single chip, providing parallel processing capability within a single processor package.

---

## Introduction to Multicore

### Definition

A **multicore processor** contains two or more independent processing units (cores) on a single integrated circuit (die).

```
Multicore Processor Die:
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   ┌─────────┐     ┌─────────┐     ┌─────────┐         │
│   │  Core 0 │     │  Core 1 │     │  Core 2 │  ...    │
│   │ ┌─────┐ │     │ ┌─────┐ │     │ ┌─────┐ │         │
│   │ │L1 I │ │     │ │L1 I │ │     │ │L1 I │ │         │
│   │ │L1 D │ │     │ │L1 D │ │     │ │L1 D │ │         │
│   │ └─────┘ │     │ └─────┘ │     │ └─────┘ │         │
│   │ ┌─────┐ │     │ ┌─────┐ │     │ ┌─────┐ │         │
│   │ │ L2  │ │     │ │ L2  │ │     │ │ L2  │ │         │
│   │ └─────┘ │     │ └─────┘ │     │ └─────┘ │         │
│   └────┬────┘     └────┬────┘     └────┬────┘         │
│        │               │               │               │
│        └───────────────┼───────────────┘               │
│                        │                               │
│              ┌─────────┴─────────┐                     │
│              │   Shared L3 Cache │                     │
│              └─────────┬─────────┘                     │
│                        │                               │
│              ┌─────────┴─────────┐                     │
│              │   Memory Controller│                    │
│              └───────────────────┘                     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Why Multicore?

```
The Power Wall:
- Increasing clock frequency increases power cubically
- P = C × V² × f (power = capacitance × voltage² × frequency)
- Cannot keep increasing frequency due to heat

Solution: Multiple cores at lower frequency
- 2 cores at 2 GHz ≈ power of 1 core at 2.8 GHz
- But potentially 2× throughput for parallel workloads
```

### Evolution

| Year | Processor | Cores |
|------|-----------|-------|
| 2001 | IBM POWER4 | 2 |
| 2005 | Intel Pentium D | 2 |
| 2006 | Intel Core 2 | 2-4 |
| 2008 | Intel Core i7 | 4 |
| 2017 | AMD Ryzen | 8-16 |
| 2020+ | AMD Epyc/Intel Xeon | 64+ |

---

## Multicore Architecture Types

### Homogeneous Multicore

All cores are identical.

```
Homogeneous (Symmetric):
┌────────────┬────────────┬────────────┬────────────┐
│   Core 0   │   Core 1   │   Core 2   │   Core 3   │
│   (Same)   │   (Same)   │   (Same)   │   (Same)   │
│   x86-64   │   x86-64   │   x86-64   │   x86-64   │
│   3.0 GHz  │   3.0 GHz  │   3.0 GHz  │   3.0 GHz  │
└────────────┴────────────┴────────────┴────────────┘

Advantages:
+ Simple scheduling (any thread on any core)
+ Uniform performance
+ Easier programming model

Examples: Intel Core i5/i7/i9, AMD Ryzen
```

### Heterogeneous Multicore

Different types of cores for different tasks.

```
Heterogeneous (Asymmetric):
┌─────────────────┬─────────────────┬─────────────────┐
│    Big Core 0   │    Big Core 1   │  Little Core 0-3│
│   (High Perf)   │   (High Perf)   │   (Efficient)   │
│   Out-of-order  │   Out-of-order  │   In-order      │
│   2.5 GHz       │   2.5 GHz       │   1.5 GHz       │
└─────────────────┴─────────────────┴─────────────────┘

big.LITTLE (ARM):
- Big cores: High performance, power hungry
- Little cores: Energy efficient, lower performance

Advantages:
+ Better power efficiency
+ Workload-appropriate resources

Examples: ARM big.LITTLE, Intel Alder Lake (P-cores + E-cores)
```

---

## Shared Resources

### Cache Hierarchy

```
Per-Core:          Shared:
┌──────────┐       ┌──────────────────────────────┐
│ L1 I-Cache│       │          L3 Cache            │
│ (32 KB)   │       │       (8-32 MB shared)       │
├──────────┤       └──────────────────────────────┘
│ L1 D-Cache│
│ (32 KB)   │       ┌──────────────────────────────┐
├──────────┤       │      Memory Controller        │
│ L2 Cache │       └──────────────────────────────┘
│ (256 KB) │
└──────────┘       ┌──────────────────────────────┐
                   │    Interconnect (Ring/Mesh)   │
                   └──────────────────────────────┘
```

### Memory Bandwidth

```
All cores share memory bandwidth:

Core 0 ─────┐
Core 1 ─────┤
Core 2 ─────┼───► Memory Controller ───► DDR4/5 ───► DRAM
Core 3 ─────┤
            │
   Total bandwidth shared among all cores

Example: DDR4-3200 dual channel = 51.2 GB/s total
With 4 cores: ~12.8 GB/s per core maximum
```

---

## On-Chip Interconnects

### Ring Interconnect

```
Ring Bus (Intel Sandy Bridge - Skylake):

         ┌───────────────────────────────────┐
         │                                   │
         ▼                                   │
    ┌─────────┐    ┌─────────┐    ┌─────────│┐
    │ Core 0  │───►│ Core 1  │───►│  L3     ││
    └─────────┘    └─────────┘    │  Slice  ││
         ▲                        └────┬────┘│
         │                             │     │
    ┌────┴────┐    ┌─────────┐    ┌────▼────┐│
    │  System │◄───│ Core 3  │◄───│ Core 2  ││
    │  Agent  │    └─────────┘    └─────────┘│
    └─────────┘                              │
         │                                   │
         └───────────────────────────────────┘

Messages travel around ring
Latency depends on distance
```

### Mesh Interconnect

```
Mesh Interconnect (Intel Xeon Scalable):

    ┌────┐───┌────┐───┌────┐───┌────┐
    │Core│   │Core│   │Core│   │Core│
    └──┬─┘   └──┬─┘   └──┬─┘   └──┬─┘
       │        │        │        │
    ┌──┴─┐───┌──┴─┐───┌──┴─┐───┌──┴─┐
    │Core│   │Core│   │Core│   │Core│
    └──┬─┘   └──┬─┘   └──┬─┘   └──┬─┘
       │        │        │        │
    ┌──┴─┐───┌──┴─┐───┌──┴─┐───┌──┴─┐
    │Core│   │Core│   │Core│   │Core│
    └────┘   └────┘   └────┘   └────┘

Better scalability than ring
Multiple paths between nodes
Lower diameter for large core counts
```

---

## Simultaneous Multithreading (SMT)

### Concept

Execute multiple threads on single core by sharing resources.

```
SMT (Hyperthreading):

Physical Core:
┌────────────────────────────────────────────────────────┐
│                                                        │
│  Logical Thread 0        Logical Thread 1              │
│  ┌────────────┐          ┌────────────┐               │
│  │ Arch State │          │ Arch State │               │
│  │ (Registers)│          │ (Registers)│               │
│  └─────┬──────┘          └─────┬──────┘               │
│        │                       │                       │
│        └───────────┬───────────┘                       │
│                    │                                   │
│         ┌──────────▼──────────┐                       │
│         │  Shared Execution   │                       │
│         │     Resources       │                       │
│         │  (ALUs, Caches,     │                       │
│         │   Branch Pred.)     │                       │
│         └─────────────────────┘                       │
│                                                        │
└────────────────────────────────────────────────────────┘

One physical core appears as two logical processors
Utilizes idle resources when one thread stalls
```

### SMT Benefits

```
Without SMT (single thread):
┌────┬────┬────┬────┬────┬────┬────┬────┐
│Use │Idle│Use │Idle│Idle│Use │Idle│Use │  Thread 0
└────┴────┴────┴────┴────┴────┴────┴────┘
      (Memory stall)     (Branch miss)

With SMT (two threads):
┌────┬────┬────┬────┬────┬────┬────┬────┐
│Use │ T1 │Use │ T1 │ T1 │Use │ T1 │Use │  Thread 0
│ T1 │Use │ T1 │Use │Use │ T1 │Use │ T1 │  Thread 1
└────┴────┴────┴────┴────┴────┴────┴────┘

T1 executes when T0 stalls
Better resource utilization
Typical benefit: 20-30% throughput increase
```

### SMT vs Multicore

| Feature | SMT | Multicore |
|---------|-----|-----------|
| Hardware cost | Low (~5% area) | High (full core) |
| Performance gain | 20-30% | Up to 2× |
| Resource sharing | Full | Partial (L3, memory) |
| Thread isolation | Low | High |
| Power efficiency | Better | Good |

---

## Power Management

### Dynamic Voltage and Frequency Scaling (DVFS)

```
DVFS adjusts power based on workload:

High Performance:
┌────────────────────────────────────┐
│ Voltage: 1.2V  Frequency: 4.0 GHz │
│ Power: High    Performance: Max    │
└────────────────────────────────────┘

Balanced:
┌────────────────────────────────────┐
│ Voltage: 1.0V  Frequency: 3.0 GHz │
│ Power: Medium  Performance: Medium │
└────────────────────────────────────┘

Power Save:
┌────────────────────────────────────┐
│ Voltage: 0.8V  Frequency: 1.5 GHz │
│ Power: Low     Performance: Low    │
└────────────────────────────────────┘

P = C × V² × f
Reducing voltage significantly reduces power
```

### Turbo Boost

```
Intel Turbo Boost / AMD Precision Boost:

Normal operation (all cores active):
┌────┐ ┌────┐ ┌────┐ ┌────┐
│3.0 │ │3.0 │ │3.0 │ │3.0 │  GHz
│GHz │ │GHz │ │GHz │ │GHz │
└────┘ └────┘ └────┘ └────┘

Turbo (single core active):
┌────┐ ┌────┐ ┌────┐ ┌────┐
│4.5 │ │Idle│ │Idle│ │Idle│  GHz
│GHz │ │    │ │    │ │    │
└────┘ └────┘ └────┘ └────┘

Single-threaded workload gets higher frequency
Within thermal/power budget
```

### C-States (Power States)

| State | Description | Wake Latency |
|-------|-------------|--------------|
| C0 | Active | 0 |
| C1 | Halt (clock stopped) | ~1 μs |
| C3 | Sleep (caches flushed) | ~50 μs |
| C6 | Deep sleep (core off) | ~100 μs |

---

## Programming Multicore Systems

### Thread-Based Parallelism

```c
// POSIX threads example
void* worker(void* arg) {
    int id = *(int*)arg;
    // Do parallel work
    return NULL;
}

int main() {
    pthread_t threads[NUM_CORES];
    int ids[NUM_CORES];

    for (int i = 0; i < NUM_CORES; i++) {
        ids[i] = i;
        pthread_create(&threads[i], NULL, worker, &ids[i]);
    }

    for (int i = 0; i < NUM_CORES; i++) {
        pthread_join(threads[i], NULL);
    }
}
```

### OpenMP

```c
// OpenMP parallel for
#pragma omp parallel for num_threads(4)
for (int i = 0; i < N; i++) {
    C[i] = A[i] + B[i];
}

// Automatic work distribution across cores
// Compiler handles thread creation/synchronization
```

### Task Parallelism

```c
// Task-based parallelism
#pragma omp parallel
{
    #pragma omp single
    {
        #pragma omp task
        compute_A();

        #pragma omp task
        compute_B();

        #pragma omp taskwait  // Wait for both

        combine_results();
    }
}
```

---

## Performance Considerations

### Amdahl's Law

```
Speedup = 1 / ((1 - P) + P/N)

Where:
P = Parallelizable fraction
N = Number of cores

Example: 80% parallelizable, 4 cores
Speedup = 1 / (0.2 + 0.8/4) = 1 / 0.4 = 2.5×

Maximum speedup (N → ∞) = 1/(1-P) = 5×
```

### Gustafson's Law

```
Scaled Speedup = N + (1-N) × s

Where:
N = Number of cores
s = Serial fraction

Assumes problem size scales with cores
More optimistic than Amdahl's Law
```

### Memory Bound Workloads

```
Memory bandwidth per core decreases with core count:

4 cores sharing 50 GB/s = 12.5 GB/s per core
8 cores sharing 50 GB/s = 6.25 GB/s per core

Memory-bound applications may not scale well
```

---

## Modern Multicore Examples

### Intel Core i9-12900K (Alder Lake)

```
┌──────────────────────────────────────────────────┐
│ 8 Performance Cores (P-cores)                    │
│   - Golden Cove microarchitecture                │
│   - SMT enabled (16 threads)                     │
│   - Up to 5.2 GHz                                │
│                                                  │
│ 8 Efficient Cores (E-cores)                      │
│   - Gracemont microarchitecture                  │
│   - No SMT (8 threads)                           │
│   - Up to 3.9 GHz                                │
│                                                  │
│ Total: 16 cores, 24 threads                      │
│ L3 Cache: 30 MB shared                           │
│ TDP: 125W                                        │
└──────────────────────────────────────────────────┘
```

### AMD Ryzen 9 5950X

```
┌──────────────────────────────────────────────────┐
│ 16 Zen 3 Cores (Homogeneous)                     │
│   - All cores identical                          │
│   - SMT enabled (32 threads)                     │
│   - Up to 4.9 GHz                                │
│                                                  │
│ 2 CCX (Core Complex) of 8 cores each             │
│ L3 Cache: 64 MB (32 MB per CCX)                  │
│ TDP: 105W                                        │
└──────────────────────────────────────────────────┘
```

---

## Solved Examples

### Example 1: SMT Benefit

A core utilizes 60% of execution resources on average. With SMT adding second thread, estimate throughput increase.

**Solution:**
```
Single thread: 60% utilization

Second thread can use remaining 40%
But not all - assume 50% of idle can be used

Additional work = 40% × 50% = 20%

Throughput increase = 20/60 = 33%

(Real-world SMT typically 20-30% increase)
```

### Example 2: Power Scaling

Compare power of single 4 GHz core vs two 2.8 GHz cores.

**Solution:**
```
P = C × V² × f

Assume V scales with f (simplified):
V_4GHz = 1.0V, V_2.8GHz = 0.8V (approximate)

Single core:
P1 = C × 1.0² × 4 = 4C

Two cores:
P2 = 2 × C × 0.8² × 2.8 = 2 × C × 0.64 × 2.8 = 3.58C

Power savings = (4C - 3.58C) / 4C = 10.5%
But 2 × 2.8 = 5.6 GHz equivalent throughput (for parallel work)
```

### Example 3: Multicore Speedup

8-core processor, program 90% parallelizable.

**Solution:**
```
Amdahl's Law:
Speedup = 1 / ((1-0.9) + 0.9/8)
        = 1 / (0.1 + 0.1125)
        = 1 / 0.2125
        = 4.7×

Efficiency = 4.7 / 8 = 59%

10% serial portion limits speedup
```

---

## Practice Problems

1. Calculate speedup for 16-core processor with 95% parallelizable code.

2. Compare bandwidth per core for 4-core and 8-core chips sharing same memory.

3. Estimate power savings moving from 3.0 GHz single core to 2.0 GHz quad core (assume V proportional to f).

4. A program shows 3× speedup on 4 cores. What fraction is parallelizable?

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Multicore | Multiple cores on single die |
| Homogeneous | All cores identical |
| Heterogeneous | Different core types (big.LITTLE) |
| SMT | Multiple threads per core |
| DVFS | Dynamic voltage/frequency scaling |
| Turbo | Boost single-core frequency |

---

## Exam Tips

1. **Know Amdahl's Law** - limits parallel speedup

2. **SMT vs Multicore** - SMT shares more resources

3. **Power scaling** - P proportional to V²×f

4. **Heterogeneous** - different cores for different workloads

5. **Memory bandwidth** - shared resource, limits scaling

6. **Turbo Boost** - increases frequency within thermal limits

7. **C-states** - power saving modes with different wake latencies
