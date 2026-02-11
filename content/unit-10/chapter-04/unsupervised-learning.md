---
title: "Unsupervised Learning"
lastUpdated: "2026-02-10"
---

# Unsupervised Learning

## Introduction

**Unsupervised learning** discovers hidden patterns and structures in data without labeled outputs. The algorithm must find meaningful representations on its own.

```
Unsupervised Learning:

Input: Unlabeled data X = {x₁, x₂, ..., xₙ}
Output: Structure, patterns, or representations

+----------+     +----------+     +------------+
|   Data   | ──▶ |  Model   | ──▶ |  Patterns  |
| (no      |     |          |     |  Clusters  |
| labels)  |     |          |     |  Features  |
+----------+     +----------+     +------------+
```

## Types of Unsupervised Learning

```
                 Unsupervised Learning
                          │
          ┌───────────────┼───────────────┐
          │               │               │
     Clustering      Dimensionality    Association
                      Reduction          Rules
          │               │               │
    ┌─────┴─────┐    ┌────┴────┐    ┌─────┴─────┐
    │           │    │         │    │           │
K-Means   Hierarchical  PCA    t-SNE  Apriori  FP-Growth
DBSCAN    Agglomerative  LDA   UMAP
```

## K-Means Clustering

### Concept

K-Means partitions data into K clusters by minimizing the within-cluster variance.

### Algorithm

```
function K-MEANS(X, K)
    // Initialize K centroids randomly
    centroids ← randomly select K points from X

    repeat until convergence:
        // Assignment step
        for each point xᵢ in X:
            cᵢ ← nearest centroid to xᵢ

        // Update step
        for each centroid k:
            μₖ ← mean of all points assigned to k

    return centroids, cluster_assignments
```

### Visualization

```
Initial State:               After Assignment:         After Update:
    ●                           ●                         ●
  ●   ●                       ● ● ●                     ● ● ●
    ●   ●    ×₁                 ●   ●    ×₁               ●   ●  ×₁(moved)
                ×₂                      ×₂                       ×₂(moved)
      ●   ●                       ●   ●                     ●   ●
    ●       ●                   ●       ●                 ●       ●
      ●   ●                       ●   ●                     ●   ●

× = centroid, ● = data point

Repeat until centroids don't move significantly.
```

### K-Means Example

```
Data points: (1,1), (1,2), (2,1), (4,4), (4,5), (5,4)
K = 2

Iteration 1:
Initial centroids: μ₁=(1,1), μ₂=(5,4)

Assignment:
(1,1) → μ₁, distance = 0
(1,2) → μ₁, distance = 1
(2,1) → μ₁, distance = 1
(4,4) → μ₂, distance = 1
(4,5) → μ₂, distance = √2 ≈ 1.41
(5,4) → μ₂, distance = 0

Update centroids:
μ₁ = ((1+1+2)/3, (1+2+1)/3) = (1.33, 1.33)
μ₂ = ((4+4+5)/3, (4+5+4)/3) = (4.33, 4.33)

Iteration 2:
Assignment: (same as before)
Update: μ₁=(1.33, 1.33), μ₂=(4.33, 4.33)
Converged!
```

### Choosing K: Elbow Method

```
Plot within-cluster sum of squares (WCSS) vs K:

WCSS │
     │╲
     │ ╲
     │  ╲
     │   ╲____         Elbow point
     │        ╲____    ↓
     │             ╲________
     │
     └───────────────────────▶ K
         1  2  3  4  5  6  7

Choose K at the "elbow" where reduction in WCSS slows down.
```

### K-Means Objective Function

```
Minimize:

J = Σₖ₌₁ᴷ Σᵢ∈Cₖ ||xᵢ - μₖ||²

Where:
  K = number of clusters
  Cₖ = set of points in cluster k
  μₖ = centroid of cluster k
  ||·|| = Euclidean distance
```

### K-Means Limitations

| Limitation | Description |
|------------|-------------|
| Fixed K | Must specify number of clusters |
| Spherical clusters | Assumes clusters are roughly spherical |
| Sensitive to initialization | May converge to local minimum |
| Sensitive to outliers | Outliers can significantly affect centroids |
| Equal variance | Assumes clusters have similar sizes |

## Hierarchical Clustering

### Concept

Builds a hierarchy of clusters either bottom-up (agglomerative) or top-down (divisive).

### Agglomerative Algorithm

```
function AGGLOMERATIVE-CLUSTERING(X)
    // Start with each point as its own cluster
    clusters ← [{x₁}, {x₂}, ..., {xₙ}]

    while |clusters| > 1:
        // Find two closest clusters
        (Cᵢ, Cⱼ) ← closest pair of clusters

        // Merge them
        Cₙₑw ← Cᵢ ∪ Cⱼ
        clusters ← clusters - {Cᵢ, Cⱼ} + {Cₙₑw}

    return hierarchy (dendrogram)
```

### Linkage Methods

```
Single Linkage (MIN):
d(A, B) = min { d(a, b) | a ∈ A, b ∈ B }

Complete Linkage (MAX):
d(A, B) = max { d(a, b) | a ∈ A, b ∈ B }

Average Linkage:
d(A, B) = (1/|A||B|) Σₐ∈ₐ Σᵦ∈ᵦ d(a, b)

Ward's Method:
d(A, B) = Δ(variance) when merging A and B

Visualization:
    Single              Complete           Average
    (MIN)               (MAX)              (AVG)

   ●○                   ●○                 ●○
  ●  ○    d=min       ●  ○   d=max       ●  ○  d=avg
   ●○                   ●○                 ●○
```

### Dendrogram

```
Height │
   5   ├──────┬───────────────────┐
       │      │                   │
   4   │      ├─────────┐         │
       │      │         │         │
   3   │      │    ┌────┤         │
       │      │    │    │         │
   2   ├───┐  │    │    │    ┌────┤
       │   │  │    │    │    │    │
   1   │   │  │    │    │    │    │
       │   │  │    │    │    │    │
   0   ●   ●  ●    ●    ●    ●    ●
       A   B  C    D    E    F    G

Cut at height 3: {A,B}, {C,D,E}, {F,G}
Cut at height 4: {A,B}, {C,D,E,F,G}
```

### Hierarchical vs K-Means

| Aspect | Hierarchical | K-Means |
|--------|--------------|---------|
| K required | No | Yes |
| Scalability | O(n³) or O(n²) | O(nKt) |
| Output | Dendrogram | Flat clusters |
| Shape | Any shape | Spherical |
| Deterministic | Yes | No (random init) |

## DBSCAN (Density-Based Clustering)

### Concept

DBSCAN groups points based on density, identifying clusters of arbitrary shape and marking outliers as noise.

### Key Parameters

```
ε (epsilon): Maximum distance between two points to be neighbors
MinPts: Minimum points required to form a dense region

Point Classification:
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  Core Point: Has ≥ MinPts neighbors within ε           │
│                                                         │
│  Border Point: Within ε of a core point, but           │
│                has < MinPts neighbors                   │
│                                                         │
│  Noise Point: Neither core nor border                   │
│                                                         │
└─────────────────────────────────────────────────────────┘

Example (ε=1, MinPts=3):

      ●────●       ε-neighborhood
     ╱│╲   │
    ● ● ●  ●       Core points: points with ≥3 neighbors
     ╲│╱           Border points: near core but <3 neighbors
      ●            Noise: isolated points
```

### DBSCAN Algorithm

```
function DBSCAN(X, ε, MinPts)
    label all points as unvisited
    cluster_id ← 0

    for each unvisited point P in X:
        mark P as visited
        neighbors ← points within ε of P

        if |neighbors| < MinPts:
            mark P as noise
        else:
            cluster_id ← cluster_id + 1
            expand_cluster(P, neighbors, cluster_id, ε, MinPts)

function expand_cluster(P, neighbors, cluster_id, ε, MinPts)
    add P to cluster_id

    for each point Q in neighbors:
        if Q is unvisited:
            mark Q as visited
            Q_neighbors ← points within ε of Q
            if |Q_neighbors| ≥ MinPts:
                neighbors ← neighbors ∪ Q_neighbors

        if Q not in any cluster:
            add Q to cluster_id
```

### DBSCAN Visualization

```
            Cluster 1                    Cluster 2
           ●   ●   ●                    ○   ○
         ●   ●   ●   ●                ○   ○   ○
           ●   ●   ●                    ○   ○

                    ✕ Noise points
                    ✕

DBSCAN finds arbitrary-shaped clusters and identifies noise.
```

### DBSCAN vs K-Means

| Aspect | DBSCAN | K-Means |
|--------|--------|---------|
| K required | No | Yes |
| Cluster shape | Arbitrary | Spherical |
| Handles noise | Yes (explicitly) | No |
| Parameters | ε, MinPts | K |
| Varying density | Difficult | OK |

## Dimensionality Reduction

### Why Reduce Dimensions?

```
Problems with High Dimensions:
1. Curse of dimensionality (data becomes sparse)
2. Computational cost increases
3. Visualization becomes impossible
4. Overfitting risk increases
5. Redundant/correlated features

Goals:
• Reduce storage and computation
• Enable visualization
• Remove noise and redundancy
• Improve model performance
```

## Principal Component Analysis (PCA)

### Concept

PCA finds orthogonal axes (principal components) that capture maximum variance in the data.

### Algorithm

```
function PCA(X, k)
    // 1. Center the data
    X_centered ← X - mean(X)

    // 2. Compute covariance matrix
    Σ ← (1/n) Xᵀ_centered × X_centered

    // 3. Compute eigenvectors and eigenvalues
    (eigenvalues, eigenvectors) ← eigen(Σ)

    // 4. Sort by eigenvalue (descending)
    sorted_indices ← argsort(eigenvalues, descending)

    // 5. Select top k eigenvectors
    W ← eigenvectors[:, sorted_indices[:k]]

    // 6. Project data
    X_reduced ← X_centered × W

    return X_reduced
```

### PCA Visualization

```
Original 2D Data:                First Principal Component:
      ▲ x₂                             ▲ x₂
      │    ●●                          │    ●●
      │  ●●  ●●         PC1           │  ●●  ●●
      │ ●●    ●●   ─────────────▶     │ ●● ╱   ●●
      │●●      ●●                      │●●╱      ●●
      │ ●●    ●●                       │╱●●    ●●
      │  ●●  ●●                        │  ●●  ●●
      │    ●●                          │    ●●
      └────────────▶ x₁               └────────────▶ x₁

PC1 points in direction of maximum variance.
PC2 would be perpendicular to PC1.
```

### Variance Explained

```
Explained Variance Ratio:

        λᵢ
EVR = ─────────
      Σⱼ λⱼ

Where λᵢ is the i-th eigenvalue.

Cumulative Variance:
% Var │
 100  ├──────────────────────●───
      │                ●
  80  ├───────────●
      │      ●
  60  ├──●
      │●
  40  ├
      │
  20  ├
      │
   0  └────────────────────────────▶
          1    2    3    4    5   Components

Choose k components that explain sufficient variance (e.g., 95%).
```

### PCA Example

```
Data points: (1,2), (2,4), (3,6), (4,8), (5,10)

Step 1: Center the data
Mean = (3, 6)
Centered: (-2,-4), (-1,-2), (0,0), (1,2), (2,4)

Step 2: Covariance matrix
      ┌        ┐   ┌         ┐
Σ =   │ 2.5  5 │ = │ var(x)  cov │
      │ 5   10 │   │ cov     var(y) │
      └        ┘   └         ┘

Step 3: Eigenvalues and eigenvectors
λ₁ = 12.5,  v₁ = [0.447, 0.894]  (direction of max variance)
λ₂ = 0,     v₂ = [0.894, -0.447]

Step 4: Project onto PC1
All variance is along PC1 (perfect linear relationship)
```

## t-SNE (t-Distributed Stochastic Neighbor Embedding)

### Concept

t-SNE is a non-linear dimensionality reduction technique for visualization that preserves local structure.

### How It Works

```
High-Dimensional Space:          Low-Dimensional Space:
Gaussian similarities            t-distribution similarities

    ●───●                           ●───●
   ╱│╲ ╱│╲                         ╱│╲ ╱│╲
  ● │ ● │ ●      Minimize         ● │ ● │ ●
   ╲│╱ ╲│╱      KL divergence     ╲│╱ ╲│╱
    ●───●          ──────▶         ●───●

Key idea: Similar points in high-D should be similar in low-D
```

### t-SNE Algorithm

```
1. Compute pairwise similarities in high-D (Gaussian):

   pⱼ|ᵢ = exp(-||xᵢ - xⱼ||² / 2σᵢ²) / Σₖ≠ᵢ exp(-||xᵢ - xₖ||² / 2σᵢ²)

   pᵢⱼ = (pⱼ|ᵢ + pᵢ|ⱼ) / 2n

2. Initialize low-D representation randomly

3. Compute similarities in low-D (t-distribution):

   qᵢⱼ = (1 + ||yᵢ - yⱼ||²)⁻¹ / Σₖ≠ₗ (1 + ||yₖ - yₗ||²)⁻¹

4. Minimize KL divergence using gradient descent:

   KL(P||Q) = Σᵢ Σⱼ pᵢⱼ log(pᵢⱼ / qᵢⱼ)
```

### t-SNE vs PCA

| Aspect | PCA | t-SNE |
|--------|-----|-------|
| Type | Linear | Non-linear |
| Preserves | Global structure | Local structure |
| Deterministic | Yes | No |
| Scalability | Good | Slow for large data |
| Interpretable | Yes (components) | No |
| Use case | Feature reduction | Visualization |

## Association Rules

### Concept

Association rules discover relationships between items in transactional databases.

### Key Metrics

```
Support: How often items appear together
Support(A → B) = P(A ∩ B) = (transactions with A and B) / (total transactions)

Confidence: How often the rule is true
Confidence(A → B) = P(B|A) = Support(A ∩ B) / Support(A)

Lift: How much more likely B is given A
Lift(A → B) = Confidence(A → B) / Support(B)
            = P(A ∩ B) / (P(A) × P(B))

Lift > 1: Positive correlation
Lift = 1: Independent
Lift < 1: Negative correlation
```

### Apriori Algorithm

```
function APRIORI(transactions, min_support)
    // Find frequent 1-itemsets
    L₁ ← {items with support ≥ min_support}
    k ← 2

    while Lₖ₋₁ ≠ ∅:
        // Generate candidate k-itemsets
        Cₖ ← generate_candidates(Lₖ₋₁)

        // Count support
        for each transaction t:
            for each candidate c in Cₖ:
                if c ⊆ t:
                    count[c] += 1

        // Keep frequent itemsets
        Lₖ ← {c ∈ Cₖ | support(c) ≥ min_support}
        k ← k + 1

    return ∪ᵢ Lᵢ
```

### Example: Market Basket Analysis

```
Transactions:
T1: {Bread, Milk}
T2: {Bread, Diapers, Beer, Eggs}
T3: {Milk, Diapers, Beer, Cola}
T4: {Bread, Milk, Diapers, Beer}
T5: {Bread, Milk, Diapers, Cola}

min_support = 0.4 (2 out of 5 transactions)

Frequent 1-itemsets:
{Bread}: 4/5 = 0.8 ✓
{Milk}: 4/5 = 0.8 ✓
{Diapers}: 4/5 = 0.8 ✓
{Beer}: 3/5 = 0.6 ✓

Frequent 2-itemsets:
{Bread, Milk}: 3/5 = 0.6 ✓
{Bread, Diapers}: 3/5 = 0.6 ✓
{Milk, Diapers}: 3/5 = 0.6 ✓
{Diapers, Beer}: 3/5 = 0.6 ✓
...

Association Rule:
{Diapers} → {Beer}
Support = 0.6
Confidence = 3/4 = 0.75
"75% of customers who buy diapers also buy beer"
```

## Comparison of Clustering Methods

### Summary Table

| Method | Shape | Scalability | K Required | Handles Noise |
|--------|-------|-------------|------------|---------------|
| K-Means | Spherical | O(nKt) | Yes | No |
| Hierarchical | Any | O(n²) or O(n³) | No | No |
| DBSCAN | Any | O(n log n)* | No | Yes |
| Gaussian Mixture | Elliptical | O(nKt) | Yes | Soft |

*With spatial indexing

### Visual Comparison

```
Dataset:                K-Means:              DBSCAN:

●●●●       ○○○         ●●●●       ●●●         ●●●●       ○○○
●●●●●●   ○○○○         ●●●●●●   ●●●●         ●●●●●●   ○○○○
  ●●●●   ○○○○○           ●●●●   ●●●●●         ●●●●   ○○○○○
    ●●●● ○○○○              ●●●●●●●●○            ●●●●●●○○○
       ●●●○                    ○○○○              ✕ ✕ ✕
                                              (noise)

K-Means fails with            DBSCAN finds correct
non-spherical clusters        arbitrary shapes
```

## Summary

| Concept | Key Points |
|---------|------------|
| **K-Means** | Partition into K clusters, minimize WCSS |
| **Hierarchical** | Build cluster hierarchy (dendrogram) |
| **DBSCAN** | Density-based, finds arbitrary shapes, handles noise |
| **PCA** | Linear projection to maximize variance |
| **t-SNE** | Non-linear embedding for visualization |
| **Apriori** | Find frequent itemsets and association rules |

## Key Formulas

```
K-Means Objective:
J = Σₖ Σᵢ∈Cₖ ||xᵢ - μₖ||²

PCA:
X_reduced = X_centered × W
Σ = (1/n) XᵀX

Association Rules:
Support(A→B) = P(A∩B)
Confidence(A→B) = P(B|A) = P(A∩B)/P(A)
Lift(A→B) = P(A∩B)/(P(A)×P(B))

DBSCAN:
Core point: |N_ε(p)| ≥ MinPts
Where N_ε(p) = {q | dist(p,q) ≤ ε}
```

## Practice Questions

1. **Apply K-Means** (K=2) to points: (0,0), (1,0), (0,1), (10,10), (11,10), (10,11). Show all iterations.

2. **Draw the dendrogram** for hierarchical clustering with single linkage on points: A(0,0), B(1,0), C(4,0), D(5,0).

3. **For the following transactions**, find all association rules with min_support=0.5 and min_confidence=0.6:
   - T1: {A, B, C}
   - T2: {A, B}
   - T3: {A, C}
   - T4: {B, C}

4. **Explain why** PCA may not work well for data lying on a curved manifold.

5. **Compare K-Means and DBSCAN** for clustering a dataset with two moon-shaped clusters.

6. **Calculate the explained variance** if eigenvalues are [5, 2, 1, 0.5, 0.5].
