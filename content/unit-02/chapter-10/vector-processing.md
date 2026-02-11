---
title: "Vector Processing"
lastUpdated: "2026-02-10"
---

# Vector Processing

Vector processing is a technique that operates on multiple data elements simultaneously using a single instruction. It is fundamental to high-performance scientific computing.

---

## Introduction to Vector Processing

### Scalar vs Vector Processing

```
Scalar Processing (SISD):
One operation at a time

for (i = 0; i < N; i++) {
    C[i] = A[i] + B[i];
}

Loop executed N times sequentially

Vector Processing (SIMD):
Many operations simultaneously

C = A + B  (vector add)

All N elements processed in parallel
```

### Vector Notation

```
A = [a0, a1, a2, ..., an-1]  (vector of n elements)
B = [b0, b1, b2, ..., bn-1]
C = A + B = [a0+b0, a1+b1, a2+b2, ..., an-1+bn-1]
```

### Flynn's Classification

| Category | Data Stream | Instruction Stream | Example |
|----------|-------------|-------------------|---------|
| SISD | Single | Single | Traditional scalar CPU |
| SIMD | Multiple | Single | Vector processor, GPU |
| MISD | Single | Multiple | Rarely used |
| MIMD | Multiple | Multiple | Multiprocessor |

---

## Vector Processor Architecture

### Basic Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                    VECTOR PROCESSOR                             │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                 Vector Register File                     │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐         ┌──────┐           │   │
│  │  │  V0  │ │  V1  │ │  V2  │  . . .  │  V7  │           │   │
│  │  │64 elem│ │64 elem│ │64 elem│        │64 elem│          │   │
│  │  └──┬───┘ └──┬───┘ └──┬───┘         └──┬───┘           │   │
│  └─────┼────────┼────────┼────────────────┼────────────────┘   │
│        │        │        │                │                    │
│        └────────┴────────┴────────────────┘                    │
│                         │                                      │
│              ┌──────────┴──────────┐                           │
│              │                     │                           │
│        ┌─────▼─────┐         ┌─────▼─────┐                    │
│        │ Vector    │         │ Vector    │                    │
│        │ Functional│         │ Load/Store│                    │
│        │ Units     │         │ Unit      │                    │
│        └───────────┘         └─────┬─────┘                    │
│                                    │                           │
│                              ┌─────▼─────┐                    │
│                              │  Memory   │                    │
│                              │  System   │                    │
│                              └───────────┘                    │
└─────────────────────────────────────────────────────────────────┘
```

### Key Components

| Component | Description |
|-----------|-------------|
| Vector Registers | Hold vectors of data elements |
| Vector Functional Units | Pipelined ALUs for vector operations |
| Vector Load/Store Unit | Transfers vectors to/from memory |
| Scalar Unit | Handles scalar operations and control |

---

## Vector Registers

### Structure

```
Vector Register (V0):
┌────┬────┬────┬────┬────┬────┬────┬────┬─────┬────┐
│ E0 │ E1 │ E2 │ E3 │ E4 │ E5 │ E6 │ E7 │ ... │E63 │
└────┴────┴────┴────┴────┴────┴────┴────┴─────┴────┘
  │    │    │    │    │    │    │    │        │
  └────┴────┴────┴────┴────┴────┴────┴────────┘
                 64 elements
                 (each 64 bits)

Total: 64 elements × 64 bits = 512 bytes per register
```

### Vector Length Register (VLR)

Controls how many elements to process:

```
VLR = 50

Vector operation processes elements 0 to 49 only.

Useful when array size < vector register size
```

### Vector Mask Register

Selectively enables/disables elements:

```
Mask = [1,1,0,1,0,1,1,1,...]

V1 = V2 + V3 (with mask)

Only elements where mask=1 are computed
```

---

## Vector Instructions

### Instruction Types

**Vector-Vector Operations:**
```
ADDV V1, V2, V3    ; V1[i] = V2[i] + V3[i], for all i
SUBV V1, V2, V3    ; V1[i] = V2[i] - V3[i]
MULV V1, V2, V3    ; V1[i] = V2[i] * V3[i]
```

**Vector-Scalar Operations:**
```
ADDS V1, V2, R1    ; V1[i] = V2[i] + R1, for all i
MULS V1, V2, R1    ; V1[i] = V2[i] * R1
```

**Vector Memory Operations:**
```
LV V1, R1          ; Load vector from memory[R1]
SV R1, V1          ; Store vector to memory[R1]
```

**Vector Reduction:**
```
SUM V1 -> R1       ; R1 = sum of all elements in V1
MAX V1 -> R1       ; R1 = maximum element in V1
```

### Example: DAXPY Operation

DAXPY: Y = a*X + Y (Double precision A*X Plus Y)

```
Scalar code:
for (i = 0; i < N; i++) {
    Y[i] = a * X[i] + Y[i];
}

Vector code:
LV    V1, Rx       ; Load X vector
LV    V2, Ry       ; Load Y vector
MULS  V3, V1, Ra   ; V3 = a * X
ADDV  V2, V2, V3   ; Y = Y + a*X
SV    Ry, V2       ; Store Y vector
```

---

## Vector Execution Pipeline

### Pipelined Functional Units

```
Vector Add Pipeline (6 stages):
┌────┬────┬────┬────┬────┬────┐
│ S1 │ S2 │ S3 │ S4 │ S5 │ S6 │
└────┴────┴────┴────┴────┴────┘

Processing 8 elements:
Time:     1    2    3    4    5    6    7    8    9   10   11
     ────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───
E0       │ S1 │ S2 │ S3 │ S4 │ S5 │ S6 │    │    │    │    │
     ────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───
E1            │ S1 │ S2 │ S3 │ S4 │ S5 │ S6 │    │    │    │
     ────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───
E2                 │ S1 │ S2 │ S3 │ S4 │ S5 │ S6 │    │    │
     ────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───
...
     ────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───
E7                                          │ S1 │ S2 │...│ S6

Total cycles = Pipeline depth + (n-1) = 6 + 7 = 13 cycles
```

### Startup Time and Throughput

```
Startup time: Time to produce first result = pipeline depth
Steady-state: One result per cycle after startup

For vector of length n:
Total time = Startup + (n-1) cycles

Throughput = n / (Startup + n - 1)

As n -> infinity: Throughput -> 1 element/cycle
```

---

## Chaining

### Concept

Forward results directly from one vector operation to another without waiting for completion.

```
Without Chaining:
MULV V2, V1, V3    ; Must complete entirely
ADDV V4, V2, V5    ; Then start this

With Chaining:
MULV V2, V1, V3    ; E0 result available at cycle 6
ADDV V4, V2, V5    ; E0 can start at cycle 7!

Results flow directly from MULV pipeline to ADDV pipeline
```

### Chaining Diagram

```
Time:   1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20
MULV:  [=========================]
       E0 ░░░░░░result
       E1  ░░░░░░result
       E2   ░░░░░░result
       ...

ADDV:              [=====================]
                   E0 uses MULV E0 result immediately
                      E1 uses MULV E1 result
                         E2 uses MULV E2 result

Without chaining: 13 + 13 = 26 cycles for n=8
With chaining: 13 + 7 = 20 cycles (saved 6 cycles = startup of second op)
```

### Chaining Requirements

1. No structural hazard (separate functional units)
2. Results produced in order consumed
3. Hardware support for bypassing

---

## Memory Access Patterns

### Unit Stride Access

```
Consecutive memory locations:
A[0], A[1], A[2], A[3], ...

Memory layout:
┌──────┬──────┬──────┬──────┬──────┬──────┐
│ A[0] │ A[1] │ A[2] │ A[3] │ A[4] │ A[5] │
└──────┴──────┴──────┴──────┴──────┴──────┘
 addr0  addr1  addr2  ...

Stride = 1 element size
Most efficient access pattern
```

### Non-Unit Stride Access

```
Every nth element:
A[0], A[n], A[2n], A[3n], ...

Example: Accessing column of a matrix stored row-major:
Matrix (4x4):    Memory layout:
┌─┬─┬─┬─┐       [R0C0][R0C1][R0C2][R0C3][R1C0][R1C1]...
│a│b│c│d│
├─┼─┼─┼─┤       Column 0: [R0C0], [R1C0], [R2C0], [R3C0]
│e│f│g│h│       Stride = 4 (row length)
├─┼─┼─┼─┤
│i│j│k│l│
├─┼─┼─┼─┤
│m│n│o│p│
└─┴─┴─┴─┘
```

### Gather/Scatter Operations

```
Non-contiguous elements using index vector:

Index Vector I = [2, 5, 0, 8, 3]
Data Array A = [a0, a1, a2, a3, a4, a5, a6, a7, a8, a9]

GATHER V1, A, I:
V1 = [a2, a5, a0, a8, a3]

SCATTER A, I, V2:
Places V2 elements at positions specified by I
```

### Memory Banks for Parallel Access

```
8 Memory Banks:
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│Bank 0│ │Bank 1│ │Bank 2│ │Bank 3│ │Bank 4│ │Bank 5│ │Bank 6│ │Bank 7│
├──────┤ ├──────┤ ├──────┤ ├──────┤ ├──────┤ ├──────┤ ├──────┤ ├──────┤
│ A[0] │ │ A[1] │ │ A[2] │ │ A[3] │ │ A[4] │ │ A[5] │ │ A[6] │ │ A[7] │
│ A[8] │ │ A[9] │ │ A[10]│ │ A[11]│ │ A[12]│ │ A[13]│ │ A[14]│ │ A[15]│
└──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘

Unit stride: All 8 banks accessed in parallel = 8 elements/cycle
```

---

## Vector Performance Metrics

### Speedup over Scalar

```
Vector Speedup = Scalar Time / Vector Time

For n elements, k pipeline stages:
Scalar time = n * k cycles (sequential)
Vector time = k + (n-1) cycles (pipelined)

Speedup = (n * k) / (k + n - 1)

As n -> infinity: Speedup -> k (pipeline depth)
```

### Amdahl's Law for Vector

```
Speedup = 1 / ((1 - f) + f/s)

Where:
f = fraction vectorizable
s = vector speedup

Example:
90% vectorizable, vector 10x faster:
Speedup = 1 / (0.1 + 0.9/10) = 1/0.19 = 5.26x

Not 10x because of non-vectorizable portion!
```

### Performance Metrics

| Metric | Formula | Description |
|--------|---------|-------------|
| R_infinity | Peak rate | Rate for infinite vector length |
| n_1/2 | Half-performance length | Vector length for 50% peak |
| n_v | Break-even length | Length where vector beats scalar |

---

## Strip Mining

### Concept

Processing vectors longer than register size by breaking into strips.

```
Vector length N = 250
Register size M = 64

Strip 1: Elements 0-63
Strip 2: Elements 64-127
Strip 3: Elements 128-191
Strip 4: Elements 192-249 (58 elements)
```

### Strip Mining Code

```
// Process vector A[N] in strips
low = 0;
VL = (N mod MVL);        // First strip may be shorter
if (VL == 0) VL = MVL;

for (j = 0; j < N; j += VL) {
    // Vector operation on A[low:low+VL-1]
    LV    V1, A+low
    ADDVS V1, V1, scalar
    SV    A+low, V1

    low = low + VL;
    VL = MVL;            // Remaining strips full length
}
```

---

## Solved Examples

### Example 1: Vector Execution Time

Calculate time for ADDV V1, V2, V3 with:
- Vector length = 64
- Pipeline stages = 4
- One element per cycle throughput

**Solution:**
```
Time = Pipeline startup + (n-1)
     = 4 + (64-1)
     = 4 + 63
     = 67 cycles

For scalar: 64 * 4 = 256 cycles
Speedup = 256 / 67 = 3.82x
```

### Example 2: Chaining Benefit

Two vector operations in sequence:
- MULV: 6 pipeline stages
- ADDV: 4 pipeline stages
- Vector length = 64

**Solution:**
```
Without chaining:
MULV time = 6 + 63 = 69 cycles
ADDV time = 4 + 63 = 67 cycles
Total = 69 + 67 = 136 cycles

With chaining:
MULV starts at cycle 1, first result at cycle 6
ADDV starts at cycle 7 (uses first MULV result)
ADDV completes at cycle 7 + 4 + 63 = 74 cycles

Total = 74 cycles (chained)
Savings = 136 - 74 = 62 cycles
```

### Example 3: Memory Bank Conflict

8 memory banks, stride of 4, vector length 16

**Solution:**
```
Banks accessed for elements 0-15 with stride 4:
E0: addr 0  -> Bank 0 mod 8 = 0
E1: addr 4  -> Bank 4 mod 8 = 4
E2: addr 8  -> Bank 0 mod 8 = 0  <- Conflict with E0!
E3: addr 12 -> Bank 4 mod 8 = 4  <- Conflict with E1!
...

Pattern repeats every 2 elements
Only 2 banks used: Banks 0 and 4
Effective bandwidth = 2/8 = 25% of peak

GCD(stride, banks) = GCD(4, 8) = 4
Conflict every 8/4 = 2 elements
```

---

## Practice Problems

1. A vector processor has 64-element registers and 8-stage pipeline. Calculate time for adding two 200-element vectors using strip mining.

2. Compare execution time for A = B + C * D (element-wise) with and without chaining. Multiply pipeline = 5 stages, Add = 3 stages, n = 32.

3. A program is 70% vectorizable with vector speedup of 8x. What is overall speedup?

4. Design memory bank configuration to avoid conflicts for stride-2 access with 64-element vectors.

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Vector Instruction | Single instruction operates on multiple data |
| Vector Register | Holds multiple data elements |
| Chaining | Forward results between vector operations |
| Strip Mining | Process long vectors in register-sized chunks |
| Stride | Distance between successive elements |

---

## Exam Tips

1. **Know the speedup formula:** (n*k)/(k+n-1) for pipeline

2. **Chaining saves startup time** of dependent operations

3. **Memory banks** must be coprime with stride for conflict-free access

4. **Strip mining** handles vectors longer than register size

5. **Amdahl's law** limits vector speedup based on vectorizable fraction

6. **Vector length register** controls how many elements to process
