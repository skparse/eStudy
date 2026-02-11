---
title: "Self Organizing Maps"
lastUpdated: "2024-02-10"
---

# Self Organizing Maps (SOM)

## Introduction

**Self-Organizing Maps (SOMs)**, also known as **Kohonen Networks**, are a type of unsupervised neural network that produces a low-dimensional (typically 2D) representation of high-dimensional input data while preserving the topological properties of the input space.

> **Key Insight**: SOMs perform both dimensionality reduction and clustering simultaneously, making them ideal for data visualization and exploration.

## Architecture

### Network Structure

```
Input Layer                    Output Layer (2D Grid)
                               +---+---+---+---+---+
   x1 ─────────────────────────│   │   │   │   │   │
                               +---+---+---+---+---+
   x2 ─────────────────────────│   │   │   │ W │   │
                               +---+---+---+---+---+
   x3 ─────────────────────────│   │   │   │   │   │
                               +---+---+---+---+---+
   ...                         │   │   │   │   │   │
                               +---+---+---+---+---+
   xn ─────────────────────────│   │   │   │   │   │
                               +---+---+---+---+---+

Each output neuron has a weight vector W = [w1, w2, ..., wn]
matching the input dimension.
```

### Key Components

| Component | Description |
|-----------|-------------|
| **Input Layer** | Receives n-dimensional input vectors |
| **Output Layer** | 2D grid of neurons (competitive layer) |
| **Weight Vectors** | Each neuron has a weight vector of same dimension as input |
| **Neighborhood** | Defines which neurons are affected during learning |

## Competitive Learning

### Winner-Take-All

```
For input x = [x1, x2, ..., xn]:

1. Calculate distance from x to each neuron's weight vector:

   di = ||x - wi|| = sqrt(sum((xj - wij)^2))

2. Find the Best Matching Unit (BMU):

   BMU = argmin(di)
         i

   The neuron with the smallest distance wins!

Example:
Input: x = [0.8, 0.6]

Neuron 1: w1 = [0.2, 0.3]  d1 = sqrt((0.8-0.2)^2 + (0.6-0.3)^2) = 0.67
Neuron 2: w2 = [0.7, 0.5]  d2 = sqrt((0.8-0.7)^2 + (0.6-0.5)^2) = 0.14  <-- BMU
Neuron 3: w3 = [0.1, 0.9]  d3 = sqrt((0.8-0.1)^2 + (0.6-0.9)^2) = 0.76
```

### Neighborhood Function

```
Neighborhood around BMU (index c):

              +---+---+---+---+---+
              | 2 | 2 | 2 | 2 | 2 |    Numbers indicate
              +---+---+---+---+---+    neighborhood distance
              | 2 | 1 | 1 | 1 | 2 |    from BMU
              +---+---+---+---+---+
              | 2 | 1 |BMU| 1 | 2 |
              +---+---+---+---+---+
              | 2 | 1 | 1 | 1 | 2 |
              +---+---+---+---+---+
              | 2 | 2 | 2 | 2 | 2 |
              +---+---+---+---+---+

Common Neighborhood Functions:

1. Gaussian:
   h(i,c) = exp(-||ri - rc||^2 / (2*sigma^2))

   Where ri, rc are positions of neurons i and c on the grid

2. Bubble (Step):
   h(i,c) = { 1  if ||ri - rc|| <= sigma
            { 0  otherwise

3. Mexican Hat:
   h(i,c) = (1 - d^2/sigma^2) * exp(-d^2/(2*sigma^2))
```

## Learning Algorithm

### SOM Training Algorithm

```
Algorithm: SELF-ORGANIZING-MAP-TRAINING

Input: Training data X, grid size M x N, max_iterations T
Output: Trained weight vectors W

1. Initialize weights randomly (or from input samples)
   For each neuron i:
       wi = random vector in input space

2. Set initial learning rate alpha0 (e.g., 0.1)
   Set initial neighborhood radius sigma0 (e.g., max(M,N)/2)

3. For t = 1 to T:

   a. Select random input vector x from X

   b. Find BMU (Best Matching Unit):
      c = argmin ||x - wi||
          i

   c. Update learning rate (decay):
      alpha(t) = alpha0 * exp(-t / T)

   d. Update neighborhood radius (shrink):
      sigma(t) = sigma0 * exp(-t / T)

   e. Update weights for all neurons:
      For each neuron i:
          h(i,c,t) = exp(-||ri - rc||^2 / (2*sigma(t)^2))
          wi(t+1) = wi(t) + alpha(t) * h(i,c,t) * (x - wi(t))

4. Return W
```

### Weight Update Visualization

```
Before Update:           After Update:

    Input x              Input x
       *                    *
      /                    /|
     /                    / |
    /                    /  |
   BMU                BMU moves toward x
    *                    *

The BMU and its neighbors move toward the input vector.
Closer neighbors move more than distant ones.
```

### Learning Rate and Neighborhood Decay

```
Learning Rate over Time:        Neighborhood Radius over Time:

alpha                           sigma
  |*                             |*
  | *                            | *
  |  *                           |  *
  |   **                         |   **
  |     ***                      |     ***
  |        *****                 |        *****
  |             ******           |             ******
  +-------------------> t        +-------------------> t

Both decrease exponentially:
- alpha(t) = alpha0 * exp(-t/tau1)
- sigma(t) = sigma0 * exp(-t/tau2)
```

## Numerical Example

### Training Step by Step

```
Grid: 3x3, Input dimension: 2
Initial weights (random):

        Col 0      Col 1      Col 2
Row 0  [0.2,0.8]  [0.5,0.7]  [0.9,0.6]
Row 1  [0.3,0.4]  [0.4,0.5]  [0.7,0.3]
Row 2  [0.1,0.1]  [0.6,0.2]  [0.8,0.1]

Input: x = [0.6, 0.4]
Learning rate: alpha = 0.5
Neighborhood radius: sigma = 1

Step 1: Find BMU
-----------------
Calculate distances:
(0,0): sqrt((0.6-0.2)^2 + (0.4-0.8)^2) = 0.566
(0,1): sqrt((0.6-0.5)^2 + (0.4-0.7)^2) = 0.316
(0,2): sqrt((0.6-0.9)^2 + (0.4-0.6)^2) = 0.361
(1,0): sqrt((0.6-0.3)^2 + (0.4-0.4)^2) = 0.300
(1,1): sqrt((0.6-0.4)^2 + (0.4-0.5)^2) = 0.224  <-- BMU
(1,2): sqrt((0.6-0.7)^2 + (0.4-0.3)^2) = 0.141
(2,0): sqrt((0.6-0.1)^2 + (0.4-0.1)^2) = 0.583
(2,1): sqrt((0.6-0.6)^2 + (0.4-0.2)^2) = 0.200
(2,2): sqrt((0.6-0.8)^2 + (0.4-0.1)^2) = 0.361

BMU is at position (1,1)

Step 2: Calculate Neighborhood Values
--------------------------------------
Grid distances from BMU (1,1):

     +-------+-------+-------+
     |sqrt(2)|   1   |sqrt(2)|
     +-------+-------+-------+
     |   1   |  BMU  |   1   |
     +-------+-------+-------+
     |sqrt(2)|   1   |sqrt(2)|
     +-------+-------+-------+

h(i,c) = exp(-d^2 / (2*1^2)):
h(0,0) = exp(-2/2) = 0.368
h(0,1) = exp(-1/2) = 0.607
h(0,2) = exp(-2/2) = 0.368
h(1,0) = exp(-1/2) = 0.607
h(1,1) = exp(0) = 1.000  (BMU)
h(1,2) = exp(-1/2) = 0.607
h(2,0) = exp(-2/2) = 0.368
h(2,1) = exp(-1/2) = 0.607
h(2,2) = exp(-2/2) = 0.368

Step 3: Update Weights
----------------------
w_new = w_old + alpha * h * (x - w_old)

For BMU (1,1):
w = [0.4,0.5] + 0.5 * 1.0 * ([0.6,0.4] - [0.4,0.5])
  = [0.4,0.5] + 0.5 * [0.2,-0.1]
  = [0.5, 0.45]

For neighbor (1,0):
w = [0.3,0.4] + 0.5 * 0.607 * ([0.6,0.4] - [0.3,0.4])
  = [0.3,0.4] + 0.303 * [0.3,0.0]
  = [0.391, 0.4]
```

## Properties and Characteristics

### Topology Preservation

```
High-dimensional input space          2D SOM output

    C     A                           +---+---+---+
     *   *                            | A | A | B |
                                      +---+---+---+
                                      | A | C | B |
      *     *                         +---+---+---+
       D     B                        | C | C | B |
                                      +---+---+---+

Points that are close in input space are mapped to
nearby neurons in the output grid.

Topology is PRESERVED!
```

### Clustering Property

```
After training, SOM naturally forms clusters:

Input data (2D):              SOM Grid (cluster regions):

    **** ***                  +---+---+---+---+
   *    **   *                |Cluster A       |
  *     *     *               +---+---+---+---+
       * *                    |   |   |   |   |
                              +---+---+---+---+
    * *   * * *               |Cluster|Cluster|
   *   *   * *                |   B   |   C   |
                              +---+---+---+---+

Each region of the SOM corresponds to a cluster.
```

## SOM Variants

### Growing SOM (GSOM)

```
Standard SOM:              Growing SOM:
Fixed grid size            Grid grows during training

+---+---+---+              +---+---+
|   |   |   |              |   |   |
+---+---+---+              +---+---+---+
|   |   |   |    -->       |   |   |   |
+---+---+---+              +---+---+---+---+
|   |   |   |              |   |   |   |   |
+---+---+---+              +---+---+---+---+

Advantage: Adapts structure to data complexity
```

### Comparison with Other Methods

| Method | Type | Preserves Topology | Output |
|--------|------|-------------------|--------|
| **SOM** | Unsupervised | Yes | 2D grid |
| **PCA** | Unsupervised | Partially | Linear projection |
| **t-SNE** | Unsupervised | Yes | 2D scatter |
| **K-Means** | Unsupervised | No | Cluster labels |
| **MLP** | Supervised | No | Class/value |

## Applications

### Data Visualization

```
Customer Segmentation using SOM:

Input features: Age, Income, Spending Score

      +---+---+---+---+---+
      |   Young, Low     |
      |   Spenders       |
      +---+---+---+---+---+
      |   |   |   |   |   |
      +---+---+---+---+---+
      | High Income,     |
      | High Spenders    |
      +---+---+---+---+---+
      |   |   |   |   |   |
      +---+---+---+---+---+
      |   Older, Middle  |
      |   Income         |
      +---+---+---+---+---+
```

### Common Applications

| Application | Input Data | Use Case |
|-------------|------------|----------|
| Document clustering | TF-IDF vectors | Topic discovery |
| Image compression | Pixel values | Codebook learning |
| Anomaly detection | System metrics | Outlier identification |
| Market segmentation | Customer features | Customer profiling |
| Bioinformatics | Gene expression | Gene clustering |

## U-Matrix Visualization

```
U-Matrix (Unified Distance Matrix):
Shows distances between neighboring neurons

Original SOM:              U-Matrix:
+---+---+---+              +===+===+===+
|   |   |   |              | L | L | L |
+---+---+---+              +===+===+===+
|   |   |   |              | H | H | L |
+---+---+---+              +===+===+===+
|   |   |   |              | L | L | L |
+---+---+---+              +===+===+===+

L = Low distance (similar, same cluster)
H = High distance (boundary between clusters)

High values indicate cluster boundaries!
```

## Summary

| Concept | Description |
|---------|-------------|
| **SOM** | Unsupervised neural network for dimensionality reduction |
| **Competitive Learning** | Only winning neuron (BMU) and neighbors learn |
| **BMU** | Best Matching Unit - closest neuron to input |
| **Neighborhood** | Defines influence region around BMU |
| **Topology Preservation** | Similar inputs map to nearby neurons |
| **U-Matrix** | Visualization of cluster boundaries |

## Key Formulas

```
Distance to neuron i:
di = ||x - wi|| = sqrt(sum_j(xj - wij)^2)

Best Matching Unit:
BMU = argmin_i(di)

Neighborhood function (Gaussian):
h(i,c,t) = exp(-||ri - rc||^2 / (2*sigma(t)^2))

Weight update:
wi(t+1) = wi(t) + alpha(t) * h(i,c,t) * (x - wi(t))

Learning rate decay:
alpha(t) = alpha0 * exp(-t/tau)

Neighborhood decay:
sigma(t) = sigma0 * exp(-t/tau)
```

## Exam Tips

1. **Key difference from MLP**: SOM uses unsupervised competitive learning, not backpropagation

2. **BMU selection**: Based on minimum Euclidean distance, not maximum activation

3. **Neighborhood shrinks**: Both learning rate and neighborhood radius decrease over time

4. **Topology preservation**: The main advantage - similar inputs map to nearby neurons

5. **Common question types**:
   - Calculate BMU given input and weights
   - Apply weight update formula
   - Compare SOM with other clustering methods

## Practice Questions

1. **Given a 2x2 SOM** with weights and input vector, identify the BMU and calculate new weights after one iteration.

2. **Explain** why the neighborhood radius must decrease during training.

3. **Compare SOM and K-means clustering**. What advantage does SOM provide?

4. **How does SOM preserve** the topological relationships of high-dimensional data?

5. **Calculate** the neighborhood function value for a neuron at distance 2 from BMU with sigma=1.5.

6. **Describe** how U-matrix visualization helps identify cluster boundaries in SOM.
