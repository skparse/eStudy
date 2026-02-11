---
title: "Array Processors"
lastUpdated: "2026-02-10"
---

# Array Processors

Array processors are parallel computing systems that use multiple processing elements (PEs) working simultaneously under the control of a single instruction stream. They implement the SIMD (Single Instruction, Multiple Data) paradigm.

---

## Introduction to Array Processors

### Definition

An **array processor** consists of multiple identical processing elements that execute the same instruction on different data simultaneously.

```
SIMD Architecture:

        ┌─────────────────────────────────────────────┐
        │            Control Unit                      │
        │     (Single Instruction Stream)              │
        └──────────────────┬──────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ▼               ▼               ▼
    ┌──────────┐    ┌──────────┐    ┌──────────┐
    │   PE 0   │    │   PE 1   │    │   PE 2   │  ... PE n-1
    │   +      │    │   +      │    │   +      │
    │ Local    │    │ Local    │    │ Local    │
    │ Memory   │    │ Memory   │    │ Memory   │
    └──────────┘    └──────────┘    └──────────┘
         │               │               │
      Data 0         Data 1         Data 2         (Multiple Data Streams)
```

### Array Processor vs Vector Processor

| Feature | Array Processor | Vector Processor |
|---------|-----------------|------------------|
| Architecture | Multiple PEs | Single pipelined unit |
| Parallelism | Spatial (many PEs) | Temporal (pipeline) |
| Memory | Distributed | Shared/centralized |
| Control | Broadcast | Sequential |
| Scalability | Add more PEs | Limited by pipeline |
| Examples | CM-2, MasPar | Cray, NEC SX |

---

## Processing Element (PE) Structure

### Basic PE Components

```
┌─────────────────────────────────────────────────────────┐
│                  Processing Element (PE)                │
│                                                         │
│  ┌─────────────┐       ┌─────────────┐                 │
│  │   Local     │       │    ALU      │                 │
│  │  Registers  │◄─────►│   (Add,     │                 │
│  │             │       │  Multiply,  │                 │
│  └──────┬──────┘       │  Logic)     │                 │
│         │              └──────┬──────┘                 │
│         │                     │                        │
│         ▼                     ▼                        │
│  ┌─────────────────────────────────────┐              │
│  │           Local Memory               │              │
│  │      (Data for this PE only)         │              │
│  └─────────────────────────────────────┘              │
│                     │                                  │
│                     ▼                                  │
│  ┌─────────────────────────────────────┐              │
│  │    Interconnection Network Port      │              │
│  └─────────────────────────────────────┘              │
└─────────────────────────────────────────────────────────┘
```

### PE Operations

All PEs execute the same instruction:
```
Instruction: ADD R1, R2

PE 0: R1_0 = R1_0 + R2_0
PE 1: R1_1 = R1_1 + R2_1
PE 2: R1_2 = R1_2 + R2_2
...
PE n-1: R1_(n-1) = R1_(n-1) + R2_(n-1)
```

### Conditional Execution

PEs can be selectively disabled using masks:
```
Instruction: IF (A[i] > 0) THEN B[i] = A[i] + C[i]

Mask register: [1, 0, 1, 1, 0, 1, ...]
               PE0 enabled, PE1 disabled, PE2 enabled, ...

Only enabled PEs execute the operation
```

---

## Interconnection Networks

### Importance

PEs need to communicate to:
- Share data between elements
- Perform reduction operations
- Rearrange data patterns

### Common Topologies

**1. Mesh (2D Grid):**
```
┌────┐   ┌────┐   ┌────┐   ┌────┐
│PE00│───│PE01│───│PE02│───│PE03│
└──┬─┘   └──┬─┘   └──┬─┘   └──┬─┘
   │        │        │        │
┌──┴─┐   ┌──┴─┐   ┌──┴─┐   ┌──┴─┐
│PE10│───│PE11│───│PE12│───│PE13│
└──┬─┘   └──┬─┘   └──┬─┘   └──┬─┘
   │        │        │        │
┌──┴─┐   ┌──┴─┐   ┌──┴─┐   ┌──┴─┐
│PE20│───│PE21│───│PE22│───│PE23│
└──┬─┘   └──┬─┘   └──┬─┘   └──┬─┘
   │        │        │        │
┌──┴─┐   ┌──┴─┐   ┌──┴─┐   ┌──┴─┐
│PE30│───│PE31│───│PE32│───│PE33│
└────┘   └────┘   └────┘   └────┘

4x4 Mesh: 16 PEs, 4 neighbors each (except edges)
Diameter = 2(sqrt(N)-1) for NxN mesh
```

**2. Hypercube:**
```
3D Hypercube (8 nodes):
        4─────────────5
       /│            /│
      / │           / │
     0──│──────────1  │
     │  6──────────│──7
     │ /           │ /
     │/            │/
     2─────────────3

Node i connected to nodes differing in 1 bit
Diameter = log2(N) = 3 for 8 nodes
```

**3. Linear Array (1D):**
```
┌────┐   ┌────┐   ┌────┐   ┌────┐   ┌────┐
│PE 0│───│PE 1│───│PE 2│───│PE 3│───│PE 4│
└────┘   └────┘   └────┘   └────┘   └────┘

Simple but high diameter (N-1)
```

**4. Ring:**
```
        PE 0
       /    \
    PE 7      PE 1
     │          │
    PE 6      PE 2
       \    /
     PE 5───PE 4
         \
          PE 3

Diameter = N/2
```

### Network Comparison

| Topology | Nodes | Degree | Diameter | Bisection Width |
|----------|-------|--------|----------|-----------------|
| Linear | N | 2 | N-1 | 1 |
| Ring | N | 2 | N/2 | 2 |
| 2D Mesh | N | 4 | 2(sqrt(N)-1) | sqrt(N) |
| Hypercube | N=2^k | k | k | N/2 |

---

## ILLIAC IV Architecture

### Historical Significance

ILLIAC IV (1972) was one of the first large-scale array processors.

```
ILLIAC IV Organization:
┌───────────────────────────────────────────────────────┐
│                   Control Unit (CU)                   │
│         (Broadcasts instructions to all PEs)          │
└───────────────────────────┬───────────────────────────┘
                            │
┌───────────────────────────┴───────────────────────────┐
│                    64 PEs in 8×8 Grid                 │
│   ┌────┬────┬────┬────┬────┬────┬────┬────┐         │
│   │PE 0│PE 1│PE 2│PE 3│PE 4│PE 5│PE 6│PE 7│         │
│   ├────┼────┼────┼────┼────┼────┼────┼────┤         │
│   │PE 8│PE 9│...                         │PE15│         │
│   ├────┼────┼────┼────┼────┼────┼────┼────┤         │
│   │... │                                  │         │
│   ...                                              │
│   │PE56│PE57│...                         │PE63│         │
│   └────┴────┴────┴────┴────┴────┴────┴────┘         │
└───────────────────────────────────────────────────────┘

Each PE: 64-bit floating point
         2KB local memory
         Connected to 4 neighbors
```

### Key Features

- 64 Processing Elements
- 8×8 mesh interconnection
- Each PE had its own memory (2KB)
- Single control unit broadcast instructions
- Peak performance: ~200 MFLOPS

---

## Connection Machine (CM-2)

### Architecture

```
Connection Machine CM-2 (1987):
- 65,536 bit-serial PEs
- 12-dimensional hypercube router
- Each PE: 1-bit ALU, 4KB memory

PE Array:
┌─────────────────────────────────────────┐
│ 65,536 simple 1-bit processors          │
│                                         │
│ Grouped into 2048 chips of 32 PEs each  │
│                                         │
│ Hypercube connects chip groups          │
└─────────────────────────────────────────┘

Data Parallel Operations:
- Same operation on all 65K data items
- Powerful for massively parallel algorithms
```

### Programming Model

```
Connection Machine FORTRAN example:

! Declare parallel arrays
REAL A(65536), B(65536), C(65536)

! All 65536 elements computed simultaneously
C = A + B    ! Single SIMD instruction

! Conditional operations with WHERE
WHERE (A > 0)
    B = A * 2
ELSEWHERE
    B = 0
END WHERE
```

---

## Associative Processors

### Concept

Associative (content-addressable) array processors search all data simultaneously.

```
Associative Memory:
┌─────────────────┬─────────────────────────┐
│   Key Field     │      Data Field         │
├─────────────────┼─────────────────────────┤
│    12345        │    Record A             │
│    23456        │    Record B             │
│    34567        │    Record C             │
│    12345        │    Record D             │
└─────────────────┴─────────────────────────┘

Search for key=12345:
All rows compared in parallel
Records A and D match simultaneously
```

### Operations

1. **Search:** Find all records matching criteria
2. **Read:** Return matching records
3. **Write:** Update matching records
4. **Extrema:** Find min/max in single operation

---

## Parallel Algorithms on Array Processors

### Vector Addition

```
A[0..N-1] + B[0..N-1] -> C[0..N-1]

With N PEs:
Each PE i computes: C[i] = A[i] + B[i]

Time complexity: O(1)
Speedup: N
```

### Parallel Reduction (Sum)

```
Sum of N elements with N PEs:

Step 1: PE pairs (0,1), (2,3), ... compute partial sums
Step 2: Results combined pairwise again
...
Step log2(N): Final sum

Example N=8:
Step 1: [a0+a1] [a2+a3] [a4+a5] [a6+a7]
Step 2: [a0+a1+a2+a3] [a4+a5+a6+a7]
Step 3: [a0+a1+a2+a3+a4+a5+a6+a7]

Time: O(log N)
```

### Matrix Multiplication

```
C = A × B (N×N matrices)

With N² PEs (one per C element):
Each PE(i,j) computes: C[i][j] = Σ A[i][k] * B[k][j]

Time: O(N) with proper data distribution
Or O(log N) with enough PEs and broadcast
```

### Data Routing Example

```
Transpose of 4×4 matrix on 4×4 mesh:

Original:          Transposed:
[0  1  2  3]      [0  4  8  12]
[4  5  6  7]  ->  [1  5  9  13]
[8  9  10 11]     [2  6  10 14]
[12 13 14 15]     [3  7  11 15]

Each PE sends data to transposed position
PE(i,j) sends to PE(j,i)
```

---

## GPUs as Modern Array Processors

### GPU Architecture

```
Modern GPU (SIMT - Single Instruction Multiple Thread):

┌─────────────────────────────────────────────────────────┐
│                         GPU                             │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐            │
│  │    SM 0   │ │    SM 1   │ │    SM 2   │ ... SM n   │
│  │ (Streaming│ │           │ │           │            │
│  │  Multipr) │ │           │ │           │            │
│  ├───────────┤ ├───────────┤ ├───────────┤            │
│  │ 32 CUDA   │ │ 32 CUDA   │ │ 32 CUDA   │            │
│  │  Cores    │ │  Cores    │ │  Cores    │            │
│  └───────────┘ └───────────┘ └───────────┘            │
│                                                        │
│  ┌────────────────────────────────────────────────┐   │
│  │              Global Memory (GDDR)               │   │
│  └────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘

Thousands of cores executing same instructions
on different data (SIMD-like behavior)
```

### CUDA Programming Example

```cuda
// GPU kernel: Vector addition
__global__ void vectorAdd(float *A, float *B, float *C, int N) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < N) {
        C[i] = A[i] + B[i];  // Each thread handles one element
    }
}

// Launch with 1024 threads per block
vectorAdd<<<(N+1023)/1024, 1024>>>(A, B, C, N);
```

---

## Solved Examples

### Example 1: Speedup Calculation

An array processor has 64 PEs. Computing sum of 1024 elements.

**Solution:**
```
Sequential time: 1024 additions

Parallel time (tree reduction):
- Distribute 1024/64 = 16 elements per PE
- Each PE sums 16 elements: 15 operations
- Tree reduction across 64 PEs: log2(64) = 6 steps

Total parallel time = 15 + 6 = 21 operations

Speedup = 1024 / 21 ≈ 48.8x
Efficiency = 48.8 / 64 ≈ 76%
```

### Example 2: Mesh Communication

Data at PE(0,0) needs to reach PE(3,3) in 4×4 mesh.

**Solution:**
```
Shortest path: 3 hops right + 3 hops down = 6 hops

Path: (0,0) -> (0,1) -> (0,2) -> (0,3) -> (1,3) -> (2,3) -> (3,3)

For N×N mesh:
Maximum distance = 2(N-1) = 2(4-1) = 6 hops
This is the mesh diameter
```

### Example 3: Hypercube Routing

Route message from node 0 to node 7 in 3D hypercube.

**Solution:**
```
Node 0: 000 (binary)
Node 7: 111 (binary)

Bits to flip: All 3

Routing (fix one bit at a time):
000 -> 001 (flip bit 0) -> Node 1
001 -> 011 (flip bit 1) -> Node 3
011 -> 111 (flip bit 2) -> Node 7

Path: 0 -> 1 -> 3 -> 7
Distance = 3 = log2(8) = dimension of hypercube
```

---

## Practice Problems

1. Calculate the time to sum 1 million numbers on a 1024-PE array processor using tree reduction.

2. Design the routing for broadcasting from PE(0,0) to all PEs in a 4×4 mesh.

3. Compare hypercube and mesh interconnects for 256 PEs in terms of diameter and degree.

4. Write pseudocode for parallel matrix-vector multiplication on an N-PE linear array.

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| SIMD | Single Instruction, Multiple Data |
| PE | Processing Element with local memory |
| Mesh | 2D grid interconnection |
| Hypercube | Log-distance connections |
| Masking | Selectively disable PEs |
| Reduction | Combine partial results (sum, max) |

---

## Exam Tips

1. **Know SIMD definition** - one instruction, multiple data streams

2. **Calculate mesh diameter** - 2(sqrt(N)-1) for N nodes

3. **Hypercube properties** - degree = dimension, diameter = dimension

4. **Tree reduction** - O(log N) time for N elements

5. **Efficiency = Speedup / Number of PEs** - measures utilization

6. **Masking enables conditionals** - disabled PEs don't execute

7. **GPUs are modern SIMD** - thousands of simple cores
