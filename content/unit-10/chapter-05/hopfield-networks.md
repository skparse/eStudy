---
title: "Hopfield Networks"
lastUpdated: "2024-02-10"
---

# Hopfield Networks

## Introduction

**Hopfield Networks** are recurrent neural networks that serve as **content-addressable memory** systems. Developed by John Hopfield in 1982, they can store patterns and retrieve them from partial or noisy inputs.

> **Key Concept**: Hopfield networks act as associative memory - given a partial pattern, they can recall the complete stored pattern.

## Architecture

### Network Structure

```
Fully Connected Recurrent Network:

        +-------+
        |  N1   |<--------+
        +---+---+         |
            |   \         |
     w12    |    \ w14    | w13
            v     \       |
        +-------+  \  +---+---+
        |  N2   |<--\-|  N3   |
        +---+---+    \+-------+
            |         \   ^
     w24    |          \  | w34
            v           \ |
        +-------+        \|
        |  N4   |<--------+
        +-------+

• Each neuron connected to every other neuron
• Symmetric weights: wij = wji
• No self-connections: wii = 0
• Binary states: si = {-1, +1} or {0, 1}
```

### Key Properties

| Property | Description |
|----------|-------------|
| **Fully Connected** | Every neuron connects to all others |
| **Symmetric Weights** | wij = wji (bidirectional) |
| **No Self-Loops** | wii = 0 |
| **Binary States** | Neurons have two states |
| **Asynchronous Updates** | One neuron updates at a time |

## Energy Function

### Concept

The Hopfield network has an associated **energy function** that always decreases (or stays same) during state updates, guaranteeing convergence.

```
Energy Function:

E = -1/2 * sum_i sum_j wij * si * sj - sum_i theta_i * si

Where:
  wij = weight between neurons i and j
  si, sj = states of neurons i and j
  theta_i = threshold/bias of neuron i

Simplified (without threshold):
E = -1/2 * sum_i sum_j wij * si * sj

Matrix form:
E = -1/2 * s^T * W * s
```

### Energy Landscape

```
Energy
  |
  |    *              *
  |   / \            / \
  |  /   \    *     /   \
  | /     \  / \   /     \
  |*       \/   \_/       *
  |    A          B
  +-------------------------> State Space

Points A and B are local minima (stable states)
These correspond to stored patterns!
```

## State Update Rule

### Asynchronous Update

```
For neuron i:

1. Calculate net input:
   net_i = sum_j (wij * sj) + theta_i

2. Apply threshold function:
   si(t+1) = { +1  if net_i > 0
             { -1  if net_i < 0
             { si(t) if net_i = 0

Algorithm: HOPFIELD-UPDATE
--------------------------
repeat until convergence:
    select random neuron i
    net_i = sum_j(wij * sj)
    if net_i > 0:
        si = +1
    else if net_i < 0:
        si = -1
    // else keep same
until no change in any neuron
```

### Energy Always Decreases

```
When neuron i changes from si to si':

Change in Energy:
delta_E = E_new - E_old
        = -net_i * (si' - si)

If net_i > 0 and si changes from -1 to +1:
   delta_E = -net_i * (1 - (-1)) = -2*net_i < 0

If net_i < 0 and si changes from +1 to -1:
   delta_E = -net_i * (-1 - 1) = 2*net_i < 0

Energy ALWAYS decreases or stays same!
This guarantees convergence to stable state.
```

## Learning Rule (Hebbian)

### Storing Patterns

```
Hebbian Learning Rule:
"Neurons that fire together, wire together"

For patterns p1, p2, ..., pm (each of length n):

Weight matrix:
wij = (1/n) * sum_k (pi^k * pj^k)  for i != j
wii = 0

Or in matrix form:
W = (1/n) * sum_k (p^k * (p^k)^T) - m*I

Where:
  pi^k = i-th component of pattern k
  m = number of patterns
  I = identity matrix (ensures wii = 0)
```

### Example: Storing Two Patterns

```
Store patterns: p1 = [+1, -1, +1, -1]
                p2 = [-1, -1, +1, +1]

Calculate weights:

w12 = (1/4) * (p1_1*p1_2 + p2_1*p2_2)
    = (1/4) * ((+1)*(-1) + (-1)*(-1))
    = (1/4) * (-1 + 1) = 0

w13 = (1/4) * ((+1)*(+1) + (-1)*(+1))
    = (1/4) * (1 - 1) = 0

w14 = (1/4) * ((+1)*(-1) + (-1)*(+1))
    = (1/4) * (-1 - 1) = -0.5

w23 = (1/4) * ((-1)*(+1) + (-1)*(+1))
    = (1/4) * (-1 - 1) = -0.5

w24 = (1/4) * ((-1)*(-1) + (-1)*(+1))
    = (1/4) * (1 - 1) = 0

w34 = (1/4) * ((+1)*(-1) + (+1)*(+1))
    = (1/4) * (-1 + 1) = 0

Weight Matrix W:
        N1    N2    N3    N4
   N1 [  0     0     0   -0.5 ]
   N2 [  0     0   -0.5    0  ]
   N3 [  0   -0.5    0     0  ]
   N4 [-0.5   0     0     0  ]
```

## Pattern Recall

### Retrieval Process

```
Given noisy/partial input, recall stored pattern:

Input:    [+1, -1, -1, -1]  (corrupted version of p1)
Target:   [+1, -1, +1, -1]  (stored pattern p1)

Step 1: Initialize s = [+1, -1, -1, -1]

Step 2: Update neurons iteratively

Update N3:
net_3 = w31*s1 + w32*s2 + w34*s4
      = 0*(+1) + (-0.5)*(-1) + 0*(-1)
      = 0.5 > 0
s3 = +1

New state: s = [+1, -1, +1, -1]

Step 3: Check all neurons - no more changes needed

Output: [+1, -1, +1, -1] = p1 (Correct recall!)
```

### Visualization of Recall

```
Pattern Space:

                    p1 [+1,-1,+1,-1]
                   /|
                  / |
                 /  |
    Noisy input *   |
    [+1,-1,-1,-1]   |
                    |
                    |
                    |
                    * p2 [-1,-1,+1,+1]

The network evolves from noisy input toward
the nearest stored pattern (attractor).
```

## Storage Capacity

### Maximum Patterns

```
Storage capacity of Hopfield network:

Maximum patterns m that can be reliably stored:

m_max = 0.138 * n

Where n = number of neurons

Example:
n = 100 neurons
m_max = 0.138 * 100 = 13.8 ~ 14 patterns

If more patterns stored:
- Spurious states appear
- Recall accuracy decreases
- Network may converge to wrong pattern
```

### Capacity Table

| Neurons (n) | Max Patterns (0.138n) |
|-------------|----------------------|
| 10 | ~1-2 |
| 50 | ~7 |
| 100 | ~14 |
| 500 | ~69 |
| 1000 | ~138 |

## Spurious States

### Problem of False Memories

```
Spurious states are stable states that don't correspond
to any stored pattern:

Stored patterns:        Spurious states:
+-------+-------+       +-------+
|  P1   |  P2   |       | -P1   |  (negative of P1)
+-------+-------+       +-------+
                        | Mix   |  (mixture of patterns)
                        +-------+

Types of spurious states:
1. Negatives: -p (if p is stored)
2. Mixtures: combinations of stored patterns
3. Spin glass states: random attractors
```

## Complete Example

### Storing and Recalling Letters

```
Store patterns representing letters T and L:

Pattern T (5x5 = 25 neurons):    Pattern L (5x5 = 25 neurons):
+---+---+---+---+---+            +---+---+---+---+---+
| 1 | 1 | 1 | 1 | 1 |            | 1 |-1 |-1 |-1 |-1 |
+---+---+---+---+---+            +---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |            | 1 |-1 |-1 |-1 |-1 |
+---+---+---+---+---+            +---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |            | 1 |-1 |-1 |-1 |-1 |
+---+---+---+---+---+            +---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |            | 1 |-1 |-1 |-1 |-1 |
+---+---+---+---+---+            +---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |            | 1 | 1 | 1 | 1 | 1 |
+---+---+---+---+---+            +---+---+---+---+---+

Step 1: Calculate weight matrix W (25x25)
        using Hebbian learning rule

Step 2: Present noisy T:
+---+---+---+---+---+
| 1 | 1 | 1 | 1 | 1 |
+---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |
+---+---+---+---+---+
|-1 |-1 |-1 |-1 |-1 |  <-- Corrupted row
+---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |
+---+---+---+---+---+
|-1 |-1 | 1 |-1 |-1 |
+---+---+---+---+---+

Step 3: Network iteratively updates until stable

Step 4: Output converges to clean T pattern!
```

## Applications

### Content-Addressable Memory

```
Traditional Memory vs Hopfield Memory:

Traditional (Address-based):
Address  -->  Memory  -->  Content
0x1234   -->  RAM     -->  "Data"

Hopfield (Content-based):
Partial Content  -->  Hopfield  -->  Full Content
"D_ta"           -->  Network   -->  "Data"
```

### Application Areas

| Application | Description |
|-------------|-------------|
| **Pattern Recognition** | Recall from noisy/partial input |
| **Optimization** | TSP, scheduling (with modifications) |
| **Image Restoration** | Reconstruct corrupted images |
| **Error Correction** | Decode noisy transmitted data |
| **Associative Memory** | Store and retrieve patterns |

## Continuous Hopfield Network

### Extension to Continuous Values

```
Standard Hopfield:         Continuous Hopfield:
si in {-1, +1}             si in [-1, +1] or [0, 1]

Dynamics:
dui/dt = -ui/tau + sum_j(wij * vj) + Ii

Output:
vi = tanh(ui/u0)  or  vi = sigmoid(ui)

Energy function:
E = -1/2 * sum_i sum_j wij*vi*vj
    - sum_i Ii*vi
    + (1/R) * sum_i integral(g^-1(v))dv
```

## Summary

| Concept | Description |
|---------|-------------|
| **Hopfield Network** | Recurrent network for associative memory |
| **Energy Function** | Always decreases, guarantees convergence |
| **Hebbian Learning** | Wij = sum of pattern correlations |
| **Attractor** | Stable state = stored pattern |
| **Capacity** | ~0.138n patterns for n neurons |
| **Spurious States** | False stable states (mixtures, negatives) |

## Key Formulas

```
Weight matrix (Hebbian):
wij = (1/n) * sum_k(pi^k * pj^k), wii = 0

Energy function:
E = -1/2 * sum_i sum_j wij*si*sj

State update:
si(t+1) = sign(sum_j wij*sj)

Energy change when si updates:
delta_E = -net_i * (si_new - si_old) <= 0

Storage capacity:
m_max = 0.138 * n
```

## Comparison with Other Networks

| Feature | Hopfield | Perceptron | SOM |
|---------|----------|------------|-----|
| Architecture | Recurrent | Feedforward | Competitive |
| Learning | Hebbian | Supervised | Unsupervised |
| Output | Binary | Binary/Continuous | Cluster |
| Application | Memory | Classification | Clustering |
| Convergence | Guaranteed | May not | Guaranteed |

## Exam Tips

1. **Energy function**: Must understand it always decreases during updates

2. **Hebbian rule**: Remember wij = sum of (pi * pj) for all patterns

3. **Capacity limit**: 0.138n is the magic number

4. **Spurious states**: Know they include negatives and mixtures of stored patterns

5. **Key difference from feedforward**: Hopfield is recurrent with symmetric weights

6. **Common calculations**:
   - Calculate weight matrix from patterns
   - Show energy decreases during update
   - Recall pattern from noisy input

## Practice Questions

1. **Calculate the weight matrix** for storing patterns [+1,+1,-1] and [-1,+1,+1] in a 3-neuron Hopfield network.

2. **Given the weight matrix**, show that starting from [+1,-1,-1], the network converges to the stored pattern [+1,+1,-1].

3. **Prove that energy decreases** when a neuron changes from -1 to +1 when its net input is positive.

4. **What is the maximum number** of patterns that can be stored in a 50-neuron Hopfield network?

5. **Explain spurious states** and why they occur. Give an example.

6. **Compare Hopfield networks** with feedforward neural networks in terms of architecture, learning, and applications.
