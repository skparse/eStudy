---
title: Parallel Algorithms
lastUpdated: 2024-01-15
---

# Parallel Algorithms

## Introduction

**Parallel algorithms** are designed to execute multiple computations simultaneously using multiple processors. They exploit parallelism to solve problems faster than sequential algorithms.

```
Sequential:     P1 -> P2 -> P3 -> P4 -> Done
                Time = 4 units

Parallel (4 processors):
                P1 --|
                P2 --|--> Done
                P3 --|
                P4 --|
                Time = 1 unit

Ideal speedup = 4x
```

## PRAM Model (Parallel Random Access Machine)

### Definition

The **PRAM** (Parallel Random Access Machine) is a theoretical model for parallel computation.

```
PRAM Components:
1. p processors (P_0, P_1, ..., P_{p-1})
2. Shared memory (accessible by all processors)
3. Synchronous operation (all processors execute in lockstep)

     P_0   P_1   P_2   ...   P_{p-1}
      |     |     |           |
      +--+--+--+--+--+--+--+--+
      |     Shared Memory     |
      +-----------------------+
```

### Memory Access Variants

```
1. EREW (Exclusive Read, Exclusive Write):
   - No two processors can read/write same cell simultaneously
   - Most restrictive

2. CREW (Concurrent Read, Exclusive Write):
   - Multiple processors can read same cell
   - Only one can write to a cell
   - Most common model

3. CRCW (Concurrent Read, Concurrent Write):
   - Multiple processors can read/write same cell
   - Need conflict resolution for writes:
     a) Common: All must write same value
     b) Arbitrary: One write succeeds arbitrarily
     c) Priority: Lowest ID processor wins
   - Most powerful
```

## Performance Metrics

### Speedup

```
Speedup S(n, p) = T_sequential(n) / T_parallel(n, p)

Linear speedup: S = p (ideal)
Superlinear: S > p (rare, due to cache effects)
Sublinear: S < p (typical due to overhead)
```

### Efficiency

```
Efficiency E(n, p) = S(n, p) / p = T_sequential / (p * T_parallel)

E = 1: Perfect efficiency (100%)
E < 1: Some processors idle or communication overhead

Work = p * T_parallel
Efficiency = T_sequential / Work
```

### Work-Optimal Algorithm

```
An algorithm is work-optimal if:
Work = p * T_parallel = O(T_sequential)

Example:
Sequential: O(n log n)
Parallel: O(log n) time with O(n) processors
Work = n * log n = O(n log n) ✓ Work-optimal
```

### Brent's Theorem

```
If a parallel algorithm has:
- Depth d (parallel time with unlimited processors)
- Work w (total operations)

Then with p processors:
T_parallel <= w/p + d

This bounds parallel time based on work and depth.
```

## Parallel Prefix (Scan) Algorithm

### Problem

Given n elements, compute all prefix sums simultaneously.

```
Input:  [a_0, a_1, a_2, ..., a_{n-1}]
Output: [a_0, a_0+a_1, a_0+a_1+a_2, ...]

Example:
Input:  [3, 1, 4, 1, 5, 9, 2, 6]
Output: [3, 4, 8, 9, 14, 23, 25, 31]
```

### Algorithm

```
ALGORITHM ParallelPrefix(A, n, p)
    // Phase 1: Up-sweep (reduce)
    FOR d = 0 TO log(n) - 1 DO
        PARALLEL FOR i = 0 TO n - 1 BY 2^(d+1) DO
            A[i + 2^(d+1) - 1] += A[i + 2^d - 1]
        END PARALLEL FOR
    END FOR

    // Store total, set last to 0
    total = A[n-1]
    A[n-1] = 0

    // Phase 2: Down-sweep
    FOR d = log(n) - 1 DOWNTO 0 DO
        PARALLEL FOR i = 0 TO n - 1 BY 2^(d+1) DO
            temp = A[i + 2^d - 1]
            A[i + 2^d - 1] = A[i + 2^(d+1) - 1]
            A[i + 2^(d+1) - 1] += temp
        END PARALLEL FOR
    END FOR

    RETURN A
END

Time: O(log n)
Work: O(n)
Work-optimal: Yes
```

### Visual Example (n = 8)

```
Initial: [3, 1, 4, 1, 5, 9, 2, 6]

Up-sweep:
Level 0: [3, 4, 4, 5, 5, 14, 2, 8]
Level 1: [3, 4, 4, 9, 5, 14, 2, 22]
Level 2: [3, 4, 4, 9, 5, 14, 2, 31]

Set last to 0: [3, 4, 4, 9, 5, 14, 2, 0]

Down-sweep:
Level 2: [3, 4, 4, 0, 5, 14, 2, 9]
Level 1: [3, 4, 4, 0, 5, 9, 2, 23]
Level 0: [3, 0, 4, 4, 5, 9, 2, 23]

Exclusive prefix: [0, 3, 4, 8, 9, 14, 23, 25]
Add original for inclusive: [3, 4, 8, 9, 14, 23, 25, 31]
```

## Parallel Sorting

### Parallel Merge Sort

```
ALGORITHM ParallelMergeSort(A, lo, hi)
    IF lo >= hi THEN RETURN

    mid = (lo + hi) / 2

    // Recursive calls in parallel
    PARALLEL DO
        ParallelMergeSort(A, lo, mid)
        ParallelMergeSort(A, mid+1, hi)
    END PARALLEL

    // Merge (can also be parallelized)
    ParallelMerge(A, lo, mid, hi)
END

Time: O(log^2 n) with O(n) processors
Work: O(n log n)
```

### Bitonic Sort

```
Bitonic sequence: First increasing, then decreasing (or vice versa)
Example: [1, 3, 5, 7, 6, 4, 2] is bitonic

Bitonic merge: Compare-exchange pairs to produce sorted output

ALGORITHM BitonicSort(A, n)
    // Build bitonic sequence then merge
    FOR k = 2 TO n BY doubling DO
        FOR j = k/2 DOWNTO 1 BY halving DO
            PARALLEL FOR i = 0 TO n-1 DO
                partner = i XOR j
                IF partner > i THEN
                    IF (i AND k) == 0 THEN
                        // Ascending
                        IF A[i] > A[partner] THEN
                            SWAP(A[i], A[partner])
                        END IF
                    ELSE
                        // Descending
                        IF A[i] < A[partner] THEN
                            SWAP(A[i], A[partner])
                        END IF
                    END IF
                END IF
            END PARALLEL FOR
        END FOR
    END FOR
END

Time: O(log^2 n)
Processors: O(n)
Work: O(n log^2 n) - not work-optimal
```

### Sorting Network Comparison

| Algorithm | Time | Processors | Work | Work-Optimal |
|-----------|------|------------|------|--------------|
| Bitonic Sort | O(log^2 n) | O(n) | O(n log^2 n) | No |
| Odd-Even Merge | O(log^2 n) | O(n) | O(n log^2 n) | No |
| AKS Network | O(log n) | O(n) | O(n log n) | Yes |
| Parallel Merge Sort | O(log^2 n) | O(n) | O(n log n) | Yes |

## Parallel Search

### Parallel Binary Search (CREW)

```
ALGORITHM ParallelBinarySearch(A, n, key, p)
    // Divide array among p processors
    chunk_size = n / p

    PARALLEL FOR i = 0 TO p-1 DO
        lo = i * chunk_size
        hi = min((i+1) * chunk_size - 1, n-1)

        // Sequential binary search in chunk
        found[i] = BinarySearch(A, lo, hi, key)
    END PARALLEL FOR

    // Combine results
    RETURN any found[i] that succeeded
END

Time: O(log(n/p))
Processors: p
```

## Parallel Graph Algorithms

### Parallel BFS

```
ALGORITHM ParallelBFS(G, source)
    level[source] = 0
    frontier = {source}

    WHILE frontier not empty DO
        // Process all frontier vertices in parallel
        next_frontier = empty set

        PARALLEL FOR each v in frontier DO
            FOR each neighbor u of v DO
                IF level[u] == undefined THEN
                    level[u] = level[v] + 1
                    ADD u to next_frontier
                END IF
            END FOR
        END PARALLEL FOR

        frontier = next_frontier
    END WHILE

    RETURN level
END

Time: O(D) where D = diameter of graph
Work: O(V + E)
```

### Parallel Connected Components

```
ALGORITHM ParallelConnectedComponents(G)
    // Initialize each vertex as its own component
    PARALLEL FOR each v DO
        component[v] = v
    END PARALLEL FOR

    changed = TRUE
    WHILE changed DO
        changed = FALSE

        // Hook step: Connect components
        PARALLEL FOR each edge (u, v) DO
            cu = component[u]
            cv = component[v]
            IF cu < cv THEN
                IF component[cv] == cv THEN
                    component[cv] = cu
                    changed = TRUE
                END IF
            END IF
        END PARALLEL FOR

        // Compress step: Path compression
        PARALLEL FOR each v DO
            WHILE component[v] != component[component[v]] DO
                component[v] = component[component[v]]
            END WHILE
        END PARALLEL FOR
    END WHILE

    RETURN component
END

Time: O(log n) expected
```

## Analysis Examples

### Finding Maximum in Parallel

```
Sequential: O(n)

Parallel (tournament approach):
Round 1: n/2 comparisons -> n/2 survivors
Round 2: n/4 comparisons -> n/4 survivors
...
Round log(n): 1 comparison -> 1 survivor (max)

Time: O(log n)
Processors: O(n)
Work: O(n) - work-optimal!

         [max]
          / \
       [a]   [b]
      / \   / \
    [.]  [.] [.] [.]
   / \ / \ / \ / \
  [input elements]
```

### Matrix Multiplication

```
Sequential C = A * B: O(n^3)

Naive parallel:
- Each C[i][j] computed independently
- C[i][j] = sum of n products

Processors: n^2 (one per output element)
Time per element: O(n) for dot product
Total time: O(n)

With n^3 processors (one per multiplication):
Time: O(log n) using parallel sum
Work: O(n^3) - work-optimal
```

## Important Points

> **PRAM is theoretical model for parallel algorithms**

> **CREW allows concurrent reads, exclusive writes**

> **Speedup = Sequential Time / Parallel Time**

> **Work-optimal: Total work = O(Sequential time)**

> **Parallel prefix: O(log n) time, O(n) work**

> **Bitonic sort: O(log^2 n) time but not work-optimal**

## Amdahl's Law

```
Speedup is limited by sequential portion of code:

S = 1 / (s + (1-s)/p)

where:
s = fraction of code that is sequential
p = number of processors

Example: If 10% is sequential (s = 0.1):
- With 10 processors: S = 1/(0.1 + 0.09) = 5.26x
- With 100 processors: S = 1/(0.1 + 0.009) = 9.17x
- With infinite processors: S = 1/0.1 = 10x (upper limit!)
```

## Previous Year Questions

> **UGC-NET June 2023**: What is the time complexity of parallel prefix sum with n processors?
>
> **Solution**: **O(log n)**. The algorithm has log n levels, each taking constant time with n processors.

> **UGC-NET Dec 2022**: Define speedup and efficiency in parallel computing.
>
> **Solution**: **Speedup** = T_sequential / T_parallel (how much faster). **Efficiency** = Speedup / p (utilization of processors, ideal = 1).

> **UGC-NET June 2022**: What is Amdahl's Law?
>
> **Solution**: Amdahl's Law states that speedup is limited by the sequential portion: **S = 1/(s + (1-s)/p)**. Even with infinite processors, speedup is bounded by 1/s.

> **UGC-NET Dec 2021**: What is the difference between CREW and CRCW PRAM models?
>
> **Solution**: **CREW** allows concurrent reads but exclusive writes. **CRCW** allows both concurrent reads and concurrent writes (with conflict resolution rules).

---

*Add your own notes below:*
