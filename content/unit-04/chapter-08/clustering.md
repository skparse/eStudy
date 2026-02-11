---
title: Clustering Algorithms
lastUpdated: 2024-01-15
---

# Clustering Algorithms

## Introduction to Clustering

**Clustering** is an unsupervised learning technique that groups similar data points together without predefined labels.

### Clustering vs Classification

| Aspect | Clustering | Classification |
|--------|------------|----------------|
| **Learning Type** | Unsupervised | Supervised |
| **Labels** | Not required | Required |
| **Goal** | Find natural groups | Predict categories |
| **Output** | Cluster assignments | Class predictions |

### Applications of Clustering

```
+--------------------------------------------------+
|            Clustering Applications               |
+--------------------------------------------------+
| - Customer segmentation                          |
| - Image segmentation                             |
| - Anomaly detection                              |
| - Document clustering                            |
| - Gene expression analysis                       |
| - Social network analysis                        |
| - Market research                                |
| - Recommendation systems                         |
+--------------------------------------------------+
```

---

## Types of Clustering

### Clustering Taxonomy

```
                    Clustering
                        |
        +---------------+---------------+
        |               |               |
   Partitioning    Hierarchical    Density-Based
        |               |               |
   +----+----+     +----+----+     +----+----+
   |         |     |         |     |         |
K-Means  K-Medoids Agglom. Divisive DBSCAN  OPTICS
```

### Comparison of Methods

| Method | Type | Shape | Scalability | Outliers |
|--------|------|-------|-------------|----------|
| **K-Means** | Partitioning | Spherical | High | Sensitive |
| **Hierarchical** | Tree-based | Any | Low | Sensitive |
| **DBSCAN** | Density | Arbitrary | Medium | Robust |

---

## K-Means Clustering

### K-Means Algorithm

```
Algorithm K-Means:
Input: Dataset D, number of clusters K
Output: K cluster centers and cluster assignments

1. Initialize K cluster centers randomly

2. Repeat until convergence:
   a. Assignment Step:
      - Assign each point to nearest center
      - cluster(xi) = argmin ||xi - cj||^2

   b. Update Step:
      - Recompute center as mean of assigned points
      - cj = (1/|Cj|) * Σ xi for xi in Cj

3. Return cluster centers and assignments
```

### K-Means Example

```
Step 1: Initial Data and Random Centers
Points: (1,1), (1,2), (2,1), (6,6), (6,7), (7,6)
Initial Centers: C1=(1,1), C2=(6,6)

Step 2: First Iteration - Assignment
Point (1,1): dist to C1=0, dist to C2=7.07 -> Cluster 1
Point (1,2): dist to C1=1, dist to C2=6.40 -> Cluster 1
Point (2,1): dist to C1=1, dist to C2=6.40 -> Cluster 1
Point (6,6): dist to C1=7.07, dist to C2=0 -> Cluster 2
Point (6,7): dist to C1=7.81, dist to C2=1 -> Cluster 2
Point (7,6): dist to C1=7.81, dist to C2=1 -> Cluster 2

Step 3: Update Centers
C1 = ((1+1+2)/3, (1+2+1)/3) = (1.33, 1.33)
C2 = ((6+6+7)/3, (6+7+6)/3) = (6.33, 6.33)

Repeat until centers don't change...

Final Result:
Cluster 1: {(1,1), (1,2), (2,1)} Center: (1.33, 1.33)
Cluster 2: {(6,6), (6,7), (7,6)} Center: (6.33, 6.33)
```

### K-Means Visualization

```
Before Clustering:        After Clustering:
    y                         y
    |                         |
  7 |     * *                7 |     [*][*]
  6 |     * *                6 |     [*][*]
  5 |                        5 |
  4 |                        4 |
  3 |                        3 |
  2 | * *                    2 | (*)(*)
  1 | * *                    1 | (*)(*)
    +----------x              +----------x
      1 2 3 4 5 6 7            1 2 3 4 5 6 7

(*) = Cluster 1, [*] = Cluster 2
```

### Choosing K (Number of Clusters)

#### Elbow Method

```
Within-Cluster Sum of Squares (WCSS) vs K:

WCSS
  |
  |\
  | \
  |  \
  |   \_____
  |         \____
  |              \____
  +-----------------------> K
        ^
        |
      Elbow Point (optimal K)
```

#### Silhouette Score

```
Silhouette(i) = (b(i) - a(i)) / max(a(i), b(i))

Where:
a(i) = average distance to points in same cluster
b(i) = average distance to points in nearest cluster

Range: -1 to 1
1 = Well clustered
0 = On cluster boundary
-1 = Likely in wrong cluster
```

---

## K-Means Variants

### K-Medoids (PAM)

Uses actual data points as centers (medoids) instead of means.

```
K-Means Center:     K-Medoids Center:
      *                    *
     / \                  / \
    *   *                *   *
   / \   \              / \   \
  *   *   *            *   *   *
      |                    |
  Centroid             Medoid
  (virtual)           (actual point)

Advantage: More robust to outliers
```

### K-Means++

Improved initialization for better results.

```
K-Means++ Initialization:
1. Choose first center randomly
2. For each subsequent center:
   - Calculate distance D(x) from each point to nearest center
   - Choose new center with probability proportional to D(x)^2

This spreads initial centers apart
```

---

## Hierarchical Clustering

### Types of Hierarchical Clustering

```
Agglomerative (Bottom-Up):         Divisive (Top-Down):
Start: Each point is a cluster     Start: All points in one cluster
         * * * * * *                    +--*--*--*--*--*--*--+
              |                                 |
         *--* *--* *--*                   +--*--*--+ +--*--*--+
              |                                 |
         +----+----+ +--*                 *--* *--* *--* *--*
              |                                 |
         +--------+---+                    * * * * * *
              |
         +------------+

End: One cluster containing all    End: Each point is a cluster
```

### Linkage Methods

| Linkage | Formula | Characteristic |
|---------|---------|----------------|
| **Single** | min dist | Chain effect |
| **Complete** | max dist | Compact clusters |
| **Average** | avg dist | Balanced |
| **Ward's** | min variance | Minimizes variance |

```
Single Linkage:
d(Ci, Cj) = min(d(a,b)) for a in Ci, b in Cj
            (Nearest neighbor)

Complete Linkage:
d(Ci, Cj) = max(d(a,b)) for a in Ci, b in Cj
            (Farthest neighbor)

Average Linkage:
d(Ci, Cj) = (1/|Ci||Cj|) * Σ d(a,b)
            (Average of all pairs)
```

### Dendrogram

```
Dendrogram Example:

Height
  |
  |     +------------------+
  |     |                  |
  |  +--+--+           +---+---+
  |  |     |           |       |
  +--+--+  |        +--+--+    |
  |     |  |        |     |    |
  A     B  C        D     E    F

Cut at different heights for different numbers of clusters:
- Cut at top: 2 clusters {A,B,C}, {D,E,F}
- Cut in middle: 3 clusters {A,B}, {C}, {D,E,F}
- Cut at bottom: 6 clusters (individual points)
```

### Agglomerative Algorithm

```
Algorithm Agglomerative Clustering:
Input: Dataset of n points
Output: Dendrogram

1. Start with n clusters (each point is a cluster)

2. Repeat until one cluster remains:
   a. Find two closest clusters Ci, Cj
   b. Merge Ci and Cj into new cluster
   c. Update distance matrix

3. Return dendrogram

Time Complexity: O(n^3) or O(n^2 log n) with heap
Space Complexity: O(n^2) for distance matrix
```

---

## DBSCAN (Density-Based)

### DBSCAN Concepts

```
Parameters:
- eps (ε): Neighborhood radius
- MinPts: Minimum points for dense region

Point Types:
+--------------------------------------------------+
|                                                   |
|  Core Point:     >= MinPts neighbors within eps  |
|       [*]        Is in dense region              |
|      /|\                                          |
|     * * *                                         |
|                                                   |
|  Border Point:   < MinPts neighbors but          |
|       *          reachable from core point       |
|        \                                          |
|        [*]                                        |
|                                                   |
|  Noise Point:    Not reachable from any core     |
|       *          (outlier)                       |
|                                                   |
+--------------------------------------------------+
```

### DBSCAN Algorithm

```
Algorithm DBSCAN:
Input: Dataset D, eps, MinPts
Output: Cluster labels

1. Mark all points as unvisited

2. For each unvisited point P:
   a. Mark P as visited
   b. Find neighbors N = {points within eps of P}
   c. If |N| < MinPts:
      - Mark P as noise
   d. Else:
      - Create new cluster C
      - Add P to C
      - For each Q in N:
        - If Q is unvisited:
          - Mark Q as visited
          - Find neighbors N' of Q
          - If |N'| >= MinPts:
            - Add N' to N
        - If Q not in any cluster:
          - Add Q to C

3. Return cluster labels
```

### DBSCAN Example

```
Dataset with eps=1.5, MinPts=3:

    +-------------------+
    |   * *             |
    |  * * *      *     |  <- Cluster 1 (dense)
    |   * *             |
    |                   |
    |         *         |  <- Noise
    |                   |
    |       * * *       |
    |      * * * *      |  <- Cluster 2 (dense)
    |       * * *       |
    +-------------------+

Core points: Have >= 3 neighbors within 1.5
Border points: < 3 neighbors but reach a core
Noise: Not reachable from any core
```

### DBSCAN Advantages

| Advantage | Description |
|-----------|-------------|
| **No K required** | Discovers number of clusters |
| **Any shape** | Not limited to spherical |
| **Outlier detection** | Identifies noise points |
| **Robust** | Handles outliers well |

### DBSCAN Limitations

| Limitation | Description |
|------------|-------------|
| **Parameter sensitive** | eps and MinPts affect results |
| **Varying density** | Struggles with different densities |
| **High dimensionality** | Distance less meaningful |

---

## Cluster Evaluation

### Internal Validation (No ground truth)

| Metric | Description | Best Value |
|--------|-------------|------------|
| **Silhouette** | Cluster cohesion vs separation | 1 |
| **Davies-Bouldin** | Ratio of within/between cluster | 0 |
| **Calinski-Harabasz** | Variance ratio | Higher |

### External Validation (With ground truth)

| Metric | Description | Range |
|--------|-------------|-------|
| **Rand Index** | Agreement with true labels | 0-1 |
| **Adjusted Rand** | Adjusted for chance | -1 to 1 |
| **NMI** | Normalized mutual information | 0-1 |
| **Purity** | Majority class in clusters | 0-1 |

### Silhouette Calculation Example

```
Clusters: C1 = {A, B, C}, C2 = {D, E, F}

For point A in C1:
a(A) = average distance to B, C = (1 + 2) / 2 = 1.5
b(A) = average distance to D, E, F = (5 + 6 + 5) / 3 = 5.33

Silhouette(A) = (5.33 - 1.5) / max(1.5, 5.33)
              = 3.83 / 5.33
              = 0.72 (good clustering)
```

---

## Comparison of Algorithms

```
+--------------------------------------------------+
|           Algorithm Comparison                    |
+--------------------------------------------------+
|                                                   |
| K-Means:                                         |
|   + Fast, scalable                               |
|   + Easy to implement                            |
|   - Requires K                                   |
|   - Only spherical clusters                      |
|                                                   |
| Hierarchical:                                    |
|   + No K required                                |
|   + Dendrogram visualization                     |
|   - O(n^3) time complexity                       |
|   - Not scalable                                 |
|                                                   |
| DBSCAN:                                          |
|   + Finds arbitrary shapes                       |
|   + Handles outliers                             |
|   - Parameter sensitive                          |
|   - Varying density issues                       |
|                                                   |
+--------------------------------------------------+
```

---

## Implementation Example

```python
# K-Means in Python
from sklearn.cluster import KMeans
import numpy as np

# Data
X = np.array([[1, 2], [1.5, 1.8], [5, 8], [8, 8], [1, 0.6], [9, 11]])

# K-Means
kmeans = KMeans(n_clusters=2, random_state=0)
kmeans.fit(X)
labels = kmeans.labels_
centers = kmeans.cluster_centers_

# DBSCAN
from sklearn.cluster import DBSCAN
dbscan = DBSCAN(eps=3, min_samples=2)
dbscan_labels = dbscan.fit_predict(X)

# Hierarchical
from sklearn.cluster import AgglomerativeClustering
agg = AgglomerativeClustering(n_clusters=2, linkage='ward')
agg_labels = agg.fit_predict(X)
```

---

## Previous Year Questions

> **UGC-NET 2023**: In K-Means clustering, the cluster center is:
>
> **Answer**: The mean of all points in the cluster

> **UGC-NET 2022**: DBSCAN can identify clusters of:
>
> **Answer**: Arbitrary shape (not limited to spherical)

> **GATE 2021**: The time complexity of agglomerative hierarchical clustering is:
>
> **Answer**: O(n^3) or O(n^2 log n) with optimizations

> **UGC-NET 2020**: Which clustering algorithm requires the number of clusters as input?
>
> **Answer**: K-Means (DBSCAN does not require K)

---

## Key Points to Remember

1. **K-Means** = partition into K spherical clusters
2. **K-Medoids** = uses actual points as centers
3. **Hierarchical** = builds tree (dendrogram)
4. **DBSCAN** = density-based, arbitrary shapes
5. **Silhouette score** measures cluster quality
6. **Elbow method** helps choose K
7. **eps and MinPts** are DBSCAN parameters
8. **Core points** have >= MinPts neighbors

---

*Add your own notes below:*

